import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuthRecipeUserSchema,
  TokenSchema,
  EmailVerificationVerifyTokenRequestSchema,
  ThirdPartyIdSchema,
  ThirdPartyUserIdSchema,
  ThirdPartyEmailSchema,
  IsVerifiedSchema,
  EmailSchema,
  PasswordSchema,
  UserIdSchema,
  RoleSchema,
  PaginationTokenSchema,
  PhoneNumberSchema,
  CodeIdSchema,
  DeviceIdSchema,
  PreAuthSessionIdSchema,
  UserInputCodeSchema,
  LinkCodeSchema,
  CodeLifetimeSchema,
  StatusOKSchema,
  OauthClientSchema,
  UserMetadataSchema,
  UserMetadataUpdateSchema,
  UserDataInJWTSchema,
  UserDataInDatabaseSchema,
  EnableAntiCsrfSchema,
  HandleSchema,
  MessageSchema,
  SessionSchema,
  CookieInfoSchema,
  ExpirySchema,
  TimeCreatedSchema,
  SessionHandlesSchema,
  CreateJWTPayloadSchema,
  CreateJWTAlgorithmSchema,
  JwksDomainSchema,
  JwtValiditySchema,
  JwkSchema,
  UnauthorisedMessageResponseSchema,
  StatusOKResponseSchema,
  WrongCredentialsResponseSchema,
  UnknownUserIdResponseSchema,
  UnknownRoleResponseSchema,
  TokenTheftResponseSchema,
  TryRefreshTokenResponseSchema,
  TenantIdSchema,
  ThirdPartyProviderConfigSchema,
  TenantInputSchema,
  TenantInputV2Schema,
  TenantConfigSchema,
  TenantConfigV2Schema,
  OauthErrorSchema,
  _400Response,
  _401Response,
  _402Response,
  _404Response,
  _500Response,
  HelloResponse,
} from '../components'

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

