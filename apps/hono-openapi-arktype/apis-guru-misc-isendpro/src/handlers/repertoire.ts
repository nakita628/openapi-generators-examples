import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  ErreurSchema,
  REPERTOIREcreatereponseSchema,
  REPERTOIREcreaterequestSchema,
  REPERTOIREmodifreponseSchema,
  REPERTOIREmodifrequestSchema,
} from '../components'

export const repertoireHandler = new Hono()
  .put(
    '/repertoire',
    describeRoute({
      description: 'Ajoute ou supprime une liste de numéros à un répertoire existant.',
      operationId: 'repertoire',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(REPERTOIREmodifreponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErreurSchema) } },
          description: 'Erreur',
        },
      },
      summary: 'Gestion repertoire (modification)',
      tags: ['repertoire'],
    }),
    validator('json', REPERTOIREmodifrequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/repertoire',
    describeRoute({
      description:
        "Cree un nouveau répertoire et retourne son identifiant. Cet identifiant pourra être utilisé pour ajouter ou supprimer des numéros via l'API.",
      operationId: 'repertoireCrea',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(REPERTOIREcreatereponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErreurSchema) } },
          description: 'Erreur',
        },
      },
      summary: 'Gestion repertoire (creation)',
      tags: ['repertoire'],
    }),
    validator('json', REPERTOIREcreaterequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
