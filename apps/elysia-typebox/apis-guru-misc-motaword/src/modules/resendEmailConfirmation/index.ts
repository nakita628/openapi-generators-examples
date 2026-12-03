import { Elysia } from 'elysia'
import {
  ErrorSchema,
  OperationStatusSchema,
  OperationStatusEnumSchema,
} from '../../components/schemas'
import { ResendEmailConfirmationModel } from './model'

export const resendEmailConfirmation = new Elysia()
  .model({
    Error: ErrorSchema,
    OperationStatus: OperationStatusSchema,
    OperationStatusEnum: OperationStatusEnumSchema,
  })
  .post('/resend-email-confirmation', () => { throw new Error('Not implemented') }, {
    response: { 200: ResendEmailConfirmationModel.sendEmailConfirmationResponse200 },
    detail: {
      tags: ['User'],
      summary: 'Sends email confirmation email for current user',
      operationId: 'sendEmailConfirmation',
    },
  })
  .post('/:userId/resend-email-confirmation', ({ params }) => { throw new Error('Not implemented') }, {
    params: ResendEmailConfirmationModel.sendUserEmailConfirmationParams,
    response: {
      200: ResendEmailConfirmationModel.sendUserEmailConfirmationResponse200,
      202: ResendEmailConfirmationModel.sendUserEmailConfirmationResponse202,
      400: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['User'],
      summary: 'Sends email confirmation email for a user',
      operationId: 'sendUserEmailConfirmation',
      security: [{ mwoAuth: ['privileged'] }],
    },
  })
