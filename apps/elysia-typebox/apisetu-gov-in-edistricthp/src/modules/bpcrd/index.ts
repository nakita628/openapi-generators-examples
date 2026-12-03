import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { BpcrdModel } from './model'

export const bpcrd = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/bpcrd/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: BpcrdModel.bpcrdBody,
    response: {
      200: t.Void(),
      400: BpcrdModel.bpcrdResponse400,
      401: BpcrdModel.bpcrdResponse401,
      404: BpcrdModel.bpcrdResponse404,
      500: BpcrdModel.bpcrdResponse500,
      502: BpcrdModel.bpcrdResponse502,
      503: BpcrdModel.bpcrdResponse503,
      504: BpcrdModel.bpcrdResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'BPL Card',
      description: 'API to verify BPL Card.',
      operationId: 'bpcrd',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
