import { Elysia, t } from 'elysia'
import {
  AccessLogSchema,
  AccessLogEnabledSchema,
  AccessLogIntervalSchema,
  AccessLogPrefixSchema,
  AdditionalAttributeSchema,
  AdditionalAttributeKeySchema,
  AdditionalAttributeValueSchema,
  AdditionalAttributesSchema,
  ConnectionDrainingSchema,
  ConnectionDrainingEnabledSchema,
  ConnectionDrainingTimeoutSchema,
  ConnectionSettingsSchema,
  CrossZoneLoadBalancingSchema,
  CrossZoneLoadBalancingEnabledSchema,
  IdleTimeoutSchema,
  S3BucketNameSchema,
} from '../../components/schemas'
import { ActionModifyloadbalancerattributesModel } from './model'

export const actionModifyloadbalancerattributes = new Elysia()
  .model({
    AccessLog: AccessLogSchema,
    AccessLogEnabled: AccessLogEnabledSchema,
    AccessLogInterval: AccessLogIntervalSchema,
    AccessLogPrefix: AccessLogPrefixSchema,
    AdditionalAttribute: AdditionalAttributeSchema,
    AdditionalAttributeKey: AdditionalAttributeKeySchema,
    AdditionalAttributeValue: AdditionalAttributeValueSchema,
    AdditionalAttributes: AdditionalAttributesSchema,
    ConnectionDraining: ConnectionDrainingSchema,
    ConnectionDrainingEnabled: ConnectionDrainingEnabledSchema,
    ConnectionDrainingTimeout: ConnectionDrainingTimeoutSchema,
    ConnectionSettings: ConnectionSettingsSchema,
    CrossZoneLoadBalancing: CrossZoneLoadBalancingSchema,
    CrossZoneLoadBalancingEnabled: CrossZoneLoadBalancingEnabledSchema,
    IdleTimeout: IdleTimeoutSchema,
    S3BucketName: S3BucketNameSchema,
  })
  .get('/#Action=ModifyLoadBalancerAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyloadbalancerattributesModel.GET_ModifyLoadBalancerAttributesQuery,
    headers: ActionModifyloadbalancerattributesModel.GET_ModifyLoadBalancerAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the attributes of the specified load balancer.</p> <p>You can modify the load balancer attributes, such as <code>AccessLogs</code>, <code>ConnectionDraining</code>, and <code>CrossZoneLoadBalancing</code> by either enabling or disabling them. Or, you can modify the load balancer attribute <code>ConnectionSettings</code> by specifying an idle connection timeout value for your load balancer.</p> <p>For more information, see the following in the <i>Classic Load Balancers Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-crosszone-lb.html">Cross-Zone Load Balancing</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-conn-drain.html">Connection Draining</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/access-log-collection.html">Access Logs</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-idle-timeout.html">Idle Connection Timeout</a> </p> </li> </ul>',
      operationId: 'GET_ModifyLoadBalancerAttributes',
    },
  })
  .post('/#Action=ModifyLoadBalancerAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyloadbalancerattributesModel.POST_ModifyLoadBalancerAttributesQuery,
    headers: ActionModifyloadbalancerattributesModel.POST_ModifyLoadBalancerAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Modifies the attributes of the specified load balancer.</p> <p>You can modify the load balancer attributes, such as <code>AccessLogs</code>, <code>ConnectionDraining</code>, and <code>CrossZoneLoadBalancing</code> by either enabling or disabling them. Or, you can modify the load balancer attribute <code>ConnectionSettings</code> by specifying an idle connection timeout value for your load balancer.</p> <p>For more information, see the following in the <i>Classic Load Balancers Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-crosszone-lb.html">Cross-Zone Load Balancing</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-conn-drain.html">Connection Draining</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/access-log-collection.html">Access Logs</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/config-idle-timeout.html">Idle Connection Timeout</a> </p> </li> </ul>',
      operationId: 'POST_ModifyLoadBalancerAttributes',
    },
  })
