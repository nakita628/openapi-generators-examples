import { Elysia, t } from 'elysia'
import { IndexPhpModel } from './model'

export const indexPhp = new Elysia().get('/index.php/settings/admin/log/download', () => { throw new Error('Not implemented') }, {
  response: {
    200: t.Void(),
    401: IndexPhpModel.logSettingsDownloadResponse401,
    403: IndexPhpModel.logSettingsDownloadResponse403,
  },
  detail: {
    tags: ['log_settings'],
    summary: 'download logfile',
    description: 'This endpoint requires admin access',
    operationId: 'log_settings-download',
    security: [{ bearer_auth: [] }, { basic_auth: [] }],
  },
})
