import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      wasAlreadyAPrimaryUser: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: v.literal(
                        'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                      ),
                      primaryUserId: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
                      ),
                      description: v.string(),
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: v.literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'),
                      primaryUserId: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
                      ),
                      description: v.string(),
                    }),
                  ),
                ]),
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
      v.object({
        recipeUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      accountsAlreadyLinked: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: v.literal(
                        'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                      ),
                      primaryUserId: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
                      ),
                      description: v.string(),
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: v.literal(
                        'RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                      ),
                      primaryUserId: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
                      ),
                      description: v.string(),
                    }),
                  ),
                  v.partial(v.object({ status: v.literal('INPUT_USER_IS_NOT_A_PRIMARY_USER') })),
                ]),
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
      v.object({
        primaryUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        recipeUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      wasAlreadyAPrimaryUser: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                      user: AuthRecipeUserSchema,
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: v.literal(
                        'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                      ),
                      primaryUserId: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
                      ),
                      description: v.string(),
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: v.literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'),
                      primaryUserId: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
                      ),
                      description: v.string(),
                    }),
                  ),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.object({
        recipeUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      accountsAlreadyLinked: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                      user: AuthRecipeUserSchema,
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: v.literal(
                        'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                      ),
                      primaryUserId: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
                      ),
                      description: v.string(),
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: v.literal(
                        'RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR',
                      ),
                      primaryUserId: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
                      ),
                      user: AuthRecipeUserSchema,
                      description: v.string(),
                    }),
                  ),
                  v.partial(v.object({ status: v.literal('INPUT_USER_IS_NOT_A_PRIMARY_USER') })),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.object({
        primaryUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
        recipeUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      wasRecipeUserDeleted: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                      wasLinked: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    }),
                  ),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.object({
        recipeUserId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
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
                v.union([
                  v.partial(v.object({ status: StatusOKSchema })),
                  v.partial(v.object({ status: v.literal('UNKNOWN_DEVICE_ERROR') })),
                  v.partial(v.object({ status: v.literal('DEVICE_ALREADY_EXISTS_ERROR') })),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.object({
        userId: UserIdSchema,
        existingDeviceName: v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] })),
        newDeviceName: v.pipe(
          v.string(),
          v.metadata({ examples: ['A better name for my TOTP device'] }),
        ),
      }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      secret: v.pipe(v.string(), v.metadata({ examples: ['JBSWY3DPEHPK3PXP'] })),
                      deviceName: v.pipe(v.string(), v.metadata({ examples: ['d1'] })),
                    }),
                  ),
                  v.partial(v.object({ status: v.literal('DEVICE_ALREADY_EXISTS_ERROR') })),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.object({
        userId: UserIdSchema,
        deviceName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] }))),
        skew: v.pipe(v.number(), v.metadata({ examples: [0] })),
        period: v.pipe(v.number(), v.metadata({ examples: [30] })),
      }),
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
                v.union([
                  v.object({
                    status: StatusOKSchema,
                    devices: v.optional(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.string(),
                            period: v.number(),
                            skew: v.number(),
                            verified: v.boolean(),
                          }),
                        ),
                      ),
                    ),
                  }),
                ]),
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
    validator('query', v.object({ userId: v.string() })),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      didDeviceExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    }),
                  ),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.object({
        userId: UserIdSchema,
        deviceName: v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] })),
      }),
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
                v.union([
                  v.partial(v.object({ status: StatusOKSchema })),
                  v.partial(
                    v.object({
                      status: v.literal('INVALID_TOTP_ERROR'),
                      currentNumberOfFailedAttempts: v.pipe(
                        v.number(),
                        v.metadata({ examples: [2] }),
                      ),
                      maxNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
                    }),
                  ),
                  v.partial(v.object({ status: v.literal('UNKNOWN_USER_ID_ERROR') })),
                  v.partial(
                    v.object({
                      status: v.literal('LIMIT_REACHED_ERROR'),
                      retryAfterMs: v.pipe(v.number(), v.metadata({ examples: [90000] })),
                      currentNumberOfFailedAttempts: v.pipe(
                        v.number(),
                        v.metadata({ examples: [2] }),
                      ),
                      maxNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
                    }),
                  ),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.object({
        userId: UserIdSchema,
        totp: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
        allowUnverifiedDevices: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      wasAlreadyVerified: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    }),
                  ),
                  v.partial(v.object({ status: v.literal('UNKNOWN_DEVICE_ERROR') })),
                  v.partial(
                    v.object({
                      status: v.literal('INVALID_TOTP_ERROR'),
                      currentNumberOfFailedAttempts: v.pipe(
                        v.number(),
                        v.metadata({ examples: [2] }),
                      ),
                      maxNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: v.literal('LIMIT_REACHED_ERROR'),
                      retryAfterMs: v.pipe(v.number(), v.metadata({ examples: [90000] })),
                      currentNumberOfFailedAttempts: v.pipe(
                        v.number(),
                        v.metadata({ examples: [2] }),
                      ),
                      maxNumberOfFailedAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
                    }),
                  ),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.object({
        userId: UserIdSchema,
        deviceName: v.pipe(v.string(), v.metadata({ examples: ['My Authy App'] })),
        totp: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
      }),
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
                v.union([
                  v.object({
                    status: StatusOKSchema,
                    superTokensUserId: UserIdSchema,
                    externalUserId: v.pipe(v.string(), v.metadata({ examples: ['externalId'] })),
                    externalUserIdInfo: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['Info about external userId'] })),
                    ),
                  }),
                  v.partial(v.object({ status: v.literal('UNKNOWN_MAPPING_ERROR') })),
                ]),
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
      v.object({
        userId: v.string(),
        userIdType: v.optional(v.picklist(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.partial(v.object({ status: StatusOKSchema })),
                  v.partial(v.object({ status: v.literal('UNKNOWN_SUPERTOKENS_USER_ID_ERROR') })),
                  v.partial(
                    v.object({
                      status: v.literal('USER_ID_MAPPING_ALREADY_EXISTS_ERROR'),
                      doesSuperTokensUserIdExist: v.boolean(),
                      doesExternalUserIdExist: v.boolean(),
                    }),
                  ),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.object({
        superTokensUserId: UserIdSchema,
        externalUserId: v.pipe(v.string(), v.metadata({ examples: ['externalId'] })),
        externalUserIdInfo: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Info about external userId'] })),
        ),
        force: v.optional(v.boolean()),
      }),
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
                v.partial(v.object({ status: StatusOKSchema, didMappingExist: v.boolean() })),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.object({
        userId: UserIdSchema,
        userIdType: v.optional(v.picklist(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
        force: v.optional(v.boolean()),
      }),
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
                v.union([
                  v.partial(v.object({ status: StatusOKSchema })),
                  v.partial(v.object({ status: v.literal('UNKNOWN_MAPPING_ERROR') })),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.object({
        userId: UserIdSchema,
        userIdType: v.optional(v.picklist(['SUPERTOKENS', 'EXTERNAL', 'ANY'])),
        externalUserIdInfo: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['new external userId info'] }),
        ),
      }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      consumedDevice: v.object({
                        preAuthSessionId: PreAuthSessionIdSchema,
                        failedCodeInputAttemptCount: v.pipe(
                          v.number(),
                          v.metadata({ examples: [2] }),
                        ),
                        email: v.optional(EmailSchema),
                        phoneNumber: v.optional(PhoneNumberSchema),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: v.picklist([
                        'INCORRECT_USER_INPUT_CODE_ERROR',
                        'EXPIRED_USER_INPUT_CODE_ERROR',
                      ]),
                      failedCodeInputAttemptCount: v.pipe(
                        v.number(),
                        v.metadata({ examples: [2] }),
                      ),
                      maximumCodeInputAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
                    }),
                  ),
                  v.partial(v.object({ status: v.literal('RESTART_FLOW_ERROR') })),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.union([
        v.object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
        v.object({
          preAuthSessionId: PreAuthSessionIdSchema,
          deviceId: DeviceIdSchema,
          userInputCode: UserInputCodeSchema,
        }),
      ]),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      createdNewUser: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                      user: AuthRecipeUserSchema,
                      recipeUserId: UserIdSchema,
                      consumedDevice: v.object({
                        preAuthSessionId: PreAuthSessionIdSchema,
                        failedCodeInputAttemptCount: v.pipe(
                          v.number(),
                          v.metadata({ examples: [2] }),
                        ),
                        email: v.optional(EmailSchema),
                        phoneNumber: v.optional(PhoneNumberSchema),
                      }),
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: v.picklist([
                        'INCORRECT_USER_INPUT_CODE_ERROR',
                        'EXPIRED_USER_INPUT_CODE_ERROR',
                      ]),
                      failedCodeInputAttemptCount: v.pipe(
                        v.number(),
                        v.metadata({ examples: [2] }),
                      ),
                      maximumCodeInputAttempts: v.pipe(v.number(), v.metadata({ examples: [5] })),
                    }),
                  ),
                  v.partial(v.object({ status: v.literal('RESTART_FLOW_ERROR') })),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.union([
        v.object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
        v.object({
          preAuthSessionId: PreAuthSessionIdSchema,
          deviceId: DeviceIdSchema,
          userInputCode: UserInputCodeSchema,
        }),
      ]),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      preAuthSessionId: PreAuthSessionIdSchema,
                      codeId: CodeIdSchema,
                      deviceId: DeviceIdSchema,
                      userInputCode: UserInputCodeSchema,
                      linkCode: LinkCodeSchema,
                      timeCreated: TimeCreatedSchema,
                      codeLifetime: CodeLifetimeSchema,
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: v.picklist([
                        'RESTART_FLOW_ERROR',
                        'USER_INPUT_CODE_ALREADY_USED_ERROR',
                      ]),
                    }),
                  ),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.union([
        v.pipe(
          v.object({ email: EmailSchema, userInputCode: v.optional(UserInputCodeSchema) }),
          v.metadata({ examples: [{ email: 'test@example.com' }] }),
        ),
        v.object({
          phoneNumber: PhoneNumberSchema,
          userInputCode: v.optional(UserInputCodeSchema),
        }),
        v.object({ deviceId: DeviceIdSchema, userInputCode: v.optional(UserInputCodeSchema) }),
      ]),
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
              schema: resolver(v.partial(v.object({ status: StatusOKSchema }))),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.union([
        v.object({ codeId: CodeIdSchema }),
        v.object({ preAuthSessionId: PreAuthSessionIdSchema }),
      ]),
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
                v.partial(
                  v.object({
                    status: StatusOKSchema,
                    devices: v.array(
                      v.partial(
                        v.object({
                          preAuthSessionId: PreAuthSessionIdSchema,
                          failedCodeInputAttemptCount: v.pipe(
                            v.number(),
                            v.metadata({ examples: [2] }),
                          ),
                          email: EmailSchema,
                          phoneNumber: PhoneNumberSchema,
                          codes: v.array(
                            v.partial(
                              v.object({
                                codeId: CodeIdSchema,
                                timeCreated: TimeCreatedSchema,
                                codeLifetime: CodeLifetimeSchema,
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
      v.partial(
        v.object({
          email: v.string(),
          phoneNumber: PhoneNumberSchema,
          deviceId: DeviceIdSchema,
          preAuthSessionId: PreAuthSessionIdSchema,
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
              schema: resolver(v.partial(v.object({ status: StatusOKSchema }))),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.union([v.object({ email: EmailSchema }), v.object({ phoneNumber: PhoneNumberSchema })]),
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
                v.union([
                  v.partial(v.object({ status: StatusOKSchema, user: AuthRecipeUserSchema })),
                  v.partial(
                    v.object({
                      status: v.picklist([
                        'UNKNOWN_USER_ID_ERROR',
                        'UNKNOWN_EMAIL_ERROR',
                        'UNKNOWN_PHONE_NUMBER_ERROR',
                      ]),
                    }),
                  ),
                ]),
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
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          email: EmailSchema,
          phoneNumber: PhoneNumberSchema,
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: v.picklist([
                        'OK',
                        'UNKNOWN_USER_ID_ERROR',
                        'EMAIL_ALREADY_EXISTS_ERROR',
                        'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
                      ]),
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: v.picklist([
                        'EMAIL_CHANGE_NOT_ALLOWED_ERROR',
                        'PHONE_NUMBER_CHANGE_NOT_ALLOWED_ERROR',
                      ]),
                      reason: v.string(),
                    }),
                  ),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.pipe(
        v.looseObject({
          recipeUserId: v.optional(UserIdSchema),
          email: v.optional(v.nullable(EmailSchema)),
          phoneNumber: v.optional(v.nullable(PhoneNumberSchema)),
        }),
        v.check((input) => ['userId'].every((key) => key in input)),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      user: AuthRecipeUserSchema,
                      recipeUserId: UserIdSchema,
                    }),
                  ),
                  WrongCredentialsResponseSchema,
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.partial(v.object({ email: EmailSchema, password: PasswordSchema }))),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      user: AuthRecipeUserSchema,
                      recipeUserId: UserIdSchema,
                    }),
                  ),
                  v.partial(v.object({ status: v.literal('EMAIL_ALREADY_EXISTS_ERROR') })),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.partial(v.object({ email: EmailSchema, password: PasswordSchema }))),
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
                v.union([
                  v.partial(v.object({ status: StatusOKSchema, user: AuthRecipeUserSchema })),
                  v.partial(
                    v.object({
                      status: v.picklist(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_EMAIL_ERROR']),
                    }),
                  ),
                ]),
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
    validator('query', v.partial(v.object({ email: EmailSchema, userId: UserIdSchema }))),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: v.picklist([
                        'OK',
                        'UNKNOWN_USER_ID_ERROR',
                        'EMAIL_ALREADY_EXISTS_ERROR',
                      ]),
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: v.literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR'),
                      reason: v.string(),
                    }),
                  ),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({ recipeUserId: UserIdSchema, email: EmailSchema, password: PasswordSchema }),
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
                v.union([
                  v.partial(v.object({ status: StatusOKSchema, token: TokenSchema })),
                  UnknownUserIdResponseSchema,
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.object({ userId: UserIdSchema, email: EmailSchema })),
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
                v.union([
                  v.partial(v.object({ status: StatusOKSchema, userId: UserIdSchema })),
                  v.partial(v.object({ status: v.literal('RESET_PASSWORD_INVALID_TOKEN_ERROR') })),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          method: v.literal('token'),
          token: TokenSchema,
          newPassword: v.pipe(v.string(), v.metadata({ examples: ['newpassword123'] })),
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
                v.partial(
                  v.object({
                    status: StatusOKSchema,
                    user: AuthRecipeUserSchema,
                    didUserAlreadyExist: v.boolean(),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          email: EmailSchema,
          passwordHash: v.pipe(v.string(), v.metadata({ examples: ['passwordHash'] })),
          hashingAlgorithm: v.picklist(['argon2', 'bcrypt', 'firebase_scrypt']),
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
                v.union([
                  v.partial(
                    v.object({ status: StatusOKSchema, userId: UserIdSchema, email: EmailSchema }),
                  ),
                  v.partial(v.object({ status: v.literal('RESET_PASSWORD_INVALID_TOKEN_ERROR') })),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.partial(v.object({ token: TokenSchema }))),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      createdNewUser: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                      user: AuthRecipeUserSchema,
                      recipeUserId: UserIdSchema,
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: v.literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR'),
                      reason: v.string(),
                    }),
                  ),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          thirdPartyId: ThirdPartyIdSchema,
          thirdPartyUserId: ThirdPartyUserIdSchema,
          email: ThirdPartyEmailSchema,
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
                v.union([
                  v.partial(v.object({ status: StatusOKSchema, user: AuthRecipeUserSchema })),
                  v.partial(
                    v.object({
                      status: v.picklist([
                        'UNKNOWN_USER_ID_ERROR',
                        'UNKNOWN_THIRD_PARTY_USER_ERROR',
                      ]),
                    }),
                  ),
                ]),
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
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          thirdPartyId: ThirdPartyIdSchema,
          thirdPartyUserId: ThirdPartyUserIdSchema,
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.partial(
                  v.object({ status: StatusOKSchema, users: v.array(AuthRecipeUserSchema) }),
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
      v.object({ email: v.pipe(v.string(), v.metadata({ examples: ['john.doe@example.com'] })) }),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.partial(v.object({ status: StatusOKSchema, token: TokenSchema })),
                  v.partial(v.object({ status: v.literal('EMAIL_ALREADY_VERIFIED_ERROR') })),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', EmailVerificationVerifyTokenRequestSchema),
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
              schema: resolver(v.partial(v.object({ status: v.literal('OK') }))),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', EmailVerificationVerifyTokenRequestSchema),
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
                v.union([
                  v.partial(
                    v.object({ status: StatusOKSchema, userId: UserIdSchema, email: EmailSchema }),
                  ),
                  v.partial(
                    v.object({ status: v.literal('EMAIL_VERIFICATION_INVALID_TOKEN_ERROR') }),
                  ),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.partial(v.object({ method: v.literal('token'), token: TokenSchema }))),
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
                v.partial(v.object({ status: StatusOKSchema, isVerified: IsVerifiedSchema })),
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
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          email: v.pipe(v.string(), v.metadata({ examples: ['johndoe@gmail.com'] })),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
              schema: resolver(v.partial(v.object({ status: v.literal('OK') }))),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', EmailVerificationVerifyTokenRequestSchema),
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
                v.partial(v.object({ status: StatusOKSchema, metadata: UserMetadataSchema })),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.partial(v.object({ status: StatusOKSchema, metadata: UserMetadataSchema })),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(v.object({ userId: UserIdSchema, metadataUpdate: UserMetadataUpdateSchema })),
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
              schema: resolver(v.partial(v.object({ status: StatusOKSchema }))),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.partial(v.object({ userId: UserIdSchema }))),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      didUserAlreadyHaveRole: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    }),
                  ),
                  UnknownRoleResponseSchema,
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.object({ userId: UserIdSchema, role: RoleSchema })),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      didUserHaveRole: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    }),
                  ),
                  UnknownRoleResponseSchema,
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.object({ userId: UserIdSchema, role: RoleSchema })),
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
                v.partial(v.object({ status: StatusOKSchema, roles: v.array(RoleSchema) })),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.partial(v.object({ status: StatusOKSchema, users: v.array(UserIdSchema) })),
                  UnknownRoleResponseSchema,
                ]),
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
    validator('query', v.object({ role: v.pipe(v.string(), v.metadata({ examples: ['admin'] })) })),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.partial(
                  v.object({
                    status: StatusOKSchema,
                    createdNewRole: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.object({
        role: RoleSchema,
        permissions: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['permission'] }))),
        ),
      }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      permissions: v.array(
                        v.pipe(v.string(), v.metadata({ examples: ['permission'] })),
                      ),
                    }),
                  ),
                  UnknownRoleResponseSchema,
                ]),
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
    validator('query', v.object({ role: v.pipe(v.string(), v.metadata({ examples: ['admin'] })) })),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.partial(v.object({ status: StatusOKSchema })),
                  UnknownRoleResponseSchema,
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.object({
        role: RoleSchema,
        permissions: v.optional(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['permission'] }))),
        ),
      }),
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
                v.partial(
                  v.object({
                    status: StatusOKSchema,
                    roles: v.array(v.pipe(v.string(), v.metadata({ examples: ['admin'] }))),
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
      v.object({ permission: v.pipe(v.string(), v.metadata({ examples: ['permission'] })) }),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.partial(
                  v.object({
                    status: StatusOKSchema,
                    didRoleExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.object({ role: RoleSchema })),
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
                v.partial(
                  v.object({
                    status: StatusOKSchema,
                    roles: v.array(v.pipe(v.string(), v.metadata({ examples: ['admin'] }))),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.partial(
                  v.object({
                    status: StatusOKSchema,
                    session: SessionSchema,
                    accessToken: CookieInfoSchema,
                    refreshToken: CookieInfoSchema,
                    antiCsrfToken: TokenSchema,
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          userId: UserIdSchema,
          userDataInJWT: UserDataInJWTSchema,
          userDataInDatabase: UserDataInDatabaseSchema,
          enableAntiCsrf: EnableAntiCsrfSchema,
          useDynamicSigningKey: v.pipe(
            v.boolean(),
            v.description(
              'Decides if the token should be signed with a dynamic or static key, defaults to true',
            ),
            v.metadata({ examples: [false] }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      userDataInDatabase: UserDataInDatabaseSchema,
                      userDataInJWT: UserDataInJWTSchema,
                      userId: UserIdSchema,
                      expiry: ExpirySchema,
                      timeCreated: TimeCreatedSchema,
                      sessionHandle: HandleSchema,
                      tenantId: TenantIdSchema,
                    }),
                  ),
                  UnauthorisedMessageResponseSchema,
                ]),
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
    validator('query', v.partial(v.object({ sessionHandle: HandleSchema }))),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.partial(
                  v.object({ status: StatusOKSchema, sessionHandlesRevoked: SessionHandlesSchema }),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.union([
        v.partial(v.object({ sessionHandles: SessionHandlesSchema })),
        v.object({ userId: UserIdSchema, revokeAcrossAllTenants: v.optional(v.boolean()) }),
      ]),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      session: SessionSchema,
                      accessToken: CookieInfoSchema,
                    }),
                  ),
                  UnauthorisedMessageResponseSchema,
                  v.partial(
                    v.object({ status: TryRefreshTokenResponseSchema, message: MessageSchema }),
                  ),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          accessToken: TokenSchema,
          enableAntiCsrf: EnableAntiCsrfSchema,
          doAntiCsrfCheck: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          checkDatabase: v.pipe(
            v.boolean(),
            v.description(
              'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
            ),
            v.metadata({ examples: [false] }),
          ),
          antiCsrfToken: TokenSchema,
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      session: SessionSchema,
                      accessToken: CookieInfoSchema,
                      refreshToken: CookieInfoSchema,
                      antiCsrfToken: TokenSchema,
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: TokenTheftResponseSchema,
                      session: v.partial(v.object({ handle: HandleSchema, userId: UserIdSchema })),
                    }),
                  ),
                  UnauthorisedMessageResponseSchema,
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.object({
        refreshToken: TokenSchema,
        enableAntiCsrf: EnableAntiCsrfSchema,
        antiCsrfToken: v.optional(TokenSchema),
        useDynamicSigningKey: v.boolean(),
      }),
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
                v.partial(
                  v.object({ status: StatusOKSchema, sessionHandles: SessionHandlesSchema }),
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
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
          fetchAcrossAllTenants: v.picklist(['true', 'false']),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      session: SessionSchema,
                      accessToken: CookieInfoSchema,
                    }),
                  ),
                  UnauthorisedMessageResponseSchema,
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(v.object({ accessToken: TokenSchema, userDataInJWT: UserDataInJWTSchema })),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      userDataInDatabase: UserDataInDatabaseSchema,
                    }),
                  ),
                  UnauthorisedMessageResponseSchema,
                ]),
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
    validator('query', v.partial(v.object({ sessionHandle: HandleSchema }))),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({ sessionHandle: HandleSchema, userDataInDatabase: UserDataInDatabaseSchema }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      jwt: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: [
                            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
                          ],
                        }),
                      ),
                    }),
                  ),
                  v.partial(v.object({ status: v.literal('UNSUPPORTED_ALGORITHM_ERROR') })),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          payload: CreateJWTPayloadSchema,
          algorithm: CreateJWTAlgorithmSchema,
          jwksDomain: JwksDomainSchema,
          validity: JwtValiditySchema,
          useStaticSigningKey: v.pipe(
            v.boolean(),
            v.description(
              'Decides if the token should be signed with a dynamic or static key, defaults to true',
            ),
            v.metadata({ examples: [true] }),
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
                v.partial(v.object({ status: v.literal('OK'), keys: v.array(JwkSchema) })),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
              schema: resolver(v.partial(v.object({ keys: v.array(JwkSchema) }))),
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
                v.union([
                  v.partial(
                    v.object({ status: StatusOKSchema, userDataInJWT: UserDataInJWTSchema }),
                  ),
                  UnauthorisedMessageResponseSchema,
                ]),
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
    validator('query', v.partial(v.object({ sessionHandle: HandleSchema }))),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([StatusOKResponseSchema, UnauthorisedMessageResponseSchema]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(v.object({ sessionHandle: HandleSchema, userDataInJWT: UserDataInJWTSchema })),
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
                v.union([
                  v.partial(
                    v.object({
                      status: v.literal('OK'),
                      user: v.partial(
                        v.object({
                          userId: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['r23r-f235th54-g3413gf-r32dr2'] }),
                          ),
                          email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
                          timeCreated: v.pipe(v.number(), v.metadata({ examples: [391238234792] })),
                        }),
                      ),
                    }),
                  ),
                  v.partial(v.object({ status: v.literal('EMAIL_ALREADY_EXISTS_ERROR') })),
                  v.partial(
                    v.object({
                      status: v.literal('PASSWORD_WEAK_ERROR'),
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['Your password must have at least 8 characters'] }),
                      ),
                    }),
                  ),
                  v.partial(v.object({ status: v.literal('INVALID_EMAIL_ERROR') })),
                  v.partial(v.object({ status: v.literal('UNKNOWN_USER_ERROR') })),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.union([
        v.partial(
          v.object({
            email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
            newPassword: v.pipe(v.string(), v.metadata({ examples: ['password@123'] })),
            newEmail: v.pipe(v.string(), v.metadata({ examples: ['test2@example.com'] })),
          }),
        ),
        v.partial(
          v.object({
            userId: v.pipe(v.string(), v.metadata({ examples: ['ue21r-fw32r3-d121-d1'] })),
            newPassword: v.pipe(v.string(), v.metadata({ examples: ['password@123'] })),
            newEmail: v.pipe(v.string(), v.metadata({ examples: ['test2@example.com'] })),
          }),
        ),
      ]),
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
                v.union([
                  v.partial(
                    v.object({
                      status: v.literal('OK'),
                      user: v.partial(
                        v.object({
                          userId: v.pipe(v.string(), v.metadata({ examples: ['example-userid'] })),
                          email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
                          timeCreated: v.pipe(v.number(), v.metadata({ examples: [1231321231] })),
                        }),
                      ),
                    }),
                  ),
                  v.partial(v.object({ status: v.literal('EMAIL_ALREADY_EXISTS_ERROR') })),
                  v.partial(
                    v.object({
                      status: v.literal('PASSWORD_WEAK_ERROR'),
                      message: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['Your password must have at least 8 characters'] }),
                      ),
                    }),
                  ),
                  v.partial(v.object({ status: v.literal('INVALID_EMAIL_ERROR') })),
                ]),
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
                v.partial(
                  v.object({
                    status: v.literal('USER_LIMIT_REACHED_ERROR'),
                    message: v.pipe(
                      v.string(),
                      v.metadata({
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
          password: v.pipe(v.string(), v.metadata({ examples: ['password@123'] })),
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
                v.partial(v.object({ status: StatusOKSchema, didUserExist: v.boolean() })),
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
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
          userId: v.pipe(v.string(), v.metadata({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.partial(
                  v.object({
                    status: v.literal('OK'),
                    users: v.array(
                      v.partial(
                        v.object({
                          email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
                          userId: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['uf2323-f223r233-f23-f23-f2f32'] }),
                          ),
                          timeCreated: v.pipe(v.number(), v.metadata({ examples: [16382348324] })),
                          isSuspended: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.partial(v.object({ status: v.literal('OK'), email: v.string() })),
                  v.partial(
                    v.object({
                      status: v.literal('USER_SUSPENDED_ERROR'),
                      message: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: [
                            'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
                          ],
                        }),
                      ),
                    }),
                  ),
                  v.partial(v.object({ status: v.literal('INVAlID_SESSION_ERROR') })),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          sessionId: v.pipe(v.string(), v.metadata({ examples: ['rf32f-f32342f-32f-323r2f3-23'] })),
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
              schema: resolver(v.partial(v.object({ status: StatusOKSchema }))),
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
      v.partial(
        v.object({
          sessionId: v.pipe(
            v.string(),
            v.metadata({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: v.literal('OK'),
                      sessionId: v.pipe(v.string(), v.metadata({ examples: [null] })),
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: v.literal('USER_SUSPENDED_ERROR'),
                      message: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: [
                            'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
                          ],
                        }),
                      ),
                    }),
                  ),
                  v.partial(v.object({ status: v.literal('INVAlID_CREDENTIALS_ERROR') })),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
          password: v.pipe(v.string(), v.metadata({ examples: ['password@123'] })),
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
                v.partial(
                  v.object({
                    sessions: v.array(
                      v.partial(
                        v.object({
                          userId: UserIdSchema,
                          sessionId: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['fni29f-f23f23-f2fq32qt-h35evf'] }),
                          ),
                          timeCreated: v.pipe(v.number(), v.metadata({ examples: [16382348324] })),
                          expiry: v.pipe(v.number(), v.metadata({ examples: [16382348324] })),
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
      v.partial(
        v.object({
          userId: v.pipe(v.string(), v.metadata({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.partial(
                  v.object({
                    versions: v.array(v.pipe(v.string(), v.metadata({ examples: [['2.13']] }))),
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
      v.partial(
        v.object({
          websiteDomain: v.pipe(v.string(), v.metadata({ examples: ['https://example.com'] })),
          apiDomain: v.pipe(v.string(), v.metadata({ examples: ['https://api.example.com'] })),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ authorization: v.string() }))),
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
                v.union([
                  v.partial(
                    v.object({
                      exists: v.literal(true),
                      telemetryId: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['99c87c72-1807-22d-9b39-7a88f95re56c'] }),
                      ),
                    }),
                  ),
                  v.partial(
                    v.object({ exists: v.pipe(v.boolean(), v.metadata({ examples: [[false]] })) }),
                  ),
                ]),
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
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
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
                v.partial(
                  v.object({
                    status: StatusOKSchema,
                    count: v.pipe(v.number(), v.metadata({ examples: [1000000] })),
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
      v.object({
        includeRecipeIds: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['val1,val2,val3..'] })),
        ),
        includeAllTenants: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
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
                v.partial(
                  v.object({
                    status: StatusOKSchema,
                    count: v.pipe(v.number(), v.metadata({ examples: [100000] })),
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
      v.object({
        since: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1679875200000] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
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
                v.partial(
                  v.object({
                    status: StatusOKSchema,
                    users: v.array(v.partial(v.strictObject({ user: AuthRecipeUserSchema }))),
                    nextPaginationToken: PaginationTokenSchema,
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
      v.partial(
        v.object({
          includeRecipeIds: v.pipe(v.string(), v.metadata({ examples: ['val1,val2,val3..'] })),
          paginationToken: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          timeJoinedOrder: v.picklist(['ASC', 'DESC']),
          email: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
          phone: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [911234567890] }),
          ),
          recipe: v.pipe(v.string(), v.metadata({ examples: ['emailpassword'] })),
          provider: v.pipe(v.string(), v.metadata({ examples: ['google'] })),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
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
              schema: resolver(v.partial(v.object({ status: StatusOKSchema }))),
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
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
    ),
    validator(
      'json',
      v.object({
        userId: UserIdSchema,
        removeAllLinkedAccounts: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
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
                v.partial(
                  v.object({
                    status: StatusOKSchema,
                    tags: v.array(
                      v.pipe(
                        v.string(),
                        v.metadata({ examples: [['email', 'phone', 'provider']] }),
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
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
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
                v.partial(
                  v.object({
                    status: StatusOKSchema,
                    features: v.pipe(
                      v.array(v.string()),
                      v.metadata({ examples: [['feature_1', 'feature_2']] }),
                    ),
                    usageStats: v.object({}),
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
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      licenseKey: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIsIn...'] }),
                      ),
                    }),
                  ),
                  v.partial(v.object({ status: v.literal('NO_LICENSE_KEY_FOUND_ERROR') })),
                ]),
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
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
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
                v.union([
                  v.partial(v.object({ status: StatusOKSchema })),
                  v.partial(v.object({ status: v.literal('MISSING_EE_FOLDER_ERROR') })),
                  v.partial(v.object({ status: v.literal('INVALID_LICENSE_KEY_ERROR') })),
                ]),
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
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          licenseKey: v.pipe(v.string(), v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIsIn...'] })),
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
              schema: resolver(v.partial(v.object({ status: StatusOKSchema }))),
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
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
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
                v.union([
                  v.partial(v.object({ status: StatusOKSchema, user: AuthRecipeUserSchema })),
                  v.partial(v.object({ status: v.literal('UNKNOWN_USER_ID_ERROR') })),
                ]),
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
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.metadata({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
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
                v.partial(
                  v.object({ status: StatusOKSchema, users: v.array(AuthRecipeUserSchema) }),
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
      v.object({
        email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] }))),
        phoneNumber: v.optional(v.pipe(v.string(), v.metadata({ examples: ['+911234567890'] }))),
        thirdPartyId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['google'] }))),
        thirdPartyUserId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1234567890'] }))),
        doUnionOfAccountInfo: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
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
                v.partial(
                  v.object({
                    status: StatusOKSchema,
                    atMinute: v.pipe(v.number(), v.metadata({ examples: [16382348] })),
                    averageRequestsPerSecond: v.array(
                      v.pipe(v.number(), v.metadata({ examples: [10.5] })),
                    ),
                    peakRequestsPerSecond: v.array(
                      v.pipe(v.number(), v.metadata({ examples: [20] })),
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
      v.partial(v.object({ authorization: v.string(), 'cdi-version': v.string() })),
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
              schema: resolver(v.object({ status: StatusOKSchema, createdNew: v.boolean() })),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.intersect([v.object({ tenantId: TenantIdSchema }), TenantInputSchema])),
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
              schema: resolver(v.object({ status: StatusOKSchema, createdNew: v.boolean() })),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.intersect([v.object({ tenantId: TenantIdSchema }), TenantInputV2Schema])),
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
                v.union([
                  v.intersect([
                    v.partial(v.object({ status: StatusOKSchema })),
                    TenantConfigSchema,
                  ]),
                  v.partial(v.object({ status: v.literal('TENANT_NOT_FOUND_ERROR') })),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.intersect([
                    v.partial(v.object({ status: StatusOKSchema })),
                    TenantConfigV2Schema,
                  ]),
                  v.partial(v.object({ status: v.literal('TENANT_NOT_FOUND_ERROR') })),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.object({
                  status: StatusOKSchema,
                  config: v.array(
                    v.partial(
                      v.object({
                        key: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['password_reset_token_lifetime'] }),
                        ),
                        valueType: v.pipe(
                          v.nullable(v.picklist(['string', 'number', 'boolean'])),
                          v.metadata({ examples: ['number'] }),
                        ),
                        value: v.pipe(
                          v.nullable(v.union([v.string(), v.number(), v.boolean()])),
                          v.metadata({ examples: [3600000] }),
                        ),
                        description: v.pipe(
                          v.string(),
                          v.metadata({
                            examples: [
                              'Time in milliseconds for how long a password reset token / link is valid for. [Default: 3600000 (1 hour)]',
                            ],
                          }),
                        ),
                        isDifferentAcrossTenants: v.boolean(),
                        possibleValues: v.nullable(v.array(v.string())),
                        isNullable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                        defaultValue: v.pipe(
                          v.nullable(v.union([v.string(), v.number(), v.boolean()])),
                          v.metadata({ examples: [3600000] }),
                        ),
                        isPluginProperty: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                        isPluginPropertyEditable: v.pipe(
                          v.boolean(),
                          v.metadata({ examples: [false] }),
                        ),
                      }),
                    ),
                  ),
                }),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
              schema: resolver(v.object({ status: StatusOKSchema, didExist: v.boolean() })),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.object({ tenantId: TenantIdSchema })),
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
                v.object({ status: StatusOKSchema, tenants: v.array(TenantConfigSchema) }),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.object({ status: StatusOKSchema, tenants: v.array(TenantConfigV2Schema) }),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.object({ status: StatusOKSchema, createdNew: v.boolean() }),
                  v.object({ status: v.literal('CONFIG_VALIDATION_ERROR'), reason: v.string() }),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.object({
        config: ThirdPartyProviderConfigSchema,
        skipValidation: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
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
                v.union([
                  v.partial(v.object({ status: StatusOKSchema, didConfigExist: v.boolean() })),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.object({ thirdPartyId: ThirdPartyIdSchema })),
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
                v.union([
                  v.object({ status: StatusOKSchema, wasAlreadyAssociated: v.boolean() }),
                  v.object({
                    status: v.picklist([
                      'UNKNOWN_USER_ID_ERROR',
                      'EMAIL_ALREADY_EXISTS_ERROR',
                      'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
                      'THIRD_PARTY_USER_ALREADY_EXISTS_ERROR',
                    ]),
                  }),
                  v.partial(
                    v.object({
                      status: v.literal('ASSOCIATION_NOT_ALLOWED_ERROR'),
                      reason: v.string(),
                    }),
                  ),
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.object({ recipeUserId: UserIdSchema })),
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
              schema: resolver(v.object({ status: StatusOKSchema, wasAssociated: v.boolean() })),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.object({ recipeUserId: UserIdSchema })),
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
                v.union([
                  v.intersect([v.partial(v.object({ status: StatusOKSchema })), OauthClientSchema]),
                  OauthErrorSchema,
                ]),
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
    validator('query', v.object({ clientId: v.string() })),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.intersect([v.partial(v.object({ status: StatusOKSchema })), OauthClientSchema]),
                  OauthErrorSchema,
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', OauthClientSchema),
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
                v.union([
                  v.intersect([v.partial(v.object({ status: StatusOKSchema })), OauthClientSchema]),
                  OauthErrorSchema,
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', OauthClientSchema),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      clients: v.array(OauthClientSchema),
                      nextPaginationToken: v.string(),
                    }),
                  ),
                  OauthErrorSchema,
                ]),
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
      v.partial(
        v.object({
          pageSize: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [250] }),
          ),
          pageToken: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })),
          clientName: v.pipe(v.string(), v.metadata({ examples: ['My App'] })),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      didExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    }),
                  ),
                  OauthErrorSchema,
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          clientId: v.pipe(
            v.string(),
            v.metadata({ examples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'] }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      client: OauthClientSchema,
                      requestedScope: v.array(v.string()),
                      requestedAudience: v.array(v.string()),
                      requestedClaims: v.partial(
                        v.object({
                          idToken: v.partial(
                            v.object({ property1: v.string(), property2: v.string() }),
                          ),
                        }),
                      ),
                      loginHint: v.string(),
                      uiLocales: v.array(v.string()),
                      acrValues: v.array(v.string()),
                      subject: v.string(),
                      requestUrl: v.string(),
                      skip: v.boolean(),
                      clientId: v.string(),
                      redirectUri: v.string(),
                      forceSubjectIdentifier: v.string(),
                      requestedAccessTokenAudience: v.array(v.string()),
                      context: v.object({}),
                      sessionId: v.string(),
                      loginSessionId: v.string(),
                      loginChallenge: v.string(),
                      loginRequestedAt: v.string(),
                      consentRequestedAt: v.string(),
                      consentChallenge: v.string(),
                      consentSkip: v.boolean(),
                      consentRemember: v.boolean(),
                      consentRememberFor: v.pipe(v.number(), v.integer()),
                      consentError: v.partial(
                        v.object({ name: v.string(), description: v.string() }),
                      ),
                      consentErrorDebug: v.string(),
                      consentErrorDescription: v.string(),
                      consentErrorHint: v.string(),
                      consentErrorCode: v.string(),
                      consentStatusCode: v.pipe(v.number(), v.integer()),
                      sessionIdToken: v.partial(
                        v.object({ property1: v.string(), property2: v.string() }),
                      ),
                      sessionAccessToken: v.partial(
                        v.object({ property1: v.string(), property2: v.string() }),
                      ),
                      sessionToken: v.partial(
                        v.object({ property1: v.string(), property2: v.string() }),
                      ),
                    }),
                  ),
                  OauthErrorSchema,
                ]),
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
      v.object({ consentChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })) }),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      redirectTo: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['{apiDomain}/oauth/consent?...'] }),
                      ),
                    }),
                  ),
                  OauthErrorSchema,
                ]),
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
      v.object({ consentChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })) }),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          context: v.object({}),
          grantAccessTokenAudience: v.array(v.string()),
          grantScope: v.array(v.string()),
          handledAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2019-08-24T14:15:22Z'] }),
          ),
          remember: v.boolean(),
          rememberFor: v.pipe(v.number(), v.integer()),
          session: v.partial(v.object({ accessToken: v.any(), idToken: v.any() })),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      redirectTo: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['{apiDomain}/oauth/consent?...'] }),
                      ),
                    }),
                  ),
                  OauthErrorSchema,
                ]),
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
      v.object({ consentChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })) }),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          error: v.string(),
          errorDebug: v.string(),
          errorDescription: v.string(),
          errorHint: v.string(),
          statusCode: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [400] })),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      challenge: v.string(),
                      client: OauthClientSchema,
                      oidcContext: v.partial(
                        v.object({
                          acrValues: v.array(v.string()),
                          display: v.string(),
                          idTokenHintClaims: v.object({}),
                          loginHint: v.string(),
                          uiLocales: v.array(v.string()),
                          requestUrl: v.string(),
                          requestedAccessTokenAudience: v.array(v.string()),
                          requestedScope: v.array(v.string()),
                          sessionId: v.string(),
                          skip: v.boolean(),
                          subject: v.string(),
                        }),
                      ),
                    }),
                  ),
                  OauthErrorSchema,
                ]),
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
      v.object({ loginChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })) }),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      redirectTo: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['{apiDomain}/oauth/login?...'] }),
                      ),
                    }),
                  ),
                  OauthErrorSchema,
                ]),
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
      v.object({ loginChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })) }),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.object({
        acr: v.optional(v.string()),
        amr: v.optional(v.array(v.string())),
        context: v.optional(v.nullable(v.string())),
        extendSessionLifespan: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        forceSubjectIdentifier: v.optional(v.string()),
        identityProviderSessionId: v.optional(v.string()),
        remember: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        rememberFor: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        ),
        subject: v.string(),
      }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      redirectTo: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['{apiDomain}/oauth/login?...'] }),
                      ),
                    }),
                  ),
                  OauthErrorSchema,
                ]),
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
      v.object({ loginChallenge: v.pipe(v.string(), v.metadata({ examples: ['1234567890'] })) }),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          error: v.string(),
          errorDebug: v.string(),
          errorDescription: v.string(),
          errorHint: v.string(),
          statusCode: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      redirectTo: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['{apiDomain}/oauth/logout?...'] }),
                      ),
                    }),
                  ),
                  OauthErrorSchema,
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.partial(v.object({ challenge: v.string() }))),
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
                v.union([v.partial(v.object({ status: StatusOKSchema })), OauthErrorSchema]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.partial(v.object({ challenge: v.string() }))),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      didExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    }),
                  ),
                  OauthErrorSchema,
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.partial(v.object({ sessionHandle: v.string() }))),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      didExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    }),
                  ),
                  OauthErrorSchema,
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.partial(v.object({ token: v.string() }))),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      didExist: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    }),
                  ),
                  OauthErrorSchema,
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          client_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] }),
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
                v.union([
                  v.intersect([v.partial(v.object({ status: StatusOKSchema })), OauthClientSchema]),
                  OauthErrorSchema,
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.object({
                    status: StatusOKSchema,
                    access_token: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzcsImV4cCI6MTc0MDM4OTUzOCwiY2xpZW50X2lkIjoic3RjbF82NWUwODc1Mi0yYzU5LTQ5NjQtOTM0Yy02OTIwZDJmMDZlNjIiLCJpc3MiOiJodHRwOi8vbG9jYWxob3N0OjMwMDEvYXV0aCIsImp0aSI6Ijc1NTc2MmFmLTUwYTUtNDc1ZS04YWRkLTg3MDA1ZmU3YWJlNiIsIm5iZiI6MTc0MDM4NTkzNywic2NwIjpbIm9wZW5pZCIsIm9mZmxpbmVfYWNjZXNzIl0sInN1YiI6InNvbWV1c2VyaWQiLCJzdHQiOjEsImdpZCI6ImRjOGQ0OGUzLTcwOTgtNDhhNi1hYjU0LTgxMWMyODQ4N2I4MiIsInRJZCI6InB1YmxpYyIsInJzdWIiOiJzb21ldXNlcmlkIiwic2Vzc2lvbkhhbmRsZSI6InNlc3Npb24taGFuZGxlIn0.DgVgtD2gXgzHrDsC2lIUBa-wsYm8KO4Pg8L1Ov3aSBVgjwtjiCO40ldjBZ9qKdQBq5Qqk0ElAZNj6Bzc40ESfQumLH3_N2XtOj568s71JPuEOIg5hs9XAdK4vYfXMhVQRWn9iPUKHKrpRVf73IIH0mpkN8i6_MhcDoMMOuG5XPlXajG9VOyoY_5saHA61-uTafZLdAgKqnmYGvS8KmNEcEbBWLGwFB4QQKiDAUvatIi5n3juFBUxyt9t6DrqT1D04shesRppa0XhCZbCFBv1dixSrprdtqKhlPOrMgvOGNZ3cBLbYBOG9zoJRD5YlVMGw-j_pE7IbvpDWKL7tTJS1Q',
                        ],
                      }),
                    ),
                    expires_in: v.optional(
                      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3599] })),
                    ),
                    id_token: v.optional(
                      v.pipe(
                        v.string(),
                        v.metadata({
                          examples: [
                            'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzgsImV4cCI6MTc0MDM4OTUzOCwiYXRfaGFzaCI6IkNxOGNCSk01Nm5FcG9aaWREcnZvLVEiLCJhdWQiOiJzdGNsXzY1ZTA4NzUyLTJjNTktNDk2NC05MzRjLTY5MjBkMmYwNmU2MiIsImF1dGhfdGltZSI6MTc0MDM4NTkzNywiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDozMDAxL2F1dGgiLCJqdGkiOiIxZDA5OGUxZi04ZGIxLTQyNzUtYmMzYS0zYTA4NjdjOWE2NTAiLCJyYXQiOjE3NDAzODU3MzEsInNpZCI6InNlc3Npb24taGFuZGxlIiwic3ViIjoic29tZXVzZXJpZCIsInN0dCI6MiwiZ2lkIjoiYzk1OTVjYjItMWFjOS00MDI0LWFjNjMtNDJlZDEyODliY2RmIn0.PGsemf1qpLF-cE_616NHvKsRmanFiyba0yqF2j5fy87AWD5McI405A4eqi-wAlKsDxC-MPpuW8bx-08YUhs3x6ku4aFaDyA-M-Xhc65fJJ4SCPVaUL7qlUwl7wJwNs2rMRW3Ayyj4MDSlW5uqm39_K_bBqod2Qj1yqck-N0g78qh86uEcyX6Al3d5KSln1B21nwDsEgegk3xzE8lFMCQUTpZEYb5-1v2D0Bu_PblBfOCjA6mBtT1IIQkmSE27FvkTUS1H50EUyhFP4JH30kP3bUnQ9pOqGMTe405N2ruKtPyWsXHLPlQ4hcJCLO5GT5ZgtUjfz6Y3mCM9l69uDYDHg',
                          ],
                        }),
                      ),
                    ),
                    refresh_token: v.optional(
                      v.pipe(
                        v.string(),
                        v.metadata({
                          examples: [
                            'st_rt_d7LI9mGYHF2TAaVEFJi7fqOWo8ZQ8zEGpuxhHQs0R18.UZ0nbTuuYuDD8G54PCD8AKHdsh9cezu8BTxVlTy7pYw',
                          ],
                        }),
                      ),
                    ),
                    scope: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['openid offline_access'] })),
                    ),
                    token_type: v.optional(
                      v.pipe(v.string(), v.metadata({ examples: ['bearer'] })),
                    ),
                  }),
                  OauthErrorSchema,
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          iss: v.pipe(v.string(), v.metadata({ examples: ['https://api.auth.com'] })),
          inputBody: v.pipe(v.object({}), v.metadata({ examples: [{}] })),
          useStaticSigningKey: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          authorizationHeader: v.pipe(v.string(), v.metadata({ examples: ['Bearer 1234567890'] })),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      redirectTo: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['{apiDomain}/oauth/logout?...'] }),
                      ),
                    }),
                  ),
                  OauthErrorSchema,
                ]),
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
      v.partial(
        v.object({
          clientId: v.pipe(
            v.string(),
            v.metadata({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] }),
          ),
          idTokenHint: v.string(),
          postLogoutRedirectUri: v.string(),
          state: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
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
                v.union([
                  v.partial(
                    v.object({
                      status: StatusOKSchema,
                      active: v.boolean(),
                      iat: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [1740992368] }),
                      ),
                      exp: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [1740995969] }),
                      ),
                      client_id: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] }),
                      ),
                      iss: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['http://localhost:3001/auth'] }),
                      ),
                      jti: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['1c229efe-c55b-44c1-98cf-9fa3a366502e'] }),
                      ),
                      nbf: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [1740992368] }),
                      ),
                      scp: v.pipe(
                        v.array(v.string()),
                        v.metadata({ examples: [['openid', 'offline_access']] }),
                      ),
                      sub: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'] }),
                      ),
                      stt: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                      sessionHandle: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['87bcc2d8-f159-4e10-a097-0898179a2d7d'] }),
                      ),
                      rsub: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'] }),
                      ),
                      tId: v.pipe(v.string(), v.metadata({ examples: ['public'] })),
                      gid: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['575b7130-d982-4945-be49-3ecde2a49eaa'] }),
                      ),
                      token_type: v.pipe(v.string(), v.metadata({ examples: ['Bearer'] })),
                      token_use: v.pipe(v.string(), v.metadata({ examples: ['access_token'] })),
                    }),
                  ),
                  OauthErrorSchema,
                ]),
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
      v.partial(
        v.object({ rid: v.string(), authorization: v.string(), 'cdi-version': v.string() }),
      ),
    ),
    validator('json', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
