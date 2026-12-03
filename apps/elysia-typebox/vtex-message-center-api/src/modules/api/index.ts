import { Elysia } from 'elysia'
import { _200OKSchema, _401UnauthorizedSchema } from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({ _200OK: _200OKSchema, _401Unauthorized: _401UnauthorizedSchema })
  .post('/api/mail-service/pvt/providers/:EmailProvider/dkim', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createDKIMParams,
    response: { 200: '_200OK', 401: '_401Unauthorized' },
    detail: {
      tags: ['DKIM Configuration'],
      summary: 'Generate DKIM keys',
      description: 'Create DKIM keys for sender that was setup in VTEX mail servers',
      operationId: 'createDKIM',
    },
  })
