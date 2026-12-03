import { Elysia } from 'elysia'
import {
  InvalidNextTokenExceptionSchema,
  ListTargetsFilterSchema,
  ListTargetsFilterNameSchema,
  ListTargetsFilterValueSchema,
  ListTargetsResultSchema,
  NextTokenSchema,
  TargetAddressSchema,
  TargetStatusSchema,
  TargetSummarySchema,
  TargetTypeSchema,
  TargetsBatchSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListtargetsModel } from './model'

export const listtargets = new Elysia()
  .model({
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListTargetsFilter: ListTargetsFilterSchema,
    ListTargetsFilterName: ListTargetsFilterNameSchema,
    ListTargetsFilterValue: ListTargetsFilterValueSchema,
    ListTargetsResult: ListTargetsResultSchema,
    NextToken: NextTokenSchema,
    TargetAddress: TargetAddressSchema,
    TargetStatus: TargetStatusSchema,
    TargetSummary: TargetSummarySchema,
    TargetType: TargetTypeSchema,
    TargetsBatch: TargetsBatchSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/listTargets', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListtargetsModel.ListTargetsQuery,
    headers: ListtargetsModel.ListTargetsHeaders,
    body: ListtargetsModel.ListTargetsBody,
    response: {
      200: 'ListTargetsResult',
      480: 'InvalidNextTokenException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of the notification rule targets for an Amazon Web Services account.',
      operationId: 'ListTargets',
    },
  })
