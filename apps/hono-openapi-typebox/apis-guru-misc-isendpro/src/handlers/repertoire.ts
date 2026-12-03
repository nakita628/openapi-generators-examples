import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErreurSchema,
  REPERTOIREcreatereponseSchema,
  REPERTOIREcreaterequestSchema,
  REPERTOIREmodifreponseSchema,
  REPERTOIREmodifrequestSchema,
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

export const repertoireHandler = new Hono()
  .put(
    '/repertoire',
    describeRoute({
      description: 'Ajoute ou supprime une liste de numéros à un répertoire existant.',
      operationId: 'repertoire',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(REPERTOIREmodifreponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErreurSchema)) } },
          description: 'Erreur',
        },
      },
      summary: 'Gestion repertoire (modification)',
      tags: ['repertoire'],
    }),
    validator('json', toStandardSchemaV1(REPERTOIREmodifrequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(REPERTOIREcreatereponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErreurSchema)) } },
          description: 'Erreur',
        },
      },
      summary: 'Gestion repertoire (creation)',
      tags: ['repertoire'],
    }),
    validator('json', toStandardSchemaV1(REPERTOIREcreaterequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
