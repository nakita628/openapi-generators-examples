import { Elysia } from 'elysia'
import {
  EarningsOrderSchema,
  EarningsOrderObjectSchema,
  EarningsOrdersSchema,
  InvalidFieldSchema,
  PaginationSchema,
  ProblemSchema,
  StatutoryDeductionCategorySchema,
} from '../../components/schemas'
import { EarningsordersModel } from './model'

export const earningsorders = new Elysia()
  .model({
    EarningsOrder: EarningsOrderSchema,
    EarningsOrderObject: EarningsOrderObjectSchema,
    EarningsOrders: EarningsOrdersSchema,
    InvalidField: InvalidFieldSchema,
    Pagination: PaginationSchema,
    Problem: ProblemSchema,
    StatutoryDeductionCategory: StatutoryDeductionCategorySchema,
  })
  .get('/EarningsOrders', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EarningsordersModel.getEarningsOrdersQuery,
    headers: EarningsordersModel.getEarningsOrdersHeaders,
    response: { 200: 'EarningsOrders' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Retrieves earnings orders',
      operationId: 'getEarningsOrders',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
  .get('/EarningsOrders/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EarningsordersModel.getEarningsOrderParams,
    headers: EarningsordersModel.getEarningsOrderHeaders,
    response: { 200: 'EarningsOrderObject' },
    detail: {
      tags: ['PayrollUk'],
      summary: 'Retrieves a specific earnings orders by using a unique earnings orders id',
      operationId: 'getEarningsOrder',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
