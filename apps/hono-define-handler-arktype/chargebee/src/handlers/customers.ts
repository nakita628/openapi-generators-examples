import { Hono } from 'hono'
import {
  postCustomersCustomerIdImportForItemsHandler,
  postCustomersCustomerIdSubscriptionForItemsHandler,
  postCustomersCustomerIdRelationshipsHandler,
  postCustomersCustomerIdDeleteRelationshipHandler,
  postCustomersCustomerIdDeleteContactHandler,
  postCustomersCustomerIdAssignPaymentRoleHandler,
  postCustomersMoveHandler,
  postCustomersCustomerIdUpdatePaymentMethodHandler,
  getCustomersHandler,
  postCustomersHandler,
  getCustomersCustomerIdContactsHandler,
  postCustomersCustomerIdClearPersonalDataHandler,
  postCustomersCustomerIdRecordExcessPaymentHandler,
  postCustomersCustomerIdSendPaymentRequestHandler,
  postCustomersCustomerIdUpdateHierarchySettingsHandler,
  postCustomersCustomerIdUpdateBillingInfoHandler,
  postCustomersCustomerIdDeleteHandler,
  getCustomersCustomerIdHierarchyHandler,
  getCustomersCustomerIdHandler,
  postCustomersCustomerIdHandler,
  getCustomersCustomerIdHierarchyDetailHandler,
  postCustomersCustomerIdChangeBillingDateHandler,
  postCustomersCustomerIdAddContactHandler,
  postCustomersMergeHandler,
  postCustomersCustomerIdCollectPaymentHandler,
  postCustomersCustomerIdUpdateContactHandler,
  postCustomersCustomerIdCopyCardHandler,
  postCustomersCustomerIdSwitchGatewayHandler,
  postCustomersCustomerIdDeleteCardHandler,
  postCustomersCustomerIdCreditCardHandler,
  getCustomersCustomerIdEmailLogsHandler,
  getCustomersCustomerIdUpcomingInvoicesEstimateHandler,
  postCustomersCustomerIdCreateSubscriptionForItemsEstimateHandler,
  postCustomersCustomerIdCreateSubscriptionQuoteForItemsHandler,
  getCustomersCustomerIdCustomerEntitlementsHandler,
  getCustomersCustomerIdPaymentVouchersHandler,
} from '../routes'

export const customersHandler = new Hono()
  .post(
    '/customers/:customer-id/import_for_items',
    postCustomersCustomerIdImportForItemsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/subscription_for_items',
    postCustomersCustomerIdSubscriptionForItemsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/relationships',
    postCustomersCustomerIdRelationshipsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/delete_relationship',
    postCustomersCustomerIdDeleteRelationshipHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/delete_contact',
    postCustomersCustomerIdDeleteContactHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/assign_payment_role',
    postCustomersCustomerIdAssignPaymentRoleHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/move',
    postCustomersMoveHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/update_payment_method',
    postCustomersCustomerIdUpdatePaymentMethodHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers',
    getCustomersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers',
    postCustomersHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customer-id/contacts',
    getCustomersCustomerIdContactsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/clear_personal_data',
    postCustomersCustomerIdClearPersonalDataHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/record_excess_payment',
    postCustomersCustomerIdRecordExcessPaymentHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/send_payment_request',
    postCustomersCustomerIdSendPaymentRequestHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/update_hierarchy_settings',
    postCustomersCustomerIdUpdateHierarchySettingsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/update_billing_info',
    postCustomersCustomerIdUpdateBillingInfoHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/delete',
    postCustomersCustomerIdDeleteHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customer-id/hierarchy',
    getCustomersCustomerIdHierarchyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customer-id',
    getCustomersCustomerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id',
    postCustomersCustomerIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customer-id/hierarchy_detail',
    getCustomersCustomerIdHierarchyDetailHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/change_billing_date',
    postCustomersCustomerIdChangeBillingDateHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/add_contact',
    postCustomersCustomerIdAddContactHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/merge',
    postCustomersMergeHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/collect_payment',
    postCustomersCustomerIdCollectPaymentHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/update_contact',
    postCustomersCustomerIdUpdateContactHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/copy_card',
    postCustomersCustomerIdCopyCardHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/switch_gateway',
    postCustomersCustomerIdSwitchGatewayHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/delete_card',
    postCustomersCustomerIdDeleteCardHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/:customer-id/credit_card',
    postCustomersCustomerIdCreditCardHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customer-id/email_logs',
    getCustomersCustomerIdEmailLogsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customer-id/upcoming_invoices_estimate',
    getCustomersCustomerIdUpcomingInvoicesEstimateHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/customers/:customer-id/create_subscription_for_items_estimate',
    postCustomersCustomerIdCreateSubscriptionForItemsEstimateHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/customers/:customer-id/create_subscription_quote_for_items',
    postCustomersCustomerIdCreateSubscriptionQuoteForItemsHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/customers/:customer-id/customer_entitlements',
    getCustomersCustomerIdCustomerEntitlementsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customer-id/payment_vouchers',
    getCustomersCustomerIdPaymentVouchersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
