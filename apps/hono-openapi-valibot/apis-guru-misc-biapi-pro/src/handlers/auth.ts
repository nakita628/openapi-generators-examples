import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const authHandler = new Hono()
  .post(
    '/auth/init',
    describeRoute({
      description:
        'This endpoint creates a new temporary token related to a new anonymous user.<br><br>It will expire 30 minutes after.<br><br>Note: if you supply client_id and client_secret, or if you call this endpoint with the manage_token, the token will be permanent.<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  auth_token: v.pipe(
                    v.string(),
                    v.description('new token created for the new anonymous user'),
                  ),
                  expires_in: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('duration in seconds of the token validity'),
                    ),
                  ),
                  type: v.pipe(v.string(), v.description('type of the token')),
                }),
              ),
            },
            auth_token: {
              examples: {
                response: {
                  value:
                    'A37mwXNCblbWX0LrvpRq60sZ6NBft/t5tsHhADie56/TJscwSi8NSjVmUIf6iLqpDwPe6lyFXM3z7E/zKf9eRHUWzx4QryEgmCtwZ0XgQb9SE+HwaenwqwTuv1gHZD+n',
                },
              },
            },
            expires_in: { examples: { response: { value: 1800 } } },
            type: { examples: { response: { value: 'temporary' } } },
          },
          description: '',
        },
      },
      summary: 'Create a new anonymous user',
      tags: ['Authentication'],
    }),
    validator(
      'form',
      v.partial(
        v.object({
          client_id: v.pipe(v.string(), v.description('ID of the client')),
          client_secret: v.pipe(v.string(), v.description('secret of the client')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/jwt',
    describeRoute({
      description:
        'This endpoint generates a new jwt token for the user. This token will last the time in minutes given by the config key auth.default_token_expire (permanent if this the parameter expire=False is given)<br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  jwt_token: v.pipe(v.string(), v.description('the jwt token')),
                  payload: v.pipe(
                    v.object({}),
                    v.description('the payload contained in the jwt token'),
                  ),
                }),
              ),
            },
            jwt_token: {
              examples: {
                response: {
                  value:
                    'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZF91c2VyIjozMywiYXVkIjoibG9jYWxob3N0OjMxNTgiLCJpc3MiOjE5ODM4OTgyLCJleHAiOjE1Mzg1OTY2OTcsInNjb3BlIjoiIiwiaWF0IjoxNTM4NTk0ODk3LCJ0eXBlIjoic2hhcmVkX2FjY2VzcyJ9.Tesc90tQ35Fk2SbRXw_Da1Ec-AwAzi104N-hrZWyBeXYkoao6512Ym8v_3207zm-bE1mRDjmQJQN0bbvImZlNGKA8JqoxbXF5l8eetXnv-U9yZXp9ScpUoNWxrRbtyyiwIGWDsRjCjOXcrVvzYd0oJ2RpUXR2NFyCCRjuMJFU87ojGj9eHo5e1B78vB1xZe3c3Yyx8bCvm0Qe2JjoSuhnXgMzAuLQm2KHha_9iHuQBC4zmmICOvNsQ5gBWAnf0W0IYHTZG1vioGNstX05nYiGSSlmzP6HgA5CmB2A57rBERFYB7V59wSQJzUyVOpCOuPCp7zPkRNfgFsZqqACg-DDg',
                },
              },
            },
            payload: {
              examples: {
                response: {
                  value: {
                    aud: 'localhost:3158',
                    exp: 1538596697,
                    iat: 1538594897,
                    id_user: 33,
                    iss: 19838982,
                    scope: '',
                    type: 'sharedAccess',
                  },
                },
              },
            },
          },
          description: '',
        },
      },
      summary: 'Generate a user jwt token',
      tags: ['Authentication'],
    }),
    validator(
      'form',
      v.partial(
        v.object({
          client_id: v.pipe(v.string(), v.description('id of the client')),
          client_secret: v.pipe(v.string(), v.description('secret for the client')),
          expire: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'if set to True, the token will expire n minutes after its creation, n being the value of configuration key auth.default_token_expire (default: True)',
            ),
          ),
          id_user: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'user for whom the token has to be generated. If not supplied, a user will be created',
            ),
          ),
          scope: v.pipe(v.string(), v.description('scope requested for the token')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/renew',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            access_token: {
              examples: {
                response: {
                  value:
                    'A37mwXNCblbWX0LrvpRq60sZ6NBft/t5tsHhADie56/TJscwSi8NSjVmUIf6iLqpDwPe6lyFXM3z7E/zKf9eRHUWzx4QryEgmCtwZ0XgQb9SE+HwaenwqwTuv1gHZD+n',
                },
              },
            },
            'application/json': {
              schema: resolver(
                v.object({
                  access_token: v.pipe(
                    v.string(),
                    v.description('the access token transformed from the temporary one'),
                  ),
                  token_type: v.pipe(v.string(), v.description('the access token type')),
                }),
              ),
            },
            token_type: { examples: { response: { value: 'Bearer' } } },
          },
          description: '',
        },
      },
      summary: 'Get a new access token given an user id and client credentials',
      tags: ['Authentication'],
    }),
    validator(
      'form',
      v.object({
        client_id: v.pipe(v.string(), v.description('ID of the client')),
        client_secret: v.pipe(v.string(), v.description('secret of the client')),
        grant_type: v.optional(
          v.pipe(v.string(), v.description('default is "client_credentials"')),
        ),
        id_user: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('id of the user to generate a token for'),
        ),
        revoke_previous: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('if true, all other permanent tokens for the user will be deleted'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/token',
    describeRoute({
      description:
        'Request a new user token by giving an username and a password. Or a manage payment token by giving a client<br><br><br><br>',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  expires_in: v.optional(
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('duration in seconds of the token validity'),
                    ),
                  ),
                  scope: v.pipe(v.string(), v.description('the token scope')),
                  token: v.pipe(v.string(), v.description('the requested token')),
                }),
              ),
            },
            profile: { examples: { response: { value: {} } } },
            scope: { examples: { response: { value: '' } } },
            token: {
              examples: {
                response: {
                  value:
                    'A37mwXNCblbWX0LrvpRq60sZ6NBft/t5tsHhADie56/TJscwSi8NSjVmUIf6iLqpDwPe6lyFXM3z7E/zKf9eRHUWzx4QryEgmCtwZ0XgQb9SE+HwaenwqwTuv1gHZD+n',
                },
              },
            },
            user: { examples: { response: { value: {} } } },
          },
          description: '',
        },
      },
      summary: 'Login to API with credentials',
      tags: ['PFM'],
    }),
    validator(
      'form',
      v.object({
        application: v.pipe(v.string(), v.description('application name')),
        grant_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'password when requesting a user token and client_credentials for a payment manage token (default: password)',
            ),
          ),
        ),
        password: v.pipe(v.string(), v.description('password')),
        scope: v.optional(v.pipe(v.string(), v.description('scope requested for the token'))),
        username: v.pipe(v.string(), v.description('username')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/token',
    describeRoute({
      description: 'This endpoint removes the token in use.<br><br>',
      responses: { '200': { description: 'standard HTTP response' } },
      summary: 'Remove user access',
      tags: ['Authentication', 'PFM'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/token/access',
    describeRoute({
      description:
        'In order to register a new user with the OAuth 2 process, the client has to call this endpoint to request a granted access_token with the received temporary code.<br><br>',
      responses: {
        '200': {
          content: {
            access_token: {
              examples: {
                response: {
                  value:
                    'A37mwXNCblbWX0LrvpRq60sZ6NBft/t5tsHhADie56/TJscwSi8NSjVmUIf6iLqpDwPe6lyFXM3z7E/zKf9eRHUWzx4QryEgmCtwZ0XgQb9SE+HwaenwqwTuv1gHZD+n',
                },
              },
            },
            'application/json': {
              schema: resolver(
                v.object({
                  access_token: v.pipe(
                    v.string(),
                    v.description('the access token transformed from the temporary one'),
                  ),
                  token_type: v.pipe(v.string(), v.description('the access token type')),
                }),
              ),
            },
            token_type: { examples: { response: { value: 'Bearer' } } },
          },
          description: '',
        },
      },
      summary: 'Transform a temporary code to a access_token',
      tags: ['Authentication'],
    }),
    validator(
      'form',
      v.object({
        client_id: v.pipe(v.string(), v.description('ID of the client')),
        client_secret: v.pipe(v.string(), v.description('secret of the client')),
        code: v.pipe(v.string(), v.description("user's temporary code")),
        grant_type: v.optional(
          v.pipe(v.string(), v.description('default is "authorization_code"')),
        ),
        redirect_uri: v.optional(v.pipe(v.string(), v.description('redirect uri used by user'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/token/code',
    describeRoute({
      description:
        "This endpoint generates a new temporary token for the user.<br><br>In case the access_token is used by a trusted device, and you want to let another one (for example a web browser) access to user resources, use this service to create a token which will expire in 30 minutes.<br><br>Additionally, you can also generate a temporary single-use token by specifying 'type=singleAccess' as query parameter. A single-use token can only be used once no matter the endpoint being accessed.<br><br>",
      responses: {
        '200': {
          content: {
            access: { examples: { response: { value: 'standard' } } },
            'application/json': {
              schema: resolver(
                v.object({
                  access: v.pipe(
                    v.string(),
                    v.description('the reusability of a token (standard or single use)'),
                  ),
                  code: v.pipe(v.string(), v.description('the temporary token')),
                  expires_in: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('duration in seconds of the token validity'),
                  ),
                  type: v.pipe(v.object({}), v.description('the token type')),
                }),
              ),
            },
            code: {
              examples: {
                response: {
                  value:
                    'A37mwXNCblbWX0LrvpRq60sZ6NBft/t5tsHhADie56/TJscwSi8NSjVmUIf6iLqpDwPe6lyFXM3z7E/zKf9eRHUWzx4QryEgmCtwZ0XgQb9SE+HwaenwqwTuv1gHZD+n',
                },
              },
            },
            expires_in: { examples: { response: { value: 1800 } } },
            type: { examples: { response: { value: 'temporary' } } },
          },
          description: '',
        },
      },
      summary: 'Generate a user temporary token',
      tags: ['Authentication'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
