import { Elysia } from 'elysia'
import { OutputStringSchema } from '../../components/schemas'
import { ValidateemailModel } from './model'

export const validateemail = new Elysia()
  .model({ OutputString: OutputStringSchema })
  .post('/ValidateEmail', ({ body }) => { throw new Error('Not implemented') }, {
    body: ValidateemailModel.ValidateEmailBody,
    response: { 200: 'OutputString', 400: 'OutputString' },
    detail: {
      tags: ['Text'],
      summary: 'Text - Validate email',
      description: 'Determine if an email address is valid',
      operationId: 'ValidateEmail',
    },
  })
