import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { PsprtModel } from './model'

export const psprt = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/psprt/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: PsprtModel.psprtBody,
    response: {
      200: t.Void(),
      400: PsprtModel.psprtResponse400,
      401: PsprtModel.psprtResponse401,
      404: PsprtModel.psprtResponse404,
      500: PsprtModel.psprtResponse500,
      502: PsprtModel.psprtResponse502,
      503: PsprtModel.psprtResponse503,
      504: PsprtModel.psprtResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Passport/ Passport Verification',
      description: 'API to verify Passport/ Passport Verification.',
      operationId: 'psprt',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
