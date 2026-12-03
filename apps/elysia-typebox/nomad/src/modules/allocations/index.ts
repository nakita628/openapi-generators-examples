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
  NetworkResourceSchema,
  PortSchema,
  PortMappingSchema,
  RescheduleEventSchema,
  RescheduleTrackerSchema,
  TaskEventSchema,
  TaskHandleSchema,
  TaskStateSchema,
} from '../../components/schemas'
import { AllocationsModel } from './model'

export const allocations = new Elysia()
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
    NetworkResource: NetworkResourceSchema,
    Port: PortSchema,
    PortMapping: PortMappingSchema,
    RescheduleEvent: RescheduleEventSchema,
    RescheduleTracker: RescheduleTrackerSchema,
    TaskEvent: TaskEventSchema,
    TaskHandle: TaskHandleSchema,
    TaskState: TaskStateSchema,
  })
  .get('/allocations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AllocationsModel.GetAllocationsQuery,
    headers: AllocationsModel.GetAllocationsHeaders,
    response: {
      200: AllocationsModel.GetAllocationsResponse200,
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Allocations'],
      operationId: 'GetAllocations',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
