import { Elysia } from 'elysia'
import {
  BusinessPublicKeyVerificationStatusSchema,
  GraphAPIErrorSchema,
  WhatsAppBusinessEncryptionInfoSchema,
  WhatsAppBusinessEncryptionUploadResponseSchema,
} from '../../components/schemas'
import { WhatsappBusinessEncryptionModel } from './model'

export const whatsappBusinessEncryption = new Elysia()
  .model({
    BusinessPublicKeyVerificationStatus: BusinessPublicKeyVerificationStatusSchema,
    GraphAPIError: GraphAPIErrorSchema,
    WhatsAppBusinessEncryptionInfo: WhatsAppBusinessEncryptionInfoSchema,
    WhatsAppBusinessEncryptionUploadResponse: WhatsAppBusinessEncryptionUploadResponseSchema,
  })
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_business_encryption',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: WhatsappBusinessEncryptionModel.getBusinessEncryptionPublicKeyParams,
      query: WhatsappBusinessEncryptionModel.getBusinessEncryptionPublicKeyQuery,
      headers: WhatsappBusinessEncryptionModel.getBusinessEncryptionPublicKeyHeaders,
      response: {
        200: WhatsappBusinessEncryptionModel.getBusinessEncryptionPublicKeyResponse200,
        400: 'GraphAPIError',
        401: 'GraphAPIError',
        403: 'GraphAPIError',
        404: 'GraphAPIError',
        422: 'GraphAPIError',
        429: 'GraphAPIError',
        500: 'GraphAPIError',
      },
      detail: {
        tags: ['Flows', 'Setup Endpoint Encryption', 'Business Encryption'],
        summary: 'Get Business Encryption Public Key',
        description:
          'Retrieve the current business public key and its signature verification status.\n\nThis endpoint returns the public key that is currently configured for encrypting\nmessage payloads and indicates whether the stored signature is valid or has a mismatch.\n\n**Use Cases:**\n- Verify current encryption configuration\n- Check public key signature validation status\n- Retrieve public key for client-side encryption setup\n- Monitor encryption key status for security compliance\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nPublic key information can be cached for moderate periods, but signature status\nmay change and should be checked regularly for security validation.\n',
        operationId: 'getBusinessEncryptionPublicKey',
        security: [{ bearerAuth: [] }],
      },
    },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_business_encryption',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: WhatsappBusinessEncryptionModel.setBusinessEncryptionPublicKeyParams,
      headers: WhatsappBusinessEncryptionModel.setBusinessEncryptionPublicKeyHeaders,
      body: WhatsappBusinessEncryptionModel.setBusinessEncryptionPublicKeyBody,
      response: {
        200: 'WhatsAppBusinessEncryptionUploadResponse',
        400: 'GraphAPIError',
        401: 'GraphAPIError',
        403: 'GraphAPIError',
        404: 'GraphAPIError',
        422: 'GraphAPIError',
        429: 'GraphAPIError',
        500: 'GraphAPIError',
      },
      detail: {
        tags: ['Business Encryption'],
        summary: 'Set Business Encryption Public Key',
        description:
          "Upload and configure a business public key for message payload encryption.\n\nThis endpoint accepts a business public key in PEM format, validates it,\nand stores it with a cryptographic signature for future use in encrypting\nmessage payloads and data channel requests.\n\n**Use Cases:**\n- Initial setup of encryption for WhatsApp Business messaging\n- Update existing public key for key rotation\n- Enable secure payload encryption for sensitive business communications\n- Configure encryption keys for compliance requirements\n\n**Key Requirements:**\n- Must be a valid RSA public key in PEM format\n- Key must meet Meta's security standards for encryption\n- Only one active public key per phone number at a time\n- Previous keys are replaced when new ones are uploaded\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Key uploads may have additional\nsecurity-related rate limiting to prevent abuse.\n",
        operationId: 'setBusinessEncryptionPublicKey',
        security: [{ bearerAuth: [] }],
      },
    },
  )
