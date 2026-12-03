import { Elysia } from 'elysia'
import { DeregisterResponseSchema, GraphAPIErrorSchema } from '../../components/schemas'
import { DeregisterModel } from './model'

export const deregister = new Elysia()
  .model({ DeregisterResponse: DeregisterResponseSchema, GraphAPIError: GraphAPIErrorSchema })
  .post('/:Version/:Phone-Number-ID/deregister', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DeregisterModel.deregisterPhoneNumberParams,
    headers: DeregisterModel.deregisterPhoneNumberHeaders,
    response: {
      200: 'DeregisterResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Phone Number Management'],
      summary: 'Deregister WhatsApp Business Phone Number',
      description:
        'Deregister a WhatsApp Business phone number from the Facebook Hosted System.\nThis operation removes the phone number from the WhatsApp Business Platform\nand makes it available for re-registration if needed.\n\n\n**Important Notes:**\n- Phone number must be currently linked in Facebook Hosted System\n- Phone number must be registered on the WhatsApp Business Platform\n- Cannot deregister phone numbers associated with SMB accounts\n- Rate limiting is enforced to prevent abuse\n- Deregistration triggers activity logging for audit purposes\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply with additional restrictions for registration\noperations. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nDeregistration status changes are immediate and should not be cached.\n',
      operationId: 'deregisterPhoneNumber',
      security: [{ bearerAuth: [] }],
    },
  })
