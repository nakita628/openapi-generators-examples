import { Elysia, t } from 'elysia'
import { InstanceSchema, InstanceIdSchema } from '../../components/schemas'
import { ActionDeregisterinstancesfromloadbalancerModel } from './model'

export const actionDeregisterinstancesfromloadbalancer = new Elysia()
  .model({ Instance: InstanceSchema, InstanceId: InstanceIdSchema })
  .get('/#Action=DeregisterInstancesFromLoadBalancer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeregisterinstancesfromloadbalancerModel.GET_DeregisterInstancesFromLoadBalancerQuery,
    headers:
      ActionDeregisterinstancesfromloadbalancerModel.GET_DeregisterInstancesFromLoadBalancerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deregisters the specified instances from the specified load balancer. After the instance is deregistered, it no longer receives traffic from the load balancer.</p> <p>You can use <a>DescribeLoadBalancers</a> to verify that the instance is deregistered from the load balancer.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-deregister-register-instances.html">Register or De-Register EC2 Instances</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'GET_DeregisterInstancesFromLoadBalancer',
    },
  })
  .post('/#Action=DeregisterInstancesFromLoadBalancer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeregisterinstancesfromloadbalancerModel.POST_DeregisterInstancesFromLoadBalancerQuery,
    headers:
      ActionDeregisterinstancesfromloadbalancerModel.POST_DeregisterInstancesFromLoadBalancerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deregisters the specified instances from the specified load balancer. After the instance is deregistered, it no longer receives traffic from the load balancer.</p> <p>You can use <a>DescribeLoadBalancers</a> to verify that the instance is deregistered from the load balancer.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-deregister-register-instances.html">Register or De-Register EC2 Instances</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'POST_DeregisterInstancesFromLoadBalancer',
    },
  })
