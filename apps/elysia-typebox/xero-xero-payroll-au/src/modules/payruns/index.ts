import { Elysia, t } from 'elysia'
import {
  APIExceptionSchema,
  PayRunSchema,
  PayRunStatusSchema,
  PayRunsSchema,
  PayslipSummarySchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { PayrunsModel } from './model'

export const payruns = new Elysia()
  .model({
    APIException: APIExceptionSchema,
    PayRun: PayRunSchema,
    PayRunStatus: PayRunStatusSchema,
    PayRuns: PayRunsSchema,
    PayslipSummary: PayslipSummarySchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/PayRuns', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PayrunsModel.getPayRunsQuery,
    headers: PayrunsModel.getPayRunsHeaders,
    response: { 200: 'PayRuns', 400: 'APIException' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Retrieves pay runs',
      operationId: 'getPayRuns',
      security: [{ OAuth2: ['payroll.payruns', 'payroll.payruns.read'] }],
    },
  })
  .post('/PayRuns', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PayrunsModel.createPayRunHeaders,
    body: PayrunsModel.createPayRunBody,
    response: { 200: 'PayRuns', 400: t.Void() },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Creates a pay run',
      operationId: 'createPayRun',
      security: [{ OAuth2: ['payroll.payruns'] }],
    },
  })
  .get('/PayRuns/:PayRunID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PayrunsModel.getPayRunParams,
    headers: PayrunsModel.getPayRunHeaders,
    response: { 200: 'PayRuns' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Retrieves a pay run by using a unique pay run id',
      operationId: 'getPayRun',
      security: [{ OAuth2: ['payroll.payruns', 'payroll.payruns.read'] }],
    },
  })
  .post('/PayRuns/:PayRunID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: PayrunsModel.updatePayRunParams,
    headers: PayrunsModel.updatePayRunHeaders,
    body: PayrunsModel.updatePayRunBody,
    response: { 200: 'PayRuns' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Updates a pay run',
      description: 'Update properties on a single PayRun',
      operationId: 'updatePayRun',
      security: [{ OAuth2: ['payroll.payruns'] }],
    },
  })
