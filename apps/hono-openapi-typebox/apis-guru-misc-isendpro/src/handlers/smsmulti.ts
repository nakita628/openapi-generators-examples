import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErreurSchema, SMSReponseSchema, SMSRequestSchema } from '../components'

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

export const smsmultiHandler = new Hono().post(
  '/smsmulti',
  describeRoute({
    description: 'Envoi de SMS vers 1 ou plusieurs destinataires\n',
    operationId: 'sendSmsMulti',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SMSReponseSchema)) },
          etat: {
            examples: {
              response: {
                value: { etat: { code: '0', message: 'hello world!', tel: '0680010203' } },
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
    summary: 'Envoyer des SMS',
    tags: ['sms'],
  }),
  validator('json', toStandardSchemaV1(SMSRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
