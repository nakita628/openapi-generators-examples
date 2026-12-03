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

export const ChangelogSchema = Type.Object(
  {
    body: Type.String({ description: 'Body content of the changelog' }),
    hidden: Type.Optional(
      Type.Boolean({ description: 'Visibility of the changelog', default: true }),
    ),
    title: Type.String({ description: 'Title of the changelog' }),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('added'),
          Type.Literal('fixed'),
          Type.Literal('improved'),
          Type.Literal('deprecated'),
          Type.Literal('removed'),
        ],
        { default: '' },
      ),
    ),
  },
  { ref: 'Changelog' },
)

export type Changelog = Static<typeof ChangelogSchema>

export const CustomPageSchema = Type.Object(
  {
    body: Type.Optional(
      Type.String({ description: 'Body formatted in Markdown (displayed by default).' }),
    ),
    hidden: Type.Optional(
      Type.Boolean({ description: 'Visibility of the custom page', default: true }),
    ),
    html: Type.Optional(
      Type.String({
        description:
          'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
      }),
    ),
    htmlmode: Type.Optional(
      Type.Boolean({
        description:
          '**true** if `html` should be displayed, **false** if `body` should be displayed.',
        default: false,
      }),
    ),
    title: Type.String({ description: 'Title of the custom page' }),
  },
  { ref: 'CustomPage' },
)

export type CustomPage = Static<typeof CustomPageSchema>

export const DocSchema = Type.Object(
  {
    body: Type.Optional(
      Type.String({
        description:
          'Body content of the page, formatted in ReadMe or Github flavored Markdown. Accepts long page content, for example, greater than 100k characters',
      }),
    ),
    category: Type.String({
      description:
        'Category ID of the page, which you can get through https://docs.readme.com/developers/reference/categories#getcategory ',
    }),
    hidden: Type.Optional(Type.Boolean({ description: 'Visibility of the page', default: true })),
    parentDoc: Type.Optional(
      Type.String({
        description:
          'For a subpage, specify the parent doc ID, which you can get through https://docs.readme.com/developers/reference/docs#getdoc',
      }),
    ),
    title: Type.String({ description: 'Title of the page' }),
    type: Type.Optional(
      Type.Union([Type.Literal('basic'), Type.Literal('error'), Type.Literal('link')], {
        description:
          'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link)',
      }),
    ),
  },
  { ref: 'Doc' },
)

export type Doc = Static<typeof DocSchema>

export const VersionSchema = Type.Object(
  {
    codename: Type.Optional(Type.String({ description: 'Dubbed name of version' })),
    from: Type.String({ description: 'Semantic Version to use as the base fork' }),
    is_beta: Type.Optional(Type.Boolean({ default: true })),
    is_deprecated: Type.Optional(
      Type.Boolean({ description: 'Should this be deprecated? Only allowed in PUT operations' }),
    ),
    is_hidden: Type.Optional(
      Type.Boolean({ description: 'Should this be publically accessible?' }),
    ),
    is_stable: Type.Optional(Type.Boolean({ description: 'Should this be the **main** version' })),
    version: Type.String({ description: 'Semantic Version' }),
  },
  { ref: 'Version' },
)

export type Version = Static<typeof VersionSchema>

export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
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
  ),
)
export const PerPageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const VersionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XReadmeVersionParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const LinkHeaderSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApiKeySecurityScheme = { scheme: 'basic', type: 'http' }
