import { Elysia } from 'elysia'
import { ErrorSchemaSchema, GoTrueSecuritySchema } from '../../components/schemas'
import { RecoverModel } from './model'

export const recover = new Elysia()
  .model({ ErrorSchema: ErrorSchemaSchema, GoTrueSecurity: GoTrueSecuritySchema })
  .post('/recover', ({ body }) => { throw new Error('Not implemented') }, {
    body: RecoverModel.postRecoverBody,
    response: {
      200: RecoverModel.postRecoverResponse200,
      400: 'ErrorSchema',
      422: 'ErrorSchema',
      429: RecoverModel.postRecoverResponse429,
    },
    detail: {
      tags: ['auth'],
      summary: 'Request password recovery.',
      description: 'Users that have forgotten their password can have it reset with this API.\n',
      operationId: 'postRecover',
      security: [{ APIKeyAuth: [] }],
    },
  })
