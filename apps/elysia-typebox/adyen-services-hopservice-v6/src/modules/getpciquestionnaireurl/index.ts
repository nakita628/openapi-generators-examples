import { Elysia } from 'elysia'
import {
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  GetPciUrlRequestSchema,
  GetPciUrlResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { GetpciquestionnaireurlModel } from './model'

export const getpciquestionnaireurl = new Elysia()
  .model({
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    GetPciUrlRequest: GetPciUrlRequestSchema,
    GetPciUrlResponse: GetPciUrlResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/getPciQuestionnaireUrl', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetPciUrlRequest',
    response: {
      200: 'GetPciUrlResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['PCI Compliance Questionnaire Page'],
      summary: 'Get a link to a PCI compliance questionnaire',
      description:
        'Returns a link to a PCI compliance questionnaire that you can send to your account holder.\n > You should only use this endpoint if you have a [partner platform setup](https://docs.adyen.com/classic-platforms/platforms-for-partners).',
      operationId: 'post-getPciQuestionnaireUrl',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
