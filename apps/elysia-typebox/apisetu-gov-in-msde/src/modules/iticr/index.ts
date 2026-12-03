import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { IticrModel } from './model'

export const iticr = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/iticr/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: IticrModel.iticrBody,
    response: {
      200: t.Void(),
      400: IticrModel.iticrResponse400,
      401: IticrModel.iticrResponse401,
      404: IticrModel.iticrResponse404,
      500: IticrModel.iticrResponse500,
      502: IticrModel.iticrResponse502,
      503: IticrModel.iticrResponse503,
      504: IticrModel.iticrResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'ITI Certificate',
      description: 'API to verify ITI Certificate.',
      operationId: 'iticr',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
