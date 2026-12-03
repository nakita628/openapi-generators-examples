import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { IgcerModel } from './model'

export const igcer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/igcer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: IgcerModel.igcerBody,
    response: {
      200: t.Void(),
      400: IgcerModel.igcerResponse400,
      401: IgcerModel.igcerResponse401,
      404: IgcerModel.igcerResponse404,
      500: IgcerModel.igcerResponse500,
      502: IgcerModel.igcerResponse502,
      503: IgcerModel.igcerResponse503,
      504: IgcerModel.igcerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Indigent (Needy Person) Certificate',
      description: 'API to verify Indigent (Needy Person) Certificate.',
      operationId: 'igcer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
