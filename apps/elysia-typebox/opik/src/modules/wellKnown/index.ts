import { Elysia } from 'elysia'
import { AuthorizationServerMetadataSchema } from '../../components/schemas'
import { WellKnownModel } from './model'

export const wellKnown = new Elysia()
  .model({ AuthorizationServerMetadata: AuthorizationServerMetadataSchema })
  .get('/.well-known/oauth-authorization-server', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AuthorizationServerMetadata' },
    detail: {
      tags: ['MCP OAuth'],
      summary: 'Get OAuth Authorization Server Metadata',
      description: 'Get OAuth 2.1 Authorization Server Metadata (RFC 8414)',
      operationId: 'getOAuthAuthorizationServerMetadata',
    },
  })
