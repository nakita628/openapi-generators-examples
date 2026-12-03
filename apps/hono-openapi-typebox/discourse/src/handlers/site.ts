import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const siteHandler = new Hono().get(
  '/site/basic-info.json',
  describeRoute({
    summary: 'Get site basic info',
    tags: ['Site'],
    operationId: 'getSiteBasicInfo',
    description: 'Can be used to fetch basic info about a site',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    logo_url: Type.String(),
                    logo_small_url: Type.String(),
                    apple_touch_icon_url: Type.String(),
                    favicon_url: Type.String(),
                    title: Type.String(),
                    description: Type.String(),
                    header_primary_color: Type.String(),
                    header_background_color: Type.String(),
                    login_required: Type.Boolean(),
                    locale: Type.String(),
                    include_in_discourse_discover: Type.Boolean(),
                    mobile_logo_url: Type.String(),
                  },
                  { additionalProperties: false },
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
