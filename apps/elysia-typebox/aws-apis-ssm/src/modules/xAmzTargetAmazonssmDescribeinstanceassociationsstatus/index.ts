import { Elysia } from 'elysia'
import {
  AgentErrorCodeSchema,
  AssociationIdSchema,
  AssociationNameSchema,
  AssociationVersionSchema,
  DateTimeSchema,
  DescribeInstanceAssociationsStatusRequestSchema,
  DescribeInstanceAssociationsStatusResultSchema,
  DocumentARNSchema,
  DocumentVersionSchema,
  InstanceAssociationExecutionSummarySchema,
  InstanceAssociationOutputUrlSchema,
  InstanceAssociationStatusInfoSchema,
  InstanceAssociationStatusInfosSchema,
  InstanceIdSchema,
  InternalServerErrorSchema,
  InvalidInstanceIdSchema,
  InvalidNextTokenSchema,
  MaxResultsSchema,
  NextTokenSchema,
  S3OutputUrlSchema,
  StatusNameSchema,
  UrlSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDescribeinstanceassociationsstatusModel } from './model'

export const xAmzTargetAmazonssmDescribeinstanceassociationsstatus = new Elysia()
  .model({
    AgentErrorCode: AgentErrorCodeSchema,
    AssociationId: AssociationIdSchema,
    AssociationName: AssociationNameSchema,
    AssociationVersion: AssociationVersionSchema,
    DateTime: DateTimeSchema,
    DescribeInstanceAssociationsStatusRequest: DescribeInstanceAssociationsStatusRequestSchema,
    DescribeInstanceAssociationsStatusResult: DescribeInstanceAssociationsStatusResultSchema,
    DocumentARN: DocumentARNSchema,
    DocumentVersion: DocumentVersionSchema,
    InstanceAssociationExecutionSummary: InstanceAssociationExecutionSummarySchema,
    InstanceAssociationOutputUrl: InstanceAssociationOutputUrlSchema,
    InstanceAssociationStatusInfo: InstanceAssociationStatusInfoSchema,
    InstanceAssociationStatusInfos: InstanceAssociationStatusInfosSchema,
    InstanceId: InstanceIdSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInstanceId: InvalidInstanceIdSchema,
    InvalidNextToken: InvalidNextTokenSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    S3OutputUrl: S3OutputUrlSchema,
    StatusName: StatusNameSchema,
    Url: UrlSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonSSM.DescribeInstanceAssociationsStatus',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazonssmDescribeinstanceassociationsstatusModel.DescribeInstanceAssociationsStatusQuery,
      headers:
        XAmzTargetAmazonssmDescribeinstanceassociationsstatusModel.DescribeInstanceAssociationsStatusHeaders,
      body: 'DescribeInstanceAssociationsStatusRequest',
      response: {
        200: 'DescribeInstanceAssociationsStatusResult',
        480: 'InternalServerError',
        481: 'InvalidInstanceId',
        482: 'InvalidNextToken',
      },
      detail: {
        tags: [],
        description: 'The status of the associations for the managed node(s).',
        operationId: 'DescribeInstanceAssociationsStatus',
      },
    },
  )
