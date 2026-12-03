import { Hono } from 'hono'
import {
  benefitsHandler,
  deductionsHandler,
  earningsOrdersHandler,
  earningsRatesHandler,
  employeesHandler,
  leaveTypesHandler,
  payRunCalendarsHandler,
  payRunsHandler,
  payslipsHandler,
  reimbursementsHandler,
  settingsHandler,
  statutoryLeavesHandler,
  timesheetsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', benefitsHandler)
  .route('/', deductionsHandler)
  .route('/', earningsOrdersHandler)
  .route('/', earningsRatesHandler)
  .route('/', employeesHandler)
  .route('/', leaveTypesHandler)
  .route('/', payRunCalendarsHandler)
  .route('/', payRunsHandler)
  .route('/', payslipsHandler)
  .route('/', reimbursementsHandler)
  .route('/', settingsHandler)
  .route('/', statutoryLeavesHandler)
  .route('/', timesheetsHandler)

export default app
