import { Hono } from 'hono'
import {
  postSystemConsoleBundlesNameHandler,
  getSystemConsoleBundlesNameJsonHandler,
  getSystemConsoleConfigMgrHandler,
  postSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandlerHandler,
  postSystemConsoleJmxComAdobeGraniteTypeRepositoryOpActionHandler,
  getSystemConsoleStatusProductinfoJsonHandler,
  getSystemHealthHandler,
} from '../routes'

export const systemHandler = new Hono()
  .post(
    '/system/console/bundles/:name',
    postSystemConsoleBundlesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/console/bundles/:name.json',
    getSystemConsoleBundlesNameJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/console/configMgr',
    getSystemConsoleConfigMgrHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/system/console/configMgr/com.adobe.granite.auth.saml.SamlAuthenticationHandler',
    postSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandlerHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/system/console/jmx/com.adobe.granite:type=Repository/op/:action',
    postSystemConsoleJmxComAdobeGraniteTypeRepositoryOpActionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/console/status-productinfo.json',
    getSystemConsoleStatusProductinfoJsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/health',
    getSystemHealthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
