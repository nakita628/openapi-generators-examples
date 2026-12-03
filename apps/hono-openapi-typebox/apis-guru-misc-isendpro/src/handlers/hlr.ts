import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErreurSchema, HLRReponseSchema, HLRrequestSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            schema: resolver(toStandardSchemaV1(HLRReponseSchema)),
          },
        },
        description: 'Reponse OK',
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErreurSchema)) } },
        description: 'Dysfonctionnement',
      },
    },
    summary: "Vérifier la validité d'un numéro",
    tags: ['hlr'],
  }),
  validator('json', toStandardSchemaV1(HLRrequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
