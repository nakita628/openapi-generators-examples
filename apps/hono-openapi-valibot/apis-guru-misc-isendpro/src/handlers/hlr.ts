import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
            schema: resolver(HLRReponseSchema),
          },
        },
        description: 'Reponse OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErreurSchema) } },
        description: 'Dysfonctionnement',
      },
    },
    summary: "Vérifier la validité d'un numéro",
    tags: ['hlr'],
  }),
  validator('json', HLRrequestSchema),
  (c) => { throw new Error('Not implemented') },
)
