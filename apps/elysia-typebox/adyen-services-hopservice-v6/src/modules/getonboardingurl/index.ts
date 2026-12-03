import { Elysia } from 'elysia'
import {
  CollectInformationSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  GetOnboardingUrlRequestSchema,
  GetOnboardingUrlResponseSchema,
  ServiceErrorSchema,
  ShowPagesSchema,
} from '../../components/schemas'
import { GetonboardingurlModel } from './model'

export const getonboardingurl = new Elysia()
  .model({
    CollectInformation: CollectInformationSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    GetOnboardingUrlRequest: GetOnboardingUrlRequestSchema,
    GetOnboardingUrlResponse: GetOnboardingUrlResponseSchema,
    ServiceError: ServiceErrorSchema,
    ShowPages: ShowPagesSchema,
  })
  .post('/getOnboardingUrl', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GetOnboardingUrlRequest',
    response: {
      200: 'GetOnboardingUrlResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Hosted Onboarding Page'],
      summary: 'Get a link to a Adyen-hosted onboarding page',
      description:
        'Returns a link to an Adyen-hosted onboarding page (HOP) that you can send to your account holder. For more information on how to use HOP, refer to [Hosted onboarding](https://docs.adyen.com/classic-platforms/onboard-users/hosted-onboarding-page).',
      operationId: 'post-getOnboardingUrl',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
