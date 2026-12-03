import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { ErreurSchema, SMSReponseSchema, SmsUniqueRequestSchema } from '../components'

export const smsHandler = new Hono().post(
  '/sms',
  describeRoute({
    description: 'Envoi un sms vers un unique destinataire',
    operationId: 'sendSms',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(SMSReponseSchema) },
          etat: {
            examples: {
              response: {
                value: { etat: { code: '0', message: 'hello world!', tel: '0680010203' } },
              },
            },
          },
        },
        description: 'Reponse OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErreurSchema) } },
        description: 'Dysfonctionnement',
      },
    },
    summary: 'Envoyer un sms',
    tags: ['sms'],
  }),
  validator('json', SmsUniqueRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
