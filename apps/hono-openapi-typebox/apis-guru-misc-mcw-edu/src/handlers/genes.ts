import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AnnotatedGeneRequestSchema,
  GeneSchema,
  MappedGeneSchema,
  MappedGenePositionSchema,
  OrthologRequestSchema,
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

export const genesHandler = new Hono()
  .get(
    '/genes/affyId/:affyId/:speciesTypeKey',
    describeRoute({
      operationId: 'getGenesByAffyIdUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(GeneSchema))) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of genes for an affymetrix ID',
      tags: ['Gene'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          affyId: Type.String(),
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/alias/:aliasSymbol/:speciesTypeKey',
    describeRoute({
      operationId: 'getGenesByAliasSymbolUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(GeneSchema))) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of genes for an alias and species',
      tags: ['Gene'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          aliasSymbol: Type.String(),
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/allele/:rgdId',
    describeRoute({
      operationId: 'getGeneAllelesUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(GeneSchema))) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of gene alleles',
      tags: ['Gene'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          rgdId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/genes/annotation',
    describeRoute({
      operationId: 'getAnnotatedGenesUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(GeneSchema))) } },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of genes annotated to an ontology term',
      tags: ['Gene'],
    }),
    validator('json', toStandardSchemaV1(AnnotatedGeneRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/annotation/:accId',
    describeRoute({
      operationId: 'getAllAnnotatedGenesUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(GeneSchema))) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of genes annotated to an ontology term',
      tags: ['Gene'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/annotation/:accId/:speciesTypeKey',
    describeRoute({
      operationId: 'getGenesAnnotatedUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(GeneSchema))) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of genes annotated to an ontology term',
      tags: ['Gene'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          accId: Type.String(),
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/keyword/:keyword/:speciesTypeKey',
    describeRoute({
      operationId: 'getGenesByKeywordUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(GeneSchema))) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of genes by keyword and species type key',
      tags: ['Gene'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          keyword: Type.String(),
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/map/:mapKey',
    describeRoute({
      operationId: 'getGeneByMapKeyUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(MappedGeneSchema))) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of all genes with position information for an assembly',
      tags: ['Gene'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          mapKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/mapped/:chr/:start/:stop/:mapKey',
    describeRoute({
      operationId: 'getMappedGenesByPositionUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(MappedGeneSchema))) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of genes position and map key',
      tags: ['Gene'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          chr: Type.String(),
          start: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          stop: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          mapKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/genes/orthologs',
    describeRoute({
      operationId: 'getOrthologsByListUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                toStandardSchemaV1(Type.Record(Type.String(), Type.Array(GeneSchema))),
              ),
            },
          },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of gene orthologs',
      tags: ['Gene'],
    }),
    validator('json', toStandardSchemaV1(OrthologRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/orthologs/:rgdId',
    describeRoute({
      operationId: 'getGeneOrthologsUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(GeneSchema))) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of gene orthologs',
      tags: ['Gene'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          rgdId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/region/:chr/:start/:stop/:mapKey',
    describeRoute({
      operationId: 'getGenesInRegionUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(MappedGenePositionSchema))) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of genes in region',
      tags: ['Gene'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          chr: Type.String(),
          start: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          stop: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          mapKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/species/:speciesTypeKey',
    describeRoute({
      operationId: 'getGenesBySpeciesUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(GeneSchema))) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of all genes for a species in RGD',
      tags: ['Gene'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/:chr/:start/:stop/:mapKey',
    describeRoute({
      operationId: 'getGenesByPositionUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Array(GeneSchema))) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of genes position and map key',
      tags: ['Gene'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          chr: Type.String(),
          start: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          stop: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          mapKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/:rgdId',
    describeRoute({
      operationId: 'getGeneByRgdIdUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(GeneSchema)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get a gene record by RGD ID',
      tags: ['Gene'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          rgdId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/:symbol/:speciesTypeKey',
    describeRoute({
      operationId: 'getGeneBySymbolUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(GeneSchema)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get a gene record by symbol and species type key',
      tags: ['Gene'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          symbol: Type.String(),
          speciesTypeKey: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
