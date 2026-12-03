import { Elysia, t } from 'elysia'
import {
  APIExceptionSchema,
  AllowanceCategorySchema,
  AllowanceTypeSchema,
  DeductionTypeSchema,
  EarningsRateSchema,
  EarningsTypeSchema,
  EmploymentTerminationPaymentTypeSchema,
  LeaveCategoryCodeSchema,
  LeaveTypeSchema,
  PayItemSchema,
  PayItemsSchema,
  RateTypeSchema,
  ReimbursementTypeSchema,
} from '../../components/schemas'
import { PayitemsModel } from './model'

export const payitems = new Elysia()
  .model({
    APIException: APIExceptionSchema,
    AllowanceCategory: AllowanceCategorySchema,
    AllowanceType: AllowanceTypeSchema,
    DeductionType: DeductionTypeSchema,
    EarningsRate: EarningsRateSchema,
    EarningsType: EarningsTypeSchema,
    EmploymentTerminationPaymentType: EmploymentTerminationPaymentTypeSchema,
    LeaveCategoryCode: LeaveCategoryCodeSchema,
    LeaveType: LeaveTypeSchema,
    PayItem: PayItemSchema,
    PayItems: PayItemsSchema,
    RateType: RateTypeSchema,
    ReimbursementType: ReimbursementTypeSchema,
  })
  .get('/PayItems', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PayitemsModel.getPayItemsQuery,
    headers: PayitemsModel.getPayItemsHeaders,
    response: { 200: 'PayItems', 400: 'APIException' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Retrieves pay items',
      operationId: 'getPayItems',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
  .post('/PayItems', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PayitemsModel.createPayItemHeaders,
    body: 'PayItem',
    response: { 200: 'PayItems', 400: t.Void() },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Creates a pay item',
      operationId: 'createPayItem',
      security: [{ OAuth2: ['payroll.settings'] }],
    },
  })
