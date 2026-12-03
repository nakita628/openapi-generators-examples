import { Hono } from 'hono'
import {
  getCamActivityHandler,
  getCamInstanceIdHandler,
  getCamInstancesHandler,
  getCamModelHandler,
  getCamModelContributorsHandler,
  getCamModelPropertiesHandler,
  getCamModelPropertyValuesHandler,
  getCamModelQueryHandler,
  getCamModelIdHandler,
  getCamPhysicalInteractionHandler,
} from '../routes'

export const camHandler = new Hono()
  .get(
    '/cam/activity',
    getCamActivityHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cam/instance/:id',
    getCamInstanceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cam/instances',
    getCamInstancesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cam/model',
    getCamModelHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cam/model/contributors',
    getCamModelContributorsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cam/model/properties',
    getCamModelPropertiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cam/model/property_values',
    getCamModelPropertyValuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cam/model/query',
    getCamModelQueryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cam/model/:id',
    getCamModelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cam/physical_interaction',
    getCamPhysicalInteractionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
