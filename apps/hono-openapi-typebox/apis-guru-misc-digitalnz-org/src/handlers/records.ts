import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RecordSchema, KeyErrorResponse } from '../components'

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

export const recordsHandler = new Hono()
  .get(
    '/records/:record_id.:format',
    describeRoute({
      description:
        'If you know its `record_id` you can use this endpoint to view all metadata associated with that specific record.\n',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RecordSchema)) } },
          description: 'ok',
        },
        '403': KeyErrorResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {},
                    { examples: [{ errors: 'Record with ID *record_id* was not found' }] },
                  ),
                ),
              ),
            },
            'application/xml': {
              example: '<hash><errors>Record with ID *record_id* was not found</errors></hash>',
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Resource not found',
        },
      },
      summary: 'View metadata associated with a single record.',
      tags: ['API calls'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          record_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          format: Type.Union([Type.Literal('json'), Type.Literal('xml')]),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'authentication-token': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/records/:record_id/more_like_this.:format',
    describeRoute({
      description:
        'This feature returns a set of search results that are similar (ie have similar metadata) to a specific record.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    page: Type.Optional(
                      Type.Integer({ description: 'Current page.', examples: [1] }),
                    ),
                    per_page: Type.Optional(
                      Type.Integer({
                        description: 'Requested amount of records shown per page of results.',
                        examples: [5],
                      }),
                    ),
                    records: Type.Optional(Type.Array(RecordSchema)),
                    request_url: Type.Optional(
                      Type.String({
                        description: 'The URL of current page of results.',
                        examples: [
                          'https://api.digitalnz.org/records/35806021/more_like_this.json?mlt_fields=title,description&page=1&fields=title,description,subject,display_collection,category&and[category]=Images',
                        ],
                      }),
                    ),
                    result_count: Type.Optional(
                      Type.Integer({
                        description: 'Total number of matching search results.',
                        examples: [1907],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'ok',
        },
        '403': KeyErrorResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {},
                    { examples: [{ errors: 'Record with ID *record_id* was not found' }] },
                  ),
                ),
              ),
            },
            'application/xml': {
              example: '<hash><errors>Record with ID *record_id* was not found</errors></hash>',
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'Resource not found',
        },
      },
      summary: 'The "More Like This" call returns similar records to the specified ID.\n',
      tags: ['API calls'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          record_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          format: Type.Union([Type.Literal('json'), Type.Literal('xml')]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          fields: Type.Optional(Type.String()),
          mlt_fields: Type.Optional(Type.String()),
          filtering: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'authentication-token': Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
