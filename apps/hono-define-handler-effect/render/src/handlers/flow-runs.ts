import { Hono } from 'hono'
import {
  getFlowRunsHandler,
  postFlowRunsHandler,
  getFlowRunsFlowRunIdHandler,
  deleteFlowRunsFlowRunIdHandler,
  postFlowRunsFlowRunIdSignalsChannelNameHandler,
  getFlowRunsFlowRunIdStepsHandler,
  getFlowRunsFlowRunIdStepsStepSeqHandler,
  getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptHandler,
} from '../routes'

export const flowRunsHandler = new Hono()
  .get(
    '/flow-runs',
    getFlowRunsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/flow-runs',
    postFlowRunsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flow-runs/:flowRunId',
    getFlowRunsFlowRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/flow-runs/:flowRunId',
    deleteFlowRunsFlowRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/flow-runs/:flowRunId/signals/:channelName',
    postFlowRunsFlowRunIdSignalsChannelNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flow-runs/:flowRunId/steps',
    getFlowRunsFlowRunIdStepsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flow-runs/:flowRunId/steps/:stepSeq',
    getFlowRunsFlowRunIdStepsStepSeqHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/flow-runs/:flowRunId/steps/:stepSeq/attempts/:attempt',
    getFlowRunsFlowRunIdStepsStepSeqAttemptsAttemptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
