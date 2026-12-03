import { Elysia } from 'elysia'
import {
  GetInstancesHealthStatusRequestSchema,
  GetInstancesHealthStatusResponseSchema,
  HealthStatusSchema,
  InstanceHealthStatusMapSchema,
  InstanceIdListSchema,
  InstanceNotFoundSchema,
  InvalidInputSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceIdSchema,
  ServiceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetRoute53autonamingV20170314GetinstanceshealthstatusModel } from './model'

export const xAmzTargetRoute53autonamingV20170314Getinstanceshealthstatus = new Elysia()
  .model({
    GetInstancesHealthStatusRequest: GetInstancesHealthStatusRequestSchema,
    GetInstancesHealthStatusResponse: GetInstancesHealthStatusResponseSchema,
    HealthStatus: HealthStatusSchema,
    InstanceHealthStatusMap: InstanceHealthStatusMapSchema,
    InstanceIdList: InstanceIdListSchema,
    InstanceNotFound: InstanceNotFoundSchema,
    InvalidInput: InvalidInputSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceId: ResourceIdSchema,
    ServiceNotFound: ServiceNotFoundSchema,
  })
  .post(
    '/#X-Amz-Target=Route53AutoNaming_v20170314.GetInstancesHealthStatus',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetRoute53autonamingV20170314GetinstanceshealthstatusModel.GetInstancesHealthStatusQuery,
      headers:
        XAmzTargetRoute53autonamingV20170314GetinstanceshealthstatusModel.GetInstancesHealthStatusHeaders,
      body: 'GetInstancesHealthStatusRequest',
      response: {
        200: 'GetInstancesHealthStatusResponse',
        480: 'InstanceNotFound',
        481: 'InvalidInput',
        482: 'ServiceNotFound',
      },
      detail: {
        tags: [],
        description:
          "<p>Gets the current health status (<code>Healthy</code>, <code>Unhealthy</code>, or <code>Unknown</code>) of one or more instances that are associated with a specified service.</p> <note> <p>There's a brief delay between when you register an instance and when the health status for the instance is available. </p> </note>",
        operationId: 'GetInstancesHealthStatus',
      },
    },
  )
