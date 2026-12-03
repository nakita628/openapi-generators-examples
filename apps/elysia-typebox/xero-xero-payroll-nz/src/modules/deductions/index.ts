import { Elysia } from 'elysia'
import {
  DeductionSchema,
  DeductionObjectSchema,
  DeductionsSchema,
  InvalidFieldSchema,
  PaginationSchema,
  ProblemSchema,
} from '../../components/schemas'
import { DeductionsModel } from './model'

export const deductions = new Elysia()
  .model({
    Deduction: DeductionSchema,
    DeductionObject: DeductionObjectSchema,
    Deductions: DeductionsSchema,
    InvalidField: InvalidFieldSchema,
    Pagination: PaginationSchema,
    Problem: ProblemSchema,
  })
  .get('/Deductions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DeductionsModel.getDeductionsQuery,
    headers: DeductionsModel.getDeductionsHeaders,
    response: { 200: 'Deductions' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves deductions for a specific employee',
      operationId: 'getDeductions',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
  .post('/Deductions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeductionsModel.createDeductionHeaders,
    body: 'Deduction',
    response: { 200: 'DeductionObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Creates a new deduction for a specific employee',
      operationId: 'createDeduction',
      security: [{ OAuth2: ['payroll.settings'] }],
    },
  })
  .get('/Deductions/:deductionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DeductionsModel.getDeductionParams,
    headers: DeductionsModel.getDeductionHeaders,
    response: { 200: 'DeductionObject' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves a single deduction by using a unique deduction ID',
      operationId: 'getDeduction',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
