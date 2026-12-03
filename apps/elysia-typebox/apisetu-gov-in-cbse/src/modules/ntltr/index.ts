import { Elysia, t } from 'elysia'
import { ConsentArtifactSchemaSchema } from '../../components/schemas'
import { NtltrModel } from './model'

export const ntltr = new Elysia()
  .model({ ConsentArtifactSchema: ConsentArtifactSchemaSchema })
  .post('/ntltr/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: NtltrModel.ntltrBody,
    response: {
      200: t.Void(),
      400: NtltrModel.ntltrResponse400,
      401: NtltrModel.ntltrResponse401,
      404: NtltrModel.ntltrResponse404,
      500: NtltrModel.ntltrResponse500,
      502: NtltrModel.ntltrResponse502,
      503: NtltrModel.ntltrResponse503,
      504: NtltrModel.ntltrResponse504,
    },
    detail: {
      tags: ['APIs'],
      summary: 'NEET Rank Letter',
      description: 'API to verify NEET Rank Letter.',
      operationId: 'ntltr',
      security: [{ apiKey: [], clientId: [] }],
    },
  })
