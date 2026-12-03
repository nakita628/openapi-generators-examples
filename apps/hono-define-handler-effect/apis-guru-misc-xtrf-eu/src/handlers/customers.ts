import { Hono } from 'hono'
import {
  getCustomersHandler,
  postCustomersHandler,
  getCustomersIdsHandler,
  postCustomersPersonsHandler,
  postCustomersPersonsAccessTokenHandler,
  getCustomersPersonsIdsHandler,
  getCustomersPersonsPersonIdHandler,
  putCustomersPersonsPersonIdHandler,
  deleteCustomersPersonsPersonIdHandler,
  getCustomersPersonsPersonIdContactHandler,
  putCustomersPersonsPersonIdContactHandler,
  getCustomersPersonsPersonIdCustomFieldsHandler,
  putCustomersPersonsPersonIdCustomFieldsHandler,
  deleteCustomersPriceListsPriceListIdHandler,
  getCustomersCustomerIdHandler,
  putCustomersCustomerIdHandler,
  deleteCustomersCustomerIdHandler,
  getCustomersCustomerIdAddressHandler,
  putCustomersCustomerIdAddressHandler,
  getCustomersCustomerIdCategoriesHandler,
  putCustomersCustomerIdCategoriesHandler,
  getCustomersCustomerIdContactHandler,
  putCustomersCustomerIdContactHandler,
  getCustomersCustomerIdCorrespondenceAddressHandler,
  putCustomersCustomerIdCorrespondenceAddressHandler,
  getCustomersCustomerIdCustomFieldsHandler,
  putCustomersCustomerIdCustomFieldsHandler,
  getCustomersCustomerIdCustomFieldsCustomFieldKeyHandler,
  putCustomersCustomerIdCustomFieldsCustomFieldKeyHandler,
  getCustomersCustomerIdIndustriesHandler,
  putCustomersCustomerIdIndustriesHandler,
} from '../routes'

export const customersHandler = new Hono()
  .get(
    '/customers',
    getCustomersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers',
    postCustomersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/ids',
    getCustomersIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/persons',
    postCustomersPersonsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customers/persons/accessToken',
    postCustomersPersonsAccessTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/persons/ids',
    getCustomersPersonsIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/persons/:personId',
    getCustomersPersonsPersonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/customers/persons/:personId',
    putCustomersPersonsPersonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/customers/persons/:personId',
    deleteCustomersPersonsPersonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/persons/:personId/contact',
    getCustomersPersonsPersonIdContactHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/customers/persons/:personId/contact',
    putCustomersPersonsPersonIdContactHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/persons/:personId/customFields',
    getCustomersPersonsPersonIdCustomFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/customers/persons/:personId/customFields',
    putCustomersPersonsPersonIdCustomFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/customers/priceLists/:priceListId',
    deleteCustomersPriceListsPriceListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customerId',
    getCustomersCustomerIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/customers/:customerId',
    putCustomersCustomerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/customers/:customerId',
    deleteCustomersCustomerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customerId/address',
    getCustomersCustomerIdAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/customers/:customerId/address',
    putCustomersCustomerIdAddressHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customerId/categories',
    getCustomersCustomerIdCategoriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/customers/:customerId/categories',
    putCustomersCustomerIdCategoriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customerId/contact',
    getCustomersCustomerIdContactHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/customers/:customerId/contact',
    putCustomersCustomerIdContactHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customerId/correspondenceAddress',
    getCustomersCustomerIdCorrespondenceAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/customers/:customerId/correspondenceAddress',
    putCustomersCustomerIdCorrespondenceAddressHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customerId/customFields',
    getCustomersCustomerIdCustomFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/customers/:customerId/customFields',
    putCustomersCustomerIdCustomFieldsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customerId/customFields/:customFieldKey',
    getCustomersCustomerIdCustomFieldsCustomFieldKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/customers/:customerId/customFields/:customFieldKey',
    putCustomersCustomerIdCustomFieldsCustomFieldKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customers/:customerId/industries',
    getCustomersCustomerIdIndustriesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/customers/:customerId/industries',
    putCustomersCustomerIdIndustriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
