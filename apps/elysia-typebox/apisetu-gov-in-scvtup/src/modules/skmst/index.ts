import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { SkmstModel } from './model'

export const skmst = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/skmst/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: SkmstModel.skmstBody,
    response: {
      200: t.Void(),
      400: SkmstModel.skmstResponse400,
      401: SkmstModel.skmstResponse401,
      404: SkmstModel.skmstResponse404,
      500: SkmstModel.skmstResponse500,
      502: SkmstModel.skmstResponse502,
      503: SkmstModel.skmstResponse503,
      504: SkmstModel.skmstResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Skill Marksheet/ Score Card',
      description: 'API to verify Skill Marksheet/ Score Card.',
      operationId: 'skmst',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
