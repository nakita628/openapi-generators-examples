import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { ErreurSchema, SMSReponseSchema, SMSRequestSchema } from '../components'

export const smsmultiHandler = new Hono().post(
  '/smsmulti',
  describeRoute({
    description: 'Envoi de SMS vers 1 ou plusieurs destinataires\n',
    operationId: 'sendSmsMulti',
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
    summary: 'Envoyer des SMS',
    tags: ['sms'],
  }),
  validator('json', SMSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
