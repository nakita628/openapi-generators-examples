import { Elysia } from 'elysia'
import {
  EmployeeStatutoryLeaveSummarySchema,
  EmployeeStatutoryLeavesSummariesSchema,
  EmployeeStatutorySickLeaveSchema,
  EmployeeStatutorySickLeaveObjectSchema,
  InvalidFieldSchema,
  PaginationSchema,
  ProblemSchema,
} from '../../components/schemas'
import { StatutoryleavesModel } from './model'

export const statutoryleaves = new Elysia()
  .model({
    EmployeeStatutoryLeaveSummary: EmployeeStatutoryLeaveSummarySchema,
    EmployeeStatutoryLeavesSummaries: EmployeeStatutoryLeavesSummariesSchema,
    EmployeeStatutorySickLeave: EmployeeStatutorySickLeaveSchema,
    EmployeeStatutorySickLeaveObject: EmployeeStatutorySickLeaveObjectSchema,
    InvalidField: InvalidFieldSchema,
    Pagination: PaginationSchema,
    Problem: ProblemSchema,
  })
  .get('/StatutoryLeaves/Summary/:EmployeeID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: StatutoryleavesModel.getStatutoryLeaveSummaryParams,
    query: StatutoryleavesModel.getStatutoryLeaveSummaryQuery,
    headers: StatutoryleavesModel.getStatutoryLeaveSummaryHeaders,
    response: { 200: 'EmployeeStatutoryLeavesSummaries' },
    detail: {
      tags: ['PayrollUk'],
      summary:
        "Retrieves a specific employee's summary of statutory leaves using a unique employee ID",
      operationId: 'getStatutoryLeaveSummary',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
  .post('/StatutoryLeaves/Sick', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: StatutoryleavesModel.createEmployeeStatutorySickLeaveHeaders,
    body: 'EmployeeStatutorySickLeave',
    response: { 200: 'EmployeeStatutorySickLeaveObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Creates statutory sick leave records',
      operationId: 'createEmployeeStatutorySickLeave',
      security: [{ OAuth2: ['payroll.settings'] }],
    },
  })
  .get('/StatutoryLeaves/Sick/:StatutorySickLeaveID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StatutoryleavesModel.getEmployeeStatutorySickLeaveParams,
    headers: StatutoryleavesModel.getEmployeeStatutorySickLeaveHeaders,
    response: { 200: 'EmployeeStatutorySickLeaveObject' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Retrieves a statutory sick leave for an employee',
      operationId: 'getEmployeeStatutorySickLeave',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
