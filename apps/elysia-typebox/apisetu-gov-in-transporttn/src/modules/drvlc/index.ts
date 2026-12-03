import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { DrvlcModel } from './model'

export const drvlc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/drvlc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: DrvlcModel.drvlcBody,
    response: {
      200: t.Void(),
      400: DrvlcModel.drvlcResponse400,
      401: DrvlcModel.drvlcResponse401,
      404: DrvlcModel.drvlcResponse404,
      500: DrvlcModel.drvlcResponse500,
      502: DrvlcModel.drvlcResponse502,
      503: DrvlcModel.drvlcResponse503,
      504: DrvlcModel.drvlcResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Driving License',
      description: 'API to verify Driving License.',
      operationId: 'drvlc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
