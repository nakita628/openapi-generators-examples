import { Elysia } from 'elysia'
import {
  ErreurSchema,
  ErreurEtatSchema,
  ErreurEtatEtatSchema,
  REPERTOIREcreatereponseSchema,
  REPERTOIREcreatereponseEtatSchema,
  REPERTOIREcreatereponseEtatEtatSchema,
  REPERTOIREcreaterequestSchema,
  REPERTOIREmodifreponseSchema,
  REPERTOIREmodifreponseEtatSchema,
  REPERTOIREmodifreponseEtatEtatSchema,
  REPERTOIREmodifrequestSchema,
} from '../../components/schemas'
import { RepertoireModel } from './model'

export const repertoire = new Elysia()
  .model({
    Erreur: ErreurSchema,
    ErreurEtat: ErreurEtatSchema,
    ErreurEtatEtat: ErreurEtatEtatSchema,
    REPERTOIREcreatereponse: REPERTOIREcreatereponseSchema,
    REPERTOIREcreatereponseEtat: REPERTOIREcreatereponseEtatSchema,
    REPERTOIREcreatereponseEtatEtat: REPERTOIREcreatereponseEtatEtatSchema,
    REPERTOIREcreaterequest: REPERTOIREcreaterequestSchema,
    REPERTOIREmodifreponse: REPERTOIREmodifreponseSchema,
    REPERTOIREmodifreponseEtat: REPERTOIREmodifreponseEtatSchema,
    REPERTOIREmodifreponseEtatEtat: REPERTOIREmodifreponseEtatEtatSchema,
    REPERTOIREmodifrequest: REPERTOIREmodifrequestSchema,
  })
  .put('/repertoire', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'REPERTOIREmodifrequest',
    response: { 200: 'REPERTOIREmodifreponse', 400: 'Erreur' },
    detail: {
      tags: ['repertoire'],
      summary: 'Gestion repertoire (modification)',
      description: 'Ajoute ou supprime une liste de numéros à un répertoire existant.',
      operationId: 'repertoire',
    },
  })
  .post('/repertoire', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'REPERTOIREcreaterequest',
    response: { 200: 'REPERTOIREcreatereponse', 400: 'Erreur' },
    detail: {
      tags: ['repertoire'],
      summary: 'Gestion repertoire (creation)',
      description:
        "Cree un nouveau répertoire et retourne son identifiant. Cet identifiant pourra être utilisé pour ajouter ou supprimer des numéros via l'API.",
      operationId: 'repertoireCrea',
    },
  })
