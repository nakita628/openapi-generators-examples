import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErreurSchema,
  SubaccountAddRequestSchema,
  SubaccountAddResponseSchema,
  SubaccountRequestSchema,
  SubaccountResponseSchema,
} from '../components'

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

export const subaccountHandler = new Hono()
  .put(
    '/subaccount',
    describeRoute({
      description: 'Edit a subaccount',
      operationId: 'subaccountEdit',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubaccountResponseSchema)) },
          },
          description: 'Reponse OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErreurSchema)) } },
          description: 'Dysfonctionnement',
        },
      },
      summary: 'Edit a subaccount',
      tags: ['edit subaccount'],
    }),
    validator('json', toStandardSchemaV1(SubaccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subaccount',
    describeRoute({
      description: 'Ajoute un sous compte',
      operationId: 'subaccountAdd',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubaccountAddResponseSchema)),
            },
            exemple1: {
              examples: {
                response: {
                  value: {
                    etat: {
                      etat: {
                        code: 230,
                        subAccountId: 20150,
                        subAccountKeyId: 'a9bc68fe78',
                        subAccountLogin: 'marion.peltier.agence06',
                        tel: 'Le sous compte a ete ajoute',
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
      summary: 'Ajoute un sous compte',
      tags: ['add subaccount'],
    }),
    validator('json', toStandardSchemaV1(SubaccountAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
