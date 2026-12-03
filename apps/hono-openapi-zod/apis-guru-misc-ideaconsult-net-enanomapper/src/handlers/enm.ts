import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DatasetSchema,
  FacetSchema,
  InvestigationSchema,
  SubstanceSchema,
  SubstanceCompositionSchema,
  SubstanceStudySchema,
  SubstanceStudySummarySchema,
} from '../components'

export const enmHandler = new Hono()
  .get(
    '/enm/:db/investigation',
    describeRoute({
      description: 'Multiple studies in tabular form',
      operationId: 'getInvestigationResults',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(InvestigationSchema) },
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': {
              schema: resolver(InvestigationSchema),
            },
            'application/x-javascript': { schema: resolver(InvestigationSchema) },
            'text/csv': { schema: resolver(InvestigationSchema) },
            'text/plain': { schema: resolver(InvestigationSchema) },
          },
          description: 'OK. Entries found',
        },
        '404': { description: 'Entries not found' },
      },
      summary: 'Details of multiple studies',
      tags: ['Studies'],
    }),
    validator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
      }),
    ),
    validator(
      'query',
      z.object({
        type: z.enum([
          'byinvestigation',
          'byassay',
          'bysubstance',
          'byprovider',
          'bycitation',
          'bystudytype',
          'bystructure_inchikey',
          'bystructure_smiles',
          'bystructure_name',
          'bysubstance_name',
          'bysubstance_type',
        ]),
        search: z.string(),
        inchikey: z.string().exactOptional(),
        id: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/compound/:term/:representation',
    describeRoute({
      description: 'Returns compounds found',
      externalDocs: {
        description: 'Learn more about operations provided by this API.',
        url: 'http://ambit.sf.net',
      },
      operationId: 'searchByIdentifier',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetSchema) } },
          description: 'OK. Entries found',
        },
        '404': { description: 'Entries not found' },
      },
      summary: 'Exact chemical structure search',
      tags: ['Structures'],
    }),
    validator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        term: z.enum(['search', 'url', 'inchikey']),
        representation: z.enum([
          'all',
          'smiles',
          'reach',
          'stdinchi',
          'stdinchikey',
          'names',
          'iupac_name',
          'synonym',
          'cas',
          'einecs',
        ]),
      }),
    ),
    validator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        b64search: z.string().exactOptional(),
        casesens: z.stringbool().exactOptional(),
        bundle_uri: z.string().exactOptional(),
        sameas: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/similarity',
    describeRoute({
      description: 'Returns similar compounds',
      externalDocs: {
        description: 'Learn more about operations provided by this API.',
        url: 'http://ambit.sf.net',
      },
      operationId: 'searchBySimilarity',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetSchema) } },
          description: 'OK. Entries found',
        },
        '404': { description: 'Entries not found' },
      },
      summary: 'Exact similarity search',
      tags: ['Structures'],
    }),
    validator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
      }),
    ),
    validator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        b64search: z.string().exactOptional(),
        type: z.enum(['smiles', 'mol', 'url']).exactOptional(),
        threshold: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        dataset_uri: z.string().exactOptional(),
        filterBySubstance: z.stringbool().exactOptional(),
        bundle_uri: z.string().exactOptional(),
        sameas: z.string().exactOptional(),
        mol: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/smarts',
    describeRoute({
      description: 'Returns compounds with the specified substructure',
      externalDocs: {
        description: 'Learn more about operations provided by this API.',
        url: 'http://ambit.sf.net',
      },
      operationId: 'searchBySmarts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetSchema) } },
          description: 'OK. Entries found',
        },
        '404': { description: 'Entries not found' },
      },
      summary: 'Substructure search',
      tags: ['Structures'],
    }),
    validator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
      }),
    ),
    validator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        b64search: z.string().exactOptional(),
        type: z.enum(['smiles', 'mol', 'url']).exactOptional(),
        dataset_uri: z.string().exactOptional(),
        filterBySubstance: z.stringbool().exactOptional(),
        bundle_uri: z.string().exactOptional(),
        sameas: z.string().exactOptional(),
        mol: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/query/study',
    describeRoute({
      description: 'Returns endpoint summary',
      operationId: 'getEndpointSummary',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(FacetSchema) } },
          description: 'OK.',
        },
        '404': { description: 'Entries not found' },
      },
      summary: 'Search endpoint summary',
      tags: ['Studies', 'Facets'],
    }),
    validator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
      }),
    ),
    validator(
      'query',
      z.object({
        top: z.enum(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']).exactOptional(),
        category: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance',
    describeRoute({
      description: 'Returns a list of substances, according to the search criteria',
      operationId: 'getSubstances',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubstanceSchema) } },
          description: 'OK. Substances found',
        },
        '404': { description: 'Substances not found' },
      },
      summary: 'List substances',
      tags: ['Substances'],
    }),
    validator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
      }),
    ),
    validator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        type: z
          .enum([
            'substancetype',
            'name',
            'like',
            'regexp',
            'uuif',
            'CompTox',
            'DOI',
            'reliability',
            'purposeFlag',
            'studyResultType',
            'isRobustStudy',
            'citation',
            'citationowner',
            'topcategory',
            'endpointcategory',
            'params',
            'owner_name',
            'owner_uuid',
            'related',
            'reference',
            'facet',
          ])
          .exactOptional(),
        compound_uri: z.string().exactOptional(),
        bundle_uri: z.string().exactOptional(),
        addDummySubstance: z.stringbool().exactOptional(),
        studysummary: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid',
    describeRoute({
      description: 'Returns substance representation',
      operationId: 'getSubstanceByUUID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubstanceSchema) } },
          description: 'OK. Substances found',
        },
        '404': { description: 'Substances not found' },
      },
      summary: 'Get a substance',
      tags: ['Substances'],
    }),
    validator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        'property_uris[]': z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/composition',
    describeRoute({
      description: 'Returns substance composition',
      operationId: 'getSubstanceComposition',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubstanceCompositionSchema) } },
          description: 'OK. compositions found',
        },
        '404': { description: 'compositions not found' },
      },
      summary: 'Substance composition',
      tags: ['Structures', 'Substances'],
    }),
    validator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        all: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/structures',
    describeRoute({
      description: 'Returns substance composition',
      operationId: 'getSubstanceStructures',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DatasetSchema) } },
          description: 'OK. compositions found',
        },
        '404': { description: 'compositions not found' },
      },
      summary: 'Get substance composition as a dataset',
      tags: ['Structures', 'Substances'],
    }),
    validator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/study',
    describeRoute({
      description: 'Returns substance study representation',
      operationId: 'getSubstanceStudy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubstanceStudySchema) } },
          description: 'OK. Substances found',
        },
        '404': { description: 'Substances not found' },
      },
      summary: 'get substance study',
      tags: ['Studies', 'Substances'],
    }),
    validator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        top: z.enum(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']).exactOptional(),
        category: z.string().exactOptional(),
        property_uri: z.string().exactOptional(),
        property: z.string().exactOptional(),
        investigation_uuid: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/enm/:db/substance/:uuid/studySummary',
    describeRoute({
      description: 'Study summary',
      operationId: 'getSubstanceStudySummary',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubstanceStudySummarySchema) } },
          description: 'OK.',
        },
        '404': { description: 'Entries not found' },
      },
      summary: 'Get study summary for the substance',
      tags: ['Studies', 'Substances'],
    }),
    validator(
      'param',
      z.object({
        db: z
          .enum([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ])
          .default('nanoreg1'),
        uuid: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        top: z.enum(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']).exactOptional(),
        category: z.string().exactOptional(),
        property_uri: z.string().exactOptional(),
        property: z.string().exactOptional(),
        result: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pagesize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
