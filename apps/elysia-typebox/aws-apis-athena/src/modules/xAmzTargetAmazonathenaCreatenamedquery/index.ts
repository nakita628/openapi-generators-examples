import { Elysia } from 'elysia'
import {
  CreateNamedQueryInputSchema,
  CreateNamedQueryOutputSchema,
  DatabaseStringSchema,
  DescriptionStringSchema,
  IdempotencyTokenSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  NameStringSchema,
  NamedQueryIdSchema,
  QueryStringSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaCreatenamedqueryModel } from './model'

export const xAmzTargetAmazonathenaCreatenamedquery = new Elysia()
  .model({
    CreateNamedQueryInput: CreateNamedQueryInputSchema,
    CreateNamedQueryOutput: CreateNamedQueryOutputSchema,
    DatabaseString: DatabaseStringSchema,
    DescriptionString: DescriptionStringSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NameString: NameStringSchema,
    NamedQueryId: NamedQueryIdSchema,
    QueryString: QueryStringSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.CreateNamedQuery', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaCreatenamedqueryModel.CreateNamedQueryHeaders,
    body: 'CreateNamedQueryInput',
    response: {
      200: 'CreateNamedQueryOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a named query in the specified workgroup. Requires that you have access to the workgroup.</p> <p>For code samples using the Amazon Web Services SDK for Java, see <a href="http://docs.aws.amazon.com/athena/latest/ug/code-samples.html">Examples and Code Samples</a> in the <i>Amazon Athena User Guide</i>.</p>',
      operationId: 'CreateNamedQuery',
    },
  })
