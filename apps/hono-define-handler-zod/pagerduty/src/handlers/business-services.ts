import { Hono } from 'hono'
import {
  getBusinessServicesHandler,
  postBusinessServicesHandler,
  getBusinessServicesIdHandler,
  putBusinessServicesIdHandler,
  deleteBusinessServicesIdHandler,
  postBusinessServicesIdAccountSubscriptionHandler,
  deleteBusinessServicesIdAccountSubscriptionHandler,
  getBusinessServicesIdSubscribersHandler,
  postBusinessServicesIdSubscribersHandler,
  getBusinessServicesIdSupportingServicesImpactsHandler,
  postBusinessServicesIdUnsubscribeHandler,
  getBusinessServicesImpactorsHandler,
  getBusinessServicesImpactsHandler,
  getBusinessServicesPriorityThresholdsHandler,
  putBusinessServicesPriorityThresholdsHandler,
  deleteBusinessServicesPriorityThresholdsHandler,
} from '../routes'

export const businessServicesHandler = new Hono()
  .get(
    '/business_services',
    getBusinessServicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_services',
    postBusinessServicesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/business_services/:id',
    getBusinessServicesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/business_services/:id',
    putBusinessServicesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/business_services/:id',
    deleteBusinessServicesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_services/:id/account_subscription',
    postBusinessServicesIdAccountSubscriptionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/business_services/:id/account_subscription',
    deleteBusinessServicesIdAccountSubscriptionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/business_services/:id/subscribers',
    getBusinessServicesIdSubscribersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business_services/:id/subscribers',
    postBusinessServicesIdSubscribersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/business_services/:id/supporting_services/impacts',
    getBusinessServicesIdSupportingServicesImpactsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/business_services/:id/unsubscribe',
    postBusinessServicesIdUnsubscribeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/business_services/impactors',
    getBusinessServicesImpactorsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/business_services/impacts',
    getBusinessServicesImpactsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/business_services/priority_thresholds',
    getBusinessServicesPriorityThresholdsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/business_services/priority_thresholds',
    putBusinessServicesPriorityThresholdsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/business_services/priority_thresholds',
    deleteBusinessServicesPriorityThresholdsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
