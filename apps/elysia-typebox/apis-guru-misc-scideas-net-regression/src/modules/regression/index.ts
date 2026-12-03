import { Elysia } from 'elysia'
import {
  ErrorSchema,
  InlineResponse200Schema,
  RegressionApiBodySchema,
  ResultSchema,
  ResultCallsSchema,
  ResultStandardizedCoefficientsSchema,
} from '../../components/schemas'
import { RegressionModel } from './model'

export const regression = new Elysia()
  .model({
    Error: ErrorSchema,
    InlineResponse200: InlineResponse200Schema,
    RegressionApiBody: RegressionApiBodySchema,
    Result: ResultSchema,
    ResultCalls: ResultCallsSchema,
    ResultStandardizedCoefficients: ResultStandardizedCoefficientsSchema,
  })
  .post('/regression/api', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RegressionApiBody',
    response: { 200: 'InlineResponse200' },
    detail: { tags: [], summary: 'Returns regression analysis.', operationId: 'postRegressionApi' },
  })
