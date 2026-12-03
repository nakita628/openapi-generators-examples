import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AuthorizationServerMetadataSchema } from '../components'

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

export const wellKnownHandler = new Hono().get(
  '/.well-known/oauth-authorization-server',
  describeRoute({
    tags: ['MCP OAuth'],
    summary: 'Get OAuth Authorization Server Metadata',
    description: 'Get OAuth 2.1 Authorization Server Metadata (RFC 8414)',
    operationId: 'getOAuthAuthorizationServerMetadata',
    responses: {
      '200': {
        description: 'Authorization Server Metadata',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AuthorizationServerMetadataSchema)),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
