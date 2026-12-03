import { Elysia } from 'elysia'
import {
  DescribeRuleGroupMetadataRequestSchema,
  DescribeRuleGroupMetadataResponseSchema,
  DescriptionSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  LastUpdateTimeSchema,
  ResourceArnSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  RuleCapacitySchema,
  RuleGroupTypeSchema,
  RuleOrderSchema,
  StatefulRuleOptionsSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetNetworkfirewall20201112DescriberulegroupmetadataModel } from './model'

export const xAmzTargetNetworkfirewall20201112Describerulegroupmetadata = new Elysia()
  .model({
    DescribeRuleGroupMetadataRequest: DescribeRuleGroupMetadataRequestSchema,
    DescribeRuleGroupMetadataResponse: DescribeRuleGroupMetadataResponseSchema,
    Description: DescriptionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LastUpdateTime: LastUpdateTimeSchema,
    ResourceArn: ResourceArnSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RuleCapacity: RuleCapacitySchema,
    RuleGroupType: RuleGroupTypeSchema,
    RuleOrder: RuleOrderSchema,
    StatefulRuleOptions: StatefulRuleOptionsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetNetworkfirewall20201112DescriberulegroupmetadataModel.DescribeRuleGroupMetadataHeaders,
      body: 'DescribeRuleGroupMetadataRequest',
      response: {
        200: 'DescribeRuleGroupMetadataResponse',
        480: 'InvalidRequestException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'High-level information about a rule group, returned by operations like create and describe. You can use the information provided in the metadata to retrieve and manage a rule group. You can retrieve all objects for a rule group by calling <a>DescribeRuleGroup</a>. ',
        operationId: 'DescribeRuleGroupMetadata',
      },
    },
  )
