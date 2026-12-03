import { Elysia } from 'elysia'
import { CustomersModel } from './model'

export const customers = new Elysia()
  .get('/customers', () => { throw new Error('Not implemented') }, {
    response: { 302: CustomersModel.getCustomersResponse302 },
    detail: {
      tags: ['customers'],
      summary: 'List all customers or find your own account',
      operationId: 'getCustomers',
    },
  })
  .get('/customers/:account', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getCustomerParams,
    response: { 200: CustomersModel.getCustomerResponse200 },
    detail: { tags: ['customers'], summary: 'Represents a customer', operationId: 'getCustomer' },
  })
  .get('/customers/:account/announcements', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getCustomersByAccountAnnouncementsParams,
    response: {
      200: CustomersModel.getCustomersByAccountAnnouncementsResponse200,
      404: CustomersModel.getCustomersByAccountAnnouncementsResponse404,
    },
    detail: {
      tags: ['announcements'],
      summary: 'List of announcement audio files',
      operationId: 'getCustomersByAccountAnnouncements',
    },
  })
  .get('/customers/:account/announcements/:announcement_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomersModel.getCustomersByAccountAnnouncementsByAnnouncement_idParams,
    response: {
      200: CustomersModel.getCustomersByAccountAnnouncementsByAnnouncement_idResponse200,
      404: CustomersModel.getCustomersByAccountAnnouncementsByAnnouncement_idResponse404,
    },
    detail: {
      tags: ['announcements'],
      summary: 'Represents an announcement audio file',
      operationId: 'getCustomersByAccountAnnouncementsByAnnouncement_id',
    },
  })
  .delete('/customers/:account/announcements/:announcement_id', () => { throw new Error('Not implemented') }, {
    response: {
      404: CustomersModel.deleteCustomersByAccountAnnouncementsByAnnouncement_idResponse404,
      410: CustomersModel.deleteCustomersByAccountAnnouncementsByAnnouncement_idResponse410,
    },
    detail: {
      tags: ['announcements'],
      summary: 'Delete an announcement audio file',
      operationId: 'deleteCustomersByAccountAnnouncementsByAnnouncement_id',
    },
  })
