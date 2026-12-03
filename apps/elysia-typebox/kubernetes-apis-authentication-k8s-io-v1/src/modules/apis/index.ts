import { Elysia, t } from 'elysia'
import {
  IoK8sApiAuthenticationV1SelfSubjectReviewSchema,
  IoK8sApiAuthenticationV1SelfSubjectReviewStatusSchema,
  IoK8sApiAuthenticationV1TokenReviewSchema,
  IoK8sApiAuthenticationV1TokenReviewSpecSchema,
  IoK8sApiAuthenticationV1TokenReviewStatusSchema,
  IoK8sApiAuthenticationV1UserInfoSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
  IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema,
  IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema,
  IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema,
  IoK8sApimachineryPkgApisMetaV1TimeSchema,
} from '../../components/schemas'
import { ApisModel } from './model'

export const apis = new Elysia()
  .model({
    IoK8sApiAuthenticationV1SelfSubjectReview: IoK8sApiAuthenticationV1SelfSubjectReviewSchema,
    IoK8sApiAuthenticationV1SelfSubjectReviewStatus:
      IoK8sApiAuthenticationV1SelfSubjectReviewStatusSchema,
    IoK8sApiAuthenticationV1TokenReview: IoK8sApiAuthenticationV1TokenReviewSchema,
    IoK8sApiAuthenticationV1TokenReviewSpec: IoK8sApiAuthenticationV1TokenReviewSpecSchema,
    IoK8sApiAuthenticationV1TokenReviewStatus: IoK8sApiAuthenticationV1TokenReviewStatusSchema,
    IoK8sApiAuthenticationV1UserInfo: IoK8sApiAuthenticationV1UserInfoSchema,
    IoK8sApimachineryPkgApisMetaV1APIResource: IoK8sApimachineryPkgApisMetaV1APIResourceSchema,
    IoK8sApimachineryPkgApisMetaV1APIResourceList:
      IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
    IoK8sApimachineryPkgApisMetaV1FieldsV1: IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
    IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntry:
      IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema,
    IoK8sApimachineryPkgApisMetaV1ObjectMeta: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema,
    IoK8sApimachineryPkgApisMetaV1OwnerReference:
      IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema,
    IoK8sApimachineryPkgApisMetaV1Time: IoK8sApimachineryPkgApisMetaV1TimeSchema,
  })
  .get('/apis/authentication.k8s.io/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['authentication_v1'],
      description: 'get available resources',
      operationId: 'getAuthenticationV1APIResources',
    },
  })
  .post('/apis/authentication.k8s.io/v1/selfsubjectreviews', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createAuthenticationV1SelfSubjectReviewQuery,
    response: {
      200: 'IoK8sApiAuthenticationV1SelfSubjectReview',
      201: 'IoK8sApiAuthenticationV1SelfSubjectReview',
      202: 'IoK8sApiAuthenticationV1SelfSubjectReview',
      401: t.Void(),
    },
    detail: {
      tags: ['authentication_v1'],
      description: 'create a SelfSubjectReview',
      operationId: 'createAuthenticationV1SelfSubjectReview',
    },
  })
  .post('/apis/authentication.k8s.io/v1/tokenreviews', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createAuthenticationV1TokenReviewQuery,
    response: {
      200: 'IoK8sApiAuthenticationV1TokenReview',
      201: 'IoK8sApiAuthenticationV1TokenReview',
      202: 'IoK8sApiAuthenticationV1TokenReview',
      401: t.Void(),
    },
    detail: {
      tags: ['authentication_v1'],
      description: 'create a TokenReview',
      operationId: 'createAuthenticationV1TokenReview',
    },
  })
