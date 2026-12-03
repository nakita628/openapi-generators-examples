import { Elysia, t } from 'elysia'
import {
  IoK8sApiCertificatesV1CertificateSigningRequestSchema,
  IoK8sApiCertificatesV1CertificateSigningRequestConditionSchema,
  IoK8sApiCertificatesV1CertificateSigningRequestListSchema,
  IoK8sApiCertificatesV1CertificateSigningRequestSpecSchema,
  IoK8sApiCertificatesV1CertificateSigningRequestStatusSchema,
  IoK8sApiCertificatesV1ClusterTrustBundleSchema,
  IoK8sApiCertificatesV1ClusterTrustBundleListSchema,
  IoK8sApiCertificatesV1ClusterTrustBundleSpecSchema,
  IoK8sApiCertificatesV1PodCertificateRequestSchema,
  IoK8sApiCertificatesV1PodCertificateRequestListSchema,
  IoK8sApiCertificatesV1PodCertificateRequestSpecSchema,
  IoK8sApiCertificatesV1PodCertificateRequestStatusSchema,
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
    IoK8sApiCertificatesV1CertificateSigningRequest:
      IoK8sApiCertificatesV1CertificateSigningRequestSchema,
    IoK8sApiCertificatesV1CertificateSigningRequestCondition:
      IoK8sApiCertificatesV1CertificateSigningRequestConditionSchema,
    IoK8sApiCertificatesV1CertificateSigningRequestList:
      IoK8sApiCertificatesV1CertificateSigningRequestListSchema,
    IoK8sApiCertificatesV1CertificateSigningRequestSpec:
      IoK8sApiCertificatesV1CertificateSigningRequestSpecSchema,
    IoK8sApiCertificatesV1CertificateSigningRequestStatus:
      IoK8sApiCertificatesV1CertificateSigningRequestStatusSchema,
    IoK8sApiCertificatesV1ClusterTrustBundle: IoK8sApiCertificatesV1ClusterTrustBundleSchema,
    IoK8sApiCertificatesV1ClusterTrustBundleList:
      IoK8sApiCertificatesV1ClusterTrustBundleListSchema,
    IoK8sApiCertificatesV1ClusterTrustBundleSpec:
      IoK8sApiCertificatesV1ClusterTrustBundleSpecSchema,
    IoK8sApiCertificatesV1PodCertificateRequest: IoK8sApiCertificatesV1PodCertificateRequestSchema,
    IoK8sApiCertificatesV1PodCertificateRequestList:
      IoK8sApiCertificatesV1PodCertificateRequestListSchema,
    IoK8sApiCertificatesV1PodCertificateRequestSpec:
      IoK8sApiCertificatesV1PodCertificateRequestSpecSchema,
    IoK8sApiCertificatesV1PodCertificateRequestStatus:
      IoK8sApiCertificatesV1PodCertificateRequestStatusSchema,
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
  .get('/apis/certificates.k8s.io/v1', () => { throw new Error('Not implemented') }, {
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1APIResourceList', 401: t.Void() },
    detail: {
      tags: ['certificates_v1'],
      description: 'get available resources',
      operationId: 'getCertificatesV1APIResources',
    },
  })
  .get('/apis/certificates.k8s.io/v1/certificatesigningrequests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listCertificatesV1CertificateSigningRequestQuery,
    response: { 200: 'IoK8sApiCertificatesV1CertificateSigningRequestList', 401: t.Void() },
    detail: {
      tags: ['certificates_v1'],
      description: 'list or watch objects of kind CertificateSigningRequest',
      operationId: 'listCertificatesV1CertificateSigningRequest',
    },
  })
  .post('/apis/certificates.k8s.io/v1/certificatesigningrequests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createCertificatesV1CertificateSigningRequestQuery,
    response: {
      200: 'IoK8sApiCertificatesV1CertificateSigningRequest',
      201: 'IoK8sApiCertificatesV1CertificateSigningRequest',
      202: 'IoK8sApiCertificatesV1CertificateSigningRequest',
      401: t.Void(),
    },
    detail: {
      tags: ['certificates_v1'],
      description: 'create a CertificateSigningRequest',
      operationId: 'createCertificatesV1CertificateSigningRequest',
    },
  })
  .delete('/apis/certificates.k8s.io/v1/certificatesigningrequests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteCertificatesV1CollectionCertificateSigningRequestQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['certificates_v1'],
      description: 'delete collection of CertificateSigningRequest',
      operationId: 'deleteCertificatesV1CollectionCertificateSigningRequest',
    },
  })
  .get('/apis/certificates.k8s.io/v1/certificatesigningrequests/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readCertificatesV1CertificateSigningRequestParams,
    query: ApisModel.readCertificatesV1CertificateSigningRequestQuery,
    response: { 200: 'IoK8sApiCertificatesV1CertificateSigningRequest', 401: t.Void() },
    detail: {
      tags: ['certificates_v1'],
      description: 'read the specified CertificateSigningRequest',
      operationId: 'readCertificatesV1CertificateSigningRequest',
    },
  })
  .put('/apis/certificates.k8s.io/v1/certificatesigningrequests/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceCertificatesV1CertificateSigningRequestParams,
    query: ApisModel.replaceCertificatesV1CertificateSigningRequestQuery,
    response: {
      200: 'IoK8sApiCertificatesV1CertificateSigningRequest',
      201: 'IoK8sApiCertificatesV1CertificateSigningRequest',
      401: t.Void(),
    },
    detail: {
      tags: ['certificates_v1'],
      description: 'replace the specified CertificateSigningRequest',
      operationId: 'replaceCertificatesV1CertificateSigningRequest',
    },
  })
  .delete(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteCertificatesV1CertificateSigningRequestParams,
      query: ApisModel.deleteCertificatesV1CertificateSigningRequestQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['certificates_v1'],
        description: 'delete a CertificateSigningRequest',
        operationId: 'deleteCertificatesV1CertificateSigningRequest',
      },
    },
  )
  .patch(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchCertificatesV1CertificateSigningRequestParams,
      query: ApisModel.patchCertificatesV1CertificateSigningRequestQuery,
      response: {
        200: 'IoK8sApiCertificatesV1CertificateSigningRequest',
        201: 'IoK8sApiCertificatesV1CertificateSigningRequest',
        401: t.Void(),
      },
      detail: {
        tags: ['certificates_v1'],
        description: 'partially update the specified CertificateSigningRequest',
        operationId: 'patchCertificatesV1CertificateSigningRequest',
      },
    },
  )
  .get(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/approval',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readCertificatesV1CertificateSigningRequestApprovalParams,
      query: ApisModel.readCertificatesV1CertificateSigningRequestApprovalQuery,
      response: { 200: 'IoK8sApiCertificatesV1CertificateSigningRequest', 401: t.Void() },
      detail: {
        tags: ['certificates_v1'],
        description: 'read approval of the specified CertificateSigningRequest',
        operationId: 'readCertificatesV1CertificateSigningRequestApproval',
      },
    },
  )
  .put(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/approval',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceCertificatesV1CertificateSigningRequestApprovalParams,
      query: ApisModel.replaceCertificatesV1CertificateSigningRequestApprovalQuery,
      response: {
        200: 'IoK8sApiCertificatesV1CertificateSigningRequest',
        201: 'IoK8sApiCertificatesV1CertificateSigningRequest',
        401: t.Void(),
      },
      detail: {
        tags: ['certificates_v1'],
        description: 'replace approval of the specified CertificateSigningRequest',
        operationId: 'replaceCertificatesV1CertificateSigningRequestApproval',
      },
    },
  )
  .patch(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/approval',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchCertificatesV1CertificateSigningRequestApprovalParams,
      query: ApisModel.patchCertificatesV1CertificateSigningRequestApprovalQuery,
      response: {
        200: 'IoK8sApiCertificatesV1CertificateSigningRequest',
        201: 'IoK8sApiCertificatesV1CertificateSigningRequest',
        401: t.Void(),
      },
      detail: {
        tags: ['certificates_v1'],
        description: 'partially update approval of the specified CertificateSigningRequest',
        operationId: 'patchCertificatesV1CertificateSigningRequestApproval',
      },
    },
  )
  .get(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readCertificatesV1CertificateSigningRequestStatusParams,
      query: ApisModel.readCertificatesV1CertificateSigningRequestStatusQuery,
      response: { 200: 'IoK8sApiCertificatesV1CertificateSigningRequest', 401: t.Void() },
      detail: {
        tags: ['certificates_v1'],
        description: 'read status of the specified CertificateSigningRequest',
        operationId: 'readCertificatesV1CertificateSigningRequestStatus',
      },
    },
  )
  .put(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceCertificatesV1CertificateSigningRequestStatusParams,
      query: ApisModel.replaceCertificatesV1CertificateSigningRequestStatusQuery,
      response: {
        200: 'IoK8sApiCertificatesV1CertificateSigningRequest',
        201: 'IoK8sApiCertificatesV1CertificateSigningRequest',
        401: t.Void(),
      },
      detail: {
        tags: ['certificates_v1'],
        description: 'replace status of the specified CertificateSigningRequest',
        operationId: 'replaceCertificatesV1CertificateSigningRequestStatus',
      },
    },
  )
  .patch(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchCertificatesV1CertificateSigningRequestStatusParams,
      query: ApisModel.patchCertificatesV1CertificateSigningRequestStatusQuery,
      response: {
        200: 'IoK8sApiCertificatesV1CertificateSigningRequest',
        201: 'IoK8sApiCertificatesV1CertificateSigningRequest',
        401: t.Void(),
      },
      detail: {
        tags: ['certificates_v1'],
        description: 'partially update status of the specified CertificateSigningRequest',
        operationId: 'patchCertificatesV1CertificateSigningRequestStatus',
      },
    },
  )
  .get('/apis/certificates.k8s.io/v1/clustertrustbundles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listCertificatesV1ClusterTrustBundleQuery,
    response: { 200: 'IoK8sApiCertificatesV1ClusterTrustBundleList', 401: t.Void() },
    detail: {
      tags: ['certificates_v1'],
      description: 'list or watch objects of kind ClusterTrustBundle',
      operationId: 'listCertificatesV1ClusterTrustBundle',
    },
  })
  .post('/apis/certificates.k8s.io/v1/clustertrustbundles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.createCertificatesV1ClusterTrustBundleQuery,
    response: {
      200: 'IoK8sApiCertificatesV1ClusterTrustBundle',
      201: 'IoK8sApiCertificatesV1ClusterTrustBundle',
      202: 'IoK8sApiCertificatesV1ClusterTrustBundle',
      401: t.Void(),
    },
    detail: {
      tags: ['certificates_v1'],
      description: 'create a ClusterTrustBundle',
      operationId: 'createCertificatesV1ClusterTrustBundle',
    },
  })
  .delete('/apis/certificates.k8s.io/v1/clustertrustbundles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.deleteCertificatesV1CollectionClusterTrustBundleQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
    detail: {
      tags: ['certificates_v1'],
      description: 'delete collection of ClusterTrustBundle',
      operationId: 'deleteCertificatesV1CollectionClusterTrustBundle',
    },
  })
  .get('/apis/certificates.k8s.io/v1/clustertrustbundles/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.readCertificatesV1ClusterTrustBundleParams,
    query: ApisModel.readCertificatesV1ClusterTrustBundleQuery,
    response: { 200: 'IoK8sApiCertificatesV1ClusterTrustBundle', 401: t.Void() },
    detail: {
      tags: ['certificates_v1'],
      description: 'read the specified ClusterTrustBundle',
      operationId: 'readCertificatesV1ClusterTrustBundle',
    },
  })
  .put('/apis/certificates.k8s.io/v1/clustertrustbundles/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.replaceCertificatesV1ClusterTrustBundleParams,
    query: ApisModel.replaceCertificatesV1ClusterTrustBundleQuery,
    response: {
      200: 'IoK8sApiCertificatesV1ClusterTrustBundle',
      201: 'IoK8sApiCertificatesV1ClusterTrustBundle',
      401: t.Void(),
    },
    detail: {
      tags: ['certificates_v1'],
      description: 'replace the specified ClusterTrustBundle',
      operationId: 'replaceCertificatesV1ClusterTrustBundle',
    },
  })
  .delete('/apis/certificates.k8s.io/v1/clustertrustbundles/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.deleteCertificatesV1ClusterTrustBundleParams,
    query: ApisModel.deleteCertificatesV1ClusterTrustBundleQuery,
    response: {
      200: 'IoK8sApimachineryPkgApisMetaV1Status',
      202: 'IoK8sApimachineryPkgApisMetaV1Status',
      401: t.Void(),
    },
    detail: {
      tags: ['certificates_v1'],
      description: 'delete a ClusterTrustBundle',
      operationId: 'deleteCertificatesV1ClusterTrustBundle',
    },
  })
  .patch('/apis/certificates.k8s.io/v1/clustertrustbundles/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.patchCertificatesV1ClusterTrustBundleParams,
    query: ApisModel.patchCertificatesV1ClusterTrustBundleQuery,
    response: {
      200: 'IoK8sApiCertificatesV1ClusterTrustBundle',
      201: 'IoK8sApiCertificatesV1ClusterTrustBundle',
      401: t.Void(),
    },
    detail: {
      tags: ['certificates_v1'],
      description: 'partially update the specified ClusterTrustBundle',
      operationId: 'patchCertificatesV1ClusterTrustBundle',
    },
  })
  .get(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.listCertificatesV1NamespacedPodCertificateRequestParams,
      query: ApisModel.listCertificatesV1NamespacedPodCertificateRequestQuery,
      response: { 200: 'IoK8sApiCertificatesV1PodCertificateRequestList', 401: t.Void() },
      detail: {
        tags: ['certificates_v1'],
        description: 'list or watch objects of kind PodCertificateRequest',
        operationId: 'listCertificatesV1NamespacedPodCertificateRequest',
      },
    },
  )
  .post(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.createCertificatesV1NamespacedPodCertificateRequestParams,
      query: ApisModel.createCertificatesV1NamespacedPodCertificateRequestQuery,
      response: {
        200: 'IoK8sApiCertificatesV1PodCertificateRequest',
        201: 'IoK8sApiCertificatesV1PodCertificateRequest',
        202: 'IoK8sApiCertificatesV1PodCertificateRequest',
        401: t.Void(),
      },
      detail: {
        tags: ['certificates_v1'],
        description: 'create a PodCertificateRequest',
        operationId: 'createCertificatesV1NamespacedPodCertificateRequest',
      },
    },
  )
  .delete(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteCertificatesV1CollectionNamespacedPodCertificateRequestParams,
      query: ApisModel.deleteCertificatesV1CollectionNamespacedPodCertificateRequestQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1Status', 401: t.Void() },
      detail: {
        tags: ['certificates_v1'],
        description: 'delete collection of PodCertificateRequest',
        operationId: 'deleteCertificatesV1CollectionNamespacedPodCertificateRequest',
      },
    },
  )
  .get(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readCertificatesV1NamespacedPodCertificateRequestParams,
      query: ApisModel.readCertificatesV1NamespacedPodCertificateRequestQuery,
      response: { 200: 'IoK8sApiCertificatesV1PodCertificateRequest', 401: t.Void() },
      detail: {
        tags: ['certificates_v1'],
        description: 'read the specified PodCertificateRequest',
        operationId: 'readCertificatesV1NamespacedPodCertificateRequest',
      },
    },
  )
  .put(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceCertificatesV1NamespacedPodCertificateRequestParams,
      query: ApisModel.replaceCertificatesV1NamespacedPodCertificateRequestQuery,
      response: {
        200: 'IoK8sApiCertificatesV1PodCertificateRequest',
        201: 'IoK8sApiCertificatesV1PodCertificateRequest',
        401: t.Void(),
      },
      detail: {
        tags: ['certificates_v1'],
        description: 'replace the specified PodCertificateRequest',
        operationId: 'replaceCertificatesV1NamespacedPodCertificateRequest',
      },
    },
  )
  .delete(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.deleteCertificatesV1NamespacedPodCertificateRequestParams,
      query: ApisModel.deleteCertificatesV1NamespacedPodCertificateRequestQuery,
      response: {
        200: 'IoK8sApimachineryPkgApisMetaV1Status',
        202: 'IoK8sApimachineryPkgApisMetaV1Status',
        401: t.Void(),
      },
      detail: {
        tags: ['certificates_v1'],
        description: 'delete a PodCertificateRequest',
        operationId: 'deleteCertificatesV1NamespacedPodCertificateRequest',
      },
    },
  )
  .patch(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchCertificatesV1NamespacedPodCertificateRequestParams,
      query: ApisModel.patchCertificatesV1NamespacedPodCertificateRequestQuery,
      response: {
        200: 'IoK8sApiCertificatesV1PodCertificateRequest',
        201: 'IoK8sApiCertificatesV1PodCertificateRequest',
        401: t.Void(),
      },
      detail: {
        tags: ['certificates_v1'],
        description: 'partially update the specified PodCertificateRequest',
        operationId: 'patchCertificatesV1NamespacedPodCertificateRequest',
      },
    },
  )
  .get(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.readCertificatesV1NamespacedPodCertificateRequestStatusParams,
      query: ApisModel.readCertificatesV1NamespacedPodCertificateRequestStatusQuery,
      response: { 200: 'IoK8sApiCertificatesV1PodCertificateRequest', 401: t.Void() },
      detail: {
        tags: ['certificates_v1'],
        description: 'read status of the specified PodCertificateRequest',
        operationId: 'readCertificatesV1NamespacedPodCertificateRequestStatus',
      },
    },
  )
  .put(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.replaceCertificatesV1NamespacedPodCertificateRequestStatusParams,
      query: ApisModel.replaceCertificatesV1NamespacedPodCertificateRequestStatusQuery,
      response: {
        200: 'IoK8sApiCertificatesV1PodCertificateRequest',
        201: 'IoK8sApiCertificatesV1PodCertificateRequest',
        401: t.Void(),
      },
      detail: {
        tags: ['certificates_v1'],
        description: 'replace status of the specified PodCertificateRequest',
        operationId: 'replaceCertificatesV1NamespacedPodCertificateRequestStatus',
      },
    },
  )
  .patch(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name/status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.patchCertificatesV1NamespacedPodCertificateRequestStatusParams,
      query: ApisModel.patchCertificatesV1NamespacedPodCertificateRequestStatusQuery,
      response: {
        200: 'IoK8sApiCertificatesV1PodCertificateRequest',
        201: 'IoK8sApiCertificatesV1PodCertificateRequest',
        401: t.Void(),
      },
      detail: {
        tags: ['certificates_v1'],
        description: 'partially update status of the specified PodCertificateRequest',
        operationId: 'patchCertificatesV1NamespacedPodCertificateRequestStatus',
      },
    },
  )
  .get('/apis/certificates.k8s.io/v1/podcertificaterequests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.listCertificatesV1PodCertificateRequestForAllNamespacesQuery,
    response: { 200: 'IoK8sApiCertificatesV1PodCertificateRequestList', 401: t.Void() },
    detail: {
      tags: ['certificates_v1'],
      description: 'list or watch objects of kind PodCertificateRequest',
      operationId: 'listCertificatesV1PodCertificateRequestForAllNamespaces',
    },
  })
  .get('/apis/certificates.k8s.io/v1/watch/certificatesigningrequests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchCertificatesV1CertificateSigningRequestListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['certificates_v1'],
      description:
        "watch individual changes to a list of CertificateSigningRequest. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCertificatesV1CertificateSigningRequestList',
    },
  })
  .get(
    '/apis/certificates.k8s.io/v1/watch/certificatesigningrequests/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchCertificatesV1CertificateSigningRequestParams,
      query: ApisModel.watchCertificatesV1CertificateSigningRequestQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['certificates_v1'],
        description:
          "watch changes to an object of kind CertificateSigningRequest. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchCertificatesV1CertificateSigningRequest',
      },
    },
  )
  .get('/apis/certificates.k8s.io/v1/watch/clustertrustbundles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchCertificatesV1ClusterTrustBundleListQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['certificates_v1'],
      description:
        "watch individual changes to a list of ClusterTrustBundle. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCertificatesV1ClusterTrustBundleList',
    },
  })
  .get('/apis/certificates.k8s.io/v1/watch/clustertrustbundles/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApisModel.watchCertificatesV1ClusterTrustBundleParams,
    query: ApisModel.watchCertificatesV1ClusterTrustBundleQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['certificates_v1'],
      description:
        "watch changes to an object of kind ClusterTrustBundle. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCertificatesV1ClusterTrustBundle',
    },
  })
  .get(
    '/apis/certificates.k8s.io/v1/watch/namespaces/:namespace/podcertificaterequests',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchCertificatesV1NamespacedPodCertificateRequestListParams,
      query: ApisModel.watchCertificatesV1NamespacedPodCertificateRequestListQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['certificates_v1'],
        description:
          "watch individual changes to a list of PodCertificateRequest. deprecated: use the 'watch' parameter with a list operation instead.",
        operationId: 'watchCertificatesV1NamespacedPodCertificateRequestList',
      },
    },
  )
  .get(
    '/apis/certificates.k8s.io/v1/watch/namespaces/:namespace/podcertificaterequests/:name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: ApisModel.watchCertificatesV1NamespacedPodCertificateRequestParams,
      query: ApisModel.watchCertificatesV1NamespacedPodCertificateRequestQuery,
      response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
      detail: {
        tags: ['certificates_v1'],
        description:
          "watch changes to an object of kind PodCertificateRequest. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
        operationId: 'watchCertificatesV1NamespacedPodCertificateRequest',
      },
    },
  )
  .get('/apis/certificates.k8s.io/v1/watch/podcertificaterequests', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApisModel.watchCertificatesV1PodCertificateRequestListForAllNamespacesQuery,
    response: { 200: 'IoK8sApimachineryPkgApisMetaV1WatchEvent', 401: t.Void() },
    detail: {
      tags: ['certificates_v1'],
      description:
        "watch individual changes to a list of PodCertificateRequest. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCertificatesV1PodCertificateRequestListForAllNamespaces',
    },
  })
