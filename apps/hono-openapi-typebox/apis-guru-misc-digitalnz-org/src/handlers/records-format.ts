import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RecordSchema, FieldErrorResponse, KeyErrorResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const recordsFormatHandler = new Hono().get(
  '/records.:format',
  describeRoute({
    description: 'This is the main search endpoint allowing queries against the records database.',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  facets: Type.Optional(
                    Type.Record(Type.String(), Type.Record(Type.String(), Type.Integer()), {
                      description:
                        'Each field you request from the list of facetable fields will be returned as separate elements. Each of those will contain a sorted list of elements that are made up of a value (eg collection name, subject, date) and the number of results associated with that value.  \n',
                      examples: [
                        {
                          display_collection: {
                            'Canterbury Museum': 39109,
                            'Figure.NZ': 40185,
                            'Napier Public Libraries': 39343,
                          },
                          year: { '1997': 4, '1998': 10, '1999': 16 },
                        },
                      ],
                    }),
                  ),
                  page: Type.Optional(
                    Type.Integer({ description: 'Current page.', examples: [3] }),
                  ),
                  per_page: Type.Optional(
                    Type.Integer({
                      description: 'Requested amount of records shown per page of results.',
                      examples: [20],
                    }),
                  ),
                  records: Type.Optional(Type.Array(RecordSchema)),
                  request_url: Type.Optional(
                    Type.String({
                      description: 'The URL of current page of results.',
                      examples: [
                        'https://api.digitalnz.org/v3/records.json?per_page=10&facets_per_page=100&facets=category&text=Wainuiomata',
                      ],
                    }),
                  ),
                  result_count: Type.Optional(
                    Type.Integer({
                      description: 'Total number of matching search results.',
                      examples: [8190],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'search results matching criteria',
      },
      '400': FieldErrorResponse,
      '403': KeyErrorResponse,
    },
    summary: 'Run queries against DigitalNZ metadata search service.',
    tags: ['API calls'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({ format: Type.Union([Type.Literal('json'), Type.Literal('xml')]) }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        text: Type.Optional(Type.String()),
        'and[category][]': Type.Optional(
          Type.Union([
            Type.Literal('Newspapers'),
            Type.Literal('Images'),
            Type.Literal('Books'),
            Type.Literal('Articles'),
            Type.Literal('Journals'),
            Type.Literal('Archives'),
            Type.Literal('Audio'),
            Type.Literal('Other'),
            Type.Literal('Manuscripts'),
            Type.Literal('Reference sources'),
            Type.Literal('Research papers'),
            Type.Literal('Videos'),
            Type.Literal('Music Score'),
            Type.Literal('Groups'),
            Type.Literal('Data'),
            Type.Literal('Websites'),
            Type.Literal('Sets'),
          ]),
        ),
        'and[content_partner][]': Type.Optional(Type.String()),
        'and[primary_collection][]': Type.Optional(Type.String()),
        'and[collection][]': Type.Optional(Type.String()),
        'and[usage][]': Type.Optional(
          Type.Union([
            Type.Literal('Share'),
            Type.Literal('Modify'),
            Type.Literal('Use commercially'),
            Type.Literal('All rights reserved'),
            Type.Literal('Unknown'),
          ]),
        ),
        'and[subject][]': Type.Optional(Type.String()),
        'and[dc_type][]': Type.Optional(Type.String()),
        'and[format][]': Type.Optional(Type.String()),
        'and[placename][]': Type.Optional(Type.String()),
        'and[creator][]': Type.Optional(Type.String()),
        'and[title][]': Type.Optional(Type.String()),
        'and[date]': Type.Optional(Type.String()),
        'and[year]': Type.Optional(Type.String()),
        'and[decade]': Type.Optional(Type.String()),
        'and[century]': Type.Optional(Type.String()),
        'without[{filter_field}]': Type.Optional(Type.String()),
        'and[or][{filter_field}][]': Type.Optional(Type.String()),
        'and[is_commercial_use]': Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'and[has_large_thumbnail_url]': Type.Optional(Type.Literal('Y')),
        'and[has_lat_lng]': Type.Optional(Type.Union([Type.Literal(true), Type.Literal(false)])),
        geo_bbox: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Union([Type.Literal('syndication_date'), Type.Literal('date')])),
        direction: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        facets: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('category'),
              Type.Literal('content_partner'),
              Type.Literal('display_collection'),
              Type.Literal('collection'),
              Type.Literal('creator'),
              Type.Literal('placename'),
              Type.Literal('date'),
              Type.Literal('year'),
              Type.Literal('decade'),
              Type.Literal('century'),
              Type.Literal('language'),
              Type.Literal('rights'),
              Type.Literal('usage'),
              Type.Literal('copyright'),
              Type.Literal('subject'),
              Type.Literal('format'),
              Type.Literal('dc_type'),
            ]),
          ),
        ),
        facets_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        facets_per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 350,
              () => 'must be <= 350',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        exclude_filters_from_facets: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'authentication-token': Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
