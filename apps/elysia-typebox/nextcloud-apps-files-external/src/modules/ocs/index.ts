import { Elysia } from 'elysia'
import { MountSchema, OCSMetaSchema, StorageConfigSchema } from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({ Mount: MountSchema, OCSMeta: OCSMetaSchema, StorageConfig: StorageConfigSchema })
  .get('/ocs/v2.php/apps/files_external/api/v1/mounts', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.apiGetUserMountsHeaders,
    response: {
      200: OcsModel.apiGetUserMountsResponse200,
      401: OcsModel.apiGetUserMountsResponse401,
    },
    detail: {
      tags: ['api'],
      summary: 'Get the mount points visible for this user',
      operationId: 'api-get-user-mounts',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
