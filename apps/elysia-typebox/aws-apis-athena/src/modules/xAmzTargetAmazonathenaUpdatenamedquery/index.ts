import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  NameStringSchema,
  NamedQueryDescriptionStringSchema,
  NamedQueryIdSchema,
  QueryStringSchema,
  UpdateNamedQueryInputSchema,
  UpdateNamedQueryOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaUpdatenamedqueryModel } from './model'

export const xAmzTargetAmazonathenaUpdatenamedquery = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NameString: NameStringSchema,
    NamedQueryDescriptionString: NamedQueryDescriptionStringSchema,
    NamedQueryId: NamedQueryIdSchema,
    QueryString: QueryStringSchema,
    UpdateNamedQueryInput: UpdateNamedQueryInputSchema,
    UpdateNamedQueryOutput: UpdateNamedQueryOutputSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.UpdateNamedQuery', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaUpdatenamedqueryModel.UpdateNamedQueryHeaders,
    body: 'UpdateNamedQueryInput',
    response: {
      200: 'UpdateNamedQueryOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Updates a <a>NamedQuery</a> object. The database or workgroup cannot be updated.',
      operationId: 'UpdateNamedQuery',
    },
  })
