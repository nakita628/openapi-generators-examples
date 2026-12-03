import { initTRPC } from '@trpc/server'
import { adminRouter } from './admin'
import { agreementAcceptancesRouter } from './agreement-acceptances'
import { agreementsRouter } from './agreements'
import { appCatalogsRouter } from './app-catalogs'
import { applicationTemplatesRouter } from './application-templates'
import { applicationsRouter } from './applications'
import { auditLogsRouter } from './audit-logs'
import { authenticationMethodConfigurationsRouter } from './authentication-method-configurations'
import { authenticationMethodsPolicyRouter } from './authentication-methods-policy'
import { brandingRouter } from './branding'
import { certificateBasedAuthConfigurationRouter } from './certificate-based-auth-configuration'
import { chatsRouter } from './chats'
import { communicationsRouter } from './communications'
import { complianceRouter } from './compliance'
import { connectionsRouter } from './connections'
import { contactsRouter } from './contacts'
import { contractsRouter } from './contracts'
import { dataPolicyOperationsRouter } from './data-policy-operations'
import { deviceAppManagementRouter } from './device-app-management'
import { deviceManagementRouter } from './device-management'
import { devicesRouter } from './devices'
import { directoryRouter } from './directory'
import { directoryObjectsRouter } from './directory-objects'
import { directoryRoleTemplatesRouter } from './directory-role-templates'
import { directoryRolesRouter } from './directory-roles'
import { domainDnsRecordsRouter } from './domain-dns-records'
import { domainsRouter } from './domains'
import { drivesRouter } from './drives'
import { educationRouter } from './education'
import { externalRouter } from './external'
import { groupLifecyclePoliciesRouter } from './group-lifecycle-policies'
import { groupSettingTemplatesRouter } from './group-setting-templates'
import { groupSettingsRouter } from './group-settings'
import { groupsRouter } from './groups'
import { identityRouter } from './identity'
import { identityGovernanceRouter } from './identity-governance'
import { identityProtectionRouter } from './identity-protection'
import { identityProvidersRouter } from './identity-providers'
import { informationProtectionRouter } from './information-protection'
import { invitationsRouter } from './invitations'
import { localizationsRouter } from './localizations'
import { meRouter } from './me'
import { oauth2PermissionGrantsRouter } from './oauth2-permission-grants'
import { organizationRouter } from './organization'
import { permissionGrantsRouter } from './permission-grants'
import { placesRouter } from './places'
import { plannerRouter } from './planner'
import { policiesRouter } from './policies'
import { printRouter } from './print'
import { privacyRouter } from './privacy'
import { reportsRouter } from './reports'
import { roleManagementRouter } from './role-management'
import { schemaExtensionsRouter } from './schema-extensions'
import { scopedRoleMembershipsRouter } from './scoped-role-memberships'
import { searchRouter } from './search'
import { securityRouter } from './security'
import { servicePrincipalsRouter } from './service-principals'
import { sharesRouter } from './shares'
import { sitesRouter } from './sites'
import { solutionsRouter } from './solutions'
import { subscribedSkusRouter } from './subscribed-skus'
import { subscriptionsRouter } from './subscriptions'
import { teamsRouter } from './teams'
import { teamsTemplatesRouter } from './teams-templates'
import { teamworkRouter } from './teamwork'
import { tenantRelationshipsRouter } from './tenant-relationships'
import { usersRouter } from './users'

const t = initTRPC.create()

export const appRouter = t.router({
  admin: adminRouter,
  agreementAcceptances: agreementAcceptancesRouter,
  agreements: agreementsRouter,
  appCatalogs: appCatalogsRouter,
  applicationTemplates: applicationTemplatesRouter,
  applications: applicationsRouter,
  auditLogs: auditLogsRouter,
  authenticationMethodConfigurations: authenticationMethodConfigurationsRouter,
  authenticationMethodsPolicy: authenticationMethodsPolicyRouter,
  branding: brandingRouter,
  certificateBasedAuthConfiguration: certificateBasedAuthConfigurationRouter,
  chats: chatsRouter,
  communications: communicationsRouter,
  compliance: complianceRouter,
  connections: connectionsRouter,
  contacts: contactsRouter,
  contracts: contractsRouter,
  dataPolicyOperations: dataPolicyOperationsRouter,
  deviceAppManagement: deviceAppManagementRouter,
  deviceManagement: deviceManagementRouter,
  devices: devicesRouter,
  directory: directoryRouter,
  directoryObjects: directoryObjectsRouter,
  directoryRoleTemplates: directoryRoleTemplatesRouter,
  directoryRoles: directoryRolesRouter,
  domainDnsRecords: domainDnsRecordsRouter,
  domains: domainsRouter,
  drives: drivesRouter,
  education: educationRouter,
  external: externalRouter,
  groupLifecyclePolicies: groupLifecyclePoliciesRouter,
  groupSettingTemplates: groupSettingTemplatesRouter,
  groupSettings: groupSettingsRouter,
  groups: groupsRouter,
  identity: identityRouter,
  identityGovernance: identityGovernanceRouter,
  identityProtection: identityProtectionRouter,
  identityProviders: identityProvidersRouter,
  informationProtection: informationProtectionRouter,
  invitations: invitationsRouter,
  localizations: localizationsRouter,
  me: meRouter,
  oauth2PermissionGrants: oauth2PermissionGrantsRouter,
  organization: organizationRouter,
  permissionGrants: permissionGrantsRouter,
  places: placesRouter,
  planner: plannerRouter,
  policies: policiesRouter,
  print: printRouter,
  privacy: privacyRouter,
  reports: reportsRouter,
  roleManagement: roleManagementRouter,
  schemaExtensions: schemaExtensionsRouter,
  scopedRoleMemberships: scopedRoleMembershipsRouter,
  search: searchRouter,
  security: securityRouter,
  servicePrincipals: servicePrincipalsRouter,
  shares: sharesRouter,
  sites: sitesRouter,
  solutions: solutionsRouter,
  subscribedSkus: subscribedSkusRouter,
  subscriptions: subscriptionsRouter,
  teams: teamsRouter,
  teamsTemplates: teamsTemplatesRouter,
  teamwork: teamworkRouter,
  tenantRelationships: tenantRelationshipsRouter,
  users: usersRouter,
})
