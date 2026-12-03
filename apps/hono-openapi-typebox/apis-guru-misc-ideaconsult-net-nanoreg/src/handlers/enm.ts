import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DatasetSchema,
  FacetSchema,
  InvestigationSchema,
  SubstanceSchema,
  SubstanceCompositionSchema,
  SubstanceStudySchema,
  SubstanceStudySummarySchema,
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

export const enmHandler = new Hono()
  .get(
    '/enm/:db/investigation',
    describeRoute({
      description: 'Multiple studies in tabular form',
      operationId: 'getInvestigationResults',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InvestigationSchema)) },
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': {
              schema: resolver(toStandardSchemaV1(InvestigationSchema)),
            },
            'application/x-javascript': {
              schema: resolver(toStandardSchemaV1(InvestigationSchema)),
            },
            'text/csv': { schema: resolver(toStandardSchemaV1(InvestigationSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(InvestigationSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          db: Type.Optional(
            Type.Union(
              [
                Type.Literal('calibrate'),
                Type.Literal('enanomapper'),
                Type.Literal('enpra'),
                Type.Literal('marina'),
                Type.Literal('nanogenotox'),
                Type.Literal('nanoinformatix'),
                Type.Literal('nanoreg1'),
                Type.Literal('nanoreg2'),
                Type.Literal('nanotest'),
              ],
              { default: 'nanoreg1' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Union([
            Type.Literal('byinvestigation'),
            Type.Literal('byassay'),
            Type.Literal('bysubstance'),
            Type.Literal('byprovider'),
            Type.Literal('bycitation'),
            Type.Literal('bystudytype'),
            Type.Literal('bystructure_inchikey'),
            Type.Literal('bystructure_smiles'),
            Type.Literal('bystructure_name'),
            Type.Literal('bysubstance_name'),
            Type.Literal('bysubstance_type'),
          ]),
          search: Type.String(),
          inchikey: Type.Optional(Type.String()),
          id: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagesize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DatasetSchema)) } },
          description: 'OK. Entries found',
        },
        '404': { description: 'Entries not found' },
      },
      summary: 'Exact chemical structure search',
      tags: ['Structures'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          db: Type.Optional(
            Type.Union(
              [
                Type.Literal('calibrate'),
                Type.Literal('enanomapper'),
                Type.Literal('enpra'),
                Type.Literal('marina'),
                Type.Literal('nanogenotox'),
                Type.Literal('nanoinformatix'),
                Type.Literal('nanoreg1'),
                Type.Literal('nanoreg2'),
                Type.Literal('nanotest'),
              ],
              { default: 'nanoreg1' },
            ),
          ),
          term: Type.Union([Type.Literal('search'), Type.Literal('url'), Type.Literal('inchikey')]),
          representation: Type.Union([
            Type.Literal('all'),
            Type.Literal('smiles'),
            Type.Literal('reach'),
            Type.Literal('stdinchi'),
            Type.Literal('stdinchikey'),
            Type.Literal('names'),
            Type.Literal('iupac_name'),
            Type.Literal('synonym'),
            Type.Literal('cas'),
            Type.Literal('einecs'),
          ]),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          b64search: Type.Optional(Type.String()),
          casesens: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          bundle_uri: Type.Optional(Type.String()),
          sameas: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagesize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DatasetSchema)) } },
          description: 'OK. Entries found',
        },
        '404': { description: 'Entries not found' },
      },
      summary: 'Exact similarity search',
      tags: ['Structures'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          db: Type.Optional(
            Type.Union(
              [
                Type.Literal('calibrate'),
                Type.Literal('enanomapper'),
                Type.Literal('enpra'),
                Type.Literal('marina'),
                Type.Literal('nanogenotox'),
                Type.Literal('nanoinformatix'),
                Type.Literal('nanoreg1'),
                Type.Literal('nanoreg2'),
                Type.Literal('nanotest'),
              ],
              { default: 'nanoreg1' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          b64search: Type.Optional(Type.String()),
          type: Type.Optional(
            Type.Union([Type.Literal('smiles'), Type.Literal('mol'), Type.Literal('url')]),
          ),
          threshold: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          dataset_uri: Type.Optional(Type.String()),
          filterBySubstance: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          bundle_uri: Type.Optional(Type.String()),
          sameas: Type.Optional(Type.String()),
          mol: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagesize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DatasetSchema)) } },
          description: 'OK. Entries found',
        },
        '404': { description: 'Entries not found' },
      },
      summary: 'Substructure search',
      tags: ['Structures'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          db: Type.Optional(
            Type.Union(
              [
                Type.Literal('calibrate'),
                Type.Literal('enanomapper'),
                Type.Literal('enpra'),
                Type.Literal('marina'),
                Type.Literal('nanogenotox'),
                Type.Literal('nanoinformatix'),
                Type.Literal('nanoreg1'),
                Type.Literal('nanoreg2'),
                Type.Literal('nanotest'),
              ],
              { default: 'nanoreg1' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          b64search: Type.Optional(Type.String()),
          type: Type.Optional(
            Type.Union([Type.Literal('smiles'), Type.Literal('mol'), Type.Literal('url')]),
          ),
          dataset_uri: Type.Optional(Type.String()),
          filterBySubstance: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          bundle_uri: Type.Optional(Type.String()),
          sameas: Type.Optional(Type.String()),
          mol: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagesize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FacetSchema)) } },
          description: 'OK.',
        },
        '404': { description: 'Entries not found' },
      },
      summary: 'Search endpoint summary',
      tags: ['Studies', 'Facets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          db: Type.Optional(
            Type.Union(
              [
                Type.Literal('calibrate'),
                Type.Literal('enanomapper'),
                Type.Literal('enpra'),
                Type.Literal('marina'),
                Type.Literal('nanogenotox'),
                Type.Literal('nanoinformatix'),
                Type.Literal('nanoreg1'),
                Type.Literal('nanoreg2'),
                Type.Literal('nanotest'),
              ],
              { default: 'nanoreg1' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          top: Type.Optional(
            Type.Union([
              Type.Literal('P-CHEM'),
              Type.Literal('ECOTOX'),
              Type.Literal('ENV FATE'),
              Type.Literal('TOX'),
              Type.Literal('EXPOSURE'),
            ]),
          ),
          category: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SubstanceSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          db: Type.Optional(
            Type.Union(
              [
                Type.Literal('calibrate'),
                Type.Literal('enanomapper'),
                Type.Literal('enpra'),
                Type.Literal('marina'),
                Type.Literal('nanogenotox'),
                Type.Literal('nanoinformatix'),
                Type.Literal('nanoreg1'),
                Type.Literal('nanoreg2'),
                Type.Literal('nanotest'),
              ],
              { default: 'nanoreg1' },
            ),
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          type: Type.Optional(
            Type.Union([
              Type.Literal('substancetype'),
              Type.Literal('name'),
              Type.Literal('like'),
              Type.Literal('regexp'),
              Type.Literal('uuif'),
              Type.Literal('CompTox'),
              Type.Literal('DOI'),
              Type.Literal('reliability'),
              Type.Literal('purposeFlag'),
              Type.Literal('studyResultType'),
              Type.Literal('isRobustStudy'),
              Type.Literal('citation'),
              Type.Literal('citationowner'),
              Type.Literal('topcategory'),
              Type.Literal('endpointcategory'),
              Type.Literal('params'),
              Type.Literal('owner_name'),
              Type.Literal('owner_uuid'),
              Type.Literal('related'),
              Type.Literal('reference'),
              Type.Literal('facet'),
            ]),
          ),
          compound_uri: Type.Optional(Type.String()),
          bundle_uri: Type.Optional(Type.String()),
          addDummySubstance: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          studysummary: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagesize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SubstanceSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          db: Type.Optional(
            Type.Union(
              [
                Type.Literal('calibrate'),
                Type.Literal('enanomapper'),
                Type.Literal('enpra'),
                Type.Literal('marina'),
                Type.Literal('nanogenotox'),
                Type.Literal('nanoinformatix'),
                Type.Literal('nanoreg1'),
                Type.Literal('nanoreg2'),
                Type.Literal('nanotest'),
              ],
              { default: 'nanoreg1' },
            ),
          ),
          uuid: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'property_uris[]': Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagesize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(SubstanceCompositionSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          db: Type.Optional(
            Type.Union(
              [
                Type.Literal('calibrate'),
                Type.Literal('enanomapper'),
                Type.Literal('enpra'),
                Type.Literal('marina'),
                Type.Literal('nanogenotox'),
                Type.Literal('nanoinformatix'),
                Type.Literal('nanoreg1'),
                Type.Literal('nanoreg2'),
                Type.Literal('nanotest'),
              ],
              { default: 'nanoreg1' },
            ),
          ),
          uuid: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          all: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagesize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DatasetSchema)) } },
          description: 'OK. compositions found',
        },
        '404': { description: 'compositions not found' },
      },
      summary: 'Get substance composition as a dataset',
      tags: ['Structures', 'Substances'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          db: Type.Optional(
            Type.Union(
              [
                Type.Literal('calibrate'),
                Type.Literal('enanomapper'),
                Type.Literal('enpra'),
                Type.Literal('marina'),
                Type.Literal('nanogenotox'),
                Type.Literal('nanoinformatix'),
                Type.Literal('nanoreg1'),
                Type.Literal('nanoreg2'),
                Type.Literal('nanotest'),
              ],
              { default: 'nanoreg1' },
            ),
          ),
          uuid: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagesize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SubstanceStudySchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          db: Type.Optional(
            Type.Union(
              [
                Type.Literal('calibrate'),
                Type.Literal('enanomapper'),
                Type.Literal('enpra'),
                Type.Literal('marina'),
                Type.Literal('nanogenotox'),
                Type.Literal('nanoinformatix'),
                Type.Literal('nanoreg1'),
                Type.Literal('nanoreg2'),
                Type.Literal('nanotest'),
              ],
              { default: 'nanoreg1' },
            ),
          ),
          uuid: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          top: Type.Optional(
            Type.Union([
              Type.Literal('P-CHEM'),
              Type.Literal('ECOTOX'),
              Type.Literal('ENV FATE'),
              Type.Literal('TOX'),
              Type.Literal('EXPOSURE'),
            ]),
          ),
          category: Type.Optional(Type.String()),
          property_uri: Type.Optional(Type.String()),
          property: Type.Optional(Type.String()),
          investigation_uuid: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagesize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(SubstanceStudySummarySchema)),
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
      toStandardSchemaV1(
        Type.Object({
          db: Type.Optional(
            Type.Union(
              [
                Type.Literal('calibrate'),
                Type.Literal('enanomapper'),
                Type.Literal('enpra'),
                Type.Literal('marina'),
                Type.Literal('nanogenotox'),
                Type.Literal('nanoinformatix'),
                Type.Literal('nanoreg1'),
                Type.Literal('nanoreg2'),
                Type.Literal('nanotest'),
              ],
              { default: 'nanoreg1' },
            ),
          ),
          uuid: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          top: Type.Optional(
            Type.Union([
              Type.Literal('P-CHEM'),
              Type.Literal('ECOTOX'),
              Type.Literal('ENV FATE'),
              Type.Literal('TOX'),
              Type.Literal('EXPOSURE'),
            ]),
          ),
          category: Type.Optional(Type.String()),
          property_uri: Type.Optional(Type.String()),
          property: Type.Optional(Type.String()),
          result: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pagesize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
