import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        type: v.picklist([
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
        search: v.string(),
        inchikey: v.optional(v.string()),
        id: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pagesize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        term: v.picklist(['search', 'url', 'inchikey']),
        representation: v.picklist([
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
      v.partial(
        v.object({
          search: v.string(),
          b64search: v.string(),
          casesens: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          bundle_uri: v.string(),
          sameas: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          b64search: v.string(),
          type: v.picklist(['smiles', 'mol', 'url']),
          threshold: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          dataset_uri: v.string(),
          filterBySubstance: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          bundle_uri: v.string(),
          sameas: v.string(),
          mol: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          b64search: v.string(),
          type: v.picklist(['smiles', 'mol', 'url']),
          dataset_uri: v.string(),
          filterBySubstance: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          bundle_uri: v.string(),
          sameas: v.string(),
          mol: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          top: v.picklist(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']),
          category: v.string(),
        }),
      ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          type: v.picklist([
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
          ]),
          compound_uri: v.string(),
          bundle_uri: v.string(),
          addDummySubstance: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          studysummary: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          'property_uris[]': v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          all: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          top: v.picklist(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']),
          category: v.string(),
          property_uri: v.string(),
          property: v.string(),
          investigation_uuid: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
      v.object({
        db: v.optional(
          v.picklist([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]),
          'nanoreg1',
        ),
        uuid: v.string(),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          top: v.picklist(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']),
          category: v.string(),
          property_uri: v.string(),
          property: v.string(),
          result: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pagesize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
