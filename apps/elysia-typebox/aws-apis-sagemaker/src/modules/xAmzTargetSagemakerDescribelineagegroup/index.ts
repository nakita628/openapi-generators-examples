import { Elysia } from 'elysia'
import {
  DescribeLineageGroupRequestSchema,
  DescribeLineageGroupResponseSchema,
  ExperimentDescriptionSchema,
  ExperimentEntityNameSchema,
  IamIdentitySchema,
  LineageGroupArnSchema,
  ResourceNotFoundSchema,
  StringSchema,
  TimestampSchema,
  UserContextSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribelineagegroupModel } from './model'

export const xAmzTargetSagemakerDescribelineagegroup = new Elysia()
  .model({
    DescribeLineageGroupRequest: DescribeLineageGroupRequestSchema,
    DescribeLineageGroupResponse: DescribeLineageGroupResponseSchema,
    ExperimentDescription: ExperimentDescriptionSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    IamIdentity: IamIdentitySchema,
    LineageGroupArn: LineageGroupArnSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    UserContext: UserContextSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeLineageGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribelineagegroupModel.DescribeLineageGroupHeaders,
    body: 'DescribeLineageGroupRequest',
    response: { 200: 'DescribeLineageGroupResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        'Provides a list of properties for the requested lineage group. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/xaccount-lineage-tracking.html"> Cross-Account Lineage Tracking </a> in the <i>Amazon SageMaker Developer Guide</i>.',
      operationId: 'DescribeLineageGroup',
    },
  })
