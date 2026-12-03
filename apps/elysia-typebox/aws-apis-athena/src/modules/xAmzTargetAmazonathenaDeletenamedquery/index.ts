import { Elysia } from 'elysia'
import {
  DeleteNamedQueryInputSchema,
  DeleteNamedQueryOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  NamedQueryIdSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaDeletenamedqueryModel } from './model'

export const xAmzTargetAmazonathenaDeletenamedquery = new Elysia()
  .model({
    DeleteNamedQueryInput: DeleteNamedQueryInputSchema,
    DeleteNamedQueryOutput: DeleteNamedQueryOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NamedQueryId: NamedQueryIdSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.DeleteNamedQuery', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaDeletenamedqueryModel.DeleteNamedQueryHeaders,
    body: 'DeleteNamedQueryInput',
    response: {
      200: 'DeleteNamedQueryOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the named query if you have access to the workgroup in which the query was saved.</p> <p>For code samples using the Amazon Web Services SDK for Java, see <a href="http://docs.aws.amazon.com/athena/latest/ug/code-samples.html">Examples and Code Samples</a> in the <i>Amazon Athena User Guide</i>.</p>',
      operationId: 'DeleteNamedQuery',
    },
  })
