import { Elysia } from 'elysia'
import {
  ContainerInUseExceptionSchema,
  ContainerLevelMetricsSchema,
  ContainerNameSchema,
  ContainerNotFoundExceptionSchema,
  GetMetricPolicyInputSchema,
  GetMetricPolicyOutputSchema,
  InternalServerErrorSchema,
  MetricPolicySchema,
  MetricPolicyRuleSchema,
  MetricPolicyRulesSchema,
  ObjectGroupSchema,
  ObjectGroupNameSchema,
  PolicyNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901GetmetricpolicyModel } from './model'

export const xAmzTargetMediastore20170901Getmetricpolicy = new Elysia()
  .model({
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerLevelMetrics: ContainerLevelMetricsSchema,
    ContainerName: ContainerNameSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    GetMetricPolicyInput: GetMetricPolicyInputSchema,
    GetMetricPolicyOutput: GetMetricPolicyOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    MetricPolicy: MetricPolicySchema,
    MetricPolicyRule: MetricPolicyRuleSchema,
    MetricPolicyRules: MetricPolicyRulesSchema,
    ObjectGroup: ObjectGroupSchema,
    ObjectGroupName: ObjectGroupNameSchema,
    PolicyNotFoundException: PolicyNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.GetMetricPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901GetmetricpolicyModel.GetMetricPolicyHeaders,
    body: 'GetMetricPolicyInput',
    response: {
      200: 'GetMetricPolicyOutput',
      480: 'ContainerNotFoundException',
      481: 'PolicyNotFoundException',
      482: 'ContainerInUseException',
      483: 'InternalServerError',
    },
    detail: {
      tags: [],
      description: 'Returns the metric policy for the specified container. ',
      operationId: 'GetMetricPolicy',
    },
  })
