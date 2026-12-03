import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { NsescModel } from './model'

export const nsesc = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/nsesc/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: NsescModel.nsescBody,
    response: {
      200: t.Void(),
      400: NsescModel.nsescResponse400,
      401: NsescModel.nsescResponse401,
      404: NsescModel.nsescResponse404,
      500: NsescModel.nsescResponse500,
      502: NsescModel.nsescResponse502,
      503: NsescModel.nsescResponse503,
      504: NsescModel.nsescResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'NSE Skill Certificate (X)',
      description: 'API to verify NSE Skill Certificate (X).',
      operationId: 'nsesc',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
