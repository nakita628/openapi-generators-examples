import { Elysia } from 'elysia'
import {
  AddAssociationRequestSchema,
  AddAssociationResponseSchema,
  AssociationEdgeTypeSchema,
  AssociationEntityArnSchema,
  ResourceLimitExceededSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerAddassociationModel } from './model'

export const xAmzTargetSagemakerAddassociation = new Elysia()
  .model({
    AddAssociationRequest: AddAssociationRequestSchema,
    AddAssociationResponse: AddAssociationResponseSchema,
    AssociationEdgeType: AssociationEdgeTypeSchema,
    AssociationEntityArn: AssociationEntityArnSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.AddAssociation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerAddassociationModel.AddAssociationHeaders,
    body: 'AddAssociationRequest',
    response: {
      200: 'AddAssociationResponse',
      480: 'ResourceNotFound',
      481: 'ResourceLimitExceeded',
    },
    detail: {
      tags: [],
      description:
        'Creates an <i>association</i> between the source and the destination. A source can be associated with multiple destinations, and a destination can be associated with multiple sources. An association is a lineage tracking entity. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html">Amazon SageMaker ML Lineage Tracking</a>.',
      operationId: 'AddAssociation',
    },
  })
