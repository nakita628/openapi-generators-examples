import { initTRPC } from '@trpc/server'
import { associateDomainRouter } from './associate-domain'
import { associateWebsiteAuthorizationProviderRouter } from './associate-website-authorization-provider'
import { associateWebsiteCertificateAuthorityRouter } from './associate-website-certificate-authority'
import { createFleetRouter } from './create-fleet'
import { deleteFleetRouter } from './delete-fleet'
import { describeAuditStreamConfigurationRouter } from './describe-audit-stream-configuration'
import { describeCompanyNetworkConfigurationRouter } from './describe-company-network-configuration'
import { describeDeviceRouter } from './describe-device'
import { describeDevicePolicyConfigurationRouter } from './describe-device-policy-configuration'
import { describeDomainRouter } from './describe-domain'
import { describeFleetMetadataRouter } from './describe-fleet-metadata'
import { describeIdentityProviderConfigurationRouter } from './describe-identity-provider-configuration'
import { describeWebsiteCertificateAuthorityRouter } from './describe-website-certificate-authority'
import { disassociateDomainRouter } from './disassociate-domain'
import { disassociateWebsiteAuthorizationProviderRouter } from './disassociate-website-authorization-provider'
import { disassociateWebsiteCertificateAuthorityRouter } from './disassociate-website-certificate-authority'
import { listDevicesRouter } from './list-devices'
import { listDomainsRouter } from './list-domains'
import { listFleetsRouter } from './list-fleets'
import { tagsRouter } from './tags'
import { listWebsiteAuthorizationProvidersRouter } from './list-website-authorization-providers'
import { listWebsiteCertificateAuthoritiesRouter } from './list-website-certificate-authorities'
import { restoreDomainAccessRouter } from './restore-domain-access'
import { revokeDomainAccessRouter } from './revoke-domain-access'
import { signOutUserRouter } from './sign-out-user'
import { updateAuditStreamConfigurationRouter } from './update-audit-stream-configuration'
import { updateCompanyNetworkConfigurationRouter } from './update-company-network-configuration'
import { updateDevicePolicyConfigurationRouter } from './update-device-policy-configuration'
import { updateDomainMetadataRouter } from './update-domain-metadata'
import { UpdateFleetMetadataRouter } from './update-fleet-metadata'
import { updateIdentityProviderConfigurationRouter } from './update-identity-provider-configuration'

const t = initTRPC.create()

export const appRouter = t.router({
  associateDomain: associateDomainRouter,
  associateWebsiteAuthorizationProvider: associateWebsiteAuthorizationProviderRouter,
  associateWebsiteCertificateAuthority: associateWebsiteCertificateAuthorityRouter,
  createFleet: createFleetRouter,
  deleteFleet: deleteFleetRouter,
  describeAuditStreamConfiguration: describeAuditStreamConfigurationRouter,
  describeCompanyNetworkConfiguration: describeCompanyNetworkConfigurationRouter,
  describeDevice: describeDeviceRouter,
  describeDevicePolicyConfiguration: describeDevicePolicyConfigurationRouter,
  describeDomain: describeDomainRouter,
  describeFleetMetadata: describeFleetMetadataRouter,
  describeIdentityProviderConfiguration: describeIdentityProviderConfigurationRouter,
  describeWebsiteCertificateAuthority: describeWebsiteCertificateAuthorityRouter,
  disassociateDomain: disassociateDomainRouter,
  disassociateWebsiteAuthorizationProvider: disassociateWebsiteAuthorizationProviderRouter,
  disassociateWebsiteCertificateAuthority: disassociateWebsiteCertificateAuthorityRouter,
  listDevices: listDevicesRouter,
  listDomains: listDomainsRouter,
  listFleets: listFleetsRouter,
  tags: tagsRouter,
  listWebsiteAuthorizationProviders: listWebsiteAuthorizationProvidersRouter,
  listWebsiteCertificateAuthorities: listWebsiteCertificateAuthoritiesRouter,
  restoreDomainAccess: restoreDomainAccessRouter,
  revokeDomainAccess: revokeDomainAccessRouter,
  signOutUser: signOutUserRouter,
  updateAuditStreamConfiguration: updateAuditStreamConfigurationRouter,
  updateCompanyNetworkConfiguration: updateCompanyNetworkConfigurationRouter,
  updateDevicePolicyConfiguration: updateDevicePolicyConfigurationRouter,
  updateDomainMetadata: updateDomainMetadataRouter,
  UpdateFleetMetadata: UpdateFleetMetadataRouter,
  updateIdentityProviderConfiguration: updateIdentityProviderConfigurationRouter,
})
