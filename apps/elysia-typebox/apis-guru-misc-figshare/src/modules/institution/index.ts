import { Elysia, t } from 'elysia'
import { ErrorMessageSchema, ResponseMessageSchema } from '../../components/schemas'
import { InstitutionModel } from './model'

export const institution = new Elysia()
  .model({ ErrorMessage: ErrorMessageSchema, ResponseMessage: ResponseMessageSchema })
  .post('/institution/hrfeed/upload', ({ body }) => { throw new Error('Not implemented') }, {
    body: InstitutionModel.institution_hrfeed_uploadBody,
    response: { 200: 'ResponseMessage', 400: t.Void(), 403: 'ErrorMessage', 500: t.Void() },
    detail: {
      tags: ['institutions'],
      summary: 'Private Institution HRfeed Upload',
      description: 'More info in the <a href="#hr_feed">HR Feed section</a>',
      operationId: 'institution_hrfeed_upload',
      security: [{ OAuth2: ['all'] }],
    },
  })
