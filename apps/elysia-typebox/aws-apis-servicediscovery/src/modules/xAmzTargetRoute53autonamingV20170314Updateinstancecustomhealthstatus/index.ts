import { Elysia, t } from 'elysia'
import {
  CustomHealthNotFoundSchema,
  CustomHealthStatusSchema,
  InstanceNotFoundSchema,
  InvalidInputSchema,
  ResourceIdSchema,
  ServiceNotFoundSchema,
  UpdateInstanceCustomHealthStatusRequestSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314UpdateinstancecustomhealthstatusModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Updateinstancecustomhealthstatus = new Elysia()
  .model({
    CustomHealthNotFound: CustomHealthNotFoundSchema,
    CustomHealthStatus: CustomHealthStatusSchema,
    InstanceNotFound: InstanceNotFoundSchema,
    InvalidInput: InvalidInputSchema,
    ResourceId: ResourceIdSchema,
    ServiceNotFound: ServiceNotFoundSchema,
    UpdateInstanceCustomHealthStatusRequest: UpdateInstanceCustomHealthStatusRequestSchema,
  })
  .post(
    '/#X-Amz-Target=Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetRoute53autonamingV20170314UpdateinstancecustomhealthstatusModel.UpdateInstanceCustomHealthStatusHeaders,
      body: 'UpdateInstanceCustomHealthStatusRequest',
      response: {
        200: t.Void(),
        480: 'InstanceNotFound',
        481: 'ServiceNotFound',
        482: 'CustomHealthNotFound',
        483: 'InvalidInput',
      },
      detail: {
        tags: [],
        description:
          '<p>Submits a request to change the health status of a custom health check to healthy or unhealthy.</p> <p>You can use <code>UpdateInstanceCustomHealthStatus</code> to change the status only for custom health checks, which you define using <code>HealthCheckCustomConfig</code> when you create a service. You can\'t use it to change the status for Route 53 health checks, which you define using <code>HealthCheckConfig</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/cloud-map/latest/api/API_HealthCheckCustomConfig.html">HealthCheckCustomConfig</a>.</p>',
        operationId: 'UpdateInstanceCustomHealthStatus',
      },
    },
  )
