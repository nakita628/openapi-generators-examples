import { Elysia } from 'elysia'
import {
  ErreurSchema,
  ErreurEtatSchema,
  ErreurEtatEtatSchema,
  SMSReponseSchema,
  SMSReponseEtatSchema,
  SMSReponseEtatEtatSchema,
  SMSRequestSchema,
} from '../../components/schemas'
import { SmsmultiModel } from './model'

export const smsmulti = new Elysia()
  .model({
    Erreur: ErreurSchema,
    ErreurEtat: ErreurEtatSchema,
    ErreurEtatEtat: ErreurEtatEtatSchema,
    SMSReponse: SMSReponseSchema,
    SMSReponseEtat: SMSReponseEtatSchema,
    SMSReponseEtatEtat: SMSReponseEtatEtatSchema,
    SMSRequest: SMSRequestSchema,
  })
  .post('/smsmulti', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SMSRequest',
    response: { 200: 'SMSReponse', 400: 'Erreur' },
    detail: {
      tags: ['sms'],
      summary: 'Envoyer des SMS',
      description: 'Envoi de SMS vers 1 ou plusieurs destinataires\n',
      operationId: 'sendSmsMulti',
    },
  })
