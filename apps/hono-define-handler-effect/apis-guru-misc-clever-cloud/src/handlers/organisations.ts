import { Hono } from 'hono'
import {
  getOrganisationsHandler,
  postOrganisationsHandler,
  getOrganisationsIdHandler,
  putOrganisationsIdHandler,
  deleteOrganisationsIdHandler,
  getOrganisationsIdAddonprovidersHandler,
  postOrganisationsIdAddonprovidersHandler,
  getOrganisationsIdAddonprovidersProviderIdHandler,
  putOrganisationsIdAddonprovidersProviderIdHandler,
  deleteOrganisationsIdAddonprovidersProviderIdHandler,
  getOrganisationsIdAddonprovidersProviderIdFeaturesHandler,
  postOrganisationsIdAddonprovidersProviderIdFeaturesHandler,
  deleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureIdHandler,
  getOrganisationsIdAddonprovidersProviderIdPlansHandler,
  postOrganisationsIdAddonprovidersProviderIdPlansHandler,
  getOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler,
  putOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler,
  deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler,
  putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameHandler,
  deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameHandler,
  getOrganisationsIdAddonprovidersProviderIdSsoHandler,
  getOrganisationsIdAddonprovidersProviderIdTagsHandler,
  postOrganisationsIdAddonprovidersProviderIdTestersHandler,
  getOrganisationsIdAddonsHandler,
  postOrganisationsIdAddonsHandler,
  postOrganisationsIdAddonsPreordersHandler,
  getOrganisationsIdAddonsAddonIdHandler,
  putOrganisationsIdAddonsAddonIdHandler,
  deleteOrganisationsIdAddonsAddonIdHandler,
  getOrganisationsIdAddonsAddonIdApplicationsHandler,
  getOrganisationsIdAddonsAddonIdEnvHandler,
  getOrganisationsIdAddonsAddonIdInstancesHandler,
  getOrganisationsIdAddonsAddonIdInstancesInstanceIdHandler,
  getOrganisationsIdAddonsAddonIdMigrationsHandler,
  postOrganisationsIdAddonsAddonIdMigrationsHandler,
  getOrganisationsIdAddonsAddonIdMigrationsMigrationIdHandler,
  getOrganisationsIdAddonsAddonIdSsoHandler,
  getOrganisationsIdAddonsAddonIdTagsHandler,
  putOrganisationsIdAddonsAddonIdTagsTagHandler,
  deleteOrganisationsIdAddonsAddonIdTagsTagHandler,
  getOrganisationsIdApplicationsHandler,
  postOrganisationsIdApplicationsHandler,
  getOrganisationsIdApplicationsAppIdHandler,
  putOrganisationsIdApplicationsAppIdHandler,
  deleteOrganisationsIdApplicationsAppIdHandler,
  getOrganisationsIdApplicationsAppIdAddonsHandler,
  postOrganisationsIdApplicationsAppIdAddonsHandler,
  getOrganisationsIdApplicationsAppIdAddonsEnvHandler,
  deleteOrganisationsIdApplicationsAppIdAddonsAddonIdHandler,
  putOrganisationsIdApplicationsAppIdBranchHandler,
  getOrganisationsIdApplicationsAppIdBranchesHandler,
  putOrganisationsIdApplicationsAppIdBuildflavorHandler,
  getOrganisationsIdApplicationsAppIdDependenciesHandler,
  getOrganisationsIdApplicationsAppIdDependenciesEnvHandler,
  putOrganisationsIdApplicationsAppIdDependenciesDependencyIdHandler,
  deleteOrganisationsIdApplicationsAppIdDependenciesDependencyIdHandler,
  getOrganisationsIdApplicationsAppIdDependentsHandler,
  getOrganisationsIdApplicationsAppIdDeploymentsHandler,
  getOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdHandler,
  deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstancesHandler,
  getOrganisationsIdApplicationsAppIdEnvHandler,
  putOrganisationsIdApplicationsAppIdEnvHandler,
  putOrganisationsIdApplicationsAppIdEnvEnvNameHandler,
  deleteOrganisationsIdApplicationsAppIdEnvEnvNameHandler,
  getOrganisationsIdApplicationsAppIdExposedEnvHandler,
  putOrganisationsIdApplicationsAppIdExposedEnvHandler,
  getOrganisationsIdApplicationsAppIdInstancesHandler,
  postOrganisationsIdApplicationsAppIdInstancesHandler,
  deleteOrganisationsIdApplicationsAppIdInstancesHandler,
  getOrganisationsIdApplicationsAppIdInstancesInstanceIdHandler,
  getOrganisationsIdApplicationsAppIdTagsHandler,
  putOrganisationsIdApplicationsAppIdTagsTagHandler,
  deleteOrganisationsIdApplicationsAppIdTagsTagHandler,
  getOrganisationsIdApplicationsAppIdVhostsHandler,
  getOrganisationsIdApplicationsAppIdVhostsFavouriteHandler,
  putOrganisationsIdApplicationsAppIdVhostsFavouriteHandler,
  deleteOrganisationsIdApplicationsAppIdVhostsFavouriteHandler,
  putOrganisationsIdApplicationsAppIdVhostsDomainHandler,
  deleteOrganisationsIdApplicationsAppIdVhostsDomainHandler,
  putOrganisationsIdAvatarHandler,
  getOrganisationsIdConsumersHandler,
  postOrganisationsIdConsumersHandler,
  getOrganisationsIdConsumersKeyHandler,
  putOrganisationsIdConsumersKeyHandler,
  deleteOrganisationsIdConsumersKeyHandler,
  getOrganisationsIdConsumersKeySecretHandler,
  getOrganisationsIdConsumptionsHandler,
  getOrganisationsIdCreditsHandler,
  getOrganisationsIdDeploymentsHandler,
  getOrganisationsIdInstancesHandler,
  getOrganisationsIdMembersHandler,
  postOrganisationsIdMembersHandler,
  putOrganisationsIdMembersUserIdHandler,
  deleteOrganisationsIdMembersUserIdHandler,
  getOrganisationsIdPaymentInfoHandler,
  getOrganisationsIdPaymentsBillingsHandler,
  postOrganisationsIdPaymentsBillingsHandler,
  getOrganisationsIdPaymentsBillingsUnpaidHandler,
  getOrganisationsIdPaymentsBillingsBidHandler,
  putOrganisationsIdPaymentsBillingsBidHandler,
  deleteOrganisationsIdPaymentsBillingsBidHandler,
  getOrganisationsIdPaymentsBillingsBidPdfHandler,
  getOrganisationsIdPaymentsFullpricePriceHandler,
  getOrganisationsIdPaymentsMethodsHandler,
  postOrganisationsIdPaymentsMethodsHandler,
  getOrganisationsIdPaymentsMethodsDefaultHandler,
  putOrganisationsIdPaymentsMethodsDefaultHandler,
  deleteOrganisationsIdPaymentsMethodsMIdHandler,
  getOrganisationsIdPaymentsMonthlyinvoiceHandler,
  putOrganisationsIdPaymentsMonthlyinvoiceMaxcreditHandler,
  getOrganisationsIdPaymentsRecurringHandler,
  deleteOrganisationsIdPaymentsRecurringHandler,
} from '../routes'

