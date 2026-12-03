import { Elysia } from 'elysia'
import { ErrorSchemaSchema, GoTrueSecuritySchema } from '../../components/schemas'
import { ResendModel } from './model'

export const resend = new Elysia()
  .model({ ErrorSchema: ErrorSchemaSchema, GoTrueSecurity: GoTrueSecuritySchema })
  .post('/resend', ({ body }) => { throw new Error('Not implemented') }, {
    body: ResendModel.postResendBody,
    response: {
      200: ResendModel.postResendResponse200,
      400: 'ErrorSchema',
      422: 'ErrorSchema',
      429: ResendModel.postResendResponse429,
    },
    detail: {
      tags: ['auth'],
      summary: 'Resends a one-time password (OTP) through email or SMS.',
      description:
        'Allows a user to resend an existing signup, sms, email_change or phone_change OTP.\n',
      operationId: 'postResend',
      security: [{ APIKeyAuth: [] }],
    },
  })
