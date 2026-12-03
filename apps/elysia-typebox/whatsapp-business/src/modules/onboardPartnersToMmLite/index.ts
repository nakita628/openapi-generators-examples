import { Elysia } from 'elysia'
import { GraphAPIErrorSchema, MMLiteOnboardingRequestSchema } from '../../components/schemas'
import { OnboardPartnersToMmLiteModel } from './model'

export const onboardPartnersToMmLite = new Elysia()
  .model({
    GraphAPIError: GraphAPIErrorSchema,
    MMLiteOnboardingRequest: MMLiteOnboardingRequestSchema,
  })
  .post('/:Version/:Business-ID/onboard_partners_to_mm_lite', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OnboardPartnersToMmLiteModel.onboardPartnersToMMLiteParams,
    query: OnboardPartnersToMmLiteModel.onboardPartnersToMMLiteQuery,
    headers: OnboardPartnersToMmLiteModel.onboardPartnersToMMLiteHeaders,
    response: {
      200: 'MMLiteOnboardingRequest',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['MM Lite Onboarding'],
      summary: 'Onboard Partners to MM Lite',
      description:
        'Send a request from the partner to onboard an end business to MM Lite.\nThis creates a business agreement request and sets OBO mobility intents\non eligible WhatsApp Business Accounts.\n\n\n**Business Flow:**\n1. Validates partner business and app permissions\n2. Checks end business eligibility for MM Lite\n3. Identifies eligible shared WABAs and OBO WABAs\n4. Sets mobility intents on eligible OBO WABAs (BSPs only)\n5. Creates business agreement request\n6. Returns request ID for tracking\n\n\n**BSP vs TP Behavior:**\n- BSPs (Business Solution Providers): Can create OBO WABAs and set mobility intents\n- TPs (Technology Partners): Can only create onboarding requests, no OBO WABA management\n\n\n**Rate Limiting:**\nSubject to business partner integrations use case throttling limits.\nUse appropriate retry logic with exponential backoff.\n\n\n**Idempotency:**\nIf a pending request already exists between the same partner and end business,\nthe existing request ID is returned instead of creating a duplicate.\n',
      operationId: 'onboardPartnersToMMLite',
      security: [{ bearerAuth: [] }],
    },
  })
