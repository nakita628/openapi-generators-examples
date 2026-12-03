import { Elysia } from 'elysia'
import {
  InvalidFieldSchema,
  PaginationSchema,
  ProblemSchema,
  ReimbursementSchema,
  ReimbursementObjectSchema,
  ReimbursementsSchema,
} from '../../components/schemas'
import { ReimbursementsModel } from './model'

export const reimbursements = new Elysia()
  .model({
    InvalidField: InvalidFieldSchema,
    Pagination: PaginationSchema,
    Problem: ProblemSchema,
    Reimbursement: ReimbursementSchema,
    ReimbursementObject: ReimbursementObjectSchema,
    Reimbursements: ReimbursementsSchema,
  })
  .get('/Reimbursements', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReimbursementsModel.getReimbursementsQuery,
    headers: ReimbursementsModel.getReimbursementsHeaders,
    response: { 200: 'Reimbursements' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves reimbursements',
      operationId: 'getReimbursements',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
  .post('/Reimbursements', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ReimbursementsModel.createReimbursementHeaders,
    body: 'Reimbursement',
    response: { 200: 'ReimbursementObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Creates a new reimbursement',
      operationId: 'createReimbursement',
      security: [{ OAuth2: ['payroll.settings'] }],
    },
  })
  .get('/Reimbursements/:ReimbursementID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReimbursementsModel.getReimbursementParams,
    headers: ReimbursementsModel.getReimbursementHeaders,
    response: { 200: 'ReimbursementObject' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves a specific reimbursement by using a unique reimbursement ID',
      operationId: 'getReimbursement',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
