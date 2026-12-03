import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClerkErrorsResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  AuthorizationInvalidResponse,
  DeletedObjectResponse,
  OAuthApplicationsResponse,
  OAuthApplicationWithSecretResponse,
  OAuthApplicationResponse,
} from '../components'

export const oauthApplicationsHandler = new Hono()
  .get(
    '/oauth_applications',
    describeRoute({
      operationId: 'ListOAuthApplications',
      summary: 'Get a list of OAuth applications for an instance',
      description:
        'This request returns the list of OAuth applications for an instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe OAuth applications are ordered by descending creation date.\nMost recent OAuth applications will be returned first.',
      tags: ['OAuth Applications'],
      responses: {
        '200': OAuthApplicationsResponse,
        '400': ClerkErrorsResponse,
        '403': AuthorizationInvalidResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        order_by: z.string().default('+created_at').exactOptional(),
        name_query: z.string().exactOptional(),
        client_id_metadata_document: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications',
    describeRoute({
      operationId: 'CreateOAuthApplication',
      summary: 'Create an OAuth application',
      description:
        'Creates a new OAuth application with the given name and callback URL for an instance.\nThe callback URL must be a valid URL.\nAll URL schemes are allowed such as `http://`, `https://`, `myapp://`, etc...\n\nTo pre-register a client identified by a Client ID Metadata Document (CIMD), set\n`client_id_metadata_document_url` instead. This requires the new OAuth provider. Only `name` and `scopes` may\nchange it: the metadata document defines the redirect URIs, and Clerk makes the client public with the consent\nscreen and PKCE, without device authorization or token exchange. A request that asks for anything else, such as\nredirect URIs or `consent_screen_enabled: false`, is rejected. When the instance\nalready has an implicitly provisioned client for the URL, that client becomes pre-registered and keeps its\nstored metadata, and its existing scopes unless `scopes` is non-empty. For a new client, the metadata document is fetched before the response is returned. If the\nfetch fails, the client is still registered and `client_id_metadata_document_details.metadata_status` is\n`error`. CIMD clients are public and never have a client secret.',
      tags: ['OAuth Applications'],
      responses: {
        '200': OAuthApplicationWithSecretResponse,
        '400': ClerkErrorsResponse,
        '403': AuthorizationInvalidResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      z.object({
        name: z
          .string()
          .meta({
            description:
              "The name of the new OAuth application.\nRequired, unless `client_id_metadata_document_url` is set: the name then defaults to the metadata\ndocument's `client_name`, or to the URL's host.\nMax length: 256",
          })
          .exactOptional(),
        client_id_metadata_document_url: z
          .string()
          .meta({
            description:
              "The HTTPS URL of a Client ID Metadata Document (CIMD), at most 512 bytes, with a path and without\ncredentials or a fragment. Pre-registers the client the document describes, using the URL as its\n`client_id`. Only `name` and `scopes` change the client. Other fields are rejected when they ask\nfor something a CIMD client can't have, such as redirect URIs or `consent_screen_enabled: false`.",
            examples: ['https://mcp-client.example.com/oauth/client-metadata.json'],
          })
          .exactOptional(),
        redirect_uris: z
          .array(z.string())
          .nullable()
          .meta({ description: 'An array of redirect URIs of the new OAuth application' })
          .exactOptional(),
        callback_url: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'The callback URL of the new OAuth application', deprecated: true })
          .exactOptional(),
        scopes: z
          .string()
          .max(1024)
          .nullable()
          .default('profile email')
          .meta({
            description:
              "Define the application's built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog.",
            examples: ['profile email public_metadata'],
          })
          .exactOptional(),
        consent_screen_enabled: z
          .boolean()
          .nullable()
          .default(true)
          .meta({
            description: 'True to enable a consent screen to display in the authentication flow.',
          })
          .exactOptional(),
        pkce_required: z
          .boolean()
          .nullable()
          .default(false)
          .meta({ description: 'True to require the Proof Key of Code Exchange (PKCE) flow.' })
          .exactOptional(),
        audience_uri: z
          .string()
          .nullable()
          .meta({
            description:
              'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
          })
          .exactOptional(),
        token_exchange_enabled: z
          .boolean()
          .meta({
            description:
              'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
          })
          .exactOptional(),
        adopt_audience_resource: z
          .boolean()
          .meta({
            description:
              "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
          })
          .exactOptional(),
        device_authorization_grant_enabled: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page.',
          })
          .exactOptional(),
        public: z
          .boolean()
          .nullable()
          .meta({
            description:
              'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth_applications/:oauth_application_id',
    describeRoute({
      operationId: 'GetOAuthApplication',
      summary: 'Retrieve an OAuth application by ID',
      description: 'Fetches the OAuth application whose ID matches the provided `id` in the path.',
      tags: ['OAuth Applications'],
      responses: {
        '200': OAuthApplicationResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', z.object({ oauth_application_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/oauth_applications/:oauth_application_id',
    describeRoute({
      operationId: 'DeleteOAuthApplication',
      summary: 'Delete an OAuth application',
      description:
        "Deletes the given OAuth application.\nThis is not reversible.\n\nDeleting a client identified by a Client ID Metadata Document removes it from the instance's pre-registered\nclients and revokes its tokens. Unless the instance only allows pre-registered clients, the client's next\nOAuth flow provisions it again as an implicitly allowed client.",
      tags: ['OAuth Applications'],
      responses: {
        '200': DeletedObjectResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', z.object({ oauth_application_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/oauth_applications/:oauth_application_id',
    describeRoute({
      operationId: 'UpdateOAuthApplication',
      summary: 'Update an OAuth application',
      description:
        "Updates an existing OAuth application.\n\nFor a client identified by a Client ID Metadata Document (`client_id_metadata_document` is true), only\n`name` and `scopes` can be updated. Its metadata document and Clerk define the other values, and a request\nthat would change one of them is rejected. An empty `scopes`\nvalue resets the client to the instance's default scopes.",
      tags: ['OAuth Applications'],
      responses: {
        '200': OAuthApplicationResponse,
        '400': ClerkErrorsResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', z.object({ oauth_application_id: z.string() })),
    validator(
      'json',
      z.strictObject({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The new name of the OAuth application.\nMax length: 256' })
          .exactOptional(),
        redirect_uris: z
          .array(z.string())
          .nullable()
          .meta({ description: 'An array of redirect URIs of the new OAuth application' })
          .exactOptional(),
        callback_url: z
          .string()
          .max(1024)
          .nullable()
          .meta({ description: 'The new callback URL of the OAuth application', deprecated: true })
          .exactOptional(),
        scopes: z
          .string()
          .max(1024)
          .nullable()
          .meta({
            description:
              "Replace the application's complete built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog. Required built-in scopes, such as `offline_access`, must be included in the replacement set, otherwise the request is rejected. Omit this field to leave all scope assignments unchanged.",
            examples: ['profile email offline_access public_metadata private_metadata'],
          })
          .exactOptional(),
        consent_screen_enabled: z
          .boolean()
          .nullable()
          .meta({
            description:
              'True to enable a consent screen to display in the authentication flow. This cannot be disabled for dynamically registered OAuth Applications.',
          })
          .exactOptional(),
        pkce_required: z
          .boolean()
          .nullable()
          .meta({ description: 'True to require the Proof Key of Code Exchange (PKCE) flow.' })
          .exactOptional(),
        audience_uri: z
          .string()
          .nullable()
          .meta({
            description:
              'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
          })
          .exactOptional(),
        token_exchange_enabled: z
          .boolean()
          .meta({
            description:
              'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
          })
          .exactOptional(),
        adopt_audience_resource: z
          .boolean()
          .meta({
            description:
              "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
          })
          .exactOptional(),
        device_authorization_grant_enabled: z
          .boolean()
          .nullable()
          .meta({
            description:
              'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page. Omit this field to leave the setting unchanged.',
          })
          .exactOptional(),
        public: z
          .boolean()
          .nullable()
          .meta({
            description:
              'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/oauth_applications/:oauth_application_id/logo',
    describeRoute({
      operationId: 'UploadOAuthApplicationLogo',
      summary: 'Upload a logo for the OAuth application',
      description:
        "Set or replace an OAuth application's logo by uploading an image file.\nThis endpoint uses the `multipart/form-data` request content type and accepts a file of image type.\nThe file size cannot exceed 10MB.\nOnly the following file content types are supported: `image/jpeg`, `image/png`, `image/gif`, `image/webp`.\nClients identified by a Client ID Metadata Document don't support custom logos. Their `client_image_url` is\nthe logo Clerk imports from the metadata document's `logo_uri`.",
      tags: ['OAuth Applications'],
      responses: {
        '200': OAuthApplicationResponse,
        '400': ClerkErrorsResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '413': ClerkErrorsResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', z.object({ oauth_application_id: z.string() })),
    validator(
      'form',
      z.object({
        uploader_user_id: z
          .string()
          .meta({ description: 'The ID of the user that will be credited with the image upload.' })
          .exactOptional(),
        file: z.file(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/:oauth_application_id/rotate_secret',
    describeRoute({
      operationId: 'RotateOAuthApplicationSecret',
      summary: 'Rotate the client secret of the given OAuth application',
      description:
        "Rotates the OAuth application's client secret.\nWhen the client secret is rotated, make sure to update it in authorized OAuth clients.\nClients identified by a Client ID Metadata Document are public and have no client secret to rotate.",
      tags: ['OAuth Applications'],
      responses: {
        '200': OAuthApplicationWithSecretResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', z.object({ oauth_application_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/:oauth_application_id/revoke_token',
    describeRoute({
      operationId: 'RevokeOAuthApplicationToken',
      summary: 'Revoke an OAuth application token',
      description:
        'Revoke both OAuth access token and refresh token for the associated grant for the given OAuth application.\nThe request may specify either token.\nJWT access tokens cannot be revoked.',
      tags: ['OAuth Applications'],
      responses: {
        '204': { description: 'Token revoked' },
        '400': ClerkErrorsResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', z.object({ oauth_application_id: z.string() })),
    validator(
      'json',
      z.strictObject({
        token: z
          .string()
          .meta({
            description:
              'The opaque OAuth access token or refresh token to revoke. All tokens associated with the same OAuth grant are also revoked.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth_applications/access_tokens/verify',
    describeRoute({
      operationId: 'verifyOAuthAccessToken',
      summary: 'Verify an OAuth Access Token',
      tags: ['OAuth Access Tokens'],
      responses: {
        '200': {
          description: '200 OK',
          content: {
            'application/json': {
              schema: resolver(
                z.union([
                  z.strictObject({
                    object: z
                      .literal('clerk_idp_oauth_access_token')
                      .meta({ examples: ['clerk_idp_oauth_access_token'] }),
                    id: z
                      .string()
                      .regex(/^oat_[0-9A-Fa-f]{32}$/)
                      .meta({ examples: ['oat_0ef5a7a33d87ed87ee7954c845d80450'] }),
                    client_id: z
                      .string()
                      .meta({ examples: ['client_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                    subject: z
                      .string()
                      .regex(/^user_\w{27}$/)
                      .meta({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
                    scopes: z.array(z.string()).meta({ examples: [['read', 'write']] }),
                    aud: z
                      .array(z.string())
                      .meta({
                        description:
                          'The audiences of the access token. Omitted when no audience is set.',
                        examples: [['https://api.example.com']],
                      })
                      .exactOptional(),
                    act: z
                      .object({
                        iss: z.string().exactOptional(),
                        sub: z.string(),
                        act: z
                          .object({ iss: z.string().exactOptional(), sub: z.string() })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'The actor chain of an access token issued by an OAuth 2.0 Token Exchange (RFC 8693 section 4.1). Omitted for other access tokens.',
                        examples: [
                          {
                            iss: 'https://clerk.example.com',
                            sub: 'client_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
                            act: {
                              iss: 'https://clerk.example.com',
                              sub: 'client_3yiGkFJ6Y3rXSwuW24CaTk9I7El',
                            },
                          },
                        ],
                      })
                      .exactOptional(),
                    org_id: z
                      .string()
                      .meta({
                        description:
                          'The default organization of the grant. Omitted when the grant has none.',
                      })
                      .exactOptional(),
                    granted_orgs: z
                      .array(z.object({ id: z.string().min(1), name: z.string() }))
                      .meta({
                        description:
                          'The organizations the user granted in one consent, default first. Present only when two or more were granted.',
                      })
                      .exactOptional(),
                    revoked: z.boolean().meta({ examples: [false] }),
                    revocation_reason: z
                      .string()
                      .nullable()
                      .meta({ examples: ['Revoked by user'] }),
                    expired: z.boolean().meta({ examples: [false] }),
                    expiration: z
                      .number()
                      .nullable()
                      .meta({ examples: [1716883200] }),
                    created_at: z.number().meta({ examples: [1716883200] }),
                    updated_at: z.number().meta({ examples: [1716883200] }),
                  }),
                  z.strictObject({
                    active: z
                      .literal(false)
                      .meta({
                        description: 'Indicates that a JWT access token is not active (expired)',
                        examples: [false],
                      }),
                  }),
                ]),
              ),
            },
          },
        },
        '400': {
          description: '400 Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['Bad Request'] }),
                      long_message: z
                        .string()
                        .meta({
                          examples: ["Invalid 'url_parameter.example': Failed regex check"],
                        }),
                      code: z.string().meta({ examples: ['bad_request'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '404': {
          description: '404 Not Found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  errors: z.array(
                    z.object({
                      message: z.string().meta({ examples: ['some details about the error'] }),
                      long_message: z.string().meta({ examples: ['some details about the error'] }),
                      code: z.string().meta({ examples: ['some_error_code'] }),
                    }),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.object({
        access_token: z
          .string()
          .meta({ description: 'The access token to verify.', examples: ['XXXXXXXXXXXXXX'] })
          .exactOptional(),
        secret: z
          .string()
          .meta({
            description:
              'The access token to verify. This is deprecated, use `access_token` instead.',
            examples: ['XXXXXXXXXXXXXX'],
            deprecated: true,
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
