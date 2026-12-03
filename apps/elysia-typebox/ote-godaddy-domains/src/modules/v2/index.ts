import { Elysia, t } from 'elysia'
import {
  ActionSchema,
  ActionReasonSchema,
  AddressSchema,
  ConsentRedemptionSchema,
  ContactDomainSchema,
  DomainContactsV2Schema,
  DomainDetailV2Schema,
  DomainDnssecSchema,
  DomainForwardingSchema,
  DomainForwardingCreateSchema,
  DomainForwardingMaskSchema,
  DomainNotificationSchema,
  DomainRedeemV2Schema,
  ErrorSchema,
  ErrorFieldSchema,
  ErrorLimitSchema,
  JsonDataTypeSchema,
  JsonPropertySchema,
  JsonSchemaSchema,
  MaintenanceSchema,
  MaintenanceDetailSchema,
  MaintenanceSystemSchema,
  RenewalDetailsSchema,
  VerificationsDomainV2Schema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    Action: ActionSchema,
    ActionReason: ActionReasonSchema,
    Address: AddressSchema,
    ConsentRedemption: ConsentRedemptionSchema,
    ContactDomain: ContactDomainSchema,
    DomainContactsV2: DomainContactsV2Schema,
    DomainDetailV2: DomainDetailV2Schema,
    DomainDnssec: DomainDnssecSchema,
    DomainForwarding: DomainForwardingSchema,
    DomainForwardingCreate: DomainForwardingCreateSchema,
    DomainForwardingMask: DomainForwardingMaskSchema,
    DomainNotification: DomainNotificationSchema,
    DomainRedeemV2: DomainRedeemV2Schema,
    Error: ErrorSchema,
    ErrorField: ErrorFieldSchema,
    ErrorLimit: ErrorLimitSchema,
    JsonDataType: JsonDataTypeSchema,
    JsonProperty: JsonPropertySchema,
    JsonSchema: JsonSchemaSchema,
    Maintenance: MaintenanceSchema,
    MaintenanceDetail: MaintenanceDetailSchema,
    MaintenanceSystem: MaintenanceSystemSchema,
    RenewalDetails: RenewalDetailsSchema,
    VerificationsDomainV2: VerificationsDomainV2Schema,
  })
  .get('/v2/customers/:customerId/domains/forwards/:fqdn', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.domainsForwardsGetParams,
    query: V2Model.domainsForwardsGetQuery,
    response: {
      200: V2Model.domainsForwardsGetResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['Domains'],
      summary: 'Retrieve the forwarding information for the given fqdn',
      description:
        '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'domainsForwardsGet',
    },
  })
  .put('/v2/customers/:customerId/domains/forwards/:fqdn', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.domainsForwardsPutParams,
    body: 'DomainForwardingCreate',
    response: {
      204: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['Domains'],
      summary: 'Modify the forwarding information for the given fqdn',
      description:
        '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'domainsForwardsPut',
    },
  })
  .post('/v2/customers/:customerId/domains/forwards/:fqdn', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.domainsForwardsPostParams,
    body: 'DomainForwardingCreate',
    response: {
      204: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['Domains'],
      summary: 'Create a new forwarding configuration for the given FQDN',
      description:
        '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'domainsForwardsPost',
    },
  })
  .delete('/v2/customers/:customerId/domains/forwards/:fqdn', ({ params }) => { throw new Error('Not implemented') }, {
    params: V2Model.domainsForwardsDeleteParams,
    response: {
      204: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['Domains'],
      summary: 'Submit a forwarding cancellation request for the given fqdn',
      description:
        '<strong>Notes:</strong><ul><li>**shopperId** is **not the same** as **customerId**.  **shopperId** is a number of max length 10 digits (*ex:* 1234567890) whereas **customerId** is a UUIDv4 (*ex:* 295e3bc3-b3b9-4d95-aae5-ede41a994d13)</li></ul>',
      operationId: 'domainsForwardsDelete',
    },
  })
  .get('/v2/customers/:customerId/domains/notifications', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2CustomersByCustomerIdDomainsNotificationsParams,
    headers: V2Model.getV2CustomersByCustomerIdDomainsNotificationsHeaders,
    response: {
      200: 'DomainNotification',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Retrieve the next domain notification',
      operationId: 'getV2CustomersByCustomerIdDomainsNotifications',
    },
  })
  .get('/v2/customers/:customerId/domains/notifications/optIn', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2CustomersByCustomerIdDomainsNotificationsOptInParams,
    headers: V2Model.getV2CustomersByCustomerIdDomainsNotificationsOptInHeaders,
    response: {
      200: V2Model.getV2CustomersByCustomerIdDomainsNotificationsOptInResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['Notifications'],
      summary: 'Retrieve a list of notification types that are opted in',
      operationId: 'getV2CustomersByCustomerIdDomainsNotificationsOptIn',
    },
  })
  .put(
    '/v2/customers/:customerId/domains/notifications/optIn',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.putV2CustomersByCustomerIdDomainsNotificationsOptInParams,
      query: V2Model.putV2CustomersByCustomerIdDomainsNotificationsOptInQuery,
      headers: V2Model.putV2CustomersByCustomerIdDomainsNotificationsOptInHeaders,
      response: {
        204: t.Void(),
        401: 'Error',
        403: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'ErrorLimit',
        500: 'Error',
      },
      detail: {
        tags: ['Notifications'],
        summary: 'Opt in to recieve notifications for the submitted notification types',
        operationId: 'putV2CustomersByCustomerIdDomainsNotificationsOptIn',
      },
    },
  )
  .get(
    '/v2/customers/:customerId/domains/notifications/schemas/:type',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.getV2CustomersByCustomerIdDomainsNotificationsSchemasByTypeParams,
      headers: V2Model.getV2CustomersByCustomerIdDomainsNotificationsSchemasByTypeHeaders,
      response: {
        200: 'JsonSchema',
        401: 'Error',
        403: 'Error',
        404: 'Error',
        422: 'Error',
        429: 'ErrorLimit',
        500: 'Error',
      },
      detail: {
        tags: ['Notifications'],
        summary:
          'Retrieve the schema for the notification data for the specified notification type',
        operationId: 'getV2CustomersByCustomerIdDomainsNotificationsSchemasByType',
      },
    },
  )
  .post(
    '/v2/customers/:customerId/domains/notifications/:notificationId/acknowledge',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params:
        V2Model.postV2CustomersByCustomerIdDomainsNotificationsByNotificationIdAcknowledgeParams,
      headers:
        V2Model.postV2CustomersByCustomerIdDomainsNotificationsByNotificationIdAcknowledgeHeaders,
      response: {
        204: t.Void(),
        401: 'Error',
        403: 'Error',
        404: 'Error',
        429: 'ErrorLimit',
        500: 'Error',
      },
      detail: {
        tags: ['Notifications'],
        summary: 'Acknowledge a domain notification',
        operationId: 'postV2CustomersByCustomerIdDomainsNotificationsByNotificationIdAcknowledge',
      },
    },
  )
  .get('/v2/customers/:customerId/domains/:domain', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2CustomersByCustomerIdDomainsByDomainParams,
    query: V2Model.getV2CustomersByCustomerIdDomainsByDomainQuery,
    headers: V2Model.getV2CustomersByCustomerIdDomainsByDomainHeaders,
    response: {
      200: 'DomainDetailV2',
      203: 'DomainDetailV2',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['Domains'],
      summary: 'Retrieve details for the specified Domain',
      operationId: 'getV2CustomersByCustomerIdDomainsByDomain',
    },
  })
  .get('/v2/customers/:customerId/domains/:domain/actions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2CustomersByCustomerIdDomainsByDomainActionsParams,
    headers: V2Model.getV2CustomersByCustomerIdDomainsByDomainActionsHeaders,
    response: {
      200: V2Model.getV2CustomersByCustomerIdDomainsByDomainActionsResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['Actions'],
      summary: 'Retrieves a list of the most recent actions for the specified domain',
      operationId: 'getV2CustomersByCustomerIdDomainsByDomainActions',
    },
  })
  .get('/v2/customers/:customerId/domains/:domain/actions/:type', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2CustomersByCustomerIdDomainsByDomainActionsByTypeParams,
    headers: V2Model.getV2CustomersByCustomerIdDomainsByDomainActionsByTypeHeaders,
    response: {
      200: 'Action',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['Actions'],
      summary: 'Retrieves the most recent action for the specified domain',
      operationId: 'getV2CustomersByCustomerIdDomainsByDomainActionsByType',
    },
  })
  .delete('/v2/customers/:customerId/domains/:domain/actions/:type', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.deleteV2CustomersByCustomerIdDomainsByDomainActionsByTypeParams,
    headers: V2Model.deleteV2CustomersByCustomerIdDomainsByDomainActionsByTypeHeaders,
    response: {
      204: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['Actions'],
      summary: 'Cancel the most recent user action for the specified domain',
      operationId: 'deleteV2CustomersByCustomerIdDomainsByDomainActionsByType',
    },
  })
  .post('/v2/customers/:customerId/domains/:domain/redeem', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.postV2CustomersByCustomerIdDomainsByDomainRedeemParams,
    headers: V2Model.postV2CustomersByCustomerIdDomainsByDomainRedeemHeaders,
    body: 'DomainRedeemV2',
    response: {
      202: t.Void(),
      401: 'Error',
      403: 'Error',
      404: 'Error',
      409: 'Error',
      422: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['Domains'],
      summary: 'Purchase a restore for the given domain to bring it out of redemption',
      operationId: 'postV2CustomersByCustomerIdDomainsByDomainRedeem',
    },
  })
  .post(
    '/v2/customers/:customerId/domains/:domain/transferOut',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V2Model.postV2CustomersByCustomerIdDomainsByDomainTransferOutParams,
      query: V2Model.postV2CustomersByCustomerIdDomainsByDomainTransferOutQuery,
      headers: V2Model.postV2CustomersByCustomerIdDomainsByDomainTransferOutHeaders,
      response: {
        202: t.Void(),
        401: 'Error',
        403: 'Error',
        404: 'Error',
        409: 'Error',
        422: 'Error',
        429: 'ErrorLimit',
        500: 'Error',
      },
      detail: {
        tags: ['Domains'],
        summary: 'Initiate transfer out to another registrar for a .uk domain.',
        operationId: 'postV2CustomersByCustomerIdDomainsByDomainTransferOut',
      },
    },
  )
  .get('/v2/domains/maintenances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.getV2DomainsMaintenancesQuery,
    headers: V2Model.getV2DomainsMaintenancesHeaders,
    response: {
      200: 'Maintenance',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      422: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['Domains'],
      summary: 'Retrieve a list of upcoming system Maintenances',
      operationId: 'getV2DomainsMaintenances',
    },
  })
  .get('/v2/domains/maintenances/:maintenanceId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V2Model.getV2DomainsMaintenancesByMaintenanceIdParams,
    headers: V2Model.getV2DomainsMaintenancesByMaintenanceIdHeaders,
    response: {
      200: 'MaintenanceDetail',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['Domains'],
      summary: 'Retrieve the details for an upcoming system Maintenances',
      operationId: 'getV2DomainsMaintenancesByMaintenanceId',
    },
  })
