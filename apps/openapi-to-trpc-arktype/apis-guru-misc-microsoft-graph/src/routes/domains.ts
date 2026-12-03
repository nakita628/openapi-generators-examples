import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphDirectoryObjectCollectionResponseSchema,
  MicrosoftGraphDirectoryObjectSchema,
  MicrosoftGraphDomainCollectionResponseSchema,
  MicrosoftGraphDomainDnsRecordCollectionResponseSchema,
  MicrosoftGraphDomainDnsRecordSchema,
  MicrosoftGraphDomainSchema,
  MicrosoftGraphInternalDomainFederationCollectionResponseSchema,
  MicrosoftGraphInternalDomainFederationSchema,
} from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomains: t.procedure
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
            'authenticationType',
            'authenticationType desc',
            'availabilityStatus',
            'availabilityStatus desc',
            'isAdminManaged',
            'isAdminManaged desc',
            'isDefault',
            'isDefault desc',
            'isInitial',
            'isInitial desc',
            'isRoot',
            'isRoot desc',
            'isVerified',
            'isVerified desc',
            'manufacturer',
            'manufacturer desc',
            'model',
            'model desc',
            'passwordNotificationWindowInDays',
            'passwordNotificationWindowInDays desc',
            'passwordValidityPeriodInDays',
            'passwordValidityPeriodInDays desc',
            'state',
            'state desc',
            'supportedServices',
            'supportedServices desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          type.enumerated(
            'id',
            'authenticationType',
            'availabilityStatus',
            'isAdminManaged',
            'isDefault',
            'isInitial',
            'isRoot',
            'isVerified',
            'manufacturer',
            'model',
            'passwordNotificationWindowInDays',
            'passwordValidityPeriodInDays',
            'state',
            'supportedServices',
            'domainNameReferences',
            'federationConfiguration',
            'serviceConfigurationRecords',
            'verificationDnsRecords',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'domainNameReferences' | 'federationConfiguration' | 'serviceConfigurationRecords' | 'verificationDnsRecords'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDomainCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomains: t.procedure
    .input(MicrosoftGraphDomainSchema)
    .output(MicrosoftGraphDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsCount: t.procedure
    .input(type({ '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainId: t.procedure
    .input(
      type({
        'domain-id': 'string',
        '$select?': type(
          type.enumerated(
            'id',
            'authenticationType',
            'availabilityStatus',
            'isAdminManaged',
            'isDefault',
            'isInitial',
            'isRoot',
            'isVerified',
            'manufacturer',
            'model',
            'passwordNotificationWindowInDays',
            'passwordValidityPeriodInDays',
            'state',
            'supportedServices',
            'domainNameReferences',
            'federationConfiguration',
            'serviceConfigurationRecords',
            'verificationDnsRecords',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type(
          "'*' | 'domainNameReferences' | 'federationConfiguration' | 'serviceConfigurationRecords' | 'verificationDnsRecords'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    )
    .output(MicrosoftGraphDomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainId: t.procedure.input(type({ 'domain-id': 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDomainsDomainId: t.procedure
    .input(type({ 'domain-id': 'string', body: MicrosoftGraphDomainSchema }))
    .output(MicrosoftGraphDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdDomainNameReferences: t.procedure
    .input(
      type({
        'domain-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type("'id' | 'id desc' | 'deletedDateTime' | 'deletedDateTime desc'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdDomainNameReferencesCount: t.procedure
    .input(type({ 'domain-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdDomainNameReferencesDirectoryObjectId: t.procedure
    .input(
      type({
        'domain-id': 'string',
        'directoryObject-id': 'string',
        '$select?': type("'id' | 'deletedDateTime'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDirectoryObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdFederationConfiguration: t.procedure
    .input(
      type({
        'domain-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          type.enumerated(
            'id',
            'id desc',
            'displayName',
            'displayName desc',
            'issuerUri',
            'issuerUri desc',
            'metadataExchangeUri',
            'metadataExchangeUri desc',
            'passiveSignInUri',
            'passiveSignInUri desc',
            'preferredAuthenticationProtocol',
            'preferredAuthenticationProtocol desc',
            'signingCertificate',
            'signingCertificate desc',
            'activeSignInUri',
            'activeSignInUri desc',
            'federatedIdpMfaBehavior',
            'federatedIdpMfaBehavior desc',
            'isSignedAuthenticationRequestRequired',
            'isSignedAuthenticationRequestRequired desc',
            'nextSigningCertificate',
            'nextSigningCertificate desc',
            'promptLoginBehavior',
            'promptLoginBehavior desc',
            'signingCertificateUpdateStatus',
            'signingCertificateUpdateStatus desc',
            'signOutUri',
            'signOutUri desc',
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'displayName' | 'issuerUri' | 'metadataExchangeUri' | 'passiveSignInUri' | 'preferredAuthenticationProtocol' | 'signingCertificate' | 'activeSignInUri' | 'federatedIdpMfaBehavior' | 'isSignedAuthenticationRequestRequired' | 'nextSigningCertificate' | 'promptLoginBehavior' | 'signingCertificateUpdateStatus' | 'signOutUri'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphInternalDomainFederationCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdFederationConfiguration: t.procedure
    .input(type({ 'domain-id': 'string', body: MicrosoftGraphInternalDomainFederationSchema }))
    .output(MicrosoftGraphInternalDomainFederationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdFederationConfigurationCount: t.procedure
    .input(type({ 'domain-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdFederationConfigurationInternalDomainFederationId: t.procedure
    .input(
      type({
        'domain-id': 'string',
        'internalDomainFederation-id': 'string',
        '$select?': type(
          "'id' | 'displayName' | 'issuerUri' | 'metadataExchangeUri' | 'passiveSignInUri' | 'preferredAuthenticationProtocol' | 'signingCertificate' | 'activeSignInUri' | 'federatedIdpMfaBehavior' | 'isSignedAuthenticationRequestRequired' | 'nextSigningCertificate' | 'promptLoginBehavior' | 'signingCertificateUpdateStatus' | 'signOutUri'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphInternalDomainFederationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainIdFederationConfigurationInternalDomainFederationId: t.procedure
    .input(type({ 'domain-id': 'string', 'internalDomainFederation-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainIdFederationConfigurationInternalDomainFederationId: t.procedure
    .input(
      type({
        'domain-id': 'string',
        'internalDomainFederation-id': 'string',
        body: MicrosoftGraphInternalDomainFederationSchema,
      }),
    )
    .output(MicrosoftGraphInternalDomainFederationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdMicrosoftGraphForceDelete: t.procedure
    .input(type({ 'domain-id': 'string', 'disableUserAccounts?': 'boolean | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdMicrosoftGraphPromote: t.procedure
    .input(type({ 'domain-id': 'string' }))
    .output(type({ 'value?': 'boolean | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdMicrosoftGraphVerify: t.procedure
    .input(type({ 'domain-id': 'string' }))
    .output(type(MicrosoftGraphDomainSchema).or(type(type({})).or('null')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdServiceConfigurationRecords: t.procedure
    .input(
      type({
        'domain-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'isOptional' | 'isOptional desc' | 'label' | 'label desc' | 'recordType' | 'recordType desc' | 'supportedService' | 'supportedService desc' | 'ttl' | 'ttl desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'isOptional' | 'label' | 'recordType' | 'supportedService' | 'ttl'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdServiceConfigurationRecords: t.procedure
    .input(type({ 'domain-id': 'string', body: MicrosoftGraphDomainDnsRecordSchema }))
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdServiceConfigurationRecordsCount: t.procedure
    .input(type({ 'domain-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdServiceConfigurationRecordsDomainDnsRecordId: t.procedure
    .input(
      type({
        'domain-id': 'string',
        'domainDnsRecord-id': 'string',
        '$select?': type(
          "'id' | 'isOptional' | 'label' | 'recordType' | 'supportedService' | 'ttl'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainIdServiceConfigurationRecordsDomainDnsRecordId: t.procedure
    .input(type({ 'domain-id': 'string', 'domainDnsRecord-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainIdServiceConfigurationRecordsDomainDnsRecordId: t.procedure
    .input(
      type({
        'domain-id': 'string',
        'domainDnsRecord-id': 'string',
        body: MicrosoftGraphDomainDnsRecordSchema,
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdVerificationDnsRecords: t.procedure
    .input(
      type({
        'domain-id': 'string',
        '$top?': 'number.integer >= 0',
        '$skip?': 'number.integer >= 0',
        '$search?': 'string',
        '$filter?': 'string',
        '$count?': 'boolean',
        '$orderby?': type(
          "'id' | 'id desc' | 'isOptional' | 'isOptional desc' | 'label' | 'label desc' | 'recordType' | 'recordType desc' | 'supportedService' | 'supportedService desc' | 'ttl' | 'ttl desc'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$select?': type(
          "'id' | 'isOptional' | 'label' | 'recordType' | 'supportedService' | 'ttl'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainIdVerificationDnsRecords: t.procedure
    .input(type({ 'domain-id': 'string', body: MicrosoftGraphDomainDnsRecordSchema }))
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdVerificationDnsRecordsCount: t.procedure
    .input(type({ 'domain-id': 'string', '$search?': 'string', '$filter?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainIdVerificationDnsRecordsDomainDnsRecordId: t.procedure
    .input(
      type({
        'domain-id': 'string',
        'domainDnsRecord-id': 'string',
        '$select?': type(
          "'id' | 'isOptional' | 'label' | 'recordType' | 'supportedService' | 'ttl'",
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        '$expand?': type("'*'[]").narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainIdVerificationDnsRecordsDomainDnsRecordId: t.procedure
    .input(type({ 'domain-id': 'string', 'domainDnsRecord-id': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomainsDomainIdVerificationDnsRecordsDomainDnsRecordId: t.procedure
    .input(
      type({
        'domain-id': 'string',
        'domainDnsRecord-id': 'string',
        body: MicrosoftGraphDomainDnsRecordSchema,
      }),
    )
    .output(MicrosoftGraphDomainDnsRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
