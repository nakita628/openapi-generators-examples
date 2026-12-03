import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { ArmtwModel } from './model'

export const armtw = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/armtw/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: ArmtwModel.armtwBody,
    response: {
      200: t.Void(),
      400: ArmtwModel.armtwResponse400,
      401: ArmtwModel.armtwResponse401,
      404: ArmtwModel.armtwResponse404,
      500: ArmtwModel.armtwResponse500,
      502: ArmtwModel.armtwResponse502,
      503: ArmtwModel.armtwResponse503,
      504: ArmtwModel.armtwResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Application for Registration of Motor Transport Worker Registration',
      description:
        'API to verify Application for Registration of Motor Transport Worker Registration.',
      operationId: 'armtw',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
