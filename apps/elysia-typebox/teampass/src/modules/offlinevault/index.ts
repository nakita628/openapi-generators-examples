import { Elysia, t } from 'elysia'
import { OfflineVaultPolicySchema } from '../../components/schemas'
import { OfflinevaultModel } from './model'

export const offlinevault = new Elysia()
  .model({ OfflineVaultPolicy: OfflineVaultPolicySchema })
  .get('/offlineVault/policy', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'OfflineVaultPolicy',
      401: t.Void(),
      403: t.Void(),
      405: t.Void(),
      429: t.Void(),
      500: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Offline vault policy for the browser extension',
      description:
        'Whether the caller may keep an encrypted copy of their items on their computer, and within which limits. Always 200. A client erases its copy when allowed is false, and when retention_days.max elapses without a successful contact. The copy itself is read through item/inFolders and item/changes. Not counted as user activity.',
      operationId: 'offlineVaultPolicy',
    },
  })
