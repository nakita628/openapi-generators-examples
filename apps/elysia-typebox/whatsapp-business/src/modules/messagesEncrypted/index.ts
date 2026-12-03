import { Elysia } from 'elysia'
import {
  EncryptedMessageRequestSchema,
  EncryptedMessageResponseSchema,
  ErrorObjectSchema,
  ErrorResponseSchema,
} from '../../components/schemas'
import { MessagesEncryptedModel } from './model'

export const messagesEncrypted = new Elysia()
  .model({
    EncryptedMessageRequest: EncryptedMessageRequestSchema,
    EncryptedMessageResponse: EncryptedMessageResponseSchema,
    ErrorObject: ErrorObjectSchema,
    ErrorResponse: ErrorResponseSchema,
  })
  .post('/:Version/:Phone-Number-ID/messages_encrypted', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: MessagesEncryptedModel.sendEncryptedMessageParams,
    headers: MessagesEncryptedModel.sendEncryptedMessageHeaders,
    body: 'EncryptedMessageRequest',
    response: {
      200: 'EncryptedMessageResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      429: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Encrypted Messages'],
      summary: 'Send Encrypted Message',
      description:
        'Send encrypted messages using JWE (JSON Web Encryption) format. This endpoint provides an additional layer of security on top of existing standard TLS/SSL by accepting pre-encrypted message payloads and returning encrypted responses.\n\n**Important Notes:**\n- Only successful responses will be encrypted\n- Error responses will be returned unencrypted if the underlying JSON is incorrectly formatted\n- Payload encryption must be enabled for the phone number using the `POST /<Phone-Number-ID>/settings` endpoint\n- The encrypted payload must follow the same structure as the original `/messages` endpoint\n\n**Prerequisites:**\n- User Access Token with `whatsapp_business_messaging` permission\n- Valid `Phone-Number-ID` for your registered WhatsApp Business account\n- Payload encryption enabled for the phone number\n- Properly formatted JWE token containing encrypted message payload using supported algorithms\n\n**Supported Algorithms:**\n- **Content Encryption:** A128GCM, A256GCM...',
      operationId: 'sendEncryptedMessage',
      security: [{ bearerAuth: [] }],
    },
  })
