import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { AuthorizationServerMetadataSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(AuthorizationServerMetadataSchema)),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
