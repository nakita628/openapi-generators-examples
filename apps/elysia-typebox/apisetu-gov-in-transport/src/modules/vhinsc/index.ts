import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { VhinscModel } from './model'

export const vhinsc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/vhinsc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: VhinscModel.vhinscBody,
    response: {
      200: t.Void(),
      400: VhinscModel.vhinscResponse400,
      401: VhinscModel.vhinscResponse401,
      404: VhinscModel.vhinscResponse404,
      500: VhinscModel.vhinscResponse500,
      502: VhinscModel.vhinscResponse502,
      503: VhinscModel.vhinscResponse503,
      504: VhinscModel.vhinscResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Vehicle Insurance Certificate',
      description: 'API to verify Vehicle Insurance Certificate.',
      operationId: 'vhinsc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
