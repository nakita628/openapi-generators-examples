import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { AlsblModel } from './model'

export const alsbl = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/alsbl/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: AlsblModel.alsblBody,
    response: {
      200: t.Void(),
      400: AlsblModel.alsblResponse400,
      401: AlsblModel.alsblResponse401,
      404: AlsblModel.alsblResponse404,
      500: AlsblModel.alsblResponse500,
      502: AlsblModel.alsblResponse502,
      503: AlsblModel.alsblResponse503,
      504: AlsblModel.alsblResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Application/ License for Boilers',
      description: 'API to verify Application/ License for Boilers.',
      operationId: 'alsbl',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
