import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  auth_token: z
                    .string()
                    .meta({ description: 'new token created for the new anonymous user' }),
                  expires_in: z
                    .int()
                    .meta({ description: 'duration in seconds of the token validity' })
                    .exactOptional(),
                  type: z.string().meta({ description: 'type of the token' }),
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
      z.object({
        client_id: z.string().meta({ description: 'ID of the client' }).exactOptional(),
        client_secret: z.string().meta({ description: 'secret of the client' }).exactOptional(),
      }),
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
                z.object({
                  jwt_token: z.string().meta({ description: 'the jwt token' }),
                  payload: z
                    .object({})
                    .meta({ description: 'the payload contained in the jwt token' }),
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
      z.object({
        client_id: z.string().meta({ description: 'id of the client' }).exactOptional(),
        client_secret: z.string().meta({ description: 'secret for the client' }).exactOptional(),
        expire: z
          .stringbool()
          .meta({
            description:
              'if set to True, the token will expire n minutes after its creation, n being the value of configuration key auth.default_token_expire (default: True)',
          })
          .exactOptional(),
        id_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'user for whom the token has to be generated. If not supplied, a user will be created',
          })
          .exactOptional(),
        scope: z.string().meta({ description: 'scope requested for the token' }).exactOptional(),
      }),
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
                z.object({
                  access_token: z
                    .string()
                    .meta({ description: 'the access token transformed from the temporary one' }),
                  token_type: z.string().meta({ description: 'the access token type' }),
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
      z.object({
        client_id: z.string().meta({ description: 'ID of the client' }),
        client_secret: z.string().meta({ description: 'secret of the client' }),
        grant_type: z
          .string()
          .meta({ description: 'default is "client_credentials"' })
          .exactOptional(),
        id_user: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'id of the user to generate a token for' }),
        revoke_previous: z
          .stringbool()
          .meta({ description: 'if true, all other permanent tokens for the user will be deleted' })
          .exactOptional(),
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
                z.object({
                  expires_in: z
                    .int()
                    .meta({ description: 'duration in seconds of the token validity' })
                    .exactOptional(),
                  scope: z.string().meta({ description: 'the token scope' }),
                  token: z.string().meta({ description: 'the requested token' }),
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
      z.object({
        application: z.string().meta({ description: 'application name' }),
        grant_type: z
          .string()
          .meta({
            description:
              'password when requesting a user token and client_credentials for a payment manage token (default: password)',
          })
          .exactOptional(),
        password: z.string().meta({ description: 'password' }),
        scope: z.string().meta({ description: 'scope requested for the token' }).exactOptional(),
        username: z.string().meta({ description: 'username' }),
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
                z.object({
                  access_token: z
                    .string()
                    .meta({ description: 'the access token transformed from the temporary one' }),
                  token_type: z.string().meta({ description: 'the access token type' }),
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
      z.object({
        client_id: z.string().meta({ description: 'ID of the client' }),
        client_secret: z.string().meta({ description: 'secret of the client' }),
        code: z.string().meta({ description: "user's temporary code" }),
        grant_type: z
          .string()
          .meta({ description: 'default is "authorization_code"' })
          .exactOptional(),
        redirect_uri: z.string().meta({ description: 'redirect uri used by user' }).exactOptional(),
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
                z.object({
                  access: z
                    .string()
                    .meta({ description: 'the reusability of a token (standard or single use)' }),
                  code: z.string().meta({ description: 'the temporary token' }),
                  expires_in: z
                    .int()
                    .meta({ description: 'duration in seconds of the token validity' }),
                  type: z.object({}).meta({ description: 'the token type' }),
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
