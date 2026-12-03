import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { AdcrdModel } from './model'

export const adcrd = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/adcrd/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdcrdModel.adcrdBody,
    response: {
      200: t.Void(),
      400: AdcrdModel.adcrdResponse400,
      401: AdcrdModel.adcrdResponse401,
      404: AdcrdModel.adcrdResponse404,
      500: AdcrdModel.adcrdResponse500,
      502: AdcrdModel.adcrdResponse502,
      503: AdcrdModel.adcrdResponse503,
      504: AdcrdModel.adcrdResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Admit Card',
      description: 'API to verify Admit Card.',
      operationId: 'adcrd',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
