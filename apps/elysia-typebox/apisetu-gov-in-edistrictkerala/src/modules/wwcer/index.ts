import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { WwcerModel } from './model'

export const wwcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/wwcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: WwcerModel.wwcerBody,
    response: {
      200: t.Void(),
      400: WwcerModel.wwcerResponse400,
      401: WwcerModel.wwcerResponse401,
      404: WwcerModel.wwcerResponse404,
      500: WwcerModel.wwcerResponse500,
      502: WwcerModel.wwcerResponse502,
      503: WwcerModel.wwcerResponse503,
      504: WwcerModel.wwcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Widow-Widower Certificate',
      description: 'API to verify Widow-Widower Certificate.',
      operationId: 'wwcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
