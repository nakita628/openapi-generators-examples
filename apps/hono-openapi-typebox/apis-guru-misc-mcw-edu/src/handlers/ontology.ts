import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TermSchema } from '../components'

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

export const ontologyHandler = new Hono()
  .get(
    '/ontology/ont/:accId',
    describeRoute({
      operationId: 'getOntDagsUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                toStandardSchemaV1(Type.Record(Type.String(), Type.Array(Type.String()))),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns child and parent terms for Accession ID',
      tags: ['Ontology'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:accId1/:accId2',
    describeRoute({
      operationId: 'isDescendantOfUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns true or false for terms',
      tags: ['Ontology'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ accId1: Type.String(), accId2: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ontology/term/:accId',
    describeRoute({
      operationId: 'getTermUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(TermSchema)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns term for Accession ID',
      tags: ['Ontology'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
