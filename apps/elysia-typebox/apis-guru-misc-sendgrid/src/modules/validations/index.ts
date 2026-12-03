import { Elysia } from 'elysia'
import { ValidationsModel } from './model'

export const validations = new Elysia().post('/validations/email', ({ body }) => { throw new Error('Not implemented') }, {
  body: ValidationsModel.POSTValidationsEmailBody,
  response: { 200: ValidationsModel.POSTValidationsEmailResponse200 },
  detail: {
    tags: ['Email Address Validation'],
    summary: 'Validate an email',
    description: '**This endpoint allows you to validate an email address.**',
    operationId: 'POST_validations-email',
    security: [{ Authorization: [] }],
  },
})
