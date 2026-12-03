import { Elysia } from 'elysia'
import {
  GraphAPIErrorSchema,
  OfficialBusinessAccountStatusSchema,
  OfficialBusinessAccountUpdateRequestSchema,
  OfficialBusinessAccountUpdateResponseSchema,
  WhatsAppBusinessAppealStatusSchema,
} from '../../components/schemas'
import { OfficialBusinessAccountModel } from './model'

export const officialBusinessAccount = new Elysia()
  .model({
    GraphAPIError: GraphAPIErrorSchema,
    OfficialBusinessAccountStatus: OfficialBusinessAccountStatusSchema,
    OfficialBusinessAccountUpdateRequest: OfficialBusinessAccountUpdateRequestSchema,
    OfficialBusinessAccountUpdateResponse: OfficialBusinessAccountUpdateResponseSchema,
    WhatsAppBusinessAppealStatus: WhatsAppBusinessAppealStatusSchema,
  })
  .get('/:Version/:Phone-Number-ID/official_business_account', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OfficialBusinessAccountModel.getOfficialBusinessAccountStatusParams,
    query: OfficialBusinessAccountModel.getOfficialBusinessAccountStatusQuery,
    headers: OfficialBusinessAccountModel.getOfficialBusinessAccountStatusHeaders,
    response: {
      200: 'OfficialBusinessAccountStatus',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Official Business Account'],
      summary: 'Get Official Business Account Status',
      description:
        'Retrieve the Official Business Account (OBA) status and related information for a WhatsApp Business Account phone number.\n\n**Use Cases:**\n- Check current OBA verification status\n- Monitor OBA application progress\n- Retrieve status messages for business account verification\n- Validate business credibility status\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nOBA status information can be cached for moderate periods, but status may change\nduring verification processes. Implement appropriate cache invalidation strategies.\n',
      operationId: 'getOfficialBusinessAccountStatus',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/:Version/:Phone-Number-ID/official_business_account', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params:
      OfficialBusinessAccountModel.GraphWhatsAppBusinessAccountToNumberCurrentStatusOfficialBusinessAccountPostParams,
    headers:
      OfficialBusinessAccountModel.GraphWhatsAppBusinessAccountToNumberCurrentStatusOfficialBusinessAccountPostHeaders,
    body: 'OfficialBusinessAccountUpdateRequest',
    response: {
      200: 'OfficialBusinessAccountUpdateResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      409: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Official Business Account'],
      summary: 'Update Official Business Account Status',
      description:
        'Update or modify the Official Business Account (OBA) status for a WhatsApp Business Account phone number.\nThis endpoint allows businesses to submit new applications, withdraw existing applications, or resubmit\nafter addressing rejection reasons.\n\n**Use Cases:**\n- Submit initial Official Business Account application\n- Withdraw pending OBA application\n- Resubmit OBA application after addressing rejection feedback\n- Update application data for pending applications\n\n**Application Data Requirements:**\nWhen submitting or resubmitting an OBA application, certain business information may be required\ndepending on the current status and previous submissions.\n\n**Rate Limiting:**\nStandard Graph API rate limits apply with additional restrictions on application submissions\nto prevent abuse. Use appropriate retry logic with exponential backoff.\n\n**Status Transitions:**\n- Applications can only be submitted when no active application exists\n- Withdrawals are only allowed for pending applications\n- Resubmissions are only allowed after rejection\n',
      operationId: 'GraphWhatsAppBusinessAccountToNumberCurrentStatusOfficialBusinessAccountPost',
      security: [{ bearerAuth: [] }],
    },
  })
