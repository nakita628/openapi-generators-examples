import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, FileFullSchema } from '../components'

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

export const sharedItemsHandler = new Hono().get(
  '/shared_items',
  describeRoute({
    operationId: 'get_shared_items',
    summary: 'Find file for shared link',
    description:
      'Returns the file represented by a shared link.\n\nA shared file can be represented by a shared link,\nwhich can originate within the current enterprise or within another.\n\nThis endpoint allows an application to retrieve information about a\nshared file when only given a shared link.\n\nThe `shared_link_permission_options` array field can be returned\nby requesting it in the `fields` query parameter.',
    responses: {
      '200': {
        description:
          'Returns a full file resource if the shared link is valid and\nthe user has access to it.',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(FileFullSchema)) } },
      },
      '304': {
        description:
          'Returns an empty response when the `If-None-Match` header matches\nthe current `etag` value of the file. This indicates that the file\nhas not changed since it was last requested.',
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Shared links (Files)'],
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ fields: Type.Optional(Type.Array(Type.String())) })),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({ 'if-none-match': Type.Optional(Type.String()), boxapi: Type.String() }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
