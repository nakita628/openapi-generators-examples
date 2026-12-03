import { Hono } from 'hono'
import {
  getApisCertificatesK8sIoV1IndexHandler,
  getApisCertificatesK8sIoV1CertificatesigningrequestsHandler,
  postApisCertificatesK8sIoV1CertificatesigningrequestsHandler,
  deleteApisCertificatesK8sIoV1CertificatesigningrequestsHandler,
  getApisCertificatesK8sIoV1CertificatesigningrequestsNameHandler,
  putApisCertificatesK8sIoV1CertificatesigningrequestsNameHandler,
  deleteApisCertificatesK8sIoV1CertificatesigningrequestsNameHandler,
  patchApisCertificatesK8sIoV1CertificatesigningrequestsNameHandler,
  getApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalHandler,
  putApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalHandler,
  patchApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalHandler,
  getApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusHandler,
  putApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusHandler,
  patchApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusHandler,
  getApisCertificatesK8sIoV1ClustertrustbundlesHandler,
  postApisCertificatesK8sIoV1ClustertrustbundlesHandler,
  deleteApisCertificatesK8sIoV1ClustertrustbundlesHandler,
  getApisCertificatesK8sIoV1ClustertrustbundlesNameHandler,
  putApisCertificatesK8sIoV1ClustertrustbundlesNameHandler,
  deleteApisCertificatesK8sIoV1ClustertrustbundlesNameHandler,
  patchApisCertificatesK8sIoV1ClustertrustbundlesNameHandler,
  getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsHandler,
  postApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsHandler,
  deleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsHandler,
  getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameHandler,
  putApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameHandler,
  deleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameHandler,
  patchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameHandler,
  getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusHandler,
  putApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusHandler,
  patchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusHandler,
  getApisCertificatesK8sIoV1PodcertificaterequestsHandler,
  getApisCertificatesK8sIoV1WatchCertificatesigningrequestsHandler,
  getApisCertificatesK8sIoV1WatchCertificatesigningrequestsNameHandler,
  getApisCertificatesK8sIoV1WatchClustertrustbundlesHandler,
  getApisCertificatesK8sIoV1WatchClustertrustbundlesNameHandler,
  getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsHandler,
  getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsNameHandler,
  getApisCertificatesK8sIoV1WatchPodcertificaterequestsHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/certificates.k8s.io/v1/',
    getApisCertificatesK8sIoV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests',
    getApisCertificatesK8sIoV1CertificatesigningrequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests',
    postApisCertificatesK8sIoV1CertificatesigningrequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests',
    deleteApisCertificatesK8sIoV1CertificatesigningrequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name',
    getApisCertificatesK8sIoV1CertificatesigningrequestsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name',
    putApisCertificatesK8sIoV1CertificatesigningrequestsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name',
    deleteApisCertificatesK8sIoV1CertificatesigningrequestsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name',
    patchApisCertificatesK8sIoV1CertificatesigningrequestsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/approval',
    getApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/approval',
    putApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/approval',
    patchApisCertificatesK8sIoV1CertificatesigningrequestsNameApprovalHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/status',
    getApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/status',
    putApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/certificates.k8s.io/v1/certificatesigningrequests/:name/status',
    patchApisCertificatesK8sIoV1CertificatesigningrequestsNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/certificates.k8s.io/v1/clustertrustbundles',
    getApisCertificatesK8sIoV1ClustertrustbundlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/certificates.k8s.io/v1/clustertrustbundles',
    postApisCertificatesK8sIoV1ClustertrustbundlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/certificates.k8s.io/v1/clustertrustbundles',
    deleteApisCertificatesK8sIoV1ClustertrustbundlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/certificates.k8s.io/v1/clustertrustbundles/:name',
    getApisCertificatesK8sIoV1ClustertrustbundlesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/certificates.k8s.io/v1/clustertrustbundles/:name',
    putApisCertificatesK8sIoV1ClustertrustbundlesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/certificates.k8s.io/v1/clustertrustbundles/:name',
    deleteApisCertificatesK8sIoV1ClustertrustbundlesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/certificates.k8s.io/v1/clustertrustbundles/:name',
    patchApisCertificatesK8sIoV1ClustertrustbundlesNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests',
    getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests',
    postApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests',
    deleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name',
    getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name',
    putApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name',
    deleteApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name',
    patchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name/status',
    getApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name/status',
    putApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/certificates.k8s.io/v1/namespaces/:namespace/podcertificaterequests/:name/status',
    patchApisCertificatesK8sIoV1NamespacesNamespacePodcertificaterequestsNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/certificates.k8s.io/v1/podcertificaterequests',
    getApisCertificatesK8sIoV1PodcertificaterequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/certificates.k8s.io/v1/watch/certificatesigningrequests',
    getApisCertificatesK8sIoV1WatchCertificatesigningrequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/certificates.k8s.io/v1/watch/certificatesigningrequests/:name',
    getApisCertificatesK8sIoV1WatchCertificatesigningrequestsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/certificates.k8s.io/v1/watch/clustertrustbundles',
    getApisCertificatesK8sIoV1WatchClustertrustbundlesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/certificates.k8s.io/v1/watch/clustertrustbundles/:name',
    getApisCertificatesK8sIoV1WatchClustertrustbundlesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/certificates.k8s.io/v1/watch/namespaces/:namespace/podcertificaterequests',
    getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/certificates.k8s.io/v1/watch/namespaces/:namespace/podcertificaterequests/:name',
    getApisCertificatesK8sIoV1WatchNamespacesNamespacePodcertificaterequestsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/certificates.k8s.io/v1/watch/podcertificaterequests',
    getApisCertificatesK8sIoV1WatchPodcertificaterequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
