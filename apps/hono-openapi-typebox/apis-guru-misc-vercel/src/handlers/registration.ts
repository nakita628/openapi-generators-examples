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

export const registrationHandler = new Hono()
  .post(
    '/registration',
    describeRoute({
      description:
        'Request a new login for a user to get a token. This will respond with a verification token and send an email to confirm the request. Once confirmed you can use the verification token to get an authentication token.',
      operationId: 'emailLogin',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    securityCode: Type.String({
                      description:
                        'The code the user is going to receive on the email. **Must** be displayed to the user so they can verify the request is the correct.',
                      examples: ['Practical Saola'],
                    }),
                    token: Type.String({
                      description: 'The token used to verify the user accepted the login request',
                      examples: ['T1dmvPu36nmyYisXAs7IRzcR'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'The request was successful and an email was sent',
        },
        '400': {
          description:
            'One of the provided values in the request body is invalid.\nThe provided email is invalid because the owner is blocked',
        },
      },
      security: [],
      summary: 'Login with email',
      tags: ['authentication'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email: Type.String({ description: 'The user email.', examples: ['user@mail.com'] }),
          tokenName: Type.Optional(
            Type.String({
              description:
                'The desired name for the token. It will be displayed on the user account details.',
              examples: ['Your Client App Name'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/registration/verify',
    describeRoute({
      description:
        'Verify the user accepted the login request and get a authentication token. The user email address and the token received after requesting the login must be added to the URL as a query string with the names `email` and `token`.',
      operationId: 'verifyToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    email: Type.String({
                      description: 'Email address of the authenticated user.',
                      examples: ['amy@example.com'],
                    }),
                    teamId: Type.Optional(
                      Type.String({
                        description:
                          'When completing SAML Single Sign-On authentication, this will be the ID of the Team that was authenticated for.',
                        examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                      }),
                    ),
                    token: Type.String({
                      description:
                        'The user authentication token that can be used to perform API requests.',
                      examples: ['1ioXyz9Ue4xdCYGROet1dlKd'],
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'The verification was successful.',
        },
        '400': {
          description:
            'One of the provided values in the request query is invalid.\nThe provided token exists but is not yet confirmed',
        },
        '403': {
          description:
            'You do not have permission to access this resource.\nThe verification sso token is invalid or not found\nThe verification token is invalid or not found',
        },
        '404': { description: '' },
      },
      security: [],
      summary: 'Verify a login request to get an authentication token',
      tags: ['authentication'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(Type.String({ description: 'Email to verify the login.' })),
          token: Type.String({ description: 'The token returned when the login was requested.' }),
          tokenName: Type.Optional(
            Type.String({
              description:
                'The desired name for the token. It will be displayed on the user account details.',
              examples: ['Your Client App Name'],
            }),
          ),
          ssoUserId: Type.Optional(
            Type.String({
              description:
                'The SAML Profile ID, when connecting a SAML Profile to a Team member for the first time.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
