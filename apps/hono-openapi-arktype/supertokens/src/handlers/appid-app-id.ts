import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type(
                  type(
                    type({ 'status?': StatusOKSchema, 'wasAlreadyAPrimaryUser?': 'boolean' }),
                  ).or(
                    type({
                      'status?':
                        "'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
                      'primaryUserId?': 'string',
                      'description?': 'string',
                    }),
                  ),
                ).or(
                  type({
                    'status?': "'RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'",
                    'primaryUserId?': 'string',
                    'description?': 'string',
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
    validator('query', type({ recipeUserId: 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(
                  type(
                    type(
                      type({ 'status?': StatusOKSchema, 'accountsAlreadyLinked?': 'boolean' }),
                    ).or(
                      type({
                        'status?':
                          "'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
                        'primaryUserId?': 'string',
                        'description?': 'string',
                      }),
                    ),
                  ).or(
                    type({
                      'status?':
                        "'RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
                      'primaryUserId?': 'string',
                      'description?': 'string',
                    }),
                  ),
                ).or(type({ 'status?': "'INPUT_USER_IS_NOT_A_PRIMARY_USER'" })),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('query', type({ primaryUserId: 'string', recipeUserId: 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(
                  type(
                    type({
                      'status?': StatusOKSchema,
                      'wasAlreadyAPrimaryUser?': 'boolean',
                      'user?': AuthRecipeUserSchema,
                    }),
                  ).or(
                    type({
                      'status?':
                        "'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
                      'primaryUserId?': 'string',
                      'description?': 'string',
                    }),
                  ),
                ).or(
                  type({
                    'status?': "'RECIPE_USER_ID_ALREADY_LINKED_WITH_PRIMARY_USER_ID_ERROR'",
                    'primaryUserId?': 'string',
                    'description?': 'string',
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ recipeUserId: 'string' })),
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
                type(
                  type(
                    type(
                      type({
                        'status?': StatusOKSchema,
                        'accountsAlreadyLinked?': 'boolean',
                        'user?': AuthRecipeUserSchema,
                      }),
                    ).or(
                      type({
                        'status?':
                          "'ACCOUNT_INFO_ALREADY_ASSOCIATED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
                        'primaryUserId?': 'string',
                        'description?': 'string',
                      }),
                    ),
                  ).or(
                    type({
                      'status?':
                        "'RECIPE_USER_ID_ALREADY_LINKED_WITH_ANOTHER_PRIMARY_USER_ID_ERROR'",
                      'primaryUserId?': 'string',
                      'user?': AuthRecipeUserSchema,
                      'description?': 'string',
                    }),
                  ),
                ).or(type({ 'status?': "'INPUT_USER_IS_NOT_A_PRIMARY_USER'" })),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ primaryUserId: 'string', recipeUserId: 'string' })),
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
                type({
                  'status?': StatusOKSchema,
                  'wasRecipeUserDeleted?': 'boolean',
                  'wasLinked?': 'boolean',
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ recipeUserId: 'string' })),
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
                type(
                  type(type({ 'status?': StatusOKSchema })).or(
                    type({ 'status?': "'UNKNOWN_DEVICE_ERROR'" }),
                  ),
                ).or(type({ 'status?': "'DEVICE_ALREADY_EXISTS_ERROR'" })),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({ userId: UserIdSchema, existingDeviceName: 'string', newDeviceName: 'string' }),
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
                type(
                  type({ 'status?': StatusOKSchema, 'secret?': 'string', 'deviceName?': 'string' }),
                ).or(type({ 'status?': "'DEVICE_ALREADY_EXISTS_ERROR'" })),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({ userId: UserIdSchema, 'deviceName?': 'string', skew: 'number', period: 'number' }),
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
                type({
                  status: StatusOKSchema,
                  'devices?': type(
                    type({
                      'name?': 'string',
                      'period?': 'number',
                      'skew?': 'number',
                      'verified?': 'boolean',
                    }),
                  ).array(),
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
    validator('query', type({ userId: 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
              schema: resolver(type({ 'status?': StatusOKSchema, 'didDeviceExist?': 'boolean' })),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ userId: UserIdSchema, deviceName: 'string' })),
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
                type(
                  type(
                    type(type({ 'status?': StatusOKSchema })).or(
                      type({
                        'status?': "'INVALID_TOTP_ERROR'",
                        'currentNumberOfFailedAttempts?': 'number',
                        'maxNumberOfFailedAttempts?': 'number',
                      }),
                    ),
                  ).or(type({ 'status?': "'UNKNOWN_USER_ID_ERROR'" })),
                ).or(
                  type({
                    'status?': "'LIMIT_REACHED_ERROR'",
                    'retryAfterMs?': 'number',
                    'currentNumberOfFailedAttempts?': 'number',
                    'maxNumberOfFailedAttempts?': 'number',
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({ userId: UserIdSchema, totp: 'string', allowUnverifiedDevices: 'boolean' }),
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
                type(
                  type(
                    type(type({ 'status?': StatusOKSchema, 'wasAlreadyVerified?': 'boolean' })).or(
                      type({ 'status?': "'UNKNOWN_DEVICE_ERROR'" }),
                    ),
                  ).or(
                    type({
                      'status?': "'INVALID_TOTP_ERROR'",
                      'currentNumberOfFailedAttempts?': 'number',
                      'maxNumberOfFailedAttempts?': 'number',
                    }),
                  ),
                ).or(
                  type({
                    'status?': "'LIMIT_REACHED_ERROR'",
                    'retryAfterMs?': 'number',
                    'currentNumberOfFailedAttempts?': 'number',
                    'maxNumberOfFailedAttempts?': 'number',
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ userId: UserIdSchema, deviceName: 'string', totp: 'string' })),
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
                type(
                  type({
                    status: StatusOKSchema,
                    superTokensUserId: UserIdSchema,
                    externalUserId: 'string',
                    'externalUserIdInfo?': 'string',
                  }),
                ).or(type({ 'status?': "'UNKNOWN_MAPPING_ERROR'" })),
              ),
            },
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
      type({ userId: 'string', 'userIdType?': "'SUPERTOKENS' | 'EXTERNAL' | 'ANY'" }),
    ),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(
                  type(type({ 'status?': StatusOKSchema })).or(
                    type({ 'status?': "'UNKNOWN_SUPERTOKENS_USER_ID_ERROR'" }),
                  ),
                ).or(
                  type({
                    'status?': "'USER_ID_MAPPING_ALREADY_EXISTS_ERROR'",
                    'doesSuperTokensUserIdExist?': 'boolean',
                    'doesExternalUserIdExist?': 'boolean',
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({
        superTokensUserId: UserIdSchema,
        externalUserId: 'string',
        'externalUserIdInfo?': 'string',
        'force?': 'boolean',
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
              schema: resolver(type({ 'status?': StatusOKSchema, 'didMappingExist?': 'boolean' })),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({
        userId: UserIdSchema,
        'userIdType?': "'SUPERTOKENS' | 'EXTERNAL' | 'ANY'",
        'force?': 'boolean',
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
                type(type({ 'status?': StatusOKSchema })).or(
                  type({ 'status?': "'UNKNOWN_MAPPING_ERROR'" }),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({
        userId: UserIdSchema,
        'userIdType?': "'SUPERTOKENS' | 'EXTERNAL' | 'ANY'",
        externalUserIdInfo: 'string | null',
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
                type(
                  type(
                    type({
                      'status?': StatusOKSchema,
                      'consumedDevice?': type({
                        preAuthSessionId: PreAuthSessionIdSchema,
                        failedCodeInputAttemptCount: 'number',
                        'email?': EmailSchema,
                        'phoneNumber?': PhoneNumberSchema,
                      }),
                    }),
                  ).or(
                    type({
                      'status?':
                        "'INCORRECT_USER_INPUT_CODE_ERROR' | 'EXPIRED_USER_INPUT_CODE_ERROR'",
                      'failedCodeInputAttemptCount?': 'number',
                      'maximumCodeInputAttempts?': 'number',
                    }),
                  ),
                ).or(type({ 'status?': "'RESTART_FLOW_ERROR'" })),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type(type({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema })).or(
        type({
          preAuthSessionId: PreAuthSessionIdSchema,
          deviceId: DeviceIdSchema,
          userInputCode: UserInputCodeSchema,
        }),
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
                type(
                  type(
                    type({
                      'status?': StatusOKSchema,
                      'createdNewUser?': 'boolean',
                      'user?': AuthRecipeUserSchema,
                      'recipeUserId?': UserIdSchema,
                      'consumedDevice?': type({
                        preAuthSessionId: PreAuthSessionIdSchema,
                        failedCodeInputAttemptCount: 'number',
                        'email?': EmailSchema,
                        'phoneNumber?': PhoneNumberSchema,
                      }),
                    }),
                  ).or(
                    type({
                      'status?':
                        "'INCORRECT_USER_INPUT_CODE_ERROR' | 'EXPIRED_USER_INPUT_CODE_ERROR'",
                      'failedCodeInputAttemptCount?': 'number',
                      'maximumCodeInputAttempts?': 'number',
                    }),
                  ),
                ).or(type({ 'status?': "'RESTART_FLOW_ERROR'" })),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type(type({ preAuthSessionId: PreAuthSessionIdSchema, linkCode: LinkCodeSchema })).or(
        type({
          preAuthSessionId: PreAuthSessionIdSchema,
          deviceId: DeviceIdSchema,
          userInputCode: UserInputCodeSchema,
        }),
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
                type(
                  type({
                    'status?': StatusOKSchema,
                    'preAuthSessionId?': PreAuthSessionIdSchema,
                    'codeId?': CodeIdSchema,
                    'deviceId?': DeviceIdSchema,
                    'userInputCode?': UserInputCodeSchema,
                    'linkCode?': LinkCodeSchema,
                    'timeCreated?': TimeCreatedSchema,
                    'codeLifetime?': CodeLifetimeSchema,
                  }),
                ).or(
                  type({
                    'status?': "'RESTART_FLOW_ERROR' | 'USER_INPUT_CODE_ALREADY_USED_ERROR'",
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type(
        type(type({ email: EmailSchema, 'userInputCode?': UserInputCodeSchema })).or(
          type({ phoneNumber: PhoneNumberSchema, 'userInputCode?': UserInputCodeSchema }),
        ),
      ).or(type({ deviceId: DeviceIdSchema, 'userInputCode?': UserInputCodeSchema })),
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
            'application/json': { schema: resolver(type({ 'status?': StatusOKSchema })) },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type(type({ codeId: CodeIdSchema })).or(type({ preAuthSessionId: PreAuthSessionIdSchema })),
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
                type({
                  'status?': StatusOKSchema,
                  'devices?': type(
                    type({
                      'preAuthSessionId?': PreAuthSessionIdSchema,
                      'failedCodeInputAttemptCount?': 'number',
                      'email?': EmailSchema,
                      'phoneNumber?': PhoneNumberSchema,
                      'codes?': type(
                        type({
                          'codeId?': CodeIdSchema,
                          'timeCreated?': TimeCreatedSchema,
                          'codeLifetime?': CodeLifetimeSchema,
                        }),
                      ).array(),
                    }),
                  ).array(),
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
      type({
        'email?': 'string',
        'phoneNumber?': PhoneNumberSchema,
        'deviceId?': DeviceIdSchema,
        'preAuthSessionId?': PreAuthSessionIdSchema,
      }),
    ),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
            'application/json': { schema: resolver(type({ 'status?': StatusOKSchema })) },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type(type({ email: EmailSchema })).or(type({ phoneNumber: PhoneNumberSchema })),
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
                type(type({ 'status?': StatusOKSchema, 'user?': AuthRecipeUserSchema })).or(
                  type({
                    'status?':
                      "'UNKNOWN_USER_ID_ERROR' | 'UNKNOWN_EMAIL_ERROR' | 'UNKNOWN_PHONE_NUMBER_ERROR'",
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
      type({ 'userId?': 'string', 'email?': EmailSchema, 'phoneNumber?': PhoneNumberSchema }),
    ),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(
                  type({
                    'status?':
                      "'OK' | 'UNKNOWN_USER_ID_ERROR' | 'EMAIL_ALREADY_EXISTS_ERROR' | 'PHONE_NUMBER_ALREADY_EXISTS_ERROR'",
                  }),
                ).or(
                  type({
                    'status?':
                      "'EMAIL_CHANGE_NOT_ALLOWED_ERROR' | 'PHONE_NUMBER_CHANGE_NOT_ALLOWED_ERROR'",
                    'reason?': 'string',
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({
        'recipeUserId?': UserIdSchema,
        'email?': type(EmailSchema).or('null'),
        'phoneNumber?': type(PhoneNumberSchema).or('null'),
        userId: 'unknown',
      }),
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
                type(
                  type({
                    'status?': StatusOKSchema,
                    'user?': AuthRecipeUserSchema,
                    'recipeUserId?': UserIdSchema,
                  }),
                ).or(WrongCredentialsResponseSchema),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ 'email?': EmailSchema, 'password?': PasswordSchema })),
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
                type(
                  type({
                    'status?': StatusOKSchema,
                    'user?': AuthRecipeUserSchema,
                    'recipeUserId?': UserIdSchema,
                  }),
                ).or(type({ 'status?': "'EMAIL_ALREADY_EXISTS_ERROR'" })),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ 'email?': EmailSchema, 'password?': PasswordSchema })),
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
                type(type({ 'status?': StatusOKSchema, 'user?': AuthRecipeUserSchema })).or(
                  type({ 'status?': "'UNKNOWN_USER_ID_ERROR' | 'UNKNOWN_EMAIL_ERROR'" }),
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
    validator('query', type({ 'email?': EmailSchema, 'userId?': UserIdSchema })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(
                  type({
                    'status?': "'OK' | 'UNKNOWN_USER_ID_ERROR' | 'EMAIL_ALREADY_EXISTS_ERROR'",
                  }),
                ).or(type({ 'status?': "'EMAIL_CHANGE_NOT_ALLOWED_ERROR'", 'reason?': 'string' })),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({ 'recipeUserId?': UserIdSchema, 'email?': EmailSchema, 'password?': PasswordSchema }),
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
                type(type({ 'status?': StatusOKSchema, 'token?': TokenSchema })).or(
                  UnknownUserIdResponseSchema,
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ userId: UserIdSchema, email: EmailSchema })),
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
                type(type({ 'status?': StatusOKSchema, 'userId?': UserIdSchema })).or(
                  type({ 'status?': "'RESET_PASSWORD_INVALID_TOKEN_ERROR'" }),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({ 'method?': "'token'", 'token?': TokenSchema, 'newPassword?': 'string' }),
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
                type({
                  'status?': StatusOKSchema,
                  'user?': AuthRecipeUserSchema,
                  'didUserAlreadyExist?': 'boolean',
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({
        'email?': EmailSchema,
        'passwordHash?': 'string',
        'hashingAlgorithm?': "'argon2' | 'bcrypt' | 'firebase_scrypt'",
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
                type(
                  type({
                    'status?': StatusOKSchema,
                    'userId?': UserIdSchema,
                    'email?': EmailSchema,
                  }),
                ).or(type({ 'status?': "'RESET_PASSWORD_INVALID_TOKEN_ERROR'" })),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ 'token?': TokenSchema })),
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
                type(
                  type({
                    'status?': StatusOKSchema,
                    'createdNewUser?': 'boolean',
                    'user?': AuthRecipeUserSchema,
                    'recipeUserId?': UserIdSchema,
                  }),
                ).or(type({ 'status?': "'EMAIL_CHANGE_NOT_ALLOWED_ERROR'", 'reason?': 'string' })),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({
        'thirdPartyId?': ThirdPartyIdSchema,
        'thirdPartyUserId?': ThirdPartyUserIdSchema,
        'email?': ThirdPartyEmailSchema,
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
                type(type({ 'status?': StatusOKSchema, 'user?': AuthRecipeUserSchema })).or(
                  type({ 'status?': "'UNKNOWN_USER_ID_ERROR' | 'UNKNOWN_THIRD_PARTY_USER_ERROR'" }),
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
      type({
        'userId?': 'string',
        'thirdPartyId?': ThirdPartyIdSchema,
        'thirdPartyUserId?': ThirdPartyUserIdSchema,
      }),
    ),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type({ 'status?': StatusOKSchema, 'users?': type(AuthRecipeUserSchema).array() }),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
    }),
    validator('query', type({ email: 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(type({ 'status?': StatusOKSchema, 'token?': TokenSchema })).or(
                  type({ 'status?': "'EMAIL_ALREADY_VERIFIED_ERROR'" }),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
          content: { 'application/json': { schema: resolver(type({ 'status?': "'OK'" })) } },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(
                  type({
                    'status?': StatusOKSchema,
                    'userId?': UserIdSchema,
                    'email?': EmailSchema,
                  }),
                ).or(type({ 'status?': "'EMAIL_VERIFICATION_INVALID_TOKEN_ERROR'" })),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ 'method?': "'token'", 'token?': TokenSchema })),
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
                type({ 'status?': StatusOKSchema, 'isVerified?': IsVerifiedSchema }),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('query', type({ 'userId?': 'string', 'email?': 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
          content: { 'application/json': { schema: resolver(type({ 'status?': "'OK'" })) } },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type({ 'status?': StatusOKSchema, 'metadata?': UserMetadataSchema }),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('query', type({ userId: 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type({ 'status?': StatusOKSchema, 'metadata?': UserMetadataSchema }),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({ 'userId?': UserIdSchema, 'metadataUpdate?': UserMetadataUpdateSchema }),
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
            'application/json': { schema: resolver(type({ 'status?': StatusOKSchema })) },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ 'userId?': UserIdSchema })),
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
                type(type({ 'status?': StatusOKSchema, 'didUserAlreadyHaveRole?': 'boolean' })).or(
                  UnknownRoleResponseSchema,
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ userId: UserIdSchema, role: RoleSchema })),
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
                type(type({ 'status?': StatusOKSchema, 'didUserHaveRole?': 'boolean' })).or(
                  UnknownRoleResponseSchema,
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ userId: UserIdSchema, role: RoleSchema })),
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
                type({ 'status?': StatusOKSchema, 'roles?': type(RoleSchema).array() }),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('query', type({ userId: 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(type({ 'status?': StatusOKSchema, 'users?': type(UserIdSchema).array() })).or(
                  UnknownRoleResponseSchema,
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
    validator('query', type({ role: 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
              schema: resolver(type({ 'status?': StatusOKSchema, 'createdNewRole?': 'boolean' })),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ role: RoleSchema, 'permissions?': 'string[]' })),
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
                type(type({ 'status?': StatusOKSchema, 'permissions?': 'string[]' })).or(
                  UnknownRoleResponseSchema,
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
    validator('query', type({ role: 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(type({ 'status?': StatusOKSchema })).or(UnknownRoleResponseSchema),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ role: RoleSchema, 'permissions?': 'string[]' })),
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
              schema: resolver(type({ 'status?': StatusOKSchema, 'roles?': 'string[]' })),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('query', type({ permission: 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
              schema: resolver(type({ 'status?': StatusOKSchema, 'didRoleExist?': 'boolean' })),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ role: RoleSchema })),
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
              schema: resolver(type({ 'status?': StatusOKSchema, 'roles?': 'string[]' })),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type({
                  'status?': StatusOKSchema,
                  'session?': SessionSchema,
                  'accessToken?': CookieInfoSchema,
                  'refreshToken?': CookieInfoSchema,
                  'antiCsrfToken?': TokenSchema,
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({
        'userId?': UserIdSchema,
        'userDataInJWT?': UserDataInJWTSchema,
        'userDataInDatabase?': UserDataInDatabaseSchema,
        'enableAntiCsrf?': EnableAntiCsrfSchema,
        'useDynamicSigningKey?': type('boolean').describe(
          'Decides if the token should be signed with a dynamic or static key, defaults to true',
        ),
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
                type(
                  type({
                    'status?': StatusOKSchema,
                    'userDataInDatabase?': UserDataInDatabaseSchema,
                    'userDataInJWT?': UserDataInJWTSchema,
                    'userId?': UserIdSchema,
                    'expiry?': ExpirySchema,
                    'timeCreated?': TimeCreatedSchema,
                    'sessionHandle?': HandleSchema,
                    'tenantId?': TenantIdSchema,
                  }),
                ).or(UnauthorisedMessageResponseSchema),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('query', type({ 'sessionHandle?': HandleSchema })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type({ 'status?': StatusOKSchema, 'sessionHandlesRevoked?': SessionHandlesSchema }),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type(type({ 'sessionHandles?': SessionHandlesSchema })).or(
        type({ userId: UserIdSchema, 'revokeAcrossAllTenants?': 'boolean' }),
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
                type(
                  type(
                    type({
                      'status?': StatusOKSchema,
                      'session?': SessionSchema,
                      'accessToken?': CookieInfoSchema,
                    }),
                  ).or(UnauthorisedMessageResponseSchema),
                ).or(type({ 'status?': TryRefreshTokenResponseSchema, 'message?': MessageSchema })),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({
        'accessToken?': TokenSchema,
        'enableAntiCsrf?': EnableAntiCsrfSchema,
        'doAntiCsrfCheck?': 'boolean',
        'checkDatabase?': type('boolean').describe(
          'Decides if we always check if the session exists in the DB or just do token validation, defaults to false.',
        ),
        'antiCsrfToken?': TokenSchema,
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
                type(
                  type(
                    type({
                      'status?': StatusOKSchema,
                      'session?': SessionSchema,
                      'accessToken?': CookieInfoSchema,
                      'refreshToken?': CookieInfoSchema,
                      'antiCsrfToken?': TokenSchema,
                    }),
                  ).or(
                    type({
                      'status?': TokenTheftResponseSchema,
                      'session?': type({ 'handle?': HandleSchema, 'userId?': UserIdSchema }),
                    }),
                  ),
                ).or(UnauthorisedMessageResponseSchema),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({
        refreshToken: TokenSchema,
        enableAntiCsrf: EnableAntiCsrfSchema,
        'antiCsrfToken?': TokenSchema,
        useDynamicSigningKey: 'boolean',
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
                type({ 'status?': StatusOKSchema, 'sessionHandles?': SessionHandlesSchema }),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('query', type({ 'userId?': 'string', 'fetchAcrossAllTenants?': "'true' | 'false'" })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(
                  type({
                    'status?': StatusOKSchema,
                    'session?': SessionSchema,
                    'accessToken?': CookieInfoSchema,
                  }),
                ).or(UnauthorisedMessageResponseSchema),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ 'accessToken?': TokenSchema, 'userDataInJWT?': UserDataInJWTSchema })),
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
                type(
                  type({
                    'status?': StatusOKSchema,
                    'userDataInDatabase?': UserDataInDatabaseSchema,
                  }),
                ).or(UnauthorisedMessageResponseSchema),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('query', type({ 'sessionHandle?': HandleSchema })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
              schema: resolver(type(StatusOKResponseSchema).or(UnauthorisedMessageResponseSchema)),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({ 'sessionHandle?': HandleSchema, 'userDataInDatabase?': UserDataInDatabaseSchema }),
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
                type(type({ 'status?': StatusOKSchema, 'jwt?': 'string' })).or(
                  type({ 'status?': "'UNSUPPORTED_ALGORITHM_ERROR'" }),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({
        'payload?': CreateJWTPayloadSchema,
        'algorithm?': CreateJWTAlgorithmSchema,
        'jwksDomain?': JwksDomainSchema,
        'validity?': JwtValiditySchema,
        'useStaticSigningKey?': type('boolean').describe(
          'Decides if the token should be signed with a dynamic or static key, defaults to true',
        ),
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
              schema: resolver(type({ 'status?': "'OK'", 'keys?': type(JwkSchema).array() })),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
            'application/json': { schema: resolver(type({ 'keys?': type(JwkSchema).array() })) },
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
                type(type({ 'status?': StatusOKSchema, 'userDataInJWT?': UserDataInJWTSchema })).or(
                  UnauthorisedMessageResponseSchema,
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
    validator('query', type({ 'sessionHandle?': HandleSchema })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
              schema: resolver(type(StatusOKResponseSchema).or(UnauthorisedMessageResponseSchema)),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({ 'sessionHandle?': HandleSchema, 'userDataInJWT?': UserDataInJWTSchema }),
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
                type(
                  type(
                    type(
                      type(
                        type({
                          'status?': "'OK'",
                          'user?': type({
                            'userId?': 'string',
                            'email?': 'string',
                            'timeCreated?': 'number',
                          }),
                        }),
                      ).or(type({ 'status?': "'EMAIL_ALREADY_EXISTS_ERROR'" })),
                    ).or(type({ 'status?': "'PASSWORD_WEAK_ERROR'", 'message?': 'string' })),
                  ).or(type({ 'status?': "'INVALID_EMAIL_ERROR'" })),
                ).or(type({ 'status?': "'UNKNOWN_USER_ERROR'" })),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type(type({ 'email?': 'string', 'newPassword?': 'string', 'newEmail?': 'string' })).or(
        type({ 'userId?': 'string', 'newPassword?': 'string', 'newEmail?': 'string' }),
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
                type(
                  type(
                    type(
                      type({
                        'status?': "'OK'",
                        'user?': type({
                          'userId?': 'string',
                          'email?': 'string',
                          'timeCreated?': 'number',
                        }),
                      }),
                    ).or(type({ 'status?': "'EMAIL_ALREADY_EXISTS_ERROR'" })),
                  ).or(type({ 'status?': "'PASSWORD_WEAK_ERROR'", 'message?': 'string' })),
                ).or(type({ 'status?': "'INVALID_EMAIL_ERROR'" })),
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
                type({ 'status?': "'USER_LIMIT_REACHED_ERROR'", 'message?': 'string' }),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ 'email?': 'string', 'password?': 'string' })),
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
              schema: resolver(type({ 'status?': StatusOKSchema, 'didUserExist?': 'boolean' })),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('query', type({ 'email?': 'string', 'userId?': 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type({
                  'status?': "'OK'",
                  'users?': type(
                    type({
                      'email?': 'string',
                      'userId?': 'string',
                      'timeCreated?': 'number',
                      'isSuspended?': 'boolean',
                    }),
                  ).array(),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(
                  type(type({ 'status?': "'OK'", 'email?': 'string' })).or(
                    type({ 'status?': "'USER_SUSPENDED_ERROR'", 'message?': 'string' }),
                  ),
                ).or(type({ 'status?': "'INVAlID_SESSION_ERROR'" })),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ 'sessionId?': 'string' })),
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
            'application/json': { schema: resolver(type({ 'status?': StatusOKSchema })) },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('query', type({ 'sessionId?': 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(
                  type(type({ 'status?': "'OK'", 'sessionId?': 'string' })).or(
                    type({ 'status?': "'USER_SUSPENDED_ERROR'", 'message?': 'string' }),
                  ),
                ).or(type({ 'status?': "'INVAlID_CREDENTIALS_ERROR'" })),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ 'email?': 'string', 'password?': 'string' })),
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
                type({
                  'sessions?': type(
                    type({
                      'userId?': UserIdSchema,
                      'sessionId?': 'string',
                      'timeCreated?': 'number',
                      'expiry?': 'number',
                    }),
                  ).array(),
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
    validator('query', type({ 'userId?': 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
          content: { 'application/json': { schema: resolver(type({ 'versions?': 'string[]' })) } },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('query', type({ 'websiteDomain?': 'string', 'apiDomain?': 'string' })),
    validator('header', type({ 'authorization?': 'string' })),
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
                type(type({ 'exists?': 'true', 'telemetryId?': 'string' })).or(
                  type({ 'exists?': 'boolean' }),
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
    validator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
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
              schema: resolver(type({ 'status?': StatusOKSchema, 'count?': 'number' })),
            },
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
      type({
        'includeRecipeIds?': 'string',
        'includeAllTenants?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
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
              schema: resolver(type({ 'status?': StatusOKSchema, 'count?': 'number' })),
            },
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
      type({
        since: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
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
                type({
                  'status?': StatusOKSchema,
                  'users?': type(type({ 'user?': AuthRecipeUserSchema, '+': 'reject' })).array(),
                  'nextPaginationToken?': PaginationTokenSchema,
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
      type({
        'includeRecipeIds?': 'string',
        'paginationToken?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'timeJoinedOrder?': "'ASC' | 'DESC'",
        'email?': 'string',
        'phone?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'recipe?': 'string',
        'provider?': 'string',
      }),
    ),
    validator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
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
            'application/json': { schema: resolver(type({ 'status?': StatusOKSchema })) },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
    }),
    validator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
    validator('json', type({ userId: UserIdSchema, 'removeAllLinkedAccounts?': 'boolean' })),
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
              schema: resolver(type({ 'status?': StatusOKSchema, 'tags?': 'string[]' })),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '404': _404Response,
        '500': _500Response,
      },
    }),
    validator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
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
                type({
                  'status?': StatusOKSchema,
                  'features?': 'string[]',
                  'usageStats?': type({}),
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
    validator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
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
                type(type({ 'status?': StatusOKSchema, 'licenseKey?': 'string' })).or(
                  type({ 'status?': "'NO_LICENSE_KEY_FOUND_ERROR'" }),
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
    validator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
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
                type(
                  type(type({ 'status?': StatusOKSchema })).or(
                    type({ 'status?': "'MISSING_EE_FOLDER_ERROR'" }),
                  ),
                ).or(type({ 'status?': "'INVALID_LICENSE_KEY_ERROR'" })),
              ),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
    }),
    validator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
    validator('json', type({ 'licenseKey?': 'string' })),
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
            'application/json': { schema: resolver(type({ 'status?': StatusOKSchema })) },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '500': _500Response,
      },
    }),
    validator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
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
                type(type({ 'status?': StatusOKSchema, 'user?': AuthRecipeUserSchema })).or(
                  type({ 'status?': "'UNKNOWN_USER_ID_ERROR'" }),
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
    validator('query', type({ 'userId?': 'string' })),
    validator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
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
                type({ 'status?': StatusOKSchema, 'users?': type(AuthRecipeUserSchema).array() }),
              ),
            },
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
      type({
        'email?': 'string',
        'phoneNumber?': 'string',
        'thirdPartyId?': 'string',
        'thirdPartyUserId?': 'string',
        doUnionOfAccountInfo: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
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
                type({
                  'status?': StatusOKSchema,
                  'atMinute?': 'number',
                  'averageRequestsPerSecond?': 'number[]',
                  'peakRequestsPerSecond?': 'number[]',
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
    validator('header', type({ 'authorization?': 'string', 'cdi-version?': 'string' })),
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
              schema: resolver(type({ status: StatusOKSchema, createdNew: 'boolean' })),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type(type({ tenantId: TenantIdSchema })).and(TenantInputSchema)),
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
              schema: resolver(type({ status: StatusOKSchema, createdNew: 'boolean' })),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type(type({ tenantId: TenantIdSchema })).and(TenantInputV2Schema)),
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
                type(type(type({ 'status?': StatusOKSchema })).and(TenantConfigSchema)).or(
                  type({ 'status?': "'TENANT_NOT_FOUND_ERROR'" }),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(type(type({ 'status?': StatusOKSchema })).and(TenantConfigV2Schema)).or(
                  type({ 'status?': "'TENANT_NOT_FOUND_ERROR'" }),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type({
                  status: StatusOKSchema,
                  config: type(
                    type({
                      'key?': 'string',
                      'valueType?': "'string' | 'number' | 'boolean' | null",
                      'value?': 'string | number | boolean | null',
                      'description?': 'string',
                      'isDifferentAcrossTenants?': 'boolean',
                      'possibleValues?': 'string[] | null',
                      'isNullable?': 'boolean',
                      'defaultValue?': 'string | number | boolean | null',
                      'isPluginProperty?': 'boolean',
                      'isPluginPropertyEditable?': 'boolean',
                    }),
                  ).array(),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
              schema: resolver(type({ status: StatusOKSchema, didExist: 'boolean' })),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ tenantId: TenantIdSchema })),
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
                type({ status: StatusOKSchema, tenants: type(TenantConfigSchema).array() }),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type({ status: StatusOKSchema, tenants: type(TenantConfigV2Schema).array() }),
              ),
            },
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(type({ status: StatusOKSchema, createdNew: 'boolean' })).or(
                  type({ status: "'CONFIG_VALIDATION_ERROR'", reason: 'string' }),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({ config: ThirdPartyProviderConfigSchema, 'skipValidation?': 'boolean' }),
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
              schema: resolver(type({ 'status?': StatusOKSchema, 'didConfigExist?': 'boolean' })),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ thirdPartyId: ThirdPartyIdSchema })),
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
                type(
                  type(type({ status: StatusOKSchema, wasAlreadyAssociated: 'boolean' })).or(
                    type({
                      status:
                        "'UNKNOWN_USER_ID_ERROR' | 'EMAIL_ALREADY_EXISTS_ERROR' | 'PHONE_NUMBER_ALREADY_EXISTS_ERROR' | 'THIRD_PARTY_USER_ALREADY_EXISTS_ERROR'",
                    }),
                  ),
                ).or(type({ 'status?': "'ASSOCIATION_NOT_ALLOWED_ERROR'", 'reason?': 'string' })),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ recipeUserId: UserIdSchema })),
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
              schema: resolver(type({ status: StatusOKSchema, wasAssociated: 'boolean' })),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ recipeUserId: UserIdSchema })),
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
                type(type(type({ 'status?': StatusOKSchema })).and(OauthClientSchema)).or(
                  OauthErrorSchema,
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
    validator('query', type({ clientId: 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(type(type({ 'status?': StatusOKSchema })).and(OauthClientSchema)).or(
                  OauthErrorSchema,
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(type(type({ 'status?': StatusOKSchema })).and(OauthClientSchema)).or(
                  OauthErrorSchema,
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(
                  type({
                    'status?': StatusOKSchema,
                    'clients?': type(OauthClientSchema).array(),
                    'nextPaginationToken?': 'string',
                  }),
                ).or(OauthErrorSchema),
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
      type({
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'clientName?': 'string',
      }),
    ),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(type({ 'status?': StatusOKSchema, 'didExist?': 'boolean' })).or(
                  OauthErrorSchema,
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ 'clientId?': 'string' })),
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
                type(
                  type({
                    'status?': StatusOKSchema,
                    'client?': OauthClientSchema,
                    'requestedScope?': 'string[]',
                    'requestedAudience?': 'string[]',
                    'requestedClaims?': type({
                      'idToken?': type({ 'property1?': 'string', 'property2?': 'string' }),
                    }),
                    'loginHint?': 'string',
                    'uiLocales?': 'string[]',
                    'acrValues?': 'string[]',
                    'subject?': 'string',
                    'requestUrl?': 'string',
                    'skip?': 'boolean',
                    'clientId?': 'string',
                    'redirectUri?': 'string',
                    'forceSubjectIdentifier?': 'string',
                    'requestedAccessTokenAudience?': 'string[]',
                    'context?': type({}),
                    'sessionId?': 'string',
                    'loginSessionId?': 'string',
                    'loginChallenge?': 'string',
                    'loginRequestedAt?': 'string',
                    'consentRequestedAt?': 'string',
                    'consentChallenge?': 'string',
                    'consentSkip?': 'boolean',
                    'consentRemember?': 'boolean',
                    'consentRememberFor?': 'number.integer',
                    'consentError?': type({ 'name?': 'string', 'description?': 'string' }),
                    'consentErrorDebug?': 'string',
                    'consentErrorDescription?': 'string',
                    'consentErrorHint?': 'string',
                    'consentErrorCode?': 'string',
                    'consentStatusCode?': 'number.integer',
                    'sessionIdToken?': type({ 'property1?': 'string', 'property2?': 'string' }),
                    'sessionAccessToken?': type({ 'property1?': 'string', 'property2?': 'string' }),
                    'sessionToken?': type({ 'property1?': 'string', 'property2?': 'string' }),
                  }),
                ).or(OauthErrorSchema),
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
    validator('query', type({ consentChallenge: 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(
                  OauthErrorSchema,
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
    validator('query', type({ consentChallenge: 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({
        'context?': type({}),
        'grantAccessTokenAudience?': 'string[]',
        'grantScope?': 'string[]',
        'handledAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'remember?': 'boolean',
        'rememberFor?': 'number.integer',
        'session?': type({ 'accessToken?': 'unknown', 'idToken?': 'unknown' }),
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
                type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(
                  OauthErrorSchema,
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
    validator('query', type({ consentChallenge: 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({
        'error?': 'string',
        'errorDebug?': 'string',
        'errorDescription?': 'string',
        'errorHint?': 'string',
        'statusCode?': 'number.integer',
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
                type(
                  type({
                    'status?': StatusOKSchema,
                    'challenge?': 'string',
                    'client?': OauthClientSchema,
                    'oidcContext?': type({
                      'acrValues?': 'string[]',
                      'display?': 'string',
                      'idTokenHintClaims?': type({}),
                      'loginHint?': 'string',
                      'uiLocales?': 'string[]',
                      'requestUrl?': 'string',
                      'requestedAccessTokenAudience?': 'string[]',
                      'requestedScope?': 'string[]',
                      'sessionId?': 'string',
                      'skip?': 'boolean',
                      'subject?': 'string',
                    }),
                  }),
                ).or(OauthErrorSchema),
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
    validator('query', type({ loginChallenge: 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(
                  OauthErrorSchema,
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
    validator('query', type({ loginChallenge: 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({
        'acr?': 'string',
        'amr?': 'string[]',
        'context?': 'string | null',
        'extendSessionLifespan?': 'boolean',
        'forceSubjectIdentifier?': 'string',
        'identityProviderSessionId?': 'string',
        'remember?': 'boolean',
        'rememberFor?': 'number.integer',
        subject: 'string',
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
                type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(
                  OauthErrorSchema,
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
    validator('query', type({ loginChallenge: 'string' })),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({
        'error?': 'string',
        'errorDebug?': 'string',
        'errorDescription?': 'string',
        'errorHint?': 'string',
        'statusCode?': 'number.integer',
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
                type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(
                  OauthErrorSchema,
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ 'challenge?': 'string' })),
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
              schema: resolver(type(type({ 'status?': StatusOKSchema })).or(OauthErrorSchema)),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ 'challenge?': 'string' })),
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
                type(type({ 'status?': StatusOKSchema, 'didExist?': 'boolean' })).or(
                  OauthErrorSchema,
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ 'sessionHandle?': 'string' })),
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
                type(type({ 'status?': StatusOKSchema, 'didExist?': 'boolean' })).or(
                  OauthErrorSchema,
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ 'token?': 'string' })),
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
                type(type({ 'status?': StatusOKSchema, 'didExist?': 'boolean' })).or(
                  OauthErrorSchema,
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ 'client_id?': 'string' })),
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
                type(type(type({ 'status?': StatusOKSchema })).and(OauthClientSchema)).or(
                  OauthErrorSchema,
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(
                  type({
                    status: StatusOKSchema,
                    access_token: 'string',
                    'expires_in?': 'number.integer',
                    'id_token?': 'string',
                    'refresh_token?': 'string',
                    'scope?': 'string',
                    'token_type?': 'string',
                  }),
                ).or(OauthErrorSchema),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator(
      'json',
      type({
        'iss?': 'string',
        'inputBody?': type({}),
        'useStaticSigningKey?': 'boolean',
        'authorizationHeader?': 'string',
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
                type(type({ 'status?': StatusOKSchema, 'redirectTo?': 'string' })).or(
                  OauthErrorSchema,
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
      type({
        'clientId?': 'string',
        'idTokenHint?': 'string',
        'postLogoutRedirectUri?': 'string',
        'state?': 'string',
      }),
    ),
    validator(
      'header',
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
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
                type(
                  type({
                    'status?': StatusOKSchema,
                    'active?': 'boolean',
                    'iat?': 'number.integer',
                    'exp?': 'number.integer',
                    'client_id?': 'string',
                    'iss?': 'string',
                    'jti?': 'string',
                    'nbf?': 'number.integer',
                    'scp?': 'string[]',
                    'sub?': 'string',
                    'stt?': 'number.integer',
                    'sessionHandle?': 'string',
                    'rsub?': 'string',
                    'tId?': 'string',
                    'gid?': 'string',
                    'token_type?': 'string',
                    'token_use?': 'string',
                  }),
                ).or(OauthErrorSchema),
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
      type({ 'rid?': 'string', 'authorization?': 'string', 'cdi-version?': 'string' }),
    ),
    validator('json', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
