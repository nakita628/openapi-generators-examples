import { Hono } from 'hono'
import {
  getProvidersIdsHandler,
  getProvidersPersonsIdsHandler,
  getProvidersPersonsPersonIdHandler,
  deleteProvidersPersonsPersonIdHandler,
  getProvidersPersonsPersonIdContactHandler,
  getProvidersPersonsPersonIdCustomFieldsHandler,
  postProvidersPersonsPersonIdNotificationInvitationHandler,
  deleteProvidersPriceListsPriceListIdHandler,
  getProvidersProviderIdHandler,
  deleteProvidersProviderIdHandler,
  getProvidersProviderIdAddressHandler,
  getProvidersProviderIdCompetenciesHandler,
  getProvidersProviderIdContactHandler,
  getProvidersProviderIdCorrespondenceAddressHandler,
  getProvidersProviderIdCustomFieldsHandler,
  postProvidersProviderIdNotificationInvitationHandler,
} from '../routes'

export const providersHandler = new Hono()
  .get(
    '/providers/ids',
    getProvidersIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/persons/ids',
    getProvidersPersonsIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/persons/:personId',
    getProvidersPersonsPersonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/persons/:personId',
    deleteProvidersPersonsPersonIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/persons/:personId/contact',
    getProvidersPersonsPersonIdContactHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/persons/:personId/customFields',
    getProvidersPersonsPersonIdCustomFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/persons/:personId/notification/invitation',
    postProvidersPersonsPersonIdNotificationInvitationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/priceLists/:priceListId',
    deleteProvidersPriceListsPriceListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/:providerId',
    getProvidersProviderIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providers/:providerId',
    deleteProvidersProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/:providerId/address',
    getProvidersProviderIdAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/:providerId/competencies',
    getProvidersProviderIdCompetenciesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/:providerId/contact',
    getProvidersProviderIdContactHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/:providerId/correspondenceAddress',
    getProvidersProviderIdCorrespondenceAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providers/:providerId/customFields',
    getProvidersProviderIdCustomFieldsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/providers/:providerId/notification/invitation',
    postProvidersProviderIdNotificationInvitationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
