import { Elysia } from 'elysia'
import {
  ArnSchema,
  DatasetGroupSchema,
  DateSchema,
  DescribeDatasetGroupRequestSchema,
  DescribeDatasetGroupResponseSchema,
  DomainSchema,
  FailureReasonSchema,
  InvalidInputExceptionSchema,
  KmsKeyArnSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  RoleArnSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDescribedatasetgroupModel } from './model'

export const xAmzTargetAmazonpersonalizeDescribedatasetgroup = new Elysia()
  .model({
    Arn: ArnSchema,
    DatasetGroup: DatasetGroupSchema,
    Date: DateSchema,
    DescribeDatasetGroupRequest: DescribeDatasetGroupRequestSchema,
    DescribeDatasetGroupResponse: DescribeDatasetGroupResponseSchema,
    Domain: DomainSchema,
    FailureReason: FailureReasonSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KmsKeyArn: KmsKeyArnSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RoleArn: RoleArnSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DescribeDatasetGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeDescribedatasetgroupModel.DescribeDatasetGroupHeaders,
    body: 'DescribeDatasetGroupRequest',
    response: {
      200: 'DescribeDatasetGroupResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Describes the given dataset group. For more information on dataset groups, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a>.',
      operationId: 'DescribeDatasetGroup',
    },
  })
