import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErreurSchema, SMSReponseSchema, SmsUniqueRequestSchema } from '../components'

export const smsHandler = new Hono().post(
  '/sms',
  describeRoute({
    description: 'Envoi un sms vers un unique destinataire',
    operationId: 'sendSms',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(SMSReponseSchema)) },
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErreurSchema)) },
        },
        description: 'Dysfonctionnement',
      },
    },
    summary: 'Envoyer un sms',
    tags: ['sms'],
  }),
  validator('json', Schema.toStandardSchemaV1(SmsUniqueRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
