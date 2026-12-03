import { Hono } from 'hono'
import {
  operationCancelJobActionCancelJobHandler,
  operationCreateJobActionCreateJobHandler,
  operationGetShippingLabelActionGetShippingLabelHandler,
  operationGetStatusActionGetStatusHandler,
  operationListJobsActionListJobsHandler,
  operationUpdateJobActionUpdateJobHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', operationCancelJobActionCancelJobHandler)
  .route('/', operationCreateJobActionCreateJobHandler)
  .route('/', operationGetShippingLabelActionGetShippingLabelHandler)
  .route('/', operationGetStatusActionGetStatusHandler)
  .route('/', operationListJobsActionListJobsHandler)
  .route('/', operationUpdateJobActionUpdateJobHandler)

export default app
