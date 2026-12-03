import { Hono } from 'hono'
import {
  getSipMediaApplicationsHandler,
  postSipMediaApplicationsHandler,
  postSipMediaApplicationsSipMediaApplicationIdCallsHandler,
  getSipMediaApplicationsSipMediaApplicationIdHandler,
  putSipMediaApplicationsSipMediaApplicationIdHandler,
  deleteSipMediaApplicationsSipMediaApplicationIdHandler,
  getSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationHandler,
  putSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationHandler,
  postSipMediaApplicationsSipMediaApplicationIdCallsTransactionIdHandler,
} from '../routes'

export const sipMediaApplicationsHandler = new Hono()
  .get(
    '/sip-media-applications',
    getSipMediaApplicationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sip-media-applications',
    postSipMediaApplicationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/sip-media-applications/:sipMediaApplicationId/calls',
    postSipMediaApplicationsSipMediaApplicationIdCallsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/sip-media-applications/:sipMediaApplicationId',
    getSipMediaApplicationsSipMediaApplicationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/sip-media-applications/:sipMediaApplicationId',
    putSipMediaApplicationsSipMediaApplicationIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/sip-media-applications/:sipMediaApplicationId',
    deleteSipMediaApplicationsSipMediaApplicationIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sip-media-applications/:sipMediaApplicationId/logging-configuration',
    getSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/sip-media-applications/:sipMediaApplicationId/logging-configuration',
    putSipMediaApplicationsSipMediaApplicationIdLoggingConfigurationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/sip-media-applications/:sipMediaApplicationId/calls/:transactionId',
    postSipMediaApplicationsSipMediaApplicationIdCallsTransactionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