export const organisationsHandler = new Hono()
  .get(
    '/organisations',
    getOrganisationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations',
    postOrganisationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id',
    getOrganisationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id',
    putOrganisationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id',
    deleteOrganisationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/addonproviders',
    getOrganisationsIdAddonprovidersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:id/addonproviders',
    postOrganisationsIdAddonprovidersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/addonproviders/:providerId',
    getOrganisationsIdAddonprovidersProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/addonproviders/:providerId',
    putOrganisationsIdAddonprovidersProviderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId',
    deleteOrganisationsIdAddonprovidersProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/features',
    getOrganisationsIdAddonprovidersProviderIdFeaturesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/features',
    postOrganisationsIdAddonprovidersProviderIdFeaturesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/features/:featureId',
    deleteOrganisationsIdAddonprovidersProviderIdFeaturesFeatureIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/plans',
    getOrganisationsIdAddonprovidersProviderIdPlansHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/plans',
    postOrganisationsIdAddonprovidersProviderIdPlansHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    getOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    putOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/plans/:planId',
    deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/addonproviders/:providerId/plans/:planId/features/:featureName',
    putOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organisations/:id/addonproviders/:providerId/plans/:planId/features/:featureName',
    deleteOrganisationsIdAddonprovidersProviderIdPlansPlanIdFeaturesFeatureNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/sso',
    getOrganisationsIdAddonprovidersProviderIdSsoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/addonproviders/:providerId/tags',
    getOrganisationsIdAddonprovidersProviderIdTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:id/addonproviders/:providerId/testers',
    postOrganisationsIdAddonprovidersProviderIdTestersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/addons',
    getOrganisationsIdAddonsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:id/addons',
    postOrganisationsIdAddonsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:id/addons/preorders',
    postOrganisationsIdAddonsPreordersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/addons/:addonId',
    getOrganisationsIdAddonsAddonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/addons/:addonId',
    putOrganisationsIdAddonsAddonIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/addons/:addonId',
    deleteOrganisationsIdAddonsAddonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/addons/:addonId/applications',
    getOrganisationsIdAddonsAddonIdApplicationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/addons/:addonId/env',
    getOrganisationsIdAddonsAddonIdEnvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/addons/:addonId/instances',
    getOrganisationsIdAddonsAddonIdInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/addons/:addonId/instances/:instanceId',
    getOrganisationsIdAddonsAddonIdInstancesInstanceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/addons/:addonId/migrations',
    getOrganisationsIdAddonsAddonIdMigrationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:id/addons/:addonId/migrations',
    postOrganisationsIdAddonsAddonIdMigrationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/addons/:addonId/migrations/:migrationId',
    getOrganisationsIdAddonsAddonIdMigrationsMigrationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/addons/:addonId/sso',
    getOrganisationsIdAddonsAddonIdSsoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/addons/:addonId/tags',
    getOrganisationsIdAddonsAddonIdTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/addons/:addonId/tags/:tag',
    putOrganisationsIdAddonsAddonIdTagsTagHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/addons/:addonId/tags/:tag',
    deleteOrganisationsIdAddonsAddonIdTagsTagHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/applications',
    getOrganisationsIdApplicationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:id/applications',
    postOrganisationsIdApplicationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/applications/:appId',
    getOrganisationsIdApplicationsAppIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/applications/:appId',
    putOrganisationsIdApplicationsAppIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/applications/:appId',
    deleteOrganisationsIdApplicationsAppIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/applications/:appId/addons',
    getOrganisationsIdApplicationsAppIdAddonsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:id/applications/:appId/addons',
    postOrganisationsIdApplicationsAppIdAddonsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/applications/:appId/addons/env',
    getOrganisationsIdApplicationsAppIdAddonsEnvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/applications/:appId/addons/:addonId',
    deleteOrganisationsIdApplicationsAppIdAddonsAddonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/applications/:appId/branch',
    putOrganisationsIdApplicationsAppIdBranchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/applications/:appId/branches',
    getOrganisationsIdApplicationsAppIdBranchesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/applications/:appId/buildflavor',
    putOrganisationsIdApplicationsAppIdBuildflavorHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/applications/:appId/dependencies',
    getOrganisationsIdApplicationsAppIdDependenciesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/applications/:appId/dependencies/env',
    getOrganisationsIdApplicationsAppIdDependenciesEnvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/applications/:appId/dependencies/:dependencyId',
    putOrganisationsIdApplicationsAppIdDependenciesDependencyIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/organisations/:id/applications/:appId/dependencies/:dependencyId',
    deleteOrganisationsIdApplicationsAppIdDependenciesDependencyIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organisations/:id/applications/:appId/dependents',
    getOrganisationsIdApplicationsAppIdDependentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/applications/:appId/deployments',
    getOrganisationsIdApplicationsAppIdDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/applications/:appId/deployments/:deploymentId',
    getOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/applications/:appId/deployments/:deploymentId/instances',
    deleteOrganisationsIdApplicationsAppIdDeploymentsDeploymentIdInstancesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/organisations/:id/applications/:appId/env',
    getOrganisationsIdApplicationsAppIdEnvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/applications/:appId/env',
    putOrganisationsIdApplicationsAppIdEnvHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/applications/:appId/env/:envName',
    putOrganisationsIdApplicationsAppIdEnvEnvNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/applications/:appId/env/:envName',
    deleteOrganisationsIdApplicationsAppIdEnvEnvNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/applications/:appId/exposed_env',
    getOrganisationsIdApplicationsAppIdExposedEnvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/applications/:appId/exposed_env',
    putOrganisationsIdApplicationsAppIdExposedEnvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/applications/:appId/instances',
    getOrganisationsIdApplicationsAppIdInstancesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:id/applications/:appId/instances',
    postOrganisationsIdApplicationsAppIdInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/applications/:appId/instances',
    deleteOrganisationsIdApplicationsAppIdInstancesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/applications/:appId/instances/:instanceId',
    getOrganisationsIdApplicationsAppIdInstancesInstanceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/applications/:appId/tags',
    getOrganisationsIdApplicationsAppIdTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/applications/:appId/tags/:tag',
    putOrganisationsIdApplicationsAppIdTagsTagHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/applications/:appId/tags/:tag',
    deleteOrganisationsIdApplicationsAppIdTagsTagHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/applications/:appId/vhosts',
    getOrganisationsIdApplicationsAppIdVhostsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    getOrganisationsIdApplicationsAppIdVhostsFavouriteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    putOrganisationsIdApplicationsAppIdVhostsFavouriteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/applications/:appId/vhosts/favourite',
    deleteOrganisationsIdApplicationsAppIdVhostsFavouriteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/applications/:appId/vhosts/:domain',
    putOrganisationsIdApplicationsAppIdVhostsDomainHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/applications/:appId/vhosts/:domain',
    deleteOrganisationsIdApplicationsAppIdVhostsDomainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/avatar',
    putOrganisationsIdAvatarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/consumers',
    getOrganisationsIdConsumersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:id/consumers',
    postOrganisationsIdConsumersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/consumers/:key',
    getOrganisationsIdConsumersKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/consumers/:key',
    putOrganisationsIdConsumersKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/consumers/:key',
    deleteOrganisationsIdConsumersKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/consumers/:key/secret',
    getOrganisationsIdConsumersKeySecretHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/consumptions',
    getOrganisationsIdConsumptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/credits',
    getOrganisationsIdCreditsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/deployments',
    getOrganisationsIdDeploymentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/instances',
    getOrganisationsIdInstancesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/members',
    getOrganisationsIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:id/members',
    postOrganisationsIdMembersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/members/:userId',
    putOrganisationsIdMembersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/members/:userId',
    deleteOrganisationsIdMembersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/payment-info',
    getOrganisationsIdPaymentInfoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/payments/billings',
    getOrganisationsIdPaymentsBillingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:id/payments/billings',
    postOrganisationsIdPaymentsBillingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/payments/billings/unpaid',
    getOrganisationsIdPaymentsBillingsUnpaidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/payments/billings/:bid',
    getOrganisationsIdPaymentsBillingsBidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/payments/billings/:bid',
    putOrganisationsIdPaymentsBillingsBidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/payments/billings/:bid',
    deleteOrganisationsIdPaymentsBillingsBidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/payments/billings/:bid.pdf',
    getOrganisationsIdPaymentsBillingsBidPdfHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/payments/fullprice/:price',
    getOrganisationsIdPaymentsFullpricePriceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/payments/methods',
    getOrganisationsIdPaymentsMethodsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/organisations/:id/payments/methods',
    postOrganisationsIdPaymentsMethodsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/payments/methods/default',
    getOrganisationsIdPaymentsMethodsDefaultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/payments/methods/default',
    putOrganisationsIdPaymentsMethodsDefaultHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/payments/methods/:mId',
    deleteOrganisationsIdPaymentsMethodsMIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/payments/monthlyinvoice',
    getOrganisationsIdPaymentsMonthlyinvoiceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/organisations/:id/payments/monthlyinvoice/maxcredit',
    putOrganisationsIdPaymentsMonthlyinvoiceMaxcreditHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/organisations/:id/payments/recurring',
    getOrganisationsIdPaymentsRecurringHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/organisations/:id/payments/recurring',
    deleteOrganisationsIdPaymentsRecurringHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
