import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ZonedDateTimeSchema = v.pipe(
  v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.description(
    'The number of milliseconds since the unix epoch: January 1, 1970 00:00:00 UTC. This value is always in UTC.',
  ),
  v.metadata({ examples: ['1659380719000'] }),
)

export type ZonedDateTime = v.InferOutput<typeof ZonedDateTimeSchema>

export const APIKeyMetaDataSchema = v.partial(
  v.object({ attributes: v.record(v.string(), v.string()) }),
)

export type APIKeyMetaData = v.InferOutput<typeof APIKeyMetaDataSchema>

export const APIKeyPermissionsSchema = v.partial(
  v.object({
    endpoints: v.record(
      v.string(),
      v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
  }),
)

export type APIKeyPermissions = v.InferOutput<typeof APIKeyPermissionsSchema>

export const APIKeySchema = v.pipe(
  v.partial(
    v.object({
      expirationInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      ipAccessControlListId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      key: v.string(),
      keyManager: v.boolean(),
      lastUpdateInstant: ZonedDateTimeSchema,
      metaData: APIKeyMetaDataSchema,
      name: v.string(),
      permissions: APIKeyPermissionsSchema,
      retrievable: v.boolean(),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description('domain POJO to represent AuthenticationKey'),
)

export type APIKey = v.InferOutput<typeof APIKeySchema>

export const APIKeyRequestSchema = v.pipe(
  v.partial(
    v.object({
      apiKey: APIKeySchema,
      sourceKeyId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description('Authentication key request object.'),
)

export type APIKeyRequest = v.InferOutput<typeof APIKeyRequestSchema>

export const APIKeyResponseSchema = v.pipe(
  v.partial(v.object({ apiKey: APIKeySchema })),
  v.description('Authentication key response object.'),
)

export type APIKeyResponse = v.InferOutput<typeof APIKeyResponseSchema>

export const TokenTypeSchema = v.pipe(
  v.picklist(['Bearer', 'MAC', 'DPoP']),
  v.description(
    '<ul>  <li>Bearer Token type as defined by <a href="https:tools.ietf.orghtmlrfc6750">RFC 6750<a>.<li>  <li>MAC Token type as referenced by <a href="https:tools.ietf.orghtmlrfc6749">RFC 6749<a> and  <a href="https:tools.ietf.orghtmldraft-ietf-oauth-v2-http-mac-05">  Draft RFC on OAuth 2.0 Message Authentication Code (MAC) Tokens<a>  <li>  <li>DPoP Token type as defined by <a href="https:datatracker.ietf.orgdochtmlrfc9449">RFC 9449<a><li>  <ul>',
  ),
)

export type TokenType = v.InferOutput<typeof TokenTypeSchema>

export const AccessTokenSchema = v.pipe(
  v.partial(
    v.object({
      expires_in: v.pipe(v.number(), v.integer()),
      id_token: v.string(),
      issued_token_type: v.string(),
      refresh_token: v.string(),
      refresh_token_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      scope: v.string(),
      access_token: v.string(),
      token_type: TokenTypeSchema,
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(''),
)

export type AccessToken = v.InferOutput<typeof AccessTokenSchema>

export const AccessTokenIntrospectRequestSchema = v.pipe(
  v.partial(
    v.object({
      client_id: v.string(),
      tenantId: v.string(),
      token: v.string(),
      token_type_hint: v.string(),
    }),
  ),
  v.description('The request object for introspecting an access token.'),
)

export type AccessTokenIntrospectRequest = v.InferOutput<typeof AccessTokenIntrospectRequestSchema>

export const ActionDataSchema = v.partial(
  v.object({
    actioneeUserId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    actionerUserId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    applicationIds: v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    comment: v.string(),
    emailUser: v.boolean(),
    expiry: ZonedDateTimeSchema,
    notifyUser: v.boolean(),
    option: v.string(),
    reasonId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    userActionId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type ActionData = v.InferOutput<typeof ActionDataSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      city: v.string(),
      country: v.string(),
      latitude: v.number(),
      longitude: v.number(),
      region: v.string(),
      zipcode: v.string(),
      displayString: v.string(),
    }),
  ),
  v.description(
    'Location information. Useful for IP addresses and other displayable data objects.',
  ),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const EventInfoSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      deviceDescription: v.string(),
      deviceName: v.string(),
      deviceType: v.string(),
      ipAddress: v.string(),
      location: LocationSchema,
      os: v.string(),
      userAgent: v.string(),
    }),
  ),
  v.description(
    'Information about a user event (login, register, etc) that helps identify the source of the event (location, device type, OS, etc).',
  ),
)

export type EventInfo = v.InferOutput<typeof EventInfoSchema>

export const ActionRequestSchema = v.pipe(
  v.partial(
    v.object({ action: ActionDataSchema, broadcast: v.boolean(), eventInfo: EventInfoSchema }),
  ),
  v.description('The user action request object.'),
)

export type ActionRequest = v.InferOutput<typeof ActionRequestSchema>

export const HistoryItemSchema = v.partial(
  v.object({
    actionerUserId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    comment: v.string(),
    createInstant: ZonedDateTimeSchema,
    expiry: ZonedDateTimeSchema,
  }),
)

export type HistoryItem = v.InferOutput<typeof HistoryItemSchema>

export const LogHistorySchema = v.pipe(
  v.partial(v.object({ historyItems: v.array(HistoryItemSchema) })),
  v.description(
    'A historical state of a user log event. Since events can be modified, this stores the historical state.',
  ),
)

export type LogHistory = v.InferOutput<typeof LogHistorySchema>

export const UserActionLogSchema = v.pipe(
  v.partial(
    v.object({
      actioneeUserId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      actionerUserId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      applicationIds: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      comment: v.string(),
      emailUserOnEnd: v.boolean(),
      endEventSent: v.boolean(),
      expiry: ZonedDateTimeSchema,
      history: LogHistorySchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      localizedName: v.string(),
      localizedOption: v.string(),
      localizedReason: v.string(),
      name: v.string(),
      notifyUserOnEnd: v.boolean(),
      option: v.string(),
      reason: v.string(),
      reasonCode: v.string(),
      userActionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description('A log for an action that was taken on a User.'),
)

export type UserActionLog = v.InferOutput<typeof UserActionLogSchema>

export const ActionResponseSchema = v.pipe(
  v.partial(v.object({ action: UserActionLogSchema, actions: v.array(UserActionLogSchema) })),
  v.description('The user action response object.'),
)

export type ActionResponse = v.InferOutput<typeof ActionResponseSchema>

export const AlgorithmSchema = v.pipe(
  v.picklist([
    'ES256',
    'ES384',
    'ES512',
    'HS256',
    'HS384',
    'HS512',
    'PS256',
    'PS384',
    'PS512',
    'RS256',
    'RS384',
    'RS512',
    'none',
  ]),
  v.description(
    'Available JSON Web Algorithms (JWA) as described in RFC 7518 available for this JWT implementation.',
  ),
)

export type Algorithm = v.InferOutput<typeof AlgorithmSchema>

export const AppleApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      bundleId: v.string(),
      buttonText: v.string(),
      keyId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      scope: v.string(),
      servicesId: v.string(),
      teamId: v.string(),
      data: v.record(v.string(), v.object({})),
      createRegistration: v.boolean(),
    }),
  ),
  v.description(''),
)

export type AppleApplicationConfiguration = v.InferOutput<
  typeof AppleApplicationConfigurationSchema
>

export const ProviderLambdaConfigurationSchema = v.partial(
  v.object({
    reconcileId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type ProviderLambdaConfiguration = v.InferOutput<typeof ProviderLambdaConfigurationSchema>

export const IdentityProviderLinkingStrategySchema = v.pipe(
  v.picklist([
    'CreatePendingLink',
    'Disabled',
    'LinkAnonymously',
    'LinkByEmail',
    'LinkByEmailForExistingUser',
    'LinkByUsername',
    'LinkByUsernameForExistingUser',
    'Unsupported',
  ]),
  v.description('The IdP behavior when no user link has been made yet.'),
)

export type IdentityProviderLinkingStrategy = v.InferOutput<
  typeof IdentityProviderLinkingStrategySchema
>

export const IdentityProviderLimitUserLinkingPolicySchema = v.pipe(
  v.partial(v.object({ maximumLinks: v.pipe(v.number(), v.integer()), enabled: v.boolean() })),
  v.description(''),
)

export type IdentityProviderLimitUserLinkingPolicy = v.InferOutput<
  typeof IdentityProviderLimitUserLinkingPolicySchema
>

export const IdentityProviderTenantConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      limitUserLinkCount: IdentityProviderLimitUserLinkingPolicySchema,
    }),
  ),
  v.description(''),
)

export type IdentityProviderTenantConfiguration = v.InferOutput<
  typeof IdentityProviderTenantConfigurationSchema
>

export const IdentityProviderTypeSchema = v.pipe(
  v.picklist([
    'Apple',
    'EpicGames',
    'ExternalJWT',
    'Facebook',
    'Google',
    'HYPR',
    'LinkedIn',
    'Nintendo',
    'OpenIDConnect',
    'SAMLv2',
    'SAMLv2IdPInitiated',
    'SonyPSN',
    'Steam',
    'Twitch',
    'Twitter',
    'Xbox',
  ]),
  v.description(''),
)

export type IdentityProviderType = v.InferOutput<typeof IdentityProviderTypeSchema>

export const AppleIdentityProviderSchema = v.pipe(
  v.partial(
    v.object({
      bundleId: v.string(),
      buttonText: v.string(),
      keyId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      scope: v.string(),
      servicesId: v.string(),
      teamId: v.string(),
      data: v.record(v.string(), v.object({})),
      applicationConfiguration: v.record(v.string(), AppleApplicationConfigurationSchema),
      attributeMappings: v.record(v.string(), v.string()),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lambdaConfiguration: ProviderLambdaConfigurationSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      linkingStrategy: IdentityProviderLinkingStrategySchema,
      name: v.string(),
      source: v.string(),
      tenantConfiguration: v.record(v.string(), IdentityProviderTenantConfigurationSchema),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: IdentityProviderTypeSchema,
    }),
  ),
  v.description(''),
)

export type AppleIdentityProvider = v.InferOutput<typeof AppleIdentityProviderSchema>

export const ApplicationAccessControlConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      uiIPAccessControlListId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(''),
)

export type ApplicationAccessControlConfiguration = v.InferOutput<
  typeof ApplicationAccessControlConfigurationSchema
>

export const AuthenticationTokenConfigurationSchema = v.partial(v.object({ enabled: v.boolean() }))

export type AuthenticationTokenConfiguration = v.InferOutput<
  typeof AuthenticationTokenConfigurationSchema
>

export const UsernameModerationSchema = v.partial(
  v.object({
    applicationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    enabled: v.boolean(),
  }),
)

export type UsernameModeration = v.InferOutput<typeof UsernameModerationSchema>

export const CleanSpeakConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      apiKey: v.string(),
      applicationIds: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      url: v.pipe(v.string(), v.url()),
      usernameModeration: UsernameModerationSchema,
      enabled: v.boolean(),
    }),
  ),
  v.description('CleanSpeak configuration at the system and application level.'),
)

export type CleanSpeakConfiguration = v.InferOutput<typeof CleanSpeakConfigurationSchema>

export const ApplicationEmailConfigurationSchema = v.partial(
  v.object({
    emailUpdateEmailTemplateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    emailVerificationEmailTemplateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    emailVerifiedEmailTemplateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    forgotPasswordEmailTemplateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    loginIdInUseOnCreateEmailTemplateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    loginIdInUseOnUpdateEmailTemplateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    loginNewDeviceEmailTemplateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    loginSuspiciousEmailTemplateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    passwordResetSuccessEmailTemplateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    passwordUpdateEmailTemplateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    passwordlessEmailTemplateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    setPasswordEmailTemplateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    twoFactorMethodAddEmailTemplateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    twoFactorMethodRemoveEmailTemplateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type ApplicationEmailConfiguration = v.InferOutput<
  typeof ApplicationEmailConfigurationSchema
>

export const ApplicationExternalIdentifierConfigurationSchema = v.pipe(
  v.partial(v.object({ twoFactorTrustIdTimeToLiveInSeconds: v.pipe(v.number(), v.integer()) })),
  v.description(''),
)

export type ApplicationExternalIdentifierConfiguration = v.InferOutput<
  typeof ApplicationExternalIdentifierConfigurationSchema
>

export const SelfServiceFormConfigurationSchema = v.pipe(
  v.partial(v.object({ requireCurrentPasswordOnPasswordChange: v.boolean() })),
  v.description(''),
)

export type SelfServiceFormConfiguration = v.InferOutput<typeof SelfServiceFormConfigurationSchema>

export const ApplicationFormConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      adminRegistrationFormId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      selfServiceFormConfiguration: SelfServiceFormConfigurationSchema,
      selfServiceFormId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(''),
)

export type ApplicationFormConfiguration = v.InferOutput<typeof ApplicationFormConfigurationSchema>

export const RefreshTokenExpirationPolicySchema = v.pipe(
  v.picklist(['Fixed', 'SlidingWindow', 'SlidingWindowWithMaximumLifetime']),
  v.description(''),
)

export type RefreshTokenExpirationPolicy = v.InferOutput<typeof RefreshTokenExpirationPolicySchema>

export const RefreshTokenOneTimeUseConfigurationSchema = v.pipe(
  v.partial(v.object({ gracePeriodInSeconds: v.pipe(v.number(), v.integer()) })),
  v.description(
    'Refresh token one-time use configuration. This configuration is utilized when the usage policy is  configured for one-time use.',
  ),
)

export type RefreshTokenOneTimeUseConfiguration = v.InferOutput<
  typeof RefreshTokenOneTimeUseConfigurationSchema
>

export const RefreshTokenRevocationPolicySchema = v.pipe(
  v.partial(
    v.object({
      onLoginPrevented: v.boolean(),
      onMultiFactorEnable: v.boolean(),
      onOneTimeTokenReuse: v.boolean(),
      onPasswordChanged: v.boolean(),
    }),
  ),
  v.description(''),
)

export type RefreshTokenRevocationPolicy = v.InferOutput<typeof RefreshTokenRevocationPolicySchema>

export const RefreshTokenSlidingWindowConfigurationSchema = v.pipe(
  v.partial(v.object({ maximumTimeToLiveInMinutes: v.pipe(v.number(), v.integer()) })),
  v.description(''),
)

export type RefreshTokenSlidingWindowConfiguration = v.InferOutput<
  typeof RefreshTokenSlidingWindowConfigurationSchema
>

export const RefreshTokenUsagePolicySchema = v.pipe(
  v.picklist(['Reusable', 'OneTimeUse']),
  v.description(''),
)

export type RefreshTokenUsagePolicy = v.InferOutput<typeof RefreshTokenUsagePolicySchema>

export const JWTConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      accessTokenKeyId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      accessTokenVerificationKeyIds: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      idTokenKeyId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      idTokenVerificationKeyIds: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      refreshTokenExpirationPolicy: RefreshTokenExpirationPolicySchema,
      refreshTokenOneTimeUseConfiguration: RefreshTokenOneTimeUseConfigurationSchema,
      refreshTokenRevocationPolicy: RefreshTokenRevocationPolicySchema,
      refreshTokenSlidingWindowConfiguration: RefreshTokenSlidingWindowConfigurationSchema,
      refreshTokenTimeToLiveInMinutes: v.pipe(v.number(), v.integer()),
      refreshTokenUsagePolicy: RefreshTokenUsagePolicySchema,
      timeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      enabled: v.boolean(),
    }),
  ),
  v.description(
    'JWT Configuration. A JWT Configuration for an Application may not be active if it is using the global configuration, the configuration  may be <code>enabled = false<code>.',
  ),
)

export type JWTConfiguration = v.InferOutput<typeof JWTConfigurationSchema>

export const LambdaConfigurationSchema = v.partial(
  v.object({
    accessTokenPopulateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    idTokenPopulateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    multiFactorRequirementId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    samlv2PopulateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    selfServiceRegistrationValidationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    userinfoPopulateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type LambdaConfiguration = v.InferOutput<typeof LambdaConfigurationSchema>

export const LoginConfigurationSchema = v.partial(
  v.object({
    allowTokenRefresh: v.boolean(),
    generateRefreshTokens: v.boolean(),
    requireAuthentication: v.boolean(),
  }),
)

export type LoginConfiguration = v.InferOutput<typeof LoginConfigurationSchema>

export const MultiFactorEmailTemplateSchema = v.partial(
  v.object({
    templateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type MultiFactorEmailTemplate = v.InferOutput<typeof MultiFactorEmailTemplateSchema>

export const MultiFactorLoginPolicySchema = v.pipe(
  v.picklist(['ChallengeOnHighRisk', 'ChallengeOnMediumRisk', 'Disabled', 'Enabled', 'Required']),
  v.description(''),
)

export type MultiFactorLoginPolicy = v.InferOutput<typeof MultiFactorLoginPolicySchema>

export const MultiFactorSMSTemplateSchema = v.partial(
  v.object({
    templateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type MultiFactorSMSTemplate = v.InferOutput<typeof MultiFactorSMSTemplateSchema>

export const ApplicationMultiFactorTrustPolicySchema = v.pipe(
  v.picklist(['Any', 'This', 'None']),
  v.description(''),
)

export type ApplicationMultiFactorTrustPolicy = v.InferOutput<
  typeof ApplicationMultiFactorTrustPolicySchema
>

export const MultiFactorVoiceTemplateSchema = v.partial(
  v.object({
    templateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type MultiFactorVoiceTemplate = v.InferOutput<typeof MultiFactorVoiceTemplateSchema>

export const ApplicationMultiFactorConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      email: MultiFactorEmailTemplateSchema,
      loginPolicy: MultiFactorLoginPolicySchema,
      sms: MultiFactorSMSTemplateSchema,
      trustPolicy: ApplicationMultiFactorTrustPolicySchema,
      voice: MultiFactorVoiceTemplateSchema,
    }),
  ),
  v.description(''),
)

export type ApplicationMultiFactorConfiguration = v.InferOutput<
  typeof ApplicationMultiFactorConfigurationSchema
>

export const Oauth2AuthorizedURLValidationPolicySchema = v.pipe(
  v.picklist(['AllowWildcards', 'ExactMatch']),
  v.description(''),
)

export type Oauth2AuthorizedURLValidationPolicy = v.InferOutput<
  typeof Oauth2AuthorizedURLValidationPolicySchema
>

export const ClientAuthenticationPolicySchema = v.pipe(
  v.picklist(['Required', 'NotRequired', 'NotRequiredWhenUsingPKCE']),
  v.description(''),
)

export type ClientAuthenticationPolicy = v.InferOutput<typeof ClientAuthenticationPolicySchema>

export const OAuthScopeConsentModeSchema = v.pipe(
  v.picklist(['AlwaysPrompt', 'RememberDecision', 'NeverPrompt']),
  v.description(
    'Controls the policy for requesting user permission to grant access to requested scopes during an OAuth workflow  for a third-party application.',
  ),
)

export type OAuthScopeConsentMode = v.InferOutput<typeof OAuthScopeConsentModeSchema>

export const LogoutBehaviorSchema = v.pipe(
  v.picklist(['RedirectOnly', 'AllApplications']),
  v.description(''),
)

export type LogoutBehavior = v.InferOutput<typeof LogoutBehaviorSchema>

export const ProofKeyForCodeExchangePolicySchema = v.pipe(
  v.picklist(['Required', 'NotRequired', 'NotRequiredWhenUsingClientAuthentication']),
  v.description(''),
)

export type ProofKeyForCodeExchangePolicy = v.InferOutput<
  typeof ProofKeyForCodeExchangePolicySchema
>

export const RequirableSchema = v.pipe(
  v.partial(v.object({ required: v.boolean(), enabled: v.boolean() })),
  v.description(
    'Something that can be required and thus also optional. This currently extends Enableable because anything that is  requiredoptional is almost always enableable as well.',
  ),
)

export type Requirable = v.InferOutput<typeof RequirableSchema>

export const ProvidedScopePolicySchema = v.pipe(
  v.partial(
    v.object({
      address: RequirableSchema,
      email: RequirableSchema,
      phone: RequirableSchema,
      profile: RequirableSchema,
    }),
  ),
  v.description('The handling policy for scopes provided by FusionAuth'),
)

export type ProvidedScopePolicy = v.InferOutput<typeof ProvidedScopePolicySchema>

export const OAuthApplicationRelationshipSchema = v.pipe(
  v.picklist(['FirstParty', 'ThirdParty']),
  v.description(
    "The application's relationship to the authorization server. First-party applications will be granted implicit permission for requested scopes.  Third-party applications will use the {@link OAuthScopeConsentMode} policy.",
  ),
)

export type OAuthApplicationRelationship = v.InferOutput<typeof OAuthApplicationRelationshipSchema>

export const OAuthScopeHandlingPolicySchema = v.pipe(
  v.picklist(['Compatibility', 'Strict']),
  v.description(
    'Controls the policy for whether OAuth workflows will more strictly adhere to the OAuth and OIDC specification  or run in backwards compatibility mode.',
  ),
)

export type OAuthScopeHandlingPolicy = v.InferOutput<typeof OAuthScopeHandlingPolicySchema>

export const UnknownScopePolicySchema = v.pipe(
  v.picklist(['Allow', 'Remove', 'Reject']),
  v.description('Policy for handling unknown OAuth scopes in the request'),
)

export type UnknownScopePolicy = v.InferOutput<typeof UnknownScopePolicySchema>

export const OAuth2ConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      authorizedOriginURLs: v.array(v.pipe(v.string(), v.url())),
      authorizedRedirectURLs: v.array(v.pipe(v.string(), v.url())),
      authorizedResourceUris: v.array(v.pipe(v.string(), v.url())),
      authorizedURLValidationPolicy: Oauth2AuthorizedURLValidationPolicySchema,
      clientAuthenticationPolicy: ClientAuthenticationPolicySchema,
      clientId: v.string(),
      clientSecret: v.string(),
      consentMode: OAuthScopeConsentModeSchema,
      debug: v.boolean(),
      deviceVerificationURL: v.pipe(v.string(), v.url()),
      enabledGrants: v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
      generateRefreshTokens: v.boolean(),
      logoutBehavior: LogoutBehaviorSchema,
      logoutURL: v.pipe(v.string(), v.url()),
      proofKeyForCodeExchangePolicy: ProofKeyForCodeExchangePolicySchema,
      providedScopePolicy: ProvidedScopePolicySchema,
      relationship: OAuthApplicationRelationshipSchema,
      requireClientAuthentication: v.boolean(),
      requireRegistration: v.boolean(),
      scopeHandlingPolicy: OAuthScopeHandlingPolicySchema,
      unknownScopePolicy: UnknownScopePolicySchema,
    }),
  ),
  v.description(''),
)

export type OAuth2Configuration = v.InferOutput<typeof OAuth2ConfigurationSchema>

export const PasswordlessStrategySchema = v.pipe(
  v.picklist(['ClickableLink', 'FormField']),
  v.description(''),
)

export type PasswordlessStrategy = v.InferOutput<typeof PasswordlessStrategySchema>

export const PasswordlessConfigurationSchema = v.partial(
  v.object({
    emailLoginStrategy: PasswordlessStrategySchema,
    phoneLoginStrategy: PasswordlessStrategySchema,
    enabled: v.boolean(),
  }),
)

export type PasswordlessConfiguration = v.InferOutput<typeof PasswordlessConfigurationSchema>

export const ApplicationPhoneConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      forgotPasswordTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identityUpdateTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      loginIdInUseOnCreateTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      loginIdInUseOnUpdateTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      loginNewDeviceTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      loginSuspiciousTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      passwordResetSuccessTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      passwordUpdateTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      passwordlessTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      setPasswordTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      twoFactorMethodAddTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      twoFactorMethodRemoveTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      verificationCompleteTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      verificationTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description('Hold application phone configuration for template overrides.'),
)

export type ApplicationPhoneConfiguration = v.InferOutput<
  typeof ApplicationPhoneConfigurationSchema
>

export const LoginIdTypeSchema = v.pipe(
  v.picklist(['email', 'phoneNumber', 'username']),
  v.description('This is separate from IdentityType.'),
)

export type LoginIdType = v.InferOutput<typeof LoginIdTypeSchema>

export const RegistrationTypeSchema = v.picklist(['basic', 'advanced'])

export type RegistrationType = v.InferOutput<typeof RegistrationTypeSchema>

export const RegistrationConfigurationSchema = v.partial(
  v.object({
    birthDate: RequirableSchema,
    completeRegistration: v.boolean(),
    confirmPassword: v.boolean(),
    firstName: RequirableSchema,
    formId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    fullName: RequirableSchema,
    lastName: RequirableSchema,
    loginIdType: LoginIdTypeSchema,
    middleName: RequirableSchema,
    mobilePhone: RequirableSchema,
    preferredLanguages: RequirableSchema,
    type: RegistrationTypeSchema,
    enabled: v.boolean(),
  }),
)

export type RegistrationConfiguration = v.InferOutput<typeof RegistrationConfigurationSchema>

export const TimeBasedDeletePolicySchema = v.pipe(
  v.partial(
    v.object({
      enabledInstant: ZonedDateTimeSchema,
      numberOfDaysToRetain: v.pipe(v.number(), v.integer()),
      enabled: v.boolean(),
    }),
  ),
  v.description('A policy for deleting Users based upon some external criteria.'),
)

export type TimeBasedDeletePolicy = v.InferOutput<typeof TimeBasedDeletePolicySchema>

export const ApplicationRegistrationDeletePolicySchema = v.pipe(
  v.partial(v.object({ unverified: TimeBasedDeletePolicySchema })),
  v.description('A Application-level policy for deleting Users.'),
)

export type ApplicationRegistrationDeletePolicy = v.InferOutput<
  typeof ApplicationRegistrationDeletePolicySchema
>

export const ApplicationRoleSchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      isDefault: v.boolean(),
      isSuperRole: v.boolean(),
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
    }),
  ),
  v.description('A role given to a user for a specific application.'),
)

export type ApplicationRole = v.InferOutput<typeof ApplicationRoleSchema>

export const SAMLv2AssertionEncryptionConfigurationSchema = v.partial(
  v.object({
    digestAlgorithm: v.string(),
    encryptionAlgorithm: v.string(),
    keyLocation: v.string(),
    keyTransportAlgorithm: v.string(),
    keyTransportEncryptionKeyId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    maskGenerationFunction: v.string(),
    enabled: v.boolean(),
  }),
)

export type SAMLv2AssertionEncryptionConfiguration = v.InferOutput<
  typeof SAMLv2AssertionEncryptionConfigurationSchema
>

export const SAMLv2IdPInitiatedLoginConfigurationSchema = v.pipe(
  v.partial(v.object({ nameIdFormat: v.string(), enabled: v.boolean() })),
  v.description('IdP Initiated login configuration'),
)

export type SAMLv2IdPInitiatedLoginConfiguration = v.InferOutput<
  typeof SAMLv2IdPInitiatedLoginConfigurationSchema
>

export const LoginHintConfigurationSchema = v.pipe(
  v.partial(v.object({ parameterName: v.string(), enabled: v.boolean() })),
  v.description(''),
)

export type LoginHintConfiguration = v.InferOutput<typeof LoginHintConfigurationSchema>

export const SAMLLogoutBehaviorSchema = v.picklist(['AllParticipants', 'OnlyOriginator'])

export type SAMLLogoutBehavior = v.InferOutput<typeof SAMLLogoutBehaviorSchema>

export const CanonicalizationMethodSchema = v.pipe(
  v.picklist(['exclusive', 'exclusive_with_comments', 'inclusive', 'inclusive_with_comments']),
  v.description(
    'XML canonicalization method enumeration. This is used for the IdP and SP side of FusionAuth SAML.',
  ),
)

export type CanonicalizationMethod = v.InferOutput<typeof CanonicalizationMethodSchema>

export const SAMLv2SingleLogoutSchema = v.partial(
  v.object({
    keyId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    url: v.pipe(v.string(), v.url()),
    xmlSignatureC14nMethod: CanonicalizationMethodSchema,
    enabled: v.boolean(),
  }),
)

export type SAMLv2SingleLogout = v.InferOutput<typeof SAMLv2SingleLogoutSchema>

export const SAMLv2LogoutSchema = v.partial(
  v.object({
    behavior: SAMLLogoutBehaviorSchema,
    defaultVerificationKeyId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    keyId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    requireSignedRequests: v.boolean(),
    singleLogout: SAMLv2SingleLogoutSchema,
    verificationKeyIds: v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    xmlSignatureC14nMethod: CanonicalizationMethodSchema,
  }),
)

export type SAMLv2Logout = v.InferOutput<typeof SAMLv2LogoutSchema>

export const XMLSignatureLocationSchema = v.picklist(['Assertion', 'Response'])

export type XMLSignatureLocation = v.InferOutput<typeof XMLSignatureLocationSchema>

export const SAMLv2ConfigurationSchema = v.partial(
  v.object({
    assertionEncryptionConfiguration: SAMLv2AssertionEncryptionConfigurationSchema,
    audience: v.string(),
    authorizedRedirectURLs: v.array(v.pipe(v.string(), v.url())),
    debug: v.boolean(),
    defaultVerificationKeyId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    initiatedLogin: SAMLv2IdPInitiatedLoginConfigurationSchema,
    issuer: v.string(),
    keyId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    loginHintConfiguration: LoginHintConfigurationSchema,
    logout: SAMLv2LogoutSchema,
    logoutURL: v.pipe(v.string(), v.url()),
    requireSignedRequests: v.boolean(),
    verificationKeyIds: v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    xmlSignatureC14nMethod: CanonicalizationMethodSchema,
    xmlSignatureLocation: XMLSignatureLocationSchema,
    callbackURL: v.pipe(v.string(), v.url()),
    enabled: v.boolean(),
  }),
)

export type SAMLv2Configuration = v.InferOutput<typeof SAMLv2ConfigurationSchema>

export const ApplicationOAuthScopeSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      data: v.record(v.string(), v.object({})),
      defaultConsentDetail: v.string(),
      defaultConsentMessage: v.string(),
      description: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
      required: v.boolean(),
    }),
  ),
  v.description('A custom OAuth scope for a specific application.'),
)

export type ApplicationOAuthScope = v.InferOutput<typeof ApplicationOAuthScopeSchema>

export const ObjectStateSchema = v.pipe(
  v.picklist(['Active', 'Inactive', 'PendingDelete']),
  v.description(''),
)

export type ObjectState = v.InferOutput<typeof ObjectStateSchema>

export const UniversalApplicationConfigurationSchema = v.pipe(
  v.partial(v.object({ universal: v.boolean() })),
  v.description(''),
)

export type UniversalApplicationConfiguration = v.InferOutput<
  typeof UniversalApplicationConfigurationSchema
>

export const UnverifiedBehaviorSchema = v.pipe(v.picklist(['Allow', 'Gated']), v.description(''))

export type UnverifiedBehavior = v.InferOutput<typeof UnverifiedBehaviorSchema>

export const RegistrationUnverifiedOptionsSchema = v.pipe(
  v.partial(v.object({ behavior: UnverifiedBehaviorSchema })),
  v.description(''),
)

export type RegistrationUnverifiedOptions = v.InferOutput<
  typeof RegistrationUnverifiedOptionsSchema
>

export const VerificationStrategySchema = v.pipe(
  v.picklist(['ClickableLink', 'FormField']),
  v.description(''),
)

export type VerificationStrategy = v.InferOutput<typeof VerificationStrategySchema>

export const ApplicationWebAuthnWorkflowConfigurationSchema = v.pipe(
  v.partial(v.object({ enabled: v.boolean() })),
  v.description(''),
)

export type ApplicationWebAuthnWorkflowConfiguration = v.InferOutput<
  typeof ApplicationWebAuthnWorkflowConfigurationSchema
>

export const ApplicationWebAuthnConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      bootstrapWorkflow: ApplicationWebAuthnWorkflowConfigurationSchema,
      reauthenticationWorkflow: ApplicationWebAuthnWorkflowConfigurationSchema,
      enabled: v.boolean(),
    }),
  ),
  v.description('Application-level configuration for WebAuthn'),
)

export type ApplicationWebAuthnConfiguration = v.InferOutput<
  typeof ApplicationWebAuthnConfigurationSchema
>

export const ApplicationSchema = v.pipe(
  v.partial(
    v.object({
      accessControlConfiguration: ApplicationAccessControlConfigurationSchema,
      active: v.boolean(),
      authenticationTokenConfiguration: AuthenticationTokenConfigurationSchema,
      baseURL: v.pipe(v.string(), v.url()),
      cleanSpeakConfiguration: CleanSpeakConfigurationSchema,
      data: v.record(v.string(), v.object({})),
      emailConfiguration: ApplicationEmailConfigurationSchema,
      externalIdentifierConfiguration: ApplicationExternalIdentifierConfigurationSchema,
      formConfiguration: ApplicationFormConfigurationSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      jwtConfiguration: JWTConfigurationSchema,
      lambdaConfiguration: LambdaConfigurationSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      loginConfiguration: LoginConfigurationSchema,
      multiFactorConfiguration: ApplicationMultiFactorConfigurationSchema,
      name: v.string(),
      oauthConfiguration: OAuth2ConfigurationSchema,
      passwordlessConfiguration: PasswordlessConfigurationSchema,
      phoneConfiguration: ApplicationPhoneConfigurationSchema,
      registrationConfiguration: RegistrationConfigurationSchema,
      registrationDeletePolicy: ApplicationRegistrationDeletePolicySchema,
      roles: v.array(ApplicationRoleSchema),
      samlv2Configuration: SAMLv2ConfigurationSchema,
      scopes: v.array(ApplicationOAuthScopeSchema),
      state: ObjectStateSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      themeId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      universalConfiguration: UniversalApplicationConfigurationSchema,
      unverified: RegistrationUnverifiedOptionsSchema,
      verificationEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      verificationStrategy: VerificationStrategySchema,
      verifyRegistration: v.boolean(),
      webAuthnConfiguration: ApplicationWebAuthnConfigurationSchema,
    }),
  ),
  v.description(''),
)

export type Application = v.InferOutput<typeof ApplicationSchema>

export const ApplicationEventSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Events that are bound to applications.'),
)

export type ApplicationEvent = v.InferOutput<typeof ApplicationEventSchema>

export const ApplicationOAuthScopeRequestSchema = v.pipe(
  v.partial(v.object({ scope: ApplicationOAuthScopeSchema })),
  v.description('The Application Scope API request object.'),
)

export type ApplicationOAuthScopeRequest = v.InferOutput<typeof ApplicationOAuthScopeRequestSchema>

export const ApplicationOAuthScopeResponseSchema = v.pipe(
  v.partial(v.object({ scope: ApplicationOAuthScopeSchema })),
  v.description('The Application Scope API response.'),
)

export type ApplicationOAuthScopeResponse = v.InferOutput<
  typeof ApplicationOAuthScopeResponseSchema
>

export const ApplicationRequestSchema = v.pipe(
  v.partial(
    v.object({
      application: ApplicationSchema,
      role: ApplicationRoleSchema,
      sourceApplicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      eventInfo: EventInfoSchema,
    }),
  ),
  v.description('The Application API request object.'),
)

export type ApplicationRequest = v.InferOutput<typeof ApplicationRequestSchema>

export const ApplicationResponseSchema = v.pipe(
  v.partial(
    v.object({
      application: ApplicationSchema,
      applications: v.array(ApplicationSchema),
      role: ApplicationRoleSchema,
    }),
  ),
  v.description('The Application API response.'),
)

export type ApplicationResponse = v.InferOutput<typeof ApplicationResponseSchema>

export const ApplicationSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      state: ObjectStateSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      universal: v.boolean(),
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for Applications'),
)

export type ApplicationSearchCriteria = v.InferOutput<typeof ApplicationSearchCriteriaSchema>

export const ApplicationSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: ApplicationSearchCriteriaSchema, expand: v.array(v.string()) })),
  v.description('Search request for Applications'),
)

export type ApplicationSearchRequest = v.InferOutput<typeof ApplicationSearchRequestSchema>

export const ApplicationSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      applications: v.array(ApplicationSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      expandable: v.array(v.string()),
    }),
  ),
  v.description('Application search response'),
)

export type ApplicationSearchResponse = v.InferOutput<typeof ApplicationSearchResponseSchema>

export const AttachmentSchema = v.pipe(
  v.partial(v.object({ attachment: v.file(), mime: v.string(), name: v.string() })),
  v.description('This class is a simple attachment with a byte array, name and MIME type.'),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const AttestationConveyancePreferenceSchema = v.pipe(
  v.picklist(['none', 'indirect', 'direct', 'enterprise']),
  v.description(
    'Used to communicate whether and how authenticator attestation should be delivered to the Relying Party',
  ),
)

export type AttestationConveyancePreference = v.InferOutput<
  typeof AttestationConveyancePreferenceSchema
>

export const AttestationTypeSchema = v.pipe(
  v.picklist(['basic', 'self', 'attestationCa', 'anonymizationCa', 'none']),
  v.description(
    'Used to indicate what type of attestation was included in the authenticator response for a given WebAuthn credential at the time it was created',
  ),
)

export type AttestationType = v.InferOutput<typeof AttestationTypeSchema>

export const AuditLogSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      insertInstant: ZonedDateTimeSchema,
      insertUser: v.string(),
      message: v.string(),
      newValue: v.object({}),
      oldValue: v.object({}),
      reason: v.string(),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description('An audit log.'),
)

export type AuditLog = v.InferOutput<typeof AuditLogSchema>

export const DeleteConfigurationSchema = v.partial(
  v.object({ numberOfDaysToRetain: v.pipe(v.number(), v.integer()), enabled: v.boolean() }),
)

export type DeleteConfiguration = v.InferOutput<typeof DeleteConfigurationSchema>

export const AuditLogConfigurationSchema = v.partial(
  v.object({ delete: DeleteConfigurationSchema }),
)

export type AuditLogConfiguration = v.InferOutput<typeof AuditLogConfigurationSchema>

export const EventTypeSchema = v.pipe(
  v.picklist([
    'JWTPublicKeyUpdate',
    'JWTRefreshTokenRevoke',
    'JWTRefresh',
    'AuditLogCreate',
    'EventLogCreate',
    'KickstartSuccess',
    'GroupCreate',
    'GroupCreateComplete',
    'GroupDelete',
    'GroupDeleteComplete',
    'GroupMemberAdd',
    'GroupMemberAddComplete',
    'GroupMemberRemove',
    'GroupMemberRemoveComplete',
    'GroupMemberUpdate',
    'GroupMemberUpdateComplete',
    'GroupUpdate',
    'GroupUpdateComplete',
    'UserAction',
    'UserBulkCreate',
    'UserCreate',
    'UserCreateComplete',
    'UserDeactivate',
    'UserDelete',
    'UserDeleteComplete',
    'UserEmailUpdate',
    'UserEmailVerified',
    'UserIdentityProviderLink',
    'UserIdentityProviderUnlink',
    'UserLoginIdDuplicateOnCreate',
    'UserLoginIdDuplicateOnUpdate',
    'UserLoginFailed',
    'UserLoginNewDevice',
    'UserLoginSuccess',
    'UserLoginSuspicious',
    'UserTwoFactorChallenge',
    'UserPasswordBreach',
    'UserPasswordResetSend',
    'UserPasswordResetStart',
    'UserPasswordResetSuccess',
    'UserPasswordUpdate',
    'UserReactivate',
    'UserRegistrationCreate',
    'UserRegistrationCreateComplete',
    'UserRegistrationDelete',
    'UserRegistrationDeleteComplete',
    'UserRegistrationUpdate',
    'UserRegistrationUpdateComplete',
    'UserRegistrationVerified',
    'UserTwoFactorMethodAdd',
    'UserTwoFactorMethodRemove',
    'UserUpdate',
    'UserUpdateComplete',
    'Test',
    'UserIdentityVerified',
    'UserIdentityUpdate',
    'UserTwoFactorFailedAttempt',
    'UserTwoFactorSuccess',
    'EntityCreate',
    'EntityCreateComplete',
    'EntityDelete',
    'EntityDeleteComplete',
    'EntityUpdate',
    'EntityUpdateComplete',
    'TokenExchange',
    'TokenExchangeComplete',
    'CimdRegistrationSuccess',
    'CimdRegistrationFailed',
  ]),
  v.description('Models the event types that FusionAuth produces.'),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const AuditLogCreateEventSchema = v.pipe(
  v.partial(
    v.object({
      auditLog: AuditLogSchema,
      createInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      info: EventInfoSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: EventTypeSchema,
    }),
  ),
  v.description('Event to indicate an audit log was created.'),
)

export type AuditLogCreateEvent = v.InferOutput<typeof AuditLogCreateEventSchema>

export const AuditLogSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      end: ZonedDateTimeSchema,
      message: v.string(),
      newValue: v.string(),
      oldValue: v.string(),
      reason: v.string(),
      start: ZonedDateTimeSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      user: v.string(),
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description(''),
)

export type AuditLogSearchCriteria = v.InferOutput<typeof AuditLogSearchCriteriaSchema>

export const ZoneIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^w+\/w+$/)),
  v.description('Timezone Identifier'),
  v.metadata({ examples: ['America/Denver'] }),
)

export type ZoneId = v.InferOutput<typeof ZoneIdSchema>

export const AuditLogExportRequestSchema = v.pipe(
  v.partial(
    v.object({
      criteria: AuditLogSearchCriteriaSchema,
      dateTimeSecondsFormat: v.string(),
      zoneId: ZoneIdSchema,
    }),
  ),
  v.description(''),
)

export type AuditLogExportRequest = v.InferOutput<typeof AuditLogExportRequestSchema>

export const AuditLogRequestSchema = v.pipe(
  v.partial(v.object({ auditLog: AuditLogSchema, eventInfo: EventInfoSchema })),
  v.description(''),
)

export type AuditLogRequest = v.InferOutput<typeof AuditLogRequestSchema>

export const AuditLogResponseSchema = v.pipe(
  v.partial(v.object({ auditLog: AuditLogSchema })),
  v.description('Audit log response.'),
)

export type AuditLogResponse = v.InferOutput<typeof AuditLogResponseSchema>

export const AuditLogSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: AuditLogSearchCriteriaSchema })),
  v.description(''),
)

export type AuditLogSearchRequest = v.InferOutput<typeof AuditLogSearchRequestSchema>

export const AuditLogSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      auditLogs: v.array(AuditLogSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Audit log response.'),
)

export type AuditLogSearchResponse = v.InferOutput<typeof AuditLogSearchResponseSchema>

export const AuthenticationThreatsSchema = v.pipe(
  v.picklist([
    'BotDetected',
    'BlocklistedIp',
    'DormantAccount',
    'DormantPassword',
    'ImpossibleTravel',
    'RecentIdentityChange',
    'RecentPasswordChange',
    'SuspiciousUserAgent',
    'UnrecognizedDevice',
    'UntrustedDevice',
  ]),
  v.description(''),
)

export type AuthenticationThreats = v.InferOutput<typeof AuthenticationThreatsSchema>

export const AuthenticatorAttachmentSchema = v.pipe(
  v.picklist(['platform', 'crossPlatform']),
  v.description(
    'Describes the <a href="https:www.w3.orgTRwebauthn-2#authenticator-attachment-modality">authenticator attachment modality<a>.',
  ),
)

export type AuthenticatorAttachment = v.InferOutput<typeof AuthenticatorAttachmentSchema>

export const AuthenticatorAttachmentPreferenceSchema = v.pipe(
  v.picklist(['any', 'platform', 'crossPlatform']),
  v.description(
    'Describes the authenticator attachment modality preference for a WebAuthn workflow. See {@link AuthenticatorAttachment}',
  ),
)

export type AuthenticatorAttachmentPreference = v.InferOutput<
  typeof AuthenticatorAttachmentPreferenceSchema
>

export const TOTPAlgorithmSchema = v.picklist(['HmacSHA1', 'HmacSHA256', 'HmacSHA512'])

export type TOTPAlgorithm = v.InferOutput<typeof TOTPAlgorithmSchema>

export const AuthenticatorConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: TOTPAlgorithmSchema,
      codeLength: v.pipe(v.number(), v.integer()),
      timeStep: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description(''),
)

export type AuthenticatorConfiguration = v.InferOutput<typeof AuthenticatorConfigurationSchema>

export const ResidentKeyRequirementSchema = v.pipe(
  v.picklist(['discouraged', 'preferred', 'required']),
  v.description(
    'Describes the Relying Party\'s requirements for <a href="https:www.w3.orgTRwebauthn-2#client-side-discoverable-credential">client-side  discoverable credentials<a> (formerly known as "resident keys")',
  ),
)

export type ResidentKeyRequirement = v.InferOutput<typeof ResidentKeyRequirementSchema>

export const UserVerificationRequirementSchema = v.pipe(
  v.picklist(['required', 'preferred', 'discouraged']),
  v.description(
    'Used to express whether the Relying Party requires <a href="https:www.w3.orgTRwebauthn-2#user-verification">user verification<a> for the  current operation.',
  ),
)

export type UserVerificationRequirement = v.InferOutput<typeof UserVerificationRequirementSchema>

export const AuthenticatorSelectionCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      authenticatorAttachment: AuthenticatorAttachmentSchema,
      requireResidentKey: v.boolean(),
      residentKey: ResidentKeyRequirementSchema,
      userVerification: UserVerificationRequirementSchema,
    }),
  ),
  v.description(
    'Used by the Relying Party to specify their requirements for authenticator attributes. Fields use the deprecated "resident key" terminology to refer  to client-side discoverable credentials to maintain backwards compatibility with WebAuthn Level 1.',
  ),
)

export type AuthenticatorSelectionCriteria = v.InferOutput<
  typeof AuthenticatorSelectionCriteriaSchema
>

export const ConnectorTypeSchema = v.pipe(
  v.picklist(['FusionAuth', 'Generic', 'LDAP']),
  v.description(
    'The types of connectors. This enum is stored as an ordinal on the <code>identities<code> table, order must be maintained.',
  ),
)

export type ConnectorType = v.InferOutput<typeof ConnectorTypeSchema>

export const BaseConnectorConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
      type: ConnectorTypeSchema,
    }),
  ),
  v.description(
    "Do not require a setter for 'type', it is defined by the concrete class and is not mutable",
  ),
)

export type BaseConnectorConfiguration = v.InferOutput<typeof BaseConnectorConfigurationSchema>

export const SortSchema = v.pipe(v.picklist(['asc', 'desc']), v.description(''))

export type Sort = v.InferOutput<typeof SortSchema>

export const SortFieldSchema = v.pipe(
  v.partial(v.object({ missing: v.string(), name: v.string(), order: SortSchema })),
  v.description(''),
)

export type SortField = v.InferOutput<typeof SortFieldSchema>

export const BaseElasticSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      accurateTotal: v.boolean(),
      ids: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      nextResults: v.string(),
      query: v.string(),
      queryString: v.string(),
      sortFields: v.array(SortFieldSchema),
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description(''),
)

export type BaseElasticSearchCriteria = v.InferOutput<typeof BaseElasticSearchCriteriaSchema>

export const EntityJWTConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      accessTokenKeyId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      accessTokenVerificationKeyIds: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      timeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      enabled: v.boolean(),
    }),
  ),
  v.description('JWT Configuration for entities.'),
)

export type EntityJWTConfiguration = v.InferOutput<typeof EntityJWTConfigurationSchema>

export const EntityTypePermissionSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      description: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      isDefault: v.boolean(),
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
    }),
  ),
  v.description(
    'Models a specific entity type permission. This permission can be granted to users or other entities.',
  ),
)

export type EntityTypePermission = v.InferOutput<typeof EntityTypePermissionSchema>

export const EntityTypeSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      jwtConfiguration: EntityJWTConfigurationSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
      permissions: v.array(EntityTypePermissionSchema),
    }),
  ),
  v.description(
    'Models an entity type that has a specific set of permissions. These are global objects and can be used across tenants.',
  ),
)

export type EntityType = v.InferOutput<typeof EntityTypeSchema>

export const EntitySchema = v.pipe(
  v.partial(
    v.object({
      actAsTokenExchangeClient: v.boolean(),
      data: v.record(v.string(), v.object({})),
      clientId: v.string(),
      clientSecret: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
      parentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: EntityTypeSchema,
    }),
  ),
  v.description(
    'Models an entity that a user can be granted permissions to. Or an entity that can be granted permissions to another entity.',
  ),
)

export type Entity = v.InferOutput<typeof EntitySchema>

export const BaseEntityEventSchema = v.pipe(
  v.partial(
    v.object({
      entity: EntitySchema,
      createInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      info: EventInfoSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: EventTypeSchema,
    }),
  ),
  v.description('Base class for all {@link Entity}-related events.'),
)

export type BaseEntityEvent = v.InferOutput<typeof BaseEntityEventSchema>

export const BaseEventSchema = v.pipe(
  v.partial(
    v.object({
      createInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      info: EventInfoSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: EventTypeSchema,
    }),
  ),
  v.description('Base class for all FusionAuth events.'),
)

export type BaseEvent = v.InferOutput<typeof BaseEventSchema>

export const BaseEventRequestSchema = v.pipe(
  v.partial(v.object({ eventInfo: EventInfoSchema })),
  v.description(
    'Base class for requests that can contain event information. This event information is used when sending Webhooks or emails  during the transaction. The caller is responsible for ensuring that the event information is correct.',
  ),
)

export type BaseEventRequest = v.InferOutput<typeof BaseEventRequestSchema>

export const BaseExportRequestSchema = v.pipe(
  v.partial(v.object({ dateTimeSecondsFormat: v.string(), zoneId: ZoneIdSchema })),
  v.description(''),
)

export type BaseExportRequest = v.InferOutput<typeof BaseExportRequestSchema>

export const GroupSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
      roles: v.record(v.string(), v.array(ApplicationRoleSchema)),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(''),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const BaseGroupEventSchema = v.pipe(
  v.partial(
    v.object({
      group: GroupSchema,
      createInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      info: EventInfoSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: EventTypeSchema,
    }),
  ),
  v.description('Base class for all {@link Group} and {@link GroupMember} events.'),
)

export type BaseGroupEvent = v.InferOutput<typeof BaseGroupEventSchema>

export const BaseIdentityProviderApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      createRegistration: v.boolean(),
      enabled: v.boolean(),
    }),
  ),
  v.description(''),
)

export type BaseIdentityProviderApplicationConfiguration = v.InferOutput<
  typeof BaseIdentityProviderApplicationConfigurationSchema
>

export const DeviceInfoSchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      lastAccessedAddress: v.string(),
      lastAccessedInstant: ZonedDateTimeSchema,
      name: v.string(),
      type: v.string(),
    }),
  ),
  v.description(''),
)

export type DeviceInfo = v.InferOutput<typeof DeviceInfoSchema>

export const MetaDataSchema = v.partial(
  v.object({
    data: v.record(v.string(), v.object({})),
    device: DeviceInfoSchema,
    resources: v.array(v.pipe(v.string(), v.url())),
    scopes: v.pipe(
      v.array(v.any()),
      v.check((input) => new Set(input).size === input.length),
    ),
  }),
)

export type MetaData = v.InferOutput<typeof MetaDataSchema>

export const BaseLoginRequestSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      botDetectionScore: v.number(),
      ipAddress: v.string(),
      metaData: MetaDataSchema,
      newDevice: v.boolean(),
      noJWT: v.boolean(),
      eventInfo: EventInfoSchema,
    }),
  ),
  v.description(''),
)

export type BaseLoginRequest = v.InferOutput<typeof BaseLoginRequestSchema>

export const MessengerTypeSchema = v.pipe(
  v.picklist(['Generic', 'Kafka', 'Twilio']),
  v.description(''),
)

export type MessengerType = v.InferOutput<typeof MessengerTypeSchema>

export const BaseMessengerConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      messageTypes: v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
      name: v.string(),
      transport: v.string(),
      type: MessengerTypeSchema,
    }),
  ),
  v.description(
    "Do not require a setter for 'type', it is defined by the concrete class and is not mutable",
  ),
)

export type BaseMessengerConfiguration = v.InferOutput<typeof BaseMessengerConfigurationSchema>

export const BaseSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description(''),
)

export type BaseSearchCriteria = v.InferOutput<typeof BaseSearchCriteriaSchema>

export const LocaleSchema = v.pipe(
  v.string(),
  v.description(
    'A Locale object represents a specific geographical, political, or cultural region.',
  ),
  v.metadata({ examples: ['en_US'] }),
)

export type Locale = v.InferOutput<typeof LocaleSchema>

export const LocalDateSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9][0-9][0-9][0-9]-[0-9][0-9]-[0-9][0-9]$/)),
  v.description('A date without a time-zone in the ISO-8601 calendar system, such as 2007-12-03.'),
  v.metadata({ examples: ['2007-12-03'] }),
)

export type LocalDate = v.InferOutput<typeof LocalDateSchema>

export const TwoFactorMethodSchema = v.pipe(
  v.partial(
    v.object({
      authenticator: AuthenticatorConfigurationSchema,
      email: v.string(),
      id: v.string(),
      lastUsed: v.boolean(),
      method: v.string(),
      mobilePhone: v.string(),
      name: v.string(),
      secret: v.string(),
    }),
  ),
  v.description(''),
)

export type TwoFactorMethod = v.InferOutput<typeof TwoFactorMethodSchema>

export const UserTwoFactorConfigurationSchema = v.pipe(
  v.partial(
    v.object({ methods: v.array(TwoFactorMethodSchema), recoveryCodes: v.array(v.string()) }),
  ),
  v.description(''),
)

export type UserTwoFactorConfiguration = v.InferOutput<typeof UserTwoFactorConfigurationSchema>

export const GroupMemberSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      groupId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description("A User's membership into a Group"),
)

export type GroupMember = v.InferOutput<typeof GroupMemberSchema>

export const ContentStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'PENDING', 'REJECTED']),
  v.description('Status for content like usernames, profile attributes, etc.'),
)

export type ContentStatus = v.InferOutput<typeof ContentStatusSchema>

export const UserRegistrationSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      preferredLanguages: v.array(LocaleSchema),
      tokens: v.record(v.string(), v.string()),
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      authenticationToken: v.string(),
      cleanSpeakId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastLoginInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      roles: v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
      timezone: ZoneIdSchema,
      username: v.string(),
      usernameStatus: ContentStatusSchema,
      verified: v.boolean(),
      verifiedInstant: ZonedDateTimeSchema,
    }),
  ),
  v.description('User registration information for a single application.'),
)

export type UserRegistration = v.InferOutput<typeof UserRegistrationSchema>

export const IdentityTypeSchema = v.pipe(
  v.partial(v.object({ name: v.string() })),
  v.description('Model identity types provided by FusionAuth.'),
)

export type IdentityType = v.InferOutput<typeof IdentityTypeSchema>

export const IdentityVerifiedReasonSchema = v.pipe(
  v.picklist([
    'Skipped',
    'Trusted',
    'Unverifiable',
    'Implicit',
    'Pending',
    'Completed',
    'Disabled',
    'Administrative',
    'Import',
  ]),
  v.description('Models the reason that {@link UserIdentity#verified} was set to true or false.'),
)

export type IdentityVerifiedReason = v.InferOutput<typeof IdentityVerifiedReasonSchema>

export const UserIdentitySchema = v.pipe(
  v.partial(
    v.object({
      displayValue: v.string(),
      insertInstant: ZonedDateTimeSchema,
      lastLoginInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      moderationStatus: ContentStatusSchema,
      primary: v.boolean(),
      type: IdentityTypeSchema,
      value: v.string(),
      verified: v.boolean(),
      verifiedInstant: ZonedDateTimeSchema,
      verifiedReason: IdentityVerifiedReasonSchema,
    }),
  ),
  v.description(''),
)

export type UserIdentity = v.InferOutput<typeof UserIdentitySchema>

export const BreachedPasswordStatusSchema = v.pipe(
  v.picklist(['None', 'ExactMatch', 'SubAddressMatch', 'PasswordOnly', 'CommonPassword']),
  v.description(''),
)

export type BreachedPasswordStatus = v.InferOutput<typeof BreachedPasswordStatusSchema>

export const ChangePasswordReasonSchema = v.pipe(
  v.picklist(['Administrative', 'Breached', 'Expired', 'Validation']),
  v.description(''),
)

export type ChangePasswordReason = v.InferOutput<typeof ChangePasswordReasonSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      preferredLanguages: v.array(LocaleSchema),
      active: v.boolean(),
      birthDate: LocalDateSchema,
      cleanSpeakId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      data: v.record(v.string(), v.object({})),
      email: v.string(),
      expiry: ZonedDateTimeSchema,
      firstName: v.string(),
      fullName: v.string(),
      imageUrl: v.pipe(v.string(), v.url()),
      insertInstant: ZonedDateTimeSchema,
      lastName: v.string(),
      legacyIdentifier: v.string(),
      lastUpdateInstant: ZonedDateTimeSchema,
      middleName: v.string(),
      mobilePhone: v.string(),
      parentEmail: v.string(),
      phoneNumber: v.string(),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      timezone: ZoneIdSchema,
      twoFactor: UserTwoFactorConfigurationSchema,
      memberships: v.array(GroupMemberSchema),
      registrations: v.array(UserRegistrationSchema),
      identities: v.array(UserIdentitySchema),
      breachedPasswordLastCheckedInstant: ZonedDateTimeSchema,
      breachedPasswordStatus: BreachedPasswordStatusSchema,
      connectorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      encryptionScheme: v.string(),
      factor: v.pipe(v.number(), v.integer()),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      lastLoginInstant: ZonedDateTimeSchema,
      password: v.string(),
      passwordChangeReason: ChangePasswordReasonSchema,
      passwordChangeRequired: v.boolean(),
      passwordLastUpdateInstant: ZonedDateTimeSchema,
      salt: v.string(),
      uniqueUsername: v.string(),
      username: v.string(),
      usernameStatus: ContentStatusSchema,
      verified: v.boolean(),
      verifiedInstant: ZonedDateTimeSchema,
    }),
  ),
  v.description(
    'The public, global view of a User. This object contains all global information about the user including birthdate, registration information  preferred languages, global attributes, etc.',
  ),
)

export type User = v.InferOutput<typeof UserSchema>

export const BaseUserEventSchema = v.pipe(
  v.partial(
    v.object({
      user: UserSchema,
      createInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      info: EventInfoSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: EventTypeSchema,
    }),
  ),
  v.description('Base class for all {@link User}-related events.'),
)

export type BaseUserEvent = v.InferOutput<typeof BaseUserEventSchema>

export const BreachActionSchema = v.picklist(['Off', 'RecordOnly', 'NotifyUser', 'RequireChange'])

export type BreachAction = v.InferOutput<typeof BreachActionSchema>

export const BreachMatchModeSchema = v.picklist(['Low', 'Medium', 'High'])

export type BreachMatchMode = v.InferOutput<typeof BreachMatchModeSchema>

export const BreachedPasswordTenantMetricSchema = v.pipe(
  v.partial(
    v.object({
      actionRequired: v.pipe(v.number(), v.integer()),
      matchedCommonPasswordCount: v.pipe(v.number(), v.integer()),
      matchedExactCount: v.pipe(v.number(), v.integer()),
      matchedPasswordCount: v.pipe(v.number(), v.integer()),
      matchedSubAddressCount: v.pipe(v.number(), v.integer()),
      passwordsCheckedCount: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description(''),
)

export type BreachedPasswordTenantMetric = v.InferOutput<typeof BreachedPasswordTenantMetricSchema>

export const HTTPMethodSchema = v.pipe(
  v.picklist(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'OPTIONS', 'PATCH']),
  v.description(''),
)

export type HTTPMethod = v.InferOutput<typeof HTTPMethodSchema>

export const CORSConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      allowCredentials: v.boolean(),
      allowedHeaders: v.array(v.string()),
      allowedMethods: v.array(HTTPMethodSchema),
      allowedOrigins: v.array(v.pipe(v.string(), v.url())),
      debug: v.boolean(),
      exposedHeaders: v.array(v.string()),
      preflightMaxAgeInSeconds: v.pipe(v.number(), v.integer()),
      enabled: v.boolean(),
    }),
  ),
  v.description(''),
)

export type CORSConfiguration = v.InferOutput<typeof CORSConfigurationSchema>

export const CaptchaMethodSchema = v.pipe(
  v.picklist(['GoogleRecaptchaV2', 'GoogleRecaptchaV3', 'HCaptcha', 'HCaptchaEnterprise']),
  v.description(''),
)

export type CaptchaMethod = v.InferOutput<typeof CaptchaMethodSchema>

export const CertificateInformationSchema = v.partial(
  v.object({
    issuer: v.string(),
    md5Fingerprint: v.string(),
    serialNumber: v.string(),
    sha1Fingerprint: v.string(),
    sha1Thumbprint: v.string(),
    sha256Fingerprint: v.string(),
    sha256Thumbprint: v.string(),
    subject: v.string(),
    validFrom: ZonedDateTimeSchema,
    validTo: ZonedDateTimeSchema,
  }),
)

export type CertificateInformation = v.InferOutput<typeof CertificateInformationSchema>

export const ChangePasswordRequestSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      changePasswordId: v.string(),
      currentPassword: v.string(),
      loginId: v.string(),
      loginIdTypes: v.array(v.string()),
      password: v.string(),
      refreshToken: v.string(),
      trustChallenge: v.string(),
      trustToken: v.string(),
      eventInfo: EventInfoSchema,
    }),
  ),
  v.description('Change password request object.'),
)

export type ChangePasswordRequest = v.InferOutput<typeof ChangePasswordRequestSchema>

export const ChangePasswordResponseSchema = v.pipe(
  v.partial(v.object({ oneTimePassword: v.string(), state: v.record(v.string(), v.object({})) })),
  v.description('Change password response object.'),
)

export type ChangePasswordResponse = v.InferOutput<typeof ChangePasswordResponseSchema>

export const CimdClientRegistrationResourceOverrideSchema = v.pipe(
  v.partial(
    v.object({
      providedScopePolicy: ProvidedScopePolicySchema,
      scopes: v.array(ApplicationOAuthScopeSchema),
    }),
  ),
  v.description(
    'Application configuration overrides for one OAuth resource requested by a CIMD client registration.',
  ),
)

export type CimdClientRegistrationResourceOverride = v.InferOutput<
  typeof CimdClientRegistrationResourceOverrideSchema
>

export const CimdClientRegistrationStateSchema = v.pipe(
  v.picklist(['Active', 'Grace', 'Expired']),
  v.description(
    'The computed lifecycle state of a {@link CimdClientRegistration}. Never persisted; derived at read time from  {@code cacheExpirationInstant} and {@code graceExpirationInstant}.',
  ),
)

export type CimdClientRegistrationState = v.InferOutput<typeof CimdClientRegistrationStateSchema>

export const CimdClientRegistrationSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      cacheExpirationInstant: ZonedDateTimeSchema,
      cimdDomainId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clientIdUrl: v.string(),
      clientName: v.string(),
      clientUri: v.string(),
      graceExpirationInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      jwtPopulateLambdaId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      lastUpdateInstant: ZonedDateTimeSchema,
      overridesByResource: v.record(v.string(), CimdClientRegistrationResourceOverrideSchema),
      redirectUris: v.array(v.string()),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      state: CimdClientRegistrationStateSchema,
    }),
  ),
  v.description(
    'A CIMD (Client ID Metadata Document) client registration. Represents one concrete, fetched {@code client_id} URL registered against  a {@link CimdDomain}.',
  ),
)

export type CimdClientRegistration = v.InferOutput<typeof CimdClientRegistrationSchema>

export const CimdClientRegistrationDecisionSchema = v.pipe(
  v.picklist(['ALLOW', 'DENY', 'REVOKE']),
  v.description('The decision returned by a CIMD Client Registration lambda.'),
)

export type CimdClientRegistrationDecision = v.InferOutput<
  typeof CimdClientRegistrationDecisionSchema
>

export const CimdClientRegistrationResponseSchema = v.pipe(
  v.partial(v.object({ registration: CimdClientRegistrationSchema })),
  v.description('CIMD client registration API response object.'),
)

export type CimdClientRegistrationResponse = v.InferOutput<
  typeof CimdClientRegistrationResponseSchema
>

export const CimdClientRegistrationSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      cimdDomainId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clientId: v.string(),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for CIMD client registrations.'),
)

export type CimdClientRegistrationSearchCriteria = v.InferOutput<
  typeof CimdClientRegistrationSearchCriteriaSchema
>

export const CimdClientRegistrationSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: CimdClientRegistrationSearchCriteriaSchema })),
  v.description('Search request for CIMD client registrations.'),
)

export type CimdClientRegistrationSearchRequest = v.InferOutput<
  typeof CimdClientRegistrationSearchRequestSchema
>

export const CimdClientRegistrationSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      registrations: v.array(CimdClientRegistrationSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('CIMD client registration search response.'),
)

export type CimdClientRegistrationSearchResponse = v.InferOutput<
  typeof CimdClientRegistrationSearchResponseSchema
>

export const CimdDomainOAuthScopeSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      defaultConsentDetail: v.string(),
      defaultConsentMessage: v.string(),
      description: v.string(),
      domainId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
      required: v.boolean(),
    }),
  ),
  v.description('A custom OAuth scope for a CIMD domain.'),
)

export type CimdDomainOAuthScope = v.InferOutput<typeof CimdDomainOAuthScopeSchema>

export const CimdDomainSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      allowLocalhostRedirectUris: v.boolean(),
      authorizedResourceUris: v.array(v.pipe(v.string(), v.url())),
      consentMode: OAuthScopeConsentModeSchema,
      debug: v.boolean(),
      domain: v.string(),
      gracePeriodInSeconds: v.pipe(v.number(), v.integer()),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      jwtPopulateLambdaId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      lastUpdateInstant: ZonedDateTimeSchema,
      maxCacheTtlInSeconds: v.pipe(v.number(), v.integer()),
      name: v.string(),
      providedScopePolicy: ProvidedScopePolicySchema,
      registrationLambdaId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      scopes: v.array(CimdDomainOAuthScopeSchema),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(
    'A CIMD (Client ID Metadata Document) domain. Represents one trusted {@code client_id} domain (or the wildcard {@code } for open mode)  within a tenant.',
  ),
)

export type CimdDomain = v.InferOutput<typeof CimdDomainSchema>

export const CimdDomainOAuthScopeRequestSchema = v.pipe(
  v.partial(v.object({ scope: CimdDomainOAuthScopeSchema })),
  v.description('The CIMD domain OAuth scope API request object.'),
)

export type CimdDomainOAuthScopeRequest = v.InferOutput<typeof CimdDomainOAuthScopeRequestSchema>

export const CimdDomainOAuthScopeResponseSchema = v.pipe(
  v.partial(v.object({ scope: CimdDomainOAuthScopeSchema })),
  v.description('The CIMD domain OAuth scope API response object.'),
)

export type CimdDomainOAuthScopeResponse = v.InferOutput<typeof CimdDomainOAuthScopeResponseSchema>

export const CimdDomainRequestSchema = v.pipe(
  v.partial(v.object({ domain: CimdDomainSchema })),
  v.description('CIMD domain API request object.'),
)

export type CimdDomainRequest = v.InferOutput<typeof CimdDomainRequestSchema>

export const CimdDomainResponseSchema = v.pipe(
  v.partial(v.object({ domain: CimdDomainSchema, domains: v.array(CimdDomainSchema) })),
  v.description('CIMD domain API response object.'),
)

export type CimdDomainResponse = v.InferOutput<typeof CimdDomainResponseSchema>

export const CimdDomainSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      domain: v.string(),
      name: v.string(),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for CIMD domains.'),
)

export type CimdDomainSearchCriteria = v.InferOutput<typeof CimdDomainSearchCriteriaSchema>

export const CimdDomainSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: CimdDomainSearchCriteriaSchema })),
  v.description('Search request for CIMD domains.'),
)

export type CimdDomainSearchRequest = v.InferOutput<typeof CimdDomainSearchRequestSchema>

export const CimdDomainSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      domains: v.array(CimdDomainSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('CIMD domain search response.'),
)

export type CimdDomainSearchResponse = v.InferOutput<typeof CimdDomainSearchResponseSchema>

export const CimdRegistrationFailedReasonSchema = v.pipe(
  v.partial(v.object({ code: v.string() })),
  v.description('Information about why a CIMD client registration failed.'),
)

export type CimdRegistrationFailedReason = v.InferOutput<typeof CimdRegistrationFailedReasonSchema>

export const CimdRegistrationFailedEventSchema = v.pipe(
  v.partial(
    v.object({
      cimdDomainId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clientId: v.string(),
      reason: CimdRegistrationFailedReasonSchema,
      resource: v.string(),
      createInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      info: EventInfoSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: EventTypeSchema,
    }),
  ),
  v.description(
    'Models the CIMD Registration Failed Event.  <p>  This event is fired when a CIMD client registration fails. This event cannot be made transactional.',
  ),
)

export type CimdRegistrationFailedEvent = v.InferOutput<typeof CimdRegistrationFailedEventSchema>

export const CimdRegistrationFailedReasonCodeSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Reasons why a CIMD client registration failed.'),
)

export type CimdRegistrationFailedReasonCode = v.InferOutput<
  typeof CimdRegistrationFailedReasonCodeSchema
>

export const CimdRegistrationSuccessEventSchema = v.pipe(
  v.partial(
    v.object({
      cimdClientRegistrationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      cimdDomainId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clientId: v.string(),
      clientName: v.string(),
      resource: v.string(),
      createInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      info: EventInfoSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: EventTypeSchema,
    }),
  ),
  v.description(
    'Models the CIMD Registration Success Event.  <p>  This event is fired when a CIMD client registration succeeds. This event cannot be made transactional.',
  ),
)

export type CimdRegistrationSuccessEvent = v.InferOutput<typeof CimdRegistrationSuccessEventSchema>

export const ClientAuthenticationMethodSchema = v.picklist([
  'none',
  'client_secret_basic',
  'client_secret_post',
])

export type ClientAuthenticationMethod = v.InferOutput<typeof ClientAuthenticationMethodSchema>

export const ClientCredentialsAccessTokenIntrospectRequestSchema = v.pipe(
  v.partial(v.object({ tenantId: v.string(), token: v.string() })),
  v.description(
    'Contains the parameters used to introspect an access token that was obtained via the client credentials grant.',
  ),
)

export type ClientCredentialsAccessTokenIntrospectRequest = v.InferOutput<
  typeof ClientCredentialsAccessTokenIntrospectRequestSchema
>

export const ClientCredentialsGrantRequestSchema = v.pipe(
  v.partial(
    v.object({
      client_id: v.string(),
      client_secret: v.string(),
      grant_type: v.string(),
      scope: v.string(),
      tenantId: v.string(),
    }),
  ),
  v.description(
    'The request object to make a Client Credentials grant request to obtain an access token.',
  ),
)

export type ClientCredentialsGrantRequest = v.InferOutput<
  typeof ClientCredentialsGrantRequestSchema
>

export const ClientMetadataSchema = v.pipe(
  v.partial(
    v.object({
      clientId: v.string(),
      clientIdHost: v.string(),
      clientIdPath: v.string(),
      clientName: v.string(),
      clientUri: v.string(),
      clientUriHost: v.string(),
      clientUriPath: v.string(),
      redirectUris: v.array(v.string()),
    }),
  ),
  v.description(
    "Represents the inbound lambda parameter 'clientMetadata' for CIMD Client Registration lambdas.",
  ),
)

export type ClientMetadata = v.InferOutput<typeof ClientMetadataSchema>

export const ClientRegistrationContextSchema = v.pipe(
  v.partial(
    v.object({
      authenticationThreats: v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
      eventInfo: EventInfoSchema,
      resource: v.string(),
    }),
  ),
  v.description(
    "Represents the inbound lambda parameter 'context' for CIMD Client Registration lambdas.",
  ),
)

export type ClientRegistrationContext = v.InferOutput<typeof ClientRegistrationContextSchema>

export const ClientRegistrationLambdaResultSchema = v.pipe(
  v.partial(
    v.object({
      decision: CimdClientRegistrationDecisionSchema,
      jwtPopulateLambdaId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      providedScopePolicy: ProvidedScopePolicySchema,
      scopes: v.array(CimdDomainOAuthScopeSchema),
      ttlInSeconds: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description(
    "Represents the outbound parameter 'result' for CIMD Client Registration lambdas. The parameter is pre-populated with defaults from the CIMD Domain  configuration",
  ),
)

export type ClientRegistrationLambdaResult = v.InferOutput<
  typeof ClientRegistrationLambdaResultSchema
>

export const ClientRiskSchema = v.pipe(
  v.partial(v.object({ status: v.string() })),
  v.description(
    "Represents the inbound lambda parameter 'clientRisk' inside the 'context' parameter for MFA Required lambdas.",
  ),
)

export type ClientRisk = v.InferOutput<typeof ClientRiskSchema>

export const ClientRiskConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      blocklistedIp: v.boolean(),
      botDetected: v.boolean(),
      dormantAccount: v.boolean(),
      dormantPassword: v.boolean(),
      impossibleTravel: v.boolean(),
      recentIdentityChange: v.boolean(),
      recentPasswordChange: v.boolean(),
      suspiciousUserAgent: v.boolean(),
      unrecognizedDevice: v.boolean(),
      untrustedDevice: v.boolean(),
      enabled: v.boolean(),
    }),
  ),
  v.description(
    'Flags to enable or disable specific risk signals that contribute to the composite client risk calculation.',
  ),
)

export type ClientRiskConfiguration = v.InferOutput<typeof ClientRiskConfigurationSchema>

export const ConnectorLambdaConfigurationSchema = v.partial(
  v.object({
    reconcileId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type ConnectorLambdaConfiguration = v.InferOutput<typeof ConnectorLambdaConfigurationSchema>

export const ConnectorPolicySchema = v.pipe(
  v.partial(
    v.object({
      connectorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      data: v.record(v.string(), v.object({})),
      domains: v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
      migrate: v.boolean(),
    }),
  ),
  v.description(''),
)

export type ConnectorPolicy = v.InferOutput<typeof ConnectorPolicySchema>

export const ConnectorRequestSchema = v.pipe(
  v.partial(v.object({ connector: BaseConnectorConfigurationSchema })),
  v.description(''),
)

export type ConnectorRequest = v.InferOutput<typeof ConnectorRequestSchema>

export const ConnectorResponseSchema = v.pipe(
  v.partial(
    v.object({
      connector: BaseConnectorConfigurationSchema,
      connectors: v.array(BaseConnectorConfigurationSchema),
    }),
  ),
  v.description(''),
)

export type ConnectorResponse = v.InferOutput<typeof ConnectorResponseSchema>

export const LocalizedIntegersSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Models a set of localized Integers that can be stored as JSON.'),
)

export type LocalizedIntegers = v.InferOutput<typeof LocalizedIntegersSchema>

export const EmailPlusSchema = v.partial(
  v.object({
    emailTemplateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    maximumTimeToSendEmailInHours: v.pipe(v.number(), v.integer()),
    minimumTimeToSendEmailInHours: v.pipe(v.number(), v.integer()),
    enabled: v.boolean(),
  }),
)

export type EmailPlus = v.InferOutput<typeof EmailPlusSchema>

export const ConsentSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      consentEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      countryMinimumAgeForSelfConsent: LocalizedIntegersSchema,
      defaultMinimumAgeForSelfConsent: v.pipe(v.number(), v.integer()),
      emailPlus: EmailPlusSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      multipleValuesAllowed: v.boolean(),
      name: v.string(),
      values: v.array(v.string()),
    }),
  ),
  v.description('Models a consent.'),
)

export type Consent = v.InferOutput<typeof ConsentSchema>

export const ConsentRequestSchema = v.pipe(
  v.partial(v.object({ consent: ConsentSchema })),
  v.description('API request for User consent types.'),
)

export type ConsentRequest = v.InferOutput<typeof ConsentRequestSchema>

export const ConsentResponseSchema = v.pipe(
  v.partial(v.object({ consent: ConsentSchema, consents: v.array(ConsentSchema) })),
  v.description('API response for consent.'),
)

export type ConsentResponse = v.InferOutput<typeof ConsentResponseSchema>

export const ConsentSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for Consents'),
)

export type ConsentSearchCriteria = v.InferOutput<typeof ConsentSearchCriteriaSchema>

export const ConsentSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: ConsentSearchCriteriaSchema })),
  v.description('Search request for Consents'),
)

export type ConsentSearchRequest = v.InferOutput<typeof ConsentSearchRequestSchema>

export const ConsentSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      consents: v.array(ConsentSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Consent search response'),
)

export type ConsentSearchResponse = v.InferOutput<typeof ConsentSearchResponseSchema>

export const ConsentStatusSchema = v.pipe(
  v.picklist(['Active', 'Revoked']),
  v.description('Models a consent.'),
)

export type ConsentStatus = v.InferOutput<typeof ConsentStatusSchema>

export const MultiFactorActionSchema = v.pipe(
  v.picklist(['changePassword', 'login', 'stepUp']),
  v.description(
    'Communicate various actionscontexts in which multi-factor authentication can be used.',
  ),
)

export type MultiFactorAction = v.InferOutput<typeof MultiFactorActionSchema>

export const StartInstantSchema = v.partial(
  v.object({
    applications: v.record(v.string(), ZonedDateTimeSchema),
    tenant: ZonedDateTimeSchema,
  }),
)

export type StartInstant = v.InferOutput<typeof StartInstantSchema>

export const TrustSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      attributes: v.record(v.string(), v.string()),
      expirationInstant: ZonedDateTimeSchema,
      id: v.string(),
      insertInstant: ZonedDateTimeSchema,
      startInstants: StartInstantSchema,
      state: v.record(v.string(), v.object({})),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(
    "Represents the inbound lambda parameter 'mfaTrust' inside the 'context' parameter for MFA Required lambdas.",
  ),
)

export type Trust = v.InferOutput<typeof TrustSchema>

export const PoliciesSchema = v.pipe(
  v.partial(
    v.object({
      applicationLoginPolicy: MultiFactorLoginPolicySchema,
      applicationMultiFactorTrustPolicy: ApplicationMultiFactorTrustPolicySchema,
      tenantLoginPolicy: MultiFactorLoginPolicySchema,
    }),
  ),
  v.description("Represents the inbound lambda parameter 'policies' for MFA Required lambdas."),
)

export type Policies = v.InferOutput<typeof PoliciesSchema>

export const ContextSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.string(),
      action: MultiFactorActionSchema,
      application: ApplicationSchema,
      authenticationThreats: v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
      authenticationType: v.string(),
      clientRisk: ClientRiskSchema,
      eventInfo: EventInfoSchema,
      mfaTrust: TrustSchema,
      policies: PoliciesSchema,
    }),
  ),
  v.description("Represents the inbound lambda parameter 'context' for MFA Required lambdas."),
)

export type Context = v.InferOutput<typeof ContextSchema>

export const CoseAlgorithmIdentifierSchema = v.pipe(
  v.picklist(['ES256', 'ES384', 'ES512', 'RS256', 'RS384', 'RS512', 'PS256', 'PS384', 'PS512']),
  v.description(
    'A number identifying a cryptographic algorithm. Values should be registered with the <a  href="https:www.iana.orgassignmentscosecose.xhtml#algorithms">IANA COSE Algorithms registry<a>',
  ),
)

export type CoseAlgorithmIdentifier = v.InferOutput<typeof CoseAlgorithmIdentifierSchema>

export const CoseEllipticCurveSchema = v.pipe(
  v.picklist([
    'Reserved',
    'P256',
    'P384',
    'P521',
    'X25519',
    'X448',
    'Ed25519',
    'Ed448',
    'Secp256k1',
  ]),
  v.description(
    'COSE Elliptic Curve identifier to determine which elliptic curve to use with a given key',
  ),
)

export type CoseEllipticCurve = v.InferOutput<typeof CoseEllipticCurveSchema>

export const CoseKeyTypeSchema = v.pipe(
  v.picklist(['Reserved', 'OKP', 'EC2', 'RSA', 'Symmetric']),
  v.description('COSE key type'),
)

export type CoseKeyType = v.InferOutput<typeof CoseKeyTypeSchema>

export const CountSchema = v.pipe(
  v.partial(
    v.object({ count: v.pipe(v.number(), v.integer()), interval: v.pipe(v.number(), v.integer()) }),
  ),
  v.description(''),
)

export type Count = v.InferOutput<typeof CountSchema>

export const CredentialPropertiesOutputSchema = v.pipe(
  v.partial(v.object({ rk: v.boolean() })),
  v.description('Contains the output for the {@code credProps} extension'),
)

export type CredentialPropertiesOutput = v.InferOutput<typeof CredentialPropertiesOutputSchema>

export const DailyActiveUserReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      dailyActiveUsers: v.array(CountSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Response for the daily active user report.'),
)

export type DailyActiveUserReportResponse = v.InferOutput<
  typeof DailyActiveUserReportResponseSchema
>

export const DenialSchema = v.partial(
  v.object({ error_code: v.string(), error_description: v.string() }),
)

export type Denial = v.InferOutput<typeof DenialSchema>

export const DeviceApprovalRequestSchema = v.pipe(
  v.partial(
    v.object({
      client_id: v.string(),
      client_secret: v.string(),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      token: v.string(),
      user_code: v.string(),
    }),
  ),
  v.description('The request object to approve a device grant.'),
)

export type DeviceApprovalRequest = v.InferOutput<typeof DeviceApprovalRequestSchema>

export const IdentityProviderLinkSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      displayName: v.string(),
      identityProviderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identityProviderName: v.string(),
      identityProviderType: IdentityProviderTypeSchema,
      identityProviderUserId: v.string(),
      insertInstant: ZonedDateTimeSchema,
      lastLoginInstant: ZonedDateTimeSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      token: v.string(),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(''),
)

export type IdentityProviderLink = v.InferOutput<typeof IdentityProviderLinkSchema>

export const DeviceApprovalResponseSchema = v.pipe(
  v.partial(
    v.object({
      deviceGrantStatus: v.string(),
      deviceInfo: DeviceInfoSchema,
      identityProviderLink: IdentityProviderLinkSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(''),
)

export type DeviceApprovalResponse = v.InferOutput<typeof DeviceApprovalResponseSchema>

export const DeviceAuthorizationRequestSchema = v.pipe(
  v.partial(
    v.object({
      client_id: v.string(),
      client_secret: v.string(),
      scope: v.string(),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(''),
)

export type DeviceAuthorizationRequest = v.InferOutput<typeof DeviceAuthorizationRequestSchema>

export const DeviceResponseSchema = v.pipe(
  v.partial(
    v.object({
      device_code: v.string(),
      expires_in: v.pipe(v.number(), v.integer()),
      interval: v.pipe(v.number(), v.integer()),
      user_code: v.string(),
      verification_uri: v.pipe(v.string(), v.url()),
      verification_uri_complete: v.pipe(v.string(), v.url()),
    }),
  ),
  v.description(''),
)

export type DeviceResponse = v.InferOutput<typeof DeviceResponseSchema>

export const DeviceTypeSchema = v.picklist([
  'BROWSER',
  'DESKTOP',
  'LAPTOP',
  'MOBILE',
  'OTHER',
  'SERVER',
  'TABLET',
  'TV',
  'UNKNOWN',
])

export type DeviceType = v.InferOutput<typeof DeviceTypeSchema>

export const PendingIdPLinkSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.string(),
      email: v.string(),
      identityProviderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identityProviderLinks: v.array(IdentityProviderLinkSchema),
      identityProviderName: v.string(),
      identityProviderTenantConfiguration: IdentityProviderTenantConfigurationSchema,
      identityProviderType: IdentityProviderTypeSchema,
      identityProviderUserId: v.string(),
      user: UserSchema,
      username: v.string(),
    }),
  ),
  v.description(''),
)

export type PendingIdPLink = v.InferOutput<typeof PendingIdPLinkSchema>

export const DeviceUserCodeResponseSchema = v.pipe(
  v.partial(
    v.object({
      client_id: v.string(),
      deviceInfo: DeviceInfoSchema,
      expires_in: v.pipe(v.number(), v.integer()),
      pendingIdPLink: PendingIdPLinkSchema,
      scope: v.string(),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      user_code: v.string(),
    }),
  ),
  v.description(''),
)

export type DeviceUserCodeResponse = v.InferOutput<typeof DeviceUserCodeResponseSchema>

export const DisplayableRawLoginSchema = v.pipe(
  v.partial(
    v.object({
      applicationName: v.string(),
      location: LocationSchema,
      loginId: v.string(),
      loginIdType: IdentityTypeSchema,
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      instant: ZonedDateTimeSchema,
      ipAddress: v.string(),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description('A displayable raw login that includes application name and user loginId.'),
)

export type DisplayableRawLogin = v.InferOutput<typeof DisplayableRawLoginSchema>

export const DomainBasedIdentityProviderSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Interface for all identity providers that can be domain based.'),
)

export type DomainBasedIdentityProvider = v.InferOutput<typeof DomainBasedIdentityProviderSchema>

export const EmailAddressSchema = v.pipe(
  v.partial(v.object({ address: v.string(), display: v.string() })),
  v.description('An email address.'),
)

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

export const EmailSchema = v.pipe(
  v.partial(
    v.object({
      attachments: v.array(AttachmentSchema),
      bcc: v.array(EmailAddressSchema),
      cc: v.array(EmailAddressSchema),
      from: EmailAddressSchema,
      html: v.string(),
      replyTo: EmailAddressSchema,
      subject: v.string(),
      text: v.string(),
      to: v.array(EmailAddressSchema),
    }),
  ),
  v.description('This class is an abstraction of a simple email message.'),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const EmailHeaderSchema = v.pipe(
  v.partial(v.object({ name: v.string(), value: v.string() })),
  v.description(''),
)

export type EmailHeader = v.InferOutput<typeof EmailHeaderSchema>

export const EmailSecurityTypeSchema = v.picklist(['NONE', 'SSL', 'TLS'])

export type EmailSecurityType = v.InferOutput<typeof EmailSecurityTypeSchema>

export const EmailUnverifiedOptionsSchema = v.pipe(
  v.partial(
    v.object({ allowEmailChangeWhenGated: v.boolean(), behavior: UnverifiedBehaviorSchema }),
  ),
  v.description(''),
)

export type EmailUnverifiedOptions = v.InferOutput<typeof EmailUnverifiedOptionsSchema>

export const EmailConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      additionalHeaders: v.array(EmailHeaderSchema),
      adminTwoFactorMethodRemoveEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      debug: v.boolean(),
      defaultFromEmail: v.string(),
      defaultFromName: v.string(),
      emailUpdateEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      emailVerifiedEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      forgotPasswordEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      host: v.string(),
      implicitEmailVerificationAllowed: v.boolean(),
      loginIdInUseOnCreateEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      loginIdInUseOnUpdateEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      loginNewDeviceEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      loginSuspiciousEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      password: v.string(),
      passwordResetSuccessEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      passwordUpdateEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      passwordlessEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      port: v.pipe(v.number(), v.integer()),
      properties: v.string(),
      security: EmailSecurityTypeSchema,
      setPasswordEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      twoFactorMethodAddEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      twoFactorMethodRemoveEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      unverified: EmailUnverifiedOptionsSchema,
      username: v.string(),
      verificationEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      verificationStrategy: VerificationStrategySchema,
      verifyEmail: v.boolean(),
      verifyEmailWhenChanged: v.boolean(),
    }),
  ),
  v.description(''),
)

export type EmailConfiguration = v.InferOutput<typeof EmailConfigurationSchema>

export const LocalizedStringsSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Models a set of localized Strings that can be stored as JSON.'),
)

export type LocalizedStrings = v.InferOutput<typeof LocalizedStringsSchema>

export const EmailTemplateSchema = v.pipe(
  v.partial(
    v.object({
      defaultFromName: v.string(),
      defaultHtmlTemplate: v.string(),
      defaultSubject: v.string(),
      defaultTextTemplate: v.string(),
      fromEmail: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      localizedFromNames: LocalizedStringsSchema,
      localizedHtmlTemplates: LocalizedStringsSchema,
      localizedSubjects: LocalizedStringsSchema,
      localizedTextTemplates: LocalizedStringsSchema,
      name: v.string(),
    }),
  ),
  v.description('Stores an email template used to send emails to users.'),
)

export type EmailTemplate = v.InferOutput<typeof EmailTemplateSchema>

export const EmailTemplateErrorsSchema = v.partial(
  v.object({
    parseErrors: v.record(v.string(), v.string()),
    renderErrors: v.record(v.string(), v.string()),
  }),
)

export type EmailTemplateErrors = v.InferOutput<typeof EmailTemplateErrorsSchema>

export const EmailTemplateRequestSchema = v.pipe(
  v.partial(v.object({ emailTemplate: EmailTemplateSchema })),
  v.description('Email template request.'),
)

export type EmailTemplateRequest = v.InferOutput<typeof EmailTemplateRequestSchema>

export const EmailTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({ emailTemplate: EmailTemplateSchema, emailTemplates: v.array(EmailTemplateSchema) }),
  ),
  v.description('Email template response.'),
)

export type EmailTemplateResponse = v.InferOutput<typeof EmailTemplateResponseSchema>

export const EmailTemplateSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for Email templates'),
)

export type EmailTemplateSearchCriteria = v.InferOutput<typeof EmailTemplateSearchCriteriaSchema>

export const EmailTemplateSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: EmailTemplateSearchCriteriaSchema })),
  v.description('Search request for email templates'),
)

export type EmailTemplateSearchRequest = v.InferOutput<typeof EmailTemplateSearchRequestSchema>

export const EmailTemplateSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      emailTemplates: v.array(EmailTemplateSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Email template search response'),
)

export type EmailTemplateSearchResponse = v.InferOutput<typeof EmailTemplateSearchResponseSchema>

export const EnableableSchema = v.pipe(
  v.partial(v.object({ enabled: v.boolean() })),
  v.description('Something that can be enabled and thus also disabled.'),
)

export type Enableable = v.InferOutput<typeof EnableableSchema>

export const EntityCreateCompleteEventSchema = v.pipe(
  v.partial(v.object({ entity: EntitySchema })),
  v.description(
    'Models the Entity Create Complete Event.  <p>  This is different than the entity.create event in that it will be sent after the entity has been created. This event cannot be made  transactional.',
  ),
)

export type EntityCreateCompleteEvent = v.InferOutput<typeof EntityCreateCompleteEventSchema>

export const EntityCreateEventSchema = v.pipe(
  v.partial(v.object({ entity: EntitySchema })),
  v.description('Models the Entity Create Event.'),
)

export type EntityCreateEvent = v.InferOutput<typeof EntityCreateEventSchema>

export const EntityDeleteCompleteEventSchema = v.pipe(
  v.partial(v.object({ entity: EntitySchema })),
  v.description(
    'Models the Entity Delete Complete Event.  <p>  This is different than the entity.delete event in that it will be sent after the entity has been deleted. This event cannot be made  transactional.',
  ),
)

export type EntityDeleteCompleteEvent = v.InferOutput<typeof EntityDeleteCompleteEventSchema>

export const EntityDeleteEventSchema = v.pipe(
  v.partial(v.object({ entity: EntitySchema })),
  v.description('Models the Entity Delete Event.'),
)

export type EntityDeleteEvent = v.InferOutput<typeof EntityDeleteEventSchema>

export const EntityGrantSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      entity: EntitySchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      permissions: v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
      recipientEntityId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description('A grant for an entity to a user or another entity.'),
)

export type EntityGrant = v.InferOutput<typeof EntityGrantSchema>

export const EntityGrantRequestSchema = v.pipe(
  v.partial(v.object({ grant: EntityGrantSchema })),
  v.description('Entity grant API request object.'),
)

export type EntityGrantRequest = v.InferOutput<typeof EntityGrantRequestSchema>

export const EntityGrantResponseSchema = v.pipe(
  v.partial(v.object({ grants: v.array(EntityGrantSchema), grant: EntityGrantSchema })),
  v.description('Entity grant API response object.'),
)

export type EntityGrantResponse = v.InferOutput<typeof EntityGrantResponseSchema>

export const EntityGrantSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      entityId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.string(),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for entity grants.'),
)

export type EntityGrantSearchCriteria = v.InferOutput<typeof EntityGrantSearchCriteriaSchema>

export const EntityGrantSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: EntityGrantSearchCriteriaSchema })),
  v.description('Search request for entity grants.'),
)

export type EntityGrantSearchRequest = v.InferOutput<typeof EntityGrantSearchRequestSchema>

export const EntityGrantSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      grants: v.array(EntityGrantSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Search request for entity grants.'),
)

export type EntityGrantSearchResponse = v.InferOutput<typeof EntityGrantSearchResponseSchema>

export const EntityRequestSchema = v.pipe(
  v.partial(v.object({ entity: EntitySchema })),
  v.description('Entity API request object.'),
)

export type EntityRequest = v.InferOutput<typeof EntityRequestSchema>

export const EntityResponseSchema = v.pipe(
  v.partial(v.object({ entity: EntitySchema })),
  v.description('Entity API response object.'),
)

export type EntityResponse = v.InferOutput<typeof EntityResponseSchema>

export const EntitySearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      accurateTotal: v.boolean(),
      ids: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      nextResults: v.string(),
      query: v.string(),
      queryString: v.string(),
      sortFields: v.array(SortFieldSchema),
    }),
  ),
  v.description(
    'This class is the entity query. It provides a build pattern as well as public fields for use on forms and in actions.',
  ),
)

export type EntitySearchCriteria = v.InferOutput<typeof EntitySearchCriteriaSchema>

export const EntitySearchRequestSchema = v.pipe(
  v.partial(v.object({ search: EntitySearchCriteriaSchema })),
  v.description('Search request for entities'),
)

export type EntitySearchRequest = v.InferOutput<typeof EntitySearchRequestSchema>

export const EntitySearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      entities: v.array(EntitySchema),
      nextResults: v.string(),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Search request for entities'),
)

export type EntitySearchResponse = v.InferOutput<typeof EntitySearchResponseSchema>

export const EntityTypeRequestSchema = v.pipe(
  v.partial(v.object({ entityType: EntityTypeSchema, permission: EntityTypePermissionSchema })),
  v.description('Entity Type API request object.'),
)

export type EntityTypeRequest = v.InferOutput<typeof EntityTypeRequestSchema>

export const EntityTypeResponseSchema = v.pipe(
  v.partial(
    v.object({
      entityType: EntityTypeSchema,
      entityTypes: v.array(EntityTypeSchema),
      permission: EntityTypePermissionSchema,
    }),
  ),
  v.description('Entity Type API response object.'),
)

export type EntityTypeResponse = v.InferOutput<typeof EntityTypeResponseSchema>

export const EntityTypeSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for entity types.'),
)

export type EntityTypeSearchCriteria = v.InferOutput<typeof EntityTypeSearchCriteriaSchema>

export const EntityTypeSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: EntityTypeSearchCriteriaSchema })),
  v.description('Search request for entity types.'),
)

export type EntityTypeSearchRequest = v.InferOutput<typeof EntityTypeSearchRequestSchema>

export const EntityTypeSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      entityTypes: v.array(EntityTypeSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Search response for entity types.'),
)

export type EntityTypeSearchResponse = v.InferOutput<typeof EntityTypeSearchResponseSchema>

export const EntityUpdateCompleteEventSchema = v.pipe(
  v.partial(v.object({ original: EntitySchema, entity: EntitySchema })),
  v.description(
    'Models the Entity Update Complete Event.  <p>  This is different than the entity.update event in that it will be sent after the entity has been updated. This event cannot be made  transactional.',
  ),
)

export type EntityUpdateCompleteEvent = v.InferOutput<typeof EntityUpdateCompleteEventSchema>

export const EntityUpdateEventSchema = v.pipe(
  v.partial(v.object({ original: EntitySchema, entity: EntitySchema })),
  v.description('Models the Entity Update Event.'),
)

export type EntityUpdateEvent = v.InferOutput<typeof EntityUpdateEventSchema>

export const EpicGamesApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      buttonText: v.string(),
      client_id: v.string(),
      client_secret: v.string(),
      scope: v.string(),
      data: v.record(v.string(), v.object({})),
      createRegistration: v.boolean(),
    }),
  ),
  v.description(''),
)

export type EpicGamesApplicationConfiguration = v.InferOutput<
  typeof EpicGamesApplicationConfigurationSchema
>

export const EpicGamesIdentityProviderSchema = v.pipe(
  v.partial(
    v.object({
      buttonText: v.string(),
      client_id: v.string(),
      client_secret: v.string(),
      scope: v.string(),
      data: v.record(v.string(), v.object({})),
      applicationConfiguration: v.record(v.string(), EpicGamesApplicationConfigurationSchema),
      attributeMappings: v.record(v.string(), v.string()),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lambdaConfiguration: ProviderLambdaConfigurationSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      linkingStrategy: IdentityProviderLinkingStrategySchema,
      name: v.string(),
      source: v.string(),
      tenantConfiguration: v.record(v.string(), IdentityProviderTenantConfigurationSchema),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: IdentityProviderTypeSchema,
    }),
  ),
  v.description('Epic gaming login provider.'),
)

export type EpicGamesIdentityProvider = v.InferOutput<typeof EpicGamesIdentityProviderSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({ code: v.string(), data: v.record(v.string(), v.object({})), message: v.string() }),
  ),
  v.description('Defines an error.'),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorsSchema = v.pipe(
  v.partial(
    v.object({
      fieldErrors: v.record(v.string(), v.array(ErrorSchema)),
      generalErrors: v.array(ErrorSchema),
    }),
  ),
  v.description(
    'Standard error domain object that can also be used as the response from an API call.',
  ),
)

export type Errors = v.InferOutput<typeof ErrorsSchema>

export const TransactionTypeSchema = v.pipe(
  v.picklist(['None', 'Any', 'SimpleMajority', 'SuperMajority', 'AbsoluteMajority']),
  v.description('The transaction types for Webhooks and other event systems within FusionAuth.'),
)

export type TransactionType = v.InferOutput<typeof TransactionTypeSchema>

export const EventConfigurationDataSchema = v.partial(
  v.object({ transactionType: TransactionTypeSchema, enabled: v.boolean() }),
)

export type EventConfigurationData = v.InferOutput<typeof EventConfigurationDataSchema>

export const EventConfigurationSchema = v.pipe(
  v.partial(v.object({ events: v.record(v.string(), EventConfigurationDataSchema) })),
  v.description(''),
)

export type EventConfiguration = v.InferOutput<typeof EventConfigurationSchema>

export const EventLogTypeSchema = v.pipe(
  v.picklist(['Information', 'Debug', 'Error']),
  v.description('Event Log Type'),
)

export type EventLogType = v.InferOutput<typeof EventLogTypeSchema>

export const EventLogSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      insertInstant: ZonedDateTimeSchema,
      message: v.string(),
      type: EventLogTypeSchema,
    }),
  ),
  v.description(
    'Event log used internally by FusionAuth to help developers debug hooks, Webhooks, email templates, etc.',
  ),
)

export type EventLog = v.InferOutput<typeof EventLogSchema>

export const EventLogConfigurationSchema = v.partial(
  v.object({ numberToRetain: v.pipe(v.number(), v.integer()) }),
)

export type EventLogConfiguration = v.InferOutput<typeof EventLogConfigurationSchema>

export const EventLogCreateEventSchema = v.pipe(
  v.partial(
    v.object({
      eventLog: EventLogSchema,
      createInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      info: EventInfoSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: EventTypeSchema,
    }),
  ),
  v.description('An Event "event" to indicate an event log was created.'),
)

export type EventLogCreateEvent = v.InferOutput<typeof EventLogCreateEventSchema>

export const EventLogResponseSchema = v.pipe(
  v.partial(v.object({ eventLog: EventLogSchema })),
  v.description('Event log response.'),
)

export type EventLogResponse = v.InferOutput<typeof EventLogResponseSchema>

export const EventLogSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      end: ZonedDateTimeSchema,
      message: v.string(),
      start: ZonedDateTimeSchema,
      type: EventLogTypeSchema,
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for the event log.'),
)

export type EventLogSearchCriteria = v.InferOutput<typeof EventLogSearchCriteriaSchema>

export const EventLogSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: EventLogSearchCriteriaSchema })),
  v.description(''),
)

export type EventLogSearchRequest = v.InferOutput<typeof EventLogSearchRequestSchema>

export const EventLogSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      eventLogs: v.array(EventLogSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Event log response.'),
)

export type EventLogSearchResponse = v.InferOutput<typeof EventLogSearchResponseSchema>

export const EventRequestSchema = v.pipe(
  v.partial(v.object({ event: BaseEventSchema })),
  v.description(
    'Container for the event information. This is the JSON that is sent from FusionAuth to webhooks.',
  ),
)

export type EventRequest = v.InferOutput<typeof EventRequestSchema>

export const ExistingUserStrategySchema = v.pipe(
  v.picklist(['mustExist', 'mustNotExist']),
  v.description(
    'Represent the various statesexpectations of a user in the context of starting verification',
  ),
)

export type ExistingUserStrategy = v.InferOutput<typeof ExistingUserStrategySchema>

export const ExpandableRequestSchema = v.pipe(
  v.partial(v.object({ expand: v.array(v.string()) })),
  v.description('An expandable API request.'),
)

export type ExpandableRequest = v.InferOutput<typeof ExpandableRequestSchema>

export const ExpandableResponseSchema = v.pipe(
  v.partial(v.object({ expandable: v.array(v.string()) })),
  v.description('An expandable API response.'),
)

export type ExpandableResponse = v.InferOutput<typeof ExpandableResponseSchema>

export const ExpiryUnitSchema = v.pipe(
  v.picklist(['MINUTES', 'HOURS', 'DAYS', 'WEEKS', 'MONTHS', 'YEARS']),
  v.description(''),
)

export type ExpiryUnit = v.InferOutput<typeof ExpiryUnitSchema>

export const SecureGeneratorTypeSchema = v.pipe(
  v.picklist(['randomDigits', 'randomBytes', 'randomAlpha', 'randomAlphaNumeric']),
  v.description(''),
)

export type SecureGeneratorType = v.InferOutput<typeof SecureGeneratorTypeSchema>

export const SecureGeneratorConfigurationSchema = v.pipe(
  v.partial(v.object({ length: v.pipe(v.number(), v.integer()), type: SecureGeneratorTypeSchema })),
  v.description(''),
)

export type SecureGeneratorConfiguration = v.InferOutput<typeof SecureGeneratorConfigurationSchema>

export const ExternalIdentifierConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      authorizationGrantIdTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      changePasswordIdGenerator: SecureGeneratorConfigurationSchema,
      changePasswordIdTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      deviceCodeTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      deviceUserCodeIdGenerator: SecureGeneratorConfigurationSchema,
      emailVerificationIdGenerator: SecureGeneratorConfigurationSchema,
      emailVerificationIdTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      emailVerificationOneTimeCodeGenerator: SecureGeneratorConfigurationSchema,
      externalAuthenticationIdTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      identityProviderConnectionTestTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      loginIntentTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      oneTimePasswordTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      passwordlessLoginGenerator: SecureGeneratorConfigurationSchema,
      passwordlessLoginOneTimeCodeGenerator: SecureGeneratorConfigurationSchema,
      passwordlessLoginTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      pendingAccountLinkTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      phoneVerificationIdGenerator: SecureGeneratorConfigurationSchema,
      phoneVerificationIdTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      phoneVerificationOneTimeCodeGenerator: SecureGeneratorConfigurationSchema,
      registrationVerificationIdGenerator: SecureGeneratorConfigurationSchema,
      registrationVerificationIdTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      registrationVerificationOneTimeCodeGenerator: SecureGeneratorConfigurationSchema,
      rememberOAuthScopeConsentChoiceTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      samlv2AuthNRequestIdTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      setupPasswordIdGenerator: SecureGeneratorConfigurationSchema,
      setupPasswordIdTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      trustTokenTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      twoFactorIdTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      twoFactorOneTimeCodeIdGenerator: SecureGeneratorConfigurationSchema,
      twoFactorOneTimeCodeIdTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      twoFactorTrustIdTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      webAuthnAuthenticationChallengeTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      webAuthnRegistrationChallengeTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description(''),
)

export type ExternalIdentifierConfiguration = v.InferOutput<
  typeof ExternalIdentifierConfigurationSchema
>

export const ExternalJWTApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({ data: v.record(v.string(), v.object({})), createRegistration: v.boolean() }),
  ),
  v.description(''),
)

export type ExternalJWTApplicationConfiguration = v.InferOutput<
  typeof ExternalJWTApplicationConfigurationSchema
>

export const IdentityProviderOauth2ConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      authorization_endpoint: v.pipe(v.string(), v.url()),
      clientAuthenticationMethod: ClientAuthenticationMethodSchema,
      client_id: v.string(),
      client_secret: v.string(),
      emailClaim: v.string(),
      emailVerifiedClaim: v.string(),
      issuer: v.pipe(v.string(), v.url()),
      scope: v.string(),
      token_endpoint: v.pipe(v.string(), v.url()),
      uniqueIdClaim: v.string(),
      userinfo_endpoint: v.pipe(v.string(), v.url()),
      usernameClaim: v.string(),
    }),
  ),
  v.description(''),
)

export type IdentityProviderOauth2Configuration = v.InferOutput<
  typeof IdentityProviderOauth2ConfigurationSchema
>

export const ExternalJWTIdentityProviderSchema = v.pipe(
  v.partial(
    v.object({
      claimMap: v.record(v.string(), v.string()),
      domains: v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
      defaultKeyId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      verificationKeyIds: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      headerKeyParameter: v.string(),
      oauth2: IdentityProviderOauth2ConfigurationSchema,
      uniqueIdentityClaim: v.string(),
      data: v.record(v.string(), v.object({})),
      applicationConfiguration: v.record(v.string(), ExternalJWTApplicationConfigurationSchema),
      attributeMappings: v.record(v.string(), v.string()),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lambdaConfiguration: ProviderLambdaConfigurationSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      linkingStrategy: IdentityProviderLinkingStrategySchema,
      name: v.string(),
      source: v.string(),
      tenantConfiguration: v.record(v.string(), IdentityProviderTenantConfigurationSchema),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: IdentityProviderTypeSchema,
    }),
  ),
  v.description('External JWT-only identity provider.'),
)

export type ExternalJWTIdentityProvider = v.InferOutput<typeof ExternalJWTIdentityProviderSchema>

export const FIPSSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Determines if FusionAuth is in FIPS mode based on the system property <code>fusionauth.fips.enabled<code>. This can only be enabled once and  should be enabled when the VM starts or as close to that point as possible.  <p>  Once this has been enabled, it cannot be disabled.  <p>  This also provides some helpers for FIPS things such as password length requirements.',
  ),
)

export type FIPS = v.InferOutput<typeof FIPSSchema>

export const IdentityProviderLoginMethodSchema = v.pipe(
  v.picklist(['UsePopup', 'UseRedirect', 'UseVendorJavaScript']),
  v.description(''),
)

export type IdentityProviderLoginMethod = v.InferOutput<typeof IdentityProviderLoginMethodSchema>

export const FacebookApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.string(),
      buttonText: v.string(),
      client_secret: v.string(),
      fields: v.string(),
      loginMethod: IdentityProviderLoginMethodSchema,
      permissions: v.string(),
      data: v.record(v.string(), v.object({})),
      createRegistration: v.boolean(),
    }),
  ),
  v.description(''),
)

export type FacebookApplicationConfiguration = v.InferOutput<
  typeof FacebookApplicationConfigurationSchema
>

export const FacebookIdentityProviderSchema = v.pipe(
  v.partial(
    v.object({
      appId: v.string(),
      buttonText: v.string(),
      client_secret: v.string(),
      fields: v.string(),
      loginMethod: IdentityProviderLoginMethodSchema,
      permissions: v.string(),
      data: v.record(v.string(), v.object({})),
      applicationConfiguration: v.record(v.string(), FacebookApplicationConfigurationSchema),
      attributeMappings: v.record(v.string(), v.string()),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lambdaConfiguration: ProviderLambdaConfigurationSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      linkingStrategy: IdentityProviderLinkingStrategySchema,
      name: v.string(),
      source: v.string(),
      tenantConfiguration: v.record(v.string(), IdentityProviderTenantConfigurationSchema),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: IdentityProviderTypeSchema,
    }),
  ),
  v.description('Facebook social login provider.'),
)

export type FacebookIdentityProvider = v.InferOutput<typeof FacebookIdentityProviderSchema>

export const FailedAuthenticationActionCancelPolicySchema = v.pipe(
  v.partial(v.object({ onPasswordReset: v.boolean() })),
  v.description(
    'A policy to configure if and when the user-action is canceled prior to the expiration of the action.',
  ),
)

export type FailedAuthenticationActionCancelPolicy = v.InferOutput<
  typeof FailedAuthenticationActionCancelPolicySchema
>

export const FailedAuthenticationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      actionCancelPolicy: FailedAuthenticationActionCancelPolicySchema,
      actionDuration: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      actionDurationUnit: ExpiryUnitSchema,
      emailUser: v.boolean(),
      resetCountInSeconds: v.pipe(v.number(), v.integer()),
      tooManyAttempts: v.pipe(v.number(), v.integer()),
      userActionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(
    'Configuration for the behavior of failed login attempts. This helps us protect against brute force password attacks.',
  ),
)

export type FailedAuthenticationConfiguration = v.InferOutput<
  typeof FailedAuthenticationConfigurationSchema
>

export const FamilyRoleSchema = v.picklist(['Child', 'Teen', 'Adult'])

export type FamilyRole = v.InferOutput<typeof FamilyRoleSchema>

export const FamilyMemberSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      owner: v.boolean(),
      role: FamilyRoleSchema,
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description('Models a single family member.'),
)

export type FamilyMember = v.InferOutput<typeof FamilyMemberSchema>

export const FamilySchema = v.pipe(
  v.partial(
    v.object({
      members: v.array(FamilyMemberSchema),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
    }),
  ),
  v.description('Models a family grouping of users.'),
)

export type Family = v.InferOutput<typeof FamilySchema>

export const FamilyConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      allowChildRegistrations: v.boolean(),
      confirmChildEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      deleteOrphanedAccounts: v.boolean(),
      deleteOrphanedAccountsDays: v.pipe(v.number(), v.integer()),
      familyRequestEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      maximumChildAge: v.pipe(v.number(), v.integer()),
      minimumOwnerAge: v.pipe(v.number(), v.integer()),
      parentEmailRequired: v.boolean(),
      parentRegistrationEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      enabled: v.boolean(),
    }),
  ),
  v.description(''),
)

export type FamilyConfiguration = v.InferOutput<typeof FamilyConfigurationSchema>

export const FamilyEmailRequestSchema = v.pipe(
  v.partial(v.object({ parentEmail: v.string() })),
  v.description("API request for sending out family requests to parent's."),
)

export type FamilyEmailRequest = v.InferOutput<typeof FamilyEmailRequestSchema>

export const FamilyRequestSchema = v.pipe(
  v.partial(v.object({ familyMember: FamilyMemberSchema })),
  v.description('API request for managing families and members.'),
)

export type FamilyRequest = v.InferOutput<typeof FamilyRequestSchema>

export const FamilyResponseSchema = v.pipe(
  v.partial(v.object({ families: v.array(FamilySchema), family: FamilySchema })),
  v.description('API response for managing families and members.'),
)

export type FamilyResponse = v.InferOutput<typeof FamilyResponseSchema>

export const FaviconSchema = v.pipe(
  v.partial(
    v.object({
      href: v.pipe(v.string(), v.url()),
      rel: v.string(),
      sizes: v.string(),
      type: v.string(),
    }),
  ),
  v.description('Components of a Favicon in an HTML {@code <head>} element.'),
)

export type Favicon = v.InferOutput<typeof FaviconSchema>

export const ForgotPasswordRequestSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      changePasswordId: v.string(),
      loginId: v.string(),
      loginIdTypes: v.array(v.string()),
      sendForgotPasswordEmail: v.boolean(),
      sendForgotPasswordMessage: v.boolean(),
      state: v.record(v.string(), v.object({})),
      email: v.string(),
      username: v.string(),
      eventInfo: EventInfoSchema,
    }),
  ),
  v.description('Forgot password request object.'),
)

export type ForgotPasswordRequest = v.InferOutput<typeof ForgotPasswordRequestSchema>

export const ForgotPasswordResponseSchema = v.pipe(
  v.partial(v.object({ changePasswordId: v.string() })),
  v.description('Forgot password response object.'),
)

export type ForgotPasswordResponse = v.InferOutput<typeof ForgotPasswordResponseSchema>

export const FormStepTypeSchema = v.pipe(
  v.picklist(['collectData', 'verifyEmail', 'verifyPhoneNumber']),
  v.description(
    'Denotes the type of form step. This is used to configure different behavior on form steps in the registration flow.',
  ),
)

export type FormStepType = v.InferOutput<typeof FormStepTypeSchema>

export const FormStepSchema = v.pipe(
  v.partial(
    v.object({
      fields: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      type: FormStepTypeSchema,
    }),
  ),
  v.description(''),
)

export type FormStep = v.InferOutput<typeof FormStepSchema>

export const FormTypeSchema = v.pipe(
  v.picklist(['registration', 'adminRegistration', 'adminUser', 'selfServiceUser']),
  v.description(''),
)

export type FormType = v.InferOutput<typeof FormTypeSchema>

export const FormSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
      steps: v.array(FormStepSchema),
      type: FormTypeSchema,
    }),
  ),
  v.description(''),
)

export type Form = v.InferOutput<typeof FormSchema>

export const FormControlSchema = v.pipe(
  v.picklist(['checkbox', 'number', 'password', 'radio', 'select', 'textarea', 'text']),
  v.description(''),
)

export type FormControl = v.InferOutput<typeof FormControlSchema>

export const FormDataTypeSchema = v.pipe(
  v.picklist(['bool', 'consent', 'date', 'email', 'number', 'phoneNumber', 'string']),
  v.description(''),
)

export type FormDataType = v.InferOutput<typeof FormDataTypeSchema>

export const FormFieldValidatorSchema = v.pipe(
  v.partial(v.object({ expression: v.string(), enabled: v.boolean() })),
  v.description(''),
)

export type FormFieldValidator = v.InferOutput<typeof FormFieldValidatorSchema>

export const FormFieldSchema = v.pipe(
  v.partial(
    v.object({
      confirm: v.boolean(),
      consentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      control: FormControlSchema,
      data: v.record(v.string(), v.object({})),
      description: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      key: v.string(),
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
      options: v.array(v.string()),
      required: v.boolean(),
      type: FormDataTypeSchema,
      validator: FormFieldValidatorSchema,
    }),
  ),
  v.description(''),
)

export type FormField = v.InferOutput<typeof FormFieldSchema>

export const FormFieldAdminPolicySchema = v.pipe(v.picklist(['Edit', 'View']), v.description(''))

export type FormFieldAdminPolicy = v.InferOutput<typeof FormFieldAdminPolicySchema>

export const FormFieldRequestSchema = v.pipe(
  v.partial(v.object({ field: FormFieldSchema, fields: v.array(FormFieldSchema) })),
  v.description('The FormField API request object.'),
)

export type FormFieldRequest = v.InferOutput<typeof FormFieldRequestSchema>

export const FormFieldResponseSchema = v.pipe(
  v.partial(v.object({ field: FormFieldSchema, fields: v.array(FormFieldSchema) })),
  v.description('Form field response.'),
)

export type FormFieldResponse = v.InferOutput<typeof FormFieldResponseSchema>

export const FormRequestSchema = v.pipe(
  v.partial(v.object({ form: FormSchema })),
  v.description('Form response.'),
)

export type FormRequest = v.InferOutput<typeof FormRequestSchema>

export const FormResponseSchema = v.pipe(
  v.partial(v.object({ form: FormSchema, forms: v.array(FormSchema) })),
  v.description('Form response.'),
)

export type FormResponse = v.InferOutput<typeof FormResponseSchema>

export const FusionAuthConnectorConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
      type: ConnectorTypeSchema,
    }),
  ),
  v.description('Models the FusionAuth connector.'),
)

export type FusionAuthConnectorConfiguration = v.InferOutput<
  typeof FusionAuthConnectorConfigurationSchema
>

export const HTTPHeadersSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Type for webhook headers.'),
)

export type HTTPHeaders = v.InferOutput<typeof HTTPHeadersSchema>

export const GenericConnectorConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      authenticationURL: v.pipe(v.string(), v.url()),
      connectTimeout: v.pipe(v.number(), v.integer()),
      headers: HTTPHeadersSchema,
      httpAuthenticationPassword: v.string(),
      httpAuthenticationUsername: v.string(),
      readTimeout: v.pipe(v.number(), v.integer()),
      sslCertificateKeyId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      data: v.record(v.string(), v.object({})),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
      type: ConnectorTypeSchema,
    }),
  ),
  v.description('Models a generic connector.'),
)

export type GenericConnectorConfiguration = v.InferOutput<
  typeof GenericConnectorConfigurationSchema
>

export const GenericMessengerConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      connectTimeout: v.pipe(v.number(), v.integer()),
      headers: HTTPHeadersSchema,
      httpAuthenticationPassword: v.string(),
      httpAuthenticationUsername: v.string(),
      readTimeout: v.pipe(v.number(), v.integer()),
      sslCertificate: v.string(),
      url: v.pipe(v.string(), v.url()),
      data: v.record(v.string(), v.object({})),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      messageTypes: v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
      name: v.string(),
      transport: v.string(),
      type: MessengerTypeSchema,
    }),
  ),
  v.description(''),
)

export type GenericMessengerConfiguration = v.InferOutput<
  typeof GenericMessengerConfigurationSchema
>

export const GoogleIdentityProviderPropertiesSchema = v.pipe(
  v.partial(v.object({ api: v.string(), button: v.string() })),
  v.description('Google social login provider parameters.'),
)

export type GoogleIdentityProviderProperties = v.InferOutput<
  typeof GoogleIdentityProviderPropertiesSchema
>

export const GoogleApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      buttonText: v.string(),
      client_id: v.string(),
      client_secret: v.string(),
      loginMethod: IdentityProviderLoginMethodSchema,
      properties: GoogleIdentityProviderPropertiesSchema,
      scope: v.string(),
      data: v.record(v.string(), v.object({})),
      createRegistration: v.boolean(),
    }),
  ),
  v.description(''),
)

export type GoogleApplicationConfiguration = v.InferOutput<
  typeof GoogleApplicationConfigurationSchema
>

export const GoogleIdentityProviderSchema = v.pipe(
  v.partial(
    v.object({
      buttonText: v.string(),
      client_id: v.string(),
      client_secret: v.string(),
      loginMethod: IdentityProviderLoginMethodSchema,
      properties: GoogleIdentityProviderPropertiesSchema,
      scope: v.string(),
      data: v.record(v.string(), v.object({})),
      applicationConfiguration: v.record(v.string(), GoogleApplicationConfigurationSchema),
      attributeMappings: v.record(v.string(), v.string()),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lambdaConfiguration: ProviderLambdaConfigurationSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      linkingStrategy: IdentityProviderLinkingStrategySchema,
      name: v.string(),
      source: v.string(),
      tenantConfiguration: v.record(v.string(), IdentityProviderTenantConfigurationSchema),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: IdentityProviderTypeSchema,
    }),
  ),
  v.description('Google social login provider.'),
)

export type GoogleIdentityProvider = v.InferOutput<typeof GoogleIdentityProviderSchema>

export const GrantTypeSchema = v.pipe(
  v.picklist([
    'authorization_code',
    'implicit',
    'password',
    'client_credentials',
    'token_exchange',
    'refresh_token',
    'unknown',
    'device_code',
  ]),
  v.description(
    'Authorization Grant types as defined by the <a href="https:tools.ietf.orghtmlrfc6749">OAuth 2.0 Authorization  Framework - RFC 6749<a>.  <p>  Specific names as defined by <a href="https:tools.ietf.orghtmlrfc7591#section-4.1">  OAuth 2.0 Dynamic Client Registration Protocol - RFC 7591 Section 4.1<a>',
  ),
)

export type GrantType = v.InferOutput<typeof GrantTypeSchema>

export const GrantedSchema = v.partial(
  v.object({
    aud: v.array(v.string()),
    expires_in: v.pipe(v.number(), v.integer()),
    scope: v.array(v.string()),
  }),
)

export type Granted = v.InferOutput<typeof GrantedSchema>

export const GroupCreateCompleteEventSchema = v.pipe(
  v.partial(v.object({ group: GroupSchema })),
  v.description('Models the Group Created Event.'),
)

export type GroupCreateCompleteEvent = v.InferOutput<typeof GroupCreateCompleteEventSchema>

export const GroupCreateEventSchema = v.pipe(
  v.partial(v.object({ group: GroupSchema })),
  v.description('Models the Group Create Event.'),
)

export type GroupCreateEvent = v.InferOutput<typeof GroupCreateEventSchema>

export const GroupDeleteCompleteEventSchema = v.pipe(
  v.partial(v.object({ group: GroupSchema })),
  v.description('Models the Group Create Complete Event.'),
)

export type GroupDeleteCompleteEvent = v.InferOutput<typeof GroupDeleteCompleteEventSchema>

export const GroupDeleteEventSchema = v.pipe(
  v.partial(v.object({ group: GroupSchema })),
  v.description('Models the Group Delete Event.'),
)

export type GroupDeleteEvent = v.InferOutput<typeof GroupDeleteEventSchema>

export const GroupMemberAddCompleteEventSchema = v.pipe(
  v.partial(v.object({ members: v.array(GroupMemberSchema), group: GroupSchema })),
  v.description('Models the Group Member Add Complete Event.'),
)

export type GroupMemberAddCompleteEvent = v.InferOutput<typeof GroupMemberAddCompleteEventSchema>

export const GroupMemberAddEventSchema = v.pipe(
  v.partial(v.object({ members: v.array(GroupMemberSchema), group: GroupSchema })),
  v.description('Models the Group Member Add Event.'),
)

export type GroupMemberAddEvent = v.InferOutput<typeof GroupMemberAddEventSchema>

export const GroupMemberRemoveCompleteEventSchema = v.pipe(
  v.partial(v.object({ members: v.array(GroupMemberSchema), group: GroupSchema })),
  v.description('Models the Group Member Remove Complete Event.'),
)

export type GroupMemberRemoveCompleteEvent = v.InferOutput<
  typeof GroupMemberRemoveCompleteEventSchema
>

export const GroupMemberRemoveEventSchema = v.pipe(
  v.partial(v.object({ members: v.array(GroupMemberSchema), group: GroupSchema })),
  v.description('Models the Group Member Remove Event.'),
)

export type GroupMemberRemoveEvent = v.InferOutput<typeof GroupMemberRemoveEventSchema>

export const GroupMemberSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      groupId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for Group Members'),
)

export type GroupMemberSearchCriteria = v.InferOutput<typeof GroupMemberSearchCriteriaSchema>

export const GroupMemberSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: GroupMemberSearchCriteriaSchema })),
  v.description('Search request for Group Members.'),
)

export type GroupMemberSearchRequest = v.InferOutput<typeof GroupMemberSearchRequestSchema>

export const GroupMemberSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      members: v.array(GroupMemberSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Search response for Group Members'),
)

export type GroupMemberSearchResponse = v.InferOutput<typeof GroupMemberSearchResponseSchema>

export const GroupMemberUpdateCompleteEventSchema = v.pipe(
  v.partial(v.object({ members: v.array(GroupMemberSchema), group: GroupSchema })),
  v.description('Models the Group Member Update Complete Event.'),
)

export type GroupMemberUpdateCompleteEvent = v.InferOutput<
  typeof GroupMemberUpdateCompleteEventSchema
>

export const GroupMemberUpdateEventSchema = v.pipe(
  v.partial(v.object({ members: v.array(GroupMemberSchema), group: GroupSchema })),
  v.description('Models the Group Member Update Event.'),
)

export type GroupMemberUpdateEvent = v.InferOutput<typeof GroupMemberUpdateEventSchema>

export const GroupRequestSchema = v.pipe(
  v.partial(
    v.object({
      group: GroupSchema,
      roleIds: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  ),
  v.description('Group API request object.'),
)

export type GroupRequest = v.InferOutput<typeof GroupRequestSchema>

export const GroupResponseSchema = v.pipe(
  v.partial(v.object({ group: GroupSchema, groups: v.array(GroupSchema) })),
  v.description('Group API response object.'),
)

export type GroupResponse = v.InferOutput<typeof GroupResponseSchema>

export const GroupSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for Groups'),
)

export type GroupSearchCriteria = v.InferOutput<typeof GroupSearchCriteriaSchema>

export const GroupSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: GroupSearchCriteriaSchema })),
  v.description('Search request for Groups.'),
)

export type GroupSearchRequest = v.InferOutput<typeof GroupSearchRequestSchema>

export const GroupSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      groups: v.array(GroupSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Search response for Groups'),
)

export type GroupSearchResponse = v.InferOutput<typeof GroupSearchResponseSchema>

export const GroupUpdateCompleteEventSchema = v.pipe(
  v.partial(v.object({ original: GroupSchema, group: GroupSchema })),
  v.description('Models the Group Update Complete Event.'),
)

export type GroupUpdateCompleteEvent = v.InferOutput<typeof GroupUpdateCompleteEventSchema>

export const GroupUpdateEventSchema = v.pipe(
  v.partial(v.object({ original: GroupSchema, group: GroupSchema })),
  v.description('Models the Group Update Event.'),
)

export type GroupUpdateEvent = v.InferOutput<typeof GroupUpdateEventSchema>

export const HYPRApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      relyingPartyApplicationId: v.string(),
      relyingPartyURL: v.pipe(v.string(), v.url()),
      data: v.record(v.string(), v.object({})),
      createRegistration: v.boolean(),
    }),
  ),
  v.description(''),
)

export type HYPRApplicationConfiguration = v.InferOutput<typeof HYPRApplicationConfigurationSchema>

export const HYPRIdentityProviderSchema = v.pipe(
  v.partial(
    v.object({
      relyingPartyApplicationId: v.string(),
      relyingPartyURL: v.pipe(v.string(), v.url()),
      data: v.record(v.string(), v.object({})),
      applicationConfiguration: v.record(v.string(), HYPRApplicationConfigurationSchema),
      attributeMappings: v.record(v.string(), v.string()),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lambdaConfiguration: ProviderLambdaConfigurationSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      linkingStrategy: IdentityProviderLinkingStrategySchema,
      name: v.string(),
      source: v.string(),
      tenantConfiguration: v.record(v.string(), IdentityProviderTenantConfigurationSchema),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: IdentityProviderTypeSchema,
    }),
  ),
  v.description(''),
)

export type HYPRIdentityProvider = v.InferOutput<typeof HYPRIdentityProviderSchema>

export const IPAccessControlEntryActionSchema = v.pipe(
  v.picklist(['Allow', 'Block']),
  v.description(''),
)

export type IPAccessControlEntryAction = v.InferOutput<typeof IPAccessControlEntryActionSchema>

export const IPAccessControlEntrySchema = v.pipe(
  v.partial(
    v.object({
      action: IPAccessControlEntryActionSchema,
      endIPAddress: v.string(),
      startIPAddress: v.string(),
    }),
  ),
  v.description(''),
)

export type IPAccessControlEntry = v.InferOutput<typeof IPAccessControlEntrySchema>

export const IPAccessControlListSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      entries: v.array(IPAccessControlEntrySchema),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
    }),
  ),
  v.description(''),
)

export type IPAccessControlList = v.InferOutput<typeof IPAccessControlListSchema>

export const IPAccessControlListRequestSchema = v.pipe(
  v.partial(v.object({ ipAccessControlList: IPAccessControlListSchema })),
  v.description(''),
)

export type IPAccessControlListRequest = v.InferOutput<typeof IPAccessControlListRequestSchema>

export const IPAccessControlListResponseSchema = v.pipe(
  v.partial(
    v.object({
      ipAccessControlList: IPAccessControlListSchema,
      ipAccessControlLists: v.array(IPAccessControlListSchema),
    }),
  ),
  v.description(''),
)

export type IPAccessControlListResponse = v.InferOutput<typeof IPAccessControlListResponseSchema>

export const IPAccessControlListSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description(''),
)

export type IPAccessControlListSearchCriteria = v.InferOutput<
  typeof IPAccessControlListSearchCriteriaSchema
>

export const IPAccessControlListSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: IPAccessControlListSearchCriteriaSchema })),
  v.description('Search request for IP ACLs .'),
)

export type IPAccessControlListSearchRequest = v.InferOutput<
  typeof IPAccessControlListSearchRequestSchema
>

export const IPAccessControlListSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      ipAccessControlLists: v.array(IPAccessControlListSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description(''),
)

export type IPAccessControlListSearchResponse = v.InferOutput<
  typeof IPAccessControlListSearchResponseSchema
>

export const IdentityInfoSchema = v.partial(v.object({ type: v.string(), value: v.string() }))

export type IdentityInfo = v.InferOutput<typeof IdentityInfoSchema>

export const IdentityProviderConnectionTestRequestSchema = v.pipe(
  v.partial(
    v.object({
      identityProviderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description('A request for interacting with the identity provider connection test API'),
)

export type IdentityProviderConnectionTestRequest = v.InferOutput<
  typeof IdentityProviderConnectionTestRequestSchema
>

export const IdentityProviderLoginStepSchema = v.partial(
  v.object({ detail: v.string(), success: v.boolean(), title: v.string() }),
)

export type IdentityProviderLoginStep = v.InferOutput<typeof IdentityProviderLoginStepSchema>

export const IdentityProviderConnectionTestResultSchema = v.pipe(
  v.partial(
    v.object({
      email: v.string(),
      identityProviderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identityProviderUserId: v.string(),
      startInstant: ZonedDateTimeSchema,
      steps: v.array(IdentityProviderLoginStepSchema),
      success: v.boolean(),
      username: v.string(),
    }),
  ),
  v.description('The results of an identity provider connection test.'),
)

export type IdentityProviderConnectionTestResult = v.InferOutput<
  typeof IdentityProviderConnectionTestResultSchema
>

export const IdentityProviderConnectionTestResponseSchema = v.pipe(
  v.partial(
    v.object({ connectionTestId: v.string(), result: IdentityProviderConnectionTestResultSchema }),
  ),
  v.description('A response for the identity provider connection test API'),
)

export type IdentityProviderConnectionTestResponse = v.InferOutput<
  typeof IdentityProviderConnectionTestResponseSchema
>

export const IdentityProviderDetailsSchema = v.partial(
  v.object({
    applicationIds: v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    idpEndpoint: v.pipe(v.string(), v.url()),
    name: v.string(),
    oauth2: IdentityProviderOauth2ConfigurationSchema,
    tenantId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    type: IdentityProviderTypeSchema,
  }),
)

export type IdentityProviderDetails = v.InferOutput<typeof IdentityProviderDetailsSchema>

export const LinkedInApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      buttonText: v.string(),
      client_id: v.string(),
      client_secret: v.string(),
      scope: v.string(),
      data: v.record(v.string(), v.object({})),
      createRegistration: v.boolean(),
    }),
  ),
  v.description(''),
)

export type LinkedInApplicationConfiguration = v.InferOutput<
  typeof LinkedInApplicationConfigurationSchema
>

export const LinkedInIdentityProviderSchema = v.pipe(
  v.partial(
    v.object({
      buttonText: v.string(),
      client_id: v.string(),
      client_secret: v.string(),
      scope: v.string(),
      data: v.record(v.string(), v.object({})),
      applicationConfiguration: v.record(v.string(), LinkedInApplicationConfigurationSchema),
      attributeMappings: v.record(v.string(), v.string()),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lambdaConfiguration: ProviderLambdaConfigurationSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      linkingStrategy: IdentityProviderLinkingStrategySchema,
      name: v.string(),
      source: v.string(),
      tenantConfiguration: v.record(v.string(), IdentityProviderTenantConfigurationSchema),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: IdentityProviderTypeSchema,
    }),
  ),
  v.description(''),
)

export type LinkedInIdentityProvider = v.InferOutput<typeof LinkedInIdentityProviderSchema>

export const NintendoApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      buttonText: v.string(),
      client_id: v.string(),
      client_secret: v.string(),
      emailClaim: v.string(),
      scope: v.string(),
      uniqueIdClaim: v.string(),
      usernameClaim: v.string(),
      data: v.record(v.string(), v.object({})),
      createRegistration: v.boolean(),
    }),
  ),
  v.description(''),
)

export type NintendoApplicationConfiguration = v.InferOutput<
  typeof NintendoApplicationConfigurationSchema
>

export const NintendoIdentityProviderSchema = v.pipe(
  v.partial(
    v.object({
      buttonText: v.string(),
      client_id: v.string(),
      client_secret: v.string(),
      emailClaim: v.string(),
      scope: v.string(),
      uniqueIdClaim: v.string(),
      usernameClaim: v.string(),
      data: v.record(v.string(), v.object({})),
      applicationConfiguration: v.record(v.string(), NintendoApplicationConfigurationSchema),
      attributeMappings: v.record(v.string(), v.string()),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lambdaConfiguration: ProviderLambdaConfigurationSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      linkingStrategy: IdentityProviderLinkingStrategySchema,
      name: v.string(),
      source: v.string(),
      tenantConfiguration: v.record(v.string(), IdentityProviderTenantConfigurationSchema),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: IdentityProviderTypeSchema,
    }),
  ),
  v.description('Nintendo gaming login provider.'),
)

export type NintendoIdentityProvider = v.InferOutput<typeof NintendoIdentityProviderSchema>

export const OpenIdConnectApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      buttonImageURL: v.pipe(v.string(), v.url()),
      buttonText: v.string(),
      oauth2: IdentityProviderOauth2ConfigurationSchema,
      data: v.record(v.string(), v.object({})),
      createRegistration: v.boolean(),
    }),
  ),
  v.description(''),
)

export type OpenIdConnectApplicationConfiguration = v.InferOutput<
  typeof OpenIdConnectApplicationConfigurationSchema
>

export const OpenIdConnectIdentityProviderSchema = v.pipe(
  v.partial(
    v.object({
      domains: v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
      buttonImageURL: v.pipe(v.string(), v.url()),
      buttonText: v.string(),
      oauth2: IdentityProviderOauth2ConfigurationSchema,
      postRequest: v.boolean(),
      data: v.record(v.string(), v.object({})),
      applicationConfiguration: v.record(v.string(), OpenIdConnectApplicationConfigurationSchema),
      attributeMappings: v.record(v.string(), v.string()),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lambdaConfiguration: ProviderLambdaConfigurationSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      linkingStrategy: IdentityProviderLinkingStrategySchema,
      name: v.string(),
      source: v.string(),
      tenantConfiguration: v.record(v.string(), IdentityProviderTenantConfigurationSchema),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: IdentityProviderTypeSchema,
    }),
  ),
  v.description(''),
)

export type OpenIdConnectIdentityProvider = v.InferOutput<
  typeof OpenIdConnectIdentityProviderSchema
>

export const SAMLv2AssertionDecryptionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      keyTransportDecryptionKeyId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      enabled: v.boolean(),
    }),
  ),
  v.description('Configuration for encrypted assertions when acting as SAML Service Provider'),
)

export type SAMLv2AssertionDecryptionConfiguration = v.InferOutput<
  typeof SAMLv2AssertionDecryptionConfigurationSchema
>

export const SAMLv2IdPInitiatedIdentityProviderSchema = v.pipe(
  v.partial(
    v.object({
      issuer: v.string(),
      assertionDecryptionConfiguration: SAMLv2AssertionDecryptionConfigurationSchema,
      emailClaim: v.string(),
      keyId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      verificationKeyIds: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      uniqueIdClaim: v.string(),
      useNameIdForEmail: v.boolean(),
      usernameClaim: v.string(),
    }),
  ),
  v.description('SAML v2 IdP Initiated identity provider configuration.'),
)

export type SAMLv2IdPInitiatedIdentityProvider = v.InferOutput<
  typeof SAMLv2IdPInitiatedIdentityProviderSchema
>

export const SAMLv2DestinationAssertionPolicySchema = v.pipe(
  v.picklist(['Enabled', 'Disabled', 'AllowAlternates']),
  v.description(''),
)

export type SAMLv2DestinationAssertionPolicy = v.InferOutput<
  typeof SAMLv2DestinationAssertionPolicySchema
>

export const SAMLv2DestinationAssertionConfigurationSchema = v.pipe(
  v.partial(
    v.object({ alternates: v.array(v.string()), policy: SAMLv2DestinationAssertionPolicySchema }),
  ),
  v.description(''),
)

export type SAMLv2DestinationAssertionConfiguration = v.InferOutput<
  typeof SAMLv2DestinationAssertionConfigurationSchema
>

export const SAMLv2AssertionConfigurationSchema = v.pipe(
  v.partial(v.object({ destination: SAMLv2DestinationAssertionConfigurationSchema })),
  v.description(''),
)

export type SAMLv2AssertionConfiguration = v.InferOutput<typeof SAMLv2AssertionConfigurationSchema>

export const SAMLv2IdpInitiatedConfigurationSchema = v.pipe(
  v.partial(v.object({ issuer: v.string(), enabled: v.boolean() })),
  v.description('Config for regular SAML IDP configurations that support IdP initiated requests'),
)

export type SAMLv2IdpInitiatedConfiguration = v.InferOutput<
  typeof SAMLv2IdpInitiatedConfigurationSchema
>

export const SAMLv2IdentityProviderSchema = v.pipe(
  v.partial(
    v.object({
      domains: v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
      assertionConfiguration: SAMLv2AssertionConfigurationSchema,
      buttonImageURL: v.pipe(v.string(), v.url()),
      buttonText: v.string(),
      idpEndpoint: v.pipe(v.string(), v.url()),
      idpInitiatedConfiguration: SAMLv2IdpInitiatedConfigurationSchema,
      issuer: v.string(),
      loginHintConfiguration: LoginHintConfigurationSchema,
      nameIdFormat: v.string(),
      postRequest: v.boolean(),
      requestSigningKeyId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      signRequest: v.boolean(),
      xmlSignatureC14nMethod: CanonicalizationMethodSchema,
      assertionDecryptionConfiguration: SAMLv2AssertionDecryptionConfigurationSchema,
      emailClaim: v.string(),
      keyId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      verificationKeyIds: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      uniqueIdClaim: v.string(),
      useNameIdForEmail: v.boolean(),
      usernameClaim: v.string(),
    }),
  ),
  v.description('SAML v2 identity provider configuration.'),
)

export type SAMLv2IdentityProvider = v.InferOutput<typeof SAMLv2IdentityProviderSchema>

export const SonyPSNApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      buttonText: v.string(),
      client_id: v.string(),
      client_secret: v.string(),
      scope: v.string(),
      data: v.record(v.string(), v.object({})),
      createRegistration: v.boolean(),
    }),
  ),
  v.description(''),
)

export type SonyPSNApplicationConfiguration = v.InferOutput<
  typeof SonyPSNApplicationConfigurationSchema
>

export const SonyPSNIdentityProviderSchema = v.pipe(
  v.partial(
    v.object({
      buttonText: v.string(),
      client_id: v.string(),
      client_secret: v.string(),
      scope: v.string(),
      data: v.record(v.string(), v.object({})),
      applicationConfiguration: v.record(v.string(), SonyPSNApplicationConfigurationSchema),
      attributeMappings: v.record(v.string(), v.string()),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lambdaConfiguration: ProviderLambdaConfigurationSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      linkingStrategy: IdentityProviderLinkingStrategySchema,
      name: v.string(),
      source: v.string(),
      tenantConfiguration: v.record(v.string(), IdentityProviderTenantConfigurationSchema),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: IdentityProviderTypeSchema,
    }),
  ),
  v.description('SonyPSN gaming login provider.'),
)

export type SonyPSNIdentityProvider = v.InferOutput<typeof SonyPSNIdentityProviderSchema>

export const SteamAPIModeSchema = v.pipe(
  v.picklist(['Public', 'Partner']),
  v.description('Steam API modes.'),
)

export type SteamAPIMode = v.InferOutput<typeof SteamAPIModeSchema>

export const SteamApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      apiMode: SteamAPIModeSchema,
      buttonText: v.string(),
      client_id: v.string(),
      scope: v.string(),
      webAPIKey: v.string(),
      data: v.record(v.string(), v.object({})),
      createRegistration: v.boolean(),
    }),
  ),
  v.description(''),
)

export type SteamApplicationConfiguration = v.InferOutput<
  typeof SteamApplicationConfigurationSchema
>

export const SteamIdentityProviderSchema = v.pipe(
  v.partial(
    v.object({
      apiMode: SteamAPIModeSchema,
      buttonText: v.string(),
      client_id: v.string(),
      scope: v.string(),
      webAPIKey: v.string(),
      data: v.record(v.string(), v.object({})),
      applicationConfiguration: v.record(v.string(), SteamApplicationConfigurationSchema),
      attributeMappings: v.record(v.string(), v.string()),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lambdaConfiguration: ProviderLambdaConfigurationSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      linkingStrategy: IdentityProviderLinkingStrategySchema,
      name: v.string(),
      source: v.string(),
      tenantConfiguration: v.record(v.string(), IdentityProviderTenantConfigurationSchema),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: IdentityProviderTypeSchema,
    }),
  ),
  v.description('Steam gaming login provider.'),
)

export type SteamIdentityProvider = v.InferOutput<typeof SteamIdentityProviderSchema>

export const TwitchApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      buttonText: v.string(),
      client_id: v.string(),
      client_secret: v.string(),
      scope: v.string(),
      data: v.record(v.string(), v.object({})),
      createRegistration: v.boolean(),
    }),
  ),
  v.description(''),
)

export type TwitchApplicationConfiguration = v.InferOutput<
  typeof TwitchApplicationConfigurationSchema
>

export const TwitchIdentityProviderSchema = v.pipe(
  v.partial(
    v.object({
      buttonText: v.string(),
      client_id: v.string(),
      client_secret: v.string(),
      scope: v.string(),
      data: v.record(v.string(), v.object({})),
      applicationConfiguration: v.record(v.string(), TwitchApplicationConfigurationSchema),
      attributeMappings: v.record(v.string(), v.string()),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lambdaConfiguration: ProviderLambdaConfigurationSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      linkingStrategy: IdentityProviderLinkingStrategySchema,
      name: v.string(),
      source: v.string(),
      tenantConfiguration: v.record(v.string(), IdentityProviderTenantConfigurationSchema),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: IdentityProviderTypeSchema,
    }),
  ),
  v.description('Twitch gaming login provider.'),
)

export type TwitchIdentityProvider = v.InferOutput<typeof TwitchIdentityProviderSchema>

export const TwitterApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      buttonText: v.string(),
      consumerKey: v.string(),
      consumerSecret: v.string(),
      data: v.record(v.string(), v.object({})),
      createRegistration: v.boolean(),
    }),
  ),
  v.description(''),
)

export type TwitterApplicationConfiguration = v.InferOutput<
  typeof TwitterApplicationConfigurationSchema
>

export const TwitterIdentityProviderSchema = v.pipe(
  v.partial(
    v.object({
      buttonText: v.string(),
      consumerKey: v.string(),
      consumerSecret: v.string(),
      data: v.record(v.string(), v.object({})),
      applicationConfiguration: v.record(v.string(), TwitterApplicationConfigurationSchema),
      attributeMappings: v.record(v.string(), v.string()),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lambdaConfiguration: ProviderLambdaConfigurationSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      linkingStrategy: IdentityProviderLinkingStrategySchema,
      name: v.string(),
      source: v.string(),
      tenantConfiguration: v.record(v.string(), IdentityProviderTenantConfigurationSchema),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: IdentityProviderTypeSchema,
    }),
  ),
  v.description('Twitter social login provider.'),
)

export type TwitterIdentityProvider = v.InferOutput<typeof TwitterIdentityProviderSchema>

export const XboxApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      buttonText: v.string(),
      client_id: v.string(),
      client_secret: v.string(),
      scope: v.string(),
      data: v.record(v.string(), v.object({})),
      createRegistration: v.boolean(),
    }),
  ),
  v.description(''),
)

export type XboxApplicationConfiguration = v.InferOutput<typeof XboxApplicationConfigurationSchema>

export const XboxIdentityProviderSchema = v.pipe(
  v.partial(
    v.object({
      buttonText: v.string(),
      client_id: v.string(),
      client_secret: v.string(),
      scope: v.string(),
      data: v.record(v.string(), v.object({})),
      applicationConfiguration: v.record(v.string(), XboxApplicationConfigurationSchema),
      attributeMappings: v.record(v.string(), v.string()),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lambdaConfiguration: ProviderLambdaConfigurationSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      linkingStrategy: IdentityProviderLinkingStrategySchema,
      name: v.string(),
      source: v.string(),
      tenantConfiguration: v.record(v.string(), IdentityProviderTenantConfigurationSchema),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: IdentityProviderTypeSchema,
    }),
  ),
  v.description('Xbox gaming login provider.'),
)

export type XboxIdentityProvider = v.InferOutput<typeof XboxIdentityProviderSchema>

export const IdentityProviderFieldSchema = v.union([
  v.intersect([AppleIdentityProviderSchema, v.object({ type: v.literal('Apple') })]),
  v.intersect([EpicGamesIdentityProviderSchema, v.object({ type: v.literal('EpicGames') })]),
  v.intersect([ExternalJWTIdentityProviderSchema, v.object({ type: v.literal('ExternalJWT') })]),
  v.intersect([FacebookIdentityProviderSchema, v.object({ type: v.literal('Facebook') })]),
  v.intersect([GoogleIdentityProviderSchema, v.object({ type: v.literal('Google') })]),
  v.intersect([HYPRIdentityProviderSchema, v.object({ type: v.literal('HYPR') })]),
  v.intersect([LinkedInIdentityProviderSchema, v.object({ type: v.literal('LinkedIn') })]),
  v.intersect([NintendoIdentityProviderSchema, v.object({ type: v.literal('Nintendo') })]),
  v.intersect([
    OpenIdConnectIdentityProviderSchema,
    v.object({ type: v.literal('OpenIdConnect') }),
  ]),
  v.intersect([
    SAMLv2IdPInitiatedIdentityProviderSchema,
    v.object({ type: v.literal('SAMLv2IdPInitiated') }),
  ]),
  v.intersect([SAMLv2IdentityProviderSchema, v.object({ type: v.literal('SAMLv2') })]),
  v.intersect([SonyPSNIdentityProviderSchema, v.object({ type: v.literal('SonyPSN') })]),
  v.intersect([SteamIdentityProviderSchema, v.object({ type: v.literal('Steam') })]),
  v.intersect([TwitchIdentityProviderSchema, v.object({ type: v.literal('Twitch') })]),
  v.intersect([TwitterIdentityProviderSchema, v.object({ type: v.literal('Twitter') })]),
  v.intersect([XboxIdentityProviderSchema, v.object({ type: v.literal('Xbox') })]),
])

export type IdentityProviderField = v.InferOutput<typeof IdentityProviderFieldSchema>

export const IdentityProviderLinkRequestSchema = v.pipe(
  v.partial(
    v.object({
      identityProviderLink: IdentityProviderLinkSchema,
      pendingIdPLinkId: v.string(),
      eventInfo: EventInfoSchema,
    }),
  ),
  v.description(''),
)

export type IdentityProviderLinkRequest = v.InferOutput<typeof IdentityProviderLinkRequestSchema>

export const IdentityProviderLinkResponseSchema = v.pipe(
  v.partial(
    v.object({
      identityProviderLink: IdentityProviderLinkSchema,
      identityProviderLinks: v.array(IdentityProviderLinkSchema),
    }),
  ),
  v.description(''),
)

export type IdentityProviderLinkResponse = v.InferOutput<typeof IdentityProviderLinkResponseSchema>

export const IdentityProviderLoginRequestSchema = v.pipe(
  v.partial(
    v.object({
      connectionTestId: v.string(),
      data: v.record(v.string(), v.string()),
      identityProviderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      noLink: v.boolean(),
      encodedJWT: v.string(),
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      botDetectionScore: v.number(),
      ipAddress: v.string(),
      metaData: MetaDataSchema,
      newDevice: v.boolean(),
      noJWT: v.boolean(),
    }),
  ),
  v.description(
    'Login API request object used for login to third-party systems (i.e. Login with Facebook).',
  ),
)

export type IdentityProviderLoginRequest = v.InferOutput<typeof IdentityProviderLoginRequestSchema>

export const IdentityProviderPendingLinkResponseSchema = v.pipe(
  v.partial(
    v.object({
      identityProviderTenantConfiguration: IdentityProviderTenantConfigurationSchema,
      linkCount: v.pipe(v.number(), v.integer()),
      pendingIdPLink: PendingIdPLinkSchema,
    }),
  ),
  v.description(''),
)

export type IdentityProviderPendingLinkResponse = v.InferOutput<
  typeof IdentityProviderPendingLinkResponseSchema
>

export const IdentityProviderRequestSchema = v.pipe(
  v.partial(v.object({ identityProvider: IdentityProviderFieldSchema })),
  v.description(''),
)

export type IdentityProviderRequest = v.InferOutput<typeof IdentityProviderRequestSchema>

export const IdentityProviderResponseSchema = v.pipe(
  v.partial(
    v.object({
      identityProvider: IdentityProviderFieldSchema,
      identityProviders: v.array(IdentityProviderFieldSchema),
    }),
  ),
  v.description(''),
)

export type IdentityProviderResponse = v.InferOutput<typeof IdentityProviderResponseSchema>

export const IdentityProviderSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.string(),
      source: v.string(),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: IdentityProviderTypeSchema,
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for Identity Providers.'),
)

export type IdentityProviderSearchCriteria = v.InferOutput<
  typeof IdentityProviderSearchCriteriaSchema
>

export const IdentityProviderSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: IdentityProviderSearchCriteriaSchema })),
  v.description('Search request for Identity Providers'),
)

export type IdentityProviderSearchRequest = v.InferOutput<
  typeof IdentityProviderSearchRequestSchema
>

export const IdentityProviderSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      identityProviders: v.array(IdentityProviderFieldSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Identity Provider response.'),
)

export type IdentityProviderSearchResponse = v.InferOutput<
  typeof IdentityProviderSearchResponseSchema
>

export const IdentityProviderStartLoginRequestSchema = v.pipe(
  v.partial(
    v.object({
      connectionTestId: v.string(),
      data: v.record(v.string(), v.string()),
      identityProviderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      loginId: v.string(),
      loginIdTypes: v.array(v.string()),
      state: v.record(v.string(), v.object({})),
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      botDetectionScore: v.number(),
      ipAddress: v.string(),
      metaData: MetaDataSchema,
      newDevice: v.boolean(),
      noJWT: v.boolean(),
    }),
  ),
  v.description(''),
)

export type IdentityProviderStartLoginRequest = v.InferOutput<
  typeof IdentityProviderStartLoginRequestSchema
>

export const IdentityProviderStartLoginResponseSchema = v.pipe(
  v.partial(v.object({ code: v.string() })),
  v.description(''),
)

export type IdentityProviderStartLoginResponse = v.InferOutput<
  typeof IdentityProviderStartLoginResponseSchema
>

export const ImportRequestSchema = v.pipe(
  v.partial(
    v.object({
      encryptionScheme: v.string(),
      factor: v.pipe(v.number(), v.integer()),
      users: v.array(UserSchema),
      validateDbConstraints: v.boolean(),
      eventInfo: EventInfoSchema,
    }),
  ),
  v.description('Import request.'),
)

export type ImportRequest = v.InferOutput<typeof ImportRequestSchema>

export const InstanceEventSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A marker interface indicating this event is not scoped to a tenant and will be sent to all webhooks.',
  ),
)

export type InstanceEvent = v.InferOutput<typeof InstanceEventSchema>

export const KafkaConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      defaultTopic: v.string(),
      producer: v.record(v.string(), v.string()),
      enabled: v.boolean(),
    }),
  ),
  v.description(''),
)

export type KafkaConfiguration = v.InferOutput<typeof KafkaConfigurationSchema>

export const IntegrationsSchema = v.pipe(
  v.partial(
    v.object({ cleanspeak: CleanSpeakConfigurationSchema, kafka: KafkaConfigurationSchema }),
  ),
  v.description('Available Integrations'),
)

export type Integrations = v.InferOutput<typeof IntegrationsSchema>

export const IntegrationRequestSchema = v.pipe(
  v.partial(v.object({ integrations: IntegrationsSchema })),
  v.description('The Integration Request'),
)

export type IntegrationRequest = v.InferOutput<typeof IntegrationRequestSchema>

export const IntegrationResponseSchema = v.pipe(
  v.partial(v.object({ integrations: IntegrationsSchema })),
  v.description('The Integration Response'),
)

export type IntegrationResponse = v.InferOutput<typeof IntegrationResponseSchema>

export const IntrospectResponseSchema = v.pipe(v.partial(v.object({})), v.description(''))

export type IntrospectResponse = v.InferOutput<typeof IntrospectResponseSchema>

export const IssueResponseSchema = v.pipe(
  v.partial(v.object({ refreshToken: v.string(), token: v.string() })),
  v.description(''),
)

export type IssueResponse = v.InferOutput<typeof IssueResponseSchema>

export const TokenExchangeDelegationSemanticsSchema = v.pipe(
  v.picklist(['DELEGATION', 'IMPERSONATION']),
  v.description(
    'The delegation semantics applied to the issued token. These are RFC 8693 terms.  FusionAuth does not support token exchange impersonation.',
  ),
)

export type TokenExchangeDelegationSemantics = v.InferOutput<
  typeof TokenExchangeDelegationSemanticsSchema
>

export const IssuedTokenInfoSchema = v.pipe(
  v.partial(
    v.object({
      delegationSemantics: TokenExchangeDelegationSemanticsSchema,
      grantedAudience: v.array(v.string()),
      grantedScope: v.string(),
      jti: v.string(),
    }),
  ),
  v.description('Nested structure for issued token information in the webhook payload.'),
)

export type IssuedTokenInfo = v.InferOutput<typeof IssuedTokenInfoSchema>

export const KeyTypeSchema = v.picklist(['EC', 'RSA', 'HMAC', 'OKP', 'Secret'])

export type KeyType = v.InferOutput<typeof KeyTypeSchema>

export const JSONWebKeySchema = v.pipe(
  v.partial(
    v.object({
      alg: AlgorithmSchema,
      crv: v.string(),
      d: v.string(),
      dp: v.string(),
      dq: v.string(),
      e: v.string(),
      kid: v.string(),
      kty: KeyTypeSchema,
      n: v.string(),
      other: v.record(v.string(), v.object({})),
      p: v.string(),
      q: v.string(),
      qi: v.string(),
      use: v.string(),
      x: v.string(),
      x5c: v.array(v.string()),
      x5t: v.string(),
      'x5t#S256': v.string(),
      y: v.string(),
    }),
  ),
  v.description(
    'A JSON Web Key as defined by <a href="https:tools.ietf.orghtmlrfc7517#section-4">RFC 7517 JSON Web Key (JWK)  Section 4<a> and <a href="https:tools.ietf.orghtmlrfc7518">RFC 7518 JSON Web Algorithms (JWA)<a>.',
  ),
)

export type JSONWebKey = v.InferOutput<typeof JSONWebKeySchema>

export const JSONWebKeyInfoProviderSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Interface for any object that can provide JSON Web key Information.'),
)

export type JSONWebKeyInfoProvider = v.InferOutput<typeof JSONWebKeyInfoProviderSchema>

export const JWKSResponseSchema = v.pipe(
  v.partial(v.object({ keys: v.array(JSONWebKeySchema) })),
  v.description(''),
)

export type JWKSResponse = v.InferOutput<typeof JWKSResponseSchema>

export const JWTSchema = v.pipe(
  v.partial(
    v.object({
      aud: v.object({}),
      exp: ZonedDateTimeSchema,
      iat: ZonedDateTimeSchema,
      iss: v.string(),
      nbf: ZonedDateTimeSchema,
      otherClaims: v.record(v.string(), v.object({})),
      sub: v.string(),
      jti: v.string(),
    }),
  ),
  v.description(
    'JSON Web Token (JWT) as defined by RFC 7519.  <pre>  From RFC 7519 Section 1. Introduction:     The suggested pronunciation of JWT is the same as the English word "jot".  <pre>  The JWT is not Thread-Safe and should not be re-used.',
  ),
)

export type JWT = v.InferOutput<typeof JWTSchema>

export const JWTPublicKeyUpdateEventSchema = v.pipe(
  v.partial(
    v.object({
      applicationIds: v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
      createInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      info: EventInfoSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: EventTypeSchema,
    }),
  ),
  v.description(
    'Models the JWT public key Refresh Token Revoke Event. This event might be for a single  token, a user or an entire application.',
  ),
)

export type JWTPublicKeyUpdateEvent = v.InferOutput<typeof JWTPublicKeyUpdateEventSchema>

export const JWTRefreshEventSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      cimdDomainId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      original: v.string(),
      refreshToken: v.string(),
      resources: v.array(v.string()),
      token: v.string(),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      createInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      info: EventInfoSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: EventTypeSchema,
    }),
  ),
  v.description(
    'Models the JWT Refresh Event. This event will be fired when a JWT is "refreshed" (generated) using a Refresh Token.',
  ),
)

export type JWTRefreshEvent = v.InferOutput<typeof JWTRefreshEventSchema>

export const JWTRefreshResponseSchema = v.pipe(
  v.partial(
    v.object({
      refreshToken: v.string(),
      refreshTokenId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      token: v.string(),
    }),
  ),
  v.description(
    'API response for refreshing a JWT with a Refresh Token.  <p>  Using a different response object from RefreshTokenResponse because the retrieve response will return an object for refreshToken, and this is a  string.',
  ),
)

export type JWTRefreshResponse = v.InferOutput<typeof JWTRefreshResponseSchema>

export const RefreshTokenSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      cimdClientRegistrationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      data: v.record(v.string(), v.object({})),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      metaData: MetaDataSchema,
      startInstant: ZonedDateTimeSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      token: v.string(),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description('Models a JWT Refresh Token.'),
)

export type RefreshToken = v.InferOutput<typeof RefreshTokenSchema>

export const JWTRefreshTokenRevokeEventSchema = v.pipe(
  v.partial(
    v.object({
      user: UserSchema,
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      applicationTimeToLiveInSeconds: v.record(v.string(), v.pipe(v.number(), v.integer())),
      cimdDomainId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      refreshToken: RefreshTokenSchema,
      resources: v.array(v.string()),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      createInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      info: EventInfoSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: EventTypeSchema,
    }),
  ),
  v.description(
    'Models the Refresh Token Revoke Event. This event might be for a single token, a user  or an entire application.',
  ),
)

export type JWTRefreshTokenRevokeEvent = v.InferOutput<typeof JWTRefreshTokenRevokeEventSchema>

export const JWTVendRequestSchema = v.pipe(
  v.partial(
    v.object({
      claims: v.record(v.string(), v.object({})),
      keyId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      timeToLiveInSeconds: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description(''),
)

export type JWTVendRequest = v.InferOutput<typeof JWTVendRequestSchema>

export const JWTVendResponseSchema = v.pipe(
  v.partial(v.object({ token: v.string() })),
  v.description(''),
)

export type JWTVendResponse = v.InferOutput<typeof JWTVendResponseSchema>

export const KafkaMessengerConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      defaultTopic: v.string(),
      producer: v.record(v.string(), v.string()),
      data: v.record(v.string(), v.object({})),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      messageTypes: v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
      name: v.string(),
      transport: v.string(),
      type: MessengerTypeSchema,
    }),
  ),
  v.description(''),
)

export type KafkaMessengerConfiguration = v.InferOutput<typeof KafkaMessengerConfigurationSchema>

export const KeyAlgorithmSchema = v.picklist([
  'ES256',
  'ES384',
  'ES512',
  'HS256',
  'HS384',
  'HS512',
  'RS256',
  'RS384',
  'RS512',
  'Ed25519',
  'None',
])

export type KeyAlgorithm = v.InferOutput<typeof KeyAlgorithmSchema>

export const KeySchema = v.pipe(
  v.partial(
    v.object({
      algorithm: KeyAlgorithmSchema,
      certificate: v.string(),
      certificateInformation: CertificateInformationSchema,
      expirationInstant: ZonedDateTimeSchema,
      hasPrivateKey: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      issuer: v.string(),
      kid: v.string(),
      lastUpdateInstant: ZonedDateTimeSchema,
      length: v.pipe(v.number(), v.integer()),
      name: v.string(),
      privateKey: v.string(),
      publicKey: v.string(),
      secret: v.string(),
      type: KeyTypeSchema,
    }),
  ),
  v.description(
    'Domain for a public key, key pair or an HMAC secret. This is used by KeyMaster to manage keys for JWTs, SAML, etc.',
  ),
)

export type Key = v.InferOutput<typeof KeySchema>

export const KeyRequestSchema = v.pipe(
  v.partial(v.object({ key: KeySchema })),
  v.description('Key API request object.'),
)

export type KeyRequest = v.InferOutput<typeof KeyRequestSchema>

export const KeyResponseSchema = v.pipe(
  v.partial(v.object({ key: KeySchema, keys: v.array(KeySchema) })),
  v.description('Key API response object.'),
)

export type KeyResponse = v.InferOutput<typeof KeyResponseSchema>

export const KeySearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: KeyAlgorithmSchema,
      name: v.string(),
      type: KeyTypeSchema,
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for Keys'),
)

export type KeySearchCriteria = v.InferOutput<typeof KeySearchCriteriaSchema>

export const KeySearchRequestSchema = v.pipe(
  v.partial(v.object({ search: KeySearchCriteriaSchema })),
  v.description('Search request for Keys'),
)

export type KeySearchRequest = v.InferOutput<typeof KeySearchRequestSchema>

export const KeySearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      keys: v.array(KeySchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Key search response'),
)

export type KeySearchResponse = v.InferOutput<typeof KeySearchResponseSchema>

export const KeyUseSchema = v.pipe(
  v.picklist(['SignOnly', 'SignAndVerify', 'VerifyOnly', 'None']),
  v.description('The use type of a key.'),
)

export type KeyUse = v.InferOutput<typeof KeyUseSchema>

export const KickstartSuccessEventSchema = v.pipe(
  v.partial(
    v.object({
      instanceId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      createInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      info: EventInfoSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: EventTypeSchema,
    }),
  ),
  v.description('Event to indicate kickstart has been successfully completed.'),
)

export type KickstartSuccessEvent = v.InferOutput<typeof KickstartSuccessEventSchema>

export const LDAPSecurityMethodSchema = v.picklist(['None', 'LDAPS', 'StartTLS'])

export type LDAPSecurityMethod = v.InferOutput<typeof LDAPSecurityMethodSchema>

export const LDAPConnectorConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      authenticationURL: v.pipe(v.string(), v.url()),
      baseStructure: v.string(),
      connectTimeout: v.pipe(v.number(), v.integer()),
      identifyingAttribute: v.string(),
      lambdaConfiguration: ConnectorLambdaConfigurationSchema,
      loginIdAttribute: v.string(),
      readTimeout: v.pipe(v.number(), v.integer()),
      requestedAttributes: v.array(v.string()),
      securityMethod: LDAPSecurityMethodSchema,
      systemAccountDN: v.string(),
      systemAccountPassword: v.string(),
      data: v.record(v.string(), v.object({})),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
      type: ConnectorTypeSchema,
    }),
  ),
  v.description('Models an LDAP connector.'),
)

export type LDAPConnectorConfiguration = v.InferOutput<typeof LDAPConnectorConfigurationSchema>

export const LambdaEngineTypeSchema = v.pipe(v.picklist(['GraalJS', 'Nashorn']), v.description(''))

export type LambdaEngineType = v.InferOutput<typeof LambdaEngineTypeSchema>

export const LambdaTypeSchema = v.pipe(
  v.picklist([
    'JWTPopulate',
    'OpenIDReconcile',
    'SAMLv2Reconcile',
    'SAMLv2Populate',
    'AppleReconcile',
    'ExternalJWTReconcile',
    'FacebookReconcile',
    'GoogleReconcile',
    'HYPRReconcile',
    'TwitterReconcile',
    'LDAPConnectorReconcile',
    'LinkedInReconcile',
    'EpicGamesReconcile',
    'NintendoReconcile',
    'SonyPSNReconcile',
    'SteamReconcile',
    'TwitchReconcile',
    'XboxReconcile',
    'ClientCredentialsJWTPopulate',
    'SCIMServerGroupRequestConverter',
    'SCIMServerGroupResponseConverter',
    'SCIMServerUserRequestConverter',
    'SCIMServerUserResponseConverter',
    'SelfServiceRegistrationValidation',
    'UserInfoPopulate',
    'LoginValidation',
    'MFARequirement',
    'TokenExchangePolicy',
    'TokenExchangePopulate',
    'CimdClientRegistration',
  ]),
  v.description('The types of lambdas that indicate how they are invoked by FusionAuth.'),
)

export type LambdaType = v.InferOutput<typeof LambdaTypeSchema>

export const LambdaSchema = v.pipe(
  v.partial(
    v.object({
      body: v.string(),
      debug: v.boolean(),
      engineType: LambdaEngineTypeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
      type: LambdaTypeSchema,
    }),
  ),
  v.description(
    'A JavaScript lambda function that is executed during certain events inside FusionAuth.',
  ),
)

export type Lambda = v.InferOutput<typeof LambdaSchema>

export const LambdaRequestSchema = v.pipe(
  v.partial(v.object({ lambda: LambdaSchema })),
  v.description('Lambda API request object.'),
)

export type LambdaRequest = v.InferOutput<typeof LambdaRequestSchema>

export const LambdaResponseSchema = v.pipe(
  v.partial(v.object({ lambda: LambdaSchema, lambdas: v.array(LambdaSchema) })),
  v.description('Lambda API response object.'),
)

export type LambdaResponse = v.InferOutput<typeof LambdaResponseSchema>

export const LambdaSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      body: v.string(),
      name: v.string(),
      type: LambdaTypeSchema,
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for Lambdas'),
)

export type LambdaSearchCriteria = v.InferOutput<typeof LambdaSearchCriteriaSchema>

export const LambdaSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: LambdaSearchCriteriaSchema })),
  v.description('Search request for Lambdas'),
)

export type LambdaSearchRequest = v.InferOutput<typeof LambdaSearchRequestSchema>

export const LambdaSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      lambdas: v.array(LambdaSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Lambda search response'),
)

export type LambdaSearchResponse = v.InferOutput<typeof LambdaSearchResponseSchema>

export const LoginPingRequestSchema = v.pipe(
  v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      botDetectionScore: v.number(),
      ipAddress: v.string(),
      metaData: MetaDataSchema,
      newDevice: v.boolean(),
      noJWT: v.boolean(),
    }),
  ),
  v.description('Login Ping API request object.'),
)

export type LoginPingRequest = v.InferOutput<typeof LoginPingRequestSchema>

export const LoginPreventedResponseSchema = v.pipe(
  v.partial(
    v.object({
      actionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      actionerUserId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      expiry: ZonedDateTimeSchema,
      localizedName: v.string(),
      localizedOption: v.string(),
      localizedReason: v.string(),
      name: v.string(),
      option: v.string(),
      reason: v.string(),
      reasonCode: v.string(),
    }),
  ),
  v.description(
    'The summary of the action that is preventing login to be returned on the login response.',
  ),
)

export type LoginPreventedResponse = v.InferOutput<typeof LoginPreventedResponseSchema>

export const LoginRecordConfigurationSchema = v.partial(
  v.object({ delete: DeleteConfigurationSchema }),
)

export type LoginRecordConfiguration = v.InferOutput<typeof LoginRecordConfigurationSchema>

export const LoginRecordSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      end: ZonedDateTimeSchema,
      start: ZonedDateTimeSchema,
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description(''),
)

export type LoginRecordSearchCriteria = v.InferOutput<typeof LoginRecordSearchCriteriaSchema>

export const LoginRecordExportRequestSchema = v.pipe(
  v.partial(
    v.object({
      criteria: LoginRecordSearchCriteriaSchema,
      dateTimeSecondsFormat: v.string(),
      zoneId: ZoneIdSchema,
    }),
  ),
  v.description(''),
)

export type LoginRecordExportRequest = v.InferOutput<typeof LoginRecordExportRequestSchema>

export const LoginRecordSearchRequestSchema = v.pipe(
  v.partial(v.object({ retrieveTotal: v.boolean(), search: LoginRecordSearchCriteriaSchema })),
  v.description(''),
)

export type LoginRecordSearchRequest = v.InferOutput<typeof LoginRecordSearchRequestSchema>

export const LoginRecordSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      logins: v.array(DisplayableRawLoginSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('A raw login record response'),
)

export type LoginRecordSearchResponse = v.InferOutput<typeof LoginRecordSearchResponseSchema>

export const LoginReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      hourlyCounts: v.array(CountSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Response for the login report.'),
)

export type LoginReportResponse = v.InferOutput<typeof LoginReportResponseSchema>

export const LoginRequestSchema = v.pipe(
  v.partial(
    v.object({
      loginId: v.string(),
      loginIdTypes: v.array(v.string()),
      oneTimePassword: v.string(),
      password: v.string(),
      twoFactorTrustId: v.string(),
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      botDetectionScore: v.number(),
      ipAddress: v.string(),
      metaData: MetaDataSchema,
      newDevice: v.boolean(),
      noJWT: v.boolean(),
    }),
  ),
  v.description('Login API request object.'),
)

export type LoginRequest = v.InferOutput<typeof LoginRequestSchema>

export const LoginResponseSchema = v.pipe(
  v.partial(
    v.object({
      actions: v.array(LoginPreventedResponseSchema),
      changePasswordId: v.string(),
      changePasswordReason: ChangePasswordReasonSchema,
      configurableMethods: v.array(v.string()),
      emailVerificationId: v.string(),
      identityVerificationId: v.string(),
      methods: v.array(TwoFactorMethodSchema),
      pendingIdPLinkId: v.string(),
      refreshToken: v.string(),
      refreshTokenId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      registrationVerificationId: v.string(),
      state: v.record(v.string(), v.object({})),
      threatsDetected: v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
      token: v.string(),
      tokenExpirationInstant: ZonedDateTimeSchema,
      trustToken: v.string(),
      twoFactorId: v.string(),
      twoFactorTrustId: v.string(),
      user: UserSchema,
    }),
  ),
  v.description(''),
)

export type LoginResponse = v.InferOutput<typeof LoginResponseSchema>

export const LogoutRequestSchema = v.pipe(
  v.partial(
    v.object({ global: v.boolean(), refreshToken: v.string(), eventInfo: EventInfoSchema }),
  ),
  v.description('Request for the Logout API that can be used as an alternative to URL parameters.'),
)

export type LogoutRequest = v.InferOutput<typeof LogoutRequestSchema>

export const LookupResponseSchema = v.pipe(
  v.partial(v.object({ identityProvider: IdentityProviderDetailsSchema })),
  v.description(''),
)

export type LookupResponse = v.InferOutput<typeof LookupResponseSchema>

export const MFATenantMetricSchema = v.pipe(
  v.partial(
    v.object({
      challengeCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      failedAttemptCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      successCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description(
    'Reactor metric with counts of MFA challenges, successes, and failures for a tenant.',
  ),
)

export type MFATenantMetric = v.InferOutput<typeof MFATenantMetricSchema>

export const ManagedFieldsSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Contains the "managed"{@link FormField} keys. For these keys, FusionAuth controls the  field\'s control and data type.  <p>  The data type is always enforced, on both create and update.  The control is only defaulted  when omitted on create, and is otherwise left as submitted - it is not validated against  the managed definition. Once created, a mismatched control can only be fixed by deleting  and recreating the field, since updates always keep the field\'s existing control.  <p>  Internal Note: These fields are also declared in SQL in order to bootstrap the system. These need to stay in sync.  Any changes to these fields needs to also be reflected in mysql.sql and postgresql.sql',
  ),
)

export type ManagedFields = v.InferOutput<typeof ManagedFieldsSchema>

export const MaximumPasswordAgeSchema = v.pipe(
  v.partial(v.object({ days: v.pipe(v.number(), v.integer()), enabled: v.boolean() })),
  v.description(''),
)

export type MaximumPasswordAge = v.InferOutput<typeof MaximumPasswordAgeSchema>

export const MemberDeleteRequestSchema = v.pipe(
  v.partial(
    v.object({
      memberIds: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      members: v.record(
        v.string(),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
    }),
  ),
  v.description('Group Member Delete Request'),
)

export type MemberDeleteRequest = v.InferOutput<typeof MemberDeleteRequestSchema>

export const MemberRequestSchema = v.pipe(
  v.partial(v.object({ members: v.record(v.string(), v.array(GroupMemberSchema)) })),
  v.description('Group Member Request'),
)

export type MemberRequest = v.InferOutput<typeof MemberRequestSchema>

export const MemberResponseSchema = v.pipe(
  v.partial(v.object({ members: v.record(v.string(), v.array(GroupMemberSchema)) })),
  v.description('Group Member Response'),
)

export type MemberResponse = v.InferOutput<typeof MemberResponseSchema>

export const MessageSchema = v.pipe(v.partial(v.object({})), v.description(''))

export type Message = v.InferOutput<typeof MessageSchema>

export const MessageTypeSchema = v.pipe(v.picklist(['SMS', 'Voice']), v.description(''))

export type MessageType = v.InferOutput<typeof MessageTypeSchema>

export const MessageTemplateSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
      type: MessageTypeSchema,
    }),
  ),
  v.description('Stores an message template used to distribute messages;'),
)

export type MessageTemplate = v.InferOutput<typeof MessageTemplateSchema>

export const MessageTemplateRequestSchema = v.pipe(
  v.partial(v.object({ messageTemplate: MessageTemplateSchema })),
  v.description('A Message Template Request to the API'),
)

export type MessageTemplateRequest = v.InferOutput<typeof MessageTemplateRequestSchema>

export const MessageTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({
      messageTemplate: MessageTemplateSchema,
      messageTemplates: v.array(MessageTemplateSchema),
    }),
  ),
  v.description(''),
)

export type MessageTemplateResponse = v.InferOutput<typeof MessageTemplateResponseSchema>

export const MessengerRequestSchema = v.pipe(
  v.partial(v.object({ messenger: BaseMessengerConfigurationSchema })),
  v.description(''),
)

export type MessengerRequest = v.InferOutput<typeof MessengerRequestSchema>

export const MessengerResponseSchema = v.pipe(
  v.partial(
    v.object({
      messenger: BaseMessengerConfigurationSchema,
      messengers: v.array(BaseMessengerConfigurationSchema),
    }),
  ),
  v.description(''),
)

export type MessengerResponse = v.InferOutput<typeof MessengerResponseSchema>

export const MessengerTransportSchema = v.pipe(
  v.partial(v.object({})),
  v.description('@deprecated since 1.65.0,  use {@code MessageType} instead'),
)

export type MessengerTransport = v.InferOutput<typeof MessengerTransportSchema>

export const MinimumPasswordAgeSchema = v.pipe(
  v.partial(v.object({ seconds: v.pipe(v.number(), v.integer()), enabled: v.boolean() })),
  v.description(''),
)

export type MinimumPasswordAge = v.InferOutput<typeof MinimumPasswordAgeSchema>

export const MonthlyActiveUserReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      monthlyActiveUsers: v.array(CountSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Response for the daily active user report.'),
)

export type MonthlyActiveUserReportResponse = v.InferOutput<
  typeof MonthlyActiveUserReportResponseSchema
>

export const MultiFactorAuthenticatorMethodSchema = v.partial(
  v.object({
    algorithm: TOTPAlgorithmSchema,
    codeLength: v.pipe(v.number(), v.integer()),
    timeStep: v.pipe(v.number(), v.integer()),
    enabled: v.boolean(),
  }),
)

export type MultiFactorAuthenticatorMethod = v.InferOutput<
  typeof MultiFactorAuthenticatorMethodSchema
>

export const MultiFactorEmailMethodSchema = v.partial(
  v.object({
    templateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    enabled: v.boolean(),
  }),
)

export type MultiFactorEmailMethod = v.InferOutput<typeof MultiFactorEmailMethodSchema>

export const MultiFactorSMSMethodSchema = v.partial(
  v.object({
    messengerId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    templateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    enabled: v.boolean(),
  }),
)

export type MultiFactorSMSMethod = v.InferOutput<typeof MultiFactorSMSMethodSchema>

export const MultiFactorVoiceMethodSchema = v.partial(
  v.object({
    messengerId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    templateId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    enabled: v.boolean(),
  }),
)

export type MultiFactorVoiceMethod = v.InferOutput<typeof MultiFactorVoiceMethodSchema>

export const NonTransactionalEventSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A marker interface indicating this event cannot be made transactional.'),
)

export type NonTransactionalEvent = v.InferOutput<typeof NonTransactionalEventSchema>

export const OAuthCodeAccessTokenRequestSchema = v.pipe(
  v.partial(
    v.object({
      client_id: v.string(),
      client_secret: v.string(),
      code: v.string(),
      grant_type: v.string(),
      redirect_uri: v.string(),
      tenantId: v.string(),
    }),
  ),
  v.description(
    'The request object for exchanging an OAuth authorization code for an access token.',
  ),
)

export type OAuthCodeAccessTokenRequest = v.InferOutput<typeof OAuthCodeAccessTokenRequestSchema>

export const OAuthCodePKCEAccessTokenRequestSchema = v.pipe(
  v.partial(
    v.object({
      client_id: v.string(),
      client_secret: v.string(),
      code: v.string(),
      code_verifier: v.string(),
      grant_type: v.string(),
      redirect_uri: v.string(),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(
    'The request object to make a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint and a  code_verifier for an access token.',
  ),
)

export type OAuthCodePKCEAccessTokenRequest = v.InferOutput<
  typeof OAuthCodePKCEAccessTokenRequestSchema
>

export const OAuthConfigurationResponseSchema = v.pipe(
  v.partial(
    v.object({
      httpSessionMaxInactiveInterval: v.pipe(v.number(), v.integer()),
      logoutURL: v.pipe(v.string(), v.url()),
      oauthConfiguration: OAuth2ConfigurationSchema,
    }),
  ),
  v.description(''),
)

export type OAuthConfigurationResponse = v.InferOutput<typeof OAuthConfigurationResponseSchema>

export const OAuthErrorTypeSchema = v.picklist([
  'invalid_request',
  'invalid_client',
  'invalid_grant',
  'invalid_token',
  'consent_required',
  'interaction_required',
  'login_required',
  'unauthorized_client',
  'invalid_scope',
  'server_error',
  'unsupported_grant_type',
  'unsupported_response_type',
  'access_denied',
  'change_password_required',
  'not_licensed',
  'two_factor_required',
  'authorization_pending',
  'expired_token',
  'unsupported_token_type',
  'invalid_dpop_proof',
  'invalid_target',
])

export type OAuthErrorType = v.InferOutput<typeof OAuthErrorTypeSchema>

export const OAuthErrorReasonSchema = v.picklist([
  'auth_code_not_found',
  'access_token_malformed',
  'access_token_expired',
  'access_token_unavailable_for_processing',
  'access_token_failed_processing',
  'access_token_invalid',
  'access_token_required',
  'refresh_token_not_found',
  'refresh_token_type_not_supported',
  'id_token_invalid',
  'unsupported_token_type',
  'token_type_hint_mismatch',
  'invalid_client_id',
  'invalid_expires_in',
  'invalid_user_credentials',
  'invalid_grant_type',
  'invalid_origin',
  'invalid_origin_opaque',
  'invalid_pkce_code_verifier',
  'invalid_pkce_code_challenge',
  'invalid_pkce_code_challenge_method',
  'invalid_prompt',
  'invalid_redirect_uri',
  'invalid_resource_cardinality',
  'invalid_response_mode',
  'invalid_response_type',
  'invalid_id_token_hint',
  'invalid_post_logout_redirect_uri',
  'invalid_device_code',
  'invalid_user_code',
  'invalid_additional_client_id',
  'invalid_target_entity_scope',
  'invalid_entity_permission_scope',
  'invalid_user_id',
  'invalid_tenant_id',
  'resource_parameter_not_supported',
  'grant_type_disabled',
  'missing_client_id',
  'missing_client_secret',
  'missing_code',
  'missing_code_challenge',
  'missing_code_verifier',
  'missing_device_code',
  'missing_grant_type',
  'missing_redirect_uri',
  'missing_refresh_token',
  'missing_response_type',
  'missing_token',
  'missing_user_code',
  'missing_user_id',
  'missing_verification_uri',
  'missing_tenant_id',
  'login_prevented',
  'not_licensed',
  'user_code_expired',
  'user_expired',
  'user_locked',
  'user_not_found',
  'client_authentication_missing',
  'invalid_client_authentication_scheme',
  'invalid_client_authentication',
  'client_id_mismatch',
  'change_password_administrative',
  'change_password_breached',
  'change_password_expired',
  'change_password_validation',
  'unknown',
  'missing_required_scope',
  'unknown_scope',
  'consent_canceled',
  'authentication_required',
  'email_verification_required',
  'multi_factor_challenge_required',
  'phone_verification_required',
  'registration_missing_requirement',
  'registration_required',
  'registration_verification_required',
  'consent_required',
  'audience_required',
  'invalid_audience',
  'invalid_intent',
  'invalid_jwt',
  'invalid_scope',
  'invalid_state',
  'invalid_resource',
  'lambda_denied',
])

export type OAuthErrorReason = v.InferOutput<typeof OAuthErrorReasonSchema>

export const OAuthErrorSchema = v.pipe(
  v.partial(
    v.object({
      change_password_id: v.string(),
      error_description: v.string(),
      error: OAuthErrorTypeSchema,
      error_uri: v.string(),
      two_factor_methods: v.array(TwoFactorMethodSchema),
      error_reason: OAuthErrorReasonSchema,
      two_factor_id: v.string(),
    }),
  ),
  v.description(''),
)

export type OAuthError = v.InferOutput<typeof OAuthErrorSchema>

export const OAuthResponseSchema = v.pipe(v.partial(v.object({})), v.description(''))

export type OAuthResponse = v.InferOutput<typeof OAuthResponseSchema>

export const ObjectIdentifiableSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A marker interface indicating this event is an event that can supply a linked object Id.',
  ),
)

export type ObjectIdentifiable = v.InferOutput<typeof ObjectIdentifiableSchema>

export const OpenIdConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      authorization_endpoint: v.string(),
      authorization_response_iss_parameter_supported: v.boolean(),
      backchannel_logout_supported: v.boolean(),
      claims_supported: v.array(v.string()),
      client_id_metadata_document_supported: v.boolean(),
      code_challenge_methods_supported: v.array(v.string()),
      device_authorization_endpoint: v.string(),
      dpop_signing_alg_values_supported: v.array(v.string()),
      end_session_endpoint: v.string(),
      frontchannel_logout_supported: v.boolean(),
      grant_types_supported: v.array(v.string()),
      id_token_signing_alg_values_supported: v.array(v.string()),
      issuer: v.string(),
      jwks_uri: v.string(),
      response_modes_supported: v.array(v.string()),
      response_types_supported: v.array(v.string()),
      scopes_supported: v.array(v.string()),
      subject_types_supported: v.array(v.string()),
      token_endpoint: v.string(),
      token_endpoint_auth_methods_supported: v.array(v.string()),
      userinfo_endpoint: v.string(),
      userinfo_signing_alg_values_supported: v.array(v.string()),
    }),
  ),
  v.description(
    'OpenID Connect Configuration as described by the <a href="https:openid.netspecsopenid-connect-discovery-1_0.html#ProviderMetadata">OpenID  Provider Metadata<a>.',
  ),
)

export type OpenIdConfiguration = v.InferOutput<typeof OpenIdConfigurationSchema>

export const PasswordBreachDetectionSchema = v.pipe(
  v.partial(
    v.object({
      matchMode: BreachMatchModeSchema,
      notifyUserEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      onLogin: BreachActionSchema,
      enabled: v.boolean(),
    }),
  ),
  v.description(''),
)

export type PasswordBreachDetection = v.InferOutput<typeof PasswordBreachDetectionSchema>

export const PasswordEncryptionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      encryptionScheme: v.string(),
      encryptionSchemeFactor: v.pipe(v.number(), v.integer()),
      modifyEncryptionSchemeOnLogin: v.boolean(),
    }),
  ),
  v.description('Password Encryption Scheme Configuration'),
)

export type PasswordEncryptionConfiguration = v.InferOutput<
  typeof PasswordEncryptionConfigurationSchema
>

export const PasswordTypeSchema = v.pipe(
  v.picklist(['PLAINTEXT', 'HASHED']),
  v.description('Indicates whether a password is plaintext or hashed'),
)

export type PasswordType = v.InferOutput<typeof PasswordTypeSchema>

export const RememberPreviousPasswordsSchema = v.pipe(
  v.partial(v.object({ count: v.pipe(v.number(), v.integer()), enabled: v.boolean() })),
  v.description(''),
)

export type RememberPreviousPasswords = v.InferOutput<typeof RememberPreviousPasswordsSchema>

export const PasswordValidationRulesSchema = v.pipe(
  v.partial(
    v.object({
      breachDetection: PasswordBreachDetectionSchema,
      disallowUserLoginId: v.boolean(),
      maxLength: v.pipe(v.number(), v.integer()),
      minLength: v.pipe(v.number(), v.integer()),
      rememberPreviousPasswords: RememberPreviousPasswordsSchema,
      requireMixedCase: v.boolean(),
      requireNonAlpha: v.boolean(),
      requireNumber: v.boolean(),
      validateOnLogin: v.boolean(),
    }),
  ),
  v.description(''),
)

export type PasswordValidationRules = v.InferOutput<typeof PasswordValidationRulesSchema>

export const PasswordValidationRulesResponseSchema = v.pipe(
  v.partial(v.object({ passwordValidationRules: PasswordValidationRulesSchema })),
  v.description(''),
)

export type PasswordValidationRulesResponse = v.InferOutput<
  typeof PasswordValidationRulesResponseSchema
>

export const PasswordlessIdentityProviderSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Interface for all identity providers that are passwordless and do not accept a password.',
  ),
)

export type PasswordlessIdentityProvider = v.InferOutput<typeof PasswordlessIdentityProviderSchema>

export const PasswordlessLoginRequestSchema = v.pipe(
  v.partial(
    v.object({
      code: v.string(),
      oneTimeCode: v.string(),
      twoFactorTrustId: v.string(),
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      botDetectionScore: v.number(),
      ipAddress: v.string(),
      metaData: MetaDataSchema,
      newDevice: v.boolean(),
      noJWT: v.boolean(),
    }),
  ),
  v.description(''),
)

export type PasswordlessLoginRequest = v.InferOutput<typeof PasswordlessLoginRequestSchema>

export const PasswordlessSendRequestSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      code: v.string(),
      loginId: v.string(),
      state: v.record(v.string(), v.object({})),
    }),
  ),
  v.description(''),
)

export type PasswordlessSendRequest = v.InferOutput<typeof PasswordlessSendRequestSchema>

export const PasswordlessStartRequestSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      loginId: v.string(),
      loginIdTypes: v.array(v.string()),
      loginStrategy: PasswordlessStrategySchema,
      state: v.record(v.string(), v.object({})),
    }),
  ),
  v.description(''),
)

export type PasswordlessStartRequest = v.InferOutput<typeof PasswordlessStartRequestSchema>

export const PasswordlessStartResponseSchema = v.pipe(
  v.partial(v.object({ code: v.string(), oneTimeCode: v.string() })),
  v.description(''),
)

export type PasswordlessStartResponse = v.InferOutput<typeof PasswordlessStartResponseSchema>

export const PendingResponseSchema = v.pipe(
  v.partial(v.object({ users: v.array(UserSchema) })),
  v.description(''),
)

export type PendingResponse = v.InferOutput<typeof PendingResponseSchema>

export const PhoneUnverifiedOptionsSchema = v.pipe(
  v.partial(
    v.object({ allowPhoneNumberChangeWhenGated: v.boolean(), behavior: UnverifiedBehaviorSchema }),
  ),
  v.description('Configuration for unverified phone number identities.'),
)

export type PhoneUnverifiedOptions = v.InferOutput<typeof PhoneUnverifiedOptionsSchema>

export const TokenExchangePolicyDecisionSchema = v.pipe(
  v.picklist(['ALLOW', 'DENY', 'ERROR']),
  v.description('The decision returned by the policy engine.'),
)

export type TokenExchangePolicyDecision = v.InferOutput<typeof TokenExchangePolicyDecisionSchema>

export const TokenExchangePolicyEngineSchema = v.pipe(
  v.picklist(['ENTITY', 'LAMBDA']),
  v.description('The policy engine used to authorize an RFC 8693 token exchange request.'),
)

export type TokenExchangePolicyEngine = v.InferOutput<typeof TokenExchangePolicyEngineSchema>

export const PolicyInfoSchema = v.pipe(
  v.partial(
    v.object({
      decision: TokenExchangePolicyDecisionSchema,
      decisionDurationMs: v.pipe(v.number(), v.integer()),
      engine: TokenExchangePolicyEngineSchema,
    }),
  ),
  v.description('Nested structure for policy evaluation information in the webhook payload.'),
)

export type PolicyInfo = v.InferOutput<typeof PolicyInfoSchema>

export const PolicyLambdaContextSchema = v.pipe(
  v.partial(
    v.object({
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description('Immutable context provided to a Token Exchange Policy Lambda.'),
)

export type PolicyLambdaContext = v.InferOutput<typeof PolicyLambdaContextSchema>

export const SubjectTokenValidationStatusSchema = v.pipe(
  v.picklist(['AUTHORITATIVE', 'BEST_EFFORT', 'FAILED']),
  v.description(
    'How much confidence we have in the validation of the subject token that was presented. These values are specified by the ARC and are  stored by name, so they may not be renamed without a migration.',
  ),
)

export type SubjectTokenValidationStatus = v.InferOutput<typeof SubjectTokenValidationStatusSchema>

export const PolicyLambdaExchangeSchema = v.pipe(
  v.partial(
    v.object({
      clientId: v.string(),
      requestedAudiencesAndResources: v.array(v.string()),
      requestedScopes: v.array(v.string()),
      subjectTokenClaims: v.record(v.string(), v.object({})),
      subjectTokenValidationStatus: SubjectTokenValidationStatusSchema,
    }),
  ),
  v.description('Immutable request data provided to a Token Exchange Policy Lambda.'),
)

export type PolicyLambdaExchange = v.InferOutput<typeof PolicyLambdaExchangeSchema>

export const PolicyLambdaResultSchema = v.pipe(
  v.partial(
    v.object({
      decision: TokenExchangePolicyDecisionSchema,
      denial: DenialSchema,
      granted: GrantedSchema,
    }),
  ),
  v.description('Mutable decision written by a Token Exchange Policy Lambda.'),
)

export type PolicyLambdaResult = v.InferOutput<typeof PolicyLambdaResultSchema>

export const PreviewMessageTemplateRequestSchema = v.pipe(
  v.partial(v.object({ locale: LocaleSchema, messageTemplate: MessageTemplateSchema })),
  v.description(''),
)

export type PreviewMessageTemplateRequest = v.InferOutput<
  typeof PreviewMessageTemplateRequestSchema
>

export const SMSMessageSchema = v.pipe(
  v.partial(
    v.object({
      code: v.string(),
      phoneNumber: v.string(),
      textMessage: v.string(),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(''),
)

export type SMSMessage = v.InferOutput<typeof SMSMessageSchema>

export const PreviewMessageTemplateResponseSchema = v.pipe(
  v.partial(
    v.object({ errors: ErrorsSchema, message: SMSMessageSchema, previewMessage: v.string() }),
  ),
  v.description(''),
)

export type PreviewMessageTemplateResponse = v.InferOutput<
  typeof PreviewMessageTemplateResponseSchema
>

export const PreviewRequestSchema = v.pipe(
  v.partial(v.object({ emailTemplate: EmailTemplateSchema, locale: LocaleSchema })),
  v.description(''),
)

export type PreviewRequest = v.InferOutput<typeof PreviewRequestSchema>

export const PreviewResponseSchema = v.pipe(
  v.partial(v.object({ email: EmailSchema, errors: ErrorsSchema })),
  v.description(''),
)

export type PreviewResponse = v.InferOutput<typeof PreviewResponseSchema>

export const PublicKeyCredentialTypeSchema = v.pipe(
  v.literal('publicKey'),
  v.description(
    'Defines valid credential types. This is an extension point in the WebAuthn spec. The only defined value at this time is "public-key"',
  ),
)

export type PublicKeyCredentialType = v.InferOutput<typeof PublicKeyCredentialTypeSchema>

export const PublicKeyCredentialDescriptorSchema = v.pipe(
  v.partial(
    v.object({
      id: v.string(),
      transports: v.array(v.string()),
      type: PublicKeyCredentialTypeSchema,
    }),
  ),
  v.description(
    'Contains attributes for the Relying Party to refer to an existing public key credential as an input parameter.',
  ),
)

export type PublicKeyCredentialDescriptor = v.InferOutput<
  typeof PublicKeyCredentialDescriptorSchema
>

export const WebAuthnRegistrationExtensionOptionsSchema = v.pipe(
  v.partial(v.object({ credProps: v.boolean() })),
  v.description('Options to request extensions during credential registration'),
)

export type WebAuthnRegistrationExtensionOptions = v.InferOutput<
  typeof WebAuthnRegistrationExtensionOptionsSchema
>

export const PublicKeyCredentialParametersSchema = v.pipe(
  v.partial(v.object({ alg: CoseAlgorithmIdentifierSchema, type: PublicKeyCredentialTypeSchema })),
  v.description('Supply information on credential type and algorithm to the <i>authenticator<i>.'),
)

export type PublicKeyCredentialParameters = v.InferOutput<
  typeof PublicKeyCredentialParametersSchema
>

export const PublicKeyCredentialRelyingPartyEntitySchema = v.pipe(
  v.partial(v.object({ id: v.string(), name: v.string() })),
  v.description(
    'Supply additional information about the Relying Party when creating a new credential',
  ),
)

export type PublicKeyCredentialRelyingPartyEntity = v.InferOutput<
  typeof PublicKeyCredentialRelyingPartyEntitySchema
>

export const PublicKeyCredentialUserEntitySchema = v.pipe(
  v.partial(v.object({ displayName: v.string(), id: v.string(), name: v.string() })),
  v.description(
    'Supply additional information about the user account when creating a new credential',
  ),
)

export type PublicKeyCredentialUserEntity = v.InferOutput<
  typeof PublicKeyCredentialUserEntitySchema
>

export const PublicKeyCredentialCreationOptionsSchema = v.pipe(
  v.partial(
    v.object({
      attestation: AttestationConveyancePreferenceSchema,
      authenticatorSelection: AuthenticatorSelectionCriteriaSchema,
      challenge: v.string(),
      excludeCredentials: v.array(PublicKeyCredentialDescriptorSchema),
      extensions: WebAuthnRegistrationExtensionOptionsSchema,
      pubKeyCredParams: v.array(PublicKeyCredentialParametersSchema),
      rp: PublicKeyCredentialRelyingPartyEntitySchema,
      timeout: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user: PublicKeyCredentialUserEntitySchema,
    }),
  ),
  v.description('Allows the Relying Party to specify desired attributes of a new credential.'),
)

export type PublicKeyCredentialCreationOptions = v.InferOutput<
  typeof PublicKeyCredentialCreationOptionsSchema
>

export const PublicKeyCredentialEntitySchema = v.pipe(
  v.partial(v.object({ name: v.string() })),
  v.description(
    'Describes a user account or WebAuthn Relying Party associated with a public key credential',
  ),
)

export type PublicKeyCredentialEntity = v.InferOutput<typeof PublicKeyCredentialEntitySchema>

export const PublicKeyCredentialRequestOptionsSchema = v.pipe(
  v.partial(
    v.object({
      allowCredentials: v.array(PublicKeyCredentialDescriptorSchema),
      challenge: v.string(),
      rpId: v.string(),
      timeout: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      userVerification: UserVerificationRequirementSchema,
    }),
  ),
  v.description(
    'Provides the <i>authenticator<i> with the data it needs to generate an assertion.',
  ),
)

export type PublicKeyCredentialRequestOptions = v.InferOutput<
  typeof PublicKeyCredentialRequestOptionsSchema
>

export const PublicKeyResponseSchema = v.pipe(
  v.partial(v.object({ publicKey: v.string(), publicKeys: v.record(v.string(), v.string()) })),
  v.description('JWT Public Key Response Object'),
)

export type PublicKeyResponse = v.InferOutput<typeof PublicKeyResponseSchema>

export const RateLimitedRequestConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      limit: v.pipe(v.number(), v.integer()),
      timePeriodInSeconds: v.pipe(v.number(), v.integer()),
      enabled: v.boolean(),
    }),
  ),
  v.description(''),
)

export type RateLimitedRequestConfiguration = v.InferOutput<
  typeof RateLimitedRequestConfigurationSchema
>

export const RawLoginSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      instant: ZonedDateTimeSchema,
      ipAddress: v.string(),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description('Raw login information for each time a user logs into an application.'),
)

export type RawLogin = v.InferOutput<typeof RawLoginSchema>

export const ReactorFeatureStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'DISCONNECTED', 'PENDING', 'DISABLED', 'UNKNOWN']),
  v.description(''),
)

export type ReactorFeatureStatus = v.InferOutput<typeof ReactorFeatureStatusSchema>

export const ReactorMetricsSchema = v.pipe(
  v.partial(
    v.object({
      breachedPasswordMetrics: v.record(v.string(), BreachedPasswordTenantMetricSchema),
      mfaMetrics: v.record(v.string(), MFATenantMetricSchema),
    }),
  ),
  v.description(''),
)

export type ReactorMetrics = v.InferOutput<typeof ReactorMetricsSchema>

export const ReactorMetricsResponseSchema = v.pipe(
  v.partial(v.object({ metrics: ReactorMetricsSchema })),
  v.description(''),
)

export type ReactorMetricsResponse = v.InferOutput<typeof ReactorMetricsResponseSchema>

export const ReactorRequestSchema = v.pipe(
  v.partial(v.object({ license: v.string(), licenseId: v.string() })),
  v.description('Request for managing FusionAuth Reactor and licenses.'),
)

export type ReactorRequest = v.InferOutput<typeof ReactorRequestSchema>

export const ReactorStatusSchema = v.pipe(
  v.partial(
    v.object({
      advancedIdentityProviders: ReactorFeatureStatusSchema,
      advancedLambdas: ReactorFeatureStatusSchema,
      advancedMultiFactorAuthentication: ReactorFeatureStatusSchema,
      advancedOAuthScopes: ReactorFeatureStatusSchema,
      advancedOAuthScopesCustomScopes: ReactorFeatureStatusSchema,
      advancedOAuthScopesThirdPartyApplications: ReactorFeatureStatusSchema,
      advancedRegistration: ReactorFeatureStatusSchema,
      applicationMultiFactorAuthentication: ReactorFeatureStatusSchema,
      applicationThemes: ReactorFeatureStatusSchema,
      breachedPasswordDetection: ReactorFeatureStatusSchema,
      cimd: ReactorFeatureStatusSchema,
      clientRiskConfiguration: ReactorFeatureStatusSchema,
      connectors: ReactorFeatureStatusSchema,
      dPoP: ReactorFeatureStatusSchema,
      entityManagement: ReactorFeatureStatusSchema,
      expiration: LocalDateSchema,
      imfaWebhooks: ReactorFeatureStatusSchema,
      intelligentMFA: ReactorFeatureStatusSchema,
      ipGeoLocation: ReactorFeatureStatusSchema,
      ipReputation: ReactorFeatureStatusSchema,
      legacyAdapter: ReactorFeatureStatusSchema,
      licenseAttributes: v.record(v.string(), v.string()),
      licensed: v.boolean(),
      multiFactorLambdas: ReactorFeatureStatusSchema,
      scimServer: ReactorFeatureStatusSchema,
      tenantManagerApplication: ReactorFeatureStatusSchema,
      threatDetection: ReactorFeatureStatusSchema,
      tokenExchange: ReactorFeatureStatusSchema,
      universalApplication: ReactorFeatureStatusSchema,
      userAgentReputation: ReactorFeatureStatusSchema,
      webAuthn: ReactorFeatureStatusSchema,
      webAuthnPlatformAuthenticators: ReactorFeatureStatusSchema,
      webAuthnRoamingAuthenticators: ReactorFeatureStatusSchema,
    }),
  ),
  v.description(''),
)

export type ReactorStatus = v.InferOutput<typeof ReactorStatusSchema>

export const ReactorResponseSchema = v.pipe(
  v.partial(v.object({ status: ReactorStatusSchema })),
  v.description(''),
)

export type ReactorResponse = v.InferOutput<typeof ReactorResponseSchema>

export const RecentLoginResponseSchema = v.pipe(
  v.partial(v.object({ logins: v.array(DisplayableRawLoginSchema) })),
  v.description('Response for the user login report.'),
)

export type RecentLoginResponse = v.InferOutput<typeof RecentLoginResponseSchema>

export const RefreshRequestSchema = v.pipe(
  v.partial(
    v.object({
      refreshToken: v.string(),
      timeToLiveInSeconds: v.pipe(v.number(), v.integer()),
      token: v.string(),
      eventInfo: EventInfoSchema,
    }),
  ),
  v.description(''),
)

export type RefreshRequest = v.InferOutput<typeof RefreshRequestSchema>

export const RefreshResponseSchema = v.pipe(v.partial(v.object({})), v.description(''))

export type RefreshResponse = v.InferOutput<typeof RefreshResponseSchema>

export const RefreshTokenAccessTokenRequestSchema = v.pipe(
  v.partial(
    v.object({
      client_id: v.string(),
      client_secret: v.string(),
      grant_type: v.string(),
      refresh_token: v.string(),
      scope: v.string(),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      user_code: v.string(),
    }),
  ),
  v.description('The request object to exchange a Refresh Token for an Access Token.'),
)

export type RefreshTokenAccessTokenRequest = v.InferOutput<
  typeof RefreshTokenAccessTokenRequestSchema
>

export const RefreshTokenImportRequestSchema = v.pipe(
  v.partial(
    v.object({ refreshTokens: v.array(RefreshTokenSchema), validateDbConstraints: v.boolean() }),
  ),
  v.description('Refresh Token Import request.'),
)

export type RefreshTokenImportRequest = v.InferOutput<typeof RefreshTokenImportRequestSchema>

export const RefreshTokenResponseSchema = v.pipe(
  v.partial(
    v.object({ refreshToken: RefreshTokenSchema, refreshTokens: v.array(RefreshTokenSchema) }),
  ),
  v.description('API response for retrieving Refresh Tokens'),
)

export type RefreshTokenResponse = v.InferOutput<typeof RefreshTokenResponseSchema>

export const RefreshTokenRevokeRequestSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      token: v.string(),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      eventInfo: EventInfoSchema,
    }),
  ),
  v.description(
    'Request for the Refresh Token API to revoke a refresh token rather than using the URL parameters.',
  ),
)

export type RefreshTokenRevokeRequest = v.InferOutput<typeof RefreshTokenRevokeRequestSchema>

export const RegistrationDeleteRequestSchema = v.pipe(
  v.partial(v.object({ eventInfo: EventInfoSchema })),
  v.description('Registration delete API request object.'),
)

export type RegistrationDeleteRequest = v.InferOutput<typeof RegistrationDeleteRequestSchema>

export const RegistrationReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      hourlyCounts: v.array(CountSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Response for the registration report.'),
)

export type RegistrationReportResponse = v.InferOutput<typeof RegistrationReportResponseSchema>

export const SendSetPasswordIdentityTypeSchema = v.pipe(
  v.picklist(['email', 'phone', 'doNotSend']),
  v.description(
    'Used to indicate which identity type a password "request" might go to. It could be  used for send set passwords or send password resets.',
  ),
)

export type SendSetPasswordIdentityType = v.InferOutput<typeof SendSetPasswordIdentityTypeSchema>

export const RegistrationRequestSchema = v.pipe(
  v.partial(
    v.object({
      disableDomainBlock: v.boolean(),
      generateAuthenticationToken: v.boolean(),
      registration: UserRegistrationSchema,
      sendSetPasswordEmail: v.boolean(),
      sendSetPasswordIdentityType: SendSetPasswordIdentityTypeSchema,
      skipRegistrationVerification: v.boolean(),
      skipVerification: v.boolean(),
      user: UserSchema,
      verificationIds: v.array(v.string()),
      eventInfo: EventInfoSchema,
    }),
  ),
  v.description('Registration API request object.'),
)

export type RegistrationRequest = v.InferOutput<typeof RegistrationRequestSchema>

export const VerificationIdSchema = v.partial(
  v.object({
    id: v.string(),
    oneTimeCode: v.string(),
    type: IdentityTypeSchema,
    value: v.string(),
  }),
)

export type VerificationId = v.InferOutput<typeof VerificationIdSchema>

export const RegistrationResponseSchema = v.pipe(
  v.partial(
    v.object({
      refreshToken: v.string(),
      refreshTokenId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      registration: UserRegistrationSchema,
      registrationVerificationId: v.string(),
      registrationVerificationOneTimeCode: v.string(),
      token: v.string(),
      tokenExpirationInstant: ZonedDateTimeSchema,
      user: UserSchema,
      verificationIds: v.array(VerificationIdSchema),
    }),
  ),
  v.description('Registration API request object.'),
)

export type RegistrationResponse = v.InferOutput<typeof RegistrationResponseSchema>

export const ReindexRequestSchema = v.pipe(
  v.partial(v.object({ index: v.string() })),
  v.description('Reindex API request'),
)

export type ReindexRequest = v.InferOutput<typeof ReindexRequestSchema>

export const ReloadRequestSchema = v.pipe(
  v.partial(v.object({ names: v.array(v.string()) })),
  v.description(''),
)

export type ReloadRequest = v.InferOutput<typeof ReloadRequestSchema>

export const RequiredLambdaResultSchema = v.pipe(
  v.partial(v.object({ required: v.boolean(), sendSuspiciousLoginEvent: v.boolean() })),
  v.description("Represents the inbound lambda parameter 'result' for MFA Required lambdas."),
)

export type RequiredLambdaResult = v.InferOutput<typeof RequiredLambdaResultSchema>

export const RequiresCORSConfigurationSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Interface describing the need for CORS configuration.'),
)

export type RequiresCORSConfiguration = v.InferOutput<typeof RequiresCORSConfigurationSchema>

export const RetrieveUserCodeRequestSchema = v.pipe(
  v.partial(
    v.object({
      client_id: v.string(),
      client_secret: v.string(),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      user_code: v.string(),
    }),
  ),
  v.description(
    'The request object for retrieving a user code that is part of an in-progress Device Authorization Grant.',
  ),
)

export type RetrieveUserCodeRequest = v.InferOutput<typeof RetrieveUserCodeRequestSchema>

export const RetrieveUserCodeUsingAPIKeyRequestSchema = v.pipe(
  v.partial(
    v.object({
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      user_code: v.string(),
    }),
  ),
  v.description(
    'The request object for retrieving a user code that is part of an in-progress Device Authorization Grant using an API key',
  ),
)

export type RetrieveUserCodeUsingAPIKeyRequest = v.InferOutput<
  typeof RetrieveUserCodeUsingAPIKeyRequestSchema
>

export const SAMLv2ApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      buttonImageURL: v.pipe(v.string(), v.url()),
      buttonText: v.string(),
      data: v.record(v.string(), v.object({})),
      createRegistration: v.boolean(),
    }),
  ),
  v.description(''),
)

export type SAMLv2ApplicationConfiguration = v.InferOutput<
  typeof SAMLv2ApplicationConfigurationSchema
>

export const SAMLv2IdPInitiatedApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({ data: v.record(v.string(), v.object({})), createRegistration: v.boolean() }),
  ),
  v.description(''),
)

export type SAMLv2IdPInitiatedApplicationConfiguration = v.InferOutput<
  typeof SAMLv2IdPInitiatedApplicationConfigurationSchema
>

export const SMSMessageTemplateSchema = v.pipe(
  v.partial(
    v.object({
      defaultTemplate: v.string(),
      localizedTemplates: LocalizedStringsSchema,
      data: v.record(v.string(), v.object({})),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
      type: MessageTypeSchema,
    }),
  ),
  v.description(''),
)

export type SMSMessageTemplate = v.InferOutput<typeof SMSMessageTemplateSchema>

export const UserSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      accurateTotal: v.boolean(),
      ids: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      nextResults: v.string(),
      query: v.string(),
      queryString: v.string(),
      sortFields: v.array(SortFieldSchema),
    }),
  ),
  v.description(
    'This class is the user query. It provides a build pattern as well as public fields for use on forms and in actions.',
  ),
)

export type UserSearchCriteria = v.InferOutput<typeof UserSearchCriteriaSchema>

export const SearchRequestSchema = v.pipe(
  v.partial(v.object({ search: UserSearchCriteriaSchema, expand: v.array(v.string()) })),
  v.description('Search API request.'),
)

export type SearchRequest = v.InferOutput<typeof SearchRequestSchema>

export const SearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      nextResults: v.string(),
      users: v.array(UserSchema),
      expandable: v.array(v.string()),
    }),
  ),
  v.description('Search API response.'),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const SearchResultsSchema = v.pipe(
  v.partial(
    v.object({
      nextResults: v.string(),
      results: v.array(v.object({})),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      totalEqualToActual: v.boolean(),
    }),
  ),
  v.description('Search results.'),
)

export type SearchResults = v.InferOutput<typeof SearchResultsSchema>

export const SecretResponseSchema = v.pipe(
  v.partial(v.object({ secret: v.string(), secretBase32Encoded: v.string() })),
  v.description(''),
)

export type SecretResponse = v.InferOutput<typeof SecretResponseSchema>

export const SecureIdentitySchema = v.pipe(
  v.partial(
    v.object({
      identities: v.array(UserIdentitySchema),
      breachedPasswordLastCheckedInstant: ZonedDateTimeSchema,
      breachedPasswordStatus: BreachedPasswordStatusSchema,
      connectorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      encryptionScheme: v.string(),
      factor: v.pipe(v.number(), v.integer()),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      lastLoginInstant: ZonedDateTimeSchema,
      password: v.string(),
      passwordChangeReason: ChangePasswordReasonSchema,
      passwordChangeRequired: v.boolean(),
      passwordLastUpdateInstant: ZonedDateTimeSchema,
      salt: v.string(),
      uniqueUsername: v.string(),
      username: v.string(),
      usernameStatus: ContentStatusSchema,
      verified: v.boolean(),
      verifiedInstant: ZonedDateTimeSchema,
    }),
  ),
  v.description(''),
)

export type SecureIdentity = v.InferOutput<typeof SecureIdentitySchema>

export const SendRequestSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      bccAddresses: v.array(v.string()),
      ccAddresses: v.array(v.string()),
      preferredLanguages: v.array(LocaleSchema),
      requestData: v.record(v.string(), v.object({})),
      toAddresses: v.array(EmailAddressSchema),
      userIds: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  ),
  v.description(''),
)

export type SendRequest = v.InferOutput<typeof SendRequestSchema>

export const SendResponseSchema = v.pipe(
  v.partial(
    v.object({
      anonymousResults: v.record(v.string(), EmailTemplateErrorsSchema),
      results: v.record(v.string(), EmailTemplateErrorsSchema),
    }),
  ),
  v.description(''),
)

export type SendResponse = v.InferOutput<typeof SendResponseSchema>

export const SimpleThemeVariablesSchema = v.pipe(
  v.partial(
    v.object({
      alertBackgroundColor: v.string(),
      alertFontColor: v.string(),
      backgroundImageURL: v.pipe(v.string(), v.url()),
      backgroundSize: v.string(),
      borderRadius: v.string(),
      deleteButtonColor: v.string(),
      deleteButtonFocusColor: v.string(),
      deleteButtonTextColor: v.string(),
      deleteButtonTextFocusColor: v.string(),
      errorFontColor: v.string(),
      errorIconColor: v.string(),
      favicons: v.array(FaviconSchema),
      fontColor: v.string(),
      fontFamily: v.string(),
      footerDisplay: v.boolean(),
      iconBackgroundColor: v.string(),
      iconColor: v.string(),
      infoIconColor: v.string(),
      inputBackgroundColor: v.string(),
      inputIconColor: v.string(),
      inputTextColor: v.string(),
      linkTextColor: v.string(),
      linkTextFocusColor: v.string(),
      logoImageSize: v.string(),
      logoImageURL: v.pipe(v.string(), v.url()),
      monoFontColor: v.string(),
      monoFontFamily: v.string(),
      pageBackgroundColor: v.string(),
      panelBackgroundColor: v.string(),
      primaryButtonColor: v.string(),
      primaryButtonFocusColor: v.string(),
      primaryButtonTextColor: v.string(),
      primaryButtonTextFocusColor: v.string(),
    }),
  ),
  v.description('Theme object for values used in the css variables for simple themes.'),
)

export type SimpleThemeVariables = v.InferOutput<typeof SimpleThemeVariablesSchema>

export const StatusResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The public Status API response'),
)

export type StatusResponse = v.InferOutput<typeof StatusResponseSchema>

export const SubjectTokenInfoSchema = v.pipe(
  v.partial(
    v.object({
      iss: v.string(),
      jti: v.string(),
      sub: v.string(),
      type: v.string(),
      validationStatus: SubjectTokenValidationStatusSchema,
    }),
  ),
  v.description('Nested structure for subject token information in the webhook payload.'),
)

export type SubjectTokenInfo = v.InferOutput<typeof SubjectTokenInfoSchema>

export const SupportsPostBindingsSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Helper interface that indicates an identity provider can be federated to using the HTTP POST method.',
  ),
)

export type SupportsPostBindings = v.InferOutput<typeof SupportsPostBindingsSchema>

export const TokenExchangeAuditLogConfigurationSchema = v.pipe(
  v.partial(v.object({ numberOfDaysToRetain: v.pipe(v.number(), v.integer()) })),
  v.description(
    'The system configuration for token exchange audit log data.  <p>  Deleting these entries is mandatory, so this configuration intentionally has no enabled flag. Token exchange volume can be high enough  that retaining entries indefinitely would grow the database without bound. Longer retention is served by ingesting the token exchange  webhooks into external storage.',
  ),
)

export type TokenExchangeAuditLogConfiguration = v.InferOutput<
  typeof TokenExchangeAuditLogConfigurationSchema
>

export const SystemTrustedProxyConfigurationPolicySchema = v.pipe(
  v.picklist(['All', 'OnlyConfigured']),
  v.description(''),
)

export type SystemTrustedProxyConfigurationPolicy = v.InferOutput<
  typeof SystemTrustedProxyConfigurationPolicySchema
>

export const SystemTrustedProxyConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      trustPolicy: SystemTrustedProxyConfigurationPolicySchema,
      trusted: v.array(v.string()),
    }),
  ),
  v.description(''),
)

export type SystemTrustedProxyConfiguration = v.InferOutput<
  typeof SystemTrustedProxyConfigurationSchema
>

export const UIConfigurationSchema = v.partial(
  v.object({ headerColor: v.string(), logoURL: v.string(), menuFontColor: v.string() }),
)

export type UIConfiguration = v.InferOutput<typeof UIConfigurationSchema>

export const UsageDataConfigurationSchema = v.pipe(
  v.partial(
    v.object({ numberOfDaysToRetain: v.pipe(v.number(), v.integer()), enabled: v.boolean() }),
  ),
  v.description('Config for Usage Data  Stats'),
)

export type UsageDataConfiguration = v.InferOutput<typeof UsageDataConfigurationSchema>

export const WebhookEventLogConfigurationSchema = v.pipe(
  v.partial(v.object({ delete: DeleteConfigurationSchema, enabled: v.boolean() })),
  v.description('The system configuration for Webhook Event Log data.'),
)

export type WebhookEventLogConfiguration = v.InferOutput<typeof WebhookEventLogConfigurationSchema>

export const SystemConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      auditLogConfiguration: AuditLogConfigurationSchema,
      corsConfiguration: CORSConfigurationSchema,
      data: v.record(v.string(), v.object({})),
      eventLogConfiguration: EventLogConfigurationSchema,
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      loginRecordConfiguration: LoginRecordConfigurationSchema,
      reportTimezone: ZoneIdSchema,
      tokenExchangeAuditLogConfiguration: TokenExchangeAuditLogConfigurationSchema,
      trustedProxyConfiguration: SystemTrustedProxyConfigurationSchema,
      uiConfiguration: UIConfigurationSchema,
      usageDataConfiguration: UsageDataConfigurationSchema,
      webhookEventLogConfiguration: WebhookEventLogConfigurationSchema,
    }),
  ),
  v.description(''),
)

export type SystemConfiguration = v.InferOutput<typeof SystemConfigurationSchema>

export const SystemConfigurationRequestSchema = v.pipe(
  v.partial(v.object({ systemConfiguration: SystemConfigurationSchema })),
  v.description('Request for the system configuration API.'),
)

export type SystemConfigurationRequest = v.InferOutput<typeof SystemConfigurationRequestSchema>

export const SystemConfigurationResponseSchema = v.pipe(
  v.partial(v.object({ systemConfiguration: SystemConfigurationSchema })),
  v.description('Response for the system configuration API.'),
)

export type SystemConfigurationResponse = v.InferOutput<typeof SystemConfigurationResponseSchema>

export const SystemLogsExportRequestSchema = v.pipe(
  v.partial(
    v.object({
      includeArchived: v.boolean(),
      lastNBytes: v.pipe(v.number(), v.integer()),
      dateTimeSecondsFormat: v.string(),
      zoneId: ZoneIdSchema,
    }),
  ),
  v.description(''),
)

export type SystemLogsExportRequest = v.InferOutput<typeof SystemLogsExportRequestSchema>

export const TemplatesSchema = v.partial(
  v.object({
    accountEdit: v.string(),
    accountIndex: v.string(),
    accountTwoFactorDisable: v.string(),
    accountTwoFactorEdit: v.string(),
    accountTwoFactorEnable: v.string(),
    accountTwoFactorIndex: v.string(),
    accountWebAuthnAdd: v.string(),
    accountWebAuthnDelete: v.string(),
    accountWebAuthnIndex: v.string(),
    confirmationRequired: v.string(),
    emailComplete: v.string(),
    emailSent: v.string(),
    emailVerificationRequired: v.string(),
    emailVerify: v.string(),
    helpers: v.string(),
    index: v.string(),
    oauth2Authorize: v.string(),
    oauth2AuthorizedNotRegistered: v.string(),
    oauth2ChildRegistrationNotAllowed: v.string(),
    oauth2ChildRegistrationNotAllowedComplete: v.string(),
    oauth2CompleteRegistration: v.string(),
    oauth2Consent: v.string(),
    oauth2Device: v.string(),
    oauth2DeviceComplete: v.string(),
    oauth2Error: v.string(),
    oauth2Logout: v.string(),
    oauth2Passwordless: v.string(),
    oauth2Register: v.string(),
    oauth2StartIdPLink: v.string(),
    oauth2TwoFactor: v.string(),
    oauth2TwoFactorEnable: v.string(),
    oauth2TwoFactorEnableComplete: v.string(),
    oauth2TwoFactorMethods: v.string(),
    oauth2Wait: v.string(),
    oauth2WebAuthn: v.string(),
    oauth2WebAuthnReauth: v.string(),
    oauth2WebAuthnReauthEnable: v.string(),
    passwordChange: v.string(),
    passwordComplete: v.string(),
    passwordForgot: v.string(),
    passwordSent: v.string(),
    phoneComplete: v.string(),
    phoneSent: v.string(),
    phoneVerificationRequired: v.string(),
    phoneVerify: v.string(),
    registrationComplete: v.string(),
    registrationSent: v.string(),
    registrationVerificationRequired: v.string(),
    registrationVerify: v.string(),
    samlv2Logout: v.string(),
    unauthorized: v.string(),
    emailSend: v.string(),
    registrationSend: v.string(),
  }),
)

export type Templates = v.InferOutput<typeof TemplatesSchema>

export const TenantAccessControlConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      uiIPAccessControlListId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(''),
)

export type TenantAccessControlConfiguration = v.InferOutput<
  typeof TenantAccessControlConfigurationSchema
>

export const TenantCaptchaConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      captchaMethod: CaptchaMethodSchema,
      secretKey: v.string(),
      siteKey: v.string(),
      threshold: v.number(),
      enabled: v.boolean(),
    }),
  ),
  v.description(''),
)

export type TenantCaptchaConfiguration = v.InferOutput<typeof TenantCaptchaConfigurationSchema>

export const TenantFormConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      adminUserFormId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(''),
)

export type TenantFormConfiguration = v.InferOutput<typeof TenantFormConfigurationSchema>

export const TenantLambdaConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      loginValidationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      multiFactorRequirementId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      scimEnterpriseUserRequestConverterId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      scimEnterpriseUserResponseConverterId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      scimGroupRequestConverterId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      scimGroupResponseConverterId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      scimUserRequestConverterId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      scimUserResponseConverterId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(''),
)

export type TenantLambdaConfiguration = v.InferOutput<typeof TenantLambdaConfigurationSchema>

export const TenantLoginConfigurationSchema = v.pipe(
  v.partial(v.object({ requireAuthentication: v.boolean() })),
  v.description(''),
)

export type TenantLoginConfiguration = v.InferOutput<typeof TenantLoginConfigurationSchema>

export const TenantMultiFactorConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      authenticator: MultiFactorAuthenticatorMethodSchema,
      debug: v.boolean(),
      email: MultiFactorEmailMethodSchema,
      loginPolicy: MultiFactorLoginPolicySchema,
      sms: MultiFactorSMSMethodSchema,
      voice: MultiFactorVoiceMethodSchema,
    }),
  ),
  v.description(''),
)

export type TenantMultiFactorConfiguration = v.InferOutput<
  typeof TenantMultiFactorConfigurationSchema
>

export const TenantOAuth2ConfigurationSchema = v.partial(
  v.object({
    clientCredentialsAccessTokenPopulateLambdaId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
)

export type TenantOAuth2Configuration = v.InferOutput<typeof TenantOAuth2ConfigurationSchema>

export const TenantPhoneConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      adminTwoFactorMethodRemoveTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      forgotPasswordTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identityUpdateTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      implicitPhoneVerificationAllowed: v.boolean(),
      loginIdInUseOnCreateTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      loginIdInUseOnUpdateTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      loginNewDeviceTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      loginSuspiciousTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      messengerId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      passwordResetSuccessTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      passwordUpdateTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      passwordlessTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      setPasswordTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      twoFactorMethodAddTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      twoFactorMethodRemoveTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      unverified: PhoneUnverifiedOptionsSchema,
      verificationCompleteTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      verificationStrategy: VerificationStrategySchema,
      verificationTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      verifyPhoneNumber: v.boolean(),
    }),
  ),
  v.description('Hold tenant phone configuration for passwordless and verification cases.'),
)

export type TenantPhoneConfiguration = v.InferOutput<typeof TenantPhoneConfigurationSchema>

export const TenantRateLimitConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      cimdClientRegistration: RateLimitedRequestConfigurationSchema,
      failedLogin: RateLimitedRequestConfigurationSchema,
      forgotPassword: RateLimitedRequestConfigurationSchema,
      sendEmailVerification: RateLimitedRequestConfigurationSchema,
      sendPasswordless: RateLimitedRequestConfigurationSchema,
      sendPasswordlessPhone: RateLimitedRequestConfigurationSchema,
      sendPhoneVerification: RateLimitedRequestConfigurationSchema,
      sendRegistrationVerification: RateLimitedRequestConfigurationSchema,
      sendTwoFactor: RateLimitedRequestConfigurationSchema,
    }),
  ),
  v.description(''),
)

export type TenantRateLimitConfiguration = v.InferOutput<typeof TenantRateLimitConfigurationSchema>

export const TenantRegistrationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      blockedDomains: v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  v.description(''),
)

export type TenantRegistrationConfiguration = v.InferOutput<
  typeof TenantRegistrationConfigurationSchema
>

export const TenantSCIMServerConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      clientEntityTypeId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      schemas: v.record(v.string(), v.object({})),
      serverEntityTypeId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      enabled: v.boolean(),
    }),
  ),
  v.description(''),
)

export type TenantSCIMServerConfiguration = v.InferOutput<
  typeof TenantSCIMServerConfigurationSchema
>

export const TenantSSOConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      allowAccessTokenBootstrap: v.boolean(),
      deviceTrustTimeToLiveInSeconds: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description(''),
)

export type TenantSSOConfiguration = v.InferOutput<typeof TenantSSOConfigurationSchema>

export const TenantTokenExchangeConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      allowedIssuers: v.array(v.string()),
      debug: v.boolean(),
      maxClaimDepth: v.pipe(v.number(), v.integer()),
      policyEngine: TokenExchangePolicyEngineSchema,
      policyEngineLambdaId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      populateLambdaId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      enabled: v.boolean(),
    }),
  ),
  v.description('Tenant level configuration for RFC 8693 token exchange.'),
)

export type TenantTokenExchangeConfiguration = v.InferOutput<
  typeof TenantTokenExchangeConfigurationSchema
>

export const TenantUserDeletePolicySchema = v.pipe(
  v.partial(v.object({ unverified: TimeBasedDeletePolicySchema })),
  v.description('A Tenant-level policy for deleting Users.'),
)

export type TenantUserDeletePolicy = v.InferOutput<typeof TenantUserDeletePolicySchema>

export const UniqueUsernameStrategySchema = v.picklist(['Always', 'OnCollision'])

export type UniqueUsernameStrategy = v.InferOutput<typeof UniqueUsernameStrategySchema>

export const UniqueUsernameConfigurationSchema = v.partial(
  v.object({
    numberOfDigits: v.pipe(v.number(), v.integer()),
    separator: v.string(),
    strategy: UniqueUsernameStrategySchema,
    enabled: v.boolean(),
  }),
)

export type UniqueUsernameConfiguration = v.InferOutput<typeof UniqueUsernameConfigurationSchema>

export const TenantUsernameConfigurationSchema = v.pipe(
  v.partial(v.object({ unique: UniqueUsernameConfigurationSchema })),
  v.description(''),
)

export type TenantUsernameConfiguration = v.InferOutput<typeof TenantUsernameConfigurationSchema>

export const TenantWebAuthnWorkflowConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      authenticatorAttachmentPreference: AuthenticatorAttachmentPreferenceSchema,
      userVerificationRequirement: UserVerificationRequirementSchema,
      enabled: v.boolean(),
    }),
  ),
  v.description(''),
)

export type TenantWebAuthnWorkflowConfiguration = v.InferOutput<
  typeof TenantWebAuthnWorkflowConfigurationSchema
>

export const TenantWebAuthnConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      bootstrapWorkflow: TenantWebAuthnWorkflowConfigurationSchema,
      debug: v.boolean(),
      reauthenticationWorkflow: TenantWebAuthnWorkflowConfigurationSchema,
      relyingPartyId: v.string(),
      relyingPartyName: v.string(),
      enabled: v.boolean(),
    }),
  ),
  v.description('Tenant-level configuration for WebAuthn'),
)

export type TenantWebAuthnConfiguration = v.InferOutput<typeof TenantWebAuthnConfigurationSchema>

export const TenantSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      accessControlConfiguration: TenantAccessControlConfigurationSchema,
      baseURL: v.pipe(v.string(), v.url()),
      captchaConfiguration: TenantCaptchaConfigurationSchema,
      clientRiskConfiguration: ClientRiskConfigurationSchema,
      configured: v.boolean(),
      connectorPolicies: v.array(ConnectorPolicySchema),
      emailConfiguration: EmailConfigurationSchema,
      eventConfiguration: EventConfigurationSchema,
      externalIdentifierConfiguration: ExternalIdentifierConfigurationSchema,
      failedAuthenticationConfiguration: FailedAuthenticationConfigurationSchema,
      familyConfiguration: FamilyConfigurationSchema,
      formConfiguration: TenantFormConfigurationSchema,
      httpSessionMaxInactiveInterval: v.pipe(v.number(), v.integer()),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      issuer: v.string(),
      jwtConfiguration: JWTConfigurationSchema,
      lambdaConfiguration: TenantLambdaConfigurationSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      loginConfiguration: TenantLoginConfigurationSchema,
      logoutURL: v.pipe(v.string(), v.url()),
      maximumPasswordAge: MaximumPasswordAgeSchema,
      minimumPasswordAge: MinimumPasswordAgeSchema,
      multiFactorConfiguration: TenantMultiFactorConfigurationSchema,
      name: v.string(),
      oauthConfiguration: TenantOAuth2ConfigurationSchema,
      passwordEncryptionConfiguration: PasswordEncryptionConfigurationSchema,
      passwordValidationRules: PasswordValidationRulesSchema,
      phoneConfiguration: TenantPhoneConfigurationSchema,
      rateLimitConfiguration: TenantRateLimitConfigurationSchema,
      registrationConfiguration: TenantRegistrationConfigurationSchema,
      scimServerConfiguration: TenantSCIMServerConfigurationSchema,
      ssoConfiguration: TenantSSOConfigurationSchema,
      state: ObjectStateSchema,
      themeId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tokenExchangeConfiguration: TenantTokenExchangeConfigurationSchema,
      userDeletePolicy: TenantUserDeletePolicySchema,
      usernameConfiguration: TenantUsernameConfigurationSchema,
      webAuthnConfiguration: TenantWebAuthnConfigurationSchema,
    }),
  ),
  v.description(''),
)

export type Tenant = v.InferOutput<typeof TenantSchema>

export const TenantDeleteRequestSchema = v.pipe(
  v.partial(v.object({ async: v.boolean(), eventInfo: EventInfoSchema })),
  v.description(
    'Request for the Tenant API to delete a tenant rather than using the URL parameters.',
  ),
)

export type TenantDeleteRequest = v.InferOutput<typeof TenantDeleteRequestSchema>

export const TenantManagerApplicationConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description('Tenant Manager application configuration.'),
)

export type TenantManagerApplicationConfiguration = v.InferOutput<
  typeof TenantManagerApplicationConfigurationSchema
>

export const TenantManagerIdentityProviderTypeConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      defaultAttributeMappings: v.record(v.string(), v.string()),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      linkingStrategy: IdentityProviderLinkingStrategySchema,
      type: IdentityProviderTypeSchema,
      enabled: v.boolean(),
    }),
  ),
  v.description('Configuration object for identity provider types allowed in Tenant Manager'),
)

export type TenantManagerIdentityProviderTypeConfiguration = v.InferOutput<
  typeof TenantManagerIdentityProviderTypeConfigurationSchema
>

export const TenantManagerConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      applicationConfigurations: v.array(TenantManagerApplicationConfigurationSchema),
      attributeFormId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      brandName: v.string(),
      identityProviderTypeConfigurations: v.record(
        v.string(),
        TenantManagerIdentityProviderTypeConfigurationSchema,
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
    }),
  ),
  v.description('Configuration object for the Tenant Manager.'),
)

export type TenantManagerConfiguration = v.InferOutput<typeof TenantManagerConfigurationSchema>

export const TenantManagerConfigurationRequestSchema = v.pipe(
  v.partial(v.object({ tenantManagerConfiguration: TenantManagerConfigurationSchema })),
  v.description('The Tenant Manager configuration request object'),
)

export type TenantManagerConfigurationRequest = v.InferOutput<
  typeof TenantManagerConfigurationRequestSchema
>

export const TenantManagerConfigurationResponseSchema = v.pipe(
  v.partial(v.object({ tenantManagerConfiguration: TenantManagerConfigurationSchema })),
  v.description('The Tenant Manager configuration response object'),
)

export type TenantManagerConfigurationResponse = v.InferOutput<
  typeof TenantManagerConfigurationResponseSchema
>

export const TenantManagerIdentityProviderTypeConfigurationRequestSchema = v.pipe(
  v.partial(v.object({ typeConfiguration: TenantManagerIdentityProviderTypeConfigurationSchema })),
  v.description('The Tenant Manager IdP type configuration request object'),
)

export type TenantManagerIdentityProviderTypeConfigurationRequest = v.InferOutput<
  typeof TenantManagerIdentityProviderTypeConfigurationRequestSchema
>

export const TenantManagerIdentityProviderTypeConfigurationResponseSchema = v.pipe(
  v.partial(v.object({ typeConfiguration: TenantManagerIdentityProviderTypeConfigurationSchema })),
  v.description('The Tenant Manager IdP type configuration response object'),
)

export type TenantManagerIdentityProviderTypeConfigurationResponse = v.InferOutput<
  typeof TenantManagerIdentityProviderTypeConfigurationResponseSchema
>

export const TenantRequestSchema = v.pipe(
  v.partial(
    v.object({
      sourceTenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tenant: TenantSchema,
      webhookIds: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      eventInfo: EventInfoSchema,
    }),
  ),
  v.description(''),
)

export type TenantRequest = v.InferOutput<typeof TenantRequestSchema>

export const TenantResponseSchema = v.pipe(
  v.partial(v.object({ tenant: TenantSchema, tenants: v.array(TenantSchema) })),
  v.description(''),
)

export type TenantResponse = v.InferOutput<typeof TenantResponseSchema>

export const TenantSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for Tenants'),
)

export type TenantSearchCriteria = v.InferOutput<typeof TenantSearchCriteriaSchema>

export const TenantSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: TenantSearchCriteriaSchema })),
  v.description('Search request for Tenants'),
)

export type TenantSearchRequest = v.InferOutput<typeof TenantSearchRequestSchema>

export const TenantSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      tenants: v.array(TenantSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Tenant search response'),
)

export type TenantSearchResponse = v.InferOutput<typeof TenantSearchResponseSchema>

export const TenantUnverifiedConfigurationSchema = v.pipe(
  v.partial(
    v.object({ email: UnverifiedBehaviorSchema, whenGated: RegistrationUnverifiedOptionsSchema }),
  ),
  v.description(''),
)

export type TenantUnverifiedConfiguration = v.InferOutput<
  typeof TenantUnverifiedConfigurationSchema
>

export const TenantableSchema = v.pipe(v.partial(v.object({})), v.description(''))

export type Tenantable = v.InferOutput<typeof TenantableSchema>

export const TestEventSchema = v.pipe(
  v.partial(
    v.object({
      message: v.string(),
      createInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      info: EventInfoSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: EventTypeSchema,
    }),
  ),
  v.description(''),
)

export type TestEvent = v.InferOutput<typeof TestEventSchema>

export const ThemeTypeSchema = v.picklist(['advanced', 'simple'])

export type ThemeType = v.InferOutput<typeof ThemeTypeSchema>

export const ThemeSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      defaultMessages: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      localizedMessages: LocalizedStringsSchema,
      name: v.string(),
      stylesheet: v.string(),
      templates: TemplatesSchema,
      type: ThemeTypeSchema,
      variables: SimpleThemeVariablesSchema,
    }),
  ),
  v.description(''),
)

export type Theme = v.InferOutput<typeof ThemeSchema>

export const ThemeRequestSchema = v.pipe(
  v.partial(
    v.object({
      sourceThemeId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      theme: ThemeSchema,
    }),
  ),
  v.description('Theme API request object.'),
)

export type ThemeRequest = v.InferOutput<typeof ThemeRequestSchema>

export const ThemeResponseSchema = v.pipe(
  v.partial(v.object({ theme: ThemeSchema, themes: v.array(ThemeSchema) })),
  v.description('Theme API response object.'),
)

export type ThemeResponse = v.InferOutput<typeof ThemeResponseSchema>

export const ThemeSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      type: ThemeTypeSchema,
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for themes'),
)

export type ThemeSearchCriteria = v.InferOutput<typeof ThemeSearchCriteriaSchema>

export const ThemeSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: ThemeSearchCriteriaSchema })),
  v.description('Search request for Themes.'),
)

export type ThemeSearchRequest = v.InferOutput<typeof ThemeSearchRequestSchema>

export const ThemeSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      themes: v.array(ThemeSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Search response for Themes'),
)

export type ThemeSearchResponse = v.InferOutput<typeof ThemeSearchResponseSchema>

export const TokenExchangeOutcomeSchema = v.pipe(
  v.picklist([
    'CLIENT_AUTHENTICATION_FAILED',
    'CLIENT_DISALLOWED',
    'CLIENT_REQUEST_FAILURE',
    'DEPTH_EXCEEDED',
    'POLICY_DENIED',
    'POLICY_LAMBDA_ERROR',
    'POPULATE_LAMBDA_ERROR',
    'SUBJECT_TOKEN_INVALID',
    'SUCCESS',
    'TENANT_DISALLOWED',
    'WEBHOOK_FAILURE',
  ]),
  v.description(
    'The terminal outcome of a token exchange attempt. Every failure stage gets a distinct value so a denial can be attributed to the stage  that rejected it.',
  ),
)

export type TokenExchangeOutcome = v.InferOutput<typeof TokenExchangeOutcomeSchema>

export const TokenExchangeAuditLogSchema = v.pipe(
  v.partial(
    v.object({
      actChain: v.string(),
      delegationSemantics: TokenExchangeDelegationSemanticsSchema,
      eventId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      exchangerClientId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      grantedAudience: v.string(),
      grantedScope: v.string(),
      insertInstant: ZonedDateTimeSchema,
      intent: v.string(),
      issuedTokenJti: v.string(),
      outcome: TokenExchangeOutcomeSchema,
      policyDecision: TokenExchangePolicyDecisionSchema,
      policyDecisionDurationMs: v.pipe(v.number(), v.integer()),
      policyEngine: TokenExchangePolicyEngineSchema,
      requestedAudience: v.string(),
      subjectTokenIss: v.string(),
      subjectTokenJti: v.string(),
      subjectTokenSub: v.string(),
      subjectTokenType: v.string(),
      subjectTokenValidationStatus: SubjectTokenValidationStatusSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(
    'An audit record for a single token exchange attempt. Exactly one of these is written for every attempt, whether it succeeded or failed,  so this is the authoritative record of who exchanged what for what.',
  ),
)

export type TokenExchangeAuditLog = v.InferOutput<typeof TokenExchangeAuditLogSchema>

export const TokenExchangeAuditLogChainResponseSchema = v.pipe(
  v.partial(v.object({ tokenExchangeAuditLogs: v.array(TokenExchangeAuditLogSchema) })),
  v.description('Token exchange audit log chain response.'),
)

export type TokenExchangeAuditLogChainResponse = v.InferOutput<
  typeof TokenExchangeAuditLogChainResponseSchema
>

export const TokenExchangeAuditLogSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      end: ZonedDateTimeSchema,
      exchangerClientId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      outcome: TokenExchangeOutcomeSchema,
      start: ZonedDateTimeSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description(
    'Search criteria for the token exchange audit log. Filterable on exactly {@code tenantId}, {@code exchangerClientId}, {@code outcome},  and an exchange instant range — no other fields, per the ARC decision to limit the index count on this table.',
  ),
)

export type TokenExchangeAuditLogSearchCriteria = v.InferOutput<
  typeof TokenExchangeAuditLogSearchCriteriaSchema
>

export const TokenExchangeAuditLogSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: TokenExchangeAuditLogSearchCriteriaSchema })),
  v.description('Token exchange audit log search request.'),
)

export type TokenExchangeAuditLogSearchRequest = v.InferOutput<
  typeof TokenExchangeAuditLogSearchRequestSchema
>

export const TokenExchangeAuditLogSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      tokenExchangeAuditLogs: v.array(TokenExchangeAuditLogSchema),
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description('Token exchange audit log search response.'),
)

export type TokenExchangeAuditLogSearchResponse = v.InferOutput<
  typeof TokenExchangeAuditLogSearchResponseSchema
>

export const TokenExchangeCompleteEventSchema = v.pipe(
  v.partial(
    v.object({
      actChain: v.object({}),
      exchangerClientId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      intent: v.string(),
      issuedToken: IssuedTokenInfoSchema,
      outcome: TokenExchangeOutcomeSchema,
      policy: PolicyInfoSchema,
      requestedAudience: v.array(v.string()),
      subjectToken: SubjectTokenInfoSchema,
    }),
  ),
  v.description(
    'Models the Token Exchange Complete event. This is a non-transactional variant of the token.exchange event.  Delivery failure does not block or fail the token exchange request.',
  ),
)

export type TokenExchangeCompleteEvent = v.InferOutput<typeof TokenExchangeCompleteEventSchema>

export const TokenExchangeEventSchema = v.pipe(
  v.partial(
    v.object({
      actChain: v.object({}),
      exchangerClientId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      intent: v.string(),
      issuedToken: IssuedTokenInfoSchema,
      outcome: TokenExchangeOutcomeSchema,
      policy: PolicyInfoSchema,
      requestedAudience: v.array(v.string()),
      subjectToken: SubjectTokenInfoSchema,
      createInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      info: EventInfoSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: EventTypeSchema,
    }),
  ),
  v.description(
    'Models the Token Exchange event. This event fires for every token exchange attempt (success and failure).',
  ),
)

export type TokenExchangeEvent = v.InferOutput<typeof TokenExchangeEventSchema>

export const TotalsSchema = v.partial(
  v.object({
    logins: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    registrations: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    totalRegistrations: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type Totals = v.InferOutput<typeof TotalsSchema>

export const TotalsReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      applicationTotals: v.record(v.string(), TotalsSchema),
      globalRegistrations: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      totalGlobalRegistrations: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description(
    'The response from the total report. This report stores the total numbers for each application.',
  ),
)

export type TotalsReportResponse = v.InferOutput<typeof TotalsReportResponseSchema>

export const TwilioMessengerConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      accountSID: v.string(),
      authToken: v.string(),
      fromPhoneNumber: v.string(),
      messagingServiceSid: v.string(),
      url: v.pipe(v.string(), v.url()),
      data: v.record(v.string(), v.object({})),
      debug: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      messageTypes: v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
      name: v.string(),
      transport: v.string(),
      type: MessengerTypeSchema,
    }),
  ),
  v.description(''),
)

export type TwilioMessengerConfiguration = v.InferOutput<typeof TwilioMessengerConfigurationSchema>

export const TwoFactorDisableRequestSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      code: v.string(),
      methodId: v.string(),
      eventInfo: EventInfoSchema,
    }),
  ),
  v.description(''),
)

export type TwoFactorDisableRequest = v.InferOutput<typeof TwoFactorDisableRequestSchema>

export const TwoFactorEnableDisableSendRequestSchema = v.pipe(
  v.partial(
    v.object({
      email: v.string(),
      method: v.string(),
      methodId: v.string(),
      mobilePhone: v.string(),
    }),
  ),
  v.description(''),
)

export type TwoFactorEnableDisableSendRequest = v.InferOutput<
  typeof TwoFactorEnableDisableSendRequestSchema
>

export const TwoFactorLoginRequestSchema = v.pipe(
  v.partial(
    v.object({
      code: v.string(),
      trustComputer: v.boolean(),
      twoFactorId: v.string(),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      botDetectionScore: v.number(),
      ipAddress: v.string(),
      metaData: MetaDataSchema,
      newDevice: v.boolean(),
      noJWT: v.boolean(),
    }),
  ),
  v.description(''),
)

export type TwoFactorLoginRequest = v.InferOutput<typeof TwoFactorLoginRequestSchema>

export const TwoFactorRecoveryCodeResponseSchema = v.pipe(
  v.partial(v.object({ recoveryCodes: v.array(v.string()) })),
  v.description(''),
)

export type TwoFactorRecoveryCodeResponse = v.InferOutput<
  typeof TwoFactorRecoveryCodeResponseSchema
>

export const TwoFactorRequestSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      authenticatorId: v.string(),
      code: v.string(),
      email: v.string(),
      method: v.string(),
      mobilePhone: v.string(),
      name: v.string(),
      secret: v.string(),
      secretBase32Encoded: v.string(),
      twoFactorId: v.string(),
      eventInfo: EventInfoSchema,
    }),
  ),
  v.description(''),
)

export type TwoFactorRequest = v.InferOutput<typeof TwoFactorRequestSchema>

export const TwoFactorResponseSchema = v.pipe(
  v.partial(v.object({ code: v.string(), recoveryCodes: v.array(v.string()) })),
  v.description(''),
)

export type TwoFactorResponse = v.InferOutput<typeof TwoFactorResponseSchema>

export const TwoFactorSendRequestSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      email: v.string(),
      messageType: MessageTypeSchema,
      method: v.string(),
      methodId: v.string(),
      mobilePhone: v.string(),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(''),
)

export type TwoFactorSendRequest = v.InferOutput<typeof TwoFactorSendRequestSchema>

export const TwoFactorStartRequestSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      code: v.string(),
      loginId: v.string(),
      loginIdTypes: v.array(v.string()),
      state: v.record(v.string(), v.object({})),
      trustChallenge: v.string(),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(''),
)

export type TwoFactorStartRequest = v.InferOutput<typeof TwoFactorStartRequestSchema>

export const TwoFactorStartResponseSchema = v.pipe(
  v.partial(
    v.object({
      code: v.string(),
      methods: v.array(TwoFactorMethodSchema),
      twoFactorId: v.string(),
    }),
  ),
  v.description(''),
)

export type TwoFactorStartResponse = v.InferOutput<typeof TwoFactorStartResponseSchema>

export const TwoFactorStatusRequestSchema = v.pipe(
  v.partial(
    v.object({
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      accessToken: v.string(),
      action: MultiFactorActionSchema,
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      twoFactorTrustId: v.string(),
      eventInfo: EventInfoSchema,
    }),
  ),
  v.description(
    'Check the status of two-factor authentication for a user, with more options than on a GET request.',
  ),
)

export type TwoFactorStatusRequest = v.InferOutput<typeof TwoFactorStatusRequestSchema>

export const TwoFactorTrustSchema = v.partial(
  v.object({
    applicationId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    expiration: ZonedDateTimeSchema,
    startInstant: ZonedDateTimeSchema,
  }),
)

export type TwoFactorTrust = v.InferOutput<typeof TwoFactorTrustSchema>

export const TwoFactorStatusResponseSchema = v.pipe(
  v.partial(v.object({ trusts: v.array(TwoFactorTrustSchema), twoFactorTrustId: v.string() })),
  v.description(''),
)

export type TwoFactorStatusResponse = v.InferOutput<typeof TwoFactorStatusResponseSchema>

export const TwoFactorUpdateRequestSchema = v.pipe(
  v.partial(v.object({ methodId: v.string(), name: v.string(), eventInfo: EventInfoSchema })),
  v.description('Request to update an existing two-factor method for a user.'),
)

export type TwoFactorUpdateRequest = v.InferOutput<typeof TwoFactorUpdateRequestSchema>

export const UserActionOptionSchema = v.pipe(
  v.partial(v.object({ localizedNames: LocalizedStringsSchema, name: v.string() })),
  v.description('Models content user action options.'),
)

export type UserActionOption = v.InferOutput<typeof UserActionOptionSchema>

export const UserActionSchema = v.pipe(
  v.partial(
    v.object({
      active: v.boolean(),
      cancelEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      endEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      includeEmailInEventJSON: v.boolean(),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      localizedNames: LocalizedStringsSchema,
      modifyEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.string(),
      options: v.array(UserActionOptionSchema),
      preventLogin: v.boolean(),
      sendEndEvent: v.boolean(),
      startEmailTemplateId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      temporal: v.boolean(),
      transactionType: TransactionTypeSchema,
      userEmailingEnabled: v.boolean(),
      userNotificationsEnabled: v.boolean(),
    }),
  ),
  v.description('An action that can be executed on a user (discipline or reward potentially).'),
)

export type UserAction = v.InferOutput<typeof UserActionSchema>

export const UserActionPhaseSchema = v.pipe(
  v.picklist(['start', 'modify', 'cancel', 'end']),
  v.description('The phases of a time-based user action.'),
)

export type UserActionPhase = v.InferOutput<typeof UserActionPhaseSchema>

export const UserActionEventSchema = v.pipe(
  v.partial(
    v.object({
      applicationIds: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      action: v.string(),
      actionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      actioneeUserId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      actionerUserId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      comment: v.string(),
      email: EmailSchema,
      emailedUser: v.boolean(),
      expiry: ZonedDateTimeSchema,
      localizedAction: v.string(),
      localizedDuration: v.string(),
      localizedOption: v.string(),
      localizedReason: v.string(),
      notifyUser: v.boolean(),
      option: v.string(),
      phase: UserActionPhaseSchema,
      reason: v.string(),
      reasonCode: v.string(),
      createInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      info: EventInfoSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: EventTypeSchema,
    }),
  ),
  v.description('Models the user action Event.'),
)

export type UserActionEvent = v.InferOutput<typeof UserActionEventSchema>

export const UserActionReasonSchema = v.pipe(
  v.partial(
    v.object({
      code: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      localizedTexts: LocalizedStringsSchema,
      text: v.string(),
    }),
  ),
  v.description('Models action reasons.'),
)

export type UserActionReason = v.InferOutput<typeof UserActionReasonSchema>

export const UserActionReasonRequestSchema = v.pipe(
  v.partial(v.object({ userActionReason: UserActionReasonSchema })),
  v.description('User Action Reason API request object.'),
)

export type UserActionReasonRequest = v.InferOutput<typeof UserActionReasonRequestSchema>

export const UserActionReasonResponseSchema = v.pipe(
  v.partial(
    v.object({
      userActionReason: UserActionReasonSchema,
      userActionReasons: v.array(UserActionReasonSchema),
    }),
  ),
  v.description('User Action Reason API response object.'),
)

export type UserActionReasonResponse = v.InferOutput<typeof UserActionReasonResponseSchema>

export const UserActionRequestSchema = v.pipe(
  v.partial(v.object({ userAction: UserActionSchema })),
  v.description('User Action API request object.'),
)

export type UserActionRequest = v.InferOutput<typeof UserActionRequestSchema>

export const UserActionResponseSchema = v.pipe(
  v.partial(v.object({ userAction: UserActionSchema, userActions: v.array(UserActionSchema) })),
  v.description('User Action API response object.'),
)

export type UserActionResponse = v.InferOutput<typeof UserActionResponseSchema>

export const UserBulkCreateEventSchema = v.pipe(
  v.partial(
    v.object({
      users: v.array(UserSchema),
      createInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      info: EventInfoSchema,
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      type: EventTypeSchema,
    }),
  ),
  v.description('Models the User Bulk Create Event.'),
)

export type UserBulkCreateEvent = v.InferOutput<typeof UserBulkCreateEventSchema>

export const UserCommentSchema = v.pipe(
  v.partial(
    v.object({
      comment: v.string(),
      commenterId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description('A log for an event that happened to a User.'),
)

export type UserComment = v.InferOutput<typeof UserCommentSchema>

export const UserCommentRequestSchema = v.pipe(
  v.partial(v.object({ userComment: UserCommentSchema })),
  v.description(''),
)

export type UserCommentRequest = v.InferOutput<typeof UserCommentRequestSchema>

export const UserCommentResponseSchema = v.pipe(
  v.partial(v.object({ userComment: UserCommentSchema, userComments: v.array(UserCommentSchema) })),
  v.description('User Comment Response'),
)

export type UserCommentResponse = v.InferOutput<typeof UserCommentResponseSchema>

export const UserCommentSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      comment: v.string(),
      commenterId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for user comments.'),
)

export type UserCommentSearchCriteria = v.InferOutput<typeof UserCommentSearchCriteriaSchema>

export const UserCommentSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: UserCommentSearchCriteriaSchema })),
  v.description('Search request for user comments'),
)

export type UserCommentSearchRequest = v.InferOutput<typeof UserCommentSearchRequestSchema>

export const UserCommentSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      userComments: v.array(UserCommentSchema),
    }),
  ),
  v.description('User comment search response'),
)

export type UserCommentSearchResponse = v.InferOutput<typeof UserCommentSearchResponseSchema>

export const UserConsentSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      consent: ConsentSchema,
      consentId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      giverUserId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      status: ConsentStatusSchema,
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      values: v.array(v.string()),
    }),
  ),
  v.description('Models a User consent.'),
)

export type UserConsent = v.InferOutput<typeof UserConsentSchema>

export const UserConsentRequestSchema = v.pipe(
  v.partial(v.object({ userConsent: UserConsentSchema })),
  v.description('API response for User consent.'),
)

export type UserConsentRequest = v.InferOutput<typeof UserConsentRequestSchema>

export const UserConsentResponseSchema = v.pipe(
  v.partial(v.object({ userConsent: UserConsentSchema, userConsents: v.array(UserConsentSchema) })),
  v.description('API response for User consent.'),
)

export type UserConsentResponse = v.InferOutput<typeof UserConsentResponseSchema>

export const UserCreateCompleteEventSchema = v.pipe(
  v.partial(v.object({ user: UserSchema })),
  v.description(
    'Models the User Created Event.  <p>  This is different than the user.create event in that it will be sent after the user has been created. This event cannot be made transactional.',
  ),
)

export type UserCreateCompleteEvent = v.InferOutput<typeof UserCreateCompleteEventSchema>

export const UserCreateEventSchema = v.pipe(
  v.partial(v.object({ user: UserSchema })),
  v.description('Models the User Create Event.'),
)

export type UserCreateEvent = v.InferOutput<typeof UserCreateEventSchema>

export const UserCredentialsAccessTokenRequestSchema = v.pipe(
  v.partial(
    v.object({
      client_id: v.string(),
      client_secret: v.string(),
      grant_type: v.string(),
      password: v.string(),
      scope: v.string(),
      tenantId: v.string(),
      user_code: v.string(),
      username: v.string(),
    }),
  ),
  v.description(
    'The request object for exchanging user credentials (username and password) for an access token.',
  ),
)

export type UserCredentialsAccessTokenRequest = v.InferOutput<
  typeof UserCredentialsAccessTokenRequestSchema
>

export const UserDeactivateEventSchema = v.pipe(
  v.partial(v.object({ user: UserSchema })),
  v.description('Models the User Deactivate Event.'),
)

export type UserDeactivateEvent = v.InferOutput<typeof UserDeactivateEventSchema>

export const UserDeleteCompleteEventSchema = v.pipe(
  v.partial(v.object({ user: UserSchema })),
  v.description(
    'Models the User Event (and can be converted to JSON) that is used for all user modifications (create, update,  delete).  <p>  This is different than user.delete because it is sent after the tx is committed, this cannot be transactional.',
  ),
)

export type UserDeleteCompleteEvent = v.InferOutput<typeof UserDeleteCompleteEventSchema>

export const UserDeleteEventSchema = v.pipe(
  v.partial(v.object({ user: UserSchema })),
  v.description(
    'Models the User Event (and can be converted to JSON) that is used for all user modifications (create, update,  delete).',
  ),
)

export type UserDeleteEvent = v.InferOutput<typeof UserDeleteEventSchema>

export const UserDeleteRequestSchema = v.pipe(
  v.partial(
    v.object({
      dryRun: v.boolean(),
      hardDelete: v.boolean(),
      limit: v.pipe(v.number(), v.integer()),
      query: v.string(),
      queryString: v.string(),
      userIds: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      eventInfo: EventInfoSchema,
    }),
  ),
  v.description('User API delete request object.'),
)

export type UserDeleteRequest = v.InferOutput<typeof UserDeleteRequestSchema>

export const UserDeleteResponseSchema = v.pipe(
  v.partial(
    v.object({
      dryRun: v.boolean(),
      hardDelete: v.boolean(),
      total: v.pipe(v.number(), v.integer()),
      userIds: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  ),
  v.description('User API bulk response object.'),
)

export type UserDeleteResponse = v.InferOutput<typeof UserDeleteResponseSchema>

export const UserDeleteSingleRequestSchema = v.pipe(
  v.partial(v.object({ hardDelete: v.boolean(), eventInfo: EventInfoSchema })),
  v.description('User API delete request object for a single user.'),
)

export type UserDeleteSingleRequest = v.InferOutput<typeof UserDeleteSingleRequestSchema>

export const UserEmailUpdateEventSchema = v.pipe(
  v.partial(v.object({ previousEmail: v.string(), user: UserSchema })),
  v.description(
    "Models an event where a user's email is updated outside of a forgot  change password workflow.",
  ),
)

export type UserEmailUpdateEvent = v.InferOutput<typeof UserEmailUpdateEventSchema>

export const UserEmailVerifiedEventSchema = v.pipe(
  v.partial(v.object({ user: UserSchema })),
  v.description('Models the User Email Verify Event.'),
)

export type UserEmailVerifiedEvent = v.InferOutput<typeof UserEmailVerifiedEventSchema>

export const UserIdentityProviderLinkEventSchema = v.pipe(
  v.partial(v.object({ identityProviderLink: IdentityProviderLinkSchema, user: UserSchema })),
  v.description('Models the User Identity Provider Link Event.'),
)

export type UserIdentityProviderLinkEvent = v.InferOutput<
  typeof UserIdentityProviderLinkEventSchema
>

export const UserIdentityProviderUnlinkEventSchema = v.pipe(
  v.partial(v.object({ identityProviderLink: IdentityProviderLinkSchema, user: UserSchema })),
  v.description('Models the User Identity Provider Unlink Event.'),
)

export type UserIdentityProviderUnlinkEvent = v.InferOutput<
  typeof UserIdentityProviderUnlinkEventSchema
>

export const UserIdentityUpdateEventSchema = v.pipe(
  v.partial(
    v.object({
      loginIdType: v.string(),
      newLoginId: v.string(),
      previousLoginId: v.string(),
      user: UserSchema,
    }),
  ),
  v.description('Models the user identity update event'),
)

export type UserIdentityUpdateEvent = v.InferOutput<typeof UserIdentityUpdateEventSchema>

export const UserIdentityVerifiedEventSchema = v.pipe(
  v.partial(v.object({ loginId: v.string(), loginIdType: v.string(), user: UserSchema })),
  v.description('Models the user identity verified event'),
)

export type UserIdentityVerifiedEvent = v.InferOutput<typeof UserIdentityVerifiedEventSchema>

export const UserLoginFailedReasonSchema = v.pipe(
  v.partial(
    v.object({
      code: v.string(),
      lambdaId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      lambdaResult: ErrorsSchema,
    }),
  ),
  v.description('The reason for the login failure.'),
)

export type UserLoginFailedReason = v.InferOutput<typeof UserLoginFailedReasonSchema>

export const UserLoginFailedEventSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      authenticationType: v.string(),
      cimdDomainId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ipAddress: v.string(),
      reason: UserLoginFailedReasonSchema,
      user: UserSchema,
    }),
  ),
  v.description('Models the User Login Failed Event.'),
)

export type UserLoginFailedEvent = v.InferOutput<typeof UserLoginFailedEventSchema>

export const UserLoginFailedReasonCodeSchema = v.pipe(
  v.partial(v.object({})),
  v.description('User login failed reason codes.'),
)

export type UserLoginFailedReasonCode = v.InferOutput<typeof UserLoginFailedReasonCodeSchema>

export const UserLoginIdDuplicateOnCreateEventSchema = v.pipe(
  v.partial(
    v.object({
      existing: UserSchema,
      duplicateEmail: v.string(),
      duplicateIdentities: v.array(IdentityInfoSchema),
      duplicatePhoneNumber: v.string(),
      duplicateUsername: v.string(),
      user: UserSchema,
    }),
  ),
  v.description(
    'Models an event where a user is being created with an "in-use" login Id (email, username, or other identities).',
  ),
)

export type UserLoginIdDuplicateOnCreateEvent = v.InferOutput<
  typeof UserLoginIdDuplicateOnCreateEventSchema
>

export const UserLoginIdDuplicateOnUpdateEventSchema = v.pipe(
  v.partial(
    v.object({
      existing: UserSchema,
      duplicateEmail: v.string(),
      duplicateIdentities: v.array(IdentityInfoSchema),
      duplicatePhoneNumber: v.string(),
      duplicateUsername: v.string(),
    }),
  ),
  v.description(
    'Models an event where a user is being updated and tries to use an "in-use" login Id (email or username).',
  ),
)

export type UserLoginIdDuplicateOnUpdateEvent = v.InferOutput<
  typeof UserLoginIdDuplicateOnUpdateEventSchema
>

export const UserLoginNewDeviceEventSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      authenticationType: v.string(),
      cimdDomainId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      connectorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identityProviderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identityProviderName: v.string(),
      ipAddress: v.string(),
    }),
  ),
  v.description('Models the User Login event for a new device (un-recognized)'),
)

export type UserLoginNewDeviceEvent = v.InferOutput<typeof UserLoginNewDeviceEventSchema>

export const UserLoginSuccessEventSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      authenticationType: v.string(),
      cimdDomainId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      connectorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identityProviderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identityProviderName: v.string(),
      ipAddress: v.string(),
      user: UserSchema,
    }),
  ),
  v.description('Models the User Login Success Event.'),
)

export type UserLoginSuccessEvent = v.InferOutput<typeof UserLoginSuccessEventSchema>

export const UserLoginSuspiciousEventSchema = v.pipe(
  v.partial(
    v.object({
      threatsDetected: v.pipe(
        v.array(v.any()),
        v.check((input) => new Set(input).size === input.length),
      ),
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      authenticationType: v.string(),
      cimdDomainId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      connectorId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identityProviderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      identityProviderName: v.string(),
      ipAddress: v.string(),
    }),
  ),
  v.description('Models the User Login event that is suspicious.'),
)

export type UserLoginSuspiciousEvent = v.InferOutput<typeof UserLoginSuspiciousEventSchema>

export const UserPasswordBreachEventSchema = v.pipe(
  v.partial(v.object({ user: UserSchema })),
  v.description('Models the User Password Breach Event.'),
)

export type UserPasswordBreachEvent = v.InferOutput<typeof UserPasswordBreachEventSchema>

export const UserPasswordResetSendEventSchema = v.pipe(
  v.partial(v.object({ user: UserSchema })),
  v.description('Models the User Password Reset Send Event.'),
)

export type UserPasswordResetSendEvent = v.InferOutput<typeof UserPasswordResetSendEventSchema>

export const UserPasswordResetStartEventSchema = v.pipe(
  v.partial(v.object({ user: UserSchema })),
  v.description('Models the User Password Reset Start Event.'),
)

export type UserPasswordResetStartEvent = v.InferOutput<typeof UserPasswordResetStartEventSchema>

export const UserPasswordResetSuccessEventSchema = v.pipe(
  v.partial(v.object({ user: UserSchema })),
  v.description('Models the User Password Reset Success Event.'),
)

export type UserPasswordResetSuccessEvent = v.InferOutput<
  typeof UserPasswordResetSuccessEventSchema
>

export const UserPasswordUpdateEventSchema = v.pipe(
  v.partial(v.object({ user: UserSchema })),
  v.description('Models the User Password Update Event.'),
)

export type UserPasswordUpdateEvent = v.InferOutput<typeof UserPasswordUpdateEventSchema>

export const UserReactivateEventSchema = v.pipe(
  v.partial(v.object({ user: UserSchema })),
  v.description('Models the User Reactivate Event.'),
)

export type UserReactivateEvent = v.InferOutput<typeof UserReactivateEventSchema>

export const UserRegistrationCreateCompleteEventSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      registration: UserRegistrationSchema,
      user: UserSchema,
    }),
  ),
  v.description(
    'Models the User Created Registration Event.  <p>  This is different than the user.registration.create event in that it will be sent after the user has been created. This event cannot be made  transactional.',
  ),
)

export type UserRegistrationCreateCompleteEvent = v.InferOutput<
  typeof UserRegistrationCreateCompleteEventSchema
>

export const UserRegistrationCreateEventSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      registration: UserRegistrationSchema,
      user: UserSchema,
    }),
  ),
  v.description('Models the User Create Registration Event.'),
)

export type UserRegistrationCreateEvent = v.InferOutput<typeof UserRegistrationCreateEventSchema>

export const UserRegistrationDeleteCompleteEventSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      registration: UserRegistrationSchema,
      user: UserSchema,
    }),
  ),
  v.description(
    'Models the User Deleted Registration Event.  <p>  This is different than user.registration.delete in that it is sent after the TX has been committed. This event cannot be transactional.',
  ),
)

export type UserRegistrationDeleteCompleteEvent = v.InferOutput<
  typeof UserRegistrationDeleteCompleteEventSchema
>

export const UserRegistrationDeleteEventSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      registration: UserRegistrationSchema,
      user: UserSchema,
    }),
  ),
  v.description('Models the User Delete Registration Event.'),
)

export type UserRegistrationDeleteEvent = v.InferOutput<typeof UserRegistrationDeleteEventSchema>

export const UserRegistrationUpdateCompleteEventSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      original: UserRegistrationSchema,
      registration: UserRegistrationSchema,
      user: UserSchema,
    }),
  ),
  v.description(
    'Models the User Update Registration Event.  <p>  This is different than user.registration.update in that it is sent after this event completes, this cannot be transactional.',
  ),
)

export type UserRegistrationUpdateCompleteEvent = v.InferOutput<
  typeof UserRegistrationUpdateCompleteEventSchema
>

export const UserRegistrationUpdateEventSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      original: UserRegistrationSchema,
      registration: UserRegistrationSchema,
      user: UserSchema,
    }),
  ),
  v.description('Models the User Update Registration Event.'),
)

export type UserRegistrationUpdateEvent = v.InferOutput<typeof UserRegistrationUpdateEventSchema>

export const UserRegistrationVerifiedEventSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      registration: UserRegistrationSchema,
      user: UserSchema,
    }),
  ),
  v.description('Models the User Registration Verified Event.'),
)

export type UserRegistrationVerifiedEvent = v.InferOutput<
  typeof UserRegistrationVerifiedEventSchema
>

export const UserRequestSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      currentPassword: v.string(),
      disableDomainBlock: v.boolean(),
      passwordFieldType: PasswordTypeSchema,
      sendSetPasswordEmail: v.boolean(),
      sendSetPasswordIdentityType: SendSetPasswordIdentityTypeSchema,
      skipVerification: v.boolean(),
      user: UserSchema,
      verificationIds: v.array(v.string()),
      eventInfo: EventInfoSchema,
    }),
  ),
  v.description('User API request object.'),
)

export type UserRequest = v.InferOutput<typeof UserRequestSchema>

export const UserResponseSchema = v.pipe(
  v.partial(
    v.object({
      emailVerificationId: v.string(),
      emailVerificationOneTimeCode: v.string(),
      registrationVerificationIds: v.record(v.string(), v.string()),
      registrationVerificationOneTimeCodes: v.record(v.string(), v.string()),
      token: v.string(),
      tokenExpirationInstant: ZonedDateTimeSchema,
      user: UserSchema,
      verificationIds: v.array(VerificationIdSchema),
    }),
  ),
  v.description('User API response object.'),
)

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const UserStateSchema = v.pipe(
  v.picklist([
    'Authenticated',
    'AuthenticatedNotRegistered',
    'AuthenticatedNotVerified',
    'AuthenticatedRegistrationNotVerified',
  ]),
  v.description(''),
)

export type UserState = v.InferOutput<typeof UserStateSchema>

export const UserTwoFactorChallengeEventSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clientRisk: v.string(),
      user: UserSchema,
    }),
  ),
  v.description(
    'Models the User Two Factor Challenge Event. Fired when a two-factor challenge is started (before the user submits a code).',
  ),
)

export type UserTwoFactorChallengeEvent = v.InferOutput<typeof UserTwoFactorChallengeEventSchema>

export const UserTwoFactorFailedAttemptEventSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clientRisk: v.string(),
      messageType: v.string(),
      method: v.string(),
      user: UserSchema,
    }),
  ),
  v.description(
    'Models the User Two Factor Failed Attempt Event. Fired when a user fails a two-factor challenge.',
  ),
)

export type UserTwoFactorFailedAttemptEvent = v.InferOutput<
  typeof UserTwoFactorFailedAttemptEventSchema
>

export const UserTwoFactorMethodAddEventSchema = v.pipe(
  v.partial(v.object({ method: TwoFactorMethodSchema, user: UserSchema })),
  v.description('Model a user event when a two-factor method has been removed.'),
)

export type UserTwoFactorMethodAddEvent = v.InferOutput<typeof UserTwoFactorMethodAddEventSchema>

export const UserTwoFactorMethodRemoveEventSchema = v.pipe(
  v.partial(v.object({ method: TwoFactorMethodSchema, user: UserSchema })),
  v.description('Model a user event when a two-factor method has been added.'),
)

export type UserTwoFactorMethodRemoveEvent = v.InferOutput<
  typeof UserTwoFactorMethodRemoveEventSchema
>

export const UserTwoFactorSuccessEventSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      clientRisk: v.string(),
      messageType: v.string(),
      method: v.string(),
      user: UserSchema,
    }),
  ),
  v.description(
    'Models the User Two Factor Success Event. Fired when a user successfully completes a two-factor challenge.',
  ),
)

export type UserTwoFactorSuccessEvent = v.InferOutput<typeof UserTwoFactorSuccessEventSchema>

export const UserUpdateCompleteEventSchema = v.pipe(
  v.partial(v.object({ original: UserSchema, user: UserSchema })),
  v.description('Models the User Update Event once it is completed. This cannot be transactional.'),
)

export type UserUpdateCompleteEvent = v.InferOutput<typeof UserUpdateCompleteEventSchema>

export const UserUpdateEventSchema = v.pipe(
  v.partial(v.object({ original: UserSchema, user: UserSchema })),
  v.description('Models the User Update Event.'),
)

export type UserUpdateEvent = v.InferOutput<typeof UserUpdateEventSchema>

export const UserinfoResponseSchema = v.pipe(v.partial(v.object({})), v.description(''))

export type UserinfoResponse = v.InferOutput<typeof UserinfoResponseSchema>

export const ValidateDeviceRequestSchema = v.pipe(
  v.partial(
    v.object({
      client_id: v.string(),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      user_code: v.string(),
    }),
  ),
  v.description(
    'The request object for validating an end-user provided user_code from the user-interaction of the Device Authorization Grant',
  ),
)

export type ValidateDeviceRequest = v.InferOutput<typeof ValidateDeviceRequestSchema>

export const ValidateResponseSchema = v.pipe(
  v.partial(v.object({ jwt: JWTSchema })),
  v.description(''),
)

export type ValidateResponse = v.InferOutput<typeof ValidateResponseSchema>

export const VerifyCompleteRequestSchema = v.pipe(
  v.partial(
    v.object({ oneTimeCode: v.string(), verificationId: v.string(), eventInfo: EventInfoSchema }),
  ),
  v.description('Verify Complete API request object.'),
)

export type VerifyCompleteRequest = v.InferOutput<typeof VerifyCompleteRequestSchema>

export const VerifyCompleteResponseSchema = v.pipe(
  v.partial(v.object({ state: v.record(v.string(), v.object({})) })),
  v.description('Verify Complete API response object.'),
)

export type VerifyCompleteResponse = v.InferOutput<typeof VerifyCompleteResponseSchema>

export const VerifyEmailRequestSchema = v.pipe(
  v.partial(
    v.object({
      oneTimeCode: v.string(),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      verificationId: v.string(),
      eventInfo: EventInfoSchema,
    }),
  ),
  v.description(''),
)

export type VerifyEmailRequest = v.InferOutput<typeof VerifyEmailRequestSchema>

export const VerifyEmailResponseSchema = v.pipe(
  v.partial(v.object({ oneTimeCode: v.string(), verificationId: v.string() })),
  v.description(''),
)

export type VerifyEmailResponse = v.InferOutput<typeof VerifyEmailResponseSchema>

export const VerifyRegistrationRequestSchema = v.pipe(
  v.partial(
    v.object({ oneTimeCode: v.string(), verificationId: v.string(), eventInfo: EventInfoSchema }),
  ),
  v.description(''),
)

export type VerifyRegistrationRequest = v.InferOutput<typeof VerifyRegistrationRequestSchema>

export const VerifyRegistrationResponseSchema = v.pipe(
  v.partial(v.object({ oneTimeCode: v.string(), verificationId: v.string() })),
  v.description(''),
)

export type VerifyRegistrationResponse = v.InferOutput<typeof VerifyRegistrationResponseSchema>

export const VerifyRequestSchema = v.pipe(
  v.partial(v.object({ loginId: v.string(), loginIdType: v.string(), eventInfo: EventInfoSchema })),
  v.description('Identity verify request. Used to administratively verify an identity.'),
)

export type VerifyRequest = v.InferOutput<typeof VerifyRequestSchema>

export const VerifySendRequestSchema = v.pipe(
  v.partial(v.object({ verificationId: v.string() })),
  v.description('Verify Send API request object.'),
)

export type VerifySendRequest = v.InferOutput<typeof VerifySendRequestSchema>

export const VerifyStartRequestSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      existingUserStrategy: ExistingUserStrategySchema,
      loginId: v.string(),
      loginIdType: v.string(),
      state: v.record(v.string(), v.object({})),
      verificationStrategy: VerificationStrategySchema,
    }),
  ),
  v.description(''),
)

export type VerifyStartRequest = v.InferOutput<typeof VerifyStartRequestSchema>

export const VerifyStartResponseSchema = v.pipe(
  v.partial(v.object({ oneTimeCode: v.string(), verificationId: v.string() })),
  v.description(''),
)

export type VerifyStartResponse = v.InferOutput<typeof VerifyStartResponseSchema>

export const VersionResponseSchema = v.pipe(
  v.partial(v.object({ version: v.string() })),
  v.description(''),
)

export type VersionResponse = v.InferOutput<typeof VersionResponseSchema>

export const VoiceMessageSchema = v.pipe(
  v.partial(
    v.object({
      code: v.string(),
      locale: LocaleSchema,
      message: v.string(),
      phoneNumber: v.string(),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(''),
)

export type VoiceMessage = v.InferOutput<typeof VoiceMessageSchema>

export const VoiceMessageTemplateSchema = v.pipe(
  v.partial(
    v.object({
      defaultTemplate: v.string(),
      localizedTemplates: LocalizedStringsSchema,
      data: v.record(v.string(), v.object({})),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      name: v.string(),
      type: MessageTypeSchema,
    }),
  ),
  v.description(''),
)

export type VoiceMessageTemplate = v.InferOutput<typeof VoiceMessageTemplateSchema>

export const WebAuthnCredentialSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: CoseAlgorithmIdentifierSchema,
      attestationType: AttestationTypeSchema,
      authenticatorSupportsUserVerification: v.boolean(),
      credentialId: v.string(),
      data: v.record(v.string(), v.object({})),
      discoverable: v.boolean(),
      displayName: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUseInstant: ZonedDateTimeSchema,
      name: v.string(),
      publicKey: v.string(),
      relyingPartyId: v.string(),
      signCount: v.pipe(v.number(), v.integer()),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      transports: v.array(v.string()),
      userAgent: v.string(),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description(
    "A User's WebAuthnCredential. Contains all data required to complete WebAuthn authentication ceremonies.",
  ),
)

export type WebAuthnCredential = v.InferOutput<typeof WebAuthnCredentialSchema>

export const WebAuthnAssertResponseSchema = v.pipe(
  v.partial(v.object({ credential: WebAuthnCredentialSchema })),
  v.description('API response for completing WebAuthn assertion'),
)

export type WebAuthnAssertResponse = v.InferOutput<typeof WebAuthnAssertResponseSchema>

export const WebAuthnAuthenticatorAuthenticationResponseSchema = v.pipe(
  v.partial(
    v.object({
      authenticatorData: v.string(),
      clientDataJSON: v.string(),
      signature: v.string(),
      userHandle: v.string(),
    }),
  ),
  v.description(
    "The <i>authenticator's<i> response for the authentication ceremony in its encoded format",
  ),
)

export type WebAuthnAuthenticatorAuthenticationResponse = v.InferOutput<
  typeof WebAuthnAuthenticatorAuthenticationResponseSchema
>

export const WebAuthnAuthenticatorRegistrationResponseSchema = v.pipe(
  v.partial(v.object({ attestationObject: v.string(), clientDataJSON: v.string() })),
  v.description(
    "The <i>authenticator's<i> response for the registration ceremony in its encoded format",
  ),
)

export type WebAuthnAuthenticatorRegistrationResponse = v.InferOutput<
  typeof WebAuthnAuthenticatorRegistrationResponseSchema
>

export const WebAuthnCredentialImportRequestSchema = v.pipe(
  v.partial(
    v.object({
      credentials: v.array(WebAuthnCredentialSchema),
      validateDbConstraints: v.boolean(),
    }),
  ),
  v.description('API request to import an existing WebAuthn credential(s)'),
)

export type WebAuthnCredentialImportRequest = v.InferOutput<
  typeof WebAuthnCredentialImportRequestSchema
>

export const WebAuthnCredentialResponseSchema = v.pipe(
  v.partial(
    v.object({
      credential: WebAuthnCredentialSchema,
      credentials: v.array(WebAuthnCredentialSchema),
    }),
  ),
  v.description('WebAuthn Credential API response'),
)

export type WebAuthnCredentialResponse = v.InferOutput<typeof WebAuthnCredentialResponseSchema>

export const WebAuthnExtensionsClientOutputsSchema = v.pipe(
  v.partial(v.object({ credProps: CredentialPropertiesOutputSchema })),
  v.description('Contains extension output for requested extensions during a WebAuthn ceremony'),
)

export type WebAuthnExtensionsClientOutputs = v.InferOutput<
  typeof WebAuthnExtensionsClientOutputsSchema
>

export const WebAuthnPublicKeyAuthenticationRequestSchema = v.pipe(
  v.partial(
    v.object({
      clientExtensionResults: WebAuthnExtensionsClientOutputsSchema,
      id: v.string(),
      rpId: v.string(),
      response: WebAuthnAuthenticatorAuthenticationResponseSchema,
      type: v.string(),
    }),
  ),
  v.description('Request to authenticate with WebAuthn'),
)

export type WebAuthnPublicKeyAuthenticationRequest = v.InferOutput<
  typeof WebAuthnPublicKeyAuthenticationRequestSchema
>

export const WebAuthnLoginRequestSchema = v.pipe(
  v.partial(
    v.object({
      credential: WebAuthnPublicKeyAuthenticationRequestSchema,
      origin: v.string(),
      rpId: v.string(),
      twoFactorTrustId: v.string(),
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      botDetectionScore: v.number(),
      ipAddress: v.string(),
      metaData: MetaDataSchema,
      newDevice: v.boolean(),
      noJWT: v.boolean(),
    }),
  ),
  v.description('Request to complete the WebAuthn registration ceremony'),
)

export type WebAuthnLoginRequest = v.InferOutput<typeof WebAuthnLoginRequestSchema>

export const WebAuthnPublicKeyRegistrationRequestSchema = v.pipe(
  v.partial(
    v.object({
      clientExtensionResults: WebAuthnExtensionsClientOutputsSchema,
      id: v.string(),
      rpId: v.string(),
      response: WebAuthnAuthenticatorRegistrationResponseSchema,
      transports: v.array(v.string()),
      type: v.string(),
    }),
  ),
  v.description('Request to register a new public key with WebAuthn'),
)

export type WebAuthnPublicKeyRegistrationRequest = v.InferOutput<
  typeof WebAuthnPublicKeyRegistrationRequestSchema
>

export const WebAuthnRegisterCompleteRequestSchema = v.pipe(
  v.partial(
    v.object({
      credential: WebAuthnPublicKeyRegistrationRequestSchema,
      origin: v.string(),
      rpId: v.string(),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  v.description('Request to complete the WebAuthn registration ceremony for a new credential,.'),
)

export type WebAuthnRegisterCompleteRequest = v.InferOutput<
  typeof WebAuthnRegisterCompleteRequestSchema
>

export const WebAuthnRegisterCompleteResponseSchema = v.pipe(
  v.partial(v.object({ credential: WebAuthnCredentialSchema })),
  v.description('API response for completing WebAuthn credential registration or assertion'),
)

export type WebAuthnRegisterCompleteResponse = v.InferOutput<
  typeof WebAuthnRegisterCompleteResponseSchema
>

export const WebAuthnWorkflowSchema = v.pipe(
  v.picklist(['bootstrap', 'general', 'reauthentication']),
  v.description(
    'Identifies the WebAuthn workflow. This will affect the parameters used for credential creation  and request based on the Tenant configuration.',
  ),
)

export type WebAuthnWorkflow = v.InferOutput<typeof WebAuthnWorkflowSchema>

export const WebAuthnRegisterStartRequestSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.string(),
      name: v.string(),
      userAgent: v.string(),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      workflow: WebAuthnWorkflowSchema,
    }),
  ),
  v.description('API request to start a WebAuthn registration ceremony'),
)

export type WebAuthnRegisterStartRequest = v.InferOutput<typeof WebAuthnRegisterStartRequestSchema>

export const WebAuthnRegisterStartResponseSchema = v.pipe(
  v.partial(v.object({ options: PublicKeyCredentialCreationOptionsSchema })),
  v.description('API response for starting a WebAuthn registration ceremony'),
)

export type WebAuthnRegisterStartResponse = v.InferOutput<
  typeof WebAuthnRegisterStartResponseSchema
>

export const WebAuthnStartRequestSchema = v.pipe(
  v.partial(
    v.object({
      applicationId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      credentialId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      loginId: v.string(),
      loginIdTypes: v.array(v.string()),
      state: v.record(v.string(), v.object({})),
      userId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      workflow: WebAuthnWorkflowSchema,
    }),
  ),
  v.description('API request to start a WebAuthn authentication ceremony'),
)

export type WebAuthnStartRequest = v.InferOutput<typeof WebAuthnStartRequestSchema>

export const WebAuthnStartResponseSchema = v.pipe(
  v.partial(v.object({ options: PublicKeyCredentialRequestOptionsSchema })),
  v.description('API response for starting a WebAuthn authentication ceremony'),
)

export type WebAuthnStartResponse = v.InferOutput<typeof WebAuthnStartResponseSchema>

export const WebhookSignatureConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      signingKeyId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      enabled: v.boolean(),
    }),
  ),
  v.description('Configuration for signing webhooks.'),
)

export type WebhookSignatureConfiguration = v.InferOutput<
  typeof WebhookSignatureConfigurationSchema
>

export const WebhookSchema = v.pipe(
  v.partial(
    v.object({
      connectTimeout: v.pipe(v.number(), v.integer()),
      data: v.record(v.string(), v.object({})),
      description: v.string(),
      eventsEnabled: v.record(v.string(), v.boolean()),
      global: v.boolean(),
      headers: HTTPHeadersSchema,
      httpAuthenticationPassword: v.string(),
      httpAuthenticationUsername: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      insertInstant: ZonedDateTimeSchema,
      lastUpdateInstant: ZonedDateTimeSchema,
      readTimeout: v.pipe(v.number(), v.integer()),
      signatureConfiguration: WebhookSignatureConfigurationSchema,
      sslCertificate: v.string(),
      sslCertificateKeyId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tenantIds: v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      url: v.pipe(v.string(), v.url()),
    }),
  ),
  v.description(
    'A server where events are sent. This includes user action events and any other events sent by FusionAuth.',
  ),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const WebhookCallResponseSchema = v.pipe(
  v.partial(
    v.object({
      exception: v.string(),
      statusCode: v.pipe(v.number(), v.integer()),
      url: v.pipe(v.string(), v.url()),
    }),
  ),
  v.description('A webhook call response.'),
)

export type WebhookCallResponse = v.InferOutput<typeof WebhookCallResponseSchema>

export const WebhookAttemptResultSchema = v.pipe(
  v.picklist(['Success', 'Failure', 'Unknown']),
  v.description('The possible states of an individual webhook attempt to a single endpoint.'),
)

export type WebhookAttemptResult = v.InferOutput<typeof WebhookAttemptResultSchema>

export const WebhookAttemptLogSchema = v.pipe(
  v.partial(
    v.object({
      data: v.record(v.string(), v.object({})),
      endInstant: ZonedDateTimeSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      startInstant: ZonedDateTimeSchema,
      webhookCallResponse: WebhookCallResponseSchema,
      webhookEventLogId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      webhookId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      attemptResult: WebhookAttemptResultSchema,
    }),
  ),
  v.description('A webhook call attempt log.'),
)

export type WebhookAttemptLog = v.InferOutput<typeof WebhookAttemptLogSchema>

export const WebhookAttemptLogResponseSchema = v.pipe(
  v.partial(v.object({ webhookAttemptLog: WebhookAttemptLogSchema })),
  v.description('Webhook attempt log response.'),
)

export type WebhookAttemptLogResponse = v.InferOutput<typeof WebhookAttemptLogResponseSchema>

export const WebhookEventResultSchema = v.pipe(
  v.picklist(['Failed', 'Running', 'Succeeded']),
  v.description(
    'The possible result states of a webhook event. This tracks the success of the overall webhook transaction according to the {@link TransactionType}  and configured webhooks.',
  ),
)

export type WebhookEventResult = v.InferOutput<typeof WebhookEventResultSchema>

export const WebhookEventLogSchema = v.partial(
  v.object({
    attempts: v.array(WebhookAttemptLogSchema),
    data: v.record(v.string(), v.object({})),
    event: EventRequestSchema,
    eventResult: WebhookEventResultSchema,
    eventType: EventTypeSchema,
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    insertInstant: ZonedDateTimeSchema,
    lastAttemptInstant: ZonedDateTimeSchema,
    lastUpdateInstant: ZonedDateTimeSchema,
    linkedObjectId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    sequence: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    failedAttempts: v.pipe(v.number(), v.integer()),
    successfulAttempts: v.pipe(v.number(), v.integer()),
  }),
)

export type WebhookEventLog = v.InferOutput<typeof WebhookEventLogSchema>

export const WebhookEventLogResponseSchema = v.pipe(
  v.partial(v.object({ webhookEventLog: WebhookEventLogSchema })),
  v.description('Webhook event log response.'),
)

export type WebhookEventLogResponse = v.InferOutput<typeof WebhookEventLogResponseSchema>

export const WebhookEventLogSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      end: ZonedDateTimeSchema,
      event: v.string(),
      eventResult: WebhookEventResultSchema,
      eventType: EventTypeSchema,
      start: ZonedDateTimeSchema,
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for the webhook event log.'),
)

export type WebhookEventLogSearchCriteria = v.InferOutput<
  typeof WebhookEventLogSearchCriteriaSchema
>

export const WebhookEventLogSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: WebhookEventLogSearchCriteriaSchema })),
  v.description('Webhook event log search request.'),
)

export type WebhookEventLogSearchRequest = v.InferOutput<typeof WebhookEventLogSearchRequestSchema>

export const WebhookEventLogSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      webhookEventLogs: v.array(WebhookEventLogSchema),
    }),
  ),
  v.description('Webhook event log search response.'),
)

export type WebhookEventLogSearchResponse = v.InferOutput<
  typeof WebhookEventLogSearchResponseSchema
>

export const WebhookRequestSchema = v.pipe(
  v.partial(v.object({ webhook: WebhookSchema })),
  v.description('Webhook API request object.'),
)

export type WebhookRequest = v.InferOutput<typeof WebhookRequestSchema>

export const WebhookResponseSchema = v.pipe(
  v.partial(v.object({ webhook: WebhookSchema, webhooks: v.array(WebhookSchema) })),
  v.description('Webhook API response object.'),
)

export type WebhookResponse = v.InferOutput<typeof WebhookResponseSchema>

export const WebhookSearchCriteriaSchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      tenantId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      url: v.string(),
      numberOfResults: v.pipe(v.number(), v.integer()),
      orderBy: v.string(),
      startRow: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.description('Search criteria for webhooks.'),
)

export type WebhookSearchCriteria = v.InferOutput<typeof WebhookSearchCriteriaSchema>

export const WebhookSearchRequestSchema = v.pipe(
  v.partial(v.object({ search: WebhookSearchCriteriaSchema })),
  v.description('Search request for webhooks'),
)

export type WebhookSearchRequest = v.InferOutput<typeof WebhookSearchRequestSchema>

export const WebhookSearchResponseSchema = v.pipe(
  v.partial(
    v.object({
      total: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      webhooks: v.array(WebhookSchema),
    }),
  ),
  v.description('Webhook search response'),
)

export type WebhookSearchResponse = v.InferOutput<typeof WebhookSearchResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'Authorization', in: 'header' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const getWellKnownJwksJsonHandler = defineHandler({ response: JWKSResponseSchema })

export const getWellKnownOpenidConfigurationHandler = defineHandler({
  response: OpenIdConfigurationSchema,
})

export const postApiApiKeyHandler = defineHandler({
  json: APIKeyRequestSchema,
  response: APIKeyResponseSchema,
})

export const getApiApiKeyKeyIdHandler = defineHandler({
  param: v.object({ keyId: v.string() }),
  response: APIKeyResponseSchema,
})

export const putApiApiKeyKeyIdHandler = defineHandler({
  param: v.object({ keyId: v.string() }),
  json: APIKeyRequestSchema,
  response: APIKeyResponseSchema,
})

export const postApiApiKeyKeyIdHandler = defineHandler({
  param: v.object({ keyId: v.string() }),
  json: APIKeyRequestSchema,
  response: APIKeyResponseSchema,
})

export const deleteApiApiKeyKeyIdHandler = defineHandler({ param: v.object({ keyId: v.string() }) })

export const patchApiApiKeyKeyIdHandler = defineHandler({
  param: v.object({ keyId: v.string() }),
  json: APIKeyRequestSchema,
  response: APIKeyResponseSchema,
})

export const getApiApplicationHandler = defineHandler({
  query: v.partial(v.object({ inactive: v.string() })),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: ApplicationResponseSchema,
})

export const postApiApplicationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: ApplicationRequestSchema,
  response: ApplicationResponseSchema,
})

export const postApiApplicationSearchHandler = defineHandler({
  json: ApplicationSearchRequestSchema,
  response: ApplicationSearchResponseSchema,
})

export const getApiApplicationApplicationIdHandler = defineHandler({
  param: v.object({ applicationId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: ApplicationResponseSchema,
})

export const putApiApplicationApplicationIdHandler = defineHandler({
  param: v.object({ applicationId: v.string() }),
  query: v.partial(v.object({ reactivate: v.string() })),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: ApplicationRequestSchema,
  response: ApplicationResponseSchema,
})

export const postApiApplicationApplicationIdHandler = defineHandler({
  param: v.object({ applicationId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: ApplicationRequestSchema,
  response: ApplicationResponseSchema,
})

export const deleteApiApplicationApplicationIdHandler = defineHandler({
  param: v.object({ applicationId: v.string() }),
  query: v.partial(v.object({ hardDelete: v.string() })),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const patchApiApplicationApplicationIdHandler = defineHandler({
  param: v.object({ applicationId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: ApplicationRequestSchema,
  response: ApplicationResponseSchema,
})

export const getApiApplicationApplicationIdOauthConfigurationHandler = defineHandler({
  param: v.object({ applicationId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: OAuthConfigurationResponseSchema,
})

export const postApiApplicationApplicationIdRoleHandler = defineHandler({
  param: v.object({ applicationId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: ApplicationRequestSchema,
  response: ApplicationResponseSchema,
})

export const putApiApplicationApplicationIdRoleRoleIdHandler = defineHandler({
  param: v.object({ applicationId: v.string(), roleId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: ApplicationRequestSchema,
  response: ApplicationResponseSchema,
})

export const postApiApplicationApplicationIdRoleRoleIdHandler = defineHandler({
  param: v.object({ applicationId: v.string(), roleId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: ApplicationRequestSchema,
  response: ApplicationResponseSchema,
})

export const deleteApiApplicationApplicationIdRoleRoleIdHandler = defineHandler({
  param: v.object({ applicationId: v.string(), roleId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const patchApiApplicationApplicationIdRoleRoleIdHandler = defineHandler({
  param: v.object({ applicationId: v.string(), roleId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: ApplicationRequestSchema,
  response: ApplicationResponseSchema,
})

export const postApiApplicationApplicationIdScopeHandler = defineHandler({
  param: v.object({ applicationId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: ApplicationOAuthScopeRequestSchema,
  response: ApplicationOAuthScopeResponseSchema,
})

export const getApiApplicationApplicationIdScopeScopeIdHandler = defineHandler({
  param: v.object({ applicationId: v.string(), scopeId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: ApplicationOAuthScopeResponseSchema,
})

export const putApiApplicationApplicationIdScopeScopeIdHandler = defineHandler({
  param: v.object({ applicationId: v.string(), scopeId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: ApplicationOAuthScopeRequestSchema,
  response: ApplicationOAuthScopeResponseSchema,
})

export const postApiApplicationApplicationIdScopeScopeIdHandler = defineHandler({
  param: v.object({ applicationId: v.string(), scopeId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: ApplicationOAuthScopeRequestSchema,
  response: ApplicationOAuthScopeResponseSchema,
})

export const deleteApiApplicationApplicationIdScopeScopeIdHandler = defineHandler({
  param: v.object({ applicationId: v.string(), scopeId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const patchApiApplicationApplicationIdScopeScopeIdHandler = defineHandler({
  param: v.object({ applicationId: v.string(), scopeId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: ApplicationOAuthScopeRequestSchema,
  response: ApplicationOAuthScopeResponseSchema,
})

export const getApiCimdDomainHandler = defineHandler({ response: CimdDomainResponseSchema })

export const postApiCimdDomainHandler = defineHandler({
  json: CimdDomainRequestSchema,
  response: CimdDomainResponseSchema,
})

export const postApiCimdDomainSearchHandler = defineHandler({
  json: CimdDomainSearchRequestSchema,
  response: CimdDomainSearchResponseSchema,
})

export const getApiCimdDomainDomainIdHandler = defineHandler({
  param: v.object({ domainId: v.string() }),
  response: CimdDomainResponseSchema,
})

export const putApiCimdDomainDomainIdHandler = defineHandler({
  param: v.object({ domainId: v.string() }),
  json: CimdDomainRequestSchema,
  response: CimdDomainResponseSchema,
})

export const postApiCimdDomainDomainIdHandler = defineHandler({
  param: v.object({ domainId: v.string() }),
  json: CimdDomainRequestSchema,
  response: CimdDomainResponseSchema,
})

export const deleteApiCimdDomainDomainIdHandler = defineHandler({
  param: v.object({ domainId: v.string() }),
})

export const patchApiCimdDomainDomainIdHandler = defineHandler({
  param: v.object({ domainId: v.string() }),
  json: CimdDomainRequestSchema,
  response: CimdDomainResponseSchema,
})

export const postApiCimdDomainDomainIdScopeHandler = defineHandler({
  param: v.object({ domainId: v.string() }),
  json: CimdDomainOAuthScopeRequestSchema,
  response: CimdDomainOAuthScopeResponseSchema,
})

export const getApiCimdDomainDomainIdScopeScopeIdHandler = defineHandler({
  param: v.object({ domainId: v.string(), scopeId: v.string() }),
  response: CimdDomainOAuthScopeResponseSchema,
})

export const putApiCimdDomainDomainIdScopeScopeIdHandler = defineHandler({
  param: v.object({ domainId: v.string(), scopeId: v.string() }),
  json: CimdDomainOAuthScopeRequestSchema,
  response: CimdDomainOAuthScopeResponseSchema,
})

export const postApiCimdDomainDomainIdScopeScopeIdHandler = defineHandler({
  param: v.object({ domainId: v.string(), scopeId: v.string() }),
  json: CimdDomainOAuthScopeRequestSchema,
  response: CimdDomainOAuthScopeResponseSchema,
})

export const deleteApiCimdDomainDomainIdScopeScopeIdHandler = defineHandler({
  param: v.object({ domainId: v.string(), scopeId: v.string() }),
})

export const patchApiCimdDomainDomainIdScopeScopeIdHandler = defineHandler({
  param: v.object({ domainId: v.string(), scopeId: v.string() }),
  json: CimdDomainOAuthScopeRequestSchema,
  response: CimdDomainOAuthScopeResponseSchema,
})

export const postApiCimdRegistrationSearchHandler = defineHandler({
  json: CimdClientRegistrationSearchRequestSchema,
  response: CimdClientRegistrationSearchResponseSchema,
})

export const getApiCimdRegistrationRegistrationIdHandler = defineHandler({
  param: v.object({ registrationId: v.string() }),
  response: CimdClientRegistrationResponseSchema,
})

export const deleteApiCimdRegistrationRegistrationIdHandler = defineHandler({
  param: v.object({ registrationId: v.string() }),
})

export const getApiConnectorHandler = defineHandler({ response: ConnectorResponseSchema })

export const postApiConnectorHandler = defineHandler({
  json: ConnectorRequestSchema,
  response: ConnectorResponseSchema,
})

export const getApiConnectorConnectorIdHandler = defineHandler({
  param: v.object({ connectorId: v.string() }),
  response: ConnectorResponseSchema,
})

export const putApiConnectorConnectorIdHandler = defineHandler({
  param: v.object({ connectorId: v.string() }),
  json: ConnectorRequestSchema,
  response: ConnectorResponseSchema,
})

export const postApiConnectorConnectorIdHandler = defineHandler({
  param: v.object({ connectorId: v.string() }),
  json: ConnectorRequestSchema,
  response: ConnectorResponseSchema,
})

export const deleteApiConnectorConnectorIdHandler = defineHandler({
  param: v.object({ connectorId: v.string() }),
})

export const patchApiConnectorConnectorIdHandler = defineHandler({
  param: v.object({ connectorId: v.string() }),
  json: ConnectorRequestSchema,
  response: ConnectorResponseSchema,
})

export const getApiConsentHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: ConsentResponseSchema,
})

export const postApiConsentHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: ConsentRequestSchema,
  response: ConsentResponseSchema,
})

export const getApiConsentSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.string(),
      numberOfResults: v.string(),
      orderBy: v.string(),
      startRow: v.string(),
    }),
  ),
  response: ConsentSearchResponseSchema,
})

export const postApiConsentSearchHandler = defineHandler({
  json: ConsentSearchRequestSchema,
  response: ConsentSearchResponseSchema,
})

export const getApiConsentConsentIdHandler = defineHandler({
  param: v.object({ consentId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: ConsentResponseSchema,
})

export const putApiConsentConsentIdHandler = defineHandler({
  param: v.object({ consentId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: ConsentRequestSchema,
  response: ConsentResponseSchema,
})

export const postApiConsentConsentIdHandler = defineHandler({
  param: v.object({ consentId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: ConsentRequestSchema,
  response: ConsentResponseSchema,
})

export const deleteApiConsentConsentIdHandler = defineHandler({
  param: v.object({ consentId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const patchApiConsentConsentIdHandler = defineHandler({
  param: v.object({ consentId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: ConsentRequestSchema,
  response: ConsentResponseSchema,
})

export const postApiEmailSendEmailTemplateIdHandler = defineHandler({
  param: v.object({ emailTemplateId: v.string() }),
  json: SendRequestSchema,
  response: SendResponseSchema,
})

export const getApiEmailTemplateHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: EmailTemplateResponseSchema,
})

export const postApiEmailTemplateHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: EmailTemplateRequestSchema,
  response: EmailTemplateResponseSchema,
})

export const postApiEmailTemplatePreviewHandler = defineHandler({
  json: PreviewRequestSchema,
  response: PreviewResponseSchema,
})

export const postApiEmailTemplateSearchHandler = defineHandler({
  json: EmailTemplateSearchRequestSchema,
  response: EmailTemplateSearchResponseSchema,
})

export const getApiEmailTemplateEmailTemplateIdHandler = defineHandler({
  param: v.object({ emailTemplateId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: EmailTemplateResponseSchema,
})

export const putApiEmailTemplateEmailTemplateIdHandler = defineHandler({
  param: v.object({ emailTemplateId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: EmailTemplateRequestSchema,
  response: EmailTemplateResponseSchema,
})

export const postApiEmailTemplateEmailTemplateIdHandler = defineHandler({
  param: v.object({ emailTemplateId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: EmailTemplateRequestSchema,
  response: EmailTemplateResponseSchema,
})

export const deleteApiEmailTemplateEmailTemplateIdHandler = defineHandler({
  param: v.object({ emailTemplateId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const patchApiEmailTemplateEmailTemplateIdHandler = defineHandler({
  param: v.object({ emailTemplateId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: EmailTemplateRequestSchema,
  response: EmailTemplateResponseSchema,
})

export const postApiEntityHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: EntityRequestSchema,
  response: EntityResponseSchema,
})

export const getApiEntityGrantSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      entityId: v.string(),
      name: v.string(),
      userId: v.string(),
      numberOfResults: v.string(),
      orderBy: v.string(),
      startRow: v.string(),
    }),
  ),
  response: EntityGrantSearchResponseSchema,
})

export const postApiEntityGrantSearchHandler = defineHandler({
  json: EntityGrantSearchRequestSchema,
  response: EntityGrantSearchResponseSchema,
})

export const getApiEntitySearchHandler = defineHandler({
  query: v.partial(v.object({ ids: v.string() })),
  response: EntitySearchResponseSchema,
})

export const putApiEntitySearchHandler = defineHandler({})

export const postApiEntitySearchHandler = defineHandler({
  json: EntitySearchRequestSchema,
  response: EntitySearchResponseSchema,
})

export const getApiEntityTypeHandler = defineHandler({ response: EntityTypeResponseSchema })

export const postApiEntityTypeHandler = defineHandler({
  json: EntityTypeRequestSchema,
  response: EntityTypeResponseSchema,
})

export const getApiEntityTypeSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.string(),
      numberOfResults: v.string(),
      orderBy: v.string(),
      startRow: v.string(),
    }),
  ),
  response: EntityTypeSearchResponseSchema,
})

export const postApiEntityTypeSearchHandler = defineHandler({
  json: EntityTypeSearchRequestSchema,
  response: EntityTypeSearchResponseSchema,
})

export const getApiEntityTypeEntityTypeIdHandler = defineHandler({
  param: v.object({ entityTypeId: v.string() }),
  response: EntityTypeResponseSchema,
})

export const putApiEntityTypeEntityTypeIdHandler = defineHandler({
  param: v.object({ entityTypeId: v.string() }),
  json: EntityTypeRequestSchema,
  response: EntityTypeResponseSchema,
})

export const postApiEntityTypeEntityTypeIdHandler = defineHandler({
  param: v.object({ entityTypeId: v.string() }),
  json: EntityTypeRequestSchema,
  response: EntityTypeResponseSchema,
})

export const deleteApiEntityTypeEntityTypeIdHandler = defineHandler({
  param: v.object({ entityTypeId: v.string() }),
})

export const patchApiEntityTypeEntityTypeIdHandler = defineHandler({
  param: v.object({ entityTypeId: v.string() }),
  json: EntityTypeRequestSchema,
  response: EntityTypeResponseSchema,
})

export const postApiEntityTypeEntityTypeIdPermissionHandler = defineHandler({
  param: v.object({ entityTypeId: v.string() }),
  json: EntityTypeRequestSchema,
  response: EntityTypeResponseSchema,
})

export const putApiEntityTypeEntityTypeIdPermissionPermissionIdHandler = defineHandler({
  param: v.object({ entityTypeId: v.string(), permissionId: v.string() }),
  json: EntityTypeRequestSchema,
  response: EntityTypeResponseSchema,
})

export const postApiEntityTypeEntityTypeIdPermissionPermissionIdHandler = defineHandler({
  param: v.object({ entityTypeId: v.string(), permissionId: v.string() }),
  json: EntityTypeRequestSchema,
  response: EntityTypeResponseSchema,
})

export const deleteApiEntityTypeEntityTypeIdPermissionPermissionIdHandler = defineHandler({
  param: v.object({ entityTypeId: v.string(), permissionId: v.string() }),
})

export const patchApiEntityTypeEntityTypeIdPermissionPermissionIdHandler = defineHandler({
  param: v.object({ entityTypeId: v.string(), permissionId: v.string() }),
  json: EntityTypeRequestSchema,
  response: EntityTypeResponseSchema,
})

export const getApiEntityEntityIdHandler = defineHandler({
  param: v.object({ entityId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: EntityResponseSchema,
})

export const putApiEntityEntityIdHandler = defineHandler({
  param: v.object({ entityId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: EntityRequestSchema,
  response: EntityResponseSchema,
})

export const postApiEntityEntityIdHandler = defineHandler({
  param: v.object({ entityId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: EntityRequestSchema,
  response: EntityResponseSchema,
})

export const deleteApiEntityEntityIdHandler = defineHandler({
  param: v.object({ entityId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const patchApiEntityEntityIdHandler = defineHandler({
  param: v.object({ entityId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: EntityRequestSchema,
  response: EntityResponseSchema,
})

export const getApiEntityEntityIdGrantHandler = defineHandler({
  param: v.object({ entityId: v.string() }),
  query: v.partial(v.object({ recipientEntityId: v.string(), userId: v.string() })),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: EntityGrantResponseSchema,
})

export const postApiEntityEntityIdGrantHandler = defineHandler({
  param: v.object({ entityId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: EntityGrantRequestSchema,
})

export const deleteApiEntityEntityIdGrantHandler = defineHandler({
  param: v.object({ entityId: v.string() }),
  query: v.partial(v.object({ recipientEntityId: v.string(), userId: v.string() })),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const getApiFormHandler = defineHandler({ response: FormResponseSchema })

export const postApiFormHandler = defineHandler({
  json: FormRequestSchema,
  response: FormResponseSchema,
})

export const getApiFormFieldHandler = defineHandler({ response: FormFieldResponseSchema })

export const postApiFormFieldHandler = defineHandler({
  json: FormFieldRequestSchema,
  response: FormFieldResponseSchema,
})

export const getApiFormFieldFieldIdHandler = defineHandler({
  param: v.object({ fieldId: v.string() }),
  response: FormFieldResponseSchema,
})

export const putApiFormFieldFieldIdHandler = defineHandler({
  param: v.object({ fieldId: v.string() }),
  json: FormFieldRequestSchema,
  response: FormFieldResponseSchema,
})

export const postApiFormFieldFieldIdHandler = defineHandler({
  param: v.object({ fieldId: v.string() }),
  json: FormFieldRequestSchema,
  response: FormFieldResponseSchema,
})

export const deleteApiFormFieldFieldIdHandler = defineHandler({
  param: v.object({ fieldId: v.string() }),
})

export const patchApiFormFieldFieldIdHandler = defineHandler({
  param: v.object({ fieldId: v.string() }),
  json: FormFieldRequestSchema,
  response: FormFieldResponseSchema,
})

export const getApiFormFormIdHandler = defineHandler({
  param: v.object({ formId: v.string() }),
  response: FormResponseSchema,
})

export const putApiFormFormIdHandler = defineHandler({
  param: v.object({ formId: v.string() }),
  json: FormRequestSchema,
  response: FormResponseSchema,
})

export const postApiFormFormIdHandler = defineHandler({
  param: v.object({ formId: v.string() }),
  json: FormRequestSchema,
  response: FormResponseSchema,
})

export const deleteApiFormFormIdHandler = defineHandler({ param: v.object({ formId: v.string() }) })

export const patchApiFormFormIdHandler = defineHandler({
  param: v.object({ formId: v.string() }),
  json: FormRequestSchema,
  response: FormResponseSchema,
})

export const getApiGroupHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: GroupResponseSchema,
})

export const postApiGroupHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: GroupRequestSchema,
  response: GroupResponseSchema,
})

export const putApiGroupMemberHandler = defineHandler({
  json: MemberRequestSchema,
  response: MemberResponseSchema,
})

export const postApiGroupMemberHandler = defineHandler({
  json: MemberRequestSchema,
  response: MemberResponseSchema,
})

export const deleteApiGroupMemberHandler = defineHandler({ json: MemberDeleteRequestSchema })

export const postApiGroupMemberSearchHandler = defineHandler({
  json: GroupMemberSearchRequestSchema,
  response: GroupMemberSearchResponseSchema,
})

export const postApiGroupSearchHandler = defineHandler({
  json: GroupSearchRequestSchema,
  response: GroupSearchResponseSchema,
})

export const getApiGroupGroupIdHandler = defineHandler({
  param: v.object({ groupId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: GroupResponseSchema,
})

export const putApiGroupGroupIdHandler = defineHandler({
  param: v.object({ groupId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: GroupRequestSchema,
  response: GroupResponseSchema,
})

export const postApiGroupGroupIdHandler = defineHandler({
  param: v.object({ groupId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: GroupRequestSchema,
  response: GroupResponseSchema,
})

export const deleteApiGroupGroupIdHandler = defineHandler({
  param: v.object({ groupId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const patchApiGroupGroupIdHandler = defineHandler({
  param: v.object({ groupId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: GroupRequestSchema,
  response: GroupResponseSchema,
})

export const getApiHealthHandler = defineHandler({})

export const getApiIdentityProviderHandler = defineHandler({
  query: v.partial(v.object({ type: v.string() })),
  response: IdentityProviderResponseSchema,
})

export const postApiIdentityProviderHandler = defineHandler({
  json: IdentityProviderRequestSchema,
  response: IdentityProviderResponseSchema,
})

export const getApiIdentityProviderLinkHandler = defineHandler({
  query: v.partial(
    v.object({
      identityProviderId: v.string(),
      userId: v.string(),
      identityProviderUserId: v.string(),
    }),
  ),
  response: IdentityProviderLinkResponseSchema,
})

export const postApiIdentityProviderLinkHandler = defineHandler({
  json: IdentityProviderLinkRequestSchema,
  response: IdentityProviderLinkResponseSchema,
})

export const deleteApiIdentityProviderLinkHandler = defineHandler({
  query: v.partial(
    v.object({
      identityProviderId: v.string(),
      identityProviderUserId: v.string(),
      userId: v.string(),
    }),
  ),
  response: IdentityProviderLinkResponseSchema,
})

export const getApiIdentityProviderLinkPendingPendingLinkIdHandler = defineHandler({
  param: v.object({ pendingLinkId: v.string() }),
  query: v.partial(v.object({ userId: v.string() })),
  response: IdentityProviderPendingLinkResponseSchema,
})

export const postApiIdentityProviderLoginHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: IdentityProviderLoginRequestSchema,
  response: LoginResponseSchema,
})

export const getApiIdentityProviderLookupHandler = defineHandler({
  query: v.partial(v.object({ domain: v.string(), tenantId: v.string() })),
  response: LookupResponseSchema,
})

export const getApiIdentityProviderSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      applicationId: v.string(),
      name: v.string(),
      numberOfResults: v.string(),
      orderBy: v.string(),
      startRow: v.string(),
      tenantId: v.string(),
      type: v.string(),
    }),
  ),
  response: IdentityProviderSearchResponseSchema,
})

export const postApiIdentityProviderSearchHandler = defineHandler({
  json: IdentityProviderSearchRequestSchema,
  response: IdentityProviderSearchResponseSchema,
})

export const postApiIdentityProviderStartHandler = defineHandler({
  json: IdentityProviderStartLoginRequestSchema,
  response: IdentityProviderStartLoginResponseSchema,
})

export const getApiIdentityProviderTestHandler = defineHandler({
  query: v.partial(v.object({ connectionTestId: v.string() })),
  response: IdentityProviderConnectionTestResponseSchema,
})

export const postApiIdentityProviderTestHandler = defineHandler({
  json: IdentityProviderConnectionTestRequestSchema,
  response: IdentityProviderConnectionTestResponseSchema,
})

export const getApiIdentityProviderIdentityProviderIdHandler = defineHandler({
  param: v.object({ identityProviderId: v.string() }),
  response: IdentityProviderResponseSchema,
})

export const putApiIdentityProviderIdentityProviderIdHandler = defineHandler({
  param: v.object({ identityProviderId: v.string() }),
  json: IdentityProviderRequestSchema,
  response: IdentityProviderResponseSchema,
})

export const postApiIdentityProviderIdentityProviderIdHandler = defineHandler({
  param: v.object({ identityProviderId: v.string() }),
  json: IdentityProviderRequestSchema,
  response: IdentityProviderResponseSchema,
})

export const deleteApiIdentityProviderIdentityProviderIdHandler = defineHandler({
  param: v.object({ identityProviderId: v.string() }),
})

export const patchApiIdentityProviderIdentityProviderIdHandler = defineHandler({
  param: v.object({ identityProviderId: v.string() }),
  json: IdentityProviderRequestSchema,
  response: IdentityProviderResponseSchema,
})

export const postApiIdentityVerifyHandler = defineHandler({ json: VerifyRequestSchema })

export const postApiIdentityVerifyCompleteHandler = defineHandler({
  json: VerifyCompleteRequestSchema,
  response: VerifyCompleteResponseSchema,
})

export const postApiIdentityVerifySendHandler = defineHandler({ json: VerifySendRequestSchema })

export const postApiIdentityVerifyStartHandler = defineHandler({
  json: VerifyStartRequestSchema,
  response: VerifyStartResponseSchema,
})

export const getApiIntegrationHandler = defineHandler({ response: IntegrationResponseSchema })

export const putApiIntegrationHandler = defineHandler({
  json: IntegrationRequestSchema,
  response: IntegrationResponseSchema,
})

export const patchApiIntegrationHandler = defineHandler({
  json: IntegrationRequestSchema,
  response: IntegrationResponseSchema,
})

export const postApiIpAclHandler = defineHandler({
  json: IPAccessControlListRequestSchema,
  response: IPAccessControlListResponseSchema,
})

export const getApiIpAclSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      name: v.string(),
      numberOfResults: v.string(),
      orderBy: v.string(),
      startRow: v.string(),
    }),
  ),
  response: IPAccessControlListSearchResponseSchema,
})

export const postApiIpAclSearchHandler = defineHandler({
  json: IPAccessControlListSearchRequestSchema,
  response: IPAccessControlListSearchResponseSchema,
})

export const putApiIpAclAccessControlListIdHandler = defineHandler({
  param: v.object({ accessControlListId: v.string() }),
  json: IPAccessControlListRequestSchema,
  response: IPAccessControlListResponseSchema,
})

export const postApiIpAclAccessControlListIdHandler = defineHandler({
  param: v.object({ accessControlListId: v.string() }),
  json: IPAccessControlListRequestSchema,
  response: IPAccessControlListResponseSchema,
})

export const patchApiIpAclAccessControlListIdHandler = defineHandler({
  param: v.object({ accessControlListId: v.string() }),
  json: IPAccessControlListRequestSchema,
  response: IPAccessControlListResponseSchema,
})

export const getApiIpAclIpAccessControlListIdHandler = defineHandler({
  param: v.object({ ipAccessControlListId: v.string() }),
  response: IPAccessControlListResponseSchema,
})

export const deleteApiIpAclIpAccessControlListIdHandler = defineHandler({
  param: v.object({ ipAccessControlListId: v.string() }),
})

export const getApiJwtIssueHandler = defineHandler({
  query: v.partial(v.object({ applicationId: v.string(), refreshToken: v.string() })),
  response: IssueResponseSchema,
})

export const getApiJwtPublicKeyHandler = defineHandler({
  query: v.partial(v.object({ applicationId: v.string(), kid: v.string() })),
  response: PublicKeyResponseSchema,
})

export const postApiJwtReconcileHandler = defineHandler({
  json: IdentityProviderLoginRequestSchema,
  response: LoginResponseSchema,
})

export const getApiJwtRefreshHandler = defineHandler({
  query: v.partial(v.object({ userId: v.string() })),
  response: RefreshTokenResponseSchema,
})

export const postApiJwtRefreshHandler = defineHandler({
  json: RefreshRequestSchema,
  response: JWTRefreshResponseSchema,
})

export const deleteApiJwtRefreshHandler = defineHandler({
  query: v.partial(v.object({ userId: v.string(), applicationId: v.string(), token: v.string() })),
  json: RefreshTokenRevokeRequestSchema,
})

export const getApiJwtRefreshTokenIdHandler = defineHandler({
  param: v.object({ tokenId: v.string() }),
  response: RefreshTokenResponseSchema,
})

export const deleteApiJwtRefreshTokenIdHandler = defineHandler({
  param: v.object({ tokenId: v.string() }),
})

export const getApiJwtValidateHandler = defineHandler({ response: ValidateResponseSchema })

export const postApiJwtVendHandler = defineHandler({
  json: JWTVendRequestSchema,
  response: JWTVendResponseSchema,
})

export const getApiKeyHandler = defineHandler({ response: KeyResponseSchema })

export const postApiKeyGenerateHandler = defineHandler({
  json: KeyRequestSchema,
  response: KeyResponseSchema,
})

export const postApiKeyGenerateKeyIdHandler = defineHandler({
  param: v.object({ keyId: v.string() }),
  json: KeyRequestSchema,
  response: KeyResponseSchema,
})

export const postApiKeyImportHandler = defineHandler({
  json: KeyRequestSchema,
  response: KeyResponseSchema,
})

export const postApiKeyImportKeyIdHandler = defineHandler({
  param: v.object({ keyId: v.string() }),
  json: KeyRequestSchema,
  response: KeyResponseSchema,
})

export const getApiKeySearchHandler = defineHandler({
  query: v.partial(
    v.object({
      algorithm: v.string(),
      name: v.string(),
      numberOfResults: v.string(),
      orderBy: v.string(),
      startRow: v.string(),
      type: v.string(),
    }),
  ),
  response: KeySearchResponseSchema,
})

export const postApiKeySearchHandler = defineHandler({
  json: KeySearchRequestSchema,
  response: KeySearchResponseSchema,
})

export const getApiKeyKeyIdHandler = defineHandler({
  param: v.object({ keyId: v.string() }),
  response: KeyResponseSchema,
})

export const putApiKeyKeyIdHandler = defineHandler({
  param: v.object({ keyId: v.string() }),
  json: KeyRequestSchema,
  response: KeyResponseSchema,
})

export const deleteApiKeyKeyIdHandler = defineHandler({ param: v.object({ keyId: v.string() }) })

export const getApiLambdaHandler = defineHandler({
  query: v.partial(v.object({ type: v.string() })),
  response: LambdaResponseSchema,
})

export const postApiLambdaHandler = defineHandler({
  json: LambdaRequestSchema,
  response: LambdaResponseSchema,
})

export const postApiLambdaSearchHandler = defineHandler({
  json: LambdaSearchRequestSchema,
  response: LambdaSearchResponseSchema,
})

export const getApiLambdaLambdaIdHandler = defineHandler({
  param: v.object({ lambdaId: v.string() }),
  response: LambdaResponseSchema,
})

export const putApiLambdaLambdaIdHandler = defineHandler({
  param: v.object({ lambdaId: v.string() }),
  json: LambdaRequestSchema,
  response: LambdaResponseSchema,
})

export const postApiLambdaLambdaIdHandler = defineHandler({
  param: v.object({ lambdaId: v.string() }),
  json: LambdaRequestSchema,
  response: LambdaResponseSchema,
})

export const deleteApiLambdaLambdaIdHandler = defineHandler({
  param: v.object({ lambdaId: v.string() }),
})

export const patchApiLambdaLambdaIdHandler = defineHandler({
  param: v.object({ lambdaId: v.string() }),
  json: LambdaRequestSchema,
  response: LambdaResponseSchema,
})

export const putApiLoginHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: LoginPingRequestSchema,
  response: LoginResponseSchema,
})

export const postApiLoginHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: LoginRequestSchema,
  response: LoginResponseSchema,
})

export const putApiLoginUserIdApplicationIdHandler = defineHandler({
  param: v.object({ userId: v.string(), applicationId: v.string() }),
  query: v.partial(v.object({ ipAddress: v.string() })),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: LoginResponseSchema,
})

export const postApiLogoutHandler = defineHandler({
  query: v.partial(v.object({ global: v.string(), refreshToken: v.string() })),
  json: LogoutRequestSchema,
})

export const getApiMessageTemplateHandler = defineHandler({
  response: MessageTemplateResponseSchema,
})

export const postApiMessageTemplateHandler = defineHandler({
  json: MessageTemplateRequestSchema,
  response: MessageTemplateResponseSchema,
})

export const postApiMessageTemplatePreviewHandler = defineHandler({
  json: PreviewMessageTemplateRequestSchema,
  response: PreviewMessageTemplateResponseSchema,
})

export const getApiMessageTemplateMessageTemplateIdHandler = defineHandler({
  param: v.object({ messageTemplateId: v.string() }),
  response: MessageTemplateResponseSchema,
})

export const putApiMessageTemplateMessageTemplateIdHandler = defineHandler({
  param: v.object({ messageTemplateId: v.string() }),
  json: MessageTemplateRequestSchema,
  response: MessageTemplateResponseSchema,
})

export const postApiMessageTemplateMessageTemplateIdHandler = defineHandler({
  param: v.object({ messageTemplateId: v.string() }),
  json: MessageTemplateRequestSchema,
  response: MessageTemplateResponseSchema,
})

export const deleteApiMessageTemplateMessageTemplateIdHandler = defineHandler({
  param: v.object({ messageTemplateId: v.string() }),
})

export const patchApiMessageTemplateMessageTemplateIdHandler = defineHandler({
  param: v.object({ messageTemplateId: v.string() }),
  json: MessageTemplateRequestSchema,
  response: MessageTemplateResponseSchema,
})

export const getApiMessengerHandler = defineHandler({ response: MessengerResponseSchema })

export const postApiMessengerHandler = defineHandler({
  json: MessengerRequestSchema,
  response: MessengerResponseSchema,
})

export const getApiMessengerMessengerIdHandler = defineHandler({
  param: v.object({ messengerId: v.string() }),
  response: MessengerResponseSchema,
})

export const putApiMessengerMessengerIdHandler = defineHandler({
  param: v.object({ messengerId: v.string() }),
  json: MessengerRequestSchema,
  response: MessengerResponseSchema,
})

export const postApiMessengerMessengerIdHandler = defineHandler({
  param: v.object({ messengerId: v.string() }),
  json: MessengerRequestSchema,
  response: MessengerResponseSchema,
})

export const deleteApiMessengerMessengerIdHandler = defineHandler({
  param: v.object({ messengerId: v.string() }),
})

export const patchApiMessengerMessengerIdHandler = defineHandler({
  param: v.object({ messengerId: v.string() }),
  json: MessengerRequestSchema,
  response: MessengerResponseSchema,
})

export const postApiPasswordlessLoginHandler = defineHandler({
  json: PasswordlessLoginRequestSchema,
  response: LoginResponseSchema,
})

export const postApiPasswordlessSendHandler = defineHandler({ json: PasswordlessSendRequestSchema })

export const postApiPasswordlessStartHandler = defineHandler({
  json: PasswordlessStartRequestSchema,
  response: PasswordlessStartResponseSchema,
})

export const getApiReactorHandler = defineHandler({ response: ReactorResponseSchema })

export const putApiReactorHandler = defineHandler({})

export const postApiReactorHandler = defineHandler({ json: ReactorRequestSchema })

export const deleteApiReactorHandler = defineHandler({})

export const getApiReactorMetricsHandler = defineHandler({ response: ReactorMetricsResponseSchema })

export const getApiReportDailyActiveUserHandler = defineHandler({
  query: v.partial(v.object({ applicationId: v.string(), start: v.string(), end: v.string() })),
  response: DailyActiveUserReportResponseSchema,
})

export const getApiReportLoginHandler = defineHandler({
  query: v.partial(
    v.object({
      applicationId: v.string(),
      loginId: v.string(),
      start: v.string(),
      end: v.string(),
      loginIdTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      userId: v.string(),
    }),
  ),
  response: LoginReportResponseSchema,
})

export const getApiReportMonthlyActiveUserHandler = defineHandler({
  query: v.partial(v.object({ applicationId: v.string(), start: v.string(), end: v.string() })),
  response: MonthlyActiveUserReportResponseSchema,
})

export const getApiReportRegistrationHandler = defineHandler({
  query: v.partial(v.object({ applicationId: v.string(), start: v.string(), end: v.string() })),
  response: RegistrationReportResponseSchema,
})

export const getApiReportTotalsHandler = defineHandler({
  query: v.partial(
    v.object({
      excludes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: TotalsReportResponseSchema,
})

export const getApiStatusHandler = defineHandler({ response: StatusResponseSchema })

export const getApiSystemConfigurationHandler = defineHandler({
  response: SystemConfigurationResponseSchema,
})

export const putApiSystemConfigurationHandler = defineHandler({
  json: SystemConfigurationRequestSchema,
  response: SystemConfigurationResponseSchema,
})

export const patchApiSystemConfigurationHandler = defineHandler({
  json: SystemConfigurationRequestSchema,
  response: SystemConfigurationResponseSchema,
})

export const postApiSystemAuditLogHandler = defineHandler({
  json: AuditLogRequestSchema,
  response: AuditLogResponseSchema,
})

export const postApiSystemAuditLogSearchHandler = defineHandler({
  json: AuditLogSearchRequestSchema,
  response: AuditLogSearchResponseSchema,
})

export const getApiSystemAuditLogAuditLogIdHandler = defineHandler({
  param: v.object({ auditLogId: v.string() }),
  response: AuditLogResponseSchema,
})

export const postApiSystemEventLogSearchHandler = defineHandler({
  json: EventLogSearchRequestSchema,
  response: EventLogSearchResponseSchema,
})

export const getApiSystemEventLogEventLogIdHandler = defineHandler({
  param: v.object({ eventLogId: v.string() }),
  response: EventLogResponseSchema,
})

export const postApiSystemLoginRecordSearchHandler = defineHandler({
  json: LoginRecordSearchRequestSchema,
  response: LoginRecordSearchResponseSchema,
})

export const getApiSystemReindexHandler = defineHandler({})

export const postApiSystemReindexHandler = defineHandler({ json: ReindexRequestSchema })

export const getApiSystemVersionHandler = defineHandler({ response: VersionResponseSchema })

export const getApiSystemWebhookAttemptLogWebhookAttemptLogIdHandler = defineHandler({
  param: v.object({ webhookAttemptLogId: v.string() }),
  response: WebhookAttemptLogResponseSchema,
})

export const postApiSystemWebhookEventLogSearchHandler = defineHandler({
  json: WebhookEventLogSearchRequestSchema,
  response: WebhookEventLogSearchResponseSchema,
})

export const getApiSystemWebhookEventLogWebhookEventLogIdHandler = defineHandler({
  param: v.object({ webhookEventLogId: v.string() }),
  response: WebhookEventLogResponseSchema,
})

export const getApiTenantHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: TenantResponseSchema,
})

export const postApiTenantHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: TenantRequestSchema,
  response: TenantResponseSchema,
})

export const getApiTenantManagerHandler = defineHandler({
  response: TenantManagerConfigurationResponseSchema,
})

export const putApiTenantManagerHandler = defineHandler({
  json: TenantManagerConfigurationRequestSchema,
  response: TenantManagerConfigurationResponseSchema,
})

export const patchApiTenantManagerHandler = defineHandler({
  json: TenantManagerConfigurationRequestSchema,
  response: TenantManagerConfigurationResponseSchema,
})

export const putApiTenantManagerIdentityProviderTypeHandler = defineHandler({
  param: v.object({ type: v.string() }),
  json: TenantManagerIdentityProviderTypeConfigurationRequestSchema,
  response: TenantManagerIdentityProviderTypeConfigurationResponseSchema,
})

export const postApiTenantManagerIdentityProviderTypeHandler = defineHandler({
  param: v.object({ type: v.string() }),
  json: TenantManagerIdentityProviderTypeConfigurationRequestSchema,
  response: TenantManagerIdentityProviderTypeConfigurationResponseSchema,
})

export const deleteApiTenantManagerIdentityProviderTypeHandler = defineHandler({
  param: v.object({ type: v.string() }),
})

export const patchApiTenantManagerIdentityProviderTypeHandler = defineHandler({
  param: v.object({ type: v.string() }),
  json: TenantManagerIdentityProviderTypeConfigurationRequestSchema,
  response: TenantManagerIdentityProviderTypeConfigurationResponseSchema,
})

export const getApiTenantPasswordValidationRulesHandler = defineHandler({
  response: PasswordValidationRulesResponseSchema,
})

export const getApiTenantPasswordValidationRulesTenantIdHandler = defineHandler({
  param: v.object({ tenantId: v.string() }),
  response: PasswordValidationRulesResponseSchema,
})

export const postApiTenantSearchHandler = defineHandler({
  json: TenantSearchRequestSchema,
  response: TenantSearchResponseSchema,
})

export const getApiTenantTenantIdHandler = defineHandler({
  param: v.object({ tenantId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: TenantResponseSchema,
})

export const putApiTenantTenantIdHandler = defineHandler({
  param: v.object({ tenantId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: TenantRequestSchema,
  response: TenantResponseSchema,
})

export const postApiTenantTenantIdHandler = defineHandler({
  param: v.object({ tenantId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: TenantRequestSchema,
  response: TenantResponseSchema,
})

export const deleteApiTenantTenantIdHandler = defineHandler({
  param: v.object({ tenantId: v.string() }),
  query: v.partial(v.object({ async: v.string() })),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: TenantDeleteRequestSchema,
})

export const patchApiTenantTenantIdHandler = defineHandler({
  param: v.object({ tenantId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: TenantRequestSchema,
  response: TenantResponseSchema,
})

export const getApiThemeHandler = defineHandler({ response: ThemeResponseSchema })

export const postApiThemeHandler = defineHandler({
  json: ThemeRequestSchema,
  response: ThemeResponseSchema,
})

export const postApiThemeSearchHandler = defineHandler({
  json: ThemeSearchRequestSchema,
  response: ThemeSearchResponseSchema,
})

export const getApiThemeThemeIdHandler = defineHandler({
  param: v.object({ themeId: v.string() }),
  response: ThemeResponseSchema,
})

export const putApiThemeThemeIdHandler = defineHandler({
  param: v.object({ themeId: v.string() }),
  json: ThemeRequestSchema,
  response: ThemeResponseSchema,
})

export const postApiThemeThemeIdHandler = defineHandler({
  param: v.object({ themeId: v.string() }),
  json: ThemeRequestSchema,
  response: ThemeResponseSchema,
})

export const deleteApiThemeThemeIdHandler = defineHandler({
  param: v.object({ themeId: v.string() }),
})

export const patchApiThemeThemeIdHandler = defineHandler({
  param: v.object({ themeId: v.string() }),
  json: ThemeRequestSchema,
  response: ThemeResponseSchema,
})

export const postApiTwoFactorLoginHandler = defineHandler({
  json: TwoFactorLoginRequestSchema,
  response: LoginResponseSchema,
})

export const getApiTwoFactorSecretHandler = defineHandler({ response: SecretResponseSchema })

export const postApiTwoFactorSendHandler = defineHandler({ json: TwoFactorSendRequestSchema })

export const postApiTwoFactorSendTwoFactorIdHandler = defineHandler({
  param: v.object({ twoFactorId: v.string() }),
  json: TwoFactorSendRequestSchema,
})

export const postApiTwoFactorStartHandler = defineHandler({
  json: TwoFactorStartRequestSchema,
  response: TwoFactorStartResponseSchema,
})

export const postApiTwoFactorStatusHandler = defineHandler({
  json: TwoFactorStatusRequestSchema,
  response: TwoFactorStatusResponseSchema,
})

export const getApiTwoFactorStatusTwoFactorTrustIdHandler = defineHandler({
  param: v.object({ twoFactorTrustId: v.string() }),
  query: v.partial(v.object({ userId: v.string(), applicationId: v.string() })),
  response: TwoFactorStatusResponseSchema,
})

export const getApiUserHandler = defineHandler({
  query: v.partial(
    v.object({
      verificationId: v.string(),
      username: v.string(),
      loginId: v.string(),
      loginIdTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      email: v.string(),
      changePasswordId: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: UserResponseSchema,
})

export const postApiUserHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: UserRequestSchema,
  response: UserResponseSchema,
})

export const getApiUserActionHandler = defineHandler({
  query: v.partial(v.object({ inactive: v.string() })),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: UserActionResponseSchema,
})

export const postApiUserActionHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: UserActionRequestSchema,
  response: UserActionResponseSchema,
})

export const getApiUserActionReasonHandler = defineHandler({
  response: UserActionReasonResponseSchema,
})

export const postApiUserActionReasonHandler = defineHandler({
  json: UserActionReasonRequestSchema,
  response: UserActionReasonResponseSchema,
})

export const getApiUserActionReasonUserActionReasonIdHandler = defineHandler({
  param: v.object({ userActionReasonId: v.string() }),
  response: UserActionReasonResponseSchema,
})

export const putApiUserActionReasonUserActionReasonIdHandler = defineHandler({
  param: v.object({ userActionReasonId: v.string() }),
  json: UserActionReasonRequestSchema,
  response: UserActionReasonResponseSchema,
})

export const postApiUserActionReasonUserActionReasonIdHandler = defineHandler({
  param: v.object({ userActionReasonId: v.string() }),
  json: UserActionReasonRequestSchema,
  response: UserActionReasonResponseSchema,
})

export const deleteApiUserActionReasonUserActionReasonIdHandler = defineHandler({
  param: v.object({ userActionReasonId: v.string() }),
})

export const patchApiUserActionReasonUserActionReasonIdHandler = defineHandler({
  param: v.object({ userActionReasonId: v.string() }),
  json: UserActionReasonRequestSchema,
  response: UserActionReasonResponseSchema,
})

export const getApiUserActionUserActionIdHandler = defineHandler({
  param: v.object({ userActionId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: UserActionResponseSchema,
})

export const putApiUserActionUserActionIdHandler = defineHandler({
  param: v.object({ userActionId: v.string() }),
  query: v.partial(v.object({ reactivate: v.string() })),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: UserActionRequestSchema,
  response: UserActionResponseSchema,
})

export const postApiUserActionUserActionIdHandler = defineHandler({
  param: v.object({ userActionId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: UserActionRequestSchema,
  response: UserActionResponseSchema,
})

export const deleteApiUserActionUserActionIdHandler = defineHandler({
  param: v.object({ userActionId: v.string() }),
  query: v.partial(v.object({ hardDelete: v.string() })),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const patchApiUserActionUserActionIdHandler = defineHandler({
  param: v.object({ userActionId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: UserActionRequestSchema,
  response: UserActionResponseSchema,
})

export const getApiUserActionHandler2 = defineHandler({
  query: v.partial(
    v.object({ userId: v.string(), active: v.string(), preventingLogin: v.string() }),
  ),
  response: ActionResponseSchema,
})

export const postApiUserActionHandler2 = defineHandler({
  json: ActionRequestSchema,
  response: ActionResponseSchema,
})

export const getApiUserActionActionIdHandler = defineHandler({
  param: v.object({ actionId: v.string() }),
  response: ActionResponseSchema,
})

export const putApiUserActionActionIdHandler = defineHandler({
  param: v.object({ actionId: v.string() }),
  json: ActionRequestSchema,
  response: ActionResponseSchema,
})

export const deleteApiUserActionActionIdHandler = defineHandler({
  param: v.object({ actionId: v.string() }),
  json: ActionRequestSchema,
  response: ActionResponseSchema,
})

export const deleteApiUserBulkHandler = defineHandler({
  query: v.partial(v.object({ userId: v.string(), dryRun: v.string(), hardDelete: v.string() })),
  json: UserDeleteRequestSchema,
  response: UserDeleteResponseSchema,
})

export const getApiUserChangePasswordHandler = defineHandler({
  query: v.partial(
    v.object({
      loginId: v.string(),
      loginIdTypes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ipAddress: v.string(),
    }),
  ),
})

export const postApiUserChangePasswordHandler = defineHandler({
  json: ChangePasswordRequestSchema,
  response: ChangePasswordResponseSchema,
})

export const getApiUserChangePasswordChangePasswordIdHandler = defineHandler({
  param: v.object({ changePasswordId: v.string() }),
  query: v.partial(v.object({ ipAddress: v.string() })),
})

export const postApiUserChangePasswordChangePasswordIdHandler = defineHandler({
  param: v.object({ changePasswordId: v.string() }),
  json: ChangePasswordRequestSchema,
  response: ChangePasswordResponseSchema,
})

export const postApiUserCommentHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: UserCommentRequestSchema,
  response: UserCommentResponseSchema,
})

export const postApiUserCommentSearchHandler = defineHandler({
  json: UserCommentSearchRequestSchema,
  response: UserCommentSearchResponseSchema,
})

export const getApiUserCommentUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: UserCommentResponseSchema,
})

export const getApiUserConsentHandler = defineHandler({
  query: v.partial(v.object({ userId: v.string() })),
  response: UserConsentResponseSchema,
})

export const postApiUserConsentHandler = defineHandler({
  json: UserConsentRequestSchema,
  response: UserConsentResponseSchema,
})

export const getApiUserConsentUserConsentIdHandler = defineHandler({
  param: v.object({ userConsentId: v.string() }),
  response: UserConsentResponseSchema,
})

export const putApiUserConsentUserConsentIdHandler = defineHandler({
  param: v.object({ userConsentId: v.string() }),
  json: UserConsentRequestSchema,
  response: UserConsentResponseSchema,
})

export const postApiUserConsentUserConsentIdHandler = defineHandler({
  param: v.object({ userConsentId: v.string() }),
  json: UserConsentRequestSchema,
  response: UserConsentResponseSchema,
})

export const deleteApiUserConsentUserConsentIdHandler = defineHandler({
  param: v.object({ userConsentId: v.string() }),
})

export const patchApiUserConsentUserConsentIdHandler = defineHandler({
  param: v.object({ userConsentId: v.string() }),
  json: UserConsentRequestSchema,
  response: UserConsentResponseSchema,
})

export const getApiUserFamilyHandler = defineHandler({
  query: v.partial(v.object({ userId: v.string() })),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: FamilyResponseSchema,
})

export const postApiUserFamilyHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: FamilyRequestSchema,
  response: FamilyResponseSchema,
})

export const getApiUserFamilyPendingHandler = defineHandler({
  query: v.partial(v.object({ parentEmail: v.string() })),
  response: PendingResponseSchema,
})

export const postApiUserFamilyRequestHandler = defineHandler({ json: FamilyEmailRequestSchema })

export const getApiUserFamilyFamilyIdHandler = defineHandler({
  param: v.object({ familyId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: FamilyResponseSchema,
})

export const putApiUserFamilyFamilyIdHandler = defineHandler({
  param: v.object({ familyId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: FamilyRequestSchema,
  response: FamilyResponseSchema,
})

export const postApiUserFamilyFamilyIdHandler = defineHandler({
  param: v.object({ familyId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: FamilyRequestSchema,
  response: FamilyResponseSchema,
})

export const deleteApiUserFamilyFamilyIdUserIdHandler = defineHandler({
  param: v.object({ familyId: v.string(), userId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
})

export const postApiUserForgotPasswordHandler = defineHandler({
  json: ForgotPasswordRequestSchema,
  response: ForgotPasswordResponseSchema,
})

export const postApiUserImportHandler = defineHandler({ json: ImportRequestSchema })

export const getApiUserRecentLoginHandler = defineHandler({
  query: v.partial(v.object({ userId: v.string(), offset: v.string(), limit: v.string() })),
  response: RecentLoginResponseSchema,
})

export const postApiUserRefreshTokenImportHandler = defineHandler({
  json: RefreshTokenImportRequestSchema,
})

export const postApiUserRegistrationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: RegistrationRequestSchema,
  response: RegistrationResponseSchema,
})

export const putApiUserRegistrationUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: RegistrationRequestSchema,
  response: RegistrationResponseSchema,
})

export const postApiUserRegistrationUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: RegistrationRequestSchema,
  response: RegistrationResponseSchema,
})

export const patchApiUserRegistrationUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: RegistrationRequestSchema,
  response: RegistrationResponseSchema,
})

export const getApiUserRegistrationUserIdApplicationIdHandler = defineHandler({
  param: v.object({ userId: v.string(), applicationId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: RegistrationResponseSchema,
})

export const deleteApiUserRegistrationUserIdApplicationIdHandler = defineHandler({
  param: v.object({ userId: v.string(), applicationId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: RegistrationDeleteRequestSchema,
})

export const getApiUserSearchHandler = defineHandler({
  query: v.partial(v.object({ ids: v.string() })),
  response: SearchResponseSchema,
})

export const putApiUserSearchHandler = defineHandler({})

export const postApiUserSearchHandler = defineHandler({
  json: SearchRequestSchema,
  response: SearchResponseSchema,
})

export const getApiUserTwoFactorRecoveryCodeUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: TwoFactorRecoveryCodeResponseSchema,
})

export const postApiUserTwoFactorRecoveryCodeUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  response: TwoFactorRecoveryCodeResponseSchema,
})

export const putApiUserTwoFactorUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: TwoFactorUpdateRequestSchema,
})

export const postApiUserTwoFactorUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  json: TwoFactorRequestSchema,
  response: TwoFactorResponseSchema,
})

export const deleteApiUserTwoFactorUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(v.object({ methodId: v.string(), code: v.string() })),
  json: TwoFactorDisableRequestSchema,
})

export const putApiUserVerifyEmailHandler = defineHandler({
  query: v.partial(
    v.object({ applicationId: v.string(), email: v.string(), sendVerifyEmail: v.string() }),
  ),
  response: VerifyEmailResponseSchema,
})

export const postApiUserVerifyEmailHandler = defineHandler({ json: VerifyEmailRequestSchema })

export const putApiUserVerifyRegistrationHandler = defineHandler({
  query: v.partial(
    v.object({ email: v.string(), applicationId: v.string(), sendVerifyPasswordEmail: v.string() }),
  ),
  response: VerifyRegistrationResponseSchema,
})

export const postApiUserVerifyRegistrationHandler = defineHandler({
  json: VerifyRegistrationRequestSchema,
})

export const getApiUserUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: UserResponseSchema,
})

export const putApiUserUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(v.object({ reactivate: v.string() })),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: UserRequestSchema,
  response: UserResponseSchema,
})

export const postApiUserUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: UserRequestSchema,
  response: UserResponseSchema,
})

export const deleteApiUserUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  query: v.partial(v.object({ hardDelete: v.string() })),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: UserDeleteSingleRequestSchema,
})

export const patchApiUserUserIdHandler = defineHandler({
  param: v.object({ userId: v.string() }),
  header: v.partial(
    v.object({
      'x-fusionauth-tenantid': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  json: UserRequestSchema,
  response: UserResponseSchema,
})

export const getApiWebauthnHandler = defineHandler({
  query: v.partial(v.object({ userId: v.string() })),
  response: WebAuthnCredentialResponseSchema,
})

export const deleteApiWebauthnHandler = defineHandler({
  query: v.partial(v.object({ userId: v.string() })),
})

export const postApiWebauthnAssertHandler = defineHandler({
  json: WebAuthnLoginRequestSchema,
  response: WebAuthnAssertResponseSchema,
})

export const postApiWebauthnImportHandler = defineHandler({
  json: WebAuthnCredentialImportRequestSchema,
})

export const postApiWebauthnLoginHandler = defineHandler({
  json: WebAuthnLoginRequestSchema,
  response: LoginResponseSchema,
})

export const postApiWebauthnRegisterCompleteHandler = defineHandler({
  json: WebAuthnRegisterCompleteRequestSchema,
  response: WebAuthnRegisterCompleteResponseSchema,
})

export const postApiWebauthnRegisterStartHandler = defineHandler({
  json: WebAuthnRegisterStartRequestSchema,
  response: WebAuthnRegisterStartResponseSchema,
})

export const postApiWebauthnStartHandler = defineHandler({
  json: WebAuthnStartRequestSchema,
  response: WebAuthnStartResponseSchema,
})

export const getApiWebauthnIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: WebAuthnCredentialResponseSchema,
})

export const deleteApiWebauthnIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getApiWebhookHandler = defineHandler({ response: WebhookResponseSchema })

export const postApiWebhookHandler = defineHandler({
  json: WebhookRequestSchema,
  response: WebhookResponseSchema,
})

export const getApiWebhookSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      description: v.string(),
      numberOfResults: v.string(),
      orderBy: v.string(),
      startRow: v.string(),
      tenantId: v.string(),
      url: v.string(),
    }),
  ),
  response: WebhookSearchResponseSchema,
})

export const postApiWebhookSearchHandler = defineHandler({
  json: WebhookSearchRequestSchema,
  response: WebhookSearchResponseSchema,
})

export const getApiWebhookWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: v.string() }),
  response: WebhookResponseSchema,
})

export const putApiWebhookWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: v.string() }),
  json: WebhookRequestSchema,
  response: WebhookResponseSchema,
})

export const postApiWebhookWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: v.string() }),
  json: WebhookRequestSchema,
  response: WebhookResponseSchema,
})

export const deleteApiWebhookWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: v.string() }),
})

export const patchApiWebhookWebhookIdHandler = defineHandler({
  param: v.object({ webhookId: v.string() }),
  json: WebhookRequestSchema,
  response: WebhookResponseSchema,
})

export const postOauth2DeviceApproveHandler = defineHandler({
  form: v.partial(
    v.object({
      client_id: v.pipe(
        v.string(),
        v.description(
          'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
        ),
      ),
      client_secret: v.pipe(
        v.string(),
        v.description(
          'The client secret. This value will be required if client authentication is enabled.',
        ),
      ),
      user_code: v.pipe(v.string(), v.description('The end-user verification code.')),
    }),
  ),
  response: DeviceApprovalResponseSchema,
})

export const postOauth2DeviceUserCodeHandler = defineHandler({})

export const getOauth2DeviceValidateHandler = defineHandler({
  query: v.partial(v.object({ user_code: v.string(), client_id: v.string() })),
})

export const postOauth2DeviceAuthorizeHandler = defineHandler({
  form: v.partial(
    v.object({
      client_id: v.pipe(
        v.string(),
        v.description(
          'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
        ),
      ),
      client_secret: v.pipe(
        v.string(),
        v.description(
          'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
        ),
      ),
      scope: v.pipe(
        v.string(),
        v.description(
          "A space-delimited string of the requested scopes. Defaults to all scopes configured in the Application's OAuth configuration.",
        ),
      ),
    }),
  ),
  response: DeviceResponseSchema,
})

export const postOauth2IntrospectHandler = defineHandler({
  form: v.partial(
    v.object({
      token: v.pipe(
        v.string(),
        v.description(
          'The access token returned by this OAuth provider as the result of a successful client credentials grant.',
        ),
      ),
    }),
  ),
  response: IntrospectResponseSchema,
})

export const postOauth2TokenHandler = defineHandler({
  form: v.partial(
    v.object({
      username: v.pipe(
        v.string(),
        v.description(
          'The login identifier of the user. The login identifier can be either the email or the username.',
        ),
      ),
      password: v.pipe(v.string(), v.description('The user’s password.')),
      client_id: v.pipe(
        v.string(),
        v.description(
          'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate. This parameter is optional when the Authorization header is provided. This parameter is optional when Basic Authorization is used to authenticate this request.',
        ),
      ),
      client_secret: v.pipe(
        v.string(),
        v.description(
          'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
        ),
      ),
      grant_type: v.pipe(
        v.string(),
        v.description('The grant type to be used. This value must be set to password'),
      ),
      scope: v.pipe(
        v.string(),
        v.description(
          'This parameter is optional and if omitted, the same scope requested during the authorization request will be used. If provided the scopes must match those requested during the initial authorization request.',
        ),
      ),
      user_code: v.pipe(
        v.string(),
        v.description(
          'The end-user verification code. This code is required if using this endpoint to approve the Device Authorization.',
        ),
      ),
    }),
  ),
  response: AccessTokenSchema,
})

export const getOauth2UserinfoHandler = defineHandler({ response: UserinfoResponseSchema })
