import { Elysia, t } from 'elysia'
import {
  HealthCheckIntervalSchema,
  HealthCheckTargetSchema,
  HealthCheckTimeoutSchema,
  HealthyThresholdSchema,
  UnhealthyThresholdSchema,
} from '../../components/schemas'
import { ActionConfigurehealthcheckModel } from './model'

export const actionConfigurehealthcheck = new Elysia()
  .model({
    HealthCheckInterval: HealthCheckIntervalSchema,
    HealthCheckTarget: HealthCheckTargetSchema,
    HealthCheckTimeout: HealthCheckTimeoutSchema,
    HealthyThreshold: HealthyThresholdSchema,
    UnhealthyThreshold: UnhealthyThresholdSchema,
  })
  .get('/#Action=ConfigureHealthCheck', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionConfigurehealthcheckModel.GET_ConfigureHealthCheckQuery,
    headers: ActionConfigurehealthcheckModel.GET_ConfigureHealthCheckHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Specifies the health check settings to use when evaluating the health state of your EC2 instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-healthchecks.html">Configure Health Checks for Your Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'GET_ConfigureHealthCheck',
    },
  })
  .post('/#Action=ConfigureHealthCheck', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionConfigurehealthcheckModel.POST_ConfigureHealthCheckQuery,
    headers: ActionConfigurehealthcheckModel.POST_ConfigureHealthCheckHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Specifies the health check settings to use when evaluating the health state of your EC2 instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-healthchecks.html">Configure Health Checks for Your Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'POST_ConfigureHealthCheck',
    },
  })
