import { Hono } from 'hono'
import {
  putDetectMitigationactionsTasksTaskIdCancelHandler,
  getDetectMitigationactionsTasksTaskIdHandler,
  putDetectMitigationactionsTasksTaskIdHandler,
  getDetectMitigationactionsExecutionsHandler,
  getDetectMitigationactionsTasksStartTimeEndTimeHandler,
} from '../routes'

export const detectHandler = new Hono()
  .put(
    '/detect/mitigationactions/tasks/:taskId/cancel',
    putDetectMitigationactionsTasksTaskIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detect/mitigationactions/tasks/:taskId',
    getDetectMitigationactionsTasksTaskIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/detect/mitigationactions/tasks/:taskId',
    putDetectMitigationactionsTasksTaskIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detect/mitigationactions/executions',
    getDetectMitigationactionsExecutionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/detect/mitigationactions/tasks#startTime&endTime',
    getDetectMitigationactionsTasksStartTimeEndTimeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
