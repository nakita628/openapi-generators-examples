import { Elysia, t } from 'elysia'
import {
  AllocDeploymentStatusSchema,
  AllocatedCpuResourcesSchema,
  AllocatedDeviceResourceSchema,
  AllocatedMemoryResourcesSchema,
  AllocatedResourcesSchema,
  AllocatedSharedResourcesSchema,
  AllocatedTaskResourcesSchema,
  AllocationListStubSchema,
  DNSConfigSchema,
  DeploymentSchema,
  DeploymentAllocHealthRequestSchema,
  DeploymentPauseRequestSchema,
  DeploymentPromoteRequestSchema,
  DeploymentStateSchema,
  DeploymentUnblockRequestSchema,
  DeploymentUpdateResponseSchema,
  NetworkResourceSchema,
  PortSchema,
  PortMappingSchema,
  RescheduleEventSchema,
  RescheduleTrackerSchema,
  TaskEventSchema,
  TaskHandleSchema,
  TaskStateSchema,
} from '../../components/schemas'
import { DeploymentModel } from './model'

export const deployment = new Elysia()
  .model({
    AllocDeploymentStatus: AllocDeploymentStatusSchema,
    AllocatedCpuResources: AllocatedCpuResourcesSchema,
    AllocatedDeviceResource: AllocatedDeviceResourceSchema,
    AllocatedMemoryResources: AllocatedMemoryResourcesSchema,
    AllocatedResources: AllocatedResourcesSchema,
    AllocatedSharedResources: AllocatedSharedResourcesSchema,
    AllocatedTaskResources: AllocatedTaskResourcesSchema,
    AllocationListStub: AllocationListStubSchema,
    DNSConfig: DNSConfigSchema,
    Deployment: DeploymentSchema,
    DeploymentAllocHealthRequest: DeploymentAllocHealthRequestSchema,
    DeploymentPauseRequest: DeploymentPauseRequestSchema,
    DeploymentPromoteRequest: DeploymentPromoteRequestSchema,
    DeploymentState: DeploymentStateSchema,
    DeploymentUnblockRequest: DeploymentUnblockRequestSchema,
    DeploymentUpdateResponse: DeploymentUpdateResponseSchema,
    NetworkResource: NetworkResourceSchema,
    Port: PortSchema,
    PortMapping: PortMappingSchema,
    RescheduleEvent: RescheduleEventSchema,
    RescheduleTracker: RescheduleTrackerSchema,
    TaskEvent: TaskEventSchema,
    TaskHandle: TaskHandleSchema,
    TaskState: TaskStateSchema,
  })
  .get('/deployment/:deploymentID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DeploymentModel.GetDeploymentParams,
    query: DeploymentModel.GetDeploymentQuery,
    headers: DeploymentModel.GetDeploymentHeaders,
    response: { 200: 'Deployment', 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Deployments'],
      operationId: 'GetDeployment',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .post('/deployment/allocation-health/:deploymentID', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: DeploymentModel.PostDeploymentAllocationHealthParams,
    query: DeploymentModel.PostDeploymentAllocationHealthQuery,
    headers: DeploymentModel.PostDeploymentAllocationHealthHeaders,
    body: 'DeploymentAllocHealthRequest',
    response: {
      200: 'DeploymentUpdateResponse',
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Deployments'],
      operationId: 'PostDeploymentAllocationHealth',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .get('/deployment/allocations/:deploymentID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DeploymentModel.GetDeploymentAllocationsParams,
    query: DeploymentModel.GetDeploymentAllocationsQuery,
    headers: DeploymentModel.GetDeploymentAllocationsHeaders,
    response: {
      200: DeploymentModel.GetDeploymentAllocationsResponse200,
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Deployments'],
      operationId: 'GetDeploymentAllocations',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .post('/deployment/fail/:deploymentID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: DeploymentModel.PostDeploymentFailParams,
    query: DeploymentModel.PostDeploymentFailQuery,
    headers: DeploymentModel.PostDeploymentFailHeaders,
    response: {
      200: 'DeploymentUpdateResponse',
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Deployments'],
      operationId: 'PostDeploymentFail',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .post('/deployment/pause/:deploymentID', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: DeploymentModel.PostDeploymentPauseParams,
    query: DeploymentModel.PostDeploymentPauseQuery,
    headers: DeploymentModel.PostDeploymentPauseHeaders,
    body: 'DeploymentPauseRequest',
    response: {
      200: 'DeploymentUpdateResponse',
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Deployments'],
      operationId: 'PostDeploymentPause',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .post('/deployment/promote/:deploymentID', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: DeploymentModel.PostDeploymentPromoteParams,
    query: DeploymentModel.PostDeploymentPromoteQuery,
    headers: DeploymentModel.PostDeploymentPromoteHeaders,
    body: 'DeploymentPromoteRequest',
    response: {
      200: 'DeploymentUpdateResponse',
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Deployments'],
      operationId: 'PostDeploymentPromote',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .post('/deployment/unblock/:deploymentID', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: DeploymentModel.PostDeploymentUnblockParams,
    query: DeploymentModel.PostDeploymentUnblockQuery,
    headers: DeploymentModel.PostDeploymentUnblockHeaders,
    body: 'DeploymentUnblockRequest',
    response: {
      200: 'DeploymentUpdateResponse',
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Deployments'],
      operationId: 'PostDeploymentUnblock',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
