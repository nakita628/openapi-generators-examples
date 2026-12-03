import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphAssignmentOrderSchema,
  MicrosoftGraphAuthenticationContextClassReferenceCollectionResponseSchema,
  MicrosoftGraphAuthenticationContextClassReferenceSchema,
  MicrosoftGraphB2xIdentityUserFlowCollectionResponseSchema,
  MicrosoftGraphB2xIdentityUserFlowSchema,
  MicrosoftGraphConditionalAccessPolicyCollectionResponseSchema,
  MicrosoftGraphConditionalAccessPolicySchema,
  MicrosoftGraphConditionalAccessRootSchema,
  MicrosoftGraphConditionalAccessTemplateCollectionResponseSchema,
  MicrosoftGraphConditionalAccessTemplateSchema,
  MicrosoftGraphIdentityApiConnectorCollectionResponseSchema,
  MicrosoftGraphIdentityApiConnectorSchema,
  MicrosoftGraphIdentityContainerSchema,
  MicrosoftGraphIdentityProviderBaseCollectionResponseSchema,
  MicrosoftGraphIdentityProviderBaseSchema,
  MicrosoftGraphIdentityProviderCollectionResponseSchema,
  MicrosoftGraphIdentityProviderSchema,
  MicrosoftGraphIdentityUserFlowAttributeAssignmentCollectionResponseSchema,
  MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema,
  MicrosoftGraphIdentityUserFlowAttributeCollectionResponseSchema,
  MicrosoftGraphIdentityUserFlowAttributeSchema,
  MicrosoftGraphNamedLocationCollectionResponseSchema,
  MicrosoftGraphNamedLocationSchema,
  MicrosoftGraphUserFlowLanguageConfigurationCollectionResponseSchema,
  MicrosoftGraphUserFlowLanguageConfigurationSchema,
  MicrosoftGraphUserFlowLanguagePageCollectionResponseSchema,
  MicrosoftGraphUserFlowLanguagePageSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const identityRouter = t.router({
  getIdentity: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'apiConnectors' | 'b2xUserFlows' | 'identityProviders' | 'userFlowAttributes' | 'conditionalAccess'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'apiConnectors' | 'b2xUserFlows' | 'identityProviders' | 'userFlowAttributes' | 'conditionalAccess'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphIdentityContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentity: t.procedure
    .input(MicrosoftGraphIdentityContainerSchema)
    .output(MicrosoftGraphIdentityContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityApiConnectors: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'authenticationConfiguration' | 'authenticationConfiguration desc' | 'displayName' | 'displayName desc' | 'targetUrl' | 'targetUrl desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'authenticationConfiguration' | 'displayName' | 'targetUrl'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphIdentityApiConnectorCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityApiConnectors: t.procedure
    .input(MicrosoftGraphIdentityApiConnectorSchema)
    .output(MicrosoftGraphIdentityApiConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityApiConnectorsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityApiConnectorsIdentityApiConnectorId: t.procedure
    .input(
      type({
        'identityApiConnector-id': 'string',
        '$select?': type("'id' | 'authenticationConfiguration' | 'displayName' | 'targetUrl'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphIdentityApiConnectorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityApiConnectorsIdentityApiConnectorId: t.procedure
    .input(type({ 'identityApiConnector-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityApiConnectorsIdentityApiConnectorId: t.procedure
    .input(
      type({ 'identityApiConnector-id': 'string', body: MicrosoftGraphIdentityApiConnectorSchema }),
    )
    .output(MicrosoftGraphIdentityApiConnectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityApiConnectorsIdentityApiConnectorIdMicrosoftGraphUploadClientCertificate: t.procedure
    .input(
      type({
        'identityApiConnector-id': 'string',
        'password?': 'string | null',
        'pkcs12Value?': 'string | null',
      }),
    )
    .output(type(MicrosoftGraphIdentityApiConnectorSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlows: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'userFlowType' | 'userFlowType desc' | 'userFlowTypeVersion' | 'userFlowTypeVersion desc' | 'apiConnectorConfiguration' | 'apiConnectorConfiguration desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'userFlowType' | 'userFlowTypeVersion' | 'apiConnectorConfiguration' | 'identityProviders' | 'languages' | 'userAttributeAssignments' | 'userFlowIdentityProviders'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'identityProviders' | 'languages' | 'userAttributeAssignments' | 'userFlowIdentityProviders'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphB2xIdentityUserFlowCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityB2xUserFlows: t.procedure
    .input(MicrosoftGraphB2xIdentityUserFlowSchema)
    .output(MicrosoftGraphB2xIdentityUserFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowId: t.procedure
    .input(
      type({
        'b2xIdentityUserFlow-id': 'string',
        '$select?': type(
          "'id' | 'userFlowType' | 'userFlowTypeVersion' | 'apiConnectorConfiguration' | 'identityProviders' | 'languages' | 'userAttributeAssignments' | 'userFlowIdentityProviders'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'identityProviders' | 'languages' | 'userAttributeAssignments' | 'userFlowIdentityProviders'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphB2xIdentityUserFlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowId: t.procedure
    .input(type({ 'b2xIdentityUserFlow-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowId: t.procedure
    .input(
      type({ 'b2xIdentityUserFlow-id': 'string', body: MicrosoftGraphB2xIdentityUserFlowSchema }),
    )
    .output(MicrosoftGraphB2xIdentityUserFlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProviders: t.procedure
    .input(
      type({
        'b2xIdentityUserFlow-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'clientId' | 'clientId desc' | 'clientSecret' | 'clientSecret desc' | 'name' | 'name desc' | 'type' | 'type desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'clientId' | 'clientSecret' | 'name' | 'type'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphIdentityProviderCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProvidersCount: t.procedure
    .input(type({ 'b2xIdentityUserFlow-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdIdentityProvidersIdentityProviderId: t.procedure
    .input(
      type({
        'b2xIdentityUserFlow-id': 'string',
        'identityProvider-id': 'string',
        '$select?': type("'id' | 'clientId' | 'clientSecret' | 'name' | 'type'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphIdentityProviderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguages: t.procedure
    .input(
      type({
        'b2xIdentityUserFlow-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'isEnabled' | 'isEnabled desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'displayName' | 'isEnabled' | 'defaultPages' | 'overridesPages'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'defaultPages' | 'overridesPages'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUserFlowLanguageConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguages: t.procedure
    .input(
      type({
        'b2xIdentityUserFlow-id': 'string',
        body: MicrosoftGraphUserFlowLanguageConfigurationSchema,
      }),
    )
    .output(MicrosoftGraphUserFlowLanguageConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesCount: t.procedure
    .input(type({ 'b2xIdentityUserFlow-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId: t.procedure
    .input(
      type({
        'b2xIdentityUserFlow-id': 'string',
        'userFlowLanguageConfiguration-id': 'string',
        '$select?': type("'id' | 'displayName' | 'isEnabled' | 'defaultPages' | 'overridesPages'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'defaultPages' | 'overridesPages'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphUserFlowLanguageConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId:
    t.procedure
      .input(
        type({ 'b2xIdentityUserFlow-id': 'string', 'userFlowLanguageConfiguration-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationId:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'userFlowLanguageConfiguration-id': 'string',
          body: MicrosoftGraphUserFlowLanguageConfigurationSchema,
        }),
      )
      .output(MicrosoftGraphUserFlowLanguageConfigurationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPages:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'userFlowLanguageConfiguration-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type("'id' | 'id desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPages:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'userFlowLanguageConfiguration-id': 'string',
          body: MicrosoftGraphUserFlowLanguagePageSchema,
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesCount:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'userFlowLanguageConfiguration-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'userFlowLanguageConfiguration-id': 'string',
          'userFlowLanguagePage-id': 'string',
          '$select?': type("'id'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'userFlowLanguageConfiguration-id': 'string',
          'userFlowLanguagePage-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'userFlowLanguageConfiguration-id': 'string',
          'userFlowLanguagePage-id': 'string',
          body: MicrosoftGraphUserFlowLanguagePageSchema,
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageIdValue:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'userFlowLanguageConfiguration-id': 'string',
          'userFlowLanguagePage-id': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdDefaultPagesUserFlowLanguagePageIdValue:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'userFlowLanguageConfiguration-id': 'string',
          'userFlowLanguagePage-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPages:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'userFlowLanguageConfiguration-id': 'string',
          '$top?': 'number.integer >= 0',
          '$skip?': 'number.integer >= 0',
          '$search?': 'string',
          '$filter?': 'string',
          '$count?': 'boolean',
          '$orderby?': type("'id' | 'id desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$select?': type("'id'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPages:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'userFlowLanguageConfiguration-id': 'string',
          body: MicrosoftGraphUserFlowLanguagePageSchema,
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesCount:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'userFlowLanguageConfiguration-id': 'string',
          '$search?': 'string',
          '$filter?': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'userFlowLanguageConfiguration-id': 'string',
          'userFlowLanguagePage-id': 'string',
          '$select?': type("'id'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'userFlowLanguageConfiguration-id': 'string',
          'userFlowLanguagePage-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageId:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'userFlowLanguageConfiguration-id': 'string',
          'userFlowLanguagePage-id': 'string',
          body: MicrosoftGraphUserFlowLanguagePageSchema,
        }),
      )
      .output(MicrosoftGraphUserFlowLanguagePageSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageIdValue:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'userFlowLanguageConfiguration-id': 'string',
          'userFlowLanguagePage-id': 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putIdentityB2xUserFlowsB2xIdentityUserFlowIdLanguagesUserFlowLanguageConfigurationIdOverridesPagesUserFlowLanguagePageIdValue:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'userFlowLanguageConfiguration-id': 'string',
          'userFlowLanguagePage-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignments: t.procedure
    .input(
      type({
        'b2xIdentityUserFlow-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'isOptional' | 'isOptional desc' | 'requiresVerification' | 'requiresVerification desc' | 'userAttributeValues' | 'userAttributeValues desc' | 'userInputType' | 'userInputType desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'displayName' | 'isOptional' | 'requiresVerification' | 'userAttributeValues' | 'userInputType' | 'userAttribute'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'userAttribute'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphIdentityUserFlowAttributeAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignments: t.procedure
    .input(
      type({
        'b2xIdentityUserFlow-id': 'string',
        body: MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsCount: t.procedure
    .input(type({ 'b2xIdentityUserFlow-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsMicrosoftGraphGetOrder:
    t.procedure
      .input(type({ 'b2xIdentityUserFlow-id': 'string' }))
      .output(type(MicrosoftGraphAssignmentOrderSchema).or(type(type({})).or('null')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsMicrosoftGraphSetOrder:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'newAssignmentOrder?': type(MicrosoftGraphAssignmentOrderSchema).or(
            type(type({})).or('null'),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'identityUserFlowAttributeAssignment-id': 'string',
          '$select?': type(
            "'id' | 'displayName' | 'isOptional' | 'requiresVerification' | 'userAttributeValues' | 'userInputType' | 'userAttribute'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*' | 'userAttribute'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      )
      .output(MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'identityUserFlowAttributeAssignment-id': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentId:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'identityUserFlowAttributeAssignment-id': 'string',
          body: MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema,
        }),
      )
      .output(MicrosoftGraphIdentityUserFlowAttributeAssignmentSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserAttributeAssignmentsIdentityUserFlowAttributeAssignmentIdUserAttribute:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'identityUserFlowAttributeAssignment-id': 'string',
          '$select?': type(
            "'id' | 'dataType' | 'description' | 'displayName' | 'userFlowAttributeType'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphIdentityUserFlowAttributeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProviders: t.procedure
    .input(
      type({
        'b2xIdentityUserFlow-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'displayName' | 'displayName desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'displayName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphIdentityProviderBaseCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersCount: t.procedure
    .input(type({ 'b2xIdentityUserFlow-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersRef: t.procedure
    .input(
      type({
        'b2xIdentityUserFlow-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'displayName' | 'displayName desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersRef: t.procedure
    .input(type({ 'b2xIdentityUserFlow-id': 'string', '@odata.id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityB2xUserFlowsB2xIdentityUserFlowIdUserFlowIdentityProvidersIdentityProviderBaseIdRef:
    t.procedure
      .input(
        type({
          'b2xIdentityUserFlow-id': 'string',
          'identityProviderBase-id': 'string',
          '@id?': 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityConditionalAccess: t.procedure
    .input(
      type({
        '$select?': type(
          "'id' | 'authenticationContextClassReferences' | 'namedLocations' | 'policies' | 'templates'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'authenticationContextClassReferences' | 'namedLocations' | 'policies' | 'templates'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphConditionalAccessRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityConditionalAccess: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIdentityConditionalAccess: t.procedure
    .input(MicrosoftGraphConditionalAccessRootSchema)
    .output(MicrosoftGraphConditionalAccessRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessAuthenticationContextClassReferences: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'isAvailable' | 'isAvailable desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'description' | 'displayName' | 'isAvailable'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphAuthenticationContextClassReferenceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityConditionalAccessAuthenticationContextClassReferences: t.procedure
    .input(MicrosoftGraphAuthenticationContextClassReferenceSchema)
    .output(MicrosoftGraphAuthenticationContextClassReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessAuthenticationContextClassReferencesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId:
    t.procedure
      .input(
        type({
          'authenticationContextClassReference-id': 'string',
          '$select?': type("'id' | 'description' | 'displayName' | 'isAvailable'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphAuthenticationContextClassReferenceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId:
    t.procedure.input(type({ 'authenticationContextClassReference-id': 'string' })).mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityConditionalAccessAuthenticationContextClassReferencesAuthenticationContextClassReferenceId:
    t.procedure
      .input(
        type({
          'authenticationContextClassReference-id': 'string',
          body: MicrosoftGraphAuthenticationContextClassReferenceSchema,
        }),
      )
      .output(MicrosoftGraphAuthenticationContextClassReferenceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getIdentityConditionalAccessNamedLocations: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'createdDateTime' | 'createdDateTime desc' | 'displayName' | 'displayName desc' | 'modifiedDateTime' | 'modifiedDateTime desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'createdDateTime' | 'displayName' | 'modifiedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphNamedLocationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityConditionalAccessNamedLocations: t.procedure
    .input(MicrosoftGraphNamedLocationSchema)
    .output(MicrosoftGraphNamedLocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessNamedLocationsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessNamedLocationsNamedLocationId: t.procedure
    .input(
      type({
        'namedLocation-id': 'string',
        '$select?': type("'id' | 'createdDateTime' | 'displayName' | 'modifiedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphNamedLocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityConditionalAccessNamedLocationsNamedLocationId: t.procedure
    .input(type({ 'namedLocation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityConditionalAccessNamedLocationsNamedLocationId: t.procedure
    .input(type({ 'namedLocation-id': 'string', body: MicrosoftGraphNamedLocationSchema }))
    .output(MicrosoftGraphNamedLocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessPolicies: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'conditions',
            'conditions desc',
            'createdDateTime',
            'createdDateTime desc',
            'description',
            'description desc',
            'displayName',
            'displayName desc',
            'grantControls',
            'grantControls desc',
            'modifiedDateTime',
            'modifiedDateTime desc',
            'sessionControls',
            'sessionControls desc',
            'state',
            'state desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'conditions' | 'createdDateTime' | 'description' | 'displayName' | 'grantControls' | 'modifiedDateTime' | 'sessionControls' | 'state'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphConditionalAccessPolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityConditionalAccessPolicies: t.procedure
    .input(MicrosoftGraphConditionalAccessPolicySchema)
    .output(MicrosoftGraphConditionalAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessPoliciesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      type({
        'conditionalAccessPolicy-id': 'string',
        '$select?': type(
          "'id' | 'conditions' | 'createdDateTime' | 'description' | 'displayName' | 'grantControls' | 'modifiedDateTime' | 'sessionControls' | 'state'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphConditionalAccessPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(type({ 'conditionalAccessPolicy-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityConditionalAccessPoliciesConditionalAccessPolicyId: t.procedure
    .input(
      type({
        'conditionalAccessPolicy-id': 'string',
        body: MicrosoftGraphConditionalAccessPolicySchema,
      }),
    )
    .output(MicrosoftGraphConditionalAccessPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessTemplates: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'description' | 'description desc' | 'details' | 'details desc' | 'name' | 'name desc' | 'scenarios' | 'scenarios desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'description' | 'details' | 'name' | 'scenarios'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphConditionalAccessTemplateCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessTemplatesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityConditionalAccessTemplatesConditionalAccessTemplateId: t.procedure
    .input(
      type({
        'conditionalAccessTemplate-id': 'string',
        '$select?': type("'id' | 'description' | 'details' | 'name' | 'scenarios'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphConditionalAccessTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityIdentityProviders: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'displayName' | 'displayName desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'displayName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphIdentityProviderBaseCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityIdentityProviders: t.procedure
    .input(MicrosoftGraphIdentityProviderBaseSchema)
    .output(MicrosoftGraphIdentityProviderBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityIdentityProvidersCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityIdentityProvidersMicrosoftGraphAvailableProviderTypes: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
      }),
    )
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({ 'value?': type('string | null').array() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityIdentityProvidersIdentityProviderBaseId: t.procedure
    .input(
      type({
        'identityProviderBase-id': 'string',
        '$select?': type("'id' | 'displayName'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphIdentityProviderBaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityIdentityProvidersIdentityProviderBaseId: t.procedure
    .input(type({ 'identityProviderBase-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityIdentityProvidersIdentityProviderBaseId: t.procedure
    .input(
      type({ 'identityProviderBase-id': 'string', body: MicrosoftGraphIdentityProviderBaseSchema }),
    )
    .output(MicrosoftGraphIdentityProviderBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityUserFlowAttributes: t.procedure
    .input(
      type({
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'dataType' | 'dataType desc' | 'description' | 'description desc' | 'displayName' | 'displayName desc' | 'userFlowAttributeType' | 'userFlowAttributeType desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'dataType' | 'description' | 'displayName' | 'userFlowAttributeType'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphIdentityUserFlowAttributeCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityUserFlowAttributes: t.procedure
    .input(MicrosoftGraphIdentityUserFlowAttributeSchema)
    .output(MicrosoftGraphIdentityUserFlowAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityUserFlowAttributesCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdentityUserFlowAttributesIdentityUserFlowAttributeId: t.procedure
    .input(
      type({
        'identityUserFlowAttribute-id': 'string',
        '$select?': type(
          "'id' | 'dataType' | 'description' | 'displayName' | 'userFlowAttributeType'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphIdentityUserFlowAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIdentityUserFlowAttributesIdentityUserFlowAttributeId: t.procedure
    .input(type({ 'identityUserFlowAttribute-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIdentityUserFlowAttributesIdentityUserFlowAttributeId: t.procedure
    .input(
      type({
        'identityUserFlowAttribute-id': 'string',
        body: MicrosoftGraphIdentityUserFlowAttributeSchema,
      }),
    )
    .output(MicrosoftGraphIdentityUserFlowAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
