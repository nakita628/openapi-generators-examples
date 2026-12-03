import { Elysia, t } from 'elysia'
import {
  DetachElasticLoadBalancerRequestSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DetachelasticloadbalancerModel } from './model'

export const xAmzTargetOpsworks20130218Detachelasticloadbalancer = new Elysia()
  .model({
    DetachElasticLoadBalancerRequest: DetachElasticLoadBalancerRequestSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DetachElasticLoadBalancer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetOpsworks20130218DetachelasticloadbalancerModel.DetachElasticLoadBalancerHeaders,
    body: 'DetachElasticLoadBalancerRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Detaches a specified Elastic Load Balancing instance from its layer.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'DetachElasticLoadBalancer',
    },
  })
