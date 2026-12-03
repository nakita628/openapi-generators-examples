import { Hono } from 'hono'
import {
  getApisAuthorizationK8sIoV1IndexHandler,
  postApisAuthorizationK8sIoV1NamespacesNamespaceLocalsubjectaccessreviewsHandler,
  postApisAuthorizationK8sIoV1SelfsubjectaccessreviewsHandler,
  postApisAuthorizationK8sIoV1SelfsubjectrulesreviewsHandler,
  postApisAuthorizationK8sIoV1SubjectaccessreviewsHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/authorization.k8s.io/v1/',
    getApisAuthorizationK8sIoV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/authorization.k8s.io/v1/namespaces/:namespace/localsubjectaccessreviews',
    postApisAuthorizationK8sIoV1NamespacesNamespaceLocalsubjectaccessreviewsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/authorization.k8s.io/v1/selfsubjectaccessreviews',
    postApisAuthorizationK8sIoV1SelfsubjectaccessreviewsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/authorization.k8s.io/v1/selfsubjectrulesreviews',
    postApisAuthorizationK8sIoV1SelfsubjectrulesreviewsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/authorization.k8s.io/v1/subjectaccessreviews',
    postApisAuthorizationK8sIoV1SubjectaccessreviewsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
