import { Elysia, t } from 'elysia'
import {
  IoK8sApiFlowcontrolV1ExemptPriorityLevelConfigurationSchema,
  IoK8sApiFlowcontrolV1FlowDistinguisherMethodSchema,
  IoK8sApiFlowcontrolV1FlowSchemaSchema,
  IoK8sApiFlowcontrolV1FlowSchemaConditionSchema,
  IoK8sApiFlowcontrolV1FlowSchemaListSchema,
  IoK8sApiFlowcontrolV1FlowSchemaSpecSchema,
  IoK8sApiFlowcontrolV1FlowSchemaStatusSchema,
  IoK8sApiFlowcontrolV1GroupSubjectSchema,
  IoK8sApiFlowcontrolV1LimitResponseSchema,
  IoK8sApiFlowcontrolV1LimitedPriorityLevelConfigurationSchema,
  IoK8sApiFlowcontrolV1NonResourcePolicyRuleSchema,
  IoK8sApiFlowcontrolV1PolicyRulesWithSubjectsSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationConditionSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationReferenceSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationSpecSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationStatusSchema,
  IoK8sApiFlowcontrolV1QueuingConfigurationSchema,
  IoK8sApiFlowcontrolV1ResourcePolicyRuleSchema,
  IoK8sApiFlowcontrolV1ServiceAccountSubjectSchema,
  IoK8sApiFlowcontrolV1SubjectSchema,
  IoK8sApiFlowcontrolV1UserSubjectSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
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
    IoK8sApiFlowcontrolV1ExemptPriorityLevelConfiguration:
      IoK8sApiFlowcontrolV1ExemptPriorityLevelConfigurationSchema,
    IoK8sApiFlowcontrolV1FlowDistinguisherMethod:
      IoK8sApiFlowcontrolV1FlowDistinguisherMethodSchema,
    IoK8sApiFlowcontrolV1FlowSchema: IoK8sApiFlowcontrolV1FlowSchemaSchema,
    IoK8sApiFlowcontrolV1FlowSchemaCondition: IoK8sApiFlowcontrolV1FlowSchemaConditionSchema,
    IoK8sApiFlowcontrolV1FlowSchemaList: IoK8sApiFlowcontrolV1FlowSchemaListSchema,
    IoK8sApiFlowcontrolV1FlowSchemaSpec: IoK8sApiFlowcontrolV1FlowSchemaSpecSchema,
    IoK8sApiFlowcontrolV1FlowSchemaStatus: IoK8sApiFlowcontrolV1FlowSchemaStatusSchema,
    IoK8sApiFlowcontrolV1GroupSubject: IoK8sApiFlowcontrolV1GroupSubjectSchema,
    IoK8sApiFlowcontrolV1LimitResponse: IoK8sApiFlowcontrolV1LimitResponseSchema,
    IoK8sApiFlowcontrolV1LimitedPriorityLevelConfiguration:
      IoK8sApiFlowcontrolV1LimitedPriorityLevelConfigurationSchema,
    IoK8sApiFlowcontrolV1NonResourcePolicyRule: IoK8sApiFlowcontrolV1NonResourcePolicyRuleSchema,
    IoK8sApiFlowcontrolV1PolicyRulesWithSubjects:
      IoK8sApiFlowcontrolV1PolicyRulesWithSubjectsSchema,
    IoK8sApiFlowcontrolV1PriorityLevelConfiguration:
      IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema,
    IoK8sApiFlowcontrolV1PriorityLevelConfigurationCondition:
      IoK8sApiFlowcontrolV1PriorityLevelConfigurationConditionSchema,
    IoK8sApiFlowcontrolV1PriorityLevelConfigurationList:
      IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema,
    IoK8sApiFlowcontrolV1PriorityLevelConfigurationReference:
      IoK8sApiFlowcontrolV1PriorityLevelConfigurationReferenceSchema,
    IoK8sApiFlowcontrolV1PriorityLevelConfigurationSpec:
      IoK8sApiFlowcontrolV1PriorityLevelConfigurationSpecSchema,
    IoK8sApiFlowcontrolV1PriorityLevelConfigurationStatus:
      IoK8sApiFlowcontrolV1PriorityLevelConfigurationStatusSchema,
    IoK8sApiFlowcontrolV1QueuingConfiguration: IoK8sApiFlowcontrolV1QueuingConfigurationSchema,
    IoK8sApiFlowcontrolV1ResourcePolicyRule: IoK8sApiFlowcontrolV1ResourcePolicyRuleSchema,
    IoK8sApiFlowcontrolV1ServiceAccountSubject: IoK8sApiFlowcontrolV1ServiceAccountSubjectSchema,
    IoK8sApiFlowcontrolV1Subject: IoK8sApiFlowcontrolV1SubjectSchema,
    IoK8sApiFlowcontrolV1UserSubject: IoK8sApiFlowcontrolV1UserSubjectSchema,
    IoK8sApimachineryPkgApisMetaV1APIResource: IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
    IoK8sApimachineryPkgApisMetaV1APIResourceList:
      IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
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
  .get('/apis/flowcontrol.apiserver.k8s.io/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['flowcontrolApiserver_v1'],
      description: 'get available resources',
      operationId: 'getFlowcontrolApiserverV1APIResources',
    },
  })
  .get('/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listFlowcontrolApiserverV1FlowSchemaQuery,
    response: { 200: 'IoK8sApiFlowcontrolV1FlowSchemaList', 401: t.Void() },
    detail: {
      tags: ['flowcontrolApiserver_v1'],
      description: 'list or watch objects of kind FlowSchema',
      operationId: 'listFlowcontrolApiserverV1FlowSchema',
    },
  })
  .post('/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createFlowcontrolApiserverV1FlowSchemaQuery,
    response: {
      200: 'IoK8sApiFlowcontrolV1FlowSchema',
      201: 'IoK8sApiFlowcontrolV1FlowSchema',
      202: 'IoK8sApiFlowcontrolV1FlowSchema',
      401: t.Void(),
    },
    detail: {
      tags: ['flowcontrolApiserver_v1'],
      description: 'create a FlowSchema',
      operationId: 'createFlowcontrolApiserverV1FlowSchema',
    },
  })
  .delete('/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteFlowcontrolApiserverV1CollectionFlowSchemaQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['flowcontrolApiserver_v1'],
      description: 'delete collection of FlowSchema',
      operationId: 'deleteFlowcontrolApiserverV1CollectionFlowSchema',
    },
  })
  .get('/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readFlowcontrolApiserverV1FlowSchemaParams,
    query: ApisModel.readFlowcontrolApiserverV1FlowSchemaQuery,
    response: { 200: 'IoK8sApiFlowcontrolV1FlowSchema', 401: t.Void() },
    detail: {
      tags: ['flowcontrolApiserver_v1'],
      description: 'read the specified FlowSchema',
      operationId: 'readFlowcontrolApiserverV1FlowSchema',
    },
  })
  .put('/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceFlowcontrolApiserverV1FlowSchemaParams,
    query: ApisModel.replaceFlowcontrolApiserverV1FlowSchemaQuery,
    response: {
      200: 'IoK8sApiFlowcontrolV1FlowSchema',
      201: 'IoK8sApiFlowcontrolV1FlowSchema',
      401: t.Void(),
    },
    detail: {
      tags: ['flowcontrolApiserver_v1'],
      description: 'replace the specified FlowSchema',
      operationId: 'replaceFlowcontrolApiserverV1FlowSchema',
    },
  })
  .delete('/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteFlowcontrolApiserverV1FlowSchemaParams,
    query: ApisModel.deleteFlowcontrolApiserverV1FlowSchemaQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['flowcontrolApiserver_v1'],
      description: 'delete a FlowSchema',
      operationId: 'deleteFlowcontrolApiserverV1FlowSchema',
    },
  })
  .patch('/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchFlowcontrolApiserverV1FlowSchemaParams,
    query: ApisModel.patchFlowcontrolApiserverV1FlowSchemaQuery,
    response: {
      200: 'IoK8sApiFlowcontrolV1FlowSchema',
      201: 'IoK8sApiFlowcontrolV1FlowSchema',
      401: t.Void(),
    },
    detail: {
      tags: ['flowcontrolApiserver_v1'],
      description: 'partially update the specified FlowSchema',
      operationId: 'patchFlowcontrolApiserverV1FlowSchema',
    },
  })
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readFlowcontrolApiserverV1FlowSchemaStatusParams,
      query: ApisModel.readFlowcontrolApiserverV1FlowSchemaStatusQuery,
      response: { 200: 'IoK8sApiFlowcontrolV1FlowSchema', 401: t.Void() },
      detail: {
        tags: ['flowcontrolApiserver_v1'],
        description: 'read status of the specified FlowSchema',
        operationId: 'readFlowcontrolApiserverV1FlowSchemaStatus',
      },
    },
  )
  .put(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceFlowcontrolApiserverV1FlowSchemaStatusParams,
      query: ApisModel.replaceFlowcontrolApiserverV1FlowSchemaStatusQuery,
      response: {
        200: 'IoK8sApiFlowcontrolV1FlowSchema',
        201: 'IoK8sApiFlowcontrolV1FlowSchema',
        401: t.Void(),
      },
      detail: {
        tags: ['flowcontrolApiserver_v1'],
        description: 'replace status of the specified FlowSchema',
        operationId: 'replaceFlowcontrolApiserverV1FlowSchemaStatus',
      },
    },
  )
  .patch(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchFlowcontrolApiserverV1FlowSchemaStatusParams,
      query: ApisModel.patchFlowcontrolApiserverV1FlowSchemaStatusQuery,
      response: {
        200: 'IoK8sApiFlowcontrolV1FlowSchema',
        201: 'IoK8sApiFlowcontrolV1FlowSchema',
        401: t.Void(),
      },
      detail: {
        tags: ['flowcontrolApiserver_v1'],
        description: 'partially update status of the specified FlowSchema',
        operationId: 'patchFlowcontrolApiserverV1FlowSchemaStatus',
      },
    },
  )
  .get('/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listFlowcontrolApiserverV1PriorityLevelConfigurationQuery,
    response: { 200: 'IoK8sApiFlowcontrolV1PriorityLevelConfigurationList', 401: t.Void() },
    detail: {
      tags: ['flowcontrolApiserver_v1'],
      description: 'list or watch objects of kind PriorityLevelConfiguration',
      operationId: 'listFlowcontrolApiserverV1PriorityLevelConfiguration',
    },
  })
  .post('/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createFlowcontrolApiserverV1PriorityLevelConfigurationQuery,
    response: {
      200: 'IoK8sApiFlowcontrolV1PriorityLevelConfiguration',
      201: 'IoK8sApiFlowcontrolV1PriorityLevelConfiguration',
      202: 'IoK8sApiFlowcontrolV1PriorityLevelConfiguration',
      401: t.Void(),
    },
    detail: {
      tags: ['flowcontrolApiserver_v1'],
      description: 'create a PriorityLevelConfiguration',
      operationId: 'createFlowcontrolApiserverV1PriorityLevelConfiguration',
    },
  })
  .delete('/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteFlowcontrolApiserverV1CollectionPriorityLevelConfigurationQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['flowcontrolApiserver_v1'],
      description: 'delete collection of PriorityLevelConfiguration',
      operationId: 'deleteFlowcontrolApiserverV1CollectionPriorityLevelConfiguration',
    },
  })
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readFlowcontrolApiserverV1PriorityLevelConfigurationParams,
      query: ApisModel.readFlowcontrolApiserverV1PriorityLevelConfigurationQuery,
      response: { 200: 'IoK8sApiFlowcontrolV1PriorityLevelConfiguration', 401: t.Void() },
      detail: {
        tags: ['flowcontrolApiserver_v1'],
        description: 'read the specified PriorityLevelConfiguration',
        operationId: 'readFlowcontrolApiserverV1PriorityLevelConfiguration',
      },
    },
  )
  .put(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceFlowcontrolApiserverV1PriorityLevelConfigurationParams,
      query: ApisModel.replaceFlowcontrolApiserverV1PriorityLevelConfigurationQuery,
      response: {
        200: 'IoK8sApiFlowcontrolV1PriorityLevelConfiguration',
        201: 'IoK8sApiFlowcontrolV1PriorityLevelConfiguration',
        401: t.Void(),
      },
      detail: {
        tags: ['flowcontrolApiserver_v1'],
        description: 'replace the specified PriorityLevelConfiguration',
        operationId: 'replaceFlowcontrolApiserverV1PriorityLevelConfiguration',
      },
    },
  )
  .delete(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteFlowcontrolApiserverV1PriorityLevelConfigurationParams,
      query: ApisModel.deleteFlowcontrolApiserverV1PriorityLevelConfigurationQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['flowcontrolApiserver_v1'],
        description: 'delete a PriorityLevelConfiguration',
        operationId: 'deleteFlowcontrolApiserverV1PriorityLevelConfiguration',
      },
    },
  )
  .patch(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchFlowcontrolApiserverV1PriorityLevelConfigurationParams,
      query: ApisModel.patchFlowcontrolApiserverV1PriorityLevelConfigurationQuery,
      response: {
        200: 'IoK8sApiFlowcontrolV1PriorityLevelConfiguration',
        201: 'IoK8sApiFlowcontrolV1PriorityLevelConfiguration',
        401: t.Void(),
      },
      detail: {
        tags: ['flowcontrolApiserver_v1'],
        description: 'partially update the specified PriorityLevelConfiguration',
        operationId: 'patchFlowcontrolApiserverV1PriorityLevelConfiguration',
      },
    },
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readFlowcontrolApiserverV1PriorityLevelConfigurationStatusParams,
      query: ApisModel.readFlowcontrolApiserverV1PriorityLevelConfigurationStatusQuery,
      response: { 200: 'IoK8sApiFlowcontrolV1PriorityLevelConfiguration', 401: t.Void() },
      detail: {
        tags: ['flowcontrolApiserver_v1'],
        description: 'read status of the specified PriorityLevelConfiguration',
        operationId: 'readFlowcontrolApiserverV1PriorityLevelConfigurationStatus',
      },
    },
  )
  .put(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceFlowcontrolApiserverV1PriorityLevelConfigurationStatusParams,
      query: ApisModel.replaceFlowcontrolApiserverV1PriorityLevelConfigurationStatusQuery,
      response: {
        200: 'IoK8sApiFlowcontrolV1PriorityLevelConfiguration',
        201: 'IoK8sApiFlowcontrolV1PriorityLevelConfiguration',
        401: t.Void(),
      },
      detail: {
        tags: ['flowcontrolApiserver_v1'],
        description: 'replace status of the specified PriorityLevelConfiguration',
        operationId: 'replaceFlowcontrolApiserverV1PriorityLevelConfigurationStatus',
      },
    },
  )
  .patch(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchFlowcontrolApiserverV1PriorityLevelConfigurationStatusParams,
      query: ApisModel.patchFlowcontrolApiserverV1PriorityLevelConfigurationStatusQuery,
      response: {
        200: 'IoK8sApiFlowcontrolV1PriorityLevelConfiguration',
        201: 'IoK8sApiFlowcontrolV1PriorityLevelConfiguration',
        401: t.Void(),
      },
      detail: {
        tags: ['flowcontrolApiserver_v1'],
        description: 'partially update status of the specified PriorityLevelConfiguration',
        operationId: 'patchFlowcontrolApiserverV1PriorityLevelConfigurationStatus',
      },
    },
  )
  .get('/apis/flowcontrol.apiserver.k8s.io/v1/watch/flowschemas', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchFlowcontrolApiserverV1FlowSchemaListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['flowcontrolApiserver_v1'],
      description:
        "watch individual changes to a list of FlowSchema. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchFlowcontrolApiserverV1FlowSchemaList',
    },
  })
  .get('/apis/flowcontrol.apiserver.k8s.io/v1/watch/flowschemas/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchFlowcontrolApiserverV1FlowSchemaParams,
    query: ApisModel.watchFlowcontrolApiserverV1FlowSchemaQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['flowcontrolApiserver_v1'],
      description:
        "watch changes to an object of kind FlowSchema. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchFlowcontrolApiserverV1FlowSchema',
    },
  })
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/prioritylevelconfigurations',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: ApisModel.watchFlowcontrolApiserverV1PriorityLevelConfigurationListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['flowcontrolApiserver_v1'],
        description:
          "watch individual changes to a list of PriorityLevelConfiguration. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchFlowcontrolApiserverV1PriorityLevelConfigurationList',
      },
    },
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/prioritylevelconfigurations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchFlowcontrolApiserverV1PriorityLevelConfigurationParams,
      query: ApisModel.watchFlowcontrolApiserverV1PriorityLevelConfigurationQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['flowcontrolApiserver_v1'],
        description:
          "watch changes to an object of kind PriorityLevelConfiguration. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchFlowcontrolApiserverV1PriorityLevelConfiguration',
      },
    },
  )
