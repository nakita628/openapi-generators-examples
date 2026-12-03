import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const oauthHandler = new Hono()
  .post(
    '/oauth/clients/register',
    sValidator(
      'json',
      z.object({
        client_name: z
          .string()
          .meta({ description: 'Human-readable name of the client application' }),
        client_uri: z
          .url()
          .meta({ description: "URL of the client application's homepage" })
          .exactOptional(),
        logo_uri: z
          .url()
          .meta({ description: "URL of the client application's logo" })
          .exactOptional(),
        redirect_uris: z
          .array(z.url())
          .meta({ description: 'Array of redirect URIs used by the client (maximum 10)' }),
        client_type: z
          .enum(['public', 'confidential'])
          .meta({
            description:
              "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
          })
          .exactOptional(),
        token_endpoint_auth_method: z
          .enum(['none', 'client_secret_basic', 'client_secret_post'])
          .meta({
            description:
              "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
          })
          .exactOptional(),
        grant_types: z
          .array(z.enum(['authorization_code', 'refresh_token']))
          .meta({
            description:
              'OAuth grant types the client will use (defaults to both if not specified)',
          })
          .exactOptional(),
        response_types: z
          .array(z.literal('code'))
          .meta({ description: 'OAuth response types the client will use' })
          .exactOptional(),
        scope: z
          .string()
          .meta({ description: 'Space-separated list of scope values' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token',
    sValidator(
      'form',
      z.object({
        grant_type: z
          .enum(['authorization_code', 'refresh_token'])
          .meta({ description: 'The grant type being used' }),
        code: z
          .string()
          .meta({ description: 'Authorization code (required for authorization_code grant)' })
          .exactOptional(),
        redirect_uri: z
          .url()
          .meta({ description: 'Redirect URI (required for authorization_code grant)' })
          .exactOptional(),
        code_verifier: z
          .string()
          .meta({ description: 'PKCE code verifier (required for authorization_code grant)' })
          .exactOptional(),
        refresh_token: z
          .string()
          .meta({ description: 'Refresh token (required for refresh_token grant)' })
          .exactOptional(),
        client_id: z.string().meta({ description: 'OAuth client identifier' }).exactOptional(),
        client_secret: z
          .string()
          .meta({ description: 'OAuth client secret (for confidential clients)' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/authorize',
    sValidator(
      'query',
      z.object({
        response_type: z.literal('code'),
        client_id: z.string(),
        redirect_uri: z.url(),
        scope: z.string().exactOptional(),
        state: z.string().exactOptional(),
        code_challenge: z.string(),
        code_challenge_method: z.literal('S256'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/authorizations/:authorization_id',
    sValidator('param', z.object({ authorization_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorizations/:authorization_id/consent',
    sValidator('param', z.object({ authorization_id: z.string() })),
    sValidator(
      'json',
      z.object({
        action: z
          .enum(['approve', 'deny'])
          .meta({ description: 'Whether to approve or deny the authorization' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
