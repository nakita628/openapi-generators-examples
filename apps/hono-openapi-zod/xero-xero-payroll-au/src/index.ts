import { Hono } from 'hono'
import {
  employeesHandler,
  leaveApplicationsHandler,
  payItemsHandler,
  payRunsHandler,
  payrollCalendarsHandler,
  payslipHandler,
  settingsHandler,
  superfundProductsHandler,
  superfundsHandler,
  timesheetsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', employeesHandler)
  .route('/', leaveApplicationsHandler)
  .route('/', payItemsHandler)
  .route('/', payRunsHandler)
  .route('/', payrollCalendarsHandler)
  .route('/', payslipHandler)
  .route('/', settingsHandler)
  .route('/', superfundProductsHandler)
  .route('/', superfundsHandler)
  .route('/', timesheetsHandler)

export default app
