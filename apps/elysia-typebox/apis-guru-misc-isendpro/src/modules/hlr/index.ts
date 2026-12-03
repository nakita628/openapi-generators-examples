import { Elysia } from 'elysia'
import {
  ErreurSchema,
  ErreurEtatSchema,
  ErreurEtatEtatSchema,
  HLRReponseSchema,
  HLRReponseEtatSchema,
  HLRReponseEtatEtatSchema,
  HLRrequestSchema,
} from '../../components/schemas'
import { HlrModel } from './model'

export const hlr = new Elysia()
  .model({
    Erreur: ErreurSchema,
    ErreurEtat: ErreurEtatSchema,
    ErreurEtatEtat: ErreurEtatEtatSchema,
    HLRReponse: HLRReponseSchema,
    HLRReponseEtat: HLRReponseEtatSchema,
    HLRReponseEtatEtat: HLRReponseEtatEtatSchema,
    HLRrequest: HLRrequestSchema,
  })
  .post('/hlr', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'HLRrequest',
    response: { 200: 'HLRReponse', 400: 'Erreur' },
    detail: {
      tags: ['hlr'],
      summary: "Vérifier la validité d'un numéro",
      description: 'Réalise un lookup HLR sur les numéros \n',
      operationId: 'getHlr',
    },
  })
