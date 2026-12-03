import { Elysia, t } from 'elysia'
import {
  IoK8sApiCoreV1NodeSelectorSchema,
  IoK8sApiCoreV1NodeSelectorRequirementSchema,
  IoK8sApiCoreV1NodeSelectorTermSchema,
  IoK8sApiResourceV1AllocatedDeviceStatusSchema,
  IoK8sApiResourceV1AllocationResultSchema,
  IoK8sApiResourceV1CELDeviceSelectorSchema,
  IoK8sApiResourceV1CapacityRequestPolicySchema,
  IoK8sApiResourceV1CapacityRequestPolicyRangeSchema,
  IoK8sApiResourceV1CapacityRequirementsSchema,
  IoK8sApiResourceV1CounterSchema,
  IoK8sApiResourceV1CounterRequirementSchema,
  IoK8sApiResourceV1CounterSetSchema,
  IoK8sApiResourceV1CounterSetConsumptionSchema,
  IoK8sApiResourceV1CounterValueFromSchema,
  IoK8sApiResourceV1DeviceSchema,
  IoK8sApiResourceV1DeviceAllocationConfigurationSchema,
  IoK8sApiResourceV1DeviceAllocationResultSchema,
  IoK8sApiResourceV1DeviceAttributeSchema,
  IoK8sApiResourceV1DeviceCapacitySchema,
  IoK8sApiResourceV1DeviceClaimSchema,
  IoK8sApiResourceV1DeviceClaimConfigurationSchema,
  IoK8sApiResourceV1DeviceClassSchema,
  IoK8sApiResourceV1DeviceClassConfigurationSchema,
  IoK8sApiResourceV1DeviceClassListSchema,
  IoK8sApiResourceV1DeviceClassSpecSchema,
  IoK8sApiResourceV1DeviceConstraintSchema,
  IoK8sApiResourceV1DeviceCounterConsumptionSchema,
  IoK8sApiResourceV1DeviceDerivedAttributeSchema,
  IoK8sApiResourceV1DeviceRequestSchema,
  IoK8sApiResourceV1DeviceRequestAllocationResultSchema,
  IoK8sApiResourceV1DeviceSelectorSchema,
  IoK8sApiResourceV1DeviceSubRequestSchema,
  IoK8sApiResourceV1DeviceTaintSchema,
  IoK8sApiResourceV1DeviceTaintRuleSchema,
  IoK8sApiResourceV1DeviceTaintRuleListSchema,
  IoK8sApiResourceV1DeviceTaintRuleSpecSchema,
  IoK8sApiResourceV1DeviceTaintRuleStatusSchema,
  IoK8sApiResourceV1DeviceTaintSelectorSchema,
  IoK8sApiResourceV1DeviceTolerationSchema,
  IoK8sApiResourceV1ExactDeviceRequestSchema,
  IoK8sApiResourceV1ExtendedResourceRequestSchema,
  IoK8sApiResourceV1NetworkDeviceDataSchema,
  IoK8sApiResourceV1NodeAllocatableMappingSchema,
  IoK8sApiResourceV1NodeAllocatableOverheadSchema,
  IoK8sApiResourceV1NodeAllocatableResourceSchema,
  IoK8sApiResourceV1OpaqueDeviceConfigurationSchema,
  IoK8sApiResourceV1ResourceClaimSchema,
  IoK8sApiResourceV1ResourceClaimConsumerReferenceSchema,
  IoK8sApiResourceV1ResourceClaimListSchema,
  IoK8sApiResourceV1ResourceClaimSpecSchema,
  IoK8sApiResourceV1ResourceClaimStatusSchema,
  IoK8sApiResourceV1ResourceClaimTemplateSchema,
  IoK8sApiResourceV1ResourceClaimTemplateListSchema,
  IoK8sApiResourceV1ResourceClaimTemplateSpecSchema,
  IoK8sApiResourceV1ResourcePoolSchema,
  IoK8sApiResourceV1ResourceSliceSchema,
  IoK8sApiResourceV1ResourceSliceListSchema,
  IoK8sApiResourceV1ResourceSliceSpecSchema,
  IoK8sApimachineryPkgApiResourceQuantitySchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1ConditionSchema,
  IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
  IoK8sApimachineryPkgApisMetaV1ListMetaSchema,
  IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema,
  IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema,
  IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema,
  IoK8sApimachineryPkgApisMetaV1ShardInfoSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1StatusCauseSchema,
  IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema,
  IoK8sApimachineryPkgApisMetaV1TimeSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
  IoK8sApimachineryPkgRuntimeRawExtensionSchema,
} from '../../components/schemas'
import { ApisModel } from './model'

