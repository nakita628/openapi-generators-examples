import { Hono } from 'hono'
import {
  getApisAuthenticationK8sIoV1IndexHandler,
  postApisAuthenticationK8sIoV1SelfsubjectreviewsHandler,
  postApisAuthenticationK8sIoV1TokenreviewsHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/authentication.k8s.io/v1/',
    getApisAuthenticationK8sIoV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/authentication.k8s.io/v1/selfsubjectreviews',
    postApisAuthenticationK8sIoV1SelfsubjectreviewsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/authentication.k8s.io/v1/tokenreviews',
    postApisAuthenticationK8sIoV1TokenreviewsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
