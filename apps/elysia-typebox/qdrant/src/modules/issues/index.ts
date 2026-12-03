import { Elysia, t } from 'elysia'
import {
  ErrorResponseSchema,
  HardwareUsageSchema,
  InferenceUsageSchema,
  ModelUsageSchema,
  UsageSchema,
} from '../../components/schemas'
import { IssuesModel } from './model'

export const issues = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    HardwareUsage: HardwareUsageSchema,
    InferenceUsage: InferenceUsageSchema,
    ModelUsage: ModelUsageSchema,
    Usage: UsageSchema,
  })
  .get('/issues', () => { throw new Error('Not implemented') }, {
    response: { 200: IssuesModel.get_issuesResponse200, '4XX': t.Void() },
    detail: {
      tags: ['Beta'],
      summary: 'Get issues',
      description: 'Get a report of performance issues and configuration suggestions',
      operationId: 'get_issues',
    },
  })
  .delete('/issues', () => { throw new Error('Not implemented') }, {
    response: {
      200: IssuesModel.clear_issuesResponse200,
      default: 'ErrorResponse',
      '4XX': 'ErrorResponse',
    },
    detail: {
      tags: ['Beta'],
      summary: 'Clear issues',
      description: 'Removes all issues reported so far',
      operationId: 'clear_issues',
    },
  })
