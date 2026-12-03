import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
      }),
    ),
    validator(
      'query',
      type({
        type: "'byinvestigation' | 'byassay' | 'bysubstance' | 'byprovider' | 'bycitation' | 'bystudytype' | 'bystructure_inchikey' | 'bystructure_smiles' | 'bystructure_name' | 'bysubstance_name' | 'bysubstance_type'",
        search: 'string',
        'inchikey?': 'string',
        'id?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        term: "'search' | 'url' | 'inchikey'",
        representation:
          "'all' | 'smiles' | 'reach' | 'stdinchi' | 'stdinchikey' | 'names' | 'iupac_name' | 'synonym' | 'cas' | 'einecs'",
      }),
    ),
    validator(
      'query',
      type({
        'search?': 'string',
        'b64search?': 'string',
        'casesens?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bundle_uri?': 'string',
        'sameas?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
      }),
    ),
    validator(
      'query',
      type({
        'search?': 'string',
        'b64search?': 'string',
        'type?': "'smiles' | 'mol' | 'url'",
        'threshold?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'dataset_uri?': 'string',
        'filterBySubstance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bundle_uri?': 'string',
        'sameas?': 'string',
        'mol?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
      }),
    ),
    validator(
      'query',
      type({
        'search?': 'string',
        'b64search?': 'string',
        'type?': "'smiles' | 'mol' | 'url'",
        'dataset_uri?': 'string',
        'filterBySubstance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'bundle_uri?': 'string',
        'sameas?': 'string',
        'mol?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
      }),
    ),
    validator(
      'query',
      type({
        'top?': "'P-CHEM' | 'ECOTOX' | 'ENV FATE' | 'TOX' | 'EXPOSURE'",
        'category?': 'string',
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
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
      }),
    ),
    validator(
      'query',
      type({
        'search?': 'string',
        'type?': type.enumerated(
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
        ),
        'compound_uri?': 'string',
        'bundle_uri?': 'string',
        'addDummySubstance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'studysummary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        uuid: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'property_uris[]?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        uuid: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        uuid: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        uuid: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'top?': "'P-CHEM' | 'ECOTOX' | 'ENV FATE' | 'TOX' | 'EXPOSURE'",
        'category?': 'string',
        'property_uri?': 'string',
        'property?': 'string',
        'investigation_uuid?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        uuid: 'string',
      }),
    ),
    validator(
      'query',
      type({
        'top?': "'P-CHEM' | 'ECOTOX' | 'ENV FATE' | 'TOX' | 'EXPOSURE'",
        'category?': 'string',
        'property_uri?': 'string',
        'property?': 'string',
        'result?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pagesize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
