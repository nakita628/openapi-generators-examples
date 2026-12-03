import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AppItemSchema, ClientErrorSchema } from '../components'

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

export const sharedItemsAppItemsHandler = new Hono().get(
  '/shared_items#app_items',
  describeRoute({
    operationId: 'get_shared_items#app_items',
    summary: 'Find app item for shared link',
    description:
      'Returns the app item represented by a shared link.\n\nThe link can originate from the current enterprise or another.',
    responses: {
      '200': {
        description:
          'Returns a full app item resource if the shared link is valid and\nthe user has access to it.',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(AppItemSchema)) } },
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Shared links (App Items)'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ boxapi: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
