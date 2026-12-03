import { Elysia } from 'elysia'
import { ErrorSchemaSchema, GoTrueSecuritySchema } from '../../components/schemas'
import { OtpModel } from './model'

export const otp = new Elysia()
  .model({ ErrorSchema: ErrorSchemaSchema, GoTrueSecurity: GoTrueSecuritySchema })
  .post('/otp', ({ body }) => { throw new Error('Not implemented') }, {
    body: OtpModel.postOtpBody,
    response: {
      200: OtpModel.postOtpResponse200,
      400: 'ErrorSchema',
      422: 'ErrorSchema',
      429: OtpModel.postOtpResponse429,
    },
    detail: {
      tags: ['auth'],
      summary: 'Authenticate a user by sending them a One-Time Password over email or SMS.',
      operationId: 'postOtp',
      security: [{ APIKeyAuth: [] }],
    },
  })
