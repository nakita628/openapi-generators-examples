import { Hono } from 'hono'
import {
  getServiceOfferingsHandler,
  getServiceOfferingsIdHandler,
  postServiceOfferingsIdAppliedInventoriesTagsHandler,
  postServiceOfferingsIdOrderHandler,
  getServiceOfferingsIdServiceInstancesHandler,
  getServiceOfferingsIdServiceOfferingNodesHandler,
  getServiceOfferingsIdServicePlansHandler,
} from '../routes'

export const serviceOfferingsHandler = new Hono()
  .get(
    '/service_offerings',
    getServiceOfferingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service_offerings/:id',
    getServiceOfferingsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/service_offerings/:id/applied_inventories_tags',
    postServiceOfferingsIdAppliedInventoriesTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/service_offerings/:id/order',
    postServiceOfferingsIdOrderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service_offerings/:id/service_instances',
    getServiceOfferingsIdServiceInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service_offerings/:id/service_offering_nodes',
    getServiceOfferingsIdServiceOfferingNodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/service_offerings/:id/service_plans',
    getServiceOfferingsIdServicePlansHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
