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

export const oauthHandler = new Hono().post(
  '/oauth/access_token',
  describeRoute({
    description:
      'By default tokens are valid for 7 days while refresh tokens are valid for 30 days. If your `grant_type` is "password" include the `username` and `password`, if however your `grant_type` is "refresh_token" the username/password are not required, instead set the `refresh_token`',
    externalDocs: {
      description: 'More Information on Refresh Tokens',
      url: '#section/Getting-Started/Perpetuating-Access',
    },
    operationId: 'post-oauth-access_token',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  access_token: Type.Optional(Type.String()),
                  expires_in: Type.Optional(Type.Integer()),
                  refresh_token: Type.Optional(Type.String()),
                  token_type: Type.Optional(Type.String({ default: 'Bearer' })),
                }),
              ),
            ),
          },
        },
        description: 'Authorized',
      },
      '401': {
        content: {
          'application/json': {
            schema: { $ref: '#/paths/~1orders/get/responses/404/content/application~1json/schema' },
          },
        },
        description: 'Unauthorized',
      },
    },
    summary: 'Generate an Access Token',
    tags: ['Auth'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Union([
        Type.Intersect([
          Type.Object({
            password: Type.String({ description: '' }),
            username: Type.String({ description: '' }),
          }),
          Type.Object({
            client_id: Type.String({ description: 'Id and secret provided by FDC' }),
            client_secret: Type.String(),
            grant_type: Type.Union([Type.Literal('password'), Type.Literal('refresh_token')], {
              description: "Indicates how you're authenticating your request",
            }),
            scope: Type.Optional(
              Type.Literal('oms', {
                description: 'Currently limited to Order Management System',
                default: 'oms',
              }),
            ),
          }),
        ]),
        Type.Intersect([
          Type.Object({
            refresh_token: Type.String({
              description:
                'You may request future tokens with the `refresh_token` from your previous `/oauth/access_token` request',
            }),
          }),
          Paths1oauth1accessTokenPostRequestBodyContentApplication1jsonSchemaOneOf0AllOf1,
        ]),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
