import { Hono } from 'hono'
import {
  getMasterBusinessPhasesHandler,
  getMasterSalesProgressionsHandler,
  getMasterItemsHandler,
  getMasterDealLineTypesHandler,
  getMasterEmployeesHandler,
  getMasterMembersHandler,
  getMasterCustomFieldsBusinessDefinitionsHandler,
} from '../routes'

export const masterHandler = new Hono()
  .get(
    '/master/business_phases',
    getMasterBusinessPhasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/master/sales_progressions',
    getMasterSalesProgressionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/master/items',
    getMasterItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/master/deal_line_types',
    getMasterDealLineTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/master/employees',
    getMasterEmployeesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/master/members',
    getMasterMembersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/master/custom_fields/business/definitions',
    getMasterCustomFieldsBusinessDefinitionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
