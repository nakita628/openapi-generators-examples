import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { BacerModel } from './model'

export const bacer = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/bacer/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: BacerModel.bacerBody,
    response: {
      200: t.Void(),
      400: BacerModel.bacerResponse400,
      401: BacerModel.bacerResponse401,
      404: BacerModel.bacerResponse404,
      500: BacerModel.bacerResponse500,
      502: BacerModel.bacerResponse502,
      503: BacerModel.bacerResponse503,
      504: BacerModel.bacerResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Backward Area Certificate',
      description: 'API to verify Backward Area Certificate.',
      operationId: 'bacer',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
