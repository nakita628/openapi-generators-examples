import { Elysia } from 'elysia'
import {
  DatabaseStringSchema,
  DescriptionStringSchema,
  GetNamedQueryInputSchema,
  GetNamedQueryOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  NameStringSchema,
  NamedQuerySchema,
  NamedQueryIdSchema,
  QueryStringSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaGetnamedqueryModel } from './model'

export const xAmzTargetAmazonathenaGetnamedquery = new Elysia()
  .model({
    DatabaseString: DatabaseStringSchema,
    DescriptionString: DescriptionStringSchema,
    GetNamedQueryInput: GetNamedQueryInputSchema,
    GetNamedQueryOutput: GetNamedQueryOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NameString: NameStringSchema,
    NamedQuery: NamedQuerySchema,
    NamedQueryId: NamedQueryIdSchema,
    QueryString: QueryStringSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.GetNamedQuery', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaGetnamedqueryModel.GetNamedQueryHeaders,
    body: 'GetNamedQueryInput',
    response: {
      200: 'GetNamedQueryOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about a single query. Requires that you have access to the workgroup in which the query was saved.',
      operationId: 'GetNamedQuery',
    },
  })
