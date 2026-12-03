import { Elysia } from 'elysia'
import {
  AssociationIdSchema,
  AssociationVersionSchema,
  DescribeEffectiveInstanceAssociationsRequestSchema,
  DescribeEffectiveInstanceAssociationsResultSchema,
  DocumentContentSchema,
  EffectiveInstanceAssociationMaxResultsSchema,
  InstanceAssociationSchema,
  InstanceAssociationListSchema,
  InstanceIdSchema,
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  InvalidNextTokenSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDescribeeffectiveinstanceassociationsModel } from './model'

export const xAmzTargetAmazonssmDescribeeffectiveinstanceassociations = new Elysia()
  .model({
    AssociationId: AssociationIdSchema,
    AssociationVersion: AssociationVersionSchema,
    DescribeEffectiveInstanceAssociationsRequest:
      DescribeEffectiveInstanceAssociationsRequestSchema,
    DescribeEffectiveInstanceAssociationsResult: DescribeEffectiveInstanceAssociationsResultSchema,
    DocumentContent: DocumentContentSchema,
    EffectiveInstanceAssociationMaxResults: EffectiveInstanceAssociationMaxResultsSchema,
    InstanceAssociation: InstanceAssociationSchema,
    InstanceAssociationList: InstanceAssociationListSchema,
    InstanceId: InstanceIdSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInstanceId: InvalidInstanceIdSchema,
    InvalidNextToken: InvalidNextTokenSchema,
    NextToken: NextTokenSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonSSM.DescribeEffectiveInstanceAssociations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazonssmDescribeeffectiveinstanceassociationsModel.DescribeEffectiveInstanceAssociationsQuery,
      headers:
        XAmzTargetAmazonssmDescribeeffectiveinstanceassociationsModel.DescribeEffectiveInstanceAssociationsHeaders,
      body: 'DescribeEffectiveInstanceAssociationsRequest',
      response: {
        200: 'DescribeEffectiveInstanceAssociationsResult',
        480: 'InternalServerError',
        481: 'InvalidInstanceId',
        482: 'InvalidNextToken',
      },
      detail: {
        tags: [],
        description: 'All associations for the managed node(s).',
        operationId: 'DescribeEffectiveInstanceAssociations',
      },
    },
  )
