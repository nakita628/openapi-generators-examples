import { Hono } from 'hono'
import {
  postCrxExplorerUiSetpasswordJspHandler,
  getCrxPackmgrInstallstatusJspHandler,
  postCrxPackmgrServiceJspHandler,
  postCrxPackmgrServiceJsonPathHandler,
  getCrxPackmgrServiceScriptHtmlHandler,
  postCrxPackmgrUpdateJspHandler,
  getCrxServerCrxDefaultJcrRoot1JsonHandler,
} from '../routes'

export const crxHandler = new Hono()
  .post(
    '/crx/explorer/ui/setpassword.jsp',
    postCrxExplorerUiSetpasswordJspHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crx/packmgr/installstatus.jsp',
    getCrxPackmgrInstallstatusJspHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crx/packmgr/service.jsp',
    postCrxPackmgrServiceJspHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crx/packmgr/service/.json/:path',
    postCrxPackmgrServiceJsonPathHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crx/packmgr/service/script.html',
    getCrxPackmgrServiceScriptHtmlHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crx/packmgr/update.jsp',
    postCrxPackmgrUpdateJspHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crx/server/crx.default/jcr:root/.1.json',
    getCrxServerCrxDefaultJcrRoot1JsonHandler(async (c) => { throw new Error('Not implemented') }),
  )
