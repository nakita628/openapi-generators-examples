import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    wasAlreadyAPrimaryUser: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                  }),
                  z.object({
                    status: z
                      .literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
                      .exactOptional(),
                    primaryUserId: z
                      .string()
                      .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
                      .exactOptional(),
                    description: z.string().exactOptional(),
                  }),
                  z.object({
                    status: z
                      .literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR')
                      .exactOptional(),
                    primaryUserId: z
                      .string()
                      .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
                      .exactOptional(),
                    description: z.string().exactOptional(),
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
    validator(
      'query',
      z.object({
        recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    accountsAlreadyLinked: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                  }),
                  z.object({
                    status: z
                      .literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
                      .exactOptional(),
                    primaryUserId: z
                      .string()
                      .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
                      .exactOptional(),
                    description: z.string().exactOptional(),
                  }),
                  z.object({
                    status: z
                      .literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
                      .exactOptional(),
                    primaryUserId: z
                      .string()
                      .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
                      .exactOptional(),
                    description: z.string().exactOptional(),
                  }),
                  z.object({
                    status: z.literal('INPUT_USER_IS_NOT_A_PRIMARY_USER').exactOptional(),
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
    validator(
      'query',
      z.object({
        primaryUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
      }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    wasAlreadyAPrimaryUser: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                    user: AuthRecipeUserSchema.exactOptional(),
                  }),
                  z.object({
                    status: z
                      .literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
                      .exactOptional(),
                    primaryUserId: z
                      .string()
                      .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
                      .exactOptional(),
                    description: z.string().exactOptional(),
                  }),
                  z.object({
                    status: z
                      .literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR')
                      .exactOptional(),
                    primaryUserId: z
                      .string()
                      .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
                      .exactOptional(),
                    description: z.string().exactOptional(),
                  }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    accountsAlreadyLinked: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                    user: AuthRecipeUserSchema.exactOptional(),
                  }),
                  z.object({
                    status: z
                      .literal('ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
                      .exactOptional(),
                    primaryUserId: z
                      .string()
                      .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
                      .exactOptional(),
                    description: z.string().exactOptional(),
                  }),
                  z.object({
                    status: z
                      .literal('RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR')
                      .exactOptional(),
                    primaryUserId: z
                      .string()
                      .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
                      .exactOptional(),
                    user: AuthRecipeUserSchema.exactOptional(),
                    description: z.string().exactOptional(),
                  }),
                  z.object({
                    status: z.literal('INPUT_USER_IS_NOT_A_PRIMARY_USER').exactOptional(),
                  }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        primaryUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
        recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    wasRecipeUserDeleted: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                    wasLinked: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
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
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        recipeUserId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }),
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
                z.xor([
                  z.object({ status: StatusOKSchema.exactOptional() }),
                  z.object({ status: z.literal('UNKNOWN_DEVICE_ERROR').exactOptional() }),
                  z.object({ status: z.literal('DEVICE_ALREADY_EXISTS_ERROR').exactOptional() }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        userId: UserIdSchema,
        existingDeviceName: z.string().meta({ examples: ['My Authy App'] }),
        newDeviceName: z.string().meta({ examples: ['A better name for my TOTP device'] }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    secret: z
                      .string()
                      .meta({ examples: ['JBSWY3DPEHPK3PXP'] })
                      .exactOptional(),
                    deviceName: z
                      .string()
                      .meta({ examples: ['d1'] })
                      .exactOptional(),
                  }),
                  z.object({ status: z.literal('DEVICE_ALREADY_EXISTS_ERROR').exactOptional() }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        userId: UserIdSchema,
        deviceName: z
          .string()
          .meta({ examples: ['My Authy App'] })
          .exactOptional(),
        skew: z.number().meta({ examples: [0] }),
        period: z.number().meta({ examples: [30] }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema,
                    devices: z
                      .array(
                        z.object({
                          name: z.string().exactOptional(),
                          period: z.number().exactOptional(),
                          skew: z.number().exactOptional(),
                          verified: z.boolean().exactOptional(),
                        }),
                      )
                      .exactOptional(),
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
    validator('query', z.object({ userId: z.string() })),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    didDeviceExist: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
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
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        userId: UserIdSchema,
        deviceName: z.string().meta({ examples: ['My Authy App'] }),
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
                z.xor([
                  z.object({ status: StatusOKSchema.exactOptional() }),
                  z.object({
                    status: z.literal('INVALID_TOTP_ERROR').exactOptional(),
                    currentNumberOfFailedAttempts: z
                      .number()
                      .meta({ examples: [2] })
                      .exactOptional(),
                    maxNumberOfFailedAttempts: z
                      .number()
                      .meta({ examples: [5] })
                      .exactOptional(),
                  }),
                  z.object({ status: z.literal('UNKNOWN_USER_ID_ERROR').exactOptional() }),
                  z.object({
                    status: z.literal('LIMIT_REACHED_ERROR').exactOptional(),
                    retryAfterMs: z
                      .number()
                      .meta({ examples: [90000] })
                      .exactOptional(),
                    currentNumberOfFailedAttempts: z
                      .number()
                      .meta({ examples: [2] })
                      .exactOptional(),
                    maxNumberOfFailedAttempts: z
                      .number()
                      .meta({ examples: [5] })
                      .exactOptional(),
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
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        userId: UserIdSchema,
        totp: z.string().meta({ examples: ['123456'] }),
        allowUnverifiedDevices: z.boolean().meta({ examples: [false] }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    wasAlreadyVerified: z
                      .boolean()
                      .meta({ examples: [false] })
                      .exactOptional(),
                  }),
                  z.object({ status: z.literal('UNKNOWN_DEVICE_ERROR').exactOptional() }),
                  z.object({
                    status: z.literal('INVALID_TOTP_ERROR').exactOptional(),
                    currentNumberOfFailedAttempts: z
                      .number()
                      .meta({ examples: [2] })
                      .exactOptional(),
                    maxNumberOfFailedAttempts: z
                      .number()
                      .meta({ examples: [5] })
                      .exactOptional(),
                  }),
                  z.object({
                    status: z.literal('LIMIT_REACHED_ERROR').exactOptional(),
                    retryAfterMs: z
                      .number()
                      .meta({ examples: [90000] })
                      .exactOptional(),
                    currentNumberOfFailedAttempts: z
                      .number()
                      .meta({ examples: [2] })
                      .exactOptional(),
                    maxNumberOfFailedAttempts: z
                      .number()
                      .meta({ examples: [5] })
                      .exactOptional(),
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
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        userId: UserIdSchema,
        deviceName: z.string().meta({ examples: ['My Authy App'] }),
        totp: z.string().meta({ examples: ['123456'] }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema,
                    superTokensUserId: UserIdSchema,
                    externalUserId: z.string().meta({ examples: ['externalId'] }),
                    externalUserIdInfo: z
                      .string()
                      .meta({ examples: ['Info about external userId'] })
                      .exactOptional(),
                  }),
                  z.object({ status: z.literal('UNKNOWN_MAPPING_ERROR').exactOptional() }),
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
      z.object({
        userId: z.string(),
        userIdType: z.enum(['SUPERTOKENS', 'EXTERNAL', 'ANY']).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({ status: StatusOKSchema.exactOptional() }),
                  z.object({
                    status: z.literal('UNKNOWN_SUPERTOKENS_USER_ID_ERROR').exactOptional(),
                  }),
                  z.object({
                    status: z.literal('USER_ID_MAPPING_ALREADY_EXISTS_ERROR').exactOptional(),
                    doesSuperTokensUserIdExist: z.boolean().exactOptional(),
                    doesExternalUserIdExist: z.boolean().exactOptional(),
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
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        superTokensUserId: UserIdSchema,
        externalUserId: z.string().meta({ examples: ['externalId'] }),
        externalUserIdInfo: z
          .string()
          .meta({ examples: ['Info about external userId'] })
          .exactOptional(),
        force: z.boolean().exactOptional(),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  didMappingExist: z.boolean().exactOptional(),
                }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        userId: UserIdSchema,
        userIdType: z.enum(['SUPERTOKENS', 'EXTERNAL', 'ANY']).exactOptional(),
        force: z.boolean().exactOptional(),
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
                z.xor([
                  z.object({ status: StatusOKSchema.exactOptional() }),
                  z.object({ status: z.literal('UNKNOWN_MAPPING_ERROR').exactOptional() }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        userId: UserIdSchema,
        userIdType: z.enum(['SUPERTOKENS', 'EXTERNAL', 'ANY']).exactOptional(),
        externalUserIdInfo: z
          .string()
          .nullable()
          .meta({ examples: ['new external userId info'] }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    consumedDevice: z
                      .object({
                        preAuthSessionId: PreAuthSessionIdSchema,
                        failedCodeInputAttemptCount: z.number().meta({ examples: [2] }),
                        email: EmailSchema.exactOptional(),
                        phoneNumber: PhoneNumberSchema.exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    status: z
                      .enum(['INCORRECT_USER_INPUT_CODE_ERROR', 'EXPIRED_USER_INPUT_CODE_ERROR'])
                      .exactOptional(),
                    failedCodeInputAttemptCount: z
                      .number()
                      .meta({ examples: [2] })
                      .exactOptional(),
                    maximumCodeInputAttempts: z
                      .number()
                      .meta({ examples: [5] })
                      .exactOptional(),
                  }),
                  z.object({ status: z.literal('RESTART_FLOW_ERROR').exactOptional() }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
        z.object({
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    createdNewUser: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                    user: AuthRecipeUserSchema.exactOptional(),
                    recipeUserId: UserIdSchema.exactOptional(),
                    consumedDevice: z
                      .object({
                        preAuthSessionId: PreAuthSessionIdSchema,
                        failedCodeInputAttemptCount: z.number().meta({ examples: [2] }),
                        email: EmailSchema.exactOptional(),
                        phoneNumber: PhoneNumberSchema.exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.object({
                    status: z
                      .enum(['INCORRECT_USER_INPUT_CODE_ERROR', 'EXPIRED_USER_INPUT_CODE_ERROR'])
                      .exactOptional(),
                    failedCodeInputAttemptCount: z
                      .number()
                      .meta({ examples: [2] })
                      .exactOptional(),
                    maximumCodeInputAttempts: z
                      .number()
                      .meta({ examples: [5] })
                      .exactOptional(),
                  }),
                  z.object({ status: z.literal('RESTART_FLOW_ERROR').exactOptional() }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema }),
        z.object({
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    preAuthSessionId: PreAuthSessionIdSchema.exactOptional(),
                    codeId: CodeIdSchema.exactOptional(),
                    deviceId: DeviceIdSchema.exactOptional(),
                    userInputCode: UserInputCodeSchema.exactOptional(),
                    linkCode: LinkCodeSchema.exactOptional(),
                    timeCreated: TimeCreatedSchema.exactOptional(),
                    codeLifetime: CodeLifetimeSchema.exactOptional(),
                  }),
                  z.object({
                    status: z
                      .enum(['RESTART_FLOW_ERROR', 'USER_INPUT_CODE_ALREADY_USED_ERROR'])
                      .exactOptional(),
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
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.xor([
        z
          .object({ email: EmailSchema, userInputCode: UserInputCodeSchema.exactOptional() })
          .meta({ examples: [{ email: 'test@example.com' }] }),
        z.object({
          phoneNumber: PhoneNumberSchema,
          userInputCode: UserInputCodeSchema.exactOptional(),
        }),
        z.object({ deviceId: DeviceIdSchema, userInputCode: UserInputCodeSchema.exactOptional() }),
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
              schema: resolver(z.object({ status: StatusOKSchema.exactOptional() })),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({ codeId: CodeIdSchema }),
        z.object({ preAuthSessionId: PreAuthSessionIdSchema }),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  devices: z
                    .array(
                      z.object({
                        preAuthSessionId: PreAuthSessionIdSchema.exactOptional(),
                        failedCodeInputAttemptCount: z
                          .number()
                          .meta({ examples: [2] })
                          .exactOptional(),
                        email: EmailSchema.exactOptional(),
                        phoneNumber: PhoneNumberSchema.exactOptional(),
                        codes: z
                          .array(
                            z.object({
                              codeId: CodeIdSchema.exactOptional(),
                              timeCreated: TimeCreatedSchema.exactOptional(),
                              codeLifetime: CodeLifetimeSchema.exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
      z.object({
        email: z.string().exactOptional(),
        phoneNumber: PhoneNumberSchema.exactOptional(),
        deviceId: DeviceIdSchema.exactOptional(),
        preAuthSessionId: PreAuthSessionIdSchema.exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
              schema: resolver(z.object({ status: StatusOKSchema.exactOptional() })),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.xor([z.object({ email: EmailSchema }), z.object({ phoneNumber: PhoneNumberSchema })]),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    user: AuthRecipeUserSchema.exactOptional(),
                  }),
                  z.object({
                    status: z
                      .enum([
                        'UNKNOWN_USER_ID_ERROR',
                        'UNKNOWN_EMAIL_ERROR',
                        'UNKNOWN_PHONE_NUMBER_ERROR',
                      ])
                      .exactOptional(),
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
    validator(
      'query',
      z.object({
        userId: z
          .string()
          .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
          .exactOptional(),
        email: EmailSchema.exactOptional(),
        phoneNumber: PhoneNumberSchema.exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: z
                      .enum([
                        'OK',
                        'UNKNOWN_USER_ID_ERROR',
                        'EMAIL_ALREADY_EXISTS_ERROR',
                        'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
                      ])
                      .exactOptional(),
                  }),
                  z.object({
                    status: z
                      .enum([
                        'EMAIL_CHANGE_NOT_ALLOWED_ERROR',
                        'PHONE_NUMBER_CHANGE_NOT_ALLOWED_ERROR',
                      ])
                      .exactOptional(),
                    reason: z.string().exactOptional(),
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
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .looseObject({
          recipeUserId: UserIdSchema.exactOptional(),
          email: EmailSchema.nullable().exactOptional(),
          phoneNumber: PhoneNumberSchema.nullable().exactOptional(),
        })
        .refine((val) => ['userId'].every((key) => key in val)),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    user: AuthRecipeUserSchema.exactOptional(),
                    recipeUserId: UserIdSchema.exactOptional(),
                  }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({ email: EmailSchema.exactOptional(), password: PasswordSchema.exactOptional() }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    user: AuthRecipeUserSchema.exactOptional(),
                    recipeUserId: UserIdSchema.exactOptional(),
                  }),
                  z.object({ status: z.literal('EMAIL_ALREADY_EXISTS_ERROR').exactOptional() }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({ email: EmailSchema.exactOptional(), password: PasswordSchema.exactOptional() }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    user: AuthRecipeUserSchema.exactOptional(),
                  }),
                  z.object({
                    status: z
                      .enum(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_EMAIL_ERROR'])
                      .exactOptional(),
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
    validator(
      'query',
      z.object({ email: EmailSchema.exactOptional(), userId: UserIdSchema.exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: z
                      .enum(['OK', 'UNKNOWN_USER_ID_ERROR', 'EMAIL_ALREADY_EXISTS_ERROR'])
                      .exactOptional(),
                  }),
                  z.object({
                    status: z.literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR').exactOptional(),
                    reason: z.string().exactOptional(),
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
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        recipeUserId: UserIdSchema.exactOptional(),
        email: EmailSchema.exactOptional(),
        password: PasswordSchema.exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    token: TokenSchema.exactOptional(),
                  }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ userId: UserIdSchema, email: EmailSchema })),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    userId: UserIdSchema.exactOptional(),
                  }),
                  z.object({
                    status: z.literal('RESET_PASSWORD_INVALID_TOKEN_ERROR').exactOptional(),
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
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        method: z.literal('token').exactOptional(),
        token: TokenSchema.exactOptional(),
        newPassword: z
          .string()
          .meta({ examples: ['newpassword123'] })
          .exactOptional(),
      }),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  user: AuthRecipeUserSchema.exactOptional(),
                  didUserAlreadyExist: z.boolean().exactOptional(),
                }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        email: EmailSchema.exactOptional(),
        passwordHash: z
          .string()
          .meta({ examples: ['passwordHash'] })
          .exactOptional(),
        hashingAlgorithm: z.enum(['argon2', 'bcrypt', 'firebase_scrypt']).exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    userId: UserIdSchema.exactOptional(),
                    email: EmailSchema.exactOptional(),
                  }),
                  z.object({
                    status: z.literal('RESET_PASSWORD_INVALID_TOKEN_ERROR').exactOptional(),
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
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ token: TokenSchema.exactOptional() })),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    createdNewUser: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                    user: AuthRecipeUserSchema.exactOptional(),
                    recipeUserId: UserIdSchema.exactOptional(),
                  }),
                  z.object({
                    status: z.literal('EMAIL_CHANGE_NOT_ALLOWED_ERROR').exactOptional(),
                    reason: z.string().exactOptional(),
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
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        thirdPartyId: ThirdPartyIdSchema.exactOptional(),
        thirdPartyUserId: ThirdPartyUserIdSchema.exactOptional(),
        email: ThirdPartyEmailSchema.exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    user: AuthRecipeUserSchema.exactOptional(),
                  }),
                  z.object({
                    status: z
                      .enum(['UNKNOWN_USER_ID_ERROR', 'UNKNOWN_THIRD_PARTY_USER_ERROR'])
                      .exactOptional(),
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
    validator(
      'query',
      z.object({
        userId: z
          .string()
          .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
          .exactOptional(),
        thirdPartyId: ThirdPartyIdSchema.exactOptional(),
        thirdPartyUserId: ThirdPartyUserIdSchema.exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  users: z.array(AuthRecipeUserSchema).exactOptional(),
                }),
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
      z.object({ email: z.string().meta({ examples: ['john.doe@example.com'] }) }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    token: TokenSchema.exactOptional(),
                  }),
                  z.object({ status: z.literal('EMAIL_ALREADY_VERIFIED_ERROR').exactOptional() }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
              schema: resolver(z.object({ status: z.literal('OK').exactOptional() })),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    userId: UserIdSchema.exactOptional(),
                    email: EmailSchema.exactOptional(),
                  }),
                  z.object({
                    status: z.literal('EMAIL_VERIFICATION_INVALID_TOKEN_ERROR').exactOptional(),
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
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({ method: z.literal('token').exactOptional(), token: TokenSchema.exactOptional() }),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  isVerified: IsVerifiedSchema.exactOptional(),
                }),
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
      z.object({
        userId: z
          .string()
          .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['johndoe@gmail.com'] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
              schema: resolver(z.object({ status: z.literal('OK').exactOptional() })),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  metadata: UserMetadataSchema.exactOptional(),
                }),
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
      z.object({ userId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }) }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  metadata: UserMetadataSchema.exactOptional(),
                }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        userId: UserIdSchema.exactOptional(),
        metadataUpdate: UserMetadataUpdateSchema.exactOptional(),
      }),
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
              schema: resolver(z.object({ status: StatusOKSchema.exactOptional() })),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ userId: UserIdSchema.exactOptional() })),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    didUserAlreadyHaveRole: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                  }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ userId: UserIdSchema, role: RoleSchema })),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    didUserHaveRole: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                  }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ userId: UserIdSchema, role: RoleSchema })),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  roles: z.array(RoleSchema).exactOptional(),
                }),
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
      z.object({ userId: z.string().meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] }) }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    users: z.array(UserIdSchema).exactOptional(),
                  }),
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
    validator('query', z.object({ role: z.string().meta({ examples: ['admin'] }) })),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  createdNewRole: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        role: RoleSchema,
        permissions: z.array(z.string().meta({ examples: ['permission'] })).exactOptional(),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    permissions: z
                      .array(z.string().meta({ examples: ['permission'] }))
                      .exactOptional(),
                  }),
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
    validator('query', z.object({ role: z.string().meta({ examples: ['admin'] }) })),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({ status: StatusOKSchema.exactOptional() }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        role: RoleSchema,
        permissions: z.array(z.string().meta({ examples: ['permission'] })).exactOptional(),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  roles: z.array(z.string().meta({ examples: ['admin'] })).exactOptional(),
                }),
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
    validator('query', z.object({ permission: z.string().meta({ examples: ['permission'] }) })),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  didRoleExist: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ role: RoleSchema })),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  roles: z.array(z.string().meta({ examples: ['admin'] })).exactOptional(),
                }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  session: SessionSchema.exactOptional(),
                  accessToken: CookieInfoSchema.exactOptional(),
                  refreshToken: CookieInfoSchema.exactOptional(),
                  antiCsrfToken: TokenSchema.exactOptional(),
                }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        userId: UserIdSchema.exactOptional(),
        userDataInJWT: UserDataInJWTSchema.exactOptional(),
        userDataInDatabase: UserDataInDatabaseSchema.exactOptional(),
        enableAntiCsrf: EnableAntiCsrfSchema.exactOptional(),
        useDynamicSigningKey: z
          .boolean()
          .meta({
            description:
              'Decides if the token should be signed with a dynamic or static key, defaults to true',
            examples: [false],
          })
          .exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    userDataInDatabase: UserDataInDatabaseSchema.exactOptional(),
                    userDataInJWT: UserDataInJWTSchema.exactOptional(),
                    userId: UserIdSchema.exactOptional(),
                    expiry: ExpirySchema.exactOptional(),
                    timeCreated: TimeCreatedSchema.exactOptional(),
                    sessionHandle: HandleSchema.exactOptional(),
                    tenantId: TenantIdSchema.exactOptional(),
                  }),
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
    validator('query', z.object({ sessionHandle: HandleSchema.exactOptional() })),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  sessionHandlesRevoked: SessionHandlesSchema.exactOptional(),
                }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({ sessionHandles: SessionHandlesSchema.exactOptional() }),
        z.object({ userId: UserIdSchema, revokeAcrossAllTenants: z.boolean().exactOptional() }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    session: SessionSchema.exactOptional(),
                    accessToken: CookieInfoSchema.exactOptional(),
                  }),
                  UnauthorisedMessageResponseSchema,
                  z.object({
                    status: TryRefreshTokenResponseSchema.exactOptional(),
                    message: MessageSchema.exactOptional(),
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
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        accessToken: TokenSchema.exactOptional(),
        enableAntiCsrf: EnableAntiCsrfSchema.exactOptional(),
        doAntiCsrfCheck: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        checkDatabase: z
          .boolean()
          .meta({
            description:
              'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
            examples: [false],
          })
          .exactOptional(),
        antiCsrfToken: TokenSchema.exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    session: SessionSchema.exactOptional(),
                    accessToken: CookieInfoSchema.exactOptional(),
                    refreshToken: CookieInfoSchema.exactOptional(),
                    antiCsrfToken: TokenSchema.exactOptional(),
                  }),
                  z.object({
                    status: TokenTheftResponseSchema.exactOptional(),
                    session: z
                      .object({
                        handle: HandleSchema.exactOptional(),
                        userId: UserIdSchema.exactOptional(),
                      })
                      .exactOptional(),
                  }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        refreshToken: TokenSchema,
        enableAntiCsrf: EnableAntiCsrfSchema,
        antiCsrfToken: TokenSchema.exactOptional(),
        useDynamicSigningKey: z.boolean(),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  sessionHandles: SessionHandlesSchema.exactOptional(),
                }),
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
      z.object({
        userId: z
          .string()
          .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
          .exactOptional(),
        fetchAcrossAllTenants: z.enum(['true', 'false']).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    session: SessionSchema.exactOptional(),
                    accessToken: CookieInfoSchema.exactOptional(),
                  }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        accessToken: TokenSchema.exactOptional(),
        userDataInJWT: UserDataInJWTSchema.exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    userDataInDatabase: UserDataInDatabaseSchema.exactOptional(),
                  }),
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
    validator('query', z.object({ sessionHandle: HandleSchema.exactOptional() })),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
              schema: resolver(z.xor([StatusOKResponseSchema, UnauthorisedMessageResponseSchema])),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        sessionHandle: HandleSchema.exactOptional(),
        userDataInDatabase: UserDataInDatabaseSchema.exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    jwt: z
                      .string()
                      .meta({
                        examples: [
                          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
                        ],
                      })
                      .exactOptional(),
                  }),
                  z.object({ status: z.literal('UNSUPPORTED_ALGORITHM_ERROR').exactOptional() }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        payload: CreateJWTPayloadSchema.exactOptional(),
        algorithm: CreateJWTAlgorithmSchema.exactOptional(),
        jwksDomain: JwksDomainSchema.exactOptional(),
        validity: JwtValiditySchema.exactOptional(),
        useStaticSigningKey: z
          .boolean()
          .meta({
            description:
              'Decides if the token should be signed with a dynamic or static key, defaults to true',
            examples: [true],
          })
          .exactOptional(),
      }),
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
                z.object({
                  status: z.literal('OK').exactOptional(),
                  keys: z.array(JwkSchema).exactOptional(),
                }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
              schema: resolver(z.object({ keys: z.array(JwkSchema).exactOptional() })),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    userDataInJWT: UserDataInJWTSchema.exactOptional(),
                  }),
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
    validator('query', z.object({ sessionHandle: HandleSchema.exactOptional() })),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
              schema: resolver(z.xor([StatusOKResponseSchema, UnauthorisedMessageResponseSchema])),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        sessionHandle: HandleSchema.exactOptional(),
        userDataInJWT: UserDataInJWTSchema.exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: z.literal('OK').exactOptional(),
                    user: z
                      .object({
                        userId: z
                          .string()
                          .meta({ examples: ['r23r-f235th54-g3413gf-r32dr2'] })
                          .exactOptional(),
                        email: z
                          .string()
                          .meta({ examples: ['test@example.com'] })
                          .exactOptional(),
                        timeCreated: z
                          .number()
                          .meta({ examples: [391238234792] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.object({ status: z.literal('EMAIL_ALREADY_EXISTS_ERROR').exactOptional() }),
                  z.object({
                    status: z.literal('PASSWORD_WEAK_ERROR').exactOptional(),
                    message: z
                      .string()
                      .meta({ examples: ['Your password must have at least 8 characters'] })
                      .exactOptional(),
                  }),
                  z.object({ status: z.literal('INVALID_EMAIL_ERROR').exactOptional() }),
                  z.object({ status: z.literal('UNKNOWN_USER_ERROR').exactOptional() }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.xor([
        z.object({
          email: z
            .string()
            .meta({ examples: ['test@example.com'] })
            .exactOptional(),
          newPassword: z
            .string()
            .meta({ examples: ['password@123'] })
            .exactOptional(),
          newEmail: z
            .string()
            .meta({ examples: ['test2@example.com'] })
            .exactOptional(),
        }),
        z.object({
          userId: z
            .string()
            .meta({ examples: ['ue21r-fw32r3-d121-d1'] })
            .exactOptional(),
          newPassword: z
            .string()
            .meta({ examples: ['password@123'] })
            .exactOptional(),
          newEmail: z
            .string()
            .meta({ examples: ['test2@example.com'] })
            .exactOptional(),
        }),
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
                z.xor([
                  z.object({
                    status: z.literal('OK').exactOptional(),
                    user: z
                      .object({
                        userId: z
                          .string()
                          .meta({ examples: ['example-userid'] })
                          .exactOptional(),
                        email: z
                          .string()
                          .meta({ examples: ['test@example.com'] })
                          .exactOptional(),
                        timeCreated: z
                          .number()
                          .meta({ examples: [1231321231] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  z.object({ status: z.literal('EMAIL_ALREADY_EXISTS_ERROR').exactOptional() }),
                  z.object({
                    status: z.literal('PASSWORD_WEAK_ERROR').exactOptional(),
                    message: z
                      .string()
                      .meta({ examples: ['Your password must have at least 8 characters'] })
                      .exactOptional(),
                  }),
                  z.object({ status: z.literal('INVALID_EMAIL_ERROR').exactOptional() }),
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
                z.object({
                  status: z.literal('USER_LIMIT_REACHED_ERROR').exactOptional(),
                  message: z
                    .string()
                    .meta({
                      examples: [
                        'You have reached the free limit for creating users, please purchase the dashboard feature to create new users',
                      ],
                    })
                    .exactOptional(),
                }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        email: z
          .string()
          .meta({ examples: ['test@example.com'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ examples: ['password@123'] })
          .exactOptional(),
      }),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  didUserExist: z.boolean().exactOptional(),
                }),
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
      z.object({
        email: z
          .string()
          .meta({ examples: ['test@example.com'] })
          .exactOptional(),
        userId: z
          .string()
          .meta({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.object({
                  status: z.literal('OK').exactOptional(),
                  users: z
                    .array(
                      z.object({
                        email: z
                          .string()
                          .meta({ examples: ['test@example.com'] })
                          .exactOptional(),
                        userId: z
                          .string()
                          .meta({ examples: ['uf2323-f223r233-f23-f23-f2f32'] })
                          .exactOptional(),
                        timeCreated: z
                          .number()
                          .meta({ examples: [16382348324] })
                          .exactOptional(),
                        isSuspended: z
                          .boolean()
                          .meta({ examples: [false] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: z.literal('OK').exactOptional(),
                    email: z.string().exactOptional(),
                  }),
                  z.object({
                    status: z.literal('USER_SUSPENDED_ERROR').exactOptional(),
                    message: z
                      .string()
                      .meta({
                        examples: [
                          'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
                        ],
                      })
                      .exactOptional(),
                  }),
                  z.object({ status: z.literal('INVAlID_SESSION_ERROR').exactOptional() }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        sessionId: z
          .string()
          .meta({ examples: ['rf32f-f32342f-32f-323r2f3-23'] })
          .exactOptional(),
      }),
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
              schema: resolver(z.object({ status: StatusOKSchema.exactOptional() })),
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
      z.object({
        sessionId: z
          .string()
          .meta({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: z.literal('OK').exactOptional(),
                    sessionId: z
                      .string()
                      .meta({ examples: [null] })
                      .exactOptional(),
                  }),
                  z.object({
                    status: z.literal('USER_SUSPENDED_ERROR').exactOptional(),
                    message: z
                      .string()
                      .meta({
                        examples: [
                          'You have crossed the free dashboard user limit. Please purchase the dashboard feature or login with a valid user account',
                        ],
                      })
                      .exactOptional(),
                  }),
                  z.object({ status: z.literal('INVAlID_CREDENTIALS_ERROR').exactOptional() }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        email: z
          .string()
          .meta({ examples: ['test@example.com'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ examples: ['password@123'] })
          .exactOptional(),
      }),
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
                z.object({
                  sessions: z
                    .array(
                      z.object({
                        userId: UserIdSchema.exactOptional(),
                        sessionId: z
                          .string()
                          .meta({ examples: ['fni29f-f23f23-f2fq32qt-h35evf'] })
                          .exactOptional(),
                        timeCreated: z
                          .number()
                          .meta({ examples: [16382348324] })
                          .exactOptional(),
                        expiry: z
                          .number()
                          .meta({ examples: [16382348324] })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
      z.object({
        userId: z
          .string()
          .meta({ examples: ['ue1231-f32f290f2-f23r23f-323f2'] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.object({
                  versions: z.array(z.string().meta({ examples: [['2.13']] })).exactOptional(),
                }),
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
      z.object({
        websiteDomain: z
          .string()
          .meta({ examples: ['https://example.com'] })
          .exactOptional(),
        apiDomain: z
          .string()
          .meta({ examples: ['https://api.example.com'] })
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ authorization: z.string().exactOptional() })),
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
                z.xor([
                  z.object({
                    exists: z.literal(true).exactOptional(),
                    telemetryId: z
                      .string()
                      .meta({ examples: ['99c87c72-1807-22d-9b39-7a88f95re56c'] })
                      .exactOptional(),
                  }),
                  z.object({
                    exists: z
                      .boolean()
                      .meta({ examples: [[false]] })
                      .exactOptional(),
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
    validator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  count: z
                    .number()
                    .meta({ examples: [1000000] })
                    .exactOptional(),
                }),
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
      z.object({
        includeRecipeIds: z
          .string()
          .meta({ examples: ['val1,val2,val3..'] })
          .exactOptional(),
        includeAllTenants: z.stringbool().default(false).exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  count: z
                    .number()
                    .meta({ examples: [100000] })
                    .exactOptional(),
                }),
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
      z.object({
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1679875200000] }),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  users: z
                    .array(z.strictObject({ user: AuthRecipeUserSchema.exactOptional() }))
                    .exactOptional(),
                  nextPaginationToken: PaginationTokenSchema.exactOptional(),
                }),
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
      z.object({
        includeRecipeIds: z
          .string()
          .meta({ examples: ['val1,val2,val3..'] })
          .exactOptional(),
        paginationToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        timeJoinedOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        email: z
          .string()
          .meta({ examples: ['test@example.com'] })
          .exactOptional(),
        phone: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [911234567890] })
          .exactOptional(),
        recipe: z
          .string()
          .meta({ examples: ['emailpassword'] })
          .exactOptional(),
        provider: z
          .string()
          .meta({ examples: ['google'] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
              schema: resolver(z.object({ status: StatusOKSchema.exactOptional() })),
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
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        userId: UserIdSchema,
        removeAllLinkedAccounts: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  tags: z
                    .array(z.string().meta({ examples: [['email', 'phone', 'provider']] }))
                    .exactOptional(),
                }),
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
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  features: z
                    .array(z.string())
                    .meta({ examples: [['feature_1', 'feature_2']] })
                    .exactOptional(),
                  usageStats: z.object({}).exactOptional(),
                }),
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
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    licenseKey: z
                      .string()
                      .meta({ examples: ['eyJhbGciOiJIUzI1NiIsIn...'] })
                      .exactOptional(),
                  }),
                  z.object({ status: z.literal('NO_LICENSE_KEY_FOUND_ERROR').exactOptional() }),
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
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({ status: StatusOKSchema.exactOptional() }),
                  z.object({ status: z.literal('MISSING_EE_FOLDER_ERROR').exactOptional() }),
                  z.object({ status: z.literal('INVALID_LICENSE_KEY_ERROR').exactOptional() }),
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
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        licenseKey: z
          .string()
          .meta({ examples: ['eyJhbGciOiJIUzI1NiIsIn...'] })
          .exactOptional(),
      }),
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
              schema: resolver(z.object({ status: StatusOKSchema.exactOptional() })),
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
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    user: AuthRecipeUserSchema.exactOptional(),
                  }),
                  z.object({ status: z.literal('UNKNOWN_USER_ID_ERROR').exactOptional() }),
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
      z.object({
        userId: z
          .string()
          .meta({ examples: ['fa7a0841-b533-4478-9253-0fde890c576'] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  users: z.array(AuthRecipeUserSchema).exactOptional(),
                }),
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
      z.object({
        email: z
          .string()
          .meta({ examples: ['test@example.com'] })
          .exactOptional(),
        phoneNumber: z
          .string()
          .meta({ examples: ['+911234567890'] })
          .exactOptional(),
        thirdPartyId: z
          .string()
          .meta({ examples: ['google'] })
          .exactOptional(),
        thirdPartyUserId: z
          .string()
          .meta({ examples: ['1234567890'] })
          .exactOptional(),
        doUnionOfAccountInfo: z.stringbool().meta({ examples: [true] }),
      }),
    ),
    validator(
      'header',
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.object({
                  status: StatusOKSchema.exactOptional(),
                  atMinute: z
                    .number()
                    .meta({ examples: [16382348] })
                    .exactOptional(),
                  averageRequestsPerSecond: z
                    .array(z.number().meta({ examples: [10.5] }))
                    .exactOptional(),
                  peakRequestsPerSecond: z
                    .array(z.number().meta({ examples: [20] }))
                    .exactOptional(),
                }),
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
      z.object({
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
              schema: resolver(z.object({ status: StatusOKSchema, createdNew: z.boolean() })),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator('json', z.intersection(z.object({ tenantId: TenantIdSchema }), TenantInputSchema)),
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
              schema: resolver(z.object({ status: StatusOKSchema, createdNew: z.boolean() })),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator('json', z.intersection(z.object({ tenantId: TenantIdSchema }), TenantInputV2Schema)),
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
                z.xor([
                  z.intersection(
                    z.object({ status: StatusOKSchema.exactOptional() }),
                    TenantConfigSchema,
                  ),
                  z.object({ status: z.literal('TENANT_NOT_FOUND_ERROR').exactOptional() }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.intersection(
                    z.object({ status: StatusOKSchema.exactOptional() }),
                    TenantConfigV2Schema,
                  ),
                  z.object({ status: z.literal('TENANT_NOT_FOUND_ERROR').exactOptional() }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.object({
                  status: StatusOKSchema,
                  config: z.array(
                    z.object({
                      key: z
                        .string()
                        .meta({ examples: ['password_reset_token_lifetime'] })
                        .exactOptional(),
                      valueType: z
                        .enum(['string', 'number', 'boolean'])
                        .nullable()
                        .meta({ examples: ['number'] })
                        .exactOptional(),
                      value: z
                        .xor([z.string(), z.number(), z.boolean()])
                        .nullable()
                        .meta({ examples: [3600000] })
                        .exactOptional(),
                      description: z
                        .string()
                        .meta({
                          examples: [
                            'Time in milliseconds for how long a password reset token / link is valid for. [Default: 3600000 (1 hour)]',
                          ],
                        })
                        .exactOptional(),
                      isDifferentAcrossTenants: z.boolean().exactOptional(),
                      possibleValues: z.array(z.string()).nullable().exactOptional(),
                      isNullable: z
                        .boolean()
                        .meta({ examples: [false] })
                        .exactOptional(),
                      defaultValue: z
                        .xor([z.string(), z.number(), z.boolean()])
                        .nullable()
                        .meta({ examples: [3600000] })
                        .exactOptional(),
                      isPluginProperty: z
                        .boolean()
                        .meta({ examples: [false] })
                        .exactOptional(),
                      isPluginPropertyEditable: z
                        .boolean()
                        .meta({ examples: [false] })
                        .exactOptional(),
                    }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
              schema: resolver(z.object({ status: StatusOKSchema, didExist: z.boolean() })),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ tenantId: TenantIdSchema })),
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
                z.object({ status: StatusOKSchema, tenants: z.array(TenantConfigSchema) }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.object({ status: StatusOKSchema, tenants: z.array(TenantConfigV2Schema) }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({ status: StatusOKSchema, createdNew: z.boolean() }),
                  z.object({ status: z.literal('CONFIG_VALIDATION_ERROR'), reason: z.string() }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        config: ThirdPartyProviderConfigSchema,
        skipValidation: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    didConfigExist: z.boolean().exactOptional(),
                  }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ thirdPartyId: ThirdPartyIdSchema })),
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
                z.xor([
                  z.object({ status: StatusOKSchema, wasAlreadyAssociated: z.boolean() }),
                  z.object({
                    status: z.enum([
                      'UNKNOWN_USER_ID_ERROR',
                      'EMAIL_ALREADY_EXISTS_ERROR',
                      'PHONE_NUMBER_ALREADY_EXISTS_ERROR',
                      'THIRD_PARTY_USER_ALREADY_EXISTS_ERROR',
                    ]),
                  }),
                  z.object({
                    status: z.literal('ASSOCIATION_NOT_ALLOWED_ERROR').exactOptional(),
                    reason: z.string().exactOptional(),
                  }),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ recipeUserId: UserIdSchema })),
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
              schema: resolver(z.object({ status: StatusOKSchema, wasAssociated: z.boolean() })),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ recipeUserId: UserIdSchema })),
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
                z.xor([
                  z.intersection(
                    z.object({ status: StatusOKSchema.exactOptional() }),
                    OauthClientSchema,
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
    validator('query', z.object({ clientId: z.string() })),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.intersection(
                    z.object({ status: StatusOKSchema.exactOptional() }),
                    OauthClientSchema,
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.intersection(
                    z.object({ status: StatusOKSchema.exactOptional() }),
                    OauthClientSchema,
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    clients: z.array(OauthClientSchema).exactOptional(),
                    nextPaginationToken: z.string().exactOptional(),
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
      'query',
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [250] })
          .exactOptional(),
        pageToken: z
          .string()
          .meta({ examples: ['1234567890'] })
          .exactOptional(),
        clientName: z
          .string()
          .meta({ examples: ['My App'] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    didExist: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        clientId: z
          .string()
          .meta({ examples: ['stcl_c6dd9189-33b8-4ec0-8aea-a0ffdaf75fcb'] })
          .exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    client: OauthClientSchema.exactOptional(),
                    requestedScope: z.array(z.string()).exactOptional(),
                    requestedAudience: z.array(z.string()).exactOptional(),
                    requestedClaims: z
                      .object({
                        idToken: z
                          .object({
                            property1: z.string().exactOptional(),
                            property2: z.string().exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    loginHint: z.string().exactOptional(),
                    uiLocales: z.array(z.string()).exactOptional(),
                    acrValues: z.array(z.string()).exactOptional(),
                    subject: z.string().exactOptional(),
                    requestUrl: z.string().exactOptional(),
                    skip: z.boolean().exactOptional(),
                    clientId: z.string().exactOptional(),
                    redirectUri: z.string().exactOptional(),
                    forceSubjectIdentifier: z.string().exactOptional(),
                    requestedAccessTokenAudience: z.array(z.string()).exactOptional(),
                    context: z.object({}).exactOptional(),
                    sessionId: z.string().exactOptional(),
                    loginSessionId: z.string().exactOptional(),
                    loginChallenge: z.string().exactOptional(),
                    loginRequestedAt: z.string().exactOptional(),
                    consentRequestedAt: z.string().exactOptional(),
                    consentChallenge: z.string().exactOptional(),
                    consentSkip: z.boolean().exactOptional(),
                    consentRemember: z.boolean().exactOptional(),
                    consentRememberFor: z.int().exactOptional(),
                    consentError: z
                      .object({
                        name: z.string().exactOptional(),
                        description: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    consentErrorDebug: z.string().exactOptional(),
                    consentErrorDescription: z.string().exactOptional(),
                    consentErrorHint: z.string().exactOptional(),
                    consentErrorCode: z.string().exactOptional(),
                    consentStatusCode: z.int().exactOptional(),
                    sessionIdToken: z
                      .object({
                        property1: z.string().exactOptional(),
                        property2: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    sessionAccessToken: z
                      .object({
                        property1: z.string().exactOptional(),
                        property2: z.string().exactOptional(),
                      })
                      .exactOptional(),
                    sessionToken: z
                      .object({
                        property1: z.string().exactOptional(),
                        property2: z.string().exactOptional(),
                      })
                      .exactOptional(),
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
      'query',
      z.object({ consentChallenge: z.string().meta({ examples: ['1234567890'] }) }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    redirectTo: z
                      .string()
                      .meta({ examples: ['{apiDomain}/oauth/consent?...'] })
                      .exactOptional(),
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
      'query',
      z.object({ consentChallenge: z.string().meta({ examples: ['1234567890'] }) }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        context: z.object({}).exactOptional(),
        grantAccessTokenAudience: z.array(z.string()).exactOptional(),
        grantScope: z.array(z.string()).exactOptional(),
        handledAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2019-08-24T14:15:22Z'] })
          .exactOptional(),
        remember: z.boolean().exactOptional(),
        rememberFor: z.int().exactOptional(),
        session: z
          .object({ accessToken: z.any().exactOptional(), idToken: z.any().exactOptional() })
          .exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    redirectTo: z
                      .string()
                      .meta({ examples: ['{apiDomain}/oauth/consent?...'] })
                      .exactOptional(),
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
      'query',
      z.object({ consentChallenge: z.string().meta({ examples: ['1234567890'] }) }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        error: z.string().exactOptional(),
        errorDebug: z.string().exactOptional(),
        errorDescription: z.string().exactOptional(),
        errorHint: z.string().exactOptional(),
        statusCode: z
          .int()
          .meta({ examples: [400] })
          .exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    challenge: z.string().exactOptional(),
                    client: OauthClientSchema.exactOptional(),
                    oidcContext: z
                      .object({
                        acrValues: z.array(z.string()).exactOptional(),
                        display: z.string().exactOptional(),
                        idTokenHintClaims: z.object({}).exactOptional(),
                        loginHint: z.string().exactOptional(),
                        uiLocales: z.array(z.string()).exactOptional(),
                        requestUrl: z.string().exactOptional(),
                        requestedAccessTokenAudience: z.array(z.string()).exactOptional(),
                        requestedScope: z.array(z.string()).exactOptional(),
                        sessionId: z.string().exactOptional(),
                        skip: z.boolean().exactOptional(),
                        subject: z.string().exactOptional(),
                      })
                      .exactOptional(),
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
    validator('query', z.object({ loginChallenge: z.string().meta({ examples: ['1234567890'] }) })),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    redirectTo: z
                      .string()
                      .meta({ examples: ['{apiDomain}/oauth/login?...'] })
                      .exactOptional(),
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
    validator('query', z.object({ loginChallenge: z.string().meta({ examples: ['1234567890'] }) })),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        acr: z.string().exactOptional(),
        amr: z.array(z.string()).exactOptional(),
        context: z.string().nullable().exactOptional(),
        extendSessionLifespan: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        forceSubjectIdentifier: z.string().exactOptional(),
        identityProviderSessionId: z.string().exactOptional(),
        remember: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        rememberFor: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        subject: z.string(),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    redirectTo: z
                      .string()
                      .meta({ examples: ['{apiDomain}/oauth/login?...'] })
                      .exactOptional(),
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
    validator('query', z.object({ loginChallenge: z.string().meta({ examples: ['1234567890'] }) })),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        error: z.string().exactOptional(),
        errorDebug: z.string().exactOptional(),
        errorDescription: z.string().exactOptional(),
        errorHint: z.string().exactOptional(),
        statusCode: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    redirectTo: z
                      .string()
                      .meta({ examples: ['{apiDomain}/oauth/logout?...'] })
                      .exactOptional(),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ challenge: z.string().exactOptional() })),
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
                z.xor([z.object({ status: StatusOKSchema.exactOptional() }), OauthErrorSchema]),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ challenge: z.string().exactOptional() })),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    didExist: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ sessionHandle: z.string().exactOptional() })),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    didExist: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ token: z.string().exactOptional() })),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    didExist: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        client_id: z
          .string()
          .meta({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] })
          .exactOptional(),
      }),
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
                z.xor([
                  z.intersection(
                    z.object({ status: StatusOKSchema.exactOptional() }),
                    OauthClientSchema,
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema,
                    access_token: z
                      .string()
                      .meta({
                        examples: [
                          'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzcsImV4cCI6MTc0MDM4OTUzOCwiY2xpZW50X2lkIjoic3RjbF82NWUwODc1Mi0yYzU5LTQ5NjQtOTM0Yy02OTIwZDJmMDZlNjIiLCJpc3MiOiJodHRwOi8vbG9jYWxob3N0OjMwMDEvYXV0aCIsImp0aSI6Ijc1NTc2MmFmLTUwYTUtNDc1ZS04YWRkLTg3MDA1ZmU3YWJlNiIsIm5iZiI6MTc0MDM4NTkzNywic2NwIjpbIm9wZW5pZCIsIm9mZmxpbmVfYWNjZXNzIl0sInN1YiI6InNvbWV1c2VyaWQiLCJzdHQiOjEsImdpZCI6ImRjOGQ0OGUzLTcwOTgtNDhhNi1hYjU0LTgxMWMyODQ4N2I4MiIsInRJZCI6InB1YmxpYyIsInJzdWIiOiJzb21ldXNlcmlkIiwic2Vzc2lvbkhhbmRsZSI6InNlc3Npb24taGFuZGxlIn0.DgVgtD2gXgzHrDsC2lIUBa-wsYm8KO4Pg8L1Ov3aSBVgjwtjiCO40ldjBZ9qKdQBq5Qqk0ElAZNj6Bzc40ESfQumLH3_N2XtOj568s71JPuEOIg5hs9XAdK4vYfXMhVQRWn9iPUKHKrpRVf73IIH0mpkN8i6_MhcDoMMOuG5XPlXajG9VOyoY_5saHA61-uTafZLdAgKqnmYGvS8KmNEcEbBWLGwFB4QQKiDAUvatIi5n3juFBUxyt9t6DrqT1D04shesRppa0XhCZbCFBv1dixSrprdtqKhlPOrMgvOGNZ3cBLbYBOG9zoJRD5YlVMGw-j_pE7IbvpDWKL7tTJS1Q',
                        ],
                      }),
                    expires_in: z
                      .int()
                      .meta({ examples: [3599] })
                      .exactOptional(),
                    id_token: z
                      .string()
                      .meta({
                        examples: [
                          'eyJraWQiOiJzLTBjZmVmMDdkLWQ2NDktNGIwOC04MTVjLWJkYjZlYTczNWQyZCIsInR5cCI6IkpXVCIsImFsZyI6IlJTMjU2In0.eyJpYXQiOjE3NDAzODU5MzgsImV4cCI6MTc0MDM4OTUzOCwiYXRfaGFzaCI6IkNxOGNCSk01Nm5FcG9aaWREcnZvLVEiLCJhdWQiOiJzdGNsXzY1ZTA4NzUyLTJjNTktNDk2NC05MzRjLTY5MjBkMmYwNmU2MiIsImF1dGhfdGltZSI6MTc0MDM4NTkzNywiaXNzIjoiaHR0cDovL2xvY2FsaG9zdDozMDAxL2F1dGgiLCJqdGkiOiIxZDA5OGUxZi04ZGIxLTQyNzUtYmMzYS0zYTA4NjdjOWE2NTAiLCJyYXQiOjE3NDAzODU3MzEsInNpZCI6InNlc3Npb24taGFuZGxlIiwic3ViIjoic29tZXVzZXJpZCIsInN0dCI6MiwiZ2lkIjoiYzk1OTVjYjItMWFjOS00MDI0LWFjNjMtNDJlZDEyODliY2RmIn0.PGsemf1qpLF-cE_616NHvKsRmanFiyba0yqF2j5fy87AWD5McI405A4eqi-wAlKsDxC-MPpuW8bx-08YUhs3x6ku4aFaDyA-M-Xhc65fJJ4SCPVaUL7qlUwl7wJwNs2rMRW3Ayyj4MDSlW5uqm39_K_bBqod2Qj1yqck-N0g78qh86uEcyX6Al3d5KSln1B21nwDsEgegk3xzE8lFMCQUTpZEYb5-1v2D0Bu_PblBfOCjA6mBtT1IIQkmSE27FvkTUS1H50EUyhFP4JH30kP3bUnQ9pOqGMTe405N2ruKtPyWsXHLPlQ4hcJCLO5GT5ZgtUjfz6Y3mCM9l69uDYDHg',
                        ],
                      })
                      .exactOptional(),
                    refresh_token: z
                      .string()
                      .meta({
                        examples: [
                          'st_rt_d7LI9mGYHF2TAaVEFJi7fqOWo8ZQ8zEGpuxhHQs0R18.UZ0nbTuuYuDD8G54PCD8AKHdsh9cezu8BTxVlTy7pYw',
                        ],
                      })
                      .exactOptional(),
                    scope: z
                      .string()
                      .meta({ examples: ['openid offline_access'] })
                      .exactOptional(),
                    token_type: z
                      .string()
                      .meta({ examples: ['bearer'] })
                      .exactOptional(),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        iss: z
          .string()
          .meta({ examples: ['https://api.auth.com'] })
          .exactOptional(),
        inputBody: z
          .object({})
          .meta({ examples: [{}] })
          .exactOptional(),
        useStaticSigningKey: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        authorizationHeader: z
          .string()
          .meta({ examples: ['Bearer 1234567890'] })
          .exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    redirectTo: z
                      .string()
                      .meta({ examples: ['{apiDomain}/oauth/logout?...'] })
                      .exactOptional(),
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
      'query',
      z.object({
        clientId: z
          .string()
          .meta({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] })
          .exactOptional(),
        idTokenHint: z.string().exactOptional(),
        postLogoutRedirectUri: z.string().exactOptional(),
        state: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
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
                z.xor([
                  z.object({
                    status: StatusOKSchema.exactOptional(),
                    active: z.boolean().exactOptional(),
                    iat: z
                      .int()
                      .meta({ examples: [1740992368] })
                      .exactOptional(),
                    exp: z
                      .int()
                      .meta({ examples: [1740995969] })
                      .exactOptional(),
                    client_id: z
                      .string()
                      .meta({ examples: ['stcl_fed7cff0-cc6e-406e-b7a6-766148675a4a'] })
                      .exactOptional(),
                    iss: z
                      .string()
                      .meta({ examples: ['http://localhost:3001/auth'] })
                      .exactOptional(),
                    jti: z
                      .string()
                      .meta({ examples: ['1c229efe-c55b-44c1-98cf-9fa3a366502e'] })
                      .exactOptional(),
                    nbf: z
                      .int()
                      .meta({ examples: [1740992368] })
                      .exactOptional(),
                    scp: z
                      .array(z.string())
                      .meta({ examples: [['openid', 'offline_access']] })
                      .exactOptional(),
                    sub: z
                      .string()
                      .meta({ examples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'] })
                      .exactOptional(),
                    stt: z
                      .int()
                      .meta({ examples: [1] })
                      .exactOptional(),
                    sessionHandle: z
                      .string()
                      .meta({ examples: ['87bcc2d8-f159-4e10-a097-0898179a2d7d'] })
                      .exactOptional(),
                    rsub: z
                      .string()
                      .meta({ examples: ['137d053d-0d69-4dea-8a19-06ddbdfa4f96'] })
                      .exactOptional(),
                    tId: z
                      .string()
                      .meta({ examples: ['public'] })
                      .exactOptional(),
                    gid: z
                      .string()
                      .meta({ examples: ['575b7130-d982-4945-be49-3ecde2a49eaa'] })
                      .exactOptional(),
                    token_type: z
                      .string()
                      .meta({ examples: ['Bearer'] })
                      .exactOptional(),
                    token_use: z
                      .string()
                      .meta({ examples: ['access_token'] })
                      .exactOptional(),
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
      z.object({
        rid: z.string().exactOptional(),
        authorization: z.string().exactOptional(),
        'cdi-version': z.string().exactOptional(),
      }),
    ),
    validator('json', z.object({ token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
