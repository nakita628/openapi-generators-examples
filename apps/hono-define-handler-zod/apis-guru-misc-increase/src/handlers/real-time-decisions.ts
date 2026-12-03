import { Hono } from 'hono'
import {
  getRealTimeDecisionsRealTimeDecisionIdHandler,
  postRealTimeDecisionsRealTimeDecisionIdActionHandler,
} from '../routes'

export const realTimeDecisionsHandler = new Hono()
  .get(
    '/real_time_decisions/:real_time_decision_id',
    getRealTimeDecisionsRealTimeDecisionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/real_time_decisions/:real_time_decision_id/action',
    postRealTimeDecisionsRealTimeDecisionIdActionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
