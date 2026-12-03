import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { AlltrModel } from './model'

export const alltr = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/alltr/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: AlltrModel.alltrBody,
    response: {
      200: t.Void(),
      400: AlltrModel.alltrResponse400,
      401: AlltrModel.alltrResponse401,
      404: AlltrModel.alltrResponse404,
      500: AlltrModel.alltrResponse500,
      502: AlltrModel.alltrResponse502,
      503: AlltrModel.alltrResponse503,
      504: AlltrModel.alltrResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Allotment Letter',
      description: 'API to verify Allotment Letter.',
      operationId: 'alltr',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
