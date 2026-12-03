import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { MapSchema, RGDIDListRequestSchema } from '../components'

export const lookupHandler = new Hono()
  .get(
    '/lookup/geneTypes',
    describeRoute({
      operationId: 'getGeneTypesUsingGET',
      responses: {
        '200': { content: { '*/*': { schema: resolver(z.array(z.string())) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of gene types avialable in RGD',
      tags: ['Lookup'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/id/map/EnsemblGene',
    describeRoute({
      operationId: 'getEnsemblGeneMappingUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate RGD IDs to Ensembl Gene IDs',
      tags: ['Lookup'],
    }),
    validator('json', RGDIDListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/EnsemblGene/:rgdId',
    describeRoute({
      operationId: 'getEnsemblGeneMappingUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate an RGD ID to an Ensembl Gene  ID',
      tags: ['Lookup'],
    }),
    validator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/id/map/EnsemblProtein',
    describeRoute({
      operationId: 'getEnsemblProteinMappingUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate RGD IDs to Ensembl Protein IDs',
      tags: ['Lookup'],
    }),
    validator('json', RGDIDListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/EnsemblProtein/:rgdId',
    describeRoute({
      operationId: 'getEnsemblProteinMappingUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate an RGD ID to an Ensembl Protein ID',
      tags: ['Lookup'],
    }),
    validator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/id/map/EnsemblTranscript',
    describeRoute({
      operationId: 'getEnsemblTranscriptMappingUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate RGD IDs to Ensembl Transcript IDs',
      tags: ['Lookup'],
    }),
    validator('json', RGDIDListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/EnsemblTranscript/:rgdId',
    describeRoute({
      operationId: 'getEnsemblTranscriptMappingUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate an RGD ID to an Ensembl Transcript ID',
      tags: ['Lookup'],
    }),
    validator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/id/map/GTEx',
    describeRoute({
      operationId: 'getGTEXMappingUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate RGD IDs to GTEx IDs',
      tags: ['Lookup'],
    }),
    validator('json', RGDIDListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/GTEx/:rgdId',
    describeRoute({
      operationId: 'getGTEXMappingUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate an RGD ID to an GTEx ID',
      tags: ['Lookup'],
    }),
    validator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/id/map/GenBankNucleotide',
    describeRoute({
      operationId: 'getGenBankNucleotideMappingUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate RGD IDs to GenBank Nucleotide IDs',
      tags: ['Lookup'],
    }),
    validator('json', RGDIDListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/GenBankNucleotide/:rgdId',
    describeRoute({
      operationId: 'getGenBankNucleotideMappingUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate an RGD ID to a GenBank Nucleotide ID',
      tags: ['Lookup'],
    }),
    validator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/id/map/GenBankProtein',
    describeRoute({
      operationId: 'getGenBankProteinMappingUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate RGD IDs to GenBank Protein IDs',
      tags: ['Lookup'],
    }),
    validator('json', RGDIDListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/GenBankProtein/:rgdId',
    describeRoute({
      operationId: 'getGenBankProteinMappingUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate an RGD ID to a GenBank Protein ID',
      tags: ['Lookup'],
    }),
    validator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/id/map/HGNC',
    describeRoute({
      operationId: 'getHGNCMappingUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate RGD IDs to HGNC IDs',
      tags: ['Lookup'],
    }),
    validator('json', RGDIDListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/HGNC/:rgdId',
    describeRoute({
      operationId: 'getHGNCMappingUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate an RGD ID to an HGNC ID',
      tags: ['Lookup'],
    }),
    validator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/id/map/MGI',
    describeRoute({
      operationId: 'getMGIMappingUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate RGD IDs to MGI IDs',
      tags: ['Lookup'],
    }),
    validator('json', RGDIDListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/MGI/:rgdId',
    describeRoute({
      operationId: 'getMGIMappingUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate an RGD ID to an MGI ID',
      tags: ['Lookup'],
    }),
    validator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/id/map/NCBIGene',
    describeRoute({
      operationId: 'getNCBIGeneMappingUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate RGD IDs to NCBI Gene IDs',
      tags: ['Lookup'],
    }),
    validator('json', RGDIDListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/NCBIGene/:rgdId',
    describeRoute({
      operationId: 'getNCBIGeneMappingUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate an RGD ID to an NCBI Gene ID',
      tags: ['Lookup'],
    }),
    validator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/id/map/UniProt',
    describeRoute({
      operationId: 'getUniProtMappingUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate RGD IDs to UniProt IDs',
      tags: ['Lookup'],
    }),
    validator('json', RGDIDListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/id/map/UniProt/:rgdId',
    describeRoute({
      operationId: 'getUniProtMappingUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(z.record(z.string(), z.string())) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Translate an RGD ID to a UniProt ID',
      tags: ['Lookup'],
    }),
    validator(
      'param',
      z.object({
        rgdId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/maps/:speciesTypeKey',
    describeRoute({
      operationId: 'getMapsUsingGET',
      responses: {
        '200': { content: { '*/*': { schema: resolver(z.array(MapSchema)) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a list assembly maps for a species',
      tags: ['Lookup'],
    }),
    validator(
      'param',
      z.object({
        speciesTypeKey: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/speciesTypeKeys',
    describeRoute({
      operationId: 'getSpeciesTypesUsingGET',
      responses: {
        '200': { content: { '*/*': { schema: resolver(z.object({})) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a Map of species type keys available in RGD',
      tags: ['Lookup'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/standardUnit/:accId',
    describeRoute({
      operationId: 'getMapsUsingGET_1',
      responses: {
        '200': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'OK' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return a standardUnit for an ontology if it exists',
      tags: ['Lookup'],
    }),
    validator('param', z.object({ accId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
