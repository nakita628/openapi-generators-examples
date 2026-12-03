import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErreurSchema, HLRReponseSchema, HLRrequestSchema } from '../components'

export const hlrHandler = new Hono().post(
  '/hlr',
  describeRoute({
    description: 'Réalise un lookup HLR sur les numéros \n',
    operationId: 'getHlr',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: { value: { etat: { etat: { operateur: 'ORAN', tel: '0680010203' } } } },
            },
            schema: resolver(Schema.toStandardSchemaV1(HLRReponseSchema)),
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
    summary: "Vérifier la validité d'un numéro",
    tags: ['hlr'],
  }),
  validator('json', Schema.toStandardSchemaV1(HLRrequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
