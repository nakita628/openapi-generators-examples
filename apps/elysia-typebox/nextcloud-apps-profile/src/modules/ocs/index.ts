import { Elysia } from 'elysia'
import { OCSMetaSchema, SharedResourceSchema } from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({ OCSMeta: OCSMetaSchema, SharedResource: SharedResourceSchema })
  .get('/ocs/v2.php/apps/profile/api/v1/resources/:userId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.profileApiGetResourcesParams,
    headers: OcsModel.profileApiGetResourcesHeaders,
    response: {
      200: OcsModel.profileApiGetResourcesResponse200,
      401: OcsModel.profileApiGetResourcesResponse401,
      404: OcsModel.profileApiGetResourcesResponse404,
    },
    detail: {
      tags: ['profile_api'],
      summary: 'Get resources shared between the current user and the specified user.',
      operationId: 'profile_api-get-resources',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
