import { Elysia } from 'elysia'
import {
  AddPhoneNumbersRequestSchema,
  AddPhoneNumbersResponseSchema,
  GraphAPIErrorSchema,
} from '../../components/schemas'
import { AddPhoneNumbersModel } from './model'

export const addPhoneNumbers = new Elysia()
  .model({
    AddPhoneNumbersRequest: AddPhoneNumbersRequestSchema,
    AddPhoneNumbersResponse: AddPhoneNumbersResponseSchema,
    GraphAPIError: GraphAPIErrorSchema,
  })
  .post('/:Version/:Business-ID/add_phone_numbers', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AddPhoneNumbersModel.addPhoneNumbersParams,
    headers: AddPhoneNumbersModel.addPhoneNumbersHeaders,
    body: 'AddPhoneNumbersRequest',
    response: {
      200: 'AddPhoneNumbersResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Business Phone Numbers'],
      summary: 'Add Phone Number to Business Account',
      description:
        "Add a preverified phone number to a WhatsApp Business Account. This endpoint is used by\nPartners to create a pool of Partner owned numbers that end clients\ncan purchase.\n\n**Use Cases:**\n- Add new phone numbers to scale messaging operations\n- Set up phone numbers for different business locations\n- Manage phone number inventory for business messaging\n- Configure phone numbers for specific messaging workflows\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Phone Number Requirements:**\n- Must be in E.164 format (e.g., +1234567890)\n- Must not be already registered to another WhatsApp Business Account\n- Must be capable of receiving SMS for verification\n- Must comply with WhatsApp's business messaging policies\n",
      operationId: 'addPhoneNumbers',
      security: [{ bearerAuth: [] }],
    },
  })
