import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { BhcerModel } from './model'

export const bhcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/bhcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: BhcerModel.bhcerBody,
    response: {
      200: t.Void(),
      400: BhcerModel.bhcerResponse400,
      401: BhcerModel.bhcerResponse401,
      404: BhcerModel.bhcerResponse404,
      500: BhcerModel.bhcerResponse500,
      502: BhcerModel.bhcerResponse502,
      503: BhcerModel.bhcerResponse503,
      504: BhcerModel.bhcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Bonafide Certificate',
      description: 'API to verify Bonafide Certificate.',
      operationId: 'bhcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
