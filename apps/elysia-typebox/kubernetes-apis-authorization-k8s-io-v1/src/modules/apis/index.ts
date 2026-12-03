import { Elysia, t } from 'elysia'
import {
  IoK8sApiAuthorizationV1AuthorizationOptionsSchema,
  IoK8sApiAuthorizationV1ConditionSchema,
  IoK8sApiAuthorizationV1ConditionsAwareDecisionSchema,
  IoK8sApiAuthorizationV1ConditionsMapSchema,
  IoK8sApiAuthorizationV1FieldSelectorAttributesSchema,
  IoK8sApiAuthorizationV1LabelSelectorAttributesSchema,
  IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema,
  IoK8sApiAuthorizationV1NamedConditionsAwareDecisionSchema,
  IoK8sApiAuthorizationV1NonResourceAttributesSchema,
  IoK8sApiAuthorizationV1NonResourceRuleSchema,
  IoK8sApiAuthorizationV1ResourceAttributesSchema,
  IoK8sApiAuthorizationV1ResourceRuleSchema,
  IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema,
  IoK8sApiAuthorizationV1SelfSubjectAccessReviewSpecSchema,
  IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema,
  IoK8sApiAuthorizationV1SelfSubjectRulesReviewSpecSchema,
  IoK8sApiAuthorizationV1SubjectAccessReviewSchema,
  IoK8sApiAuthorizationV1SubjectAccessReviewSpecSchema,
  IoK8sApiAuthorizationV1SubjectAccessReviewStatusSchema,
  IoK8sApiAuthorizationV1SubjectRulesReviewStatusSchema,
  IoK8sApiAuthorizationV1UnconditionalDecisionSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1FieldSelectorRequirementSchema,
  IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
  IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema,
  IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema,
  IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema,
  IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema,
  IoK8sApimachineryPkgApisMetaV1TimeSchema,
} from '../../components/schemas'
import { ApisModel } from './model'

