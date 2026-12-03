import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseCollectionPaginationCountResponseSchema,
  MicrosoftGraphCertificateBasedAuthConfigurationCollectionResponseSchema,
  MicrosoftGraphCertificateBasedAuthConfigurationSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphExtensionCollectionResponseSchema,
  MicrosoftGraphExtensionPropertySchema,
  MicrosoftGraphExtensionSchema,
  MicrosoftGraphOrganizationCollectionResponseSchema,
  MicrosoftGraphOrganizationSchema,
  MicrosoftGraphOrganizationalBrandingLocalizationCollectionResponseSchema,
  MicrosoftGraphOrganizationalBrandingLocalizationSchema,
  MicrosoftGraphOrganizationalBrandingSchema,
} from '../components'

const t = initTRPC.create()

export const organizationRouter = t.router({
  getOrganization: t.procedure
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
            'deletedDateTime',
            'deletedDateTime desc',
            'assignedPlans',
            'assignedPlans desc',
            'businessPhones',
            'businessPhones desc',
            'city',
            'city desc',
            'country',
            'country desc',
            'countryLetterCode',
            'countryLetterCode desc',
            'createdDateTime',
            'createdDateTime desc',
            'defaultUsageLocation',
            'defaultUsageLocation desc',
            'displayName',
            'displayName desc',
            'marketingNotificationEmails',
            'marketingNotificationEmails desc',
            'onPremisesLastSyncDateTime',
            'onPremisesLastSyncDateTime desc',
            'onPremisesSyncEnabled',
            'onPremisesSyncEnabled desc',
            'partnerTenantType',
            'partnerTenantType desc',
            'postalCode',
            'postalCode desc',
            'preferredLanguage',
            'preferredLanguage desc',
            'privacyProfile',
            'privacyProfile desc',
            'provisionedPlans',
            'provisionedPlans desc',
            'securityComplianceNotificationMails',
            'securityComplianceNotificationMails desc',
            'securityComplianceNotificationPhones',
            'securityComplianceNotificationPhones desc',
            'state',
            'state desc',
            'street',
            'street desc',
            'technicalNotificationMails',
            'technicalNotificationMails desc',
            'tenantType',
            'tenantType desc',
            'verifiedDomains',
            'verifiedDomains desc',
            'mobileDeviceManagementAuthority',
            'mobileDeviceManagementAuthority desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'assignedPlans',
            'businessPhones',
            'city',
            'country',
            'countryLetterCode',
            'createdDateTime',
            'defaultUsageLocation',
            'displayName',
            'marketingNotificationEmails',
            'onPremisesLastSyncDateTime',
            'onPremisesSyncEnabled',
            'partnerTenantType',
            'postalCode',
            'preferredLanguage',
            'privacyProfile',
            'provisionedPlans',
            'securityComplianceNotificationMails',
            'securityComplianceNotificationPhones',
            'state',
            'street',
            'technicalNotificationMails',
            'tenantType',
            'verifiedDomains',
            'mobileDeviceManagementAuthority',
            'branding',
            'certificateBasedAuthConfiguration',
            'extensions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'branding' | 'certificateBasedAuthConfiguration' | 'extensions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphOrganizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganization: t.procedure
    .input(MicrosoftGraphOrganizationSchema)
    .output(MicrosoftGraphOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationMicrosoftGraphGetAvailableExtensionProperties: t.procedure
    .input(type({ 'isSyncedFromOnPremises?': 'boolean | null' }))
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({ 'value?': type(MicrosoftGraphExtensionPropertySchema).array() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationMicrosoftGraphGetByIds: t.procedure
    .input(type({ 'ids?': 'string[]', 'types?': type('string | null').array() }))
    .output(
      type(BaseCollectionPaginationCountResponseSchema).and(
        type({ 'value?': type(MicrosoftGraphDirectoryObjectSchema).array() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationMicrosoftGraphValidateProperties: t.procedure
    .input(
      type({
        'displayName?': 'string | null',
        'entityType?': 'string | null',
        'mailNickname?': 'string | null',
        'onBehalfOfUserId?': type(
          type('string.uuid').and(
            /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
          ),
        ).or('null'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationId: t.procedure
    .input(
      type({
        'organization-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'deletedDateTime',
            'assignedPlans',
            'businessPhones',
            'city',
            'country',
            'countryLetterCode',
            'createdDateTime',
            'defaultUsageLocation',
            'displayName',
            'marketingNotificationEmails',
            'onPremisesLastSyncDateTime',
            'onPremisesSyncEnabled',
            'partnerTenantType',
            'postalCode',
            'preferredLanguage',
            'privacyProfile',
            'provisionedPlans',
            'securityComplianceNotificationMails',
            'securityComplianceNotificationPhones',
            'state',
            'street',
            'technicalNotificationMails',
            'tenantType',
            'verifiedDomains',
            'mobileDeviceManagementAuthority',
            'branding',
            'certificateBasedAuthConfiguration',
            'extensions',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'branding' | 'certificateBasedAuthConfiguration' | 'extensions'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationId: t.procedure
    .input(type({ 'organization-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationId: t.procedure
    .input(type({ 'organization-id': 'string', body: MicrosoftGraphOrganizationSchema }))
    .output(MicrosoftGraphOrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBranding: t.procedure
    .input(
      type({
        'organization-id': 'string',
        '$select?': type(
          "'id' | 'backgroundColor' | 'backgroundImage' | 'backgroundImageRelativeUrl' | 'bannerLogo' | 'bannerLogoRelativeUrl' | 'cdnList' | 'signInPageText' | 'squareLogo' | 'squareLogoRelativeUrl' | 'usernameHintText' | 'localizations'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*' | 'localizations'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphOrganizationalBrandingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdBranding: t.procedure
    .input(type({ 'organization-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdBranding: t.procedure
    .input(type({ 'organization-id': 'string', body: MicrosoftGraphOrganizationalBrandingSchema }))
    .output(MicrosoftGraphOrganizationalBrandingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingBackgroundImage: t.procedure
    .input(type({ 'organization-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdBrandingBackgroundImage: t.procedure
    .input(type({ 'organization-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingBannerLogo: t.procedure
    .input(type({ 'organization-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdBrandingBannerLogo: t.procedure
    .input(type({ 'organization-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingLocalizations: t.procedure
    .input(
      type({
        'organization-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'backgroundColor',
            'backgroundColor desc',
            'backgroundImage',
            'backgroundImage desc',
            'backgroundImageRelativeUrl',
            'backgroundImageRelativeUrl desc',
            'bannerLogo',
            'bannerLogo desc',
            'bannerLogoRelativeUrl',
            'bannerLogoRelativeUrl desc',
            'cdnList',
            'cdnList desc',
            'signInPageText',
            'signInPageText desc',
            'squareLogo',
            'squareLogo desc',
            'squareLogoRelativeUrl',
            'squareLogoRelativeUrl desc',
            'usernameHintText',
            'usernameHintText desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'backgroundColor' | 'backgroundImage' | 'backgroundImageRelativeUrl' | 'bannerLogo' | 'bannerLogoRelativeUrl' | 'cdnList' | 'signInPageText' | 'squareLogo' | 'squareLogoRelativeUrl' | 'usernameHintText'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphOrganizationalBrandingLocalizationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdBrandingLocalizations: t.procedure
    .input(
      type({
        'organization-id': 'string',
        body: MicrosoftGraphOrganizationalBrandingLocalizationSchema,
      }),
    )
    .output(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingLocalizationsCount: t.procedure
    .input(type({ 'organization-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationId:
    t.procedure
      .input(
        type({
          'organization-id': 'string',
          'organizationalBrandingLocalization-id': 'string',
          '$select?': type(
            "'id' | 'backgroundColor' | 'backgroundImage' | 'backgroundImageRelativeUrl' | 'bannerLogo' | 'bannerLogoRelativeUrl' | 'cdnList' | 'signInPageText' | 'squareLogo' | 'squareLogoRelativeUrl' | 'usernameHintText'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationId:
    t.procedure
      .input(
        type({ 'organization-id': 'string', 'organizationalBrandingLocalization-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationId:
    t.procedure
      .input(
        type({
          'organization-id': 'string',
          'organizationalBrandingLocalization-id': 'string',
          body: MicrosoftGraphOrganizationalBrandingLocalizationSchema,
        }),
      )
      .output(MicrosoftGraphOrganizationalBrandingLocalizationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage:
    t.procedure
      .input(
        type({ 'organization-id': 'string', 'organizationalBrandingLocalization-id': 'string' }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBackgroundImage:
    t.procedure
      .input(
        type({ 'organization-id': 'string', 'organizationalBrandingLocalization-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo:
    t.procedure
      .input(
        type({ 'organization-id': 'string', 'organizationalBrandingLocalization-id': 'string' }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdBannerLogo:
    t.procedure
      .input(
        type({ 'organization-id': 'string', 'organizationalBrandingLocalization-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo:
    t.procedure
      .input(
        type({ 'organization-id': 'string', 'organizationalBrandingLocalization-id': 'string' }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdBrandingLocalizationsOrganizationalBrandingLocalizationIdSquareLogo:
    t.procedure
      .input(
        type({ 'organization-id': 'string', 'organizationalBrandingLocalization-id': 'string' }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBrandingSquareLogo: t.procedure
    .input(type({ 'organization-id': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdBrandingSquareLogo: t.procedure
    .input(type({ 'organization-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCertificateBasedAuthConfiguration: t.procedure
    .input(
      type({
        'organization-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'certificateAuthorities' | 'certificateAuthorities desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'certificateAuthorities'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphCertificateBasedAuthConfigurationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCertificateBasedAuthConfigurationCount: t.procedure
    .input(type({ 'organization-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId:
    t.procedure
      .input(
        type({
          'organization-id': 'string',
          'certificateBasedAuthConfiguration-id': 'string',
          '$select?': type("'id' | 'certificateAuthorities'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
          '$expand?': type("'*'[]").narrow(
            (data: unknown[], ctx) => new Set(data).size === data.length,
          ),
        }),
      )
      .output(MicrosoftGraphCertificateBasedAuthConfigurationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdExtensions: t.procedure
    .input(
      type({
        'organization-id': 'string',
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
    .output(MicrosoftGraphExtensionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdExtensions: t.procedure
    .input(type({ 'organization-id': 'string', body: MicrosoftGraphExtensionSchema }))
    .output(MicrosoftGraphExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdExtensionsCount: t.procedure
    .input(type({ 'organization-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdExtensionsExtensionId: t.procedure
    .input(
      type({
        'organization-id': 'string',
        'extension-id': 'string',
        '$select?': type("'id'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphExtensionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdExtensionsExtensionId: t.procedure
    .input(type({ 'organization-id': 'string', 'extension-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdExtensionsExtensionId: t.procedure
    .input(
      type({
        'organization-id': 'string',
        'extension-id': 'string',
        body: MicrosoftGraphExtensionSchema,
      }),
    )
    .output(MicrosoftGraphExtensionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphCheckMemberGroups: t.procedure
    .input(type({ 'organization-id': 'string', 'groupIds?': 'string[]' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphCheckMemberObjects: t.procedure
    .input(type({ 'organization-id': 'string', 'ids?': 'string[]' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphGetMemberGroups: t.procedure
    .input(type({ 'organization-id': 'string', 'securityEnabledOnly?': 'boolean | null' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphGetMemberObjects: t.procedure
    .input(type({ 'organization-id': 'string', 'securityEnabledOnly?': 'boolean | null' }))
    .output(type(BaseCollectionPaginationCountResponseSchema).and(type({ 'value?': 'string[]' })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphRestore: t.procedure
    .input(type({ 'organization-id': 'string' }))
    .output(type(MicrosoftGraphDirectoryObjectSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdMicrosoftGraphSetMobileDeviceManagementAuthority: t.procedure
    .input(type({ 'organization-id': 'string' }))
    .output(
      type({
        'value?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
