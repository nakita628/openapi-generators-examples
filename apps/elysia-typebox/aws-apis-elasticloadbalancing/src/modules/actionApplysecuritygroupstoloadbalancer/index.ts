import { Elysia, t } from 'elysia'
import { ActionApplysecuritygroupstoloadbalancerModel } from './model'

export const actionApplysecuritygroupstoloadbalancer = new Elysia()
  .get('/#Action=ApplySecurityGroupsToLoadBalancer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionApplysecuritygroupstoloadbalancerModel.GET_ApplySecurityGroupsToLoadBalancerQuery,
    headers:
      ActionApplysecuritygroupstoloadbalancerModel.GET_ApplySecurityGroupsToLoadBalancerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Associates one or more security groups with your load balancer in a virtual private cloud (VPC). The specified security groups override the previously associated security groups.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-security-groups.html#elb-vpc-security-groups">Security Groups for Load Balancers in a VPC</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'GET_ApplySecurityGroupsToLoadBalancer',
    },
  })
  .post('/#Action=ApplySecurityGroupsToLoadBalancer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionApplysecuritygroupstoloadbalancerModel.POST_ApplySecurityGroupsToLoadBalancerQuery,
    headers:
      ActionApplysecuritygroupstoloadbalancerModel.POST_ApplySecurityGroupsToLoadBalancerHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Associates one or more security groups with your load balancer in a virtual private cloud (VPC). The specified security groups override the previously associated security groups.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-security-groups.html#elb-vpc-security-groups">Security Groups for Load Balancers in a VPC</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'POST_ApplySecurityGroupsToLoadBalancer',
    },
  })
