import { Elysia } from 'elysia'
import {
  InvalidFieldSchema,
  PaginationSchema,
  ProblemSchema,
  StatutoryDeductionSchema,
  StatutoryDeductionCategorySchema,
  StatutoryDeductionObjectSchema,
  StatutoryDeductionsSchema,
} from '../../components/schemas'
import { StatutorydeductionsModel } from './model'

export const statutorydeductions = new Elysia()
  .model({
    InvalidField: InvalidFieldSchema,
    Pagination: PaginationSchema,
    Problem: ProblemSchema,
    StatutoryDeduction: StatutoryDeductionSchema,
    StatutoryDeductionCategory: StatutoryDeductionCategorySchema,
    StatutoryDeductionObject: StatutoryDeductionObjectSchema,
    StatutoryDeductions: StatutoryDeductionsSchema,
  })
  .get('/StatutoryDeductions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: StatutorydeductionsModel.getStatutoryDeductionsQuery,
    headers: StatutorydeductionsModel.getStatutoryDeductionsHeaders,
    response: { 200: 'StatutoryDeductions' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves statutory deductions',
      operationId: 'getStatutoryDeductions',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
  .get('/StatutoryDeductions/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: StatutorydeductionsModel.getStatutoryDeductionParams,
    headers: StatutorydeductionsModel.getStatutoryDeductionHeaders,
    response: { 200: 'StatutoryDeductionObject' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves a specific statutory deduction by using a unique statutory deductions id',
      operationId: 'getStatutoryDeduction',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
