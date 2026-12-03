import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const agrHandler = new Hono()
  .get(
    '/agr/affectedGenomicModels/:taxonId',
    describeRoute({
      operationId: 'getAffectedGenomicModelsUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Object({})))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Get affected genomic models (rat strains with gene alleles) submitted by RGD to AGR by taxonId',
      tags: ['AGR'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taxonId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/alleles/:taxonId',
    describeRoute({
      operationId: 'getAllelesForTaxonUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Object({})))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get gene allele records submitted by RGD to AGR by taxonId',
      tags: ['AGR'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taxonId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/expression/:taxonId',
    describeRoute({
      operationId: 'getExpressionForTaxonUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Object({})))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get expression annotations submitted by RGD to AGR by taxonId',
      tags: ['AGR'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taxonId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/phenotypes/:taxonId',
    describeRoute({
      operationId: 'getPhenotypesForTaxonUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Object({})))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get phenotype annotations submitted by RGD to AGR by taxonId',
      tags: ['AGR'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taxonId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/variants/:taxonId',
    describeRoute({
      operationId: 'getVariantsForTaxonUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Object({})))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get basic variant records submitted by RGD to AGR by taxonId',
      tags: ['AGR'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taxonId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/:taxonId',
    describeRoute({
      operationId: 'getGenesForLatestAssemblyUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Object({})))),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get gene records submitted by RGD to AGR by taxonId',
      tags: ['AGR'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ taxonId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
