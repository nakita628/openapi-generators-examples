import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  DeleteSchemaRequestSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDeleteschemaModel } from './model'

export const xAmzTargetAmazonpersonalizeDeleteschema = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteSchemaRequest: DeleteSchemaRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DeleteSchema', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeDeleteschemaModel.DeleteSchemaHeaders,
    body: 'DeleteSchemaRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a schema. Before deleting a schema, you must delete all datasets referencing the schema. For more information on schemas, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSchema.html">CreateSchema</a>.',
      operationId: 'DeleteSchema',
    },
  })
