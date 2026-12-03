import { Hono } from 'hono'
import {
  getObservabilityScorecardIdHandler,
  deleteObservabilityScorecardIdHandler,
  patchObservabilityScorecardIdHandler,
  getObservabilityScorecardHandler,
  postObservabilityScorecardHandler,
} from '../routes'

export const observabilityHandler = new Hono()
  .get(
    '/observability/scorecard/:id',
    getObservabilityScorecardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/observability/scorecard/:id',
    deleteObservabilityScorecardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/observability/scorecard/:id',
    patchObservabilityScorecardIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/observability/scorecard',
    getObservabilityScorecardHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/observability/scorecard',
    postObservabilityScorecardHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
