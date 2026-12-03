import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AnnotatedGeneRequestSchema,
  GeneSchema,
  MappedGeneSchema,
  MappedGenePositionSchema,
  OrthologRequestSchema,
} from '../components'

export const genesHandler = new Hono()
  .get(
    '/genes/affyId/:affyId/:speciesTypeKey',
    describeRoute({
      operationId: 'getGenesByAffyIdUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(GeneSchema).array()) } },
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
      type({
        affyId: 'string',
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/alias/:aliasSymbol/:speciesTypeKey',
    describeRoute({
      operationId: 'getGenesByAliasSymbolUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(GeneSchema).array()) } },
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
      type({
        aliasSymbol: 'string',
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/allele/:rgdId',
    describeRoute({
      operationId: 'getGeneAllelesUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(GeneSchema).array()) } },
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
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/genes/annotation',
    describeRoute({
      operationId: 'getAnnotatedGenesUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(GeneSchema).array()) } },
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
    validator('json', AnnotatedGeneRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/annotation/:accId',
    describeRoute({
      operationId: 'getAllAnnotatedGenesUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(GeneSchema).array()) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list of genes annotated to an ontology term',
      tags: ['Gene'],
    }),
    validator('param', type({ accId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/annotation/:accId/:speciesTypeKey',
    describeRoute({
      operationId: 'getGenesAnnotatedUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(GeneSchema).array()) } },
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
      type({
        accId: 'string',
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/keyword/:keyword/:speciesTypeKey',
    describeRoute({
      operationId: 'getGenesByKeywordUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(GeneSchema).array()) } },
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
      type({
        keyword: 'string',
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/map/:mapKey',
    describeRoute({
      operationId: 'getGeneByMapKeyUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(MappedGeneSchema).array()) } },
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
      type({
        mapKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/mapped/:chr/:start/:stop/:mapKey',
    describeRoute({
      operationId: 'getMappedGenesByPositionUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(MappedGeneSchema).array()) } },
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
      type({
        chr: 'string',
        start: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        stop: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        mapKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/genes/orthologs',
    describeRoute({
      operationId: 'getOrthologsByListUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type({ '[string]': type(GeneSchema).array() })) } },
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
    validator('json', OrthologRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/orthologs/:rgdId',
    describeRoute({
      operationId: 'getGeneOrthologsUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(GeneSchema).array()) } },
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
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/region/:chr/:start/:stop/:mapKey',
    describeRoute({
      operationId: 'getGenesInRegionUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(MappedGenePositionSchema).array()) } },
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
      type({
        chr: 'string',
        start: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        stop: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        mapKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/species/:speciesTypeKey',
    describeRoute({
      operationId: 'getGenesBySpeciesUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(GeneSchema).array()) } },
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
      type({
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/:chr/:start/:stop/:mapKey',
    describeRoute({
      operationId: 'getGenesByPositionUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(GeneSchema).array()) } },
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
      type({
        chr: 'string',
        start: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        stop: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        mapKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/:rgdId',
    describeRoute({
      operationId: 'getGeneByRgdIdUsingGET',
      responses: {
        '200': { content: { '*/*': { schema: resolver(GeneSchema) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get a gene record by RGD ID',
      tags: ['Gene'],
    }),
    validator(
      'param',
      type({
        rgdId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/genes/:symbol/:speciesTypeKey',
    describeRoute({
      operationId: 'getGeneBySymbolUsingGET',
      responses: {
        '200': { content: { '*/*': { schema: resolver(GeneSchema) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get a gene record by symbol and species type key',
      tags: ['Gene'],
    }),
    validator(
      'param',
      type({
        symbol: 'string',
        speciesTypeKey: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
