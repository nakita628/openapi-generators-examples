import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErreurSchema, ShortlinkRequestSchema, ShortlinkResponseSchema } from '../components'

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

export const shortlinkHandler = new Hono().post(
  '/shortlink',
  describeRoute({
    description: 'add a shortlink',
    operationId: 'addShortlink',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ShortlinkResponseSchema)) },
          exemple1: {
            examples: {
              response: {
                value: {
                  etat: {
                    etat: {
                      code: 250,
                      message: 'Le lien court a ete genere',
                      shortlink: 'ww.sms.ht/aOHi',
                    },
                  },
                },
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
    summary: 'add a shortlink',
    tags: ['add shortlink'],
  }),
  validator('json', toStandardSchemaV1(ShortlinkRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
