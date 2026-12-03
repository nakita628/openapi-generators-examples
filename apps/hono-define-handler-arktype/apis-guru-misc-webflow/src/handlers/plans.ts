import { Hono } from 'hono'
import {
  getPlansHandler,
  optionsPlansHandler,
  getPlansPlanIdHandler,
  optionsPlansPlanIdHandler,
} from '../routes'

export const plansHandler = new Hono()
  .get(
    '/plans',
    getPlansHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/plans',
    optionsPlansHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/plans/:planId',
    getPlansPlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/plans/:planId',
    optionsPlansPlanIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
