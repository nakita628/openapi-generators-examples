import { Hono } from 'hono'
import {
  abortHandler,
  adminHandler,
  balanceinquiryHandler,
  cardacquisitionHandler,
  diagnosisHandler,
  displayHandler,
  enableserviceHandler,
  gettotalsHandler,
  inputHandler,
  loginHandler,
  logoutHandler,
  paymentHandler,
  printHandler,
  reconciliationHandler,
  reversalHandler,
  storedvalueHandler,
  transactionstatusHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', abortHandler)
  .route('/', adminHandler)
  .route('/', balanceinquiryHandler)
  .route('/', cardacquisitionHandler)
  .route('/', diagnosisHandler)
  .route('/', displayHandler)
  .route('/', enableserviceHandler)
  .route('/', gettotalsHandler)
  .route('/', inputHandler)
  .route('/', loginHandler)
  .route('/', logoutHandler)
  .route('/', paymentHandler)
  .route('/', printHandler)
  .route('/', reconciliationHandler)
  .route('/', reversalHandler)
  .route('/', storedvalueHandler)
  .route('/', transactionstatusHandler)

export default app
