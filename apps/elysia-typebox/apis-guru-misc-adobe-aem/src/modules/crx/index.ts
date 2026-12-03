import { Elysia, t } from 'elysia'
import { InstallStatusSchema } from '../../components/schemas'
import { CrxModel } from './model'

export const crx = new Elysia()
  .model({ InstallStatus: InstallStatusSchema })
  .post('/crx/explorer/ui/setpassword.jsp', ({ query }) => { throw new Error('Not implemented') }, {
    query: CrxModel.postSetPasswordQuery,
    response: { default: t.Void() },
    detail: { tags: ['crx'], operationId: 'postSetPassword' },
  })
  .get('/crx/packmgr/installstatus.jsp', () => { throw new Error('Not implemented') }, {
    response: { 200: 'InstallStatus', default: CrxModel.getInstallStatusResponsedefault },
    detail: { tags: ['crx'], operationId: 'getInstallStatus' },
  })
  .post('/crx/packmgr/service.jsp', ({ query }) => { throw new Error('Not implemented') }, {
    query: CrxModel.postPackageServiceQuery,
    response: { default: t.Void() },
    detail: { tags: ['crx'], operationId: 'postPackageService' },
  })
  .post('/crx/packmgr/service/.json/:path', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CrxModel.postPackageServiceJsonParams,
    query: CrxModel.postPackageServiceJsonQuery,
    body: CrxModel.postPackageServiceJsonBody,
    response: { default: CrxModel.postPackageServiceJsonResponsedefault },
    detail: { tags: ['crx'], operationId: 'postPackageServiceJson' },
  })
  .get('/crx/packmgr/service/script.html', () => { throw new Error('Not implemented') }, {
    response: { 404: t.Void(), 405: t.Void() },
    detail: { tags: ['crx'], operationId: 'getPackageManagerServlet' },
  })
  .post('/crx/packmgr/update.jsp', ({ query }) => { throw new Error('Not implemented') }, {
    query: CrxModel.postPackageUpdateQuery,
    response: { default: CrxModel.postPackageUpdateResponsedefault },
    detail: { tags: ['crx'], operationId: 'postPackageUpdate' },
  })
  .get('/crx/server/crx.default/jcr:root/.1.json', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 404: t.Void() },
    detail: { tags: ['crx'], operationId: 'getCrxdeStatus' },
  })
