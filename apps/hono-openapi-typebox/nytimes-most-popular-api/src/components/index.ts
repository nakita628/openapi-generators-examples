import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const DesFacetSchema = Type.Union([Type.Array(Type.Any()), Type.String()], {
  ref: 'DesFacet',
})

export type DesFacet = Static<typeof DesFacetSchema>

export const GeoFacetSchema = Type.Union([
  Type.Union([Type.Array(Type.Any()), Type.String()], { ref: 'GeoFacet' }),
  Type.Null(),
])

export type GeoFacet = Static<typeof GeoFacetSchema>

export const OrgFacetSchema = Type.Union([Type.Array(Type.Any(), { ref: 'OrgFacet' }), Type.Null()])

export type OrgFacet = Static<typeof OrgFacetSchema>

export const PerFacetSchema = Type.Union([Type.Array(Type.Any(), { ref: 'PerFacet' }), Type.Null()])

export type PerFacet = Static<typeof PerFacetSchema>

export const ArticleSchema = Type.Object(
  {
    abstract: Type.Optional(Type.String()),
    byline: Type.Optional(Type.String()),
    column: Type.Optional(Type.String()),
    des_facet: Type.Optional(DesFacetSchema),
    geo_facet: Type.Optional(GeoFacetSchema),
    media: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.String()])),
    org_facet: Type.Optional(OrgFacetSchema),
    per_facet: Type.Optional(PerFacetSchema),
    published_date: Type.Optional(Type.String()),
    section: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Article' },
)

export type Article = Static<typeof ArticleSchema>

export const ArticleWithCountTypeSchema = Type.Object(
  {
    abstract: Type.Optional(Type.String()),
    byline: Type.Optional(Type.String()),
    column: Type.Optional(Type.String()),
    count_type: Type.Optional(Type.String()),
    des_facet: Type.Optional(DesFacetSchema),
    geo_facet: Type.Optional(GeoFacetSchema),
    media: Type.Optional(
      Type.Array(
        Type.Object({
          caption: Type.Optional(Type.String()),
          copyright: Type.Optional(Type.String()),
          'media-metadata': Type.Optional(
            Type.Object({
              format: Type.Optional(Type.String()),
              height: Type.Optional(Type.Integer()),
              url: Type.Optional(Type.String()),
              width: Type.Optional(Type.Integer()),
            }),
          ),
          subtype: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
        }),
      ),
    ),
    org_facet: Type.Optional(OrgFacetSchema),
    per_facet: Type.Optional(PerFacetSchema),
    published_date: Type.Optional(Type.String()),
    section: Type.Optional(Type.String()),
    source: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  { ref: 'ArticleWithCountType' },
)

export type ArticleWithCountType = Static<typeof ArticleWithCountTypeSchema>

export const OffSetParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const SectionParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('Arts'),
      Type.Literal('Automobiles'),
      Type.Literal('Blogs'),
      Type.Literal('Books'),
      Type.Literal('Business Day'),
      Type.Literal('Education'),
      Type.Literal('Fashion & Style'),
      Type.Literal('Food'),
      Type.Literal('Health'),
      Type.Literal('Job Market'),
      Type.Literal('Magazine'),
      Type.Literal('membercenter'),
      Type.Literal('Movies'),
      Type.Literal('Multimedia'),
      Type.Literal('N.Y.%20%2F%20Region'),
      Type.Literal('NYT Now'),
      Type.Literal('Obituaries'),
      Type.Literal('Open'),
      Type.Literal('Opinion'),
      Type.Literal('Public Editor'),
      Type.Literal('Real Estate'),
      Type.Literal('Science'),
      Type.Literal('Sports'),
      Type.Literal('Style'),
      Type.Literal('Sunday Review'),
      Type.Literal('T Magazine'),
      Type.Literal('Technology'),
      Type.Literal('The Upshot'),
      Type.Literal('Theater'),
      Type.Literal('Times Insider'),
      Type.Literal('Today’s Paper'),
      Type.Literal('Travel'),
      Type.Literal('U.S.'),
      Type.Literal('World'),
      Type.Literal('Your Money'),
      Type.Literal('all-sections'),
    ]),
  ),
)
export const SharedTypesParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('digg'),
      Type.Literal('email'),
      Type.Literal('facebook'),
      Type.Literal('mixx'),
      Type.Literal('myspace'),
      Type.Literal('permalink'),
      Type.Literal('timespeople'),
      Type.Literal('twitter'),
      Type.Literal('yahoobuzz'),
    ]),
  ),
)
export const TimePeriodParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('7'), Type.Literal('30')])),
)

export const ApiKeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }
