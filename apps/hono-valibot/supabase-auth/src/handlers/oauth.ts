import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const oauthHandler = new Hono()
  .post(
    '/oauth/clients/register',
    sValidator(
      'json',
      v.object({
        client_name: v.pipe(
          v.string(),
          v.description('Human-readable name of the client application'),
        ),
        client_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's homepage"),
          ),
        ),
        logo_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's logo"),
          ),
        ),
        redirect_uris: v.pipe(
          v.array(v.pipe(v.string(), v.url())),
          v.description('Array of redirect URIs used by the client (maximum 10)'),
        ),
        client_type: v.optional(
          v.pipe(
            v.picklist(['public', 'confidential']),
            v.description(
              "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
            ),
          ),
        ),
        token_endpoint_auth_method: v.optional(
          v.pipe(
            v.picklist(['none', 'client_secret_basic', 'client_secret_post']),
            v.description(
              "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
            ),
          ),
        ),
        grant_types: v.optional(
          v.pipe(
            v.array(v.picklist(['authorization_code', 'refresh_token'])),
            v.description(
              'OAuth grant types the client will use (defaults to both if not specified)',
            ),
          ),
        ),
        response_types: v.optional(
          v.pipe(
            v.array(v.literal('code')),
            v.description('OAuth response types the client will use'),
          ),
        ),
        scope: v.optional(
          v.pipe(v.string(), v.description('Space-separated list of scope values')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/token',
    sValidator(
      'form',
      v.object({
        grant_type: v.pipe(
          v.picklist(['authorization_code', 'refresh_token']),
          v.description('The grant type being used'),
        ),
        code: v.optional(
          v.pipe(
            v.string(),
            v.description('Authorization code (required for authorization_code grant)'),
          ),
        ),
        redirect_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('Redirect URI (required for authorization_code grant)'),
          ),
        ),
        code_verifier: v.optional(
          v.pipe(
            v.string(),
            v.description('PKCE code verifier (required for authorization_code grant)'),
          ),
        ),
        refresh_token: v.optional(
          v.pipe(v.string(), v.description('Refresh token (required for refresh_token grant)')),
        ),
        client_id: v.optional(v.pipe(v.string(), v.description('OAuth client identifier'))),
        client_secret: v.optional(
          v.pipe(v.string(), v.description('OAuth client secret (for confidential clients)')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/authorize',
    sValidator(
      'query',
      v.object({
        response_type: v.literal('code'),
        client_id: v.string(),
        redirect_uri: v.pipe(v.string(), v.url()),
        scope: v.optional(v.string()),
        state: v.optional(v.string()),
        code_challenge: v.string(),
        code_challenge_method: v.literal('S256'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/authorizations/:authorization_id',
    sValidator('param', v.object({ authorization_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/authorizations/:authorization_id/consent',
    sValidator('param', v.object({ authorization_id: v.string() })),
    sValidator(
      'json',
      v.object({
        action: v.pipe(
          v.picklist(['approve', 'deny']),
          v.description('Whether to approve or deny the authorization'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
