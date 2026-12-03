import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ComptageReponseSchema, ComptageRequestSchema, ErreurSchema } from '../components'

export const comptageHandler = new Hono().post(
  '/comptage',
  describeRoute({
    description: 'Compte le nombre de SMS necessaire à un envoi',
    operationId: 'comptage',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ComptageReponseSchema)),
          },
          etat: {
            examples: {
              response: {
                value: { etat: { nb_caractere: '222', nb_sms: '2', tel: '0680010203' } },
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
    summary: 'Compter le nombre de caractère ',
    tags: ['comptage'],
  }),
  validator('json', Schema.toStandardSchemaV1(ComptageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
