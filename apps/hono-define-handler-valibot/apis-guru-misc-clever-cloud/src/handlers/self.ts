import { Hono } from 'hono'
import {
  getSelfHandler,
  putSelfHandler,
  deleteSelfHandler,
  getSelfAddonsHandler,
  postSelfAddonsHandler,
  postSelfAddonsPreordersHandler,
  getSelfAddonsAddonIdHandler,
  putSelfAddonsAddonIdHandler,
  deleteSelfAddonsAddonIdHandler,
  getSelfAddonsAddonIdApplicationsHandler,
  getSelfAddonsAddonIdEnvHandler,
  putSelfAddonsAddonIdPlanHandler,
  getSelfAddonsAddonIdSsoHandler,
  getSelfAddonsAddonIdTagsHandler,
  putSelfAddonsAddonIdTagsTagHandler,
  deleteSelfAddonsAddonIdTagsTagHandler,
  getSelfApplicationsHandler,
  postSelfApplicationsHandler,
  getSelfApplicationsAppIdHandler,
  putSelfApplicationsAppIdHandler,
  deleteSelfApplicationsAppIdHandler,
  getSelfApplicationsAppIdAddonsHandler,
  postSelfApplicationsAppIdAddonsHandler,
  getSelfApplicationsAppIdAddonsEnvHandler,
  deleteSelfApplicationsAppIdAddonsAddonIdHandler,
  putSelfApplicationsAppIdBranchHandler,
  getSelfApplicationsAppIdBranchesHandler,
  putSelfApplicationsAppIdBuildflavorHandler,
  getSelfApplicationsAppIdDependenciesHandler,
  getSelfApplicationsAppIdDependenciesEnvHandler,
  putSelfApplicationsAppIdDependenciesDependencyIdHandler,
  deleteSelfApplicationsAppIdDependenciesDependencyIdHandler,
  getSelfApplicationsAppIdDependentsHandler,
  getSelfApplicationsAppIdDeploymentsHandler,
  getSelfApplicationsAppIdDeploymentsDeploymentIdHandler,
  deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstancesHandler,
  getSelfApplicationsAppIdEnvHandler,
  putSelfApplicationsAppIdEnvHandler,
  putSelfApplicationsAppIdEnvEnvNameHandler,
  deleteSelfApplicationsAppIdEnvEnvNameHandler,
  getSelfApplicationsAppIdExposedEnvHandler,
  putSelfApplicationsAppIdExposedEnvHandler,
  getSelfApplicationsAppIdInstancesHandler,
  postSelfApplicationsAppIdInstancesHandler,
  deleteSelfApplicationsAppIdInstancesHandler,
  getSelfApplicationsAppIdInstancesInstanceIdHandler,
  getSelfApplicationsAppIdTagsHandler,
  putSelfApplicationsAppIdTagsTagHandler,
  deleteSelfApplicationsAppIdTagsTagHandler,
  getSelfApplicationsAppIdVhostsHandler,
  getSelfApplicationsAppIdVhostsFavouriteHandler,
  putSelfApplicationsAppIdVhostsFavouriteHandler,
  deleteSelfApplicationsAppIdVhostsFavouriteHandler,
  putSelfApplicationsAppIdVhostsDomainHandler,
  deleteSelfApplicationsAppIdVhostsDomainHandler,
  putSelfAvatarHandler,
  putSelfChangePasswordHandler,
  getSelfCliTokensHandler,
  getSelfConfirmationEmailHandler,
  getSelfConsumersHandler,
  postSelfConsumersHandler,
  getSelfConsumersKeyHandler,
  putSelfConsumersKeyHandler,
  deleteSelfConsumersKeyHandler,
  getSelfConsumersKeySecretHandler,
  getSelfConsumptionsHandler,
  getSelfCreditsHandler,
  getSelfEmailsHandler,
  putSelfEmailsEmailHandler,
  deleteSelfEmailsEmailHandler,
  getSelfIdHandler,
  getSelfInstancesHandler,
  getSelfKeysHandler,
  putSelfKeysKeyHandler,
  deleteSelfKeysKeyHandler,
  putSelfMfaKindHandler,
  postSelfMfaKindHandler,
  deleteSelfMfaKindHandler,
  getSelfMfaKindBackupcodesHandler,
  postSelfMfaKindConfirmationHandler,
  getSelfPaymentInfoHandler,
  getSelfPaymentsBillingsHandler,
  postSelfPaymentsBillingsHandler,
  getSelfPaymentsBillingsBidHandler,
  putSelfPaymentsBillingsBidHandler,
  deleteSelfPaymentsBillingsBidHandler,
  getSelfPaymentsBillingsBidPdfHandler,
  getSelfPaymentsFullpricePriceHandler,
  getSelfPaymentsMethodsHandler,
  postSelfPaymentsMethodsHandler,
  getSelfPaymentsMethodsDefaultHandler,
  putSelfPaymentsMethodsDefaultHandler,
  deleteSelfPaymentsMethodsMIdHandler,
  getSelfPaymentsMonthlyinvoiceHandler,
  putSelfPaymentsMonthlyinvoiceMaxcreditHandler,
  getSelfPaymentsRecurringHandler,
  deleteSelfPaymentsRecurringHandler,
  getSelfPaymentsTokensStripeHandler,
  getSelfTokensHandler,
  deleteSelfTokensHandler,
  deleteSelfTokensTokenHandler,
  getSelfValidateEmailHandler,
} from '../routes'

