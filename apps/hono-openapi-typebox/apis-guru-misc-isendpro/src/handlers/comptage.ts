import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ComptageReponseSchema, ComptageRequestSchema, ErreurSchema } from '../components'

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

export const comptageHandler = new Hono().post(
  '/comptage',
  describeRoute({
    description: 'Compte le nombre de SMS necessaire à un envoi',
    operationId: 'comptage',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ComptageReponseSchema)) },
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
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErreurSchema)) } },
        description: 'Dysfonctionnement',
      },
    },
    summary: 'Compter le nombre de caractère ',
    tags: ['comptage'],
  }),
  validator('json', toStandardSchemaV1(ComptageRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
