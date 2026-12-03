import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErreurSchema } from '../components'

export const getlistenoireHandler = new Hono().post(
  '/getlistenoire',
  describeRoute({
    description: 'Retourne un fichier csv zippé contenant la liste noire',
    operationId: 'getListeNoire',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
          },
        },
        description: 'Successful response',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErreurSchema)) },
        },
        description: 'Erreur',
      },
    },
    summary: 'Retourne le liste noire',
    tags: ['getListeNoire'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ keyid: Schema.String, getListeNoire: Schema.Literal('1') }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