export const apis = new Elysia()
  .model({
    IoK8sApiAuthorizationV1AuthorizationOptions: IoK8sApiAuthorizationV1AuthorizationOptionsSchema,
    IoK8sApiAuthorizationV1Condition: IoK8sApiAuthorizationV1ConditionSchema,
    IoK8sApiAuthorizationV1ConditionsAwareDecision:
      IoK8sApiAuthorizationV1ConditionsAwareDecisionSchema,
    IoK8sApiAuthorizationV1ConditionsMap: IoK8sApiAuthorizationV1ConditionsMapSchema,
    IoK8sApiAuthorizationV1FieldSelectorAttributes:
      IoK8sApiAuthorizationV1FieldSelectorAttributesSchema,
    IoK8sApiAuthorizationV1LabelSelectorAttributes:
      IoK8sApiAuthorizationV1LabelSelectorAttributesSchema,
    IoK8sApiAuthorizationV1LocalSubjectAccessReview:
      IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema,
    IoK8sApiAuthorizationV1NamedConditionsAwareDecision:
      IoK8sApiAuthorizationV1NamedConditionsAwareDecisionSchema,
    IoK8sApiAuthorizationV1NonResourceAttributes:
      IoK8sApiAuthorizationV1NonResourceAttributesSchema,
    IoK8sApiAuthorizationV1NonResourceRule: IoK8sApiAuthorizationV1NonResourceRuleSchema,
    IoK8sApiAuthorizationV1ResourceAttributes: IoK8sApiAuthorizationV1ResourceAttributesSchema,
    IoK8sApiAuthorizationV1ResourceRule: IoK8sApiAuthorizationV1ResourceRuleSchema,
    IoK8sApiAuthorizationV1SelfSubjectAccessReview:
      IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema,
    IoK8sApiAuthorizationV1SelfSubjectAccessReviewSpec:
      IoK8sApiAuthorizationV1SelfSubjectAccessReviewSpecSchema,
    IoK8sApiAuthorizationV1SelfSubjectRulesReview:
      IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema,
    IoK8sApiAuthorizationV1SelfSubjectRulesReviewSpec:
      IoK8sApiAuthorizationV1SelfSubjectRulesReviewSpecSchema,
    IoK8sApiAuthorizationV1SubjectAccessReview: IoK8sApiAuthorizationV1SubjectAccessReviewSchema,
    IoK8sApiAuthorizationV1SubjectAccessReviewSpec:
      IoK8sApiAuthorizationV1SubjectAccessReviewSpecSchema,
    IoK8sApiAuthorizationV1SubjectAccessReviewStatus:
      IoK8sApiAuthorizationV1SubjectAccessReviewStatusSchema,
    IoK8sApiAuthorizationV1SubjectRulesReviewStatus:
      IoK8sApiAuthorizationV1SubjectRulesReviewStatusSchema,
    IoK8sApiAuthorizationV1UnconditionalDecision:
      IoK8sApiAuthorizationV1UnconditionalDecisionSchema,
    IoK8sApimachineryPkgApisMetaV1APIResource: IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
    IoK8sApimachineryPkgApisMetaV1APIResourceList:
      IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
    IoK8sApimachineryPkgApisMetaV1FieldSelectorRequirement:
      IoK8sApimachineryPkgApisMetaV1FieldSelectorRequirementSchema,
    IoK8sApimachineryPkgApisMetaV1FieldsV1: IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
    IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirement:
      IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema,
    IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntry:
      IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema,
    IoK8sApimachineryPkgApisMetaV1ObjectMeta: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema,
    IoK8sApimachineryPkgApisMetaV1OwnerReference:
      IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema,
    IoK8sApimachineryPkgApisMetaV1Time: IoK8sApimachineryPkgApisMetaV1TimeSchema,
  })
  .get('/apis/authorization.k8s.io/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['authorization_v1'],
      description: 'get available resources',
      operationId: 'getAuthorizationV1APIResources',
    },
  })
  .post(
    '/apis/authorization.k8s.io/v1/namespaces/:namespace/localsubjectaccessreviews',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.createAuthorizationV1NamespacedLocalSubjectAccessReviewParams,
      query: ApisModel.createAuthorizationV1NamespacedLocalSubjectAccessReviewQuery,
      response: {
        200: 'IoK8sApiAuthorizationV1LocalSubjectAccessReview',
        201: 'IoK8sApiAuthorizationV1LocalSubjectAccessReview',
        202: 'IoK8sApiAuthorizationV1LocalSubjectAccessReview',
        401: t.Void(),
      },
      detail: {
        tags: ['authorization_v1'],
        description: 'create a LocalSubjectAccessReview',
        operationId: 'createAuthorizationV1NamespacedLocalSubjectAccessReview',
      },
    },
  )
  .post('/apis/authorization.k8s.io/v1/selfsubjectaccessreviews', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createAuthorizationV1SelfSubjectAccessReviewQuery,
    response: {
      200: 'IoK8sApiAuthorizationV1SelfSubjectAccessReview',
      201: 'IoK8sApiAuthorizationV1SelfSubjectAccessReview',
      202: 'IoK8sApiAuthorizationV1SelfSubjectAccessReview',
      401: t.Void(),
    },
    detail: {
      tags: ['authorization_v1'],
      description: 'create a SelfSubjectAccessReview',
      operationId: 'createAuthorizationV1SelfSubjectAccessReview',
    },
  })
  .post('/apis/authorization.k8s.io/v1/selfsubjectrulesreviews', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createAuthorizationV1SelfSubjectRulesReviewQuery,
    response: {
      200: 'IoK8sApiAuthorizationV1SelfSubjectRulesReview',
      201: 'IoK8sApiAuthorizationV1SelfSubjectRulesReview',
      202: 'IoK8sApiAuthorizationV1SelfSubjectRulesReview',
      401: t.Void(),
    },
    detail: {
      tags: ['authorization_v1'],
      description: 'create a SelfSubjectRulesReview',
      operationId: 'createAuthorizationV1SelfSubjectRulesReview',
    },
  })
  .post('/apis/authorization.k8s.io/v1/subjectaccessreviews', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createAuthorizationV1SubjectAccessReviewQuery,
    response: {
      200: 'IoK8sApiAuthorizationV1SubjectAccessReview',
      201: 'IoK8sApiAuthorizationV1SubjectAccessReview',
      202: 'IoK8sApiAuthorizationV1SubjectAccessReview',
      401: t.Void(),
    },
    detail: {
      tags: ['authorization_v1'],
      description: 'create a SubjectAccessReview',
      operationId: 'createAuthorizationV1SubjectAccessReview',
    },
  })
