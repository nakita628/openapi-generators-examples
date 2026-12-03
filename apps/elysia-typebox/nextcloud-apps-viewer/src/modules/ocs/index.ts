import { Elysia } from 'elysia'
import { OCSMetaSchema } from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({ OCSMeta: OCSMetaSchema })
  .put('/ocs/v2.php/apps/viewer/api/v1/config/:key', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.configSetConfigParams,
    headers: OcsModel.configSetConfigHeaders,
    body: OcsModel.configSetConfigBody,
    response: {
      200: OcsModel.configSetConfigResponse200,
      400: OcsModel.configSetConfigResponse400,
      401: OcsModel.configSetConfigResponse401,
    },
    detail: {
      tags: ['config'],
      summary: "Set one of the user's viewer settings",
      operationId: 'config-set-config',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
