import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AttachModuleResponseSchema } from '../components'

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

export const moduleHandler = new Hono().post(
  '/module/auth/v1/token',
  describeRoute({
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#link-attach-by-operation-module-channel-provider',
    },
    tags: ['line-module-attach'],
    operationId: 'attachModule',
    description: 'Attach by operation of the module channel provider',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AttachModuleResponseSchema)),
            example: {
              bot_id: 'U45c5c51f0050ef0f0ee7261d57fd3c56',
              scopes: ['message:send', 'message:receive'],
            },
          },
        },
        description: 'OK',
      },
    },
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object(
        {
          grant_type: Type.String({
            description: 'authorization_code',
            examples: ['authorization_code'],
          }),
          code: Type.String({ description: 'Authorization code received from the LINE Platform.' }),
          redirect_uri: Type.String({
            description:
              'Specify the redirect_uri specified in the URL for authentication and authorization.',
          }),
          code_verifier: Type.Optional(
            Type.String({
              description:
                'Specify when using PKCE (Proof Key for Code Exchange) defined in the OAuth 2.0 extension specification as a countermeasure against authorization code interception attacks.',
            }),
          ),
          client_id: Type.Optional(
            Type.String({
              description:
                'Instead of using Authorization header, you can use this parameter to specify the channel ID of the module channel.\nYou can find the channel ID of the module channel in the LINE Developers Console.\n',
            }),
          ),
          client_secret: Type.Optional(
            Type.String({
              description:
                'Instead of using Authorization header, you can use this parameter to specify the channel secret of the module channel.\nYou can find the channel secret of the module channel in the LINE Developers Console.\n',
            }),
          ),
          region: Type.Optional(
            Type.String({
              description:
                'If you specified a value for region in the URL for authentication and authorization, specify the same value.\n',
            }),
          ),
          basic_search_id: Type.Optional(
            Type.String({
              description:
                'If you specified a value for basic_search_id in the URL for authentication and authorization, specify the same value.',
            }),
          ),
          scope: Type.Optional(
            Type.String({
              description:
                'If you specified a value for scope in the URL for authentication and authorization, specify the same value.',
            }),
          ),
          brand_type: Type.Optional(
            Type.String({
              description:
                'If you specified a value for brand_type in the URL for authentication and authorization, specify the same value.',
            }),
          ),
        },
        { description: 'request of the attachModule' },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
