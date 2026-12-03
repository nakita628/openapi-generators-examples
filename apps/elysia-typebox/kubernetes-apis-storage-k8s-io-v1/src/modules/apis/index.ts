import { Elysia, t } from 'elysia'
import {
  IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema,
  IoK8sApiCoreV1AzureDiskVolumeSourceSchema,
  IoK8sApiCoreV1AzureFilePersistentVolumeSourceSchema,
  IoK8sApiCoreV1CSIPersistentVolumeSourceSchema,
  IoK8sApiCoreV1CephFSPersistentVolumeSourceSchema,
  IoK8sApiCoreV1CinderPersistentVolumeSourceSchema,
  IoK8sApiCoreV1FCVolumeSourceSchema,
  IoK8sApiCoreV1FlexPersistentVolumeSourceSchema,
  IoK8sApiCoreV1FlockerVolumeSourceSchema,
  IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema,
  IoK8sApiCoreV1GlusterfsPersistentVolumeSourceSchema,
  IoK8sApiCoreV1HostPathVolumeSourceSchema,
  IoK8sApiCoreV1ISCSIPersistentVolumeSourceSchema,
  IoK8sApiCoreV1LocalVolumeSourceSchema,
  IoK8sApiCoreV1NFSVolumeSourceSchema,
  IoK8sApiCoreV1NodeSelectorSchema,
  IoK8sApiCoreV1NodeSelectorRequirementSchema,
  IoK8sApiCoreV1NodeSelectorTermSchema,
  IoK8sApiCoreV1ObjectReferenceSchema,
  IoK8sApiCoreV1PersistentVolumeSpecSchema,
  IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema,
  IoK8sApiCoreV1PortworxVolumeSourceSchema,
  IoK8sApiCoreV1QuobyteVolumeSourceSchema,
  IoK8sApiCoreV1RBDPersistentVolumeSourceSchema,
  IoK8sApiCoreV1ScaleIOPersistentVolumeSourceSchema,
  IoK8sApiCoreV1SecretReferenceSchema,
  IoK8sApiCoreV1StorageOSPersistentVolumeSourceSchema,
  IoK8sApiCoreV1TopologySelectorLabelRequirementSchema,
  IoK8sApiCoreV1TopologySelectorTermSchema,
  IoK8sApiCoreV1VolumeNodeAffinitySchema,
  IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema,
  IoK8sApiStorageV1CSIDriverSchema,
  IoK8sApiStorageV1CSIDriverListSchema,
  IoK8sApiStorageV1CSIDriverSpecSchema,
  IoK8sApiStorageV1CSINodeSchema,
  IoK8sApiStorageV1CSINodeDriverSchema,
  IoK8sApiStorageV1CSINodeDriverRegistrationSchema,
  IoK8sApiStorageV1CSINodeListSchema,
  IoK8sApiStorageV1CSINodeSpecSchema,
  IoK8sApiStorageV1CSINodeStatusSchema,
  IoK8sApiStorageV1CSIStorageCapacitySchema,
  IoK8sApiStorageV1CSIStorageCapacityListSchema,
  IoK8sApiStorageV1StorageClassSchema,
  IoK8sApiStorageV1StorageClassListSchema,
  IoK8sApiStorageV1StorageHealthSchema,
  IoK8sApiStorageV1StorageHealthConditionSchema,
  IoK8sApiStorageV1TokenRequestSchema,
  IoK8sApiStorageV1VolumeAttachmentSchema,
  IoK8sApiStorageV1VolumeAttachmentListSchema,
  IoK8sApiStorageV1VolumeAttachmentSourceSchema,
  IoK8sApiStorageV1VolumeAttachmentSpecSchema,
  IoK8sApiStorageV1VolumeAttachmentStatusSchema,
  IoK8sApiStorageV1VolumeAttributesClassSchema,
  IoK8sApiStorageV1VolumeAttributesClassListSchema,
  IoK8sApiStorageV1VolumeErrorSchema,
  IoK8sApiStorageV1VolumeNodeResourcesSchema,
  IoK8sApimachineryPkgApiResourceQuantitySchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
  IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema,
  IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema,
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
    IoK8sApiCoreV1AWSElasticBlockStoreVolumeSource:
      IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema,
    IoK8sApiCoreV1AzureDiskVolumeSource: IoK8sApiCoreV1AzureDiskVolumeSourceSchema,
    IoK8sApiCoreV1AzureFilePersistentVolumeSource:
      IoK8sApiCoreV1AzureFilePersistentVolumeSourceSchema,
    IoK8sApiCoreV1CSIPersistentVolumeSource: IoK8sApiCoreV1CSIPersistentVolumeSourceSchema,
    IoK8sApiCoreV1CephFSPersistentVolumeSource: IoK8sApiCoreV1CephFSPersistentVolumeSourceSchema,
    IoK8sApiCoreV1CinderPersistentVolumeSource: IoK8sApiCoreV1CinderPersistentVolumeSourceSchema,
    IoK8sApiCoreV1FCVolumeSource: IoK8sApiCoreV1FCVolumeSourceSchema,
    IoK8sApiCoreV1FlexPersistentVolumeSource: IoK8sApiCoreV1FlexPersistentVolumeSourceSchema,
    IoK8sApiCoreV1FlockerVolumeSource: IoK8sApiCoreV1FlockerVolumeSourceSchema,
    IoK8sApiCoreV1GCEPersistentDiskVolumeSource: IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema,
    IoK8sApiCoreV1GlusterfsPersistentVolumeSource:
      IoK8sApiCoreV1GlusterfsPersistentVolumeSourceSchema,
    IoK8sApiCoreV1HostPathVolumeSource: IoK8sApiCoreV1HostPathVolumeSourceSchema,
    IoK8sApiCoreV1ISCSIPersistentVolumeSource: IoK8sApiCoreV1ISCSIPersistentVolumeSourceSchema,
    IoK8sApiCoreV1LocalVolumeSource: IoK8sApiCoreV1LocalVolumeSourceSchema,
    IoK8sApiCoreV1NFSVolumeSource: IoK8sApiCoreV1NFSVolumeSourceSchema,
    IoK8sApiCoreV1NodeSelector: IoK8sApiCoreV1NodeSelectorSchema,
    IoK8sApiCoreV1NodeSelectorRequirement: IoK8sApiCoreV1NodeSelectorRequirementSchema,
    IoK8sApiCoreV1NodeSelectorTerm: IoK8sApiCoreV1NodeSelectorTermSchema,
    IoK8sApiCoreV1ObjectReference: IoK8sApiCoreV1ObjectReferenceSchema,
    IoK8sApiCoreV1PersistentVolumeSpec: IoK8sApiCoreV1PersistentVolumeSpecSchema,
    IoK8sApiCoreV1PhotonPersistentDiskVolumeSource:
      IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema,
    IoK8sApiCoreV1PortworxVolumeSource: IoK8sApiCoreV1PortworxVolumeSourceSchema,
    IoK8sApiCoreV1QuobyteVolumeSource: IoK8sApiCoreV1QuobyteVolumeSourceSchema,
    IoK8sApiCoreV1RBDPersistentVolumeSource: IoK8sApiCoreV1RBDPersistentVolumeSourceSchema,
    IoK8sApiCoreV1ScaleIOPersistentVolumeSource: IoK8sApiCoreV1ScaleIOPersistentVolumeSourceSchema,
    IoK8sApiCoreV1SecretReference: IoK8sApiCoreV1SecretReferenceSchema,
    IoK8sApiCoreV1StorageOSPersistentVolumeSource:
      IoK8sApiCoreV1StorageOSPersistentVolumeSourceSchema,
    IoK8sApiCoreV1TopologySelectorLabelRequirement:
      IoK8sApiCoreV1TopologySelectorLabelRequirementSchema,
    IoK8sApiCoreV1TopologySelectorTerm: IoK8sApiCoreV1TopologySelectorTermSchema,
    IoK8sApiCoreV1VolumeNodeAffinity: IoK8sApiCoreV1VolumeNodeAffinitySchema,
    IoK8sApiCoreV1VsphereVirtualDiskVolumeSource:
      IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema,
    IoK8sApiStorageV1CSIDriver: IoK8sApiStorageV1CSIDriverSchema,
    IoK8sApiStorageV1CSIDriverList: IoK8sApiStorageV1CSIDriverListSchema,
    IoK8sApiStorageV1CSIDriverSpec: IoK8sApiStorageV1CSIDriverSpecSchema,
    IoK8sApiStorageV1CSINode: IoK8sApiStorageV1CSINodeSchema,
    IoK8sApiStorageV1CSINodeDriver: IoK8sApiStorageV1CSINodeDriverSchema,
    IoK8sApiStorageV1CSINodeDriverRegistration: IoK8sApiStorageV1CSINodeDriverRegistrationSchema,
    IoK8sApiStorageV1CSINodeList: IoK8sApiStorageV1CSINodeListSchema,
    IoK8sApiStorageV1CSINodeSpec: IoK8sApiStorageV1CSINodeSpecSchema,
    IoK8sApiStorageV1CSINodeStatus: IoK8sApiStorageV1CSINodeStatusSchema,
    IoK8sApiStorageV1CSIStorageCapacity: IoK8sApiStorageV1CSIStorageCapacitySchema,
    IoK8sApiStorageV1CSIStorageCapacityList: IoK8sApiStorageV1CSIStorageCapacityListSchema,
    IoK8sApiStorageV1StorageClass: IoK8sApiStorageV1StorageClassSchema,
    IoK8sApiStorageV1StorageClassList: IoK8sApiStorageV1StorageClassListSchema,
    IoK8sApiStorageV1StorageHealth: IoK8sApiStorageV1StorageHealthSchema,
    IoK8sApiStorageV1StorageHealthCondition: IoK8sApiStorageV1StorageHealthConditionSchema,
    IoK8sApiStorageV1TokenRequest: IoK8sApiStorageV1TokenRequestSchema,
    IoK8sApiStorageV1VolumeAttachment: IoK8sApiStorageV1VolumeAttachmentSchema,
    IoK8sApiStorageV1VolumeAttachmentList: IoK8sApiStorageV1VolumeAttachmentListSchema,
    IoK8sApiStorageV1VolumeAttachmentSource: IoK8sApiStorageV1VolumeAttachmentSourceSchema,
    IoK8sApiStorageV1VolumeAttachmentSpec: IoK8sApiStorageV1VolumeAttachmentSpecSchema,
    IoK8sApiStorageV1VolumeAttachmentStatus: IoK8sApiStorageV1VolumeAttachmentStatusSchema,
    IoK8sApiStorageV1VolumeAttributesClass: IoK8sApiStorageV1VolumeAttributesClassSchema,
    IoK8sApiStorageV1VolumeAttributesClassList: IoK8sApiStorageV1VolumeAttributesClassListSchema,
    IoK8sApiStorageV1VolumeError: IoK8sApiStorageV1VolumeErrorSchema,
    IoK8sApiStorageV1VolumeNodeResources: IoK8sApiStorageV1VolumeNodeResourcesSchema,
    IoK8sApimachineryPkgApiResourceQuantity: IoK8sApimachineryPkgApiResourceQuantitySchema,
    IoK8sApimachineryPkgApisMetaV1APIResource: IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
    IoK8sApimachineryPkgApisMetaV1APIResourceList:
      IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
    IoK8sApimachineryPkgApisMetaV1FieldsV1: IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
    IoK8sApimachineryPkgApisMetaV1LabelSelector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema,
    IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirement:
      IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema,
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
  .get('/apis/storage.k8s.io/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'get available resources',
      operationId: 'getStorageV1APIResources',
    },
  })
  .get('/apis/storage.k8s.io/v1/csidrivers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listStorageV1CSIDriverQuery,
    response: { 200: 'IoK8sApiStorageV1CSIDriverList', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'list or watch objects of kind CSIDriver',
      operationId: 'listStorageV1CSIDriver',
    },
  })
  .post('/apis/storage.k8s.io/v1/csidrivers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createStorageV1CSIDriverQuery,
    response: {
      200: 'IoK8sApiStorageV1CSIDriver',
      201: 'IoK8sApiStorageV1CSIDriver',
      202: 'IoK8sApiStorageV1CSIDriver',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'create a CSIDriver',
      operationId: 'createStorageV1CSIDriver',
    },
  })
  .delete('/apis/storage.k8s.io/v1/csidrivers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteStorageV1CollectionCSIDriverQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'delete collection of CSIDriver',
      operationId: 'deleteStorageV1CollectionCSIDriver',
    },
  })
  .get('/apis/storage.k8s.io/v1/csidrivers/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readStorageV1CSIDriverParams,
    query: ApisModel.readStorageV1CSIDriverQuery,
    response: { 200: 'IoK8sApiStorageV1CSIDriver', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'read the specified CSIDriver',
      operationId: 'readStorageV1CSIDriver',
    },
  })
  .put('/apis/storage.k8s.io/v1/csidrivers/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceStorageV1CSIDriverParams,
    query: ApisModel.replaceStorageV1CSIDriverQuery,
    response: {
      200: 'IoK8sApiStorageV1CSIDriver',
      201: 'IoK8sApiStorageV1CSIDriver',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'replace the specified CSIDriver',
      operationId: 'replaceStorageV1CSIDriver',
    },
  })
  .delete('/apis/storage.k8s.io/v1/csidrivers/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteStorageV1CSIDriverParams,
    query: ApisModel.deleteStorageV1CSIDriverQuery,
    response: {
      200: 'IoK8sApiStorageV1CSIDriver',
      202: 'IoK8sApiStorageV1CSIDriver',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'delete a CSIDriver',
      operationId: 'deleteStorageV1CSIDriver',
    },
  })
  .patch('/apis/storage.k8s.io/v1/csidrivers/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchStorageV1CSIDriverParams,
    query: ApisModel.patchStorageV1CSIDriverQuery,
    response: {
      200: 'IoK8sApiStorageV1CSIDriver',
      201: 'IoK8sApiStorageV1CSIDriver',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'partially update the specified CSIDriver',
      operationId: 'patchStorageV1CSIDriver',
    },
  })
  .get('/apis/storage.k8s.io/v1/csinodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listStorageV1CSINodeQuery,
    response: { 200: 'IoK8sApiStorageV1CSINodeList', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'list or watch objects of kind CSINode',
      operationId: 'listStorageV1CSINode',
    },
  })
  .post('/apis/storage.k8s.io/v1/csinodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createStorageV1CSINodeQuery,
    response: {
      200: 'IoK8sApiStorageV1CSINode',
      201: 'IoK8sApiStorageV1CSINode',
      202: 'IoK8sApiStorageV1CSINode',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'create a CSINode',
      operationId: 'createStorageV1CSINode',
    },
  })
  .delete('/apis/storage.k8s.io/v1/csinodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteStorageV1CollectionCSINodeQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'delete collection of CSINode',
      operationId: 'deleteStorageV1CollectionCSINode',
    },
  })
  .get('/apis/storage.k8s.io/v1/csinodes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readStorageV1CSINodeParams,
    query: ApisModel.readStorageV1CSINodeQuery,
    response: { 200: 'IoK8sApiStorageV1CSINode', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'read the specified CSINode',
      operationId: 'readStorageV1CSINode',
    },
  })
  .put('/apis/storage.k8s.io/v1/csinodes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceStorageV1CSINodeParams,
    query: ApisModel.replaceStorageV1CSINodeQuery,
    response: { 200: 'IoK8sApiStorageV1CSINode', 201: 'IoK8sApiStorageV1CSINode', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'replace the specified CSINode',
      operationId: 'replaceStorageV1CSINode',
    },
  })
  .delete('/apis/storage.k8s.io/v1/csinodes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteStorageV1CSINodeParams,
    query: ApisModel.deleteStorageV1CSINodeQuery,
    response: { 200: 'IoK8sApiStorageV1CSINode', 202: 'IoK8sApiStorageV1CSINode', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'delete a CSINode',
      operationId: 'deleteStorageV1CSINode',
    },
  })
  .patch('/apis/storage.k8s.io/v1/csinodes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchStorageV1CSINodeParams,
    query: ApisModel.patchStorageV1CSINodeQuery,
    response: { 200: 'IoK8sApiStorageV1CSINode', 201: 'IoK8sApiStorageV1CSINode', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'partially update the specified CSINode',
      operationId: 'patchStorageV1CSINode',
    },
  })
  .get('/apis/storage.k8s.io/v1/csinodes/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readStorageV1CSINodeStatusParams,
    query: ApisModel.readStorageV1CSINodeStatusQuery,
    response: { 200: 'IoK8sApiStorageV1CSINode', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'read status of the specified CSINode',
      operationId: 'readStorageV1CSINodeStatus',
    },
  })
  .put('/apis/storage.k8s.io/v1/csinodes/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceStorageV1CSINodeStatusParams,
    query: ApisModel.replaceStorageV1CSINodeStatusQuery,
    response: { 200: 'IoK8sApiStorageV1CSINode', 201: 'IoK8sApiStorageV1CSINode', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'replace status of the specified CSINode',
      operationId: 'replaceStorageV1CSINodeStatus',
    },
  })
  .patch('/apis/storage.k8s.io/v1/csinodes/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchStorageV1CSINodeStatusParams,
    query: ApisModel.patchStorageV1CSINodeStatusQuery,
    response: { 200: 'IoK8sApiStorageV1CSINode', 201: 'IoK8sApiStorageV1CSINode', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'partially update status of the specified CSINode',
      operationId: 'patchStorageV1CSINodeStatus',
    },
  })
  .get('/apis/storage.k8s.io/v1/csistoragecapacities', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listStorageV1CSIStorageCapacityForAllNamespacesQuery,
    response: { 200: 'IoK8sApiStorageV1CSIStorageCapacityList', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'list or watch objects of kind CSIStorageCapacity',
      operationId: 'listStorageV1CSIStorageCapacityForAllNamespaces',
    },
  })
  .get(
    '/apis/storage.k8s.io/v1/namespaces/:namespace/csistoragecapacities',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.listStorageV1NamespacedCSIStorageCapacityParams,
      query: ApisModel.listStorageV1NamespacedCSIStorageCapacityQuery,
      response: { 200: 'IoK8sApiStorageV1CSIStorageCapacityList', 401: t.Void() },
      detail: {
        tags: ['storage_v1'],
        description: 'list or watch objects of kind CSIStorageCapacity',
        operationId: 'listStorageV1NamespacedCSIStorageCapacity',
      },
    },
  )
  .post(
    '/apis/storage.k8s.io/v1/namespaces/:namespace/csistoragecapacities',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.createStorageV1NamespacedCSIStorageCapacityParams,
      query: ApisModel.createStorageV1NamespacedCSIStorageCapacityQuery,
      response: {
        200: 'IoK8sApiStorageV1CSIStorageCapacity',
        201: 'IoK8sApiStorageV1CSIStorageCapacity',
        202: 'IoK8sApiStorageV1CSIStorageCapacity',
        401: t.Void(),
      },
      detail: {
        tags: ['storage_v1'],
        description: 'create a CSIStorageCapacity',
        operationId: 'createStorageV1NamespacedCSIStorageCapacity',
      },
    },
  )
  .delete(
    '/apis/storage.k8s.io/v1/namespaces/:namespace/csistoragecapacities',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteStorageV1CollectionNamespacedCSIStorageCapacityParams,
      query: ApisModel.deleteStorageV1CollectionNamespacedCSIStorageCapacityQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
      detail: {
        tags: ['storage_v1'],
        description: 'delete collection of CSIStorageCapacity',
        operationId: 'deleteStorageV1CollectionNamespacedCSIStorageCapacity',
      },
    },
  )
  .get(
    '/apis/storage.k8s.io/v1/namespaces/:namespace/csistoragecapacities/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readStorageV1NamespacedCSIStorageCapacityParams,
      query: ApisModel.readStorageV1NamespacedCSIStorageCapacityQuery,
      response: { 200: 'IoK8sApiStorageV1CSIStorageCapacity', 401: t.Void() },
      detail: {
        tags: ['storage_v1'],
        description: 'read the specified CSIStorageCapacity',
        operationId: 'readStorageV1NamespacedCSIStorageCapacity',
      },
    },
  )
  .put(
    '/apis/storage.k8s.io/v1/namespaces/:namespace/csistoragecapacities/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceStorageV1NamespacedCSIStorageCapacityParams,
      query: ApisModel.replaceStorageV1NamespacedCSIStorageCapacityQuery,
      response: {
        200: 'IoK8sApiStorageV1CSIStorageCapacity',
        201: 'IoK8sApiStorageV1CSIStorageCapacity',
        401: t.Void(),
      },
      detail: {
        tags: ['storage_v1'],
        description: 'replace the specified CSIStorageCapacity',
        operationId: 'replaceStorageV1NamespacedCSIStorageCapacity',
      },
    },
  )
  .delete(
    '/apis/storage.k8s.io/v1/namespaces/:namespace/csistoragecapacities/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteStorageV1NamespacedCSIStorageCapacityParams,
      query: ApisModel.deleteStorageV1NamespacedCSIStorageCapacityQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['storage_v1'],
        description: 'delete a CSIStorageCapacity',
        operationId: 'deleteStorageV1NamespacedCSIStorageCapacity',
      },
    },
  )
  .patch(
    '/apis/storage.k8s.io/v1/namespaces/:namespace/csistoragecapacities/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchStorageV1NamespacedCSIStorageCapacityParams,
      query: ApisModel.patchStorageV1NamespacedCSIStorageCapacityQuery,
      response: {
        200: 'IoK8sApiStorageV1CSIStorageCapacity',
        201: 'IoK8sApiStorageV1CSIStorageCapacity',
        401: t.Void(),
      },
      detail: {
        tags: ['storage_v1'],
        description: 'partially update the specified CSIStorageCapacity',
        operationId: 'patchStorageV1NamespacedCSIStorageCapacity',
      },
    },
  )
  .get('/apis/storage.k8s.io/v1/storageclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listStorageV1StorageClassQuery,
    response: { 200: 'IoK8sApiStorageV1StorageClassList', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'list or watch objects of kind StorageClass',
      operationId: 'listStorageV1StorageClass',
    },
  })
  .post('/apis/storage.k8s.io/v1/storageclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createStorageV1StorageClassQuery,
    response: {
      200: 'IoK8sApiStorageV1StorageClass',
      201: 'IoK8sApiStorageV1StorageClass',
      202: 'IoK8sApiStorageV1StorageClass',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'create a StorageClass',
      operationId: 'createStorageV1StorageClass',
    },
  })
  .delete('/apis/storage.k8s.io/v1/storageclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteStorageV1CollectionStorageClassQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'delete collection of StorageClass',
      operationId: 'deleteStorageV1CollectionStorageClass',
    },
  })
  .get('/apis/storage.k8s.io/v1/storageclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readStorageV1StorageClassParams,
    query: ApisModel.readStorageV1StorageClassQuery,
    response: { 200: 'IoK8sApiStorageV1StorageClass', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'read the specified StorageClass',
      operationId: 'readStorageV1StorageClass',
    },
  })
  .put('/apis/storage.k8s.io/v1/storageclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceStorageV1StorageClassParams,
    query: ApisModel.replaceStorageV1StorageClassQuery,
    response: {
      200: 'IoK8sApiStorageV1StorageClass',
      201: 'IoK8sApiStorageV1StorageClass',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'replace the specified StorageClass',
      operationId: 'replaceStorageV1StorageClass',
    },
  })
  .delete('/apis/storage.k8s.io/v1/storageclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteStorageV1StorageClassParams,
    query: ApisModel.deleteStorageV1StorageClassQuery,
    response: {
      200: 'IoK8sApiStorageV1StorageClass',
      202: 'IoK8sApiStorageV1StorageClass',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'delete a StorageClass',
      operationId: 'deleteStorageV1StorageClass',
    },
  })
  .patch('/apis/storage.k8s.io/v1/storageclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchStorageV1StorageClassParams,
    query: ApisModel.patchStorageV1StorageClassQuery,
    response: {
      200: 'IoK8sApiStorageV1StorageClass',
      201: 'IoK8sApiStorageV1StorageClass',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'partially update the specified StorageClass',
      operationId: 'patchStorageV1StorageClass',
    },
  })
  .get('/apis/storage.k8s.io/v1/volumeattachments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listStorageV1VolumeAttachmentQuery,
    response: { 200: 'IoK8sApiStorageV1VolumeAttachmentList', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'list or watch objects of kind VolumeAttachment',
      operationId: 'listStorageV1VolumeAttachment',
    },
  })
  .post('/apis/storage.k8s.io/v1/volumeattachments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createStorageV1VolumeAttachmentQuery,
    response: {
      200: 'IoK8sApiStorageV1VolumeAttachment',
      201: 'IoK8sApiStorageV1VolumeAttachment',
      202: 'IoK8sApiStorageV1VolumeAttachment',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'create a VolumeAttachment',
      operationId: 'createStorageV1VolumeAttachment',
    },
  })
  .delete('/apis/storage.k8s.io/v1/volumeattachments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteStorageV1CollectionVolumeAttachmentQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'delete collection of VolumeAttachment',
      operationId: 'deleteStorageV1CollectionVolumeAttachment',
    },
  })
  .get('/apis/storage.k8s.io/v1/volumeattachments/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readStorageV1VolumeAttachmentParams,
    query: ApisModel.readStorageV1VolumeAttachmentQuery,
    response: { 200: 'IoK8sApiStorageV1VolumeAttachment', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'read the specified VolumeAttachment',
      operationId: 'readStorageV1VolumeAttachment',
    },
  })
  .put('/apis/storage.k8s.io/v1/volumeattachments/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceStorageV1VolumeAttachmentParams,
    query: ApisModel.replaceStorageV1VolumeAttachmentQuery,
    response: {
      200: 'IoK8sApiStorageV1VolumeAttachment',
      201: 'IoK8sApiStorageV1VolumeAttachment',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'replace the specified VolumeAttachment',
      operationId: 'replaceStorageV1VolumeAttachment',
    },
  })
  .delete('/apis/storage.k8s.io/v1/volumeattachments/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteStorageV1VolumeAttachmentParams,
    query: ApisModel.deleteStorageV1VolumeAttachmentQuery,
    response: {
      200: 'IoK8sApiStorageV1VolumeAttachment',
      202: 'IoK8sApiStorageV1VolumeAttachment',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'delete a VolumeAttachment',
      operationId: 'deleteStorageV1VolumeAttachment',
    },
  })
  .patch('/apis/storage.k8s.io/v1/volumeattachments/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchStorageV1VolumeAttachmentParams,
    query: ApisModel.patchStorageV1VolumeAttachmentQuery,
    response: {
      200: 'IoK8sApiStorageV1VolumeAttachment',
      201: 'IoK8sApiStorageV1VolumeAttachment',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'partially update the specified VolumeAttachment',
      operationId: 'patchStorageV1VolumeAttachment',
    },
  })
  .get('/apis/storage.k8s.io/v1/volumeattachments/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readStorageV1VolumeAttachmentStatusParams,
    query: ApisModel.readStorageV1VolumeAttachmentStatusQuery,
    response: { 200: 'IoK8sApiStorageV1VolumeAttachment', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'read status of the specified VolumeAttachment',
      operationId: 'readStorageV1VolumeAttachmentStatus',
    },
  })
  .put('/apis/storage.k8s.io/v1/volumeattachments/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceStorageV1VolumeAttachmentStatusParams,
    query: ApisModel.replaceStorageV1VolumeAttachmentStatusQuery,
    response: {
      200: 'IoK8sApiStorageV1VolumeAttachment',
      201: 'IoK8sApiStorageV1VolumeAttachment',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'replace status of the specified VolumeAttachment',
      operationId: 'replaceStorageV1VolumeAttachmentStatus',
    },
  })
  .patch('/apis/storage.k8s.io/v1/volumeattachments/:name/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchStorageV1VolumeAttachmentStatusParams,
    query: ApisModel.patchStorageV1VolumeAttachmentStatusQuery,
    response: {
      200: 'IoK8sApiStorageV1VolumeAttachment',
      201: 'IoK8sApiStorageV1VolumeAttachment',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'partially update status of the specified VolumeAttachment',
      operationId: 'patchStorageV1VolumeAttachmentStatus',
    },
  })
  .get('/apis/storage.k8s.io/v1/volumeattributesclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listStorageV1VolumeAttributesClassQuery,
    response: { 200: 'IoK8sApiStorageV1VolumeAttributesClassList', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'list or watch objects of kind VolumeAttributesClass',
      operationId: 'listStorageV1VolumeAttributesClass',
    },
  })
  .post('/apis/storage.k8s.io/v1/volumeattributesclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createStorageV1VolumeAttributesClassQuery,
    response: {
      200: 'IoK8sApiStorageV1VolumeAttributesClass',
      201: 'IoK8sApiStorageV1VolumeAttributesClass',
      202: 'IoK8sApiStorageV1VolumeAttributesClass',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'create a VolumeAttributesClass',
      operationId: 'createStorageV1VolumeAttributesClass',
    },
  })
  .delete('/apis/storage.k8s.io/v1/volumeattributesclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteStorageV1CollectionVolumeAttributesClassQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'delete collection of VolumeAttributesClass',
      operationId: 'deleteStorageV1CollectionVolumeAttributesClass',
    },
  })
  .get('/apis/storage.k8s.io/v1/volumeattributesclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readStorageV1VolumeAttributesClassParams,
    query: ApisModel.readStorageV1VolumeAttributesClassQuery,
    response: { 200: 'IoK8sApiStorageV1VolumeAttributesClass', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description: 'read the specified VolumeAttributesClass',
      operationId: 'readStorageV1VolumeAttributesClass',
    },
  })
  .put('/apis/storage.k8s.io/v1/volumeattributesclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceStorageV1VolumeAttributesClassParams,
    query: ApisModel.replaceStorageV1VolumeAttributesClassQuery,
    response: {
      200: 'IoK8sApiStorageV1VolumeAttributesClass',
      201: 'IoK8sApiStorageV1VolumeAttributesClass',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'replace the specified VolumeAttributesClass',
      operationId: 'replaceStorageV1VolumeAttributesClass',
    },
  })
  .delete('/apis/storage.k8s.io/v1/volumeattributesclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteStorageV1VolumeAttributesClassParams,
    query: ApisModel.deleteStorageV1VolumeAttributesClassQuery,
    response: {
      200: 'IoK8sApiStorageV1VolumeAttributesClass',
      202: 'IoK8sApiStorageV1VolumeAttributesClass',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'delete a VolumeAttributesClass',
      operationId: 'deleteStorageV1VolumeAttributesClass',
    },
  })
  .patch('/apis/storage.k8s.io/v1/volumeattributesclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchStorageV1VolumeAttributesClassParams,
    query: ApisModel.patchStorageV1VolumeAttributesClassQuery,
    response: {
      200: 'IoK8sApiStorageV1VolumeAttributesClass',
      201: 'IoK8sApiStorageV1VolumeAttributesClass',
      401: t.Void(),
    },
    detail: {
      tags: ['storage_v1'],
      description: 'partially update the specified VolumeAttributesClass',
      operationId: 'patchStorageV1VolumeAttributesClass',
    },
  })
  .get('/apis/storage.k8s.io/v1/watch/csidrivers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchStorageV1CSIDriverListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description:
        "watch individual changes to a list of CSIDriver. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchStorageV1CSIDriverList',
    },
  })
  .get('/apis/storage.k8s.io/v1/watch/csidrivers/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchStorageV1CSIDriverParams,
    query: ApisModel.watchStorageV1CSIDriverQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description:
        "watch changes to an object of kind CSIDriver. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchStorageV1CSIDriver',
    },
  })
  .get('/apis/storage.k8s.io/v1/watch/csinodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchStorageV1CSINodeListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description:
        "watch individual changes to a list of CSINode. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchStorageV1CSINodeList',
    },
  })
  .get('/apis/storage.k8s.io/v1/watch/csinodes/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchStorageV1CSINodeParams,
    query: ApisModel.watchStorageV1CSINodeQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description:
        "watch changes to an object of kind CSINode. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchStorageV1CSINode',
    },
  })
  .get('/apis/storage.k8s.io/v1/watch/csistoragecapacities', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchStorageV1CSIStorageCapacityListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description:
        "watch individual changes to a list of CSIStorageCapacity. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchStorageV1CSIStorageCapacityListForAllNamespaces',
    },
  })
  .get(
    '/apis/storage.k8s.io/v1/watch/namespaces/:namespace/csistoragecapacities',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchStorageV1NamespacedCSIStorageCapacityListParams,
      query: ApisModel.watchStorageV1NamespacedCSIStorageCapacityListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['storage_v1'],
        description:
          "watch individual changes to a list of CSIStorageCapacity. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchStorageV1NamespacedCSIStorageCapacityList',
      },
    },
  )
  .get(
    '/apis/storage.k8s.io/v1/watch/namespaces/:namespace/csistoragecapacities/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchStorageV1NamespacedCSIStorageCapacityParams,
      query: ApisModel.watchStorageV1NamespacedCSIStorageCapacityQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['storage_v1'],
        description:
          "watch changes to an object of kind CSIStorageCapacity. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchStorageV1NamespacedCSIStorageCapacity',
      },
    },
  )
  .get('/apis/storage.k8s.io/v1/watch/storageclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchStorageV1StorageClassListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description:
        "watch individual changes to a list of StorageClass. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchStorageV1StorageClassList',
    },
  })
  .get('/apis/storage.k8s.io/v1/watch/storageclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchStorageV1StorageClassParams,
    query: ApisModel.watchStorageV1StorageClassQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description:
        "watch changes to an object of kind StorageClass. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchStorageV1StorageClass',
    },
  })
  .get('/apis/storage.k8s.io/v1/watch/volumeattachments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchStorageV1VolumeAttachmentListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description:
        "watch individual changes to a list of VolumeAttachment. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchStorageV1VolumeAttachmentList',
    },
  })
  .get('/apis/storage.k8s.io/v1/watch/volumeattachments/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchStorageV1VolumeAttachmentParams,
    query: ApisModel.watchStorageV1VolumeAttachmentQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description:
        "watch changes to an object of kind VolumeAttachment. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchStorageV1VolumeAttachment',
    },
  })
  .get('/apis/storage.k8s.io/v1/watch/volumeattributesclasses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchStorageV1VolumeAttributesClassListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description:
        "watch individual changes to a list of VolumeAttributesClass. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchStorageV1VolumeAttributesClassList',
    },
  })
  .get('/apis/storage.k8s.io/v1/watch/volumeattributesclasses/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchStorageV1VolumeAttributesClassParams,
    query: ApisModel.watchStorageV1VolumeAttributesClassQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['storage_v1'],
      description:
        "watch changes to an object of kind VolumeAttributesClass. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchStorageV1VolumeAttributesClass',
    },
  })