export const apis = new Elysia()
  .model({
    IoK8sApiCoreV1NodeSelector: IoK8sApiCoreV1NodeSelectorSchema,
    IoK8sApiCoreV1NodeSelectorRequirement: IoK8sApiCoreV1NodeSelectorRequirementSchema,
    IoK8sApiCoreV1NodeSelectorTerm: IoK8sApiCoreV1NodeSelectorTermSchema,
    IoK8sApiResourceV1AllocatedDeviceStatus: IoK8sApiResourceV1AllocatedDeviceStatusSchema,
    IoK8sApiResourceV1AllocationResult: IoK8sApiResourceV1AllocationResultSchema,
    IoK8sApiResourceV1CELDeviceSelector: IoK8sApiResourceV1CELDeviceSelectorSchema,
    IoK8sApiResourceV1CapacityRequestPolicy: IoK8sApiResourceV1CapacityRequestPolicySchema,
    IoK8sApiResourceV1CapacityRequestPolicyRange:
      IoK8sApiResourceV1CapacityRequestPolicyRangeSchema,
    IoK8sApiResourceV1CapacityRequirements: IoK8sApiResourceV1CapacityRequirementsSchema,
    IoK8sApiResourceV1Counter: IoK8sApiResourceV1CounterSchema,
    IoK8sApiResourceV1CounterRequirement: IoK8sApiResourceV1CounterRequirementSchema,
    IoK8sApiResourceV1CounterSet: IoK8sApiResourceV1CounterSetSchema,
    IoK8sApiResourceV1CounterSetConsumption: IoK8sApiResourceV1CounterSetConsumptionSchema,
    IoK8sApiResourceV1CounterValueFrom: IoK8sApiResourceV1CounterValueFromSchema,
    IoK8sApiResourceV1Device: IoK8sApiResourceV1DeviceSchema,
    IoK8sApiResourceV1DeviceAllocationConfiguration:
      IoK8sApiResourceV1DeviceAllocationConfigurationSchema,
    IoK8sApiResourceV1DeviceAllocationResult: IoK8sApiResourceV1DeviceAllocationResultSchema,
    IoK8sApiResourceV1DeviceAttribute: IoK8sApiResourceV1DeviceAttributeSchema,
    IoK8sApiResourceV1DeviceCapacity: IoK8sApiResourceV1DeviceCapacitySchema,
    IoK8sApiResourceV1DeviceClaim: IoK8sApiResourceV1DeviceClaimSchema,
    IoK8sApiResourceV1DeviceClaimConfiguration: IoK8sApiResourceV1DeviceClaimConfigurationSchema,
    IoK8sApiResourceV1DeviceClass: IoK8sApiResourceV1DeviceClassSchema,
    IoK8sApiResourceV1DeviceClassConfiguration: IoK8sApiResourceV1DeviceClassConfigurationSchema,
    IoK8sApiResourceV1DeviceClassList: IoK8sApiResourceV1DeviceClassListSchema,
    IoK8sApiResourceV1DeviceClassSpec: IoK8sApiResourceV1DeviceClassSpecSchema,
    IoK8sApiResourceV1DeviceConstraint: IoK8sApiResourceV1DeviceConstraintSchema,
    IoK8sApiResourceV1DeviceCounterConsumption: IoK8sApiResourceV1DeviceCounterConsumptionSchema,
    IoK8sApiResourceV1DeviceDerivedAttribute: IoK8sApiResourceV1DeviceDerivedAttributeSchema,
    IoK8sApiResourceV1DeviceRequest: IoK8sApiResourceV1DeviceRequestSchema,
    IoK8sApiResourceV1DeviceRequestAllocationResult:
      IoK8sApiResourceV1DeviceRequestAllocationResultSchema,
    IoK8sApiResourceV1DeviceSelector: IoK8sApiResourceV1DeviceSelectorSchema,
    IoK8sApiResourceV1DeviceSubRequest: IoK8sApiResourceV1DeviceSubRequestSchema,
    IoK8sApiResourceV1DeviceTaint: IoK8sApiResourceV1DeviceTaintSchema,
    IoK8sApiResourceV1DeviceTaintRule: IoK8sApiResourceV1DeviceTaintRuleSchema,
    IoK8sApiResourceV1DeviceTaintRuleList: IoK8sApiResourceV1DeviceTaintRuleListSchema,
    IoK8sApiResourceV1DeviceTaintRuleSpec: IoK8sApiResourceV1DeviceTaintRuleSpecSchema,
    IoK8sApiResourceV1DeviceTaintRuleStatus: IoK8sApiResourceV1DeviceTaintRuleStatusSchema,
    IoK8sApiResourceV1DeviceTaintSelector: IoK8sApiResourceV1DeviceTaintSelectorSchema,
    IoK8sApiResourceV1DeviceToleration: IoK8sApiResourceV1DeviceTolerationSchema,
    IoK8sApiResourceV1ExactDeviceRequest: IoK8sApiResourceV1ExactDeviceRequestSchema,
    IoK8sApiResourceV1ExtendedResourceRequest: IoK8sApiResourceV1ExtendedResourceRequestSchema,
    IoK8sApiResourceV1NetworkDeviceData: IoK8sApiResourceV1NetworkDeviceDataSchema,
    IoK8sApiResourceV1NodeAllocatableMapping: IoK8sApiResourceV1NodeAllocatableMappingSchema,
    IoK8sApiResourceV1NodeAllocatableOverhead: IoK8sApiResourceV1NodeAllocatableOverheadSchema,
    IoK8sApiResourceV1NodeAllocatableResource: IoK8sApiResourceV1NodeAllocatableResourceSchema,
    IoK8sApiResourceV1OpaqueDeviceConfiguration: IoK8sApiResourceV1OpaqueDeviceConfigurationSchema,
    IoK8sApiResourceV1ResourceClaim: IoK8sApiResourceV1ResourceClaimSchema,
    IoK8sApiResourceV1ResourceClaimConsumerReference:
      IoK8sApiResourceV1ResourceClaimConsumerReferenceSchema,
    IoK8sApiResourceV1ResourceClaimList: IoK8sApiResourceV1ResourceClaimListSchema,
    IoK8sApiResourceV1ResourceClaimSpec: IoK8sApiResourceV1ResourceClaimSpecSchema,
    IoK8sApiResourceV1ResourceClaimStatus: IoK8sApiResourceV1ResourceClaimStatusSchema,
    IoK8sApiResourceV1ResourceClaimTemplate: IoK8sApiResourceV1ResourceClaimTemplateSchema,
    IoK8sApiResourceV1ResourceClaimTemplateList: IoK8sApiResourceV1ResourceClaimTemplateListSchema,
    IoK8sApiResourceV1ResourceClaimTemplateSpec: IoK8sApiResourceV1ResourceClaimTemplateSpecSchema,
    IoK8sApiResourceV1ResourcePool: IoK8sApiResourceV1ResourcePoolSchema,
    IoK8sApiResourceV1ResourceSlice: IoK8sApiResourceV1ResourceSliceSchema,
    IoK8sApiResourceV1ResourceSliceList: IoK8sApiResourceV1ResourceSliceListSchema,
    IoK8sApiResourceV1ResourceSliceSpec: IoK8sApiResourceV1ResourceSliceSpecSchema,
    IoK8sApimachineryPkgApiResourceQuantity: IoK8sApimachineryPkgApiResourceQuantitySchema,
    IoK8sApimachineryPkgApisMetaV1APIResource: IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
    IoK8sApimachineryPkgApisMetaV1APIResourceList:
      IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
    IoK8sApimachineryPkgApisMetaV1Condition: IoK8sApimachineryPkgApisMetaV1ConditionSchema,
    IoK8sApimachineryPkgApisMetaV1FieldsV1: IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
    IoK8sApimachineryPkgApisMetaV1ListMeta: IoK8sApimachineryPkgApisMetaV1ListMetaSchema,
    IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntry:
      IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema,
    IoK8sApimachineryPkgApisMetaV1ObjectMeta: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema,
    IoK8sApimachineryPkgApisMetaV1OwnerReference:
      IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema,
    IoK8sApimachineryPkgApisMetaV1ShardInfo: IoK8sApimachineryPkgApisMetaV1ShardInfoSchema,
    IoK8sApimachineryPkgApisMetaV1Status: IoK8sApimachineryPkgApisMetaV1StatusSchema,
    IoK8sApimachineryPkgApisMetaV1StatusCause: IoK8sApimachineryPkgApisMetaV1StatusCauseSchema,
    IoK8sApimachineryPkgApisMetaV1StatusDetails: IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema,
    IoK8sApimachineryPkgApisMetaV1Time: IoK8sApimachineryPkgApisMetaV1TimeSchema,
    IoK8sApimachineryPkgApisMetaV1WatchEvent: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
    IoK8sApimachineryPkgRuntimeRawExtension: IoK8sApimachineryPkgRuntimeRawExtensionSchema,
  })
  .get('/apis/resource.k8s.io/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description: 'get available resources',
      operationId: 'getResourceV1APIResources',
    },
  })
  .get('/apis/resource.k8s.io/v1/deviceclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listResourceV1DeviceClassQuery,
    response: { 200: 'IoK8sApiResourceV1DeviceClassList', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description: 'list or watch objects of kind DeviceClass',
      operationId: 'listResourceV1DeviceClass',
    },
  })
  .post('/apis/resource.k8s.io/v1/deviceclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createResourceV1DeviceClassQuery,
    response: {
      200: 'IoK8sApiResourceV1DeviceClass',
      201: 'IoK8sApiResourceV1DeviceClass',
      202: 'IoK8sApiResourceV1DeviceClass',
      401: t.Void(),
    },
    detail: {
      tags: ['resource_v1'],
      description: 'create a DeviceClass',
      operationId: 'createResourceV1DeviceClass',
    },
  })
  .delete('/apis/resource.k8s.io/v1/deviceclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteResourceV1CollectionDeviceClassQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description: 'delete collection of DeviceClass',
      operationId: 'deleteResourceV1CollectionDeviceClass',
    },
  })
  .get('/apis/resource.k8s.io/v1/deviceclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readResourceV1DeviceClassParams,
    query: ApisModel.readResourceV1DeviceClassQuery,
    response: { 200: 'IoK8sApiResourceV1DeviceClass', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description: 'read the specified DeviceClass',
      operationId: 'readResourceV1DeviceClass',
    },
  })
  .put('/apis/resource.k8s.io/v1/deviceclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceResourceV1DeviceClassParams,
    query: ApisModel.replaceResourceV1DeviceClassQuery,
    response: {
      200: 'IoK8sApiResourceV1DeviceClass',
      201: 'IoK8sApiResourceV1DeviceClass',
      401: t.Void(),
    },
    detail: {
      tags: ['resource_v1'],
      description: 'replace the specified DeviceClass',
      operationId: 'replaceResourceV1DeviceClass',
    },
  })
  .delete('/apis/resource.k8s.io/v1/deviceclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteResourceV1DeviceClassParams,
    query: ApisModel.deleteResourceV1DeviceClassQuery,
    response: {
      200: 'IoK8sApiResourceV1DeviceClass',
      202: 'IoK8sApiResourceV1DeviceClass',
      401: t.Void(),
    },
    detail: {
      tags: ['resource_v1'],
      description: 'delete a DeviceClass',
      operationId: 'deleteResourceV1DeviceClass',
    },
  })
  .patch('/apis/resource.k8s.io/v1/deviceclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchResourceV1DeviceClassParams,
    query: ApisModel.patchResourceV1DeviceClassQuery,
    response: {
      200: 'IoK8sApiResourceV1DeviceClass',
      201: 'IoK8sApiResourceV1DeviceClass',
      401: t.Void(),
    },
    detail: {
      tags: ['resource_v1'],
      description: 'partially update the specified DeviceClass',
      operationId: 'patchResourceV1DeviceClass',
    },
  })
  .get('/apis/resource.k8s.io/v1/devicetaintrules', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listResourceV1DeviceTaintRuleQuery,
    response: { 200: 'IoK8sApiResourceV1DeviceTaintRuleList', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description: 'list or watch objects of kind DeviceTaintRule',
      operationId: 'listResourceV1DeviceTaintRule',
    },
  })
  .post('/apis/resource.k8s.io/v1/devicetaintrules', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createResourceV1DeviceTaintRuleQuery,
    response: {
      200: 'IoK8sApiResourceV1DeviceTaintRule',
      201: 'IoK8sApiResourceV1DeviceTaintRule',
      202: 'IoK8sApiResourceV1DeviceTaintRule',
      401: t.Void(),
    },
    detail: {
      tags: ['resource_v1'],
      description: 'create a DeviceTaintRule',
      operationId: 'createResourceV1DeviceTaintRule',
    },
  })
  .delete('/apis/resource.k8s.io/v1/devicetaintrules', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteResourceV1CollectionDeviceTaintRuleQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description: 'delete collection of DeviceTaintRule',
      operationId: 'deleteResourceV1CollectionDeviceTaintRule',
    },
  })
  .get('/apis/resource.k8s.io/v1/devicetaintrules/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readResourceV1DeviceTaintRuleParams,
    query: ApisModel.readResourceV1DeviceTaintRuleQuery,
    response: { 200: 'IoK8sApiResourceV1DeviceTaintRule', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description: 'read the specified DeviceTaintRule',
      operationId: 'readResourceV1DeviceTaintRule',
    },
  })
  .put('/apis/resource.k8s.io/v1/devicetaintrules/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceResourceV1DeviceTaintRuleParams,
    query: ApisModel.replaceResourceV1DeviceTaintRuleQuery,
    response: {
      200: 'IoK8sApiResourceV1DeviceTaintRule',
      201: 'IoK8sApiResourceV1DeviceTaintRule',
      401: t.Void(),
    },
    detail: {
      tags: ['resource_v1'],
      description: 'replace the specified DeviceTaintRule',
      operationId: 'replaceResourceV1DeviceTaintRule',
    },
  })
  .delete('/apis/resource.k8s.io/v1/devicetaintrules/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteResourceV1DeviceTaintRuleParams,
    query: ApisModel.deleteResourceV1DeviceTaintRuleQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['resource_v1'],
      description: 'delete a DeviceTaintRule',
      operationId: 'deleteResourceV1DeviceTaintRule',
    },
  })
  .patch('/apis/resource.k8s.io/v1/devicetaintrules/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchResourceV1DeviceTaintRuleParams,
    query: ApisModel.patchResourceV1DeviceTaintRuleQuery,
    response: {
      200: 'IoK8sApiResourceV1DeviceTaintRule',
      201: 'IoK8sApiResourceV1DeviceTaintRule',
      401: t.Void(),
    },
    detail: {
      tags: ['resource_v1'],
      description: 'partially update the specified DeviceTaintRule',
      operationId: 'patchResourceV1DeviceTaintRule',
    },
  })
  .get('/apis/resource.k8s.io/v1/devicetaintrules/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readResourceV1DeviceTaintRuleStatusParams,
    query: ApisModel.readResourceV1DeviceTaintRuleStatusQuery,
    response: { 200: 'IoK8sApiResourceV1DeviceTaintRule', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description: 'read status of the specified DeviceTaintRule',
      operationId: 'readResourceV1DeviceTaintRuleStatus',
    },
  })
  .put('/apis/resource.k8s.io/v1/devicetaintrules/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceResourceV1DeviceTaintRuleStatusParams,
    query: ApisModel.replaceResourceV1DeviceTaintRuleStatusQuery,
    response: {
      200: 'IoK8sApiResourceV1DeviceTaintRule',
      201: 'IoK8sApiResourceV1DeviceTaintRule',
      401: t.Void(),
    },
    detail: {
      tags: ['resource_v1'],
      description: 'replace status of the specified DeviceTaintRule',
      operationId: 'replaceResourceV1DeviceTaintRuleStatus',
    },
  })
  .patch('/apis/resource.k8s.io/v1/devicetaintrules/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchResourceV1DeviceTaintRuleStatusParams,
    query: ApisModel.patchResourceV1DeviceTaintRuleStatusQuery,
    response: {
      200: 'IoK8sApiResourceV1DeviceTaintRule',
      201: 'IoK8sApiResourceV1DeviceTaintRule',
      401: t.Void(),
    },
    detail: {
      tags: ['resource_v1'],
      description: 'partially update status of the specified DeviceTaintRule',
      operationId: 'patchResourceV1DeviceTaintRuleStatus',
    },
  })
  .get('/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.listResourceV1NamespacedResourceClaimParams,
    query: ApisModel.listResourceV1NamespacedResourceClaimQuery,
    response: { 200: 'IoK8sApiResourceV1ResourceClaimList', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description: 'list or watch objects of kind ResourceClaim',
      operationId: 'listResourceV1NamespacedResourceClaim',
    },
  })
  .post(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.createResourceV1NamespacedResourceClaimParams,
      query: ApisModel.createResourceV1NamespacedResourceClaimQuery,
      response: {
        200: 'IoK8sApiResourceV1ResourceClaim',
        201: 'IoK8sApiResourceV1ResourceClaim',
        202: 'IoK8sApiResourceV1ResourceClaim',
        401: t.Void(),
      },
      detail: {
        tags: ['resource_v1'],
        description: 'create a ResourceClaim',
        operationId: 'createResourceV1NamespacedResourceClaim',
      },
    },
  )
  .delete(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteResourceV1CollectionNamespacedResourceClaimParams,
      query: ApisModel.deleteResourceV1CollectionNamespacedResourceClaimQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
      detail: {
        tags: ['resource_v1'],
        description: 'delete collection of ResourceClaim',
        operationId: 'deleteResourceV1CollectionNamespacedResourceClaim',
      },
    },
  )
  .get(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readResourceV1NamespacedResourceClaimParams,
      query: ApisModel.readResourceV1NamespacedResourceClaimQuery,
      response: { 200: 'IoK8sApiResourceV1ResourceClaim', 401: t.Void() },
      detail: {
        tags: ['resource_v1'],
        description: 'read the specified ResourceClaim',
        operationId: 'readResourceV1NamespacedResourceClaim',
      },
    },
  )
  .put(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceResourceV1NamespacedResourceClaimParams,
      query: ApisModel.replaceResourceV1NamespacedResourceClaimQuery,
      response: {
        200: 'IoK8sApiResourceV1ResourceClaim',
        201: 'IoK8sApiResourceV1ResourceClaim',
        401: t.Void(),
      },
      detail: {
        tags: ['resource_v1'],
        description: 'replace the specified ResourceClaim',
        operationId: 'replaceResourceV1NamespacedResourceClaim',
      },
    },
  )
  .delete(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteResourceV1NamespacedResourceClaimParams,
      query: ApisModel.deleteResourceV1NamespacedResourceClaimQuery,
      response: {
        200: 'IoK8sApiResourceV1ResourceClaim',
        202: 'IoK8sApiResourceV1ResourceClaim',
        401: t.Void(),
      },
      detail: {
        tags: ['resource_v1'],
        description: 'delete a ResourceClaim',
        operationId: 'deleteResourceV1NamespacedResourceClaim',
      },
    },
  )
  .patch(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchResourceV1NamespacedResourceClaimParams,
      query: ApisModel.patchResourceV1NamespacedResourceClaimQuery,
      response: {
        200: 'IoK8sApiResourceV1ResourceClaim',
        201: 'IoK8sApiResourceV1ResourceClaim',
        401: t.Void(),
      },
      detail: {
        tags: ['resource_v1'],
        description: 'partially update the specified ResourceClaim',
        operationId: 'patchResourceV1NamespacedResourceClaim',
      },
    },
  )
  .get(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readResourceV1NamespacedResourceClaimStatusParams,
      query: ApisModel.readResourceV1NamespacedResourceClaimStatusQuery,
      response: { 200: 'IoK8sApiResourceV1ResourceClaim', 401: t.Void() },
      detail: {
        tags: ['resource_v1'],
        description: 'read status of the specified ResourceClaim',
        operationId: 'readResourceV1NamespacedResourceClaimStatus',
      },
    },
  )
  .put(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceResourceV1NamespacedResourceClaimStatusParams,
      query: ApisModel.replaceResourceV1NamespacedResourceClaimStatusQuery,
      response: {
        200: 'IoK8sApiResourceV1ResourceClaim',
        201: 'IoK8sApiResourceV1ResourceClaim',
        401: t.Void(),
      },
      detail: {
        tags: ['resource_v1'],
        description: 'replace status of the specified ResourceClaim',
        operationId: 'replaceResourceV1NamespacedResourceClaimStatus',
      },
    },
  )
  .patch(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchResourceV1NamespacedResourceClaimStatusParams,
      query: ApisModel.patchResourceV1NamespacedResourceClaimStatusQuery,
      response: {
        200: 'IoK8sApiResourceV1ResourceClaim',
        201: 'IoK8sApiResourceV1ResourceClaim',
        401: t.Void(),
      },
      detail: {
        tags: ['resource_v1'],
        description: 'partially update status of the specified ResourceClaim',
        operationId: 'patchResourceV1NamespacedResourceClaimStatus',
      },
    },
  )
  .get(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.listResourceV1NamespacedResourceClaimTemplateParams,
      query: ApisModel.listResourceV1NamespacedResourceClaimTemplateQuery,
      response: { 200: 'IoK8sApiResourceV1ResourceClaimTemplateList', 401: t.Void() },
      detail: {
        tags: ['resource_v1'],
        description: 'list or watch objects of kind ResourceClaimTemplate',
        operationId: 'listResourceV1NamespacedResourceClaimTemplate',
      },
    },
  )
  .post(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.createResourceV1NamespacedResourceClaimTemplateParams,
      query: ApisModel.createResourceV1NamespacedResourceClaimTemplateQuery,
      response: {
        200: 'IoK8sApiResourceV1ResourceClaimTemplate',
        201: 'IoK8sApiResourceV1ResourceClaimTemplate',
        202: 'IoK8sApiResourceV1ResourceClaimTemplate',
        401: t.Void(),
      },
      detail: {
        tags: ['resource_v1'],
        description: 'create a ResourceClaimTemplate',
        operationId: 'createResourceV1NamespacedResourceClaimTemplate',
      },
    },
  )
  .delete(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteResourceV1CollectionNamespacedResourceClaimTemplateParams,
      query: ApisModel.deleteResourceV1CollectionNamespacedResourceClaimTemplateQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
      detail: {
        tags: ['resource_v1'],
        description: 'delete collection of ResourceClaimTemplate',
        operationId: 'deleteResourceV1CollectionNamespacedResourceClaimTemplate',
      },
    },
  )
  .get(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readResourceV1NamespacedResourceClaimTemplateParams,
      query: ApisModel.readResourceV1NamespacedResourceClaimTemplateQuery,
      response: { 200: 'IoK8sApiResourceV1ResourceClaimTemplate', 401: t.Void() },
      detail: {
        tags: ['resource_v1'],
        description: 'read the specified ResourceClaimTemplate',
        operationId: 'readResourceV1NamespacedResourceClaimTemplate',
      },
    },
  )
  .put(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceResourceV1NamespacedResourceClaimTemplateParams,
      query: ApisModel.replaceResourceV1NamespacedResourceClaimTemplateQuery,
      response: {
        200: 'IoK8sApiResourceV1ResourceClaimTemplate',
        201: 'IoK8sApiResourceV1ResourceClaimTemplate',
        401: t.Void(),
      },
      detail: {
        tags: ['resource_v1'],
        description: 'replace the specified ResourceClaimTemplate',
        operationId: 'replaceResourceV1NamespacedResourceClaimTemplate',
      },
    },
  )
  .delete(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteResourceV1NamespacedResourceClaimTemplateParams,
      query: ApisModel.deleteResourceV1NamespacedResourceClaimTemplateQuery,
      response: {
        200: 'IoK8sApiResourceV1ResourceClaimTemplate',
        202: 'IoK8sApiResourceV1ResourceClaimTemplate',
        401: t.Void(),
      },
      detail: {
        tags: ['resource_v1'],
        description: 'delete a ResourceClaimTemplate',
        operationId: 'deleteResourceV1NamespacedResourceClaimTemplate',
      },
    },
  )
  .patch(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchResourceV1NamespacedResourceClaimTemplateParams,
      query: ApisModel.patchResourceV1NamespacedResourceClaimTemplateQuery,
      response: {
        200: 'IoK8sApiResourceV1ResourceClaimTemplate',
        201: 'IoK8sApiResourceV1ResourceClaimTemplate',
        401: t.Void(),
      },
      detail: {
        tags: ['resource_v1'],
        description: 'partially update the specified ResourceClaimTemplate',
        operationId: 'patchResourceV1NamespacedResourceClaimTemplate',
      },
    },
  )
  .get('/apis/resource.k8s.io/v1/resourceclaims', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listResourceV1ResourceClaimForAllNamespacesQuery,
    response: { 200: 'IoK8sApiResourceV1ResourceClaimList', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description: 'list or watch objects of kind ResourceClaim',
      operationId: 'listResourceV1ResourceClaimForAllNamespaces',
    },
  })
  .get('/apis/resource.k8s.io/v1/resourceclaimtemplates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listResourceV1ResourceClaimTemplateForAllNamespacesQuery,
    response: { 200: 'IoK8sApiResourceV1ResourceClaimTemplateList', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description: 'list or watch objects of kind ResourceClaimTemplate',
      operationId: 'listResourceV1ResourceClaimTemplateForAllNamespaces',
    },
  })
  .get('/apis/resource.k8s.io/v1/resourceslices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listResourceV1ResourceSliceQuery,
    response: { 200: 'IoK8sApiResourceV1ResourceSliceList', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description: 'list or watch objects of kind ResourceSlice',
      operationId: 'listResourceV1ResourceSlice',
    },
  })
  .post('/apis/resource.k8s.io/v1/resourceslices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createResourceV1ResourceSliceQuery,
    response: {
      200: 'IoK8sApiResourceV1ResourceSlice',
      201: 'IoK8sApiResourceV1ResourceSlice',
      202: 'IoK8sApiResourceV1ResourceSlice',
      401: t.Void(),
    },
    detail: {
      tags: ['resource_v1'],
      description: 'create a ResourceSlice',
      operationId: 'createResourceV1ResourceSlice',
    },
  })
  .delete('/apis/resource.k8s.io/v1/resourceslices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteResourceV1CollectionResourceSliceQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description: 'delete collection of ResourceSlice',
      operationId: 'deleteResourceV1CollectionResourceSlice',
    },
  })
  .get('/apis/resource.k8s.io/v1/resourceslices/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readResourceV1ResourceSliceParams,
    query: ApisModel.readResourceV1ResourceSliceQuery,
    response: { 200: 'IoK8sApiResourceV1ResourceSlice', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description: 'read the specified ResourceSlice',
      operationId: 'readResourceV1ResourceSlice',
    },
  })
  .put('/apis/resource.k8s.io/v1/resourceslices/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceResourceV1ResourceSliceParams,
    query: ApisModel.replaceResourceV1ResourceSliceQuery,
    response: {
      200: 'IoK8sApiResourceV1ResourceSlice',
      201: 'IoK8sApiResourceV1ResourceSlice',
      401: t.Void(),
    },
    detail: {
      tags: ['resource_v1'],
      description: 'replace the specified ResourceSlice',
      operationId: 'replaceResourceV1ResourceSlice',
    },
  })
  .delete('/apis/resource.k8s.io/v1/resourceslices/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteResourceV1ResourceSliceParams,
    query: ApisModel.deleteResourceV1ResourceSliceQuery,
    response: {
      200: 'IoK8sApiResourceV1ResourceSlice',
      202: 'IoK8sApiResourceV1ResourceSlice',
      401: t.Void(),
    },
    detail: {
      tags: ['resource_v1'],
      description: 'delete a ResourceSlice',
      operationId: 'deleteResourceV1ResourceSlice',
    },
  })
  .patch('/apis/resource.k8s.io/v1/resourceslices/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchResourceV1ResourceSliceParams,
    query: ApisModel.patchResourceV1ResourceSliceQuery,
    response: {
      200: 'IoK8sApiResourceV1ResourceSlice',
      201: 'IoK8sApiResourceV1ResourceSlice',
      401: t.Void(),
    },
    detail: {
      tags: ['resource_v1'],
      description: 'partially update the specified ResourceSlice',
      operationId: 'patchResourceV1ResourceSlice',
    },
  })
  .get('/apis/resource.k8s.io/v1/watch/deviceclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchResourceV1DeviceClassListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description:
        "watch individual changes to a list of DeviceClass. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchResourceV1DeviceClassList',
    },
  })
  .get('/apis/resource.k8s.io/v1/watch/deviceclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchResourceV1DeviceClassParams,
    query: ApisModel.watchResourceV1DeviceClassQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description:
        "watch changes to an object of kind DeviceClass. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchResourceV1DeviceClass',
    },
  })
  .get('/apis/resource.k8s.io/v1/watch/devicetaintrules', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchResourceV1DeviceTaintRuleListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description:
        "watch individual changes to a list of DeviceTaintRule. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchResourceV1DeviceTaintRuleList',
    },
  })
  .get('/apis/resource.k8s.io/v1/watch/devicetaintrules/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchResourceV1DeviceTaintRuleParams,
    query: ApisModel.watchResourceV1DeviceTaintRuleQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description:
        "watch changes to an object of kind DeviceTaintRule. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchResourceV1DeviceTaintRule',
    },
  })
  .get(
    '/apis/resource.k8s.io/v1/watch/namespaces/:namespace/resourceclaims',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchResourceV1NamespacedResourceClaimListParams,
      query: ApisModel.watchResourceV1NamespacedResourceClaimListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['resource_v1'],
        description:
          "watch individual changes to a list of ResourceClaim. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchResourceV1NamespacedResourceClaimList',
      },
    },
  )
  .get(
    '/apis/resource.k8s.io/v1/watch/namespaces/:namespace/resourceclaims/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchResourceV1NamespacedResourceClaimParams,
      query: ApisModel.watchResourceV1NamespacedResourceClaimQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['resource_v1'],
        description:
          "watch changes to an object of kind ResourceClaim. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchResourceV1NamespacedResourceClaim',
      },
    },
  )
  .get(
    '/apis/resource.k8s.io/v1/watch/namespaces/:namespace/resourceclaimtemplates',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchResourceV1NamespacedResourceClaimTemplateListParams,
      query: ApisModel.watchResourceV1NamespacedResourceClaimTemplateListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['resource_v1'],
        description:
          "watch individual changes to a list of ResourceClaimTemplate. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchResourceV1NamespacedResourceClaimTemplateList',
      },
    },
  )
  .get(
    '/apis/resource.k8s.io/v1/watch/namespaces/:namespace/resourceclaimtemplates/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchResourceV1NamespacedResourceClaimTemplateParams,
      query: ApisModel.watchResourceV1NamespacedResourceClaimTemplateQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['resource_v1'],
        description:
          "watch changes to an object of kind ResourceClaimTemplate. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchResourceV1NamespacedResourceClaimTemplate',
      },
    },
  )
  .get('/apis/resource.k8s.io/v1/watch/resourceclaims', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchResourceV1ResourceClaimListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description:
        "watch individual changes to a list of ResourceClaim. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchResourceV1ResourceClaimListForAllNamespaces',
    },
  })
  .get('/apis/resource.k8s.io/v1/watch/resourceclaimtemplates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchResourceV1ResourceClaimTemplateListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description:
        "watch individual changes to a list of ResourceClaimTemplate. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchResourceV1ResourceClaimTemplateListForAllNamespaces',
    },
  })
  .get('/apis/resource.k8s.io/v1/watch/resourceslices', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchResourceV1ResourceSliceListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description:
        "watch individual changes to a list of ResourceSlice. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchResourceV1ResourceSliceList',
    },
  })
  .get('/apis/resource.k8s.io/v1/watch/resourceslices/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchResourceV1ResourceSliceParams,
    query: ApisModel.watchResourceV1ResourceSliceQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['resource_v1'],
      description:
        "watch changes to an object of kind ResourceSlice. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchResourceV1ResourceSlice',
    },
  })
