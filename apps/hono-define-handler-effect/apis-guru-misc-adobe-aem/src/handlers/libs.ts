import { Hono } from 'hono'
import {
  getLibsGraniteCoreContentLoginHtmlHandler,
  postLibsGraniteSecurityPostAuthorizablesHandler,
  postLibsGraniteSecurityPostSslSetupHtmlHandler,
  postLibsGraniteSecurityPostTruststoreHandler,
  getLibsGraniteSecurityTruststoreJsonHandler,
  postLibsReplicationTreeactivationHtmlHandler,
} from '../routes'

export const libsHandler = new Hono()
  .get(
    '/libs/granite/core/content/login.html',
    getLibsGraniteCoreContentLoginHtmlHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/libs/granite/security/post/authorizables',
    postLibsGraniteSecurityPostAuthorizablesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/libs/granite/security/post/sslSetup.html',
    postLibsGraniteSecurityPostSslSetupHtmlHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/libs/granite/security/post/truststore',
    postLibsGraniteSecurityPostTruststoreHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/libs/granite/security/truststore.json',
    getLibsGraniteSecurityTruststoreJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/libs/replication/treeactivation.html',
    postLibsReplicationTreeactivationHtmlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
