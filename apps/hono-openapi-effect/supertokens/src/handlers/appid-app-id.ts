import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      wasAlreadyAPrimaryUser: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literal(
                          'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                        ),
                      ),
                      primaryUserId: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
                        }),
                      ),
                      description: Schema.optionalKey(Schema.String),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'),
                      ),
                      primaryUserId: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
                        }),
                      ),
                      description: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      accountsAlreadyLinked: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literal(
                          'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                        ),
                      ),
                      primaryUserId: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
                        }),
                      ),
                      description: Schema.optionalKey(Schema.String),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literal(
                          'RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                        ),
                      ),
                      primaryUserId: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
                        }),
                      ),
                      description: Schema.optionalKey(Schema.String),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literal('INPUT_USER_IS_NOT_A_PRIMARY_USER'),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
          recipeUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      wasAlreadyAPrimaryUser: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                      user: Schema.optionalKey(AuthRecipeUserSchema),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literal(
                          'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                        ),
                      ),
                      primaryUserId: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
                        }),
                      ),
                      description: Schema.optionalKey(Schema.String),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'),
                      ),
                      primaryUserId: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
                        }),
                      ),
                      description: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      accountsAlreadyLinked: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                      user: Schema.optionalKey(AuthRecipeUserSchema),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literal(
                          'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                        ),
                      ),
                      primaryUserId: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
                        }),
                      ),
                      description: Schema.optionalKey(Schema.String),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literal(
                          'RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                        ),
                      ),
                      primaryUserId: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
                        }),
                      ),
                      user: Schema.optionalKey(AuthRecipeUserSchema),
                      description: Schema.optionalKey(Schema.String),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literal('INPUT_USER_IS_NOT_A_PRIMARY_USER'),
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
        '402': _402Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          primaryUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
          recipeUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      wasRecipeUserDeleted: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                      wasLinked: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeUserId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('UNKNOWN_DEVICE_ERROR')),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('DEVICE_ALREADY_EXISTS_ERROR')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          existingDeviceName: Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
          newDeviceName: Schema.String.annotate({
            jsonSchemaExamples: ['A better name for my TOTP device'],
          }),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      secret: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['JBSWY3DPEHPK3PXP'] }),
                      ),
                      deviceName: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['d1'] }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('DEVICE_ALREADY_EXISTS_ERROR')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          deviceName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
          ),
          skew: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
          period: Schema.Number.annotate({ jsonSchemaExamples: [30] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: StatusOKSchema,
                      devices: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            name: Schema.optionalKey(Schema.String),
                            period: Schema.optionalKey(Schema.Number),
                            skew: Schema.optionalKey(Schema.Number),
                            verified: Schema.optionalKey(Schema.Boolean),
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      didDeviceExist: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          deviceName: Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('INVALID_TOTP_ERROR')),
                      currentNumberOfFailedAttempts: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [2] }),
                      ),
                      maxNumberOfFailedAttempts: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [5] }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('UNKNOWN_USER_ID_ERROR')),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('LIMIT_REACHED_ERROR')),
                      retryAfterMs: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [90000] }),
                      ),
                      currentNumberOfFailedAttempts: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [2] }),
                      ),
                      maxNumberOfFailedAttempts: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [5] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          totp: Schema.String.annotate({ jsonSchemaExamples: ['123456'] }),
          allowUnverifiedDevices: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      wasAlreadyVerified: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('UNKNOWN_DEVICE_ERROR')),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('INVALID_TOTP_ERROR')),
                      currentNumberOfFailedAttempts: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [2] }),
                      ),
                      maxNumberOfFailedAttempts: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [5] }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('LIMIT_REACHED_ERROR')),
                      retryAfterMs: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [90000] }),
                      ),
                      currentNumberOfFailedAttempts: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [2] }),
                      ),
                      maxNumberOfFailedAttempts: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [5] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          deviceName: Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
          totp: Schema.String.annotate({ jsonSchemaExamples: ['123456'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: StatusOKSchema,
                      superTokensUserId: UserIdSchema,
                      externalUserId: Schema.String.annotate({
                        jsonSchemaExamples: ['externalId'],
                      }),
                      externalUserIdInfo: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['Info about external userId'],
                        }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('UNKNOWN_MAPPING_ERROR')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          userIdType: Schema.optionalKey(Schema.Literals(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literal('UNKNOWN_SUPERTOKENS_USER_ID_ERROR'),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literal('USER_ID_MAPPING_ALREADY_EXISTS_ERROR'),
                      ),
                      doesSuperTokensUserIdExist: Schema.optionalKey(Schema.Boolean),
                      doesExternalUserIdExist: Schema.optionalKey(Schema.Boolean),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          superTokensUserId: UserIdSchema,
          externalUserId: Schema.String.annotate({ jsonSchemaExamples: ['externalId'] }),
          externalUserIdInfo: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Info about external userId'] }),
          ),
          force: Schema.optionalKey(Schema.Boolean),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    didMappingExist: Schema.optionalKey(Schema.Boolean),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          userIdType: Schema.optionalKey(Schema.Literals(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
          force: Schema.optionalKey(Schema.Boolean),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('UNKNOWN_MAPPING_ERROR')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          userIdType: Schema.optionalKey(Schema.Literals(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
          externalUserIdInfo: Schema.NullOr(Schema.String).annotate({
            jsonSchemaExamples: ['new external userId info'],
          }),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      consumedDevice: Schema.optionalKey(
                        Schema.Struct({
                          preAuthSessionId: PreAuthSessionIdSchema,
                          failedCodeInputAttemptCount: Schema.Number.annotate({
                            jsonSchemaExamples: [2],
                          }),
                          email: Schema.optionalKey(EmailSchema),
                          phoneNumber: Schema.optionalKey(PhoneNumberSchema),
                        }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literals([
                          'INCORRECT_USER_INPUT_CODE_ERROR',
                          'EXPIRED_USER_INPUT_CODE_ERROR',
                        ]),
                      ),
                      failedCodeInputAttemptCount: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [2] }),
                      ),
                      maximumCodeInputAttempts: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [5] }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('RESTART_FLOW_ERROR')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
          Schema.Struct({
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      createdNewUser: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                      user: Schema.optionalKey(AuthRecipeUserSchema),
                      recipeUserId: Schema.optionalKey(UserIdSchema),
                      consumedDevice: Schema.optionalKey(
                        Schema.Struct({
                          preAuthSessionId: PreAuthSessionIdSchema,
                          failedCodeInputAttemptCount: Schema.Number.annotate({
                            jsonSchemaExamples: [2],
                          }),
                          email: Schema.optionalKey(EmailSchema),
                          phoneNumber: Schema.optionalKey(PhoneNumberSchema),
                        }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literals([
                          'INCORRECT_USER_INPUT_CODE_ERROR',
                          'EXPIRED_USER_INPUT_CODE_ERROR',
                        ]),
                      ),
                      failedCodeInputAttemptCount: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [2] }),
                      ),
                      maximumCodeInputAttempts: Schema.optionalKey(
                        Schema.Number.annotate({ jsonSchemaExamples: [5] }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('RESTART_FLOW_ERROR')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
          Schema.Struct({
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      preAuthSessionId: Schema.optionalKey(PreAuthSessionIdSchema),
                      codeId: Schema.optionalKey(CodeIdSchema),
                      deviceId: Schema.optionalKey(DeviceIdSchema),
                      userInputCode: Schema.optionalKey(UserInputCodeSchema),
                      linkCode: Schema.optionalKey(LinkCodeSchema),
                      timeCreated: Schema.optionalKey(TimeCreatedSchema),
                      codeLifetime: Schema.optionalKey(CodeLifetimeSchema),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literals([
                          'RESTART_FLOW_ERROR',
                          'USER_INPUT_CODE_ALREADY_USED_ERROR',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            email: EmailSchema,
            userInputCode: Schema.optionalKey(UserInputCodeSchema),
          }).annotate({ jsonSchemaExamples: [{ email: 'test@example.com' }] }),
          Schema.Struct({
            phoneNumber: PhoneNumberSchema,
            userInputCode: Schema.optionalKey(UserInputCodeSchema),
          }),
          Schema.Struct({
            deviceId: DeviceIdSchema,
            userInputCode: Schema.optionalKey(UserInputCodeSchema),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ codeId: CodeIdSchema }),
          Schema.Struct({ preAuthSessionId: PreAuthSessionIdSchema }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    devices: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          preAuthSessionId: Schema.optionalKey(PreAuthSessionIdSchema),
                          failedCodeInputAttemptCount: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [2] }),
                          ),
                          email: Schema.optionalKey(EmailSchema),
                          phoneNumber: Schema.optionalKey(PhoneNumberSchema),
                          codes: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                codeId: Schema.optionalKey(CodeIdSchema),
                                timeCreated: Schema.optionalKey(TimeCreatedSchema),
                                codeLifetime: Schema.optionalKey(CodeLifetimeSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          phoneNumber: Schema.optionalKey(PhoneNumberSchema),
          deviceId: Schema.optionalKey(DeviceIdSchema),
          preAuthSessionId: Schema.optionalKey(PreAuthSessionIdSchema),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ email: EmailSchema }),
          Schema.Struct({ phoneNumber: PhoneNumberSchema }),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      user: Schema.optionalKey(AuthRecipeUserSchema),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literals([
                          'UNKNOWN_USER_ID_ERROR',
                          'UNKNOWN_EMAIL_ERROR',
                          'UNKNOWN_PHONE_NUMBER_ERROR',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          email: Schema.optionalKey(EmailSchema),
          phoneNumber: Schema.optionalKey(PhoneNumberSchema),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literals([
                          'OK',
                          'UNKNOWN_USER_ID_ERROR',
                          'EMAIL_ALREADY_EXISTS_ERROR',
                          'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
                        ]),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literals([
                          'EMAIL_CHANGE_NOT_ALLOWED_ERROR',
                          'PHONE_NUMBER_CHANGE_NOT_ALLOWED_ERROR',
                        ]),
                      ),
                      reason: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            recipeUserId: Schema.optionalKey(UserIdSchema),
            email: Schema.optionalKey(Schema.NullOr(EmailSchema)),
            phoneNumber: Schema.optionalKey(Schema.NullOr(PhoneNumberSchema)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['userId'].every((key) => key in input))),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      user: Schema.optionalKey(AuthRecipeUserSchema),
                      recipeUserId: Schema.optionalKey(UserIdSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(EmailSchema),
          password: Schema.optionalKey(PasswordSchema),
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      user: Schema.optionalKey(AuthRecipeUserSchema),
                      recipeUserId: Schema.optionalKey(UserIdSchema),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('EMAIL_ALREADY_EXISTS_ERROR')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(EmailSchema),
          password: Schema.optionalKey(PasswordSchema),
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      user: Schema.optionalKey(AuthRecipeUserSchema),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literals(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_EMAIL_ERROR']),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(EmailSchema),
          userId: Schema.optionalKey(UserIdSchema),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literals([
                          'OK',
                          'UNKNOWN_USER_ID_ERROR',
                          'EMAIL_ALREADY_EXISTS_ERROR',
                        ]),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR')),
                      reason: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipeUserId: Schema.optionalKey(UserIdSchema),
          email: Schema.optionalKey(EmailSchema),
          password: Schema.optionalKey(PasswordSchema),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      token: Schema.optionalKey(TokenSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema, email: EmailSchema })),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      userId: Schema.optionalKey(UserIdSchema),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literal('RESET_PASSWORD_INVALID_TOKEN_ERROR'),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          method: Schema.optionalKey(Schema.Literal('token')),
          token: Schema.optionalKey(TokenSchema),
          newPassword: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['newpassword123'] }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    user: Schema.optionalKey(AuthRecipeUserSchema),
                    didUserAlreadyExist: Schema.optionalKey(Schema.Boolean),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(EmailSchema),
          passwordHash: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['passwordHash'] }),
          ),
          hashingAlgorithm: Schema.optionalKey(
            Schema.Literals(['argon2', 'bcrypt', 'firebase_scrypt']),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      userId: Schema.optionalKey(UserIdSchema),
                      email: Schema.optionalKey(EmailSchema),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literal('RESET_PASSWORD_INVALID_TOKEN_ERROR'),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenSchema) })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      createdNewUser: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                      user: Schema.optionalKey(AuthRecipeUserSchema),
                      recipeUserId: Schema.optionalKey(UserIdSchema),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR')),
                      reason: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thirdPartyId: Schema.optionalKey(ThirdPartyIdSchema),
          thirdPartyUserId: Schema.optionalKey(ThirdPartyUserIdSchema),
          email: Schema.optionalKey(ThirdPartyEmailSchema),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      user: Schema.optionalKey(AuthRecipeUserSchema),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literals([
                          'UNKNOWN_USER_ID_ERROR',
                          'UNKNOWN_THIRD_PARTY_USER_ERROR',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          thirdPartyId: Schema.optionalKey(ThirdPartyIdSchema),
          thirdPartyUserId: Schema.optionalKey(ThirdPartyUserIdSchema),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    users: Schema.optionalKey(Schema.Array(AuthRecipeUserSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({ jsonSchemaExamples: ['john.doe@example.com'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      token: Schema.optionalKey(TokenSchema),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('EMAIL_ALREADY_VERIFIED_ERROR')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EmailVerificationVerifyTokenRequestSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ status: Schema.optionalKey(Schema.Literal('OK')) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EmailVerificationVerifyTokenRequestSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      userId: Schema.optionalKey(UserIdSchema),
                      email: Schema.optionalKey(EmailSchema),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Literal('EMAIL_VERIFICATION_INVALID_TOKEN_ERROR'),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          method: Schema.optionalKey(Schema.Literal('token')),
          token: Schema.optionalKey(TokenSchema),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    isVerified: Schema.optionalKey(IsVerifiedSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['johndoe@gmail.com'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ status: Schema.optionalKey(Schema.Literal('OK')) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EmailVerificationVerifyTokenRequestSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    metadata: Schema.optionalKey(UserMetadataSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    metadata: Schema.optionalKey(UserMetadataSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(UserIdSchema),
          metadataUpdate: Schema.optionalKey(UserMetadataUpdateSchema),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.optionalKey(UserIdSchema) })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      didUserAlreadyHaveRole: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema, role: RoleSchema })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      didUserHaveRole: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema, role: RoleSchema })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    roles: Schema.optionalKey(Schema.Array(RoleSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'],
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      users: Schema.optionalKey(Schema.Array(UserIdSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ role: Schema.String.annotate({ jsonSchemaExamples: ['admin'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    createdNewRole: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: RoleSchema,
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['permission'] })),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      permissions: Schema.optionalKey(
                        Schema.Array(
                          Schema.String.annotate({ jsonSchemaExamples: ['permission'] }),
                        ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ role: Schema.String.annotate({ jsonSchemaExamples: ['admin'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: RoleSchema,
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['permission'] })),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    roles: Schema.optionalKey(
                      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['admin'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permission: Schema.String.annotate({ jsonSchemaExamples: ['permission'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    didRoleExist: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ role: RoleSchema }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    roles: Schema.optionalKey(
                      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['admin'] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    session: Schema.optionalKey(SessionSchema),
                    accessToken: Schema.optionalKey(CookieInfoSchema),
                    refreshToken: Schema.optionalKey(CookieInfoSchema),
                    antiCsrfToken: Schema.optionalKey(TokenSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(UserIdSchema),
          userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
          userDataInDatabase: Schema.optionalKey(UserDataInDatabaseSchema),
          enableAntiCsrf: Schema.optionalKey(EnableAntiCsrfSchema),
          useDynamicSigningKey: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Decides if the token should be signed with a dynamic or static key, defaults to true',
              jsonSchemaExamples: [false],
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      userDataInDatabase: Schema.optionalKey(UserDataInDatabaseSchema),
                      userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
                      userId: Schema.optionalKey(UserIdSchema),
                      expiry: Schema.optionalKey(ExpirySchema),
                      timeCreated: Schema.optionalKey(TimeCreatedSchema),
                      sessionHandle: Schema.optionalKey(HandleSchema),
                      tenantId: Schema.optionalKey(TenantIdSchema),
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
      Schema.toStandardSchemaV1(Schema.Struct({ sessionHandle: Schema.optionalKey(HandleSchema) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    sessionHandlesRevoked: Schema.optionalKey(SessionHandlesSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({ sessionHandles: Schema.optionalKey(SessionHandlesSchema) }),
          Schema.Struct({
            userId: UserIdSchema,
            revokeAcrossAllTenants: Schema.optionalKey(Schema.Boolean),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      session: Schema.optionalKey(SessionSchema),
                      accessToken: Schema.optionalKey(CookieInfoSchema),
                    }),
                    UnauthorisedMessageResponseSchema,
                    Schema.Struct({
                      status: Schema.optionalKey(TryRefreshTokenResponseSchema),
                      message: Schema.optionalKey(MessageSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessToken: Schema.optionalKey(TokenSchema),
          enableAntiCsrf: Schema.optionalKey(EnableAntiCsrfSchema),
          doAntiCsrfCheck: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          checkDatabase: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
              jsonSchemaExamples: [false],
            }),
          ),
          antiCsrfToken: Schema.optionalKey(TokenSchema),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      session: Schema.optionalKey(SessionSchema),
                      accessToken: Schema.optionalKey(CookieInfoSchema),
                      refreshToken: Schema.optionalKey(CookieInfoSchema),
                      antiCsrfToken: Schema.optionalKey(TokenSchema),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(TokenTheftResponseSchema),
                      session: Schema.optionalKey(
                        Schema.Struct({
                          handle: Schema.optionalKey(HandleSchema),
                          userId: Schema.optionalKey(UserIdSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refreshToken: TokenSchema,
          enableAntiCsrf: EnableAntiCsrfSchema,
          antiCsrfToken: Schema.optionalKey(TokenSchema),
          useDynamicSigningKey: Schema.Boolean,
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    sessionHandles: Schema.optionalKey(SessionHandlesSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          fetchAcrossAllTenants: Schema.optionalKey(Schema.Literals(['true', 'false'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      session: Schema.optionalKey(SessionSchema),
                      accessToken: Schema.optionalKey(CookieInfoSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accessToken: Schema.optionalKey(TokenSchema),
          userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      userDataInDatabase: Schema.optionalKey(UserDataInDatabaseSchema),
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
      Schema.toStandardSchemaV1(Schema.Struct({ sessionHandle: Schema.optionalKey(HandleSchema) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionHandle: Schema.optionalKey(HandleSchema),
          userDataInDatabase: Schema.optionalKey(UserDataInDatabaseSchema),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      jwt: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: [
                            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
                          ],
                        }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('UNSUPPORTED_ALGORITHM_ERROR')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payload: Schema.optionalKey(CreateJWTPayloadSchema),
          algorithm: Schema.optionalKey(CreateJWTAlgorithmSchema),
          jwksDomain: Schema.optionalKey(JwksDomainSchema),
          validity: Schema.optionalKey(JwtValiditySchema),
          useStaticSigningKey: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Decides if the token should be signed with a dynamic or static key, defaults to true',
              jsonSchemaExamples: [true],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(Schema.Literal('OK')),
                    keys: Schema.optionalKey(Schema.Array(JwkSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ keys: Schema.optionalKey(Schema.Array(JwkSchema)) }),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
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
      Schema.toStandardSchemaV1(Schema.Struct({ sessionHandle: Schema.optionalKey(HandleSchema) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionHandle: Schema.optionalKey(HandleSchema),
          userDataInJWT: Schema.optionalKey(UserDataInJWTSchema),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('OK')),
                      user: Schema.optionalKey(
                        Schema.Struct({
                          userId: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['r23r-f235th54-g3413gf-r32dr2'],
                            }),
                          ),
                          email: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
                          ),
                          timeCreated: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [391238234792] }),
                          ),
                        }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('EMAIL_ALREADY_EXISTS_ERROR')),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('PASSWORD_WEAK_ERROR')),
                      message: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['Your password must have at least 8 characters'],
                        }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('INVALID_EMAIL_ERROR')),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('UNKNOWN_USER_ERROR')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            email: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
            ),
            newPassword: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['password@123'] }),
            ),
            newEmail: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['test2@example.com'] }),
            ),
          }),
          Schema.Struct({
            userId: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['ue21r-fw32r3-d121-d1'] }),
            ),
            newPassword: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['password@123'] }),
            ),
            newEmail: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['test2@example.com'] }),
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('OK')),
                      user: Schema.optionalKey(
                        Schema.Struct({
                          userId: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['example-userid'] }),
                          ),
                          email: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
                          ),
                          timeCreated: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [1231321231] }),
                          ),
                        }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('EMAIL_ALREADY_EXISTS_ERROR')),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('PASSWORD_WEAK_ERROR')),
                      message: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['Your password must have at least 8 characters'],
                        }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('INVALID_EMAIL_ERROR')),
                    }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(Schema.Literal('USER_LIMIT_REACHED_ERROR')),
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['password@123'] }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    didUserExist: Schema.optionalKey(Schema.Boolean),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ue1231-f32f290f2-f23r23f-323f2'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(Schema.Literal('OK')),
                    users: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          email: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
                          ),
                          userId: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['uf2323-f223r233-f23-f23-f2f32'],
                            }),
                          ),
                          timeCreated: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [16382348324] }),
                          ),
                          isSuspended: Schema.optionalKey(
                            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('OK')),
                      email: Schema.optionalKey(Schema.String),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('USER_SUSPENDED_ERROR')),
                      message: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: [
                            'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
                          ],
                        }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('INVAlID_SESSION_ERROR')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['rf32f-f32342f-32f-323r2f3-23'] }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ue1231-f32f290f2-f23r23f-323f2'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('OK')),
                      sessionId: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: [null] }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('USER_SUSPENDED_ERROR')),
                      message: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: [
                            'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
                          ],
                        }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('INVAlID_CREDENTIALS_ERROR')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['password@123'] }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    sessions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          userId: Schema.optionalKey(UserIdSchema),
                          sessionId: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: ['fni29f-f23f23-f2fq32qt-h35evf'],
                            }),
                          ),
                          timeCreated: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [16382348324] }),
                          ),
                          expiry: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [16382348324] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ue1231-f32f290f2-f23r23f-323f2'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    versions: Schema.optionalKey(
                      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [['2.13']] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          websiteDomain: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://example.com'] }),
          ),
          apiDomain: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://api.example.com'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      exists: Schema.optionalKey(Schema.Literal(true)),
                      telemetryId: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['99c87c72-1807-22d-9b39-7a88f95re56c'],
                        }),
                      ),
                    }),
                    Schema.Struct({
                      exists: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [[false]] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    count: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [1000000] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeRecipeIds: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['val1,val2,val3..'] }),
          ),
          includeAllTenants: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    count: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [100000] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [1679875200000] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    users: Schema.optionalKey(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({ user: Schema.optionalKey(AuthRecipeUserSchema) }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['user'].includes(key)),
                          ),
                        ),
                      ),
                    ),
                    nextPaginationToken: Schema.optionalKey(PaginationTokenSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeRecipeIds: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['val1,val2,val3..'] }),
          ),
          paginationToken: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          timeJoinedOrder: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
          phone: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [911234567890] }),
          ),
          recipe: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['emailpassword'] }),
          ),
          provider: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['google'] })),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          removeAllLinkedAccounts: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    tags: Schema.optionalKey(
                      Schema.Array(
                        Schema.String.annotate({
                          jsonSchemaExamples: [['email', 'phone', 'provider']],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    features: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        jsonSchemaExamples: [['feature_1', 'feature_2']],
                      }),
                    ),
                    usageStats: Schema.optionalKey(Schema.Struct({})),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      licenseKey: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsIn...'],
                        }),
                      ),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('NO_LICENSE_KEY_FOUND_ERROR')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('MISSING_EE_FOLDER_ERROR')),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('INVALID_LICENSE_KEY_ERROR')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          licenseKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsIn...'] }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      user: Schema.optionalKey(AuthRecipeUserSchema),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('UNKNOWN_USER_ID_ERROR')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    users: Schema.optionalKey(Schema.Array(AuthRecipeUserSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
          phoneNumber: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['+911234567890'] }),
          ),
          thirdPartyId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['google'] }),
          ),
          thirdPartyUserId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
          ),
          doUnionOfAccountInfo: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(StatusOKSchema),
                    atMinute: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [16382348] }),
                    ),
                    averageRequestsPerSecond: Schema.optionalKey(
                      Schema.Array(Schema.Number.annotate({ jsonSchemaExamples: [10.5] })),
                    ),
                    peakRequestsPerSecond: Schema.optionalKey(
                      Schema.Array(Schema.Number.annotate({ jsonSchemaExamples: [20] })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ status: StatusOKSchema, createdNew: Schema.Boolean }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({ tenantId: TenantIdSchema })
          const M1 = TenantInputSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ status: StatusOKSchema, createdNew: Schema.Boolean }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({ tenantId: TenantIdSchema })
          const M1 = TenantInputV2Schema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    (() => {
                      const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
                      const M1 = TenantConfigSchema
                      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                        Schema.is(M0)(input) && Schema.is(M1)(input)
                      return Schema.Unknown.pipe(
                        Schema.decodeTo(Schema.declare(isAll), {
                          decode: SchemaGetter.transformEffect((input) =>
                            Effect.all([
                              Schema.decodeUnknownEffect(M0)(input),
                              Schema.decodeUnknownEffect(M1)(input),
                            ]).pipe(
                              Effect.mapError((error) => error.issue),
                              Effect.flatMap((values) => {
                                const merged = values.every(
                                  (value) =>
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
                                )
                                  ? Object.assign({}, ...values)
                                  : values[0]
                                return isAll(merged)
                                  ? Effect.succeed(merged)
                                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                              }),
                            ),
                          ),
                          encode: SchemaGetter.passthrough({ strict: false }),
                        }),
                      )
                    })(),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('TENANT_NOT_FOUND_ERROR')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    (() => {
                      const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
                      const M1 = TenantConfigV2Schema
                      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                        Schema.is(M0)(input) && Schema.is(M1)(input)
                      return Schema.Unknown.pipe(
                        Schema.decodeTo(Schema.declare(isAll), {
                          decode: SchemaGetter.transformEffect((input) =>
                            Effect.all([
                              Schema.decodeUnknownEffect(M0)(input),
                              Schema.decodeUnknownEffect(M1)(input),
                            ]).pipe(
                              Effect.mapError((error) => error.issue),
                              Effect.flatMap((values) => {
                                const merged = values.every(
                                  (value) =>
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
                                )
                                  ? Object.assign({}, ...values)
                                  : values[0]
                                return isAll(merged)
                                  ? Effect.succeed(merged)
                                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                              }),
                            ),
                          ),
                          encode: SchemaGetter.passthrough({ strict: false }),
                        }),
                      )
                    })(),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('TENANT_NOT_FOUND_ERROR')),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: StatusOKSchema,
                    config: Schema.Array(
                      Schema.Struct({
                        key: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['password_reset_token_lifetime'],
                          }),
                        ),
                        valueType: Schema.optionalKey(
                          Schema.NullOr(Schema.Literals(['string', 'number', 'boolean'])).annotate({
                            jsonSchemaExamples: ['number'],
                          }),
                        ),
                        value: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.Union([Schema.String, Schema.Number, Schema.Boolean]),
                          ).annotate({ jsonSchemaExamples: [3600000] }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: [
                              'Time in milliseconds for how long a password reset token / link is valid for. [Default: 3600000 (1 hour)]',
                            ],
                          }),
                        ),
                        isDifferentAcrossTenants: Schema.optionalKey(Schema.Boolean),
                        possibleValues: Schema.optionalKey(
                          Schema.NullOr(Schema.Array(Schema.String)),
                        ),
                        isNullable: Schema.optionalKey(
                          Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                        ),
                        defaultValue: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.Union([Schema.String, Schema.Number, Schema.Boolean]),
                          ).annotate({ jsonSchemaExamples: [3600000] }),
                        ),
                        isPluginProperty: Schema.optionalKey(
                          Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                        ),
                        isPluginPropertyEditable: Schema.optionalKey(
                          Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ status: StatusOKSchema, didExist: Schema.Boolean }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ tenantId: TenantIdSchema }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: StatusOKSchema,
                    tenants: Schema.Array(TenantConfigSchema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: StatusOKSchema,
                    tenants: Schema.Array(TenantConfigV2Schema),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({ status: StatusOKSchema, createdNew: Schema.Boolean }),
                    Schema.Struct({
                      status: Schema.Literal('CONFIG_VALIDATION_ERROR'),
                      reason: Schema.String,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config: ThirdPartyProviderConfigSchema,
          skipValidation: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      didConfigExist: Schema.optionalKey(Schema.Boolean),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ thirdPartyId: ThirdPartyIdSchema })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({ status: StatusOKSchema, wasAlreadyAssociated: Schema.Boolean }),
                    Schema.Struct({
                      status: Schema.Literals([
                        'UNKNOWN_USER_ID_ERROR',
                        'EMAIL_ALREADY_EXISTS_ERROR',
                        'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
                        'THIRD_PARTY_USER_ALREADY_EXISTS_ERROR',
                      ]),
                    }),
                    Schema.Struct({
                      status: Schema.optionalKey(Schema.Literal('ASSOCIATION_NOT_ALLOWED_ERROR')),
                      reason: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ recipeUserId: UserIdSchema }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ status: StatusOKSchema, wasAssociated: Schema.Boolean }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ recipeUserId: UserIdSchema }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    (() => {
                      const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
                      const M1 = OauthClientSchema
                      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                        Schema.is(M0)(input) && Schema.is(M1)(input)
                      return Schema.Unknown.pipe(
                        Schema.decodeTo(Schema.declare(isAll), {
                          decode: SchemaGetter.transformEffect((input) =>
                            Effect.all([
                              Schema.decodeUnknownEffect(M0)(input),
                              Schema.decodeUnknownEffect(M1)(input),
                            ]).pipe(
                              Effect.mapError((error) => error.issue),
                              Effect.flatMap((values) => {
                                const merged = values.every(
                                  (value) =>
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
                                )
                                  ? Object.assign({}, ...values)
                                  : values[0]
                                return isAll(merged)
                                  ? Effect.succeed(merged)
                                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                              }),
                            ),
                          ),
                          encode: SchemaGetter.passthrough({ strict: false }),
                        }),
                      )
                    })(),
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ clientId: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    (() => {
                      const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
                      const M1 = OauthClientSchema
                      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                        Schema.is(M0)(input) && Schema.is(M1)(input)
                      return Schema.Unknown.pipe(
                        Schema.decodeTo(Schema.declare(isAll), {
                          decode: SchemaGetter.transformEffect((input) =>
                            Effect.all([
                              Schema.decodeUnknownEffect(M0)(input),
                              Schema.decodeUnknownEffect(M1)(input),
                            ]).pipe(
                              Effect.mapError((error) => error.issue),
                              Effect.flatMap((values) => {
                                const merged = values.every(
                                  (value) =>
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
                                )
                                  ? Object.assign({}, ...values)
                                  : values[0]
                                return isAll(merged)
                                  ? Effect.succeed(merged)
                                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                              }),
                            ),
                          ),
                          encode: SchemaGetter.passthrough({ strict: false }),
                        }),
                      )
                    })(),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OauthClientSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    (() => {
                      const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
                      const M1 = OauthClientSchema
                      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                        Schema.is(M0)(input) && Schema.is(M1)(input)
                      return Schema.Unknown.pipe(
                        Schema.decodeTo(Schema.declare(isAll), {
                          decode: SchemaGetter.transformEffect((input) =>
                            Effect.all([
                              Schema.decodeUnknownEffect(M0)(input),
                              Schema.decodeUnknownEffect(M1)(input),
                            ]).pipe(
                              Effect.mapError((error) => error.issue),
                              Effect.flatMap((values) => {
                                const merged = values.every(
                                  (value) =>
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
                                )
                                  ? Object.assign({}, ...values)
                                  : values[0]
                                return isAll(merged)
                                  ? Effect.succeed(merged)
                                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                              }),
                            ),
                          ),
                          encode: SchemaGetter.passthrough({ strict: false }),
                        }),
                      )
                    })(),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OauthClientSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      clients: Schema.optionalKey(Schema.Array(OauthClientSchema)),
                      nextPaginationToken: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [250] }),
          ),
          pageToken: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
          ),
          clientName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['My App'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      didExist: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'],
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      client: Schema.optionalKey(OauthClientSchema),
                      requestedScope: Schema.optionalKey(Schema.Array(Schema.String)),
                      requestedAudience: Schema.optionalKey(Schema.Array(Schema.String)),
                      requestedClaims: Schema.optionalKey(
                        Schema.Struct({
                          idToken: Schema.optionalKey(
                            Schema.Struct({
                              property1: Schema.optionalKey(Schema.String),
                              property2: Schema.optionalKey(Schema.String),
                            }),
                          ),
                        }),
                      ),
                      loginHint: Schema.optionalKey(Schema.String),
                      uiLocales: Schema.optionalKey(Schema.Array(Schema.String)),
                      acrValues: Schema.optionalKey(Schema.Array(Schema.String)),
                      subject: Schema.optionalKey(Schema.String),
                      requestUrl: Schema.optionalKey(Schema.String),
                      skip: Schema.optionalKey(Schema.Boolean),
                      clientId: Schema.optionalKey(Schema.String),
                      redirectUri: Schema.optionalKey(Schema.String),
                      forceSubjectIdentifier: Schema.optionalKey(Schema.String),
                      requestedAccessTokenAudience: Schema.optionalKey(Schema.Array(Schema.String)),
                      context: Schema.optionalKey(Schema.Struct({})),
                      sessionId: Schema.optionalKey(Schema.String),
                      loginSessionId: Schema.optionalKey(Schema.String),
                      loginChallenge: Schema.optionalKey(Schema.String),
                      loginRequestedAt: Schema.optionalKey(Schema.String),
                      consentRequestedAt: Schema.optionalKey(Schema.String),
                      consentChallenge: Schema.optionalKey(Schema.String),
                      consentSkip: Schema.optionalKey(Schema.Boolean),
                      consentRemember: Schema.optionalKey(Schema.Boolean),
                      consentRememberFor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      consentError: Schema.optionalKey(
                        Schema.Struct({
                          name: Schema.optionalKey(Schema.String),
                          description: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      consentErrorDebug: Schema.optionalKey(Schema.String),
                      consentErrorDescription: Schema.optionalKey(Schema.String),
                      consentErrorHint: Schema.optionalKey(Schema.String),
                      consentErrorCode: Schema.optionalKey(Schema.String),
                      consentStatusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      sessionIdToken: Schema.optionalKey(
                        Schema.Struct({
                          property1: Schema.optionalKey(Schema.String),
                          property2: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      sessionAccessToken: Schema.optionalKey(
                        Schema.Struct({
                          property1: Schema.optionalKey(Schema.String),
                          property2: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      sessionToken: Schema.optionalKey(
                        Schema.Struct({
                          property1: Schema.optionalKey(Schema.String),
                          property2: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consentChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      redirectTo: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['{apiDomain}/oauth/consent?...'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consentChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.optionalKey(Schema.Struct({})),
          grantAccessTokenAudience: Schema.optionalKey(Schema.Array(Schema.String)),
          grantScope: Schema.optionalKey(Schema.Array(Schema.String)),
          handledAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2019-08-24T14:15:22Z'] }),
          ),
          remember: Schema.optionalKey(Schema.Boolean),
          rememberFor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          session: Schema.optionalKey(
            Schema.Struct({
              accessToken: Schema.optionalKey(Schema.Unknown),
              idToken: Schema.optionalKey(Schema.Unknown),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      redirectTo: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['{apiDomain}/oauth/consent?...'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          consentChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error: Schema.optionalKey(Schema.String),
          errorDebug: Schema.optionalKey(Schema.String),
          errorDescription: Schema.optionalKey(Schema.String),
          errorHint: Schema.optionalKey(Schema.String),
          statusCode: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [400] }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      challenge: Schema.optionalKey(Schema.String),
                      client: Schema.optionalKey(OauthClientSchema),
                      oidcContext: Schema.optionalKey(
                        Schema.Struct({
                          acrValues: Schema.optionalKey(Schema.Array(Schema.String)),
                          display: Schema.optionalKey(Schema.String),
                          idTokenHintClaims: Schema.optionalKey(Schema.Struct({})),
                          loginHint: Schema.optionalKey(Schema.String),
                          uiLocales: Schema.optionalKey(Schema.Array(Schema.String)),
                          requestUrl: Schema.optionalKey(Schema.String),
                          requestedAccessTokenAudience: Schema.optionalKey(
                            Schema.Array(Schema.String),
                          ),
                          requestedScope: Schema.optionalKey(Schema.Array(Schema.String)),
                          sessionId: Schema.optionalKey(Schema.String),
                          skip: Schema.optionalKey(Schema.Boolean),
                          subject: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loginChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      redirectTo: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['{apiDomain}/oauth/login?...'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loginChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acr: Schema.optionalKey(Schema.String),
          amr: Schema.optionalKey(Schema.Array(Schema.String)),
          context: Schema.optionalKey(Schema.NullOr(Schema.String)),
          extendSessionLifespan: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          forceSubjectIdentifier: Schema.optionalKey(Schema.String),
          identityProviderSessionId: Schema.optionalKey(Schema.String),
          remember: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          rememberFor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
          subject: Schema.String,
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      redirectTo: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['{apiDomain}/oauth/login?...'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          loginChallenge: Schema.String.annotate({ jsonSchemaExamples: ['1234567890'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error: Schema.optionalKey(Schema.String),
          errorDebug: Schema.optionalKey(Schema.String),
          errorDescription: Schema.optionalKey(Schema.String),
          errorHint: Schema.optionalKey(Schema.String),
          statusCode: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      redirectTo: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['{apiDomain}/oauth/logout?...'],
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
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ challenge: Schema.optionalKey(Schema.String) })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ challenge: Schema.optionalKey(Schema.String) })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      didExist: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionHandle: Schema.optionalKey(Schema.String) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      didExist: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      didExist: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'],
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    (() => {
                      const M0 = Schema.Struct({ status: Schema.optionalKey(StatusOKSchema) })
                      const M1 = OauthClientSchema
                      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                        Schema.is(M0)(input) && Schema.is(M1)(input)
                      return Schema.Unknown.pipe(
                        Schema.decodeTo(Schema.declare(isAll), {
                          decode: SchemaGetter.transformEffect((input) =>
                            Effect.all([
                              Schema.decodeUnknownEffect(M0)(input),
                              Schema.decodeUnknownEffect(M1)(input),
                            ]).pipe(
                              Effect.mapError((error) => error.issue),
                              Effect.flatMap((values) => {
                                const merged = values.every(
                                  (value) =>
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
                                )
                                  ? Object.assign({}, ...values)
                                  : values[0]
                                return isAll(merged)
                                  ? Effect.succeed(merged)
                                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                              }),
                            ),
                          ),
                          encode: SchemaGetter.passthrough({ strict: false }),
                        }),
                      )
                    })(),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: StatusOKSchema,
                      access_token: Schema.String.annotate({
                        jsonSchemaExamples: [
                          'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzcsImV4cCI6MTc0MDM4OTUzOCwiY2xpZW50X2lkIjoic3RjbF82NWUwODc1Mi0yYzU5LTQ5NjQtOTM0Yy02OTIwZDJmMDZlNjIiLCJpc3MiOiJodHRwOi8vbG9jYWxob3N0OjMwMDEvYXV0aCIsImp0aSI6Ijc1NTc2MmFmLTUwYTUtNDc1ZS04YWRkLTg3MDA1ZmU3YWJlNiIsIm5iZiI6MTc0MDM4NTkzNywic2NwIjpbIm9wZW5pZCIsIm9mZmxpbmVfYWNjZXNzIl0sInN1YiI6InNvbWV1c2VyaWQiLCJzdHQiOjEsImdpZCI6ImRjOGQ0OGUzLTcwOTgtNDhhNi1hYjU0LTgxMWMyODQ4N2I4MiIsInRJZCI6InB1YmxpYyIsInJzdWIiOiJzb21ldXNlcmlkIiwic2Vzc2lvbkhhbmRsZSI6InNlc3Npb24taGFuZGxlIn0.DgVgtD2gXgzHrDsC2lIUBa-wsYm8KO4Pg8L1Ov3aSBVgjwtjiCO40ldjBZ9qKdQBq5Qqk0ElAZNj6Bzc40ESfQumLH3_N2XtOj568s71JPuEOIg5hs9XAdK4vYfXMhVQRWn9iPUKHKrpRVf73IIH0mpkN8i6_MhcDoMMOuG5XPlXajG9VOyoY_5saHA61-uTafZLdAgKqnmYGvS8KmNEcEbBWLGwFB4QQKiDAUvatIi5n3juFBUxyt9t6DrqT1D04shesRppa0XhCZbCFBv1dixSrprdtqKhlPOrMgvOGNZ3cBLbYBOG9zoJRD5YlVMGw-j_pE7IbvpDWKL7tTJS1Q',
                        ],
                      }),
                      expires_in: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [3599],
                        }),
                      ),
                      id_token: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: [
                            'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzgsImV4cCI6MTc0MDM4OTUzOCwiYXRfaGFzaCI6IkNxOGNCSk01Nm5FcG9aaWREcnZvLVEiLCJhdWQiOiJzdGNsXzY1ZTA4NzUyLTJjNTktNDk2NC05MzRjLTY5MjBkMmYwNmU2MiIsImF1dGhfdGltZSI6MTc0MDM4NTkzNywiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDozMDAxL2F1dGgiLCJqdGkiOiIxZDA5OGUxZi04ZGIxLTQyNzUtYmMzYS0zYTA4NjdjOWE2NTAiLCJyYXQiOjE3NDAzODU3MzEsInNpZCI6InNlc3Npb24taGFuZGxlIiwic3ViIjoic29tZXVzZXJpZCIsInN0dCI6MiwiZ2lkIjoiYzk1OTVjYjItMWFjOS00MDI0LWFjNjMtNDJlZDEyODliY2RmIn0.PGsemf1qpLF-cE_616NHvKsRmanFiyba0yqF2j5fy87AWD5McI405A4eqi-wAlKsDxC-MPpuW8bx-08YUhs3x6ku4aFaDyA-M-Xhc65fJJ4SCPVaUL7qlUwl7wJwNs2rMRW3Ayyj4MDSlW5uqm39_K_bBqod2Qj1yqck-N0g78qh86uEcyX6Al3d5KSln1B21nwDsEgegk3xzE8lFMCQUTpZEYb5-1v2D0Bu_PblBfOCjA6mBtT1IIQkmSE27FvkTUS1H50EUyhFP4JH30kP3bUnQ9pOqGMTe405N2ruKtPyWsXHLPlQ4hcJCLO5GT5ZgtUjfz6Y3mCM9l69uDYDHg',
                          ],
                        }),
                      ),
                      refresh_token: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: [
                            'st_rt_d7LI9mGYHF2TAaVEFJi7fqOWo8ZQ8zEGpuxhHQs0R18.UZ0nbTuuYuDD8G54PCD8AKHdsh9cezu8BTxVlTy7pYw',
                          ],
                        }),
                      ),
                      scope: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['openid offline_access'] }),
                      ),
                      token_type: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['bearer'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          iss: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://api.auth.com'] }),
          ),
          inputBody: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] })),
          useStaticSigningKey: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          authorizationHeader: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Bearer 1234567890'] }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      redirectTo: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['{apiDomain}/oauth/logout?...'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientId: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'],
            }),
          ),
          idTokenHint: Schema.optionalKey(Schema.String),
          postLogoutRedirectUri: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      status: Schema.optionalKey(StatusOKSchema),
                      active: Schema.optionalKey(Schema.Boolean),
                      iat: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [1740992368],
                        }),
                      ),
                      exp: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [1740995969],
                        }),
                      ),
                      client_id: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'],
                        }),
                      ),
                      iss: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['http://localhost:3001/auth'],
                        }),
                      ),
                      jti: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['1c229efe-c55b-44c1-98cf-9fa3a366502e'],
                        }),
                      ),
                      nbf: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          jsonSchemaExamples: [1740992368],
                        }),
                      ),
                      scp: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          jsonSchemaExamples: [['openid', 'offline_access']],
                        }),
                      ),
                      sub: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'],
                        }),
                      ),
                      stt: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
                      ),
                      sessionHandle: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['87bcc2d8-f159-4e10-a097-0898179a2d7d'],
                        }),
                      ),
                      rsub: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'],
                        }),
                      ),
                      tId: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['public'] }),
                      ),
                      gid: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['575b7130-d982-4945-be49-3ecde2a49eaa'],
                        }),
                      ),
                      token_type: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Bearer'] }),
                      ),
                      token_use: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['access_token'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
