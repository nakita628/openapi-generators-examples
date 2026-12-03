import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { PmjayModel } from './model'

export const pmjay = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/pmjay/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: PmjayModel.pmjayBody,
    response: {
      200: t.Void(),
      400: PmjayModel.pmjayResponse400,
      401: PmjayModel.pmjayResponse401,
      404: PmjayModel.pmjayResponse404,
      500: PmjayModel.pmjayResponse500,
      502: PmjayModel.pmjayResponse502,
      503: PmjayModel.pmjayResponse503,
      504: PmjayModel.pmjayResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Pradhan Mantri Jan Arogya Yojana',
      description: 'API to verify Pradhan Mantri Jan Arogya Yojana.',
      operationId: 'pmjay',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