export const selfHandler = new Hono()
  .get(
    '/self',
    getSelfHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self',
    putSelfHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self',
    deleteSelfHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/addons',
    getSelfAddonsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/self/addons',
    postSelfAddonsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/self/addons/preorders',
    postSelfAddonsPreordersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/addons/:addonId',
    getSelfAddonsAddonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/addons/:addonId',
    putSelfAddonsAddonIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/addons/:addonId',
    deleteSelfAddonsAddonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/addons/:addonId/applications',
    getSelfAddonsAddonIdApplicationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/addons/:addonId/env',
    getSelfAddonsAddonIdEnvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/addons/:addonId/plan',
    putSelfAddonsAddonIdPlanHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/addons/:addonId/sso',
    getSelfAddonsAddonIdSsoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/addons/:addonId/tags',
    getSelfAddonsAddonIdTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/addons/:addonId/tags/:tag',
    putSelfAddonsAddonIdTagsTagHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/addons/:addonId/tags/:tag',
    deleteSelfAddonsAddonIdTagsTagHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/applications',
    getSelfApplicationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/self/applications',
    postSelfApplicationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/applications/:appId',
    getSelfApplicationsAppIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/applications/:appId',
    putSelfApplicationsAppIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/applications/:appId',
    deleteSelfApplicationsAppIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/applications/:appId/addons',
    getSelfApplicationsAppIdAddonsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/self/applications/:appId/addons',
    postSelfApplicationsAppIdAddonsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/applications/:appId/addons/env',
    getSelfApplicationsAppIdAddonsEnvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/applications/:appId/addons/:addonId',
    deleteSelfApplicationsAppIdAddonsAddonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/applications/:appId/branch',
    putSelfApplicationsAppIdBranchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/applications/:appId/branches',
    getSelfApplicationsAppIdBranchesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/applications/:appId/buildflavor',
    putSelfApplicationsAppIdBuildflavorHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/applications/:appId/dependencies',
    getSelfApplicationsAppIdDependenciesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/applications/:appId/dependencies/env',
    getSelfApplicationsAppIdDependenciesEnvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/applications/:appId/dependencies/:dependencyId',
    putSelfApplicationsAppIdDependenciesDependencyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/applications/:appId/dependencies/:dependencyId',
    deleteSelfApplicationsAppIdDependenciesDependencyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/applications/:appId/dependents',
    getSelfApplicationsAppIdDependentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/applications/:appId/deployments',
    getSelfApplicationsAppIdDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/applications/:appId/deployments/:deploymentId',
    getSelfApplicationsAppIdDeploymentsDeploymentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/applications/:appId/deployments/:deploymentId/instances',
    deleteSelfApplicationsAppIdDeploymentsDeploymentIdInstancesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/applications/:appId/env',
    getSelfApplicationsAppIdEnvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/applications/:appId/env',
    putSelfApplicationsAppIdEnvHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/applications/:appId/env/:envName',
    putSelfApplicationsAppIdEnvEnvNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/applications/:appId/env/:envName',
    deleteSelfApplicationsAppIdEnvEnvNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/applications/:appId/exposed_env',
    getSelfApplicationsAppIdExposedEnvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/applications/:appId/exposed_env',
    putSelfApplicationsAppIdExposedEnvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/applications/:appId/instances',
    getSelfApplicationsAppIdInstancesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/self/applications/:appId/instances',
    postSelfApplicationsAppIdInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/applications/:appId/instances',
    deleteSelfApplicationsAppIdInstancesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/applications/:appId/instances/:instanceId',
    getSelfApplicationsAppIdInstancesInstanceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/applications/:appId/tags',
    getSelfApplicationsAppIdTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/applications/:appId/tags/:tag',
    putSelfApplicationsAppIdTagsTagHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/applications/:appId/tags/:tag',
    deleteSelfApplicationsAppIdTagsTagHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/applications/:appId/vhosts',
    getSelfApplicationsAppIdVhostsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/applications/:appId/vhosts/favourite',
    getSelfApplicationsAppIdVhostsFavouriteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/applications/:appId/vhosts/favourite',
    putSelfApplicationsAppIdVhostsFavouriteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/applications/:appId/vhosts/favourite',
    deleteSelfApplicationsAppIdVhostsFavouriteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/applications/:appId/vhosts/:domain',
    putSelfApplicationsAppIdVhostsDomainHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/applications/:appId/vhosts/:domain',
    deleteSelfApplicationsAppIdVhostsDomainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/avatar',
    putSelfAvatarHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/change_password',
    putSelfChangePasswordHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/cli_tokens',
    getSelfCliTokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/confirmation_email',
    getSelfConfirmationEmailHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/consumers',
    getSelfConsumersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/self/consumers',
    postSelfConsumersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/consumers/:key',
    getSelfConsumersKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/consumers/:key',
    putSelfConsumersKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/consumers/:key',
    deleteSelfConsumersKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/consumers/:key/secret',
    getSelfConsumersKeySecretHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/consumptions',
    getSelfConsumptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/credits',
    getSelfCreditsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/emails',
    getSelfEmailsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/emails/:email',
    putSelfEmailsEmailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/emails/:email',
    deleteSelfEmailsEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/id',
    getSelfIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/instances',
    getSelfInstancesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/keys',
    getSelfKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/keys/:key',
    putSelfKeysKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/keys/:key',
    deleteSelfKeysKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/mfa/:kind',
    putSelfMfaKindHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/self/mfa/:kind',
    postSelfMfaKindHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/mfa/:kind',
    deleteSelfMfaKindHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/mfa/:kind/backupcodes',
    getSelfMfaKindBackupcodesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/self/mfa/:kind/confirmation',
    postSelfMfaKindConfirmationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/payment-info',
    getSelfPaymentInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/payments/billings',
    getSelfPaymentsBillingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/self/payments/billings',
    postSelfPaymentsBillingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/payments/billings/:bid',
    getSelfPaymentsBillingsBidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/payments/billings/:bid',
    putSelfPaymentsBillingsBidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/payments/billings/:bid',
    deleteSelfPaymentsBillingsBidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/payments/billings/:bid.pdf',
    getSelfPaymentsBillingsBidPdfHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/payments/fullprice/:price',
    getSelfPaymentsFullpricePriceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/payments/methods',
    getSelfPaymentsMethodsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/self/payments/methods',
    postSelfPaymentsMethodsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/payments/methods/default',
    getSelfPaymentsMethodsDefaultHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/payments/methods/default',
    putSelfPaymentsMethodsDefaultHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/payments/methods/:mId',
    deleteSelfPaymentsMethodsMIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/payments/monthlyinvoice',
    getSelfPaymentsMonthlyinvoiceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/self/payments/monthlyinvoice/maxcredit',
    putSelfPaymentsMonthlyinvoiceMaxcreditHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/payments/recurring',
    getSelfPaymentsRecurringHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/payments/recurring',
    deleteSelfPaymentsRecurringHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/payments/tokens/stripe',
    getSelfPaymentsTokensStripeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/tokens',
    getSelfTokensHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/tokens',
    deleteSelfTokensHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/self/tokens/:token',
    deleteSelfTokensTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/self/validate_email',
    getSelfValidateEmailHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
