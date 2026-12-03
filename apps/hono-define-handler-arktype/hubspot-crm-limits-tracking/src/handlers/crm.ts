import { Hono } from 'hono'
import {
  getCrmLimits202609AssociationsLabelsHandler,
  getCrmLimits202609AssociationsRecordsFromHandler,
  getCrmLimits202609AssociationsRecordsFromObjectTypeIdToHandler,
  getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdHandler,
  getCrmLimits202609CalculatedPropertiesHandler,
  getCrmLimits202609CustomObjectTypesHandler,
  getCrmLimits202609CustomPropertiesHandler,
  getCrmLimits202609PipelinesHandler,
  getCrmLimits202609RecordsHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/limits/2026-09/associations/labels',
    getCrmLimits202609AssociationsLabelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/limits/2026-09/associations/records/from',
    getCrmLimits202609AssociationsRecordsFromHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/limits/2026-09/associations/records/:fromObjectTypeId/to',
    getCrmLimits202609AssociationsRecordsFromObjectTypeIdToHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/limits/2026-09/associations/records/:fromObjectTypeId/:toObjectTypeId',
    getCrmLimits202609AssociationsRecordsFromObjectTypeIdToObjectTypeIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/crm/limits/2026-09/calculated-properties',
    getCrmLimits202609CalculatedPropertiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/limits/2026-09/custom-object-types',
    getCrmLimits202609CustomObjectTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/limits/2026-09/custom-properties',
    getCrmLimits202609CustomPropertiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/limits/2026-09/pipelines',
    getCrmLimits202609PipelinesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/limits/2026-09/records',
    getCrmLimits202609RecordsHandler(async (c) => { throw new Error('Not implemented') }),
  )
