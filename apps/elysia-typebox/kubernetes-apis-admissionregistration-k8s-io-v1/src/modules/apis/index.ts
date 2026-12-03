import { Elysia, t } from 'elysia'
import {
  IoK8sApiAdmissionregistrationV1ApplyConfigurationSchema,
  IoK8sApiAdmissionregistrationV1AuditAnnotationSchema,
  IoK8sApiAdmissionregistrationV1ExpressionWarningSchema,
  IoK8sApiAdmissionregistrationV1JSONPatchSchema,
  IoK8sApiAdmissionregistrationV1MatchConditionSchema,
  IoK8sApiAdmissionregistrationV1MatchResourcesSchema,
  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema,
  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingListSchema,
  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSpecSchema,
  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyListSchema,
  IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySpecSchema,
  IoK8sApiAdmissionregistrationV1MutatingWebhookSchema,
  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
  IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationListSchema,
  IoK8sApiAdmissionregistrationV1MutationSchema,
  IoK8sApiAdmissionregistrationV1NamedRuleWithOperationsSchema,
  IoK8sApiAdmissionregistrationV1ParamKindSchema,
  IoK8sApiAdmissionregistrationV1ParamRefSchema,
  IoK8sApiAdmissionregistrationV1RuleWithOperationsSchema,
  IoK8sApiAdmissionregistrationV1ServiceReferenceSchema,
  IoK8sApiAdmissionregistrationV1TypeCheckingSchema,
  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema,
  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingListSchema,
  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSpecSchema,
  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyListSchema,
  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySpecSchema,
  IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyStatusSchema,
  IoK8sApiAdmissionregistrationV1ValidatingWebhookSchema,
  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
  IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationListSchema,
  IoK8sApiAdmissionregistrationV1ValidationSchema,
  IoK8sApiAdmissionregistrationV1VariableSchema,
  IoK8sApiAdmissionregistrationV1WebhookClientConfigSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1ConditionSchema,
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
    IoK8sApiAdmissionregistrationV1ApplyConfiguration:
      IoK8sApiAdmissionregistrationV1ApplyConfigurationSchema,
    IoK8sApiAdmissionregistrationV1AuditAnnotation:
      IoK8sApiAdmissionregistrationV1AuditAnnotationSchema,
    IoK8sApiAdmissionregistrationV1ExpressionWarning:
      IoK8sApiAdmissionregistrationV1ExpressionWarningSchema,
    IoK8sApiAdmissionregistrationV1JSONPatch: IoK8sApiAdmissionregistrationV1JSONPatchSchema,
    IoK8sApiAdmissionregistrationV1MatchCondition:
      IoK8sApiAdmissionregistrationV1MatchConditionSchema,
    IoK8sApiAdmissionregistrationV1MatchResources:
      IoK8sApiAdmissionregistrationV1MatchResourcesSchema,
    IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicy:
      IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySchema,
    IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBinding:
      IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSchema,
    IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingList:
      IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingListSchema,
    IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSpec:
      IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingSpecSchema,
    IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyList:
      IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyListSchema,
    IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySpec:
      IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicySpecSchema,
    IoK8sApiAdmissionregistrationV1MutatingWebhook:
      IoK8sApiAdmissionregistrationV1MutatingWebhookSchema,
    IoK8sApiAdmissionregistrationV1MutatingWebhookConfiguration:
      IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationSchema,
    IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationList:
      IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationListSchema,
    IoK8sApiAdmissionregistrationV1Mutation: IoK8sApiAdmissionregistrationV1MutationSchema,
    IoK8sApiAdmissionregistrationV1NamedRuleWithOperations:
      IoK8sApiAdmissionregistrationV1NamedRuleWithOperationsSchema,
    IoK8sApiAdmissionregistrationV1ParamKind: IoK8sApiAdmissionregistrationV1ParamKindSchema,
    IoK8sApiAdmissionregistrationV1ParamRef: IoK8sApiAdmissionregistrationV1ParamRefSchema,
    IoK8sApiAdmissionregistrationV1RuleWithOperations:
      IoK8sApiAdmissionregistrationV1RuleWithOperationsSchema,
    IoK8sApiAdmissionregistrationV1ServiceReference:
      IoK8sApiAdmissionregistrationV1ServiceReferenceSchema,
    IoK8sApiAdmissionregistrationV1TypeChecking: IoK8sApiAdmissionregistrationV1TypeCheckingSchema,
    IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicy:
      IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySchema,
    IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBinding:
      IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSchema,
    IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingList:
      IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingListSchema,
    IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSpec:
      IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingSpecSchema,
    IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyList:
      IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyListSchema,
    IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySpec:
      IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicySpecSchema,
    IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyStatus:
      IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyStatusSchema,
    IoK8sApiAdmissionregistrationV1ValidatingWebhook:
      IoK8sApiAdmissionregistrationV1ValidatingWebhookSchema,
    IoK8sApiAdmissionregistrationV1ValidatingWebhookConfiguration:
      IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationSchema,
    IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationList:
      IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationListSchema,
    IoK8sApiAdmissionregistrationV1Validation: IoK8sApiAdmissionregistrationV1ValidationSchema,
    IoK8sApiAdmissionregistrationV1Variable: IoK8sApiAdmissionregistrationV1VariableSchema,
    IoK8sApiAdmissionregistrationV1WebhookClientConfig:
      IoK8sApiAdmissionregistrationV1WebhookClientConfigSchema,
    IoK8sApimachineryPkgApisMetaV1APIResource: IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
    IoK8sApimachineryPkgApisMetaV1APIResourceList:
      IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
    IoK8sApimachineryPkgApisMetaV1Condition: IoK8sApimachineryPkgApisMetaV1ConditionSchema,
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
  .get('/apis/admissionregistration.k8s.io/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['admissionregistration_v1'],
      description: 'get available resources',
      operationId: 'getAdmissionregistrationV1APIResources',
    },
  })
  .get('/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listAdmissionregistrationV1MutatingAdmissionPolicyQuery,
    response: { 200: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyList', 401: t.Void() },
    detail: {
      tags: ['admissionregistration_v1'],
      description: 'list or watch objects of kind MutatingAdmissionPolicy',
      operationId: 'listAdmissionregistrationV1MutatingAdmissionPolicy',
    },
  })
  .post('/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createAdmissionregistrationV1MutatingAdmissionPolicyQuery,
    response: {
      200: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicy',
      201: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicy',
      202: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicy',
      401: t.Void(),
    },
    detail: {
      tags: ['admissionregistration_v1'],
      description: 'create a MutatingAdmissionPolicy',
      operationId: 'createAdmissionregistrationV1MutatingAdmissionPolicy',
    },
  })
  .delete('/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteAdmissionregistrationV1CollectionMutatingAdmissionPolicyQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['admissionregistration_v1'],
      description: 'delete collection of MutatingAdmissionPolicy',
      operationId: 'deleteAdmissionregistrationV1CollectionMutatingAdmissionPolicy',
    },
  })
  .get(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readAdmissionregistrationV1MutatingAdmissionPolicyParams,
      query: ApisModel.readAdmissionregistrationV1MutatingAdmissionPolicyQuery,
      response: { 200: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicy', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'read the specified MutatingAdmissionPolicy',
        operationId: 'readAdmissionregistrationV1MutatingAdmissionPolicy',
      },
    },
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceAdmissionregistrationV1MutatingAdmissionPolicyParams,
      query: ApisModel.replaceAdmissionregistrationV1MutatingAdmissionPolicyQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicy',
        201: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicy',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'replace the specified MutatingAdmissionPolicy',
        operationId: 'replaceAdmissionregistrationV1MutatingAdmissionPolicy',
      },
    },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteAdmissionregistrationV1MutatingAdmissionPolicyParams,
      query: ApisModel.deleteAdmissionregistrationV1MutatingAdmissionPolicyQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'delete a MutatingAdmissionPolicy',
        operationId: 'deleteAdmissionregistrationV1MutatingAdmissionPolicy',
      },
    },
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicies/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchAdmissionregistrationV1MutatingAdmissionPolicyParams,
      query: ApisModel.patchAdmissionregistrationV1MutatingAdmissionPolicyQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicy',
        201: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicy',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'partially update the specified MutatingAdmissionPolicy',
        operationId: 'patchAdmissionregistrationV1MutatingAdmissionPolicy',
      },
    },
  )
  .get('/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listAdmissionregistrationV1MutatingAdmissionPolicyBindingQuery,
    response: {
      200: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBindingList',
      401: t.Void(),
    },
    detail: {
      tags: ['admissionregistration_v1'],
      description: 'list or watch objects of kind MutatingAdmissionPolicyBinding',
      operationId: 'listAdmissionregistrationV1MutatingAdmissionPolicyBinding',
    },
  })
  .post(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: ApisModel.createAdmissionregistrationV1MutatingAdmissionPolicyBindingQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBinding',
        201: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBinding',
        202: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBinding',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'create a MutatingAdmissionPolicyBinding',
        operationId: 'createAdmissionregistrationV1MutatingAdmissionPolicyBinding',
      },
    },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: ApisModel.deleteAdmissionregistrationV1CollectionMutatingAdmissionPolicyBindingQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'delete collection of MutatingAdmissionPolicyBinding',
        operationId: 'deleteAdmissionregistrationV1CollectionMutatingAdmissionPolicyBinding',
      },
    },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readAdmissionregistrationV1MutatingAdmissionPolicyBindingParams,
      query: ApisModel.readAdmissionregistrationV1MutatingAdmissionPolicyBindingQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBinding',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'read the specified MutatingAdmissionPolicyBinding',
        operationId: 'readAdmissionregistrationV1MutatingAdmissionPolicyBinding',
      },
    },
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceAdmissionregistrationV1MutatingAdmissionPolicyBindingParams,
      query: ApisModel.replaceAdmissionregistrationV1MutatingAdmissionPolicyBindingQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBinding',
        201: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBinding',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'replace the specified MutatingAdmissionPolicyBinding',
        operationId: 'replaceAdmissionregistrationV1MutatingAdmissionPolicyBinding',
      },
    },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteAdmissionregistrationV1MutatingAdmissionPolicyBindingParams,
      query: ApisModel.deleteAdmissionregistrationV1MutatingAdmissionPolicyBindingQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'delete a MutatingAdmissionPolicyBinding',
        operationId: 'deleteAdmissionregistrationV1MutatingAdmissionPolicyBinding',
      },
    },
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/mutatingadmissionpolicybindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchAdmissionregistrationV1MutatingAdmissionPolicyBindingParams,
      query: ApisModel.patchAdmissionregistrationV1MutatingAdmissionPolicyBindingQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBinding',
        201: 'IoK8sApiAdmissionregistrationV1MutatingAdmissionPolicyBinding',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'partially update the specified MutatingAdmissionPolicyBinding',
        operationId: 'patchAdmissionregistrationV1MutatingAdmissionPolicyBinding',
      },
    },
  )
  .get('/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listAdmissionregistrationV1MutatingWebhookConfigurationQuery,
    response: {
      200: 'IoK8sApiAdmissionregistrationV1MutatingWebhookConfigurationList',
      401: t.Void(),
    },
    detail: {
      tags: ['admissionregistration_v1'],
      description: 'list or watch objects of kind MutatingWebhookConfiguration',
      operationId: 'listAdmissionregistrationV1MutatingWebhookConfiguration',
    },
  })
  .post('/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createAdmissionregistrationV1MutatingWebhookConfigurationQuery,
    response: {
      200: 'IoK8sApiAdmissionregistrationV1MutatingWebhookConfiguration',
      201: 'IoK8sApiAdmissionregistrationV1MutatingWebhookConfiguration',
      202: 'IoK8sApiAdmissionregistrationV1MutatingWebhookConfiguration',
      401: t.Void(),
    },
    detail: {
      tags: ['admissionregistration_v1'],
      description: 'create a MutatingWebhookConfiguration',
      operationId: 'createAdmissionregistrationV1MutatingWebhookConfiguration',
    },
  })
  .delete(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: ApisModel.deleteAdmissionregistrationV1CollectionMutatingWebhookConfigurationQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'delete collection of MutatingWebhookConfiguration',
        operationId: 'deleteAdmissionregistrationV1CollectionMutatingWebhookConfiguration',
      },
    },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readAdmissionregistrationV1MutatingWebhookConfigurationParams,
      query: ApisModel.readAdmissionregistrationV1MutatingWebhookConfigurationQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1MutatingWebhookConfiguration',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'read the specified MutatingWebhookConfiguration',
        operationId: 'readAdmissionregistrationV1MutatingWebhookConfiguration',
      },
    },
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceAdmissionregistrationV1MutatingWebhookConfigurationParams,
      query: ApisModel.replaceAdmissionregistrationV1MutatingWebhookConfigurationQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1MutatingWebhookConfiguration',
        201: 'IoK8sApiAdmissionregistrationV1MutatingWebhookConfiguration',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'replace the specified MutatingWebhookConfiguration',
        operationId: 'replaceAdmissionregistrationV1MutatingWebhookConfiguration',
      },
    },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteAdmissionregistrationV1MutatingWebhookConfigurationParams,
      query: ApisModel.deleteAdmissionregistrationV1MutatingWebhookConfigurationQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'delete a MutatingWebhookConfiguration',
        operationId: 'deleteAdmissionregistrationV1MutatingWebhookConfiguration',
      },
    },
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/mutatingwebhookconfigurations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchAdmissionregistrationV1MutatingWebhookConfigurationParams,
      query: ApisModel.patchAdmissionregistrationV1MutatingWebhookConfigurationQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1MutatingWebhookConfiguration',
        201: 'IoK8sApiAdmissionregistrationV1MutatingWebhookConfiguration',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'partially update the specified MutatingWebhookConfiguration',
        operationId: 'patchAdmissionregistrationV1MutatingWebhookConfiguration',
      },
    },
  )
  .get('/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listAdmissionregistrationV1ValidatingAdmissionPolicyQuery,
    response: {
      200: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyList',
      401: t.Void(),
    },
    detail: {
      tags: ['admissionregistration_v1'],
      description: 'list or watch objects of kind ValidatingAdmissionPolicy',
      operationId: 'listAdmissionregistrationV1ValidatingAdmissionPolicy',
    },
  })
  .post('/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createAdmissionregistrationV1ValidatingAdmissionPolicyQuery,
    response: {
      200: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicy',
      201: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicy',
      202: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicy',
      401: t.Void(),
    },
    detail: {
      tags: ['admissionregistration_v1'],
      description: 'create a ValidatingAdmissionPolicy',
      operationId: 'createAdmissionregistrationV1ValidatingAdmissionPolicy',
    },
  })
  .delete('/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteAdmissionregistrationV1CollectionValidatingAdmissionPolicyQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['admissionregistration_v1'],
      description: 'delete collection of ValidatingAdmissionPolicy',
      operationId: 'deleteAdmissionregistrationV1CollectionValidatingAdmissionPolicy',
    },
  })
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readAdmissionregistrationV1ValidatingAdmissionPolicyParams,
      query: ApisModel.readAdmissionregistrationV1ValidatingAdmissionPolicyQuery,
      response: { 200: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicy', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'read the specified ValidatingAdmissionPolicy',
        operationId: 'readAdmissionregistrationV1ValidatingAdmissionPolicy',
      },
    },
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceAdmissionregistrationV1ValidatingAdmissionPolicyParams,
      query: ApisModel.replaceAdmissionregistrationV1ValidatingAdmissionPolicyQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicy',
        201: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicy',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'replace the specified ValidatingAdmissionPolicy',
        operationId: 'replaceAdmissionregistrationV1ValidatingAdmissionPolicy',
      },
    },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteAdmissionregistrationV1ValidatingAdmissionPolicyParams,
      query: ApisModel.deleteAdmissionregistrationV1ValidatingAdmissionPolicyQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'delete a ValidatingAdmissionPolicy',
        operationId: 'deleteAdmissionregistrationV1ValidatingAdmissionPolicy',
      },
    },
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchAdmissionregistrationV1ValidatingAdmissionPolicyParams,
      query: ApisModel.patchAdmissionregistrationV1ValidatingAdmissionPolicyQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicy',
        201: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicy',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'partially update the specified ValidatingAdmissionPolicy',
        operationId: 'patchAdmissionregistrationV1ValidatingAdmissionPolicy',
      },
    },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readAdmissionregistrationV1ValidatingAdmissionPolicyStatusParams,
      query: ApisModel.readAdmissionregistrationV1ValidatingAdmissionPolicyStatusQuery,
      response: { 200: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicy', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'read status of the specified ValidatingAdmissionPolicy',
        operationId: 'readAdmissionregistrationV1ValidatingAdmissionPolicyStatus',
      },
    },
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceAdmissionregistrationV1ValidatingAdmissionPolicyStatusParams,
      query: ApisModel.replaceAdmissionregistrationV1ValidatingAdmissionPolicyStatusQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicy',
        201: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicy',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'replace status of the specified ValidatingAdmissionPolicy',
        operationId: 'replaceAdmissionregistrationV1ValidatingAdmissionPolicyStatus',
      },
    },
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicies/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchAdmissionregistrationV1ValidatingAdmissionPolicyStatusParams,
      query: ApisModel.patchAdmissionregistrationV1ValidatingAdmissionPolicyStatusQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicy',
        201: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicy',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'partially update status of the specified ValidatingAdmissionPolicy',
        operationId: 'patchAdmissionregistrationV1ValidatingAdmissionPolicyStatus',
      },
    },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: ApisModel.listAdmissionregistrationV1ValidatingAdmissionPolicyBindingQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBindingList',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'list or watch objects of kind ValidatingAdmissionPolicyBinding',
        operationId: 'listAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
      },
    },
  )
  .post(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: ApisModel.createAdmissionregistrationV1ValidatingAdmissionPolicyBindingQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
        201: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
        202: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'create a ValidatingAdmissionPolicyBinding',
        operationId: 'createAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
      },
    },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: ApisModel.deleteAdmissionregistrationV1CollectionValidatingAdmissionPolicyBindingQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'delete collection of ValidatingAdmissionPolicyBinding',
        operationId: 'deleteAdmissionregistrationV1CollectionValidatingAdmissionPolicyBinding',
      },
    },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readAdmissionregistrationV1ValidatingAdmissionPolicyBindingParams,
      query: ApisModel.readAdmissionregistrationV1ValidatingAdmissionPolicyBindingQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'read the specified ValidatingAdmissionPolicyBinding',
        operationId: 'readAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
      },
    },
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceAdmissionregistrationV1ValidatingAdmissionPolicyBindingParams,
      query: ApisModel.replaceAdmissionregistrationV1ValidatingAdmissionPolicyBindingQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
        201: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'replace the specified ValidatingAdmissionPolicyBinding',
        operationId: 'replaceAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
      },
    },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteAdmissionregistrationV1ValidatingAdmissionPolicyBindingParams,
      query: ApisModel.deleteAdmissionregistrationV1ValidatingAdmissionPolicyBindingQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'delete a ValidatingAdmissionPolicyBinding',
        operationId: 'deleteAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
      },
    },
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/validatingadmissionpolicybindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchAdmissionregistrationV1ValidatingAdmissionPolicyBindingParams,
      query: ApisModel.patchAdmissionregistrationV1ValidatingAdmissionPolicyBindingQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
        201: 'IoK8sApiAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'partially update the specified ValidatingAdmissionPolicyBinding',
        operationId: 'patchAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
      },
    },
  )
  .get('/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listAdmissionregistrationV1ValidatingWebhookConfigurationQuery,
    response: {
      200: 'IoK8sApiAdmissionregistrationV1ValidatingWebhookConfigurationList',
      401: t.Void(),
    },
    detail: {
      tags: ['admissionregistration_v1'],
      description: 'list or watch objects of kind ValidatingWebhookConfiguration',
      operationId: 'listAdmissionregistrationV1ValidatingWebhookConfiguration',
    },
  })
  .post(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: ApisModel.createAdmissionregistrationV1ValidatingWebhookConfigurationQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1ValidatingWebhookConfiguration',
        201: 'IoK8sApiAdmissionregistrationV1ValidatingWebhookConfiguration',
        202: 'IoK8sApiAdmissionregistrationV1ValidatingWebhookConfiguration',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'create a ValidatingWebhookConfiguration',
        operationId: 'createAdmissionregistrationV1ValidatingWebhookConfiguration',
      },
    },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: ApisModel.deleteAdmissionregistrationV1CollectionValidatingWebhookConfigurationQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'delete collection of ValidatingWebhookConfiguration',
        operationId: 'deleteAdmissionregistrationV1CollectionValidatingWebhookConfiguration',
      },
    },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readAdmissionregistrationV1ValidatingWebhookConfigurationParams,
      query: ApisModel.readAdmissionregistrationV1ValidatingWebhookConfigurationQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1ValidatingWebhookConfiguration',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'read the specified ValidatingWebhookConfiguration',
        operationId: 'readAdmissionregistrationV1ValidatingWebhookConfiguration',
      },
    },
  )
  .put(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceAdmissionregistrationV1ValidatingWebhookConfigurationParams,
      query: ApisModel.replaceAdmissionregistrationV1ValidatingWebhookConfigurationQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1ValidatingWebhookConfiguration',
        201: 'IoK8sApiAdmissionregistrationV1ValidatingWebhookConfiguration',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'replace the specified ValidatingWebhookConfiguration',
        operationId: 'replaceAdmissionregistrationV1ValidatingWebhookConfiguration',
      },
    },
  )
  .delete(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteAdmissionregistrationV1ValidatingWebhookConfigurationParams,
      query: ApisModel.deleteAdmissionregistrationV1ValidatingWebhookConfigurationQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'delete a ValidatingWebhookConfiguration',
        operationId: 'deleteAdmissionregistrationV1ValidatingWebhookConfiguration',
      },
    },
  )
  .patch(
    '/apis/admissionregistration.k8s.io/v1/validatingwebhookconfigurations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchAdmissionregistrationV1ValidatingWebhookConfigurationParams,
      query: ApisModel.patchAdmissionregistrationV1ValidatingWebhookConfigurationQuery,
      response: {
        200: 'IoK8sApiAdmissionregistrationV1ValidatingWebhookConfiguration',
        201: 'IoK8sApiAdmissionregistrationV1ValidatingWebhookConfiguration',
        401: t.Void(),
      },
      detail: {
        tags: ['admissionregistration_v1'],
        description: 'partially update the specified ValidatingWebhookConfiguration',
        operationId: 'patchAdmissionregistrationV1ValidatingWebhookConfiguration',
      },
    },
  )
  .get('/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicies', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchAdmissionregistrationV1MutatingAdmissionPolicyListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['admissionregistration_v1'],
      description:
        "watch individual changes to a list of MutatingAdmissionPolicy. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAdmissionregistrationV1MutatingAdmissionPolicyList',
    },
  })
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicies/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchAdmissionregistrationV1MutatingAdmissionPolicyParams,
      query: ApisModel.watchAdmissionregistrationV1MutatingAdmissionPolicyQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description:
          "watch changes to an object of kind MutatingAdmissionPolicy. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchAdmissionregistrationV1MutatingAdmissionPolicy',
      },
    },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicybindings',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: ApisModel.watchAdmissionregistrationV1MutatingAdmissionPolicyBindingListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description:
          "watch individual changes to a list of MutatingAdmissionPolicyBinding. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchAdmissionregistrationV1MutatingAdmissionPolicyBindingList',
      },
    },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingadmissionpolicybindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchAdmissionregistrationV1MutatingAdmissionPolicyBindingParams,
      query: ApisModel.watchAdmissionregistrationV1MutatingAdmissionPolicyBindingQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description:
          "watch changes to an object of kind MutatingAdmissionPolicyBinding. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchAdmissionregistrationV1MutatingAdmissionPolicyBinding',
      },
    },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingwebhookconfigurations',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: ApisModel.watchAdmissionregistrationV1MutatingWebhookConfigurationListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description:
          "watch individual changes to a list of MutatingWebhookConfiguration. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchAdmissionregistrationV1MutatingWebhookConfigurationList',
      },
    },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/mutatingwebhookconfigurations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchAdmissionregistrationV1MutatingWebhookConfigurationParams,
      query: ApisModel.watchAdmissionregistrationV1MutatingWebhookConfigurationQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description:
          "watch changes to an object of kind MutatingWebhookConfiguration. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchAdmissionregistrationV1MutatingWebhookConfiguration',
      },
    },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicies',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: ApisModel.watchAdmissionregistrationV1ValidatingAdmissionPolicyListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description:
          "watch individual changes to a list of ValidatingAdmissionPolicy. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchAdmissionregistrationV1ValidatingAdmissionPolicyList',
      },
    },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicies/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchAdmissionregistrationV1ValidatingAdmissionPolicyParams,
      query: ApisModel.watchAdmissionregistrationV1ValidatingAdmissionPolicyQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description:
          "watch changes to an object of kind ValidatingAdmissionPolicy. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchAdmissionregistrationV1ValidatingAdmissionPolicy',
      },
    },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicybindings',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: ApisModel.watchAdmissionregistrationV1ValidatingAdmissionPolicyBindingListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description:
          "watch individual changes to a list of ValidatingAdmissionPolicyBinding. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchAdmissionregistrationV1ValidatingAdmissionPolicyBindingList',
      },
    },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingadmissionpolicybindings/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchAdmissionregistrationV1ValidatingAdmissionPolicyBindingParams,
      query: ApisModel.watchAdmissionregistrationV1ValidatingAdmissionPolicyBindingQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description:
          "watch changes to an object of kind ValidatingAdmissionPolicyBinding. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchAdmissionregistrationV1ValidatingAdmissionPolicyBinding',
      },
    },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingwebhookconfigurations',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: ApisModel.watchAdmissionregistrationV1ValidatingWebhookConfigurationListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description:
          "watch individual changes to a list of ValidatingWebhookConfiguration. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchAdmissionregistrationV1ValidatingWebhookConfigurationList',
      },
    },
  )
  .get(
    '/apis/admissionregistration.k8s.io/v1/watch/validatingwebhookconfigurations/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchAdmissionregistrationV1ValidatingWebhookConfigurationParams,
      query: ApisModel.watchAdmissionregistrationV1ValidatingWebhookConfigurationQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['admissionregistration_v1'],
        description:
          "watch changes to an object of kind ValidatingWebhookConfiguration. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchAdmissionregistrationV1ValidatingWebhookConfiguration',
      },
    },
  )
