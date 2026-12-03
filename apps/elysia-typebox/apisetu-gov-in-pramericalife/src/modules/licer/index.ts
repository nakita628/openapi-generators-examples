import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { LicerModel } from './model'

export const licer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/licer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: LicerModel.licerBody,
    response: {
      200: t.Void(),
      400: LicerModel.licerResponse400,
      401: LicerModel.licerResponse401,
      404: LicerModel.licerResponse404,
      500: LicerModel.licerResponse500,
      502: LicerModel.licerResponse502,
      503: LicerModel.licerResponse503,
      504: LicerModel.licerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Insurance Policy - Life',
      description: 'API to verify Insurance Policy - Life.',
      operationId: 'licer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
