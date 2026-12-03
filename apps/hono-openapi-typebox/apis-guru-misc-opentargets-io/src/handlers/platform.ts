import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const platformHandler = new Hono()
  .get(
    '/platform/docs',
    describeRoute({
      description: 'Access api docs as served by Redoc',
      operationId: 'getApiDocs',
      responses: { '200': { description: 'Redoc API documentation file' } },
      summary: 'Browse API documentation',
      tags: ['private'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/docs/swagger-ui',
    describeRoute({
      description: 'Interactive API docs using swagger-ui',
      operationId: 'getApiSwaggerUI',
      responses: { '200': { description: 'Swagger-UI API documentation file' } },
      summary: 'Browse interactive API documentation',
      tags: ['private'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/autocomplete',
    describeRoute({
      description: 'Search for the closest term to autocomplete in the search box.\n',
      operationId: 'getAutocomplete',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Get `autocomplete` objects.',
      tags: ['private'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ q: Type.String(), size: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/besthitsearch',
    describeRoute({
      description: 'Fire the search method for multiple strings\n',
      operationId: 'postBestHitSearch',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Find the best hit',
      tags: ['private'],
    }),
    validator('json', toStandardSchemaV1(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/disease',
    describeRoute({
      description: 'Get `disease` objects.\n',
      operationId: 'postDiseaseById',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Find information about a list of diseases',
      tags: ['private'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.String({ examples: ['{"disease":["disease1", "disease2"],\n"facets" = "true"}\n'] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/disease/:disease',
    describeRoute({
      description: 'Get `disease` objects.\n',
      operationId: 'getDiseaseById',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Find information about a disease',
      tags: ['private'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ disease: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/drug/:DRUG_ID',
    describeRoute({
      description: 'Get `drug` objects.\n',
      operationId: 'getDrugByID',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Get drug by ID',
      tags: ['private'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ DRUG_ID: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ drug_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/eco/:ECO_ID',
    describeRoute({
      description: 'Get `ECO` objects.\n',
      operationId: 'getECObyID',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Get evidence code by ID',
      tags: ['private'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ ECO_ID: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/enrichment/targets',
    describeRoute({
      description: 'Returns an enrichment analysis for a list of targets passed in the body\n',
      operationId: 'postEnrichmentTarget',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Enrichment analysis',
      tags: ['private'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.String({
          examples: [
            '{"target" : ["ENSG00000001", "ENSG00000002"],\n "pvalue" : 0.001,\n "size" : 20}\n',
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/quicksearch',
    describeRoute({
      description: 'Get `search-result` objects. Enables search bar functionality.\n',
      operationId: 'getQuickSearch',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Search most relevant results',
      tags: ['private'],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ q: Type.String(), size: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/relation',
    describeRoute({
      description: 'Get `relation` objects.\n',
      operationId: 'postRelation',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Find related entities',
      tags: ['private'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.String({ examples: ['{"subject":["gene1", "gene2"]}\n'] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/relation/disease/:disease',
    describeRoute({
      description: 'Get `relation` objects starting from diseases.\n',
      operationId: 'getRelationByEFOID',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Find related entities by disease',
      tags: ['private'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ disease: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/relation/target/:target',
    describeRoute({
      description: 'Get `relation` objects starting from diseases.\n',
      operationId: 'getRelationByENSGID',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Find related entities by target',
      tags: ['private'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/target',
    describeRoute({
      description: 'Get `target` objects. Used for the target profile page.\n',
      operationId: 'postTargetByENSGID',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Find information about a list of targets',
      tags: ['private'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.String({ examples: ['{"target":["target1", "target2"],\n"facets" = "true"}\n'] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/target/expression',
    describeRoute({
      description: 'Get `gene-expression` objects.\n',
      operationId: 'getTargetExpressionByENSGID',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Query expression levels',
      tags: ['private'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ gene: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/private/target/expression',
    describeRoute({
      description: 'Get `gene-expression` objects.\n',
      operationId: 'postTargetExpressionByENSGID',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Batch query expression levels',
      tags: ['private'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.String({ examples: ['{"gene":["gene1", "gene2"]}\n'] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/private/target/:target',
    describeRoute({
      description: 'Get `target` objects.\n',
      operationId: 'getTargetByENSGID',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Find information about a target',
      tags: ['private'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ target: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/association',
    describeRoute({
      description:
        'Once we integrate all evidence connecting a target to a specific disease, we\n compute an association score by the means of an harmonic sum. This *association score* provides\n an indication of how strong the evidence behind each connection is and can be\n used to rank genes in order of likelihood as drug targets.\n The association ID is constructed by using the Ensembl ID of the gene and the\n EFO ID for the disease (e.g. ENSG00000073756-EFO_0003767).\n The method returns an association object, which contains the data and summary\n on each evidence type included in the calculation of the score, as well as the score itself.\n',
      operationId: 'getAssociationById',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Get association by id',
      tags: ['public', 'retrieve'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/association/filter',
    describeRoute({
      description:
        'More complex queries for associations scores and objects can be done using\nthis method, which allows to sort in different order, restrict to a specific class\nof diseases or targets, as well as filtering results by score and associated pathways.\n',
      operationId: 'getAssociationFilter',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Filter available associations',
      tags: ['public', 'filter'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          target: Type.Optional(Type.String()),
          disease: Type.Optional(Type.String()),
          therapeutic_area: Type.Optional(Type.String()),
          datasource: Type.Optional(Type.String()),
          datatype: Type.Optional(Type.String()),
          pathway: Type.Optional(Type.String()),
          target_class: Type.Optional(Type.String()),
          uniprotkw: Type.Optional(Type.String()),
          direct: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          datastructure: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          facets: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          scorevalue_min: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          scorevalue_max: Type.Optional(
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
          scorevalue_types: Type.Optional(Type.String()),
          size: Type.Optional(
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
          from: Type.Optional(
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
          format: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/public/association/filter',
    describeRoute({
      description:
        'Complex queries and filters for association objects can also be submitted using a JSON\nobject and the equivalent POST method.\n',
      operationId: 'postAssociationFilter',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Batch query available associations',
      tags: ['public', 'filter'],
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.String({ examples: ['{"target":["target1", "target2"]}\n'] })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/evidence',
    describeRoute({
      description:
        'We call **evidence** a unit of data that support a connection between a target and a disease.\nThe Open Targets Platform integrates multiple types of evidence including genetic associations,\nsomatic mutations, RNA expression and target-disease associations mined from the literature.\nThis method allows you to retrieve a single evidence item or a list of pieces of evidence by using their\ntargetvalidation.org ID.\n\nEvidence IDs are unique within each data release (e.g. `8ed3d7568a8c6cac9c95cfb869bac762` for release 1.2).\nYou can obtain a list of evidence and their IDs from other API calls such as [/public/evidence/filter](#!/public/get_public_evidence_filter).\n\n**Please note** that a specific evidence ID may change between data releases. We can not guarantee that a specific evidence ID will refer to the same piece of evidence connecting a target and its diseases.\n',
      operationId: 'getEvidenceById',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Get evidence by ID',
      tags: ['public', 'retrieve'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/public/evidence',
    describeRoute({
      description:
        'This is the POST version of [/public/evidence](#!/public/get_public_evidence).\nIt allows to query for a list of evidence strings encoded in a `json` object to be passed in the body.\n',
      operationId: 'postEvidenceById',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Get evidence for a list of IDs',
      tags: ['public', 'retrieve'],
    }),
    validator('json', toStandardSchemaV1(Type.String({ examples: ['{"id":["id1", "id2"]}\n'] }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/evidence/filter',
    describeRoute({
      description:
        'The filter method allows to retrieve the specific data that supports a connection between targets and diseases.\nFilters can be used to restrict the results by source and type of data,\nor limit results to targets which are part of a particular pathway.\nMinimum and maximum scores can be specified as well as the type of evidence linking target and disease.\n**Note** that multiple genes and diseases can be specified in the same request.\n',
      operationId: 'getEvidenceFilter',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Filter available evidence',
      tags: ['public', 'filter'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          target: Type.Optional(Type.String()),
          disease: Type.Optional(Type.String()),
          'data source': Type.Optional(Type.String()),
          datatype: Type.Optional(Type.String()),
          pathway: Type.Optional(Type.String()),
          uniprotkw: Type.Optional(Type.String()),
          datastructure: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          scorevalue_min: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '0',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          scorevalue_max: Type.Optional(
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
          sort: Type.Optional(Type.String()),
          size: Type.Optional(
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
          from: Type.Optional(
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
          format: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/platform/public/evidence/filter',
    describeRoute({
      description:
        'POST version of [/public/evidence/filter](#!/public/get_public_evidence_filter).\nFilters can be specified as part of a `json` object in the body, simplifying the submission of queries.\n',
      operationId: 'postEvidenceFilter',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Batch filter available evidence',
      tags: ['public', 'filter'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.String({
          examples: [
            '{"target":["ENSG00000094755", "ENSG00000167207"], "disease":["EFO_0003767"]}\n',
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/search',
    describeRoute({
      description:
        'This method allows you to look for gene or diseases of interest using a free text search,\nreplicating the functionality of the search box on our homepage. It should be used to identify\nthe best match for a disease or target of interest, rather than gathering a specific set of evidence.\n',
      operationId: 'getSearch',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Search for a disease or a target',
      tags: ['public', 'search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.String(),
          size: Type.Optional(Type.String()),
          from: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/utils/metrics',
    describeRoute({
      description:
        'Returns the metrics about associations and evidences, divided by datasource, genes and so on.\n',
      operationId: 'getDataMetrics',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Get metrics about the current data release',
      tags: ['public', 'utils'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/utils/ping',
    describeRoute({
      description: 'Check if the API is up\n',
      operationId: 'getPing',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Ping service',
      tags: ['public', 'utils'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/utils/stats',
    describeRoute({
      description: 'Returns the number of associations and evidences, divided by datasource.\n',
      operationId: 'getDataStats',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Get statistics about the current data release',
      tags: ['public', 'utils'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/utils/therapeuticareas',
    describeRoute({
      description: 'Returns the list of therapeutic areas for the current data release\n',
      operationId: 'getTherapeuticAreas',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Get the list of therapeutic areas about the current data release',
      tags: ['public', 'utils'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/public/utils/version',
    describeRoute({
      description: 'Returns current API version.\n',
      operationId: 'getVersion',
      responses: { '200': { description: 'Successful response' } },
      summary: 'Get API version',
      tags: ['public', 'utils'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/platform/swagger',
    describeRoute({
      description: 'Get swagger.yaml specs for the API',
      operationId: 'getSwagger',
      responses: { '200': { description: 'Swagger.yaml file' } },
      summary: 'Get OpenAPI schema',
      tags: ['private'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
