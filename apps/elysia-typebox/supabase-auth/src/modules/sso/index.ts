import { Elysia, t } from 'elysia'
import { ErrorSchemaSchema, GoTrueSecuritySchema } from '../../components/schemas'
import { SsoModel } from './model'

export const sso = new Elysia()
  .model({ ErrorSchema: ErrorSchemaSchema, GoTrueSecurity: GoTrueSecuritySchema })
  .post('/sso', ({ body }) => { throw new Error('Not implemented') }, {
    body: SsoModel.postSsoBody,
    response: {
      200: SsoModel.postSsoResponse200,
      303: t.Void(),
      400: 'ErrorSchema',
      404: 'ErrorSchema',
    },
    detail: {
      tags: ['sso'],
      summary: 'Initiate a Single-Sign On flow.',
      operationId: 'postSso',
      security: [{ APIKeyAuth: [] }],
    },
  })
