import { Elysia } from 'elysia'
import {
  ErreurSchema,
  ErreurEtatSchema,
  ErreurEtatEtatSchema,
  SMSReponseSchema,
  SMSReponseEtatSchema,
  SMSReponseEtatEtatSchema,
  SmsUniqueRequestSchema,
} from '../../components/schemas'
import { SmsModel } from './model'

export const sms = new Elysia()
  .model({
    Erreur: ErreurSchema,
    ErreurEtat: ErreurEtatSchema,
    ErreurEtatEtat: ErreurEtatEtatSchema,
    SMSReponse: SMSReponseSchema,
    SMSReponseEtat: SMSReponseEtatSchema,
    SMSReponseEtatEtat: SMSReponseEtatEtatSchema,
    SmsUniqueRequest: SmsUniqueRequestSchema,
  })
  .post('/sms', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SmsUniqueRequest',
    response: { 200: 'SMSReponse', 400: 'Erreur' },
    detail: {
      tags: ['sms'],
      summary: 'Envoyer un sms',
      description: 'Envoi un sms vers un unique destinataire',
      operationId: 'sendSms',
    },
  })
