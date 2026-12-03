import { Hono } from 'hono'
import {
  deductionsHandler,
  earningsRatesHandler,
  employeesHandler,
  leaveTypesHandler,
  payRunCalendarsHandler,
  payRunsHandler,
  paySlipsHandler,
  reimbursementsHandler,
  settingsHandler,
  statutoryDeductionsHandler,
  superannuationsHandler,
  timesheetsHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', deductionsHandler)
  .route('/', earningsRatesHandler)
  .route('/', employeesHandler)
  .route('/', leaveTypesHandler)
  .route('/', payRunCalendarsHandler)
  .route('/', payRunsHandler)
  .route('/', paySlipsHandler)
  .route('/', reimbursementsHandler)
  .route('/', settingsHandler)
  .route('/', statutoryDeductionsHandler)
  .route('/', superannuationsHandler)
  .route('/', timesheetsHandler)

export default app
