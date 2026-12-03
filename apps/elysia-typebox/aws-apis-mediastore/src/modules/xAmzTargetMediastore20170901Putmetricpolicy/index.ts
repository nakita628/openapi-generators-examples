import { Elysia } from 'elysia'
import {
  ContainerInUseExceptionSchema,
  ContainerLevelMetricsSchema,
  ContainerNameSchema,
  ContainerNotFoundExceptionSchema,
  InternalServerErrorSchema,
  MetricPolicySchema,
  MetricPolicyRuleSchema,
  MetricPolicyRulesSchema,
  ObjectGroupSchema,
  ObjectGroupNameSchema,
  PutMetricPolicyInputSchema,
  PutMetricPolicyOutputSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901PutmetricpolicyModel } from './model'

export const xAmzTargetMediastore20170901Putmetricpolicy = new Elysia()
  .model({
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerLevelMetrics: ContainerLevelMetricsSchema,
    ContainerName: ContainerNameSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    MetricPolicy: MetricPolicySchema,
    MetricPolicyRule: MetricPolicyRuleSchema,
    MetricPolicyRules: MetricPolicyRulesSchema,
    ObjectGroup: ObjectGroupSchema,
    ObjectGroupName: ObjectGroupNameSchema,
    PutMetricPolicyInput: PutMetricPolicyInputSchema,
    PutMetricPolicyOutput: PutMetricPolicyOutputSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.PutMetricPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901PutmetricpolicyModel.PutMetricPolicyHeaders,
    body: 'PutMetricPolicyInput',
    response: {
      200: 'PutMetricPolicyOutput',
      480: 'ContainerInUseException',
      481: 'ContainerNotFoundException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'The metric policy that you want to add to the container. A metric policy allows AWS Elemental MediaStore to send metrics to Amazon CloudWatch. It takes up to 20 minutes for the new policy to take effect.',
      operationId: 'PutMetricPolicy',
    },
  })