export const appidAppIdHandler = new Hono()
  .get(
    '/appid-<appId>/recipe/accountlinking/user/primary/check',
    describeRoute({
      tags: ['Account Linking Recipe'],
      operationId: 'canCreatePrimaryUser',
      description: 'Check if primary user can be created for given user id\n',
      responses: {
        '200': {
          description: 'Indicates success with the status and canCreatePrimaryUser properties',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      wasAlreadyAPrimaryUser: Type.Optional(Type.Boolean({ examples: [true] })),
                    }),
                    Type.Object({
                      status: Type.Optional(
                        Type.Literal(
                          'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                        ),
                      ),
                      primaryUserId: Type.Optional(
                        Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
                      ),
                      description: Type.Optional(Type.String()),
                    }),
                    Type.Object({
                      status: Type.Optional(
                        Type.Literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'),
                      ),
                      primaryUserId: Type.Optional(
                        Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
                      ),
                      description: Type.Optional(Type.String()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          recipeUserId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/accountlinking/user/link/check',
    describeRoute({
      tags: ['Account Linking Recipe'],
      operationId: 'canLinkAccounts',
      description: 'Check if accounts can be linked for given primary and recipe user id\n',
      responses: {
        '200': {
          description: 'Indicates success with the status prop',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      accountsAlreadyLinked: Type.Optional(Type.Boolean({ examples: [true] })),
                    }),
                    Type.Object({
                      status: Type.Optional(
                        Type.Literal(
                          'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                        ),
                      ),
                      primaryUserId: Type.Optional(
                        Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
                      ),
                      description: Type.Optional(Type.String()),
                    }),
                    Type.Object({
                      status: Type.Optional(
                        Type.Literal(
                          'RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                        ),
                      ),
                      primaryUserId: Type.Optional(
                        Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
                      ),
                      description: Type.Optional(Type.String()),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('INPUT_USER_IS_NOT_A_PRIMARY_USER')),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          primaryUserId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          recipeUserId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/primary',
    describeRoute({
      tags: ['Account Linking Recipe'],
      operationId: 'createPrimaryUser',
      description: 'Create a primary user for given user id\n',
      responses: {
        '200': {
          description: 'Indicates success with the status and primaryUserId properties',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      wasAlreadyAPrimaryUser: Type.Optional(Type.Boolean({ examples: [true] })),
                      user: Type.Optional(AuthRecipeUserSchema),
                    }),
                    Type.Object({
                      status: Type.Optional(
                        Type.Literal(
                          'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                        ),
                      ),
                      primaryUserId: Type.Optional(
                        Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
                      ),
                      description: Type.Optional(Type.String()),
                    }),
                    Type.Object({
                      status: Type.Optional(
                        Type.Literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'),
                      ),
                      primaryUserId: Type.Optional(
                        Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
                      ),
                      description: Type.Optional(Type.String()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          recipeUserId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/link',
    describeRoute({
      tags: ['Account Linking Recipe'],
      operationId: 'linkAccounts',
      description: 'Link accounts for given primary and recipe user id\n',
      responses: {
        '200': {
          description: 'Indicates success with the status and accountsAlreadyLinked properties',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      accountsAlreadyLinked: Type.Optional(Type.Boolean({ examples: [true] })),
                      user: Type.Optional(AuthRecipeUserSchema),
                    }),
                    Type.Object({
                      status: Type.Optional(
                        Type.Literal(
                          'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                        ),
                      ),
                      primaryUserId: Type.Optional(
                        Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
                      ),
                      description: Type.Optional(Type.String()),
                    }),
                    Type.Object({
                      status: Type.Optional(
                        Type.Literal(
                          'RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                        ),
                      ),
                      primaryUserId: Type.Optional(
                        Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
                      ),
                      user: Type.Optional(AuthRecipeUserSchema),
                      description: Type.Optional(Type.String()),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('INPUT_USER_IS_NOT_A_PRIMARY_USER')),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          primaryUserId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          recipeUserId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/accountlinking/user/unlink',
    describeRoute({
      tags: ['Account Linking Recipe'],
      operationId: 'unlinkAccounts',
      description: 'Unlink accounts for given recipe user id\n',
      responses: {
        '200': {
          description: 'Indicates success with the status and accountsUnlinked properties',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      wasRecipeUserDeleted: Type.Optional(Type.Boolean({ examples: [true] })),
                      wasLinked: Type.Optional(Type.Boolean({ examples: [true] })),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          recipeUserId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/totp/device',
    describeRoute({
      tags: ['Totp Recipe'],
      operationId: 'updateTotpDeviceName',
      description: 'Update the name of a TOTP device for a user.\n',
      responses: {
        '200': {
          description: 'Indicates success with the status property',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({ status: Type.Optional(StatusOKSchema) }),
                    Type.Object({ status: Type.Optional(Type.Literal('UNKNOWN_DEVICE_ERROR')) }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('DEVICE_ALREADY_EXISTS_ERROR')),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          userId: UserIdSchema,
          existingDeviceName: Type.String({ examples: ['My Authy App'] }),
          newDeviceName: Type.String({ examples: ['A better name for my TOTP device'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/totp/device',
    describeRoute({
      tags: ['Totp Recipe'],
      operationId: 'createTotpDevice',
      description: 'Add a TOTP device for a user and enable TOTP if not already enabled.\n',
      responses: {
        '200': {
          description: 'Indicates success with the status and secret properties',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      secret: Type.Optional(Type.String({ examples: ['JBSWY3DPEHPK3PXP'] })),
                      deviceName: Type.Optional(Type.String({ examples: ['d1'] })),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('DEVICE_ALREADY_EXISTS_ERROR')),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          userId: UserIdSchema,
          deviceName: Type.Optional(Type.String({ examples: ['My Authy App'] })),
          skew: Type.Number({ examples: [0] }),
          period: Type.Number({ examples: [30] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/totp/device/list',
    describeRoute({
      tags: ['Totp Recipe'],
      operationId: 'getTotpDevices',
      description: 'Retrieve a list of TOTP devices for a user.\n',
      responses: {
        '200': {
          description: 'Retrives all TOTP devices',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: StatusOKSchema,
                      devices: Type.Optional(
                        Type.Array(
                          Type.Object({
                            name: Type.Optional(Type.String()),
                            period: Type.Optional(Type.Number()),
                            skew: Type.Optional(Type.Number()),
                            verified: Type.Optional(Type.Boolean()),
                          }),
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/totp/device/remove',
    describeRoute({
      tags: ['Totp Recipe'],
      operationId: 'removeTotpDevice',
      description:
        'Remove a TOTP device for a user. If all devices are removed, TOTP is disabled for the user.\n',
      responses: {
        '200': {
          description: 'Indicates success with the status property',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      didDeviceExist: Type.Optional(Type.Boolean({ examples: [true] })),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          userId: UserIdSchema,
          deviceName: Type.String({ examples: ['My Authy App'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/totp/verify',
    describeRoute({
      tags: ['Totp Recipe'],
      operationId: 'verifyTotpCode',
      description: 'Check if a TOTP code is valid against any of the TOTP devices for a user.\n',
      responses: {
        '200': {
          description: 'Indicates success with the status property',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({ status: Type.Optional(StatusOKSchema) }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('INVALID_TOTP_ERROR')),
                      currentNumberOfFailedAttempts: Type.Optional(Type.Number({ examples: [2] })),
                      maxNumberOfFailedAttempts: Type.Optional(Type.Number({ examples: [5] })),
                    }),
                    Type.Object({ status: Type.Optional(Type.Literal('UNKNOWN_USER_ID_ERROR')) }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('LIMIT_REACHED_ERROR')),
                      retryAfterMs: Type.Optional(Type.Number({ examples: [90000] })),
                      currentNumberOfFailedAttempts: Type.Optional(Type.Number({ examples: [2] })),
                      maxNumberOfFailedAttempts: Type.Optional(Type.Number({ examples: [5] })),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          userId: UserIdSchema,
          totp: Type.String({ examples: ['123456'] }),
          allowUnverifiedDevices: Type.Boolean({ examples: [false] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/totp/device/verify',
    describeRoute({
      tags: ['Totp Recipe'],
      operationId: 'verifyTotpDevice',
      description:
        'Mark a TOTP device as verified if the given TOTP code is valid for that device.\n',
      responses: {
        '200': {
          description: 'Indicates success with the status property',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      wasAlreadyVerified: Type.Optional(Type.Boolean({ examples: [false] })),
                    }),
                    Type.Object({ status: Type.Optional(Type.Literal('UNKNOWN_DEVICE_ERROR')) }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('INVALID_TOTP_ERROR')),
                      currentNumberOfFailedAttempts: Type.Optional(Type.Number({ examples: [2] })),
                      maxNumberOfFailedAttempts: Type.Optional(Type.Number({ examples: [5] })),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('LIMIT_REACHED_ERROR')),
                      retryAfterMs: Type.Optional(Type.Number({ examples: [90000] })),
                      currentNumberOfFailedAttempts: Type.Optional(Type.Number({ examples: [2] })),
                      maxNumberOfFailedAttempts: Type.Optional(Type.Number({ examples: [5] })),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          userId: UserIdSchema,
          deviceName: Type.String({ examples: ['My Authy App'] }),
          totp: Type.String({ examples: ['123456'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/userid/map',
    describeRoute({
      tags: ['UserIdMapping Recipe'],
      operationId: 'userIdMappingGetMapping',
      description: 'Retrieve a UserIdMapping\n',
      responses: {
        '200': {
          description: 'Retrives a userId mapping',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: StatusOKSchema,
                      superTokensUserId: UserIdSchema,
                      externalUserId: Type.String({ examples: ['externalId'] }),
                      externalUserIdInfo: Type.Optional(
                        Type.String({ examples: ['Info about external userId'] }),
                      ),
                    }),
                    Type.Object({ status: Type.Optional(Type.Literal('UNKNOWN_MAPPING_ERROR')) }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.String(),
          userIdType: Type.Optional(
            Type.Union([
              Type.Literal('SUPERTOKENS'),
              Type.Literal('EXTERNAL'),
              Type.Literal('ANY'),
            ]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/userid/map',
    describeRoute({
      tags: ['UserIdMapping Recipe'],
      operationId: 'userIdMappingCreateMapping',
      description: 'Create a mapping between a SuperTokens userId and an external userId.\n',
      responses: {
        '200': {
          description: 'Indicates success with the status property',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({ status: Type.Optional(StatusOKSchema) }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('UNKNOWN_SUPERTOKENS_USER_ID_ERROR')),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('USER_ID_MAPPING_ALREADY_EXISTS_ERROR')),
                      doesSuperTokensUserIdExist: Type.Optional(Type.Boolean()),
                      doesExternalUserIdExist: Type.Optional(Type.Boolean()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          superTokensUserId: UserIdSchema,
          externalUserId: Type.String({ examples: ['externalId'] }),
          externalUserIdInfo: Type.Optional(
            Type.String({ examples: ['Info about external userId'] }),
          ),
          force: Type.Optional(Type.Boolean()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/userid/map/remove',
    describeRoute({
      tags: ['UserIdMapping Recipe'],
      operationId: 'userIdMappingRemoveMapping',
      description: 'Delete a mapping between a SuperTokens userId and an external userId.\n',
      responses: {
        '200': {
          description: 'Indicates success with the status property',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    didMappingExist: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          userId: UserIdSchema,
          userIdType: Type.Optional(
            Type.Union([
              Type.Literal('SUPERTOKENS'),
              Type.Literal('EXTERNAL'),
              Type.Literal('ANY'),
            ]),
          ),
          force: Type.Optional(Type.Boolean()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/userid/external-user-id-info',
    describeRoute({
      tags: ['UserIdMapping Recipe'],
      operationId: 'userIdMappingUpateExternalUserIdInfo',
      description: 'Update or delete externalUserIdInfo\n',
      responses: {
        '200': {
          description: 'Indicates success with the status property',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({ status: Type.Optional(StatusOKSchema) }),
                    Type.Object({ status: Type.Optional(Type.Literal('UNKNOWN_MAPPING_ERROR')) }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          userId: UserIdSchema,
          userIdType: Type.Optional(
            Type.Union([
              Type.Literal('SUPERTOKENS'),
              Type.Literal('EXTERNAL'),
              Type.Literal('ANY'),
            ]),
          ),
          externalUserIdInfo: Type.Union([
            Type.String({ examples: ['new external userId info'] }),
            Type.Null(),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/check',
    describeRoute({
      tags: ['Passwordless Recipe'],
      operationId: 'passwordlessCheckCode',
      description:
        'Tries to check if the passed userInputCode+deviceId combo or the linkCode is valid\n',
      responses: {
        '200': {
          description: 'Indicates success with the status property',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      consumedDevice: Type.Optional(
                        Type.Object({
                          preAuthSessionId: PreAuthSessionIdSchema,
                          failedCodeInputAttemptCount: Type.Number({ examples: [2] }),
                          email: Type.Optional(EmailSchema),
                          phoneNumber: Type.Optional(PhoneNumberSchema),
                        }),
                      ),
                    }),
                    Type.Object({
                      status: Type.Optional(
                        Type.Union([
                          Type.Literal('INCORRECT_USER_INPUT_CODE_ERROR'),
                          Type.Literal('EXPIRED_USER_INPUT_CODE_ERROR'),
                        ]),
                      ),
                      failedCodeInputAttemptCount: Type.Optional(Type.Number({ examples: [2] })),
                      maximumCodeInputAttempts: Type.Optional(Type.Number({ examples: [5] })),
                    }),
                    Type.Object({ status: Type.Optional(Type.Literal('RESTART_FLOW_ERROR')) }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
          Type.Object({
            preAuthSessionId: PreAuthSessionIdSchema,
            deviceId: DeviceIdSchema,
            userInputCode: UserInputCodeSchema,
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/consume',
    describeRoute({
      tags: ['Passwordless Recipe'],
      operationId: 'passwordlessTryUseCode',
      description:
        'Tries to consume the passed userInputCode+deviceId combo or the linkCode to sign the user in\n',
      responses: {
        '200': {
          description: 'Indicates success with the status property',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      createdNewUser: Type.Optional(Type.Boolean({ examples: [true] })),
                      user: Type.Optional(AuthRecipeUserSchema),
                      recipeUserId: Type.Optional(UserIdSchema),
                      consumedDevice: Type.Optional(
                        Type.Object({
                          preAuthSessionId: PreAuthSessionIdSchema,
                          failedCodeInputAttemptCount: Type.Number({ examples: [2] }),
                          email: Type.Optional(EmailSchema),
                          phoneNumber: Type.Optional(PhoneNumberSchema),
                        }),
                      ),
                    }),
                    Type.Object({
                      status: Type.Optional(
                        Type.Union([
                          Type.Literal('INCORRECT_USER_INPUT_CODE_ERROR'),
                          Type.Literal('EXPIRED_USER_INPUT_CODE_ERROR'),
                        ]),
                      ),
                      failedCodeInputAttemptCount: Type.Optional(Type.Number({ examples: [2] })),
                      maximumCodeInputAttempts: Type.Optional(Type.Number({ examples: [5] })),
                    }),
                    Type.Object({ status: Type.Optional(Type.Literal('RESTART_FLOW_ERROR')) }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
          Type.Object({
            preAuthSessionId: PreAuthSessionIdSchema,
            deviceId: DeviceIdSchema,
            userInputCode: UserInputCodeSchema,
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code',
    describeRoute({
      tags: ['Passwordless Recipe'],
      operationId: 'passwordlessStartSignIn',
      description:
        'Starts a sign in process by requesting a linkCode and a deviceId + userInputCode combination the user can use to sign in.\nPassing the optional deviceId signifies a resend code flow.\n',
      responses: {
        '200': {
          description: 'Starts the passwordless login process',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      preAuthSessionId: Type.Optional(PreAuthSessionIdSchema),
                      codeId: Type.Optional(CodeIdSchema),
                      deviceId: Type.Optional(DeviceIdSchema),
                      userInputCode: Type.Optional(UserInputCodeSchema),
                      linkCode: Type.Optional(LinkCodeSchema),
                      timeCreated: Type.Optional(TimeCreatedSchema),
                      codeLifetime: Type.Optional(CodeLifetimeSchema),
                    }),
                    Type.Object({
                      status: Type.Optional(
                        Type.Union([
                          Type.Literal('RESTART_FLOW_ERROR'),
                          Type.Literal('USER_INPUT_CODE_ALREADY_USED_ERROR'),
                        ]),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            { email: EmailSchema, userInputCode: Type.Optional(UserInputCodeSchema) },
            { examples: [{ email: 'test@example.com' }] },
          ),
          Type.Object({
            phoneNumber: PhoneNumberSchema,
            userInputCode: Type.Optional(UserInputCodeSchema),
          }),
          Type.Object({
            deviceId: DeviceIdSchema,
            userInputCode: Type.Optional(UserInputCodeSchema),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/code/remove',
    describeRoute({
      tags: ['Passwordless Recipe'],
      operationId: 'passwordlessRevokeCode',
      description: 'Revokes a code by id\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ status: Type.Optional(StatusOKSchema) })),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({ codeId: CodeIdSchema }),
          Type.Object({ preAuthSessionId: PreAuthSessionIdSchema }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/signinup/codes',
    describeRoute({
      tags: ['Passwordless Recipe'],
      operationId: 'passwordlessListCodes',
      description: 'Lists all active passwordless codes of the user\n',
      responses: {
        '200': {
          description: 'List of all active passwordless codes of the user',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    devices: Type.Optional(
                      Type.Array(
                        Type.Object({
                          preAuthSessionId: Type.Optional(PreAuthSessionIdSchema),
                          failedCodeInputAttemptCount: Type.Optional(
                            Type.Number({ examples: [2] }),
                          ),
                          email: Type.Optional(EmailSchema),
                          phoneNumber: Type.Optional(PhoneNumberSchema),
                          codes: Type.Optional(
                            Type.Array(
                              Type.Object({
                                codeId: Type.Optional(CodeIdSchema),
                                timeCreated: Type.Optional(TimeCreatedSchema),
                                codeLifetime: Type.Optional(CodeLifetimeSchema),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(Type.String()),
          phoneNumber: Type.Optional(PhoneNumberSchema),
          deviceId: Type.Optional(DeviceIdSchema),
          preAuthSessionId: Type.Optional(PreAuthSessionIdSchema),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup/codes/remove',
    describeRoute({
      tags: ['Passwordless Recipe'],
      operationId: 'passwordlessRevokeAllCodesOfUser',
      description: 'Revokes all codes issued for the user\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ status: Type.Optional(StatusOKSchema) })),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({ email: EmailSchema }),
          Type.Object({ phoneNumber: PhoneNumberSchema }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user⠀⠀',
    describeRoute({
      tags: ['Passwordless Recipe'],
      operationId: 'passwordlessGetUser',
      deprecated: true,
      description:
        "Get a user's information.\n\nAPI is tenant specific if querying by email or phone number.\nIf querying by userId, tenantId will be ignored.\n\nNote that there is an invisible character at the end of the path, this was to avoid a conflict with the OpenAPI spec.\n",
      responses: {
        '200': {
          description: "Get a user's information.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      user: Type.Optional(AuthRecipeUserSchema),
                    }),
                    Type.Object({
                      status: Type.Optional(
                        Type.Union([
                          Type.Literal('UNKNOWN_USER_ID_ERROR'),
                          Type.Literal('UNKNOWN_EMAIL_ERROR'),
                          Type.Literal('UNKNOWN_PHONE_NUMBER_ERROR'),
                        ]),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
          email: Type.Optional(EmailSchema),
          phoneNumber: Type.Optional(PhoneNumberSchema),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user⠀⠀',
    describeRoute({
      tags: ['Passwordless Recipe'],
      operationId: 'passwordlessPutUser',
      description:
        "Update a user's information.\nIf the email or phoneNumber is set to null the previous value will be deleted. If they are not set (i.e., undefined/missing from the request), they are left as-is.\n",
      responses: {
        '200': {
          description: "update user's information",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(
                        Type.Union([
                          Type.Literal('OK'),
                          Type.Literal('UNKNOWN_USER_ID_ERROR'),
                          Type.Literal('EMAIL_ALREADY_EXISTS_ERROR'),
                          Type.Literal('PHONE_NUMBER_ALREADY_EXISTS_ERROR'),
                        ]),
                      ),
                    }),
                    Type.Object({
                      status: Type.Optional(
                        Type.Union([
                          Type.Literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR'),
                          Type.Literal('PHONE_NUMBER_CHANGE_NOT_ALLOWED_ERROR'),
                        ]),
                      ),
                      reason: Type.Optional(Type.String()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          recipeUserId: Type.Optional(UserIdSchema),
          email: Type.Optional(Type.Union([EmailSchema, Type.Null()])),
          phoneNumber: Type.Optional(Type.Union([PhoneNumberSchema, Type.Null()])),
          userId: Type.Unknown(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signin',
    describeRoute({
      tags: ['EmailPassword Recipe'],
      operationId: 'emailPasswordSignin',
      description: 'Signin a user with email ID and password\n',
      responses: {
        '200': {
          description: 'signin response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      user: Type.Optional(AuthRecipeUserSchema),
                      recipeUserId: Type.Optional(UserIdSchema),
                    }),
                    WrongCredentialsResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ email: Type.Optional(EmailSchema), password: Type.Optional(PasswordSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signup',
    describeRoute({
      tags: ['EmailPassword Recipe'],
      operationId: 'emailPasswordSignup',
      description: 'Signup a user with email ID and password\n',
      responses: {
        '200': {
          description: 'signup response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      user: Type.Optional(AuthRecipeUserSchema),
                      recipeUserId: Type.Optional(UserIdSchema),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('EMAIL_ALREADY_EXISTS_ERROR')),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ email: Type.Optional(EmailSchema), password: Type.Optional(PasswordSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user',
    describeRoute({
      tags: ['EmailPassword Recipe'],
      operationId: 'emailPasswordGetUser',
      deprecated: true,
      description:
        "Get a user's information\n\nAPI is tenant specific if querying by email.\nIf querying by userId, tenantId will be ignored.\n",
      responses: {
        '200': {
          description: "get user's information",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      user: Type.Optional(AuthRecipeUserSchema),
                    }),
                    Type.Object({
                      status: Type.Optional(
                        Type.Union([
                          Type.Literal('UNKNOWN_USER_ID_ERROR'),
                          Type.Literal('UNKNOWN_EMAIL_ERROR'),
                        ]),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ email: Type.Optional(EmailSchema), userId: Type.Optional(UserIdSchema) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user',
    describeRoute({
      tags: ['EmailPassword Recipe'],
      operationId: 'emailPasswordPutUser',
      description: "Update a user's information\n",
      responses: {
        '200': {
          description: "update user's information",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(
                        Type.Union([
                          Type.Literal('OK'),
                          Type.Literal('UNKNOWN_USER_ID_ERROR'),
                          Type.Literal('EMAIL_ALREADY_EXISTS_ERROR'),
                        ]),
                      ),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR')),
                      reason: Type.Optional(Type.String()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          recipeUserId: Type.Optional(UserIdSchema),
          email: Type.Optional(EmailSchema),
          password: Type.Optional(PasswordSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token',
    describeRoute({
      tags: ['EmailPassword Recipe'],
      operationId: 'emailPasswordGetPasswordResetToken',
      description: 'Generate a new reset password token for this user\n',
      responses: {
        '200': {
          description: 'Generate a new reset password token for this user',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      token: Type.Optional(TokenSchema),
                    }),
                    UnknownUserIdResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ userId: UserIdSchema, email: EmailSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset',
    describeRoute({
      tags: ['EmailPassword Recipe'],
      operationId: 'emailPasswordGetPasswordReset',
      deprecated: true,
      description: 'Reset a password using password reset token\n',
      responses: {
        '200': {
          description: 'Reset a password using password reset token',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      userId: Type.Optional(UserIdSchema),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('RESET_PASSWORD_INVALID_TOKEN_ERROR')),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          method: Type.Optional(Type.Literal('token')),
          token: Type.Optional(TokenSchema),
          newPassword: Type.Optional(Type.String({ examples: ['newpassword123'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/passwordhash/import',
    describeRoute({
      tags: ['EmailPassword Recipe'],
      operationId: 'userImport',
      description: 'Import a user with email ID and password hash\n',
      responses: {
        '200': {
          description: 'import user response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    user: Type.Optional(AuthRecipeUserSchema),
                    didUserAlreadyExist: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(EmailSchema),
          passwordHash: Type.Optional(Type.String({ examples: ['passwordHash'] })),
          hashingAlgorithm: Type.Optional(
            Type.Union([
              Type.Literal('argon2'),
              Type.Literal('bcrypt'),
              Type.Literal('firebase_scrypt'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token/consume',
    describeRoute({
      tags: ['EmailPassword Recipe'],
      operationId: 'emailPasswordResetPasswordConsumeToken',
      description: 'Consume a password reset token\n',
      responses: {
        '200': {
          description: 'Consume a password reset token',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      userId: Type.Optional(UserIdSchema),
                      email: Type.Optional(EmailSchema),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('RESET_PASSWORD_INVALID_TOKEN_ERROR')),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ token: Type.Optional(TokenSchema) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/signinup',
    describeRoute({
      tags: ['ThirdParty Recipe'],
      operationId: 'thirdPartySigninup',
      description: 'Signin/up a user\n',
      responses: {
        '200': {
          description: 'Signin/up a user',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      createdNewUser: Type.Optional(Type.Boolean({ examples: [true] })),
                      user: Type.Optional(AuthRecipeUserSchema),
                      recipeUserId: Type.Optional(UserIdSchema),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR')),
                      reason: Type.Optional(Type.String()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          thirdPartyId: Type.Optional(ThirdPartyIdSchema),
          thirdPartyUserId: Type.Optional(ThirdPartyUserIdSchema),
          email: Type.Optional(ThirdPartyEmailSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user⠀',
    describeRoute({
      tags: ['ThirdParty Recipe'],
      operationId: 'thirdPartyGetUser',
      deprecated: true,
      description:
        "Get a user's information.\n\nAPI is tenant specific if querying by email.\nIf querying by userId, tenantId will be ignored.\n\nNote that there is an invisible character at the end of the path, this was to avoid a conflict with the OpenAPI spec.\n",
      responses: {
        '200': {
          description: "Get a user's information.",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      user: Type.Optional(AuthRecipeUserSchema),
                    }),
                    Type.Object({
                      status: Type.Optional(
                        Type.Union([
                          Type.Literal('UNKNOWN_USER_ID_ERROR'),
                          Type.Literal('UNKNOWN_THIRD_PARTY_USER_ERROR'),
                        ]),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
          thirdPartyId: Type.Optional(ThirdPartyIdSchema),
          thirdPartyUserId: Type.Optional(ThirdPartyUserIdSchema),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/users/by-email',
    describeRoute({
      operationId: 'thirdPartyGetUsersByEmail',
      deprecated: true,
      tags: ['ThirdParty Recipe'],
      description: 'Get all users accounts associated with given email\n',
      responses: {
        '200': {
          description: 'Get all users associated with given email',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    users: Type.Optional(Type.Array(AuthRecipeUserSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ email: Type.String({ examples: ['john.doe@example.com'] }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token',
    describeRoute({
      tags: ['EmailVerification Recipe'],
      operationId: 'emailVerificationVerifyToken',
      description: 'Generate a new email verification token for this user\n',
      responses: {
        '200': {
          description: 'Generate a new email verification token for this user',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      token: Type.Optional(TokenSchema),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('EMAIL_ALREADY_VERIFIED_ERROR')),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EmailVerificationVerifyTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token/remove',
    describeRoute({
      tags: ['EmailVerification Recipe'],
      operationId: 'emailVerificationVerifyTokenRemove',
      description: 'Remove all unused email verification tokens for this user\n',
      responses: {
        '200': {
          description: 'OK response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ status: Type.Optional(Type.Literal('OK')) })),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EmailVerificationVerifyTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/email/verify',
    describeRoute({
      tags: ['EmailVerification Recipe'],
      operationId: 'emailVerificationVerify',
      description: 'Verify an email\n',
      responses: {
        '200': {
          description: 'Verify an email',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      userId: Type.Optional(UserIdSchema),
                      email: Type.Optional(EmailSchema),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('EMAIL_VERIFICATION_INVALID_TOKEN_ERROR')),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          method: Type.Optional(Type.Literal('token')),
          token: Type.Optional(TokenSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/user/email/verify',
    describeRoute({
      tags: ['EmailVerification Recipe'],
      operationId: 'emailVerificationVerifyGet',
      description: 'Check if an email is verified\n',
      responses: {
        '200': {
          description: 'Verify an email',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    isVerified: Type.Optional(IsVerifiedSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
          email: Type.Optional(Type.String({ examples: ['johndoe@gmail.com'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/user/email/verify/remove',
    describeRoute({
      tags: ['EmailVerification Recipe'],
      operationId: 'emailVerificationVerifyRemove',
      description: 'Unverify an email\n',
      responses: {
        '200': {
          description: 'OK response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ status: Type.Optional(Type.Literal('OK')) })),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EmailVerificationVerifyTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/user/metadata',
    describeRoute({
      tags: ['User Metadata Recipe'],
      operationId: 'userMetadataRead',
      description: 'Gets the stored metadata object of the user\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    metadata: Type.Optional(UserMetadataSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ userId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/user/metadata',
    describeRoute({
      tags: ['User Metadata Recipe'],
      operationId: 'userMetadataUpdate',
      description:
        'Updates the metadata object stored about the user by doing a shallow merge of the stored and the update JSONs\nand removing properties set to null on the root level of the update object. The merged object is then reserialized and stored.\n\ne.g.:\n  - stored: `{ "preferences": { "theme":"dark" }, "notifications": { "email": true }, "todos": ["example"] }`\n\n  - update: `{ "notifications": { "sms": true }, "todos": null }`\n\n  - result: `{ "preferences": { "theme":"dark" }, "notifications": { "sms": true } }`\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    metadata: Type.Optional(UserMetadataSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(UserIdSchema),
          metadataUpdate: Type.Optional(UserMetadataUpdateSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/user/metadata/remove',
    describeRoute({
      tags: ['User Metadata Recipe'],
      operationId: 'userMetadataDelete',
      description: 'Removes the entire metadata JSON stored about the user.\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ status: Type.Optional(StatusOKSchema) })),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ userId: Type.Optional(UserIdSchema) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/user/role',
    describeRoute({
      tags: ['User Roles Recipe'],
      operationId: 'addUserRole',
      description: 'Creates a User Role mapping\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      didUserAlreadyHaveRole: Type.Optional(Type.Boolean({ examples: [true] })),
                    }),
                    UnknownRoleResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ userId: UserIdSchema, role: RoleSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/user/role/remove',
    describeRoute({
      tags: ['User Roles Recipe'],
      operationId: 'removeUserRole',
      description: 'Removes a User Role mapping\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      didUserHaveRole: Type.Optional(Type.Boolean({ examples: [true] })),
                    }),
                    UnknownRoleResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ userId: UserIdSchema, role: RoleSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/user/roles',
    describeRoute({
      tags: ['User Roles Recipe'],
      operationId: 'getUserRoles',
      description: 'Retrive the roles associated with the user.\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    roles: Type.Optional(Type.Array(RoleSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ userId: Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/role/users',
    describeRoute({
      tags: ['User Roles Recipe'],
      operationId: 'getRoleUsers',
      description: 'Retrive the users associated with the role.\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      users: Type.Optional(Type.Array(UserIdSchema)),
                    }),
                    UnknownRoleResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ role: Type.String({ examples: ['admin'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/role',
    describeRoute({
      tags: ['User Roles Recipe'],
      operationId: 'putRole',
      description:
        'Creates a role with permissions, can also be used to add permissions to a role\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    createdNewRole: Type.Optional(Type.Boolean({ examples: [true] })),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          role: RoleSchema,
          permissions: Type.Optional(Type.Array(Type.String({ examples: ['permission'] }))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/role/permissions',
    describeRoute({
      tags: ['User Roles Recipe'],
      operationId: 'getRolePermissions',
      description: 'Retrive the permissions associated with a role\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      permissions: Type.Optional(
                        Type.Array(Type.String({ examples: ['permission'] })),
                      ),
                    }),
                    UnknownRoleResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ role: Type.String({ examples: ['admin'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/role/permissions/remove',
    describeRoute({
      tags: ['User Roles Recipe'],
      operationId: 'removeRolePermissions',
      description:
        'Removes permissions mapped to a role, if no permissions are passed all permissions mapped to the role are removed\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({ status: Type.Optional(StatusOKSchema) }),
                    UnknownRoleResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          role: RoleSchema,
          permissions: Type.Optional(Type.Array(Type.String({ examples: ['permission'] }))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/permission/roles',
    describeRoute({
      tags: ['User Roles Recipe'],
      operationId: 'getPermissionRoles',
      description: 'Retrive the roles associated with the permission\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    roles: Type.Optional(Type.Array(Type.String({ examples: ['admin'] }))),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ permission: Type.String({ examples: ['permission'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/role/remove',
    describeRoute({
      tags: ['User Roles Recipe'],
      operationId: 'removeRole',
      description: 'Deletes a role\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    didRoleExist: Type.Optional(Type.Boolean({ examples: [true] })),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ role: RoleSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/roles',
    describeRoute({
      tags: ['User Roles Recipe'],
      operationId: 'getRoles',
      description: 'Retrive all created roles\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    roles: Type.Optional(Type.Array(Type.String({ examples: ['admin'] }))),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/session',
    describeRoute({
      tags: ['Session Recipe'],
      operationId: 'createNewSession',
      description: 'Create a new Session\n',
      responses: {
        '200': {
          description: 'Create a new Session',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    session: Type.Optional(SessionSchema),
                    accessToken: Type.Optional(CookieInfoSchema),
                    refreshToken: Type.Optional(CookieInfoSchema),
                    antiCsrfToken: Type.Optional(TokenSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(UserIdSchema),
          userDataInJWT: Type.Optional(UserDataInJWTSchema),
          userDataInDatabase: Type.Optional(UserDataInDatabaseSchema),
          enableAntiCsrf: Type.Optional(EnableAntiCsrfSchema),
          useDynamicSigningKey: Type.Optional(
            Type.Boolean({
              description:
                'Decides if the token should be signed with a dynamic or static key, defaults to true',
              examples: [false],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/session',
    describeRoute({
      tags: ['Session Recipe'],
      operationId: 'getSessionInfo',
      description: 'Get user and session information for a given session handle\n',
      responses: {
        '200': {
          description: 'Get user and session information for a given session handle',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      userDataInDatabase: Type.Optional(UserDataInDatabaseSchema),
                      userDataInJWT: Type.Optional(UserDataInJWTSchema),
                      userId: Type.Optional(UserIdSchema),
                      expiry: Type.Optional(ExpirySchema),
                      timeCreated: Type.Optional(TimeCreatedSchema),
                      sessionHandle: Type.Optional(HandleSchema),
                      tenantId: Type.Optional(TenantIdSchema),
                    }),
                    UnauthorisedMessageResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sessionHandle: Type.Optional(HandleSchema) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/session/remove',
    describeRoute({
      tags: ['Session Recipe'],
      operationId: 'deleteSession',
      description:
        'Delete a sesion\n\nIf revoking session by `userId`, the sessions are cleared across all tenants by default.\n\nNote: If `revokeAcrossAllTenants` is set to `true`, this API can only be called from `public` tenant.\n',
      responses: {
        '200': {
          description: 'Delete a session',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    sessionHandlesRevoked: Type.Optional(SessionHandlesSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({ sessionHandles: Type.Optional(SessionHandlesSchema) }),
          Type.Object({
            userId: UserIdSchema,
            revokeAcrossAllTenants: Type.Optional(Type.Boolean()),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/verify',
    describeRoute({
      tags: ['Session Recipe'],
      operationId: 'verifySession',
      description: 'Verify a Session\n',
      responses: {
        '200': {
          description: 'Verify a session',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      session: Type.Optional(SessionSchema),
                      accessToken: Type.Optional(CookieInfoSchema),
                    }),
                    UnauthorisedMessageResponseSchema,
                    Type.Object({
                      status: Type.Optional(TryRefreshTokenResponseSchema),
                      message: Type.Optional(MessageSchema),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          accessToken: Type.Optional(TokenSchema),
          enableAntiCsrf: Type.Optional(EnableAntiCsrfSchema),
          doAntiCsrfCheck: Type.Optional(Type.Boolean({ examples: [false] })),
          checkDatabase: Type.Optional(
            Type.Boolean({
              description:
                'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
              examples: [false],
            }),
          ),
          antiCsrfToken: Type.Optional(TokenSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/refresh',
    describeRoute({
      tags: ['Session Recipe'],
      operationId: 'refreshSession',
      description: 'Refresh a Session\n',
      responses: {
        '200': {
          description: 'Refresh a session',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      session: Type.Optional(SessionSchema),
                      accessToken: Type.Optional(CookieInfoSchema),
                      refreshToken: Type.Optional(CookieInfoSchema),
                      antiCsrfToken: Type.Optional(TokenSchema),
                    }),
                    Type.Object({
                      status: Type.Optional(TokenTheftResponseSchema),
                      session: Type.Optional(
                        Type.Object({
                          handle: Type.Optional(HandleSchema),
                          userId: Type.Optional(UserIdSchema),
                        }),
                      ),
                    }),
                    UnauthorisedMessageResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          refreshToken: TokenSchema,
          enableAntiCsrf: EnableAntiCsrfSchema,
          antiCsrfToken: Type.Optional(TokenSchema),
          useDynamicSigningKey: Type.Boolean(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/session/user',
    describeRoute({
      tags: ['Session Recipe'],
      operationId: 'getUserSessionHandles',
      description:
        'Get session handles for a user\n\nBy default, the session handles are fetched across all tenants. Set `fetchAcrossAllTenants` to `false` to get sessionHandles for the user for a particular tenant.\n\nNote: If `fetchAcrossAllTenants` is set to `true`, this API can only be called from `public` tenant.\n',
      responses: {
        '200': {
          description: 'Get user Session Handles',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    sessionHandles: Type.Optional(SessionHandlesSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
          fetchAcrossAllTenants: Type.Optional(
            Type.Union([Type.Literal('true'), Type.Literal('false')]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/session/regenerate',
    describeRoute({
      tags: ['Session Recipe'],
      operationId: 'regenerateSession',
      description: 'Regenerate a session\n',
      responses: {
        '200': {
          description: 'Regenerate user session',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      session: Type.Optional(SessionSchema),
                      accessToken: Type.Optional(CookieInfoSchema),
                    }),
                    UnauthorisedMessageResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          accessToken: Type.Optional(TokenSchema),
          userDataInJWT: Type.Optional(UserDataInJWTSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/session/data',
    describeRoute({
      deprecated: true,
      tags: ['Session Recipe'],
      operationId: 'getSessionData',
      description: 'Get session data\n',
      responses: {
        '200': {
          description: 'Get Session Data',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      userDataInDatabase: Type.Optional(UserDataInDatabaseSchema),
                    }),
                    UnauthorisedMessageResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sessionHandle: Type.Optional(HandleSchema) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/session/data',
    describeRoute({
      tags: ['Session Recipe'],
      operationId: 'putSessionData',
      description: 'Change session data\n',
      responses: {
        '200': {
          description: 'Change Session Data',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          sessionHandle: Type.Optional(HandleSchema),
          userDataInDatabase: Type.Optional(UserDataInDatabaseSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/jwt',
    describeRoute({
      tags: ['JWT Recipe'],
      operationId: 'createSignedJWT',
      description: 'Create a signed JWT\n',
      responses: {
        '200': {
          description: 'Create a signed JWT',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      jwt: Type.Optional(
                        Type.String({
                          examples: [
                            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
                          ],
                        }),
                      ),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('UNSUPPORTED_ALGORITHM_ERROR')),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          payload: Type.Optional(CreateJWTPayloadSchema),
          algorithm: Type.Optional(CreateJWTAlgorithmSchema),
          jwksDomain: Type.Optional(JwksDomainSchema),
          validity: Type.Optional(JwtValiditySchema),
          useStaticSigningKey: Type.Optional(
            Type.Boolean({
              description:
                'Decides if the token should be signed with a dynamic or static key, defaults to true',
              examples: [true],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/jwt/jwks',
    describeRoute({
      deprecated: true,
      tags: ['JWT Recipe'],
      description: 'Retrieve JWKs for JWT verification, containing both static and dynamic keys.\n',
      responses: {
        '200': {
          description:
            'Retrieve JWKs for JWT verification, containing both static and dynamic keys.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(Type.Literal('OK')),
                    keys: Type.Optional(Type.Array(JwkSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/.well-known/jwks.json',
    describeRoute({
      tags: ['Core'],
      description: 'Retrieve JWKs for JWT verification, containing both static and dynamic keys.\n',
      responses: {
        '200': {
          description:
            'Retrieve JWKs for JWT verification, containing both static and dynamic keys.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ keys: Type.Optional(Type.Array(JwkSchema)) })),
              ),
            },
          },
        },
        '400': _400Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/jwt/data',
    describeRoute({
      deprecated: true,
      tags: ['Session Recipe'],
      operationId: 'getJWTData',
      description: 'Get JWT data for a session\n',
      responses: {
        '200': {
          description: 'Get JWT Data',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      userDataInJWT: Type.Optional(UserDataInJWTSchema),
                    }),
                    UnauthorisedMessageResponseSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ sessionHandle: Type.Optional(HandleSchema) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/jwt/data',
    describeRoute({
      tags: ['Session Recipe'],
      operationId: 'putJWTData',
      description: 'Change JWT data for a session\n',
      responses: {
        '200': {
          description: 'Change JWT Data for a session',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          sessionHandle: Type.Optional(HandleSchema),
          userDataInJWT: Type.Optional(UserDataInJWTSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/dashboard/user',
    describeRoute({
      tags: ['Dashboard Recipe'],
      operationId: 'updateDashboardUser',
      description: "Update a user's email or password\n",
      responses: {
        '200': {
          description: 'Indicates success with the status property',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(Type.Literal('OK')),
                      user: Type.Optional(
                        Type.Object({
                          userId: Type.Optional(
                            Type.String({ examples: ['r23r-f235th54-g3413gf-r32dr2'] }),
                          ),
                          email: Type.Optional(Type.String({ examples: ['test@example.com'] })),
                          timeCreated: Type.Optional(Type.Number({ examples: [391238234792] })),
                        }),
                      ),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('EMAIL_ALREADY_EXISTS_ERROR')),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('PASSWORD_WEAK_ERROR')),
                      message: Type.Optional(
                        Type.String({
                          examples: ['Your password must have at least 8 characters'],
                        }),
                      ),
                    }),
                    Type.Object({ status: Type.Optional(Type.Literal('INVALID_EMAIL_ERROR')) }),
                    Type.Object({ status: Type.Optional(Type.Literal('UNKNOWN_USER_ERROR')) }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({
            email: Type.Optional(Type.String({ examples: ['test@example.com'] })),
            newPassword: Type.Optional(Type.String({ examples: ['password@123'] })),
            newEmail: Type.Optional(Type.String({ examples: ['test2@example.com'] })),
          }),
          Type.Object({
            userId: Type.Optional(Type.String({ examples: ['ue21r-fw32r3-d121-d1'] })),
            newPassword: Type.Optional(Type.String({ examples: ['password@123'] })),
            newEmail: Type.Optional(Type.String({ examples: ['test2@example.com'] })),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/user',
    describeRoute({
      tags: ['Dashboard Recipe'],
      operationId: 'createDashboardUser',
      description: 'Create a dashboard user\n',
      responses: {
        '200': {
          description: 'Indicates success with the status property',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(Type.Literal('OK')),
                      user: Type.Optional(
                        Type.Object({
                          userId: Type.Optional(Type.String({ examples: ['example-userid'] })),
                          email: Type.Optional(Type.String({ examples: ['test@example.com'] })),
                          timeCreated: Type.Optional(Type.Number({ examples: [1231321231] })),
                        }),
                      ),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('EMAIL_ALREADY_EXISTS_ERROR')),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('PASSWORD_WEAK_ERROR')),
                      message: Type.Optional(
                        Type.String({
                          examples: ['Your password must have at least 8 characters'],
                        }),
                      ),
                    }),
                    Type.Object({ status: Type.Optional(Type.Literal('INVALID_EMAIL_ERROR')) }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': {
          description: 'Indicates ayment required',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(Type.Literal('USER_LIMIT_REACHED_ERROR')),
                    message: Type.Optional(
                      Type.String({
                        examples: [
                          'You have reached the free limit for creating users, please purchase the dashboard feature to create new users',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(Type.String({ examples: ['test@example.com'] })),
          password: Type.Optional(Type.String({ examples: ['password@123'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/recipe/dashboard/user',
    describeRoute({
      tags: ['Dashboard Recipe'],
      operationId: 'deleteDashboardUser',
      description: 'Delete a dashboard user with their userId or email\n',
      responses: {
        '200': {
          description: 'Indicates success with the status property',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    didUserExist: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(Type.String({ examples: ['test@example.com'] })),
          userId: Type.Optional(Type.String({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/dashboard/users',
    describeRoute({
      tags: ['Dashboard Recipe'],
      operationId: 'getAllDashboardUsers',
      description: 'Get a list of call the dashboard users\n',
      responses: {
        '200': {
          description: 'get a list of dashboard users',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(Type.Literal('OK')),
                    users: Type.Optional(
                      Type.Array(
                        Type.Object({
                          email: Type.Optional(Type.String({ examples: ['test@example.com'] })),
                          userId: Type.Optional(
                            Type.String({ examples: ['uf2323-f223r233-f23-f23-f2f32'] }),
                          ),
                          timeCreated: Type.Optional(Type.Number({ examples: [16382348324] })),
                          isSuspended: Type.Optional(Type.Boolean({ examples: [false] })),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/session/verify',
    describeRoute({
      tags: ['Dashboard Recipe'],
      operationId: 'verifyDashboardUserSession',
      description: "Verify a Dashboard user's sessionId\n",
      responses: {
        '200': {
          description: 'Indicates success with the status property',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(Type.Literal('OK')),
                      email: Type.Optional(Type.String()),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('USER_SUSPENDED_ERROR')),
                      message: Type.Optional(
                        Type.String({
                          examples: [
                            'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
                          ],
                        }),
                      ),
                    }),
                    Type.Object({ status: Type.Optional(Type.Literal('INVAlID_SESSION_ERROR')) }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.Optional(Type.String({ examples: ['rf32f-f32342f-32f-323r2f3-23'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/recipe/dashboard/session',
    describeRoute({
      tags: ['Dashboard Recipe'],
      operationId: 'RevokeDashboardUsersSession',
      description: "Revoke a Dashboard user's session\n",
      responses: {
        '200': {
          description: 'Indicates success with the status property',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ status: Type.Optional(StatusOKSchema) })),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sessionId: Type.Optional(Type.String({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/dashboard/signin',
    describeRoute({
      tags: ['Dashboard Recipe'],
      operationId: 'signInDashboardUser',
      description: 'Signin a Dashboard user\n',
      responses: {
        '200': {
          description: 'Indicates success with the status property',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(Type.Literal('OK')),
                      sessionId: Type.Optional(Type.String({ examples: [null] })),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('USER_SUSPENDED_ERROR')),
                      message: Type.Optional(
                        Type.String({
                          examples: [
                            'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
                          ],
                        }),
                      ),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('INVAlID_CREDENTIALS_ERROR')),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(Type.String({ examples: ['test@example.com'] })),
          password: Type.Optional(Type.String({ examples: ['password@123'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/dashboard/user/sessions',
    describeRoute({
      tags: ['Dashboard Recipe'],
      operationId: 'getAllSessionsForDashboardUser',
      description: 'Get a list of the sessions for the dashboard user\n',
      responses: {
        '200': {
          description: 'get a list of sessions for dashboard user',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    sessions: Type.Optional(
                      Type.Array(
                        Type.Object({
                          userId: Type.Optional(UserIdSchema),
                          sessionId: Type.Optional(
                            Type.String({ examples: ['fni29f-f23f23-f2fq32qt-h35evf'] }),
                          ),
                          timeCreated: Type.Optional(Type.Number({ examples: [16382348324] })),
                          expiry: Type.Optional(Type.Number({ examples: [16382348324] })),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(Type.String({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/apiversion',
    describeRoute({
      tags: ['Core'],
      operationId: 'getApiVersion',
      description: 'Get a list of compatible CDI versions\n',
      responses: {
        '200': {
          description: 'get api version',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    versions: Type.Optional(Type.Array(Type.String({ examples: [['2.13']] }))),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          websiteDomain: Type.Optional(Type.String({ examples: ['https://example.com'] })),
          apiDomain: Type.Optional(Type.String({ examples: ['https://api.example.com'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ authorization: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/',
    describeRoute({
      tags: ['Core'],
      operationId: 'getHelloOnRootPath',
      description: 'Return a simple hello message\n',
      responses: { '200': HelloResponse, '500': _500Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/hello',
    describeRoute({
      tags: ['Core'],
      operationId: 'getHello',
      description: 'Return a simple hello message\n',
      responses: { '200': HelloResponse, '500': _500Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/hello',
    describeRoute({
      tags: ['Core'],
      operationId: 'putHello',
      description: 'Return a simple hello message\n',
      responses: { '200': HelloResponse, '500': _500Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/hello',
    describeRoute({
      tags: ['Core'],
      operationId: 'postHello',
      description: 'Return a simple hello message\n',
      responses: { '200': HelloResponse, '500': _500Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/<tenantId>/hello',
    describeRoute({
      tags: ['Core'],
      operationId: 'deleteHello',
      description: 'Return a simple hello message\n',
      responses: { '200': HelloResponse, '500': _500Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/telemetry',
    describeRoute({
      tags: ['Core'],
      operationId: 'getTelemetry',
      description: 'Returns the telemetryID if it exists\n',
      responses: {
        '200': {
          description: 'Returns the telemetryID if it exists',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      exists: Type.Optional(Type.Literal(true)),
                      telemetryId: Type.Optional(
                        Type.String({ examples: ['99c87c72-1807-22d-9b39-7a88f95re56c'] }),
                      ),
                    }),
                    Type.Object({ exists: Type.Optional(Type.Boolean({ examples: [[false]] })) }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users/count',
    describeRoute({
      tags: ['Core'],
      operationId: 'getUsersCount',
      description:
        'Get number of users.\n\nAPI is tenant specific if `includeAllTenants` is false.\nElse, `tenantId` is ignored.\n',
      responses: {
        '200': {
          description: 'Get number of users',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    count: Type.Optional(Type.Number({ examples: [1000000] })),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeRecipeIds: Type.Optional(Type.String({ examples: ['val1,val2,val3..'] })),
          includeAllTenants: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/users/count/active',
    describeRoute({
      tags: ['Core'],
      operationId: 'getActiveUsersCount',
      description: 'Get number of active users.\n',
      responses: {
        '200': {
          description: 'Get number of active users',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    count: Type.Optional(Type.Number({ examples: [100000] })),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          since: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users',
    describeRoute({
      tags: ['Core'],
      operationId: 'getUsers',
      description: 'User Pagination\n',
      responses: {
        '200': {
          description: 'User Pagination',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    users: Type.Optional(
                      Type.Array(
                        Type.Object(
                          { user: Type.Optional(AuthRecipeUserSchema) },
                          { additionalProperties: false },
                        ),
                      ),
                    ),
                    nextPaginationToken: Type.Optional(PaginationTokenSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          includeRecipeIds: Type.Optional(Type.String({ examples: ['val1,val2,val3..'] })),
          paginationToken: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          timeJoinedOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          email: Type.Optional(Type.String({ examples: ['test@example.com'] })),
          phone: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          recipe: Type.Optional(Type.String({ examples: ['emailpassword'] })),
          provider: Type.Optional(Type.String({ examples: ['google'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/user/remove',
    describeRoute({
      tags: ['Core'],
      operationId: 'deleteUser',
      description: 'Delete user\n',
      responses: {
        '200': {
          description:
            "Returns OK if the operation succeeded (even if the user didn't exist before the call)",
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ status: Type.Optional(StatusOKSchema) })),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          userId: UserIdSchema,
          removeAllLinkedAccounts: Type.Optional(Type.Boolean({ examples: [true] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/user/search/tags',
    describeRoute({
      tags: ['Core'],
      operationId: 'getSearchTags',
      description: 'Retrieve available tags for search\n',
      responses: {
        '200': {
          description: 'Returns available tags for search',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    tags: Type.Optional(
                      Type.Array(Type.String({ examples: [['email', 'phone', 'provider']] })),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/ee/featureflag',
    describeRoute({
      tags: ['Core'],
      operationId: 'getFeatureFlag',
      description: 'Get a list of the enabled enterprise features\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    features: Type.Optional(
                      Type.Array(Type.String(), { examples: [['feature_1', 'feature_2']] }),
                    ),
                    usageStats: Type.Optional(Type.Object({})),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/ee/license',
    describeRoute({
      tags: ['Core'],
      operationId: 'getLicense',
      description: 'Retrieve license key\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      licenseKey: Type.Optional(
                        Type.String({ examples: ['eyJhbGciOiJIUzI1NiIsIn...'] }),
                      ),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('NO_LICENSE_KEY_FOUND_ERROR')),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/ee/license',
    describeRoute({
      tags: ['Core'],
      operationId: 'setLicense',
      description: 'Set or sync license key\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({ status: Type.Optional(StatusOKSchema) }),
                    Type.Object({ status: Type.Optional(Type.Literal('MISSING_EE_FOLDER_ERROR')) }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('INVALID_LICENSE_KEY_ERROR')),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          licenseKey: Type.Optional(Type.String({ examples: ['eyJhbGciOiJIUzI1NiIsIn...'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/appid-<appId>/ee/license',
    describeRoute({
      tags: ['Core'],
      operationId: 'deleteLicense',
      description: 'Delete license key\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ status: Type.Optional(StatusOKSchema) })),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/user/id',
    describeRoute({
      tags: ['Core'],
      operationId: 'getUserId',
      description: 'Get user id from email or phone number\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      user: Type.Optional(AuthRecipeUserSchema),
                    }),
                    Type.Object({ status: Type.Optional(Type.Literal('UNKNOWN_USER_ID_ERROR')) }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.Optional(Type.String({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/users/by-accountinfo',
    describeRoute({
      tags: ['Core'],
      operationId: 'getUsersByAccountInfo',
      description: 'Get users by email, phoneNumber or thirdParty info\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    users: Type.Optional(Type.Array(AuthRecipeUserSchema)),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(Type.String({ examples: ['test@example.com'] })),
          phoneNumber: Type.Optional(Type.String({ examples: ['+911234567890'] })),
          thirdPartyId: Type.Optional(Type.String({ examples: ['google'] })),
          thirdPartyUserId: Type.Optional(Type.String({ examples: ['1234567890'] })),
          doUnionOfAccountInfo: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/requests/stats',
    describeRoute({
      tags: ['Core'],
      operationId: 'getRequestsStats',
      description:
        'Get requests stats for last 24 hours\n\n`averageRequestsPerSecond` and `peakRequestsPerSecond` would countain `1440` values corresponding to `now - 1440 minutes` until `now - 1 minute`.\n\nA value of `-1` would mean that there is no data for that minute.\n',
      responses: {
        '200': {
          description: 'The operation was successful',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(StatusOKSchema),
                    atMinute: Type.Optional(Type.Number({ examples: [16382348] })),
                    averageRequestsPerSecond: Type.Optional(
                      Type.Array(Type.Number({ examples: [10.5] })),
                    ),
                    peakRequestsPerSecond: Type.Optional(
                      Type.Array(Type.Number({ examples: [20] })),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/multitenancy/tenant',
    describeRoute({
      tags: ['Multitenancy Recipe'],
      description:
        'This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still accepts those `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs for backward compatibility.\n\nCreates or updates a tenant.\n\nSuperTokens subscription license key is required.\n\nIf creating a new tenant, only the login methods set to true will be enabled and rest will be disabled by default.\n\n`firstFactors` and `requiredSecondaryFactors` can be set to null to remove all entries in the core, or a non empty string array to be updated in the core. Setting of empty array is disallowed.\n\nNote: the create/update will fail if a login method is not enabled and a relavant factor is added to either `firstFactors` or `requiredSecondaryFactors`. For example, `emailPasswordEnabled` cannot be set to `false` if `emailpassword` is present in the `firstFactors` array.\n\nIf updating an existing tenant,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nThe request must originate from public tenant, and the new tenant will use connectionUriDomain and app from which the request originates.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain, public app and tenant. In order to update config for the default connectionUriDomain, public app and tenant, you must edit the config.yaml or the docker env directly.\n',
      operationId: 'createOrUpdateTenantPUT',
      deprecated: true,
      responses: {
        '200': {
          description: 'Create or Update tenant result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ status: StatusOKSchema, createdNew: Type.Boolean() }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([Type.Object({ tenantId: TenantIdSchema }), TenantInputSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/multitenancy/tenant/v2',
    describeRoute({
      tags: ['Multitenancy Recipe'],
      description:
        "Creates or updates a tenant.\n\nSuperTokens subscription license key is required.\n\nThe `firstFactors` can be set to following values:\n\n- `null`: When set to `null`, all the login methods will be available for the tenant.\n- `[]` (empty array): No login methods will be enabled for the tenant.\n- `['factor1', 'factor2', ...]` (non-empty array): The list of login methods to enable for the tenant. For eg. if this is set to `['emailpassword', 'thirdparty']`, the users of the tenant will be able to login using emailpassword and third party providers.\n\nList of built-in first factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n\nIf first factors are not specified while creating a new tenant, all the login methods will be disabled by default.\n\nThe `requiredSecondaryFactors` can be set to following values:\n- `null`: When set to `null`, no secondary factors will be required for the users of the tenant.\n- `['factor1', 'factor2', ...]` (non-empty array): The list of factors that the users of the tenant must complete post the first factor login. For eg. if this is set to `['otp-phone', 'totp']`, the users of the tenant will be required to complete either phone OTP or TOTP post the first factor login.\n\nList of built-in secondary factors are as follows:\n\n- Email password auth: `emailpassword`\n- Social login / enterprise SSO auth: `thirdparty`\n- Passwordless:\n  - With email OTP: `otp-email`\n  - With SMS OTP: `otp-phone`\n  - With email magic link: `link-email`\n  - With SMS magic link: `link-phone`\n- Time based OTP: `totp`\n\nIf updating an existing tenant,\n1. core will keep the existing state of login methods and only update the ones that are specified in the request body.\n2. Core config will be merged into existing config. To delete a key in the config, use a null value\n\nThe request must originate from public tenant, and the new tenant will use connectionUriDomain and app from which the request originates.\n\nNote: Updation of core config is not allowed for the default connectionUriDomain, public app and tenant. In order to update config for the default connectionUriDomain, public app and tenant, you must edit the config.yaml or the docker env directly.\n",
      operationId: 'createOrUpdateTenantV2PUT',
      responses: {
        '200': {
          description: 'Create or Update tenant result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ status: StatusOKSchema, createdNew: Type.Boolean() }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([Type.Object({ tenantId: TenantIdSchema }), TenantInputV2Schema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant',
    describeRoute({
      tags: ['Multitenancy Recipe'],
      description:
        "This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still returns `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` values for backward compatibility, and it's values are derived from the `firstFactors` and `requiredSecondaryFactors` configured for the tenant. The detailed computation of the values as per CDI version is described here: https://github.com/supertokens/supertokens-core/issues/979#issuecomment-2099971371\n\nGet a tenant config of the tenant specified by the url prefix.\n\nSuperTokens subscription license key is required if querying any tenant other than the base tenant.\n\nReturns recipes with their enabled flag and recipe specific configs saved in core\n",
      operationId: 'tenantConfigGet',
      deprecated: true,
      responses: {
        '200': {
          description: 'Tenant config result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      Type.Object({ status: Type.Optional(StatusOKSchema) }),
                      TenantConfigSchema,
                    ]),
                    Type.Object({ status: Type.Optional(Type.Literal('TENANT_NOT_FOUND_ERROR')) }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/v2',
    describeRoute({
      tags: ['Multitenancy Recipe'],
      description:
        'Get a tenant config of the tenant specified by the url prefix.\n\nThe value of `firstFactors` can be as follows:\n- `null`: When set to `null`, the SDK will use firstFactors defined in the SDK\n- `[]` (empty array): No first factors would be enabled for the tenant\n- non-empty array: The first factors that are enabled for the tenant\n\nSuperTokens subscription license key is required if querying any tenant other than the base tenant.\n\nReturns recipes with their enabled flag and recipe specific configs saved in core\n',
      operationId: 'tenantConfigV2Get',
      responses: {
        '200': {
          description: 'Tenant config result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      Type.Object({ status: Type.Optional(StatusOKSchema) }),
                      TenantConfigV2Schema,
                    ]),
                    Type.Object({ status: Type.Optional(Type.Literal('TENANT_NOT_FOUND_ERROR')) }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/<tenantId>/recipe/dashboard/tenant/core-config',
    describeRoute({
      tags: ['Dashboard Recipe'],
      description:
        'Get the core config of the tenant specified by the url prefix, along with the metadata of each of the fields.\n',
      operationId: 'tenantCoreConfigForDashboardGET',
      responses: {
        '200': {
          description: 'Tenant core config result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: StatusOKSchema,
                    config: Type.Array(
                      Type.Object({
                        key: Type.Optional(
                          Type.String({ examples: ['password_reset_token_lifetime'] }),
                        ),
                        valueType: Type.Optional(
                          Type.Union([
                            Type.Union(
                              [
                                Type.Literal('string'),
                                Type.Literal('number'),
                                Type.Literal('boolean'),
                              ],
                              { examples: ['number'] },
                            ),
                            Type.Null(),
                          ]),
                        ),
                        value: Type.Optional(
                          Type.Union([
                            Type.Union([Type.String(), Type.Number(), Type.Boolean()], {
                              examples: [3600000],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        description: Type.Optional(
                          Type.String({
                            examples: [
                              'Time in milliseconds for how long a password reset token / link is valid for. [Default: 3600000 (1 hour)]',
                            ],
                          }),
                        ),
                        isDifferentAcrossTenants: Type.Optional(Type.Boolean()),
                        possibleValues: Type.Optional(
                          Type.Union([Type.Array(Type.String()), Type.Null()]),
                        ),
                        isNullable: Type.Optional(Type.Boolean({ examples: [false] })),
                        defaultValue: Type.Optional(
                          Type.Union([
                            Type.Union([Type.String(), Type.Number(), Type.Boolean()], {
                              examples: [3600000],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        isPluginProperty: Type.Optional(Type.Boolean({ examples: [false] })),
                        isPluginPropertyEditable: Type.Optional(
                          Type.Boolean({ examples: [false] }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/multitenancy/tenant/remove',
    describeRoute({
      tags: ['Multitenancy Recipe'],
      description: 'Delete a tenant.\n\nRequest must originate from public tenant.\n',
      operationId: 'deleteTenantPOST',
      responses: {
        '200': {
          description: 'Remove tenant result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ status: StatusOKSchema, didExist: Type.Boolean() }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ tenantId: TenantIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/multitenancy/tenant/list',
    describeRoute({
      tags: ['Multitenancy Recipe'],
      description:
        "This API is deprecated. Please use the v2 version of this API. In the v2 version of the API, the login methods are no longer enabled using the `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` inputs. Instead, they are enabled using factorIds (such as emailpassword, otp-email, etc) specified in the `firstFactors` and `requiredSecondaryFactors` inputs. Please refer [Multitenancy Docs](https://supertokens.com/docs/multitenancy/new-tenant) to know the list of factorIds available.\n\nNote: This deprecated API still returns `emailPasswordEnabled`, `thirdPartyEnabled` and `passwordlessEnabled` values for backward compatibility, and it's values are derived from the `firstFactors` and `requiredSecondaryFactors` configured for the tenant. The detailed computation of the values as per CDI version is described here: https://github.com/supertokens/supertokens-core/issues/979#issuecomment-2099971371\n\nGet a list of all tenants in an app.\n\nRequest must originate from public tenant.\n",
      operationId: 'tenantListGET',
      deprecated: true,
      responses: {
        '200': {
          description: 'List of tenants',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ status: StatusOKSchema, tenants: Type.Array(TenantConfigSchema) }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/multitenancy/tenant/list/v2',
    describeRoute({
      tags: ['Multitenancy Recipe'],
      description:
        'Get a list of all tenants in an app.\n\nThe value of `firstFactors` can be as follows:\n- `null`: When set to `null`, the SDK will use firstFactors defined in the SDK\n- `[]` (empty array): No first factors would be enabled for the tenant\n- non-empty array: The first factors that are enabled for the tenant\n\nRequest must originate from public tenant.\n',
      operationId: 'tenantListV2GET',
      responses: {
        '200': {
          description: 'List of tenants',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    status: StatusOKSchema,
                    tenants: Type.Array(TenantConfigV2Schema),
                  }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty',
    describeRoute({
      tags: ['Multitenancy Recipe'],
      description:
        'Creates or updates ThirdParty Provider Config for a tenant.\n\nIf `skipValidation` is set to true, the config will be saved without any validation.\n\nIf the config already exists for the given `tenantId` and `thirdPartyId`, the config in the core will be completely replaced with the config provided in the request body.\n\n**Validations done by the core:**\n\n`thirdPartyId` and `name` are required\n\nCommon to all providers:\n  - `clients` list:\n    - can be undefined or empty\n    - if contains 1 element, clientType can be empty or undefined\n    - if contains more than 1 element, clientType must be defined and unique\n  - for each element in `clients`:\n    - `clientId` must not be empty\n\nBuilt-in provider\'s specific validation is invoked if the `thirdPartyId` starts with the provider\'s id\n\nApple (id: apple):\n  - `clients`\n    - if it contains elements, each of them are validated as follows:\n      - `clientSecret` must be empty or undefined\n      - `additionalConfig` should contain the following keys:\n        - `keyId` must be a non empty string\n        - `teamId` must be a non empty string\n        - `privateKey` must be a non empty string\n\nGoogle Workspaces (id: google-workspaces):\n  - `clients`\n    - if it contains elements, each of them are validated as follows:\n      - `additionalConfig` may contain the key `hd`\n        - `hd` is optional\n        - if specified, it must be either `"*"`, or a valid domain\n\nBoxy SAML (id: boxy-saml):\n  - `clients`\n    - `additionalConfig` in the each element must contain `boxyURL` and must be non-empty string\n',
      operationId: 'createOrUpdateTenantConfigPUT',
      responses: {
        '200': {
          description: 'Create or Update result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({ status: StatusOKSchema, createdNew: Type.Boolean() }),
                    Type.Object({
                      status: Type.Literal('CONFIG_VALIDATION_ERROR'),
                      reason: Type.String(),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          config: ThirdPartyProviderConfigSchema,
          skipValidation: Type.Optional(Type.Boolean({ examples: [false] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty/remove',
    describeRoute({
      tags: ['Multitenancy Recipe'],
      description: 'Delete ThirdParty Provider config for a tenant.\n',
      operationId: 'deleteTenantConfigPOST',
      responses: {
        '200': {
          description: 'Remove thirdParty config result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      didConfigExist: Type.Optional(Type.Boolean()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ thirdPartyId: ThirdPartyIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user',
    describeRoute({
      tags: ['Multitenancy Recipe'],
      description:
        "Add user's association with the tenant.\n\nUser will be added to the tenant based on the url prefix of the request.\n\nNote: To associate a user to a tenant, the tenant must be in the same database\nand user must already exist in the app\n",
      operationId: 'addUserToTenant',
      responses: {
        '200': {
          description: 'Association result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({ status: StatusOKSchema, wasAlreadyAssociated: Type.Boolean() }),
                    Type.Object({
                      status: Type.Union([
                        Type.Literal('UNKNOWN_USER_ID_ERROR'),
                        Type.Literal('EMAIL_ALREADY_EXISTS_ERROR'),
                        Type.Literal('PHONE_NUMBER_ALREADY_EXISTS_ERROR'),
                        Type.Literal('THIRD_PARTY_USER_ALREADY_EXISTS_ERROR'),
                      ]),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.Literal('ASSOCIATION_NOT_ALLOWED_ERROR')),
                      reason: Type.Optional(Type.String()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ recipeUserId: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user/remove',
    describeRoute({
      tags: ['Multitenancy Recipe'],
      description:
        "Remove user's association with the tenant\n\nUser will be removed from the tenant based on the url prefix of the request.\n",
      operationId: 'removeUserFromTenant',
      responses: {
        '200': {
          description: 'Disassociation result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ status: StatusOKSchema, wasAssociated: Type.Boolean() }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ recipeUserId: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/clients',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Client\n',
      operationId: 'getOAuth2Client',
      responses: {
        '200': {
          description: 'OAuth2 Client Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      Type.Object({ status: Type.Optional(StatusOKSchema) }),
                      OauthClientSchema,
                    ]),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ clientId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/clients',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Update OAuth2 Client\n',
      operationId: 'updateOAuth2Client',
      responses: {
        '200': {
          description: 'OAuth2 Client Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      Type.Object({ status: Type.Optional(StatusOKSchema) }),
                      OauthClientSchema,
                    ]),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OauthClientSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/clients',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Create OAuth2 Client\n',
      operationId: 'createOAuth2Client',
      responses: {
        '200': {
          description: 'OAuth2 Client Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      Type.Object({ status: Type.Optional(StatusOKSchema) }),
                      OauthClientSchema,
                    ]),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(OauthClientSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/clients/list',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'List OAuth2 Clients\n',
      operationId: 'listOAuth2Clients',
      responses: {
        '200': {
          description: 'OAuth2 Client Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      clients: Type.Optional(Type.Array(OauthClientSchema)),
                      nextPaginationToken: Type.Optional(Type.String()),
                    }),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String({ examples: ['1234567890'] })),
          clientName: Type.Optional(Type.String({ examples: ['My App'] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/clients/remove',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Remove OAuth2 Client\n',
      operationId: 'removeOAuth2Client',
      responses: {
        '200': {
          description: 'OAuth2 Client Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      didExist: Type.Optional(Type.Boolean({ examples: [true] })),
                    }),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          clientId: Type.Optional(
            Type.String({ examples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth/requests/consent',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Consent Request\n',
      operationId: 'getOAuth2ConsentRequest',
      responses: {
        '200': {
          description: 'OAuth2 Consent Request Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      client: Type.Optional(OauthClientSchema),
                      requestedScope: Type.Optional(Type.Array(Type.String())),
                      requestedAudience: Type.Optional(Type.Array(Type.String())),
                      requestedClaims: Type.Optional(
                        Type.Object({
                          idToken: Type.Optional(
                            Type.Object({
                              property1: Type.Optional(Type.String()),
                              property2: Type.Optional(Type.String()),
                            }),
                          ),
                        }),
                      ),
                      loginHint: Type.Optional(Type.String()),
                      uiLocales: Type.Optional(Type.Array(Type.String())),
                      acrValues: Type.Optional(Type.Array(Type.String())),
                      subject: Type.Optional(Type.String()),
                      requestUrl: Type.Optional(Type.String()),
                      skip: Type.Optional(Type.Boolean()),
                      clientId: Type.Optional(Type.String()),
                      redirectUri: Type.Optional(Type.String()),
                      forceSubjectIdentifier: Type.Optional(Type.String()),
                      requestedAccessTokenAudience: Type.Optional(Type.Array(Type.String())),
                      context: Type.Optional(Type.Object({})),
                      sessionId: Type.Optional(Type.String()),
                      loginSessionId: Type.Optional(Type.String()),
                      loginChallenge: Type.Optional(Type.String()),
                      loginRequestedAt: Type.Optional(Type.String()),
                      consentRequestedAt: Type.Optional(Type.String()),
                      consentChallenge: Type.Optional(Type.String()),
                      consentSkip: Type.Optional(Type.Boolean()),
                      consentRemember: Type.Optional(Type.Boolean()),
                      consentRememberFor: Type.Optional(Type.Integer()),
                      consentError: Type.Optional(
                        Type.Object({
                          name: Type.Optional(Type.String()),
                          description: Type.Optional(Type.String()),
                        }),
                      ),
                      consentErrorDebug: Type.Optional(Type.String()),
                      consentErrorDescription: Type.Optional(Type.String()),
                      consentErrorHint: Type.Optional(Type.String()),
                      consentErrorCode: Type.Optional(Type.String()),
                      consentStatusCode: Type.Optional(Type.Integer()),
                      sessionIdToken: Type.Optional(
                        Type.Object({
                          property1: Type.Optional(Type.String()),
                          property2: Type.Optional(Type.String()),
                        }),
                      ),
                      sessionAccessToken: Type.Optional(
                        Type.Object({
                          property1: Type.Optional(Type.String()),
                          property2: Type.Optional(Type.String()),
                        }),
                      ),
                      sessionToken: Type.Optional(
                        Type.Object({
                          property1: Type.Optional(Type.String()),
                          property2: Type.Optional(Type.String()),
                        }),
                      ),
                    }),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ consentChallenge: Type.String({ examples: ['1234567890'] }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/consent/accept',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Accept OAuth2 Consent Request\n',
      operationId: 'acceptOAuth2ConsentRequest',
      responses: {
        '200': {
          description: 'OAuth2 Consent Request Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      redirectTo: Type.Optional(
                        Type.String({ examples: ['{apiDomain}/oauth/consent?...'] }),
                      ),
                    }),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ consentChallenge: Type.String({ examples: ['1234567890'] }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          context: Type.Optional(Type.Object({})),
          grantAccessTokenAudience: Type.Optional(Type.Array(Type.String())),
          grantScope: Type.Optional(Type.Array(Type.String())),
          handledAt: Type.Optional(
            Type.String({ format: 'date-time', examples: ['2019-08-24T14:15:22Z'] }),
          ),
          remember: Type.Optional(Type.Boolean()),
          rememberFor: Type.Optional(Type.Integer()),
          session: Type.Optional(
            Type.Object({
              accessToken: Type.Optional(Type.Any()),
              idToken: Type.Optional(Type.Any()),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/consent/reject',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Reject OAuth2 Consent Request\n',
      operationId: 'rejectOAuth2ConsentRequest',
      responses: {
        '200': {
          description: 'OAuth2 Consent Request Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      redirectTo: Type.Optional(
                        Type.String({ examples: ['{apiDomain}/oauth/consent?...'] }),
                      ),
                    }),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ consentChallenge: Type.String({ examples: ['1234567890'] }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          error: Type.Optional(Type.String()),
          errorDebug: Type.Optional(Type.String()),
          errorDescription: Type.Optional(Type.String()),
          errorHint: Type.Optional(Type.String()),
          statusCode: Type.Optional(Type.Integer({ examples: [400] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth/requests/login',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Login Request\n',
      operationId: 'getOAuth2LoginRequest',
      responses: {
        '200': {
          description: 'OAuth2 Login Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      challenge: Type.Optional(Type.String()),
                      client: Type.Optional(OauthClientSchema),
                      oidcContext: Type.Optional(
                        Type.Object({
                          acrValues: Type.Optional(Type.Array(Type.String())),
                          display: Type.Optional(Type.String()),
                          idTokenHintClaims: Type.Optional(Type.Object({})),
                          loginHint: Type.Optional(Type.String()),
                          uiLocales: Type.Optional(Type.Array(Type.String())),
                          requestUrl: Type.Optional(Type.String()),
                          requestedAccessTokenAudience: Type.Optional(Type.Array(Type.String())),
                          requestedScope: Type.Optional(Type.Array(Type.String())),
                          sessionId: Type.Optional(Type.String()),
                          skip: Type.Optional(Type.Boolean()),
                          subject: Type.Optional(Type.String()),
                        }),
                      ),
                    }),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ loginChallenge: Type.String({ examples: ['1234567890'] }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/login/accept',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Accept OAuth2 Login Request\n',
      operationId: 'acceptOAuth2LoginRequest',
      responses: {
        '200': {
          description: 'OAuth2 Login Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      redirectTo: Type.Optional(
                        Type.String({ examples: ['{apiDomain}/oauth/login?...'] }),
                      ),
                    }),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ loginChallenge: Type.String({ examples: ['1234567890'] }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          acr: Type.Optional(Type.String()),
          amr: Type.Optional(Type.Array(Type.String())),
          context: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          extendSessionLifespan: Type.Optional(Type.Boolean({ examples: [true] })),
          forceSubjectIdentifier: Type.Optional(Type.String()),
          identityProviderSessionId: Type.Optional(Type.String()),
          remember: Type.Optional(Type.Boolean({ examples: [true] })),
          rememberFor: Type.Optional(Type.Integer({ examples: [0] })),
          subject: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/login/reject',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Reject OAuth2 Login Request\n',
      operationId: 'rejectOAuth2LoginRequest',
      responses: {
        '200': {
          description: 'OAuth2 Login Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      redirectTo: Type.Optional(
                        Type.String({ examples: ['{apiDomain}/oauth/login?...'] }),
                      ),
                    }),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ loginChallenge: Type.String({ examples: ['1234567890'] }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          error: Type.Optional(Type.String()),
          errorDebug: Type.Optional(Type.String()),
          errorDescription: Type.Optional(Type.String()),
          errorHint: Type.Optional(Type.String()),
          statusCode: Type.Optional(Type.Integer({ examples: [0] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/logout/accept',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Accept OAuth2 Logout Request\n',
      operationId: 'acceptOAuth2LogoutRequest',
      responses: {
        '200': {
          description: 'OAuth2 Logout Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      redirectTo: Type.Optional(
                        Type.String({ examples: ['{apiDomain}/oauth/logout?...'] }),
                      ),
                    }),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ challenge: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/appid-<appId>/recipe/oauth/auth/requests/logout/reject',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Reject OAuth2 Logout Request\n',
      operationId: 'rejectOAuth2LogoutRequest',
      responses: {
        '200': {
          description: 'OAuth2 Logout Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({ status: Type.Optional(StatusOKSchema) }),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ challenge: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/session/revoke',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Revoke OAuth2 Session\n',
      operationId: 'revokeOAuth2Session',
      responses: {
        '200': {
          description: 'OAuth2 Session Revocation Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      didExist: Type.Optional(Type.Boolean({ examples: [true] })),
                    }),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ sessionHandle: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/token/revoke',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Revoke OAuth2 Token\n',
      operationId: 'revokeOAuth2Token',
      responses: {
        '200': {
          description: 'OAuth2 Token Revocation Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      didExist: Type.Optional(Type.Boolean({ examples: [true] })),
                    }),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/tokens/revoke',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Revoke OAuth2 Token\n',
      operationId: 'revokeOAuth2Tokens',
      responses: {
        '200': {
          description: 'OAuth2 Token Revocation Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      didExist: Type.Optional(Type.Boolean({ examples: [true] })),
                    }),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          client_id: Type.Optional(
            Type.String({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/auth',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Auth\n',
      operationId: 'getOAuth2Auth',
      responses: {
        '200': {
          description: 'OAuth2 Auth Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Intersect([
                      Type.Object({ status: Type.Optional(StatusOKSchema) }),
                      OauthClientSchema,
                    ]),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/token',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Token\n',
      operationId: 'getOAuth2Token',
      responses: {
        '200': {
          description: 'OAuth2 Token Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: StatusOKSchema,
                      access_token: Type.String({
                        examples: [
                          'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzcsImV4cCI6MTc0MDM4OTUzOCwiY2xpZW50X2lkIjoic3RjbF82NWUwODc1Mi0yYzU5LTQ5NjQtOTM0Yy02OTIwZDJmMDZlNjIiLCJpc3MiOiJodHRwOi8vbG9jYWxob3N0OjMwMDEvYXV0aCIsImp0aSI6Ijc1NTc2MmFmLTUwYTUtNDc1ZS04YWRkLTg3MDA1ZmU3YWJlNiIsIm5iZiI6MTc0MDM4NTkzNywic2NwIjpbIm9wZW5pZCIsIm9mZmxpbmVfYWNjZXNzIl0sInN1YiI6InNvbWV1c2VyaWQiLCJzdHQiOjEsImdpZCI6ImRjOGQ0OGUzLTcwOTgtNDhhNi1hYjU0LTgxMWMyODQ4N2I4MiIsInRJZCI6InB1YmxpYyIsInJzdWIiOiJzb21ldXNlcmlkIiwic2Vzc2lvbkhhbmRsZSI6InNlc3Npb24taGFuZGxlIn0.DgVgtD2gXgzHrDsC2lIUBa-wsYm8KO4Pg8L1Ov3aSBVgjwtjiCO40ldjBZ9qKdQBq5Qqk0ElAZNj6Bzc40ESfQumLH3_N2XtOj568s71JPuEOIg5hs9XAdK4vYfXMhVQRWn9iPUKHKrpRVf73IIH0mpkN8i6_MhcDoMMOuG5XPlXajG9VOyoY_5saHA61-uTafZLdAgKqnmYGvS8KmNEcEbBWLGwFB4QQKiDAUvatIi5n3juFBUxyt9t6DrqT1D04shesRppa0XhCZbCFBv1dixSrprdtqKhlPOrMgvOGNZ3cBLbYBOG9zoJRD5YlVMGw-j_pE7IbvpDWKL7tTJS1Q',
                        ],
                      }),
                      expires_in: Type.Optional(Type.Integer({ examples: [3599] })),
                      id_token: Type.Optional(
                        Type.String({
                          examples: [
                            'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzgsImV4cCI6MTc0MDM4OTUzOCwiYXRfaGFzaCI6IkNxOGNCSk01Nm5FcG9aaWREcnZvLVEiLCJhdWQiOiJzdGNsXzY1ZTA4NzUyLTJjNTktNDk2NC05MzRjLTY5MjBkMmYwNmU2MiIsImF1dGhfdGltZSI6MTc0MDM4NTkzNywiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDozMDAxL2F1dGgiLCJqdGkiOiIxZDA5OGUxZi04ZGIxLTQyNzUtYmMzYS0zYTA4NjdjOWE2NTAiLCJyYXQiOjE3NDAzODU3MzEsInNpZCI6InNlc3Npb24taGFuZGxlIiwic3ViIjoic29tZXVzZXJpZCIsInN0dCI6MiwiZ2lkIjoiYzk1OTVjYjItMWFjOS00MDI0LWFjNjMtNDJlZDEyODliY2RmIn0.PGsemf1qpLF-cE_616NHvKsRmanFiyba0yqF2j5fy87AWD5McI405A4eqi-wAlKsDxC-MPpuW8bx-08YUhs3x6ku4aFaDyA-M-Xhc65fJJ4SCPVaUL7qlUwl7wJwNs2rMRW3Ayyj4MDSlW5uqm39_K_bBqod2Qj1yqck-N0g78qh86uEcyX6Al3d5KSln1B21nwDsEgegk3xzE8lFMCQUTpZEYb5-1v2D0Bu_PblBfOCjA6mBtT1IIQkmSE27FvkTUS1H50EUyhFP4JH30kP3bUnQ9pOqGMTe405N2ruKtPyWsXHLPlQ4hcJCLO5GT5ZgtUjfz6Y3mCM9l69uDYDHg',
                          ],
                        }),
                      ),
                      refresh_token: Type.Optional(
                        Type.String({
                          examples: [
                            'st_rt_d7LI9mGYHF2TAaVEFJi7fqOWo8ZQ8zEGpuxhHQs0R18.UZ0nbTuuYuDD8G54PCD8AKHdsh9cezu8BTxVlTy7pYw',
                          ],
                        }),
                      ),
                      scope: Type.Optional(Type.String({ examples: ['openid offline_access'] })),
                      token_type: Type.Optional(Type.String({ examples: ['bearer'] })),
                    }),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          iss: Type.Optional(Type.String({ examples: ['https://api.auth.com'] })),
          inputBody: Type.Optional(Type.Object({}, { examples: [{}] })),
          useStaticSigningKey: Type.Optional(Type.Boolean({ examples: [false] })),
          authorizationHeader: Type.Optional(Type.String({ examples: ['Bearer 1234567890'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/appid-<appId>/recipe/oauth/sessions/logout',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Get OAuth2 Sessions Logout\n',
      operationId: 'getOAuth2SessionsLogout',
      responses: {
        '200': {
          description: 'OAuth2 Sessions Logout Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      redirectTo: Type.Optional(
                        Type.String({ examples: ['{apiDomain}/oauth/logout?...'] }),
                      ),
                    }),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          clientId: Type.Optional(
            Type.String({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] }),
          ),
          idTokenHint: Type.Optional(Type.String()),
          postLogoutRedirectUri: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appid-<appId>/recipe/oauth/introspect',
    describeRoute({
      tags: ['OAuth2Provider Recipe'],
      description: 'Introspect OAuth2 Token\n',
      operationId: 'introspectOAuth2Token',
      responses: {
        '200': {
          description: 'OAuth2 Token Introspection Result',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      status: Type.Optional(StatusOKSchema),
                      active: Type.Optional(Type.Boolean()),
                      iat: Type.Optional(Type.Integer({ examples: [1740992368] })),
                      exp: Type.Optional(Type.Integer({ examples: [1740995969] })),
                      client_id: Type.Optional(
                        Type.String({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] }),
                      ),
                      iss: Type.Optional(Type.String({ examples: ['http://localhost:3001/auth'] })),
                      jti: Type.Optional(
                        Type.String({ examples: ['1c229efe-c55b-44c1-98cf-9fa3a366502e'] }),
                      ),
                      nbf: Type.Optional(Type.Integer({ examples: [1740992368] })),
                      scp: Type.Optional(
                        Type.Array(Type.String(), { examples: [['openid', 'offline_access']] }),
                      ),
                      sub: Type.Optional(
                        Type.String({ examples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'] }),
                      ),
                      stt: Type.Optional(Type.Integer({ examples: [1] })),
                      sessionHandle: Type.Optional(
                        Type.String({ examples: ['87bcc2d8-f159-4e10-a097-0898179a2d7d'] }),
                      ),
                      rsub: Type.Optional(
                        Type.String({ examples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'] }),
                      ),
                      tId: Type.Optional(Type.String({ examples: ['public'] })),
                      gid: Type.Optional(
                        Type.String({ examples: ['575b7130-d982-4945-be49-3ecde2a49eaa'] }),
                      ),
                      token_type: Type.Optional(Type.String({ examples: ['Bearer'] })),
                      token_use: Type.Optional(Type.String({ examples: ['access_token'] })),
                    }),
                    OauthErrorSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          rid: Type.Optional(Type.String()),
          authorization: Type.Optional(Type.String()),
          'cdi-version': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
