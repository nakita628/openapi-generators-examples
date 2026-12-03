import { Elysia } from 'elysia'
import {
  GraphAPIErrorSchema,
  WhatsAppBusinessAccountBackupSchema,
  WhatsAppBusinessPhoneNumberRegistrationRequestSchema,
  WhatsAppBusinessPhoneNumberRegistrationResponseSchema,
  WhatsAppDataLocalizationRegionSchema,
} from '../../components/schemas'
import { RegisterModel } from './model'

export const register = new Elysia()
  .model({
    GraphAPIError: GraphAPIErrorSchema,
    WhatsAppBusinessAccountBackup: WhatsAppBusinessAccountBackupSchema,
    WhatsAppBusinessPhoneNumberRegistrationRequest:
      WhatsAppBusinessPhoneNumberRegistrationRequestSchema,
    WhatsAppBusinessPhoneNumberRegistrationResponse:
      WhatsAppBusinessPhoneNumberRegistrationResponseSchema,
    WhatsAppDataLocalizationRegion: WhatsAppDataLocalizationRegionSchema,
  })
  .post('/:Version/:Phone-Number-ID/register', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RegisterModel.registerWhatsAppBusinessPhoneNumberParams,
    headers: RegisterModel.registerWhatsAppBusinessPhoneNumberHeaders,
    body: 'WhatsAppBusinessPhoneNumberRegistrationRequest',
    response: {
      200: 'WhatsAppBusinessPhoneNumberRegistrationResponse',
      400: 'GraphAPIError',
      401: 'GraphAPIError',
      403: 'GraphAPIError',
      404: 'GraphAPIError',
      422: 'GraphAPIError',
      429: 'GraphAPIError',
      500: 'GraphAPIError',
    },
    detail: {
      tags: ['Phone Number Registration'],
      summary: 'Register WhatsApp Business Phone Number',
      description:
        'Register a WhatsApp Business phone number for messaging capabilities and enable\ntwo-step verification. This is a required step before sending messages through\nthe WhatsApp Business Cloud API.\n\n\n**Registration Process:**\n1. Phone number must be in UNVERIFIED status\n2. Provide a 6-digit PIN for two-step verification\n3. Optionally provide backup data for account migration\n4. Registration activates messaging capabilities\n\n\n**Migration Support:**\nFor migrating from on-premises WhatsApp Business API, include backup data\nwith password and encrypted account information.\n\n\n**Rate Limiting:**\nRegistration attempts are rate-limited to prevent abuse. Standard Graph API\nrate limits apply with additional restrictions for registration endpoints.\n\n\n**Security Requirements:**\n- Two-step verification is mandatory for all registered numbers\n- PIN must be securely stored and managed by the business\n- Registration enables webhook delivery and message sending capabilities\n',
      operationId: 'registerWhatsAppBusinessPhoneNumber',
      security: [{ bearerAuth: [] }],
    },
  })
