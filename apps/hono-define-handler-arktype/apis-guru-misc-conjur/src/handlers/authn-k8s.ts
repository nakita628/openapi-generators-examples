import { Hono } from 'hono'
import {
  postAuthnK8sServiceIdInjectClientCertHandler,
  postAuthnK8sServiceIdAccountLoginAuthenticateHandler,
} from '../routes'

export const authnK8sHandler = new Hono()
  .post(
    '/authn-k8s/:service_id/inject_client_cert',
    postAuthnK8sServiceIdInjectClientCertHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authn-k8s/:service_id/:account/:login/authenticate',
    postAuthnK8sServiceIdAccountLoginAuthenticateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
