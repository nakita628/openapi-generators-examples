import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SearchSchema } from '../components'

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

export const customsearchHandler = new Hono()
  .get(
    '/customsearch/v1',
    describeRoute({
      description:
        'Returns metadata about the search performed, metadata about the engine used for the search, and the search results.',
      operationId: 'search.cse.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SearchSchema)) } },
          description: 'Successful response',
        },
      },
      tags: ['cse'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          c2coff: Type.Optional(Type.String()),
          cr: Type.Optional(Type.String()),
          cx: Type.Optional(Type.String()),
          dateRestrict: Type.Optional(Type.String()),
          exactTerms: Type.Optional(Type.String()),
          excludeTerms: Type.Optional(Type.String()),
          fileType: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String()),
          gl: Type.Optional(Type.String()),
          googlehost: Type.Optional(Type.String()),
          highRange: Type.Optional(Type.String()),
          hl: Type.Optional(Type.String()),
          hq: Type.Optional(Type.String()),
          imgColorType: Type.Optional(
            Type.Union([
              Type.Literal('imgColorTypeUndefined'),
              Type.Literal('mono'),
              Type.Literal('gray'),
              Type.Literal('color'),
              Type.Literal('trans'),
            ]),
          ),
          imgDominantColor: Type.Optional(
            Type.Union([
              Type.Literal('imgDominantColorUndefined'),
              Type.Literal('black'),
              Type.Literal('blue'),
              Type.Literal('brown'),
              Type.Literal('gray'),
              Type.Literal('green'),
              Type.Literal('orange'),
              Type.Literal('pink'),
              Type.Literal('purple'),
              Type.Literal('red'),
              Type.Literal('teal'),
              Type.Literal('white'),
              Type.Literal('yellow'),
            ]),
          ),
          imgSize: Type.Optional(
            Type.Union([
              Type.Literal('imgSizeUndefined'),
              Type.Literal('HUGE'),
              Type.Literal('ICON'),
              Type.Literal('LARGE'),
              Type.Literal('MEDIUM'),
              Type.Literal('SMALL'),
              Type.Literal('XLARGE'),
              Type.Literal('XXLARGE'),
            ]),
          ),
          imgType: Type.Optional(
            Type.Union([
              Type.Literal('imgTypeUndefined'),
              Type.Literal('clipart'),
              Type.Literal('face'),
              Type.Literal('lineart'),
              Type.Literal('stock'),
              Type.Literal('photo'),
              Type.Literal('animated'),
            ]),
          ),
          linkSite: Type.Optional(Type.String()),
          lowRange: Type.Optional(Type.String()),
          lr: Type.Optional(Type.String()),
          num: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orTerms: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          relatedSite: Type.Optional(Type.String()),
          rights: Type.Optional(Type.String()),
          safe: Type.Optional(
            Type.Union([
              Type.Literal('safeUndefined'),
              Type.Literal('active'),
              Type.Literal('high'),
              Type.Literal('medium'),
              Type.Literal('off'),
            ]),
          ),
          searchType: Type.Optional(
            Type.Union([Type.Literal('searchTypeUndefined'), Type.Literal('image')]),
          ),
          siteSearch: Type.Optional(Type.String()),
          siteSearchFilter: Type.Optional(
            Type.Union([
              Type.Literal('siteSearchFilterUndefined'),
              Type.Literal('e'),
              Type.Literal('i'),
            ]),
          ),
          sort: Type.Optional(Type.String()),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customsearch/v1/siterestrict',
    describeRoute({
      description:
        'Returns metadata about the search performed, metadata about the engine used for the search, and the search results. Uses a small set of url patterns.',
      operationId: 'search.cse.siterestrict.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SearchSchema)) } },
          description: 'Successful response',
        },
      },
      tags: ['cse'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          c2coff: Type.Optional(Type.String()),
          cr: Type.Optional(Type.String()),
          cx: Type.Optional(Type.String()),
          dateRestrict: Type.Optional(Type.String()),
          exactTerms: Type.Optional(Type.String()),
          excludeTerms: Type.Optional(Type.String()),
          fileType: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String()),
          gl: Type.Optional(Type.String()),
          googlehost: Type.Optional(Type.String()),
          highRange: Type.Optional(Type.String()),
          hl: Type.Optional(Type.String()),
          hq: Type.Optional(Type.String()),
          imgColorType: Type.Optional(
            Type.Union([
              Type.Literal('imgColorTypeUndefined'),
              Type.Literal('mono'),
              Type.Literal('gray'),
              Type.Literal('color'),
              Type.Literal('trans'),
            ]),
          ),
          imgDominantColor: Type.Optional(
            Type.Union([
              Type.Literal('imgDominantColorUndefined'),
              Type.Literal('black'),
              Type.Literal('blue'),
              Type.Literal('brown'),
              Type.Literal('gray'),
              Type.Literal('green'),
              Type.Literal('orange'),
              Type.Literal('pink'),
              Type.Literal('purple'),
              Type.Literal('red'),
              Type.Literal('teal'),
              Type.Literal('white'),
              Type.Literal('yellow'),
            ]),
          ),
          imgSize: Type.Optional(
            Type.Union([
              Type.Literal('imgSizeUndefined'),
              Type.Literal('HUGE'),
              Type.Literal('ICON'),
              Type.Literal('LARGE'),
              Type.Literal('MEDIUM'),
              Type.Literal('SMALL'),
              Type.Literal('XLARGE'),
              Type.Literal('XXLARGE'),
            ]),
          ),
          imgType: Type.Optional(
            Type.Union([
              Type.Literal('imgTypeUndefined'),
              Type.Literal('clipart'),
              Type.Literal('face'),
              Type.Literal('lineart'),
              Type.Literal('stock'),
              Type.Literal('photo'),
              Type.Literal('animated'),
            ]),
          ),
          linkSite: Type.Optional(Type.String()),
          lowRange: Type.Optional(Type.String()),
          lr: Type.Optional(Type.String()),
          num: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orTerms: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          relatedSite: Type.Optional(Type.String()),
          rights: Type.Optional(Type.String()),
          safe: Type.Optional(
            Type.Union([
              Type.Literal('safeUndefined'),
              Type.Literal('active'),
              Type.Literal('high'),
              Type.Literal('medium'),
              Type.Literal('off'),
            ]),
          ),
          searchType: Type.Optional(
            Type.Union([Type.Literal('searchTypeUndefined'), Type.Literal('image')]),
          ),
          siteSearch: Type.Optional(Type.String()),
          siteSearchFilter: Type.Optional(
            Type.Union([
              Type.Literal('siteSearchFilterUndefined'),
              Type.Literal('e'),
              Type.Literal('i'),
            ]),
          ),
          sort: Type.Optional(Type.String()),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
