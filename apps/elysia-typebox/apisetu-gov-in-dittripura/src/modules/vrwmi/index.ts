import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { VrwmiModel } from './model'

export const vrwmi = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/vrwmi/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: VrwmiModel.vrwmiBody,
    response: {
      200: t.Void(),
      400: VrwmiModel.vrwmiResponse400,
      401: VrwmiModel.vrwmiResponse401,
      404: VrwmiModel.vrwmiResponse404,
      500: VrwmiModel.vrwmiResponse500,
      502: VrwmiModel.vrwmiResponse502,
      503: VrwmiModel.vrwmiResponse503,
      504: VrwmiModel.vrwmiResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'License/ Verification of Weights, Measures and Instruments',
      description: 'API to verify License/ Verification of Weights, Measures and Instruments.',
      operationId: 'vrwmi',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
