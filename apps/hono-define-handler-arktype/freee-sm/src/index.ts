import { Hono } from 'hono'
import {
  advanceReceiptsHandler,
  businessesHandler,
  costBudgetsHandler,
  deliveriesHandler,
  masterHandler,
  otherCostsHandler,
  periodicSalesHandler,
  procurementsHandler,
  purchaseOrdersHandler,
  quotationsHandler,
  salesHandler,
  salesOrdersHandler,
  salesSchedulesHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', advanceReceiptsHandler)
  .route('/', businessesHandler)
  .route('/', costBudgetsHandler)
  .route('/', deliveriesHandler)
  .route('/', masterHandler)
  .route('/', otherCostsHandler)
  .route('/', periodicSalesHandler)
  .route('/', procurementsHandler)
  .route('/', purchaseOrdersHandler)
  .route('/', quotationsHandler)
  .route('/', salesHandler)
  .route('/', salesOrdersHandler)
  .route('/', salesSchedulesHandler)

export default app
