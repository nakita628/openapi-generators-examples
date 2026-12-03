import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvestigationSchema)),
            },
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': {
              schema: resolver(Schema.toStandardSchemaV1(InvestigationSchema)),
            },
            'application/x-javascript': {
              schema: resolver(Schema.toStandardSchemaV1(InvestigationSchema)),
            },
            'text/csv': { schema: resolver(Schema.toStandardSchemaV1(InvestigationSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(InvestigationSchema)) },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals([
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
          search: Schema.String,
          inchikey: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pagesize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
          description: 'OK. Entries found',
        },
        '404': { description: 'Entries not found' },
      },
      summary: 'Exact chemical structure search',
      tags: ['Structures'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
          term: Schema.Literals(['search', 'url', 'inchikey']),
          representation: Schema.Literals([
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
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          b64search: Schema.optionalKey(Schema.String),
          casesens: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          bundle_uri: Schema.optionalKey(Schema.String),
          sameas: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pagesize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
          description: 'OK. Entries found',
        },
        '404': { description: 'Entries not found' },
      },
      summary: 'Exact similarity search',
      tags: ['Structures'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          b64search: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['smiles', 'mol', 'url'])),
          threshold: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          dataset_uri: Schema.optionalKey(Schema.String),
          filterBySubstance: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          bundle_uri: Schema.optionalKey(Schema.String),
          sameas: Schema.optionalKey(Schema.String),
          mol: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pagesize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
          description: 'OK. Entries found',
        },
        '404': { description: 'Entries not found' },
      },
      summary: 'Substructure search',
      tags: ['Structures'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          b64search: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['smiles', 'mol', 'url'])),
          dataset_uri: Schema.optionalKey(Schema.String),
          filterBySubstance: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          bundle_uri: Schema.optionalKey(Schema.String),
          sameas: Schema.optionalKey(Schema.String),
          mol: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pagesize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FacetSchema)) },
          },
          description: 'OK.',
        },
        '404': { description: 'Entries not found' },
      },
      summary: 'Search endpoint summary',
      tags: ['Studies', 'Facets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          top: Schema.optionalKey(
            Schema.Literals(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']),
          ),
          category: Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SubstanceSchema)) },
          },
          description: 'OK. Substances found',
        },
        '404': { description: 'Substances not found' },
      },
      summary: 'List substances',
      tags: ['Substances'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(
            Schema.Literals([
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
          ),
          compound_uri: Schema.optionalKey(Schema.String),
          bundle_uri: Schema.optionalKey(Schema.String),
          addDummySubstance: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          studysummary: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pagesize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SubstanceSchema)) },
          },
          description: 'OK. Substances found',
        },
        '404': { description: 'Substances not found' },
      },
      summary: 'Get a substance',
      tags: ['Substances'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
          uuid: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'property_uris[]': Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pagesize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubstanceCompositionSchema)),
            },
          },
          description: 'OK. compositions found',
        },
        '404': { description: 'compositions not found' },
      },
      summary: 'Substance composition',
      tags: ['Structures', 'Substances'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
          uuid: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pagesize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DatasetSchema)) },
          },
          description: 'OK. compositions found',
        },
        '404': { description: 'compositions not found' },
      },
      summary: 'Get substance composition as a dataset',
      tags: ['Structures', 'Substances'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
          uuid: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pagesize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubstanceStudySchema)),
            },
          },
          description: 'OK. Substances found',
        },
        '404': { description: 'Substances not found' },
      },
      summary: 'get substance study',
      tags: ['Studies', 'Substances'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
          uuid: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          top: Schema.optionalKey(
            Schema.Literals(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']),
          ),
          category: Schema.optionalKey(Schema.String),
          property_uri: Schema.optionalKey(Schema.String),
          property: Schema.optionalKey(Schema.String),
          investigation_uuid: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pagesize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubstanceStudySummarySchema)),
            },
          },
          description: 'OK.',
        },
        '404': { description: 'Entries not found' },
      },
      summary: 'Get study summary for the substance',
      tags: ['Studies', 'Substances'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          db: Schema.Literals([
            'calibrate',
            'enanomapper',
            'enpra',
            'marina',
            'nanogenotox',
            'nanoinformatix',
            'nanoreg1',
            'nanoreg2',
            'nanotest',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('nanoreg1'))),
          uuid: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          top: Schema.optionalKey(
            Schema.Literals(['P-CHEM', 'ECOTOX', 'ENV FATE', 'TOX', 'EXPOSURE']),
          ),
          category: Schema.optionalKey(Schema.String),
          property_uri: Schema.optionalKey(Schema.String),
          property: Schema.optionalKey(Schema.String),
          result: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pagesize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
