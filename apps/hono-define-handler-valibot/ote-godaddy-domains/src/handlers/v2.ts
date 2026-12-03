import { Hono } from 'hono'
import {
  getV2CustomersCustomerIdDomainsForwardsFqdnHandler,
  putV2CustomersCustomerIdDomainsForwardsFqdnHandler,
  postV2CustomersCustomerIdDomainsForwardsFqdnHandler,
  deleteV2CustomersCustomerIdDomainsForwardsFqdnHandler,
  getV2CustomersCustomerIdDomainsNotificationsHandler,
  getV2CustomersCustomerIdDomainsNotificationsOptInHandler,
  putV2CustomersCustomerIdDomainsNotificationsOptInHandler,
  getV2CustomersCustomerIdDomainsNotificationsSchemasTypeHandler,
  postV2CustomersCustomerIdDomainsNotificationsNotificationIdAcknowledgeHandler,
  getV2CustomersCustomerIdDomainsDomainHandler,
  getV2CustomersCustomerIdDomainsDomainActionsHandler,
  getV2CustomersCustomerIdDomainsDomainActionsTypeHandler,
  deleteV2CustomersCustomerIdDomainsDomainActionsTypeHandler,
  postV2CustomersCustomerIdDomainsDomainRedeemHandler,
  postV2CustomersCustomerIdDomainsDomainTransferOutHandler,
  getV2DomainsMaintenancesHandler,
  getV2DomainsMaintenancesMaintenanceIdHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    getV2CustomersCustomerIdDomainsForwardsFqdnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    putV2CustomersCustomerIdDomainsForwardsFqdnHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    postV2CustomersCustomerIdDomainsForwardsFqdnHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/customers/:customerId/domains/forwards/:fqdn',
    deleteV2CustomersCustomerIdDomainsForwardsFqdnHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/:customerId/domains/notifications',
    getV2CustomersCustomerIdDomainsNotificationsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/:customerId/domains/notifications/optIn',
    getV2CustomersCustomerIdDomainsNotificationsOptInHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/customers/:customerId/domains/notifications/optIn',
    putV2CustomersCustomerIdDomainsNotificationsOptInHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/customers/:customerId/domains/notifications/schemas/:type',
    getV2CustomersCustomerIdDomainsNotificationsSchemasTypeHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/customers/:customerId/domains/notifications/:notificationId/acknowledge',
    postV2CustomersCustomerIdDomainsNotificationsNotificationIdAcknowledgeHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/customers/:customerId/domains/:domain',
    getV2CustomersCustomerIdDomainsDomainHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/:customerId/domains/:domain/actions',
    getV2CustomersCustomerIdDomainsDomainActionsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/:customerId/domains/:domain/actions/:type',
    getV2CustomersCustomerIdDomainsDomainActionsTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/customers/:customerId/domains/:domain/actions/:type',
    deleteV2CustomersCustomerIdDomainsDomainActionsTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/customers/:customerId/domains/:domain/redeem',
    postV2CustomersCustomerIdDomainsDomainRedeemHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/customers/:customerId/domains/:domain/transferOut',
    postV2CustomersCustomerIdDomainsDomainTransferOutHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/domains/maintenances',
    getV2DomainsMaintenancesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/domains/maintenances/:maintenanceId',
    getV2DomainsMaintenancesMaintenanceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
