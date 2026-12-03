import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { IlpmtModel } from './model'

export const ilpmt = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/ilpmt/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: IlpmtModel.ilpmtBody,
    response: {
      200: t.Void(),
      400: IlpmtModel.ilpmtResponse400,
      401: IlpmtModel.ilpmtResponse401,
      404: IlpmtModel.ilpmtResponse404,
      500: IlpmtModel.ilpmtResponse500,
      502: IlpmtModel.ilpmtResponse502,
      503: IlpmtModel.ilpmtResponse503,
      504: IlpmtModel.ilpmtResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'Inner Line Permit',
      description: 'API to verify Inner Line Permit.',
      operationId: 'ilpmt',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
