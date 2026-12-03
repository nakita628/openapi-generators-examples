import { Hono } from 'hono'
import {
  getEtfsHandler,
  getEtfsFamilyHandler,
  getEtfsListHandler,
  getEtfsTypeHandler,
  getEtfsWorldHandler,
  getEtfsWorldCompositionHandler,
  getEtfsWorldPerformanceHandler,
  getEtfsWorldRiskHandler,
  getEtfsWorldSummaryHandler,
} from '../routes'

export const etfsHandler = new Hono()
  .get(
    '/etfs',
    getEtfsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/etfs/family',
    getEtfsFamilyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/etfs/list',
    getEtfsListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/etfs/type',
    getEtfsTypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/etfs/world',
    getEtfsWorldHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/etfs/world/composition',
    getEtfsWorldCompositionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/etfs/world/performance',
    getEtfsWorldPerformanceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/etfs/world/risk',
    getEtfsWorldRiskHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/etfs/world/summary',
    getEtfsWorldSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
