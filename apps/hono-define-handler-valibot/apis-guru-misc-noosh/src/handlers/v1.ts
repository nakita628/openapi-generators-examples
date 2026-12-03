import { Hono } from 'hono'
import {
  getV1CountriesHandler,
  getV1WorkgroupsHandler,
  getV1WorkgroupsWorkgroupIdAutomaticInvitationsHandler,
  getV1WorkgroupsWorkgroupIdBillingRecipientsHandler,
  getV1WorkgroupsWorkgroupIdBuyOrdersHandler,
  getV1WorkgroupsWorkgroupIdBuyOrdersOrderIdHandler,
  getV1WorkgroupsWorkgroupIdClientWorkgroupsHandler,
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdHandler,
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryHandler,
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsHandler,
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusHandler,
  getV1WorkgroupsWorkgroupIdContactsHandler,
  getV1WorkgroupsWorkgroupIdContactsUserIdHandler,
  getV1WorkgroupsWorkgroupIdCustomTaskStatusHandler,
  getV1WorkgroupsWorkgroupIdCustomTaskTypesHandler,
  getV1WorkgroupsWorkgroupIdDeactivationReasonsHandler,
  getV1WorkgroupsWorkgroupIdDefaultTaskPriorityHandler,
  getV1WorkgroupsWorkgroupIdDefaultTaskStatusHandler,
  getV1WorkgroupsWorkgroupIdDetailHandler,
  putV1WorkgroupsWorkgroupIdDetailHandler,
  getV1WorkgroupsWorkgroupIdExchangeRateHandler,
  postV1WorkgroupsWorkgroupIdExchangeRateHandler,
  getV1WorkgroupsWorkgroupIdMyTimeCardsHandler,
  getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdHandler,
  getV1WorkgroupsWorkgroupIdProductTypesHandler,
  getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesHandler,
  postV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesHandler,
  postV1WorkgroupsWorkgroupIdProfileImageHandler,
  getV1WorkgroupsWorkgroupIdProjectCategoryHandler,
  getV1WorkgroupsWorkgroupIdProjectHomeUserFieldsHandler,
  getV1WorkgroupsWorkgroupIdProjectStatusHandler,
  getV1WorkgroupsWorkgroupIdProjectsHandler,
  postV1WorkgroupsWorkgroupIdProjectsHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdHandler,
  putV1WorkgroupsWorkgroupIdProjectsProjectIdHandler,
  deleteV1WorkgroupsWorkgroupIdProjectsProjectIdHandler,
  patchV1WorkgroupsWorkgroupIdProjectsProjectIdHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersHandler,
  postV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdHandler,
  putV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdHandler,
  postV1WorkgroupsWorkgroupIdProjectsProjectIdChildrenHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesHandler,
  postV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdHandler,
  putV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesHandler,
  postV1WorkgroupsWorkgroupIdProjectsProjectIdRfesHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdHandler,
  putV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsHandler,
  postV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdHandler,
  putV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdLocationsLocationIdHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsHandler,
  postV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdHandler,
  putV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksHandler,
  postV1WorkgroupsWorkgroupIdProjectsProjectIdTasksHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectHandler,
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersHandler,
  postV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersHandler,
  deleteV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersTeammemberIdHandler,
  getV1WorkgroupsWorkgroupIdQuoteStatesHandler,
  getV1WorkgroupsWorkgroupIdQuotesHandler,
  getV1WorkgroupsWorkgroupIdReceivedTimeCardsHandler,
  getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdHandler,
  getV1WorkgroupsWorkgroupIdSellOrdersHandler,
  getV1WorkgroupsWorkgroupIdSellOrdersOrderIdHandler,
  getV1WorkgroupsWorkgroupIdSpecTemplatesHandler,
  getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdHandler,
  getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsHandler,
  getV1WorkgroupsWorkgroupIdSupplierWorkgroupsHandler,
  getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdHandler,
  getV1WorkgroupsWorkgroupIdTaskTypesHandler,
  getV1WorkgroupsWorkgroupIdTasksHandler,
  getV1WorkgroupsWorkgroupIdTasksTaskIdHandler,
  getV1WorkgroupsWorkgroupIdTeamTemplatesHandler,
  getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdHandler,
  getV1WorkgroupsWorkgroupIdWorkgroupMembersHandler,
  getV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/countries',
    getV1CountriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups',
    getV1WorkgroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/automaticInvitations',
    getV1WorkgroupsWorkgroupIdAutomaticInvitationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/billingRecipients',
    getV1WorkgroupsWorkgroupIdBillingRecipientsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/buyOrders',
    getV1WorkgroupsWorkgroupIdBuyOrdersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/buyOrders/:order_id',
    getV1WorkgroupsWorkgroupIdBuyOrdersOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups',
    getV1WorkgroupsWorkgroupIdClientWorkgroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id',
    getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectCategory',
    getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectHomeUserFields',
    getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/workgroups/:workgroup_id/clientWorkgroups/:client_workgroup_id/projectStatus',
    getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/workgroups/:workgroup_id/contacts',
    getV1WorkgroupsWorkgroupIdContactsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/contacts/:user_id',
    getV1WorkgroupsWorkgroupIdContactsUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/customTaskStatus',
    getV1WorkgroupsWorkgroupIdCustomTaskStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/customTaskTypes',
    getV1WorkgroupsWorkgroupIdCustomTaskTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/deactivationReasons',
    getV1WorkgroupsWorkgroupIdDeactivationReasonsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/defaultTaskPriority',
    getV1WorkgroupsWorkgroupIdDefaultTaskPriorityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/defaultTaskStatus',
    getV1WorkgroupsWorkgroupIdDefaultTaskStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/detail',
    getV1WorkgroupsWorkgroupIdDetailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workgroups/:workgroup_id/detail',
    putV1WorkgroupsWorkgroupIdDetailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/exchangeRate',
    getV1WorkgroupsWorkgroupIdExchangeRateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workgroups/:workgroup_id/exchangeRate',
    postV1WorkgroupsWorkgroupIdExchangeRateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/myTimeCards',
    getV1WorkgroupsWorkgroupIdMyTimeCardsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/myTimeCards/:timeCard_id',
    getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/productTypes',
    getV1WorkgroupsWorkgroupIdProductTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/productTypesOfSpecTypes',
    getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workgroups/:workgroup_id/productTypesOfSpecTypes',
    postV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workgroups/:workgroup_id/profileImage',
    postV1WorkgroupsWorkgroupIdProfileImageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectCategory',
    getV1WorkgroupsWorkgroupIdProjectCategoryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectHomeUserFields',
    getV1WorkgroupsWorkgroupIdProjectHomeUserFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projectStatus',
    getV1WorkgroupsWorkgroupIdProjectStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects',
    getV1WorkgroupsWorkgroupIdProjectsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects',
    postV1WorkgroupsWorkgroupIdProjectsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    putV1WorkgroupsWorkgroupIdProjectsProjectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    deleteV1WorkgroupsWorkgroupIdProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/workgroups/:workgroup_id/projects/:project_id',
    patchV1WorkgroupsWorkgroupIdProjectsProjectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders',
    postV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders/:order_id',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/buyOrders/:order_id',
    putV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/children',
    postV1WorkgroupsWorkgroupIdProjectsProjectIdChildrenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates',
    postV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/estimates/:estimate_id',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/orders/:order_id',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/:invoice_id',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/invoices/:invoice_id/files',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/memberroles/:user_id',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/orders/:order_id',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes/:quote_id',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/quotes/:quote_id',
    putV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes',
    postV1WorkgroupsWorkgroupIdProjectsProjectIdRfesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfes/:rfe_id',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfqs',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/rfqs/:rfq_id',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders/:order_id',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/sellOrders/:order_id',
    putV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments',
    postV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments/:shipment_id',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/shipments/:shipment_id/locations/:location_id',
    putV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdLocationsLocationIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs',
    postV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/workgroups/:workgroup_id/projects/:project_id/specs/:spec_id',
    putV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks',
    postV1WorkgroupsWorkgroupIdProjectsProjectIdTasksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/tasks/:task_id',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teamMembersOfClientProject',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers',
    postV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/workgroups/:workgroup_id/projects/:project_id/teammembers/:teammember_id',
    deleteV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersTeammemberIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/workgroups/:workgroup_id/quoteStates',
    getV1WorkgroupsWorkgroupIdQuoteStatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/quotes',
    getV1WorkgroupsWorkgroupIdQuotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/receivedTimeCards',
    getV1WorkgroupsWorkgroupIdReceivedTimeCardsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/receivedTimeCards/:timeCard_id',
    getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/sellOrders',
    getV1WorkgroupsWorkgroupIdSellOrdersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/sellOrders/:order_id',
    getV1WorkgroupsWorkgroupIdSellOrdersOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTemplates',
    getV1WorkgroupsWorkgroupIdSpecTemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTemplates/:spec_template_id',
    getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/specTypes/:spec_type_id/specTypeFields',
    getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/supplierWorkgroups',
    getV1WorkgroupsWorkgroupIdSupplierWorkgroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/supplierWorkgroups/:bu_supplier_workgroup_id',
    getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/workgroups/:workgroup_id/taskTypes',
    getV1WorkgroupsWorkgroupIdTaskTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/tasks',
    getV1WorkgroupsWorkgroupIdTasksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/tasks/:task_id',
    getV1WorkgroupsWorkgroupIdTasksTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/teamTemplates',
    getV1WorkgroupsWorkgroupIdTeamTemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/teamTemplates/:team_template_id',
    getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/workgroupMembers',
    getV1WorkgroupsWorkgroupIdWorkgroupMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/workgroups/:workgroup_id/workgroupMembers/:user_id',
    getV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
