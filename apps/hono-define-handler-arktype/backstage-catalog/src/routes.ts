import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ErrorSchema = type({
  error: type({ name: 'string', message: 'string', 'stack?': 'string', 'code?': 'string' }),
  'request?': type({ method: 'string', url: 'string' }),
  response: type({ statusCode: 'number' }),
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['error', 'request', 'response'].includes(key) || type('unknown').allows(value),
  ),
)

export type Error = typeof ErrorSchema.infer

export const JsonObjectSchema = type({})
  .narrow((data) => Object.values(data).every((value) => type('unknown').allows(value)))
  .describe('A type representing all allowed JSON object values.')

export type JsonObject = typeof JsonObjectSchema.infer

export const MapStringStringSchema = type({})
  .narrow((data) => Object.values(data).every((value) => type('string').allows(value)))
  .describe('Construct a type with a set of properties K of type T')

export type MapStringString = typeof MapStringStringSchema.infer

export const EntityLinkSchema = type({
  'type?': type('string').describe('An optional value to categorize links into specific groups'),
  'icon?': type('string').describe('An optional semantic key that represents a visual icon.'),
  'title?': type('string').describe('An optional descriptive title for the link.'),
  url: type('string').describe('The url to the external site, document, etc.'),
  '+': 'reject',
}).describe('A link to external information that is related to the entity.')

export type EntityLink = typeof EntityLinkSchema.infer

export const EntityMetaSchema = type({
  'links?': type(EntityLinkSchema)
    .array()
    .describe('A list of external hyperlinks related to the entity.'),
  'tags?': type('string[]').describe(
    'A list of single-valued strings, to for example classify catalog entities in\nvarious ways.',
  ),
  'annotations?': MapStringStringSchema,
  'labels?': MapStringStringSchema,
  'description?': type('string').describe(
    'A short (typically relatively few words, on one line) description of the\nentity.',
  ),
  'title?': type('string').describe(
    'A display name of the entity, to be presented in user interfaces instead\nof the `name` property above, when available.\nThis field is sometimes useful when the `name` is cumbersome or ends up\nbeing perceived as overly technical. The title generally does not have\nas stringent format requirements on it, so it may contain special\ncharacters and be more explanatory. Do keep it very short though, and\navoid situations where a title can be confused with the name of another\nentity, or where two entities share a title.\nNote that this is only for display purposes, and may be ignored by some\nparts of the code. Entity references still always make use of the `name`\nproperty, not the title.',
  ),
  'namespace?': type('string').describe('The namespace that the entity belongs to.'),
  name: type('string').describe(
    'The name of the entity.\nMust be unique within the catalog at any given point in time, for any\ngiven namespace + kind pair. This value is part of the technical\nidentifier of the entity, and as such it will appear in URLs, database\ntables, entity references, and similar. It is subject to restrictions\nregarding what characters are allowed.\nIf you want to use a different, more human readable string with fewer\nrestrictions on it in user interfaces, see the `title` field below.',
  ),
  'etag?': type('string').describe(
    'An opaque string that changes for each update operation to any part of\nthe entity, including metadata.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, and the server will then reject the\noperation if it does not match the current stored value.',
  ),
  'uid?': type('string').describe(
    'A globally unique ID for the entity.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, but the server is free to reject requests\nthat do so in such a way that it breaks semantics.',
  ),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          'links',
          'tags',
          'annotations',
          'labels',
          'description',
          'title',
          'namespace',
          'name',
          'etag',
          'uid',
        ].includes(key) || type('unknown').allows(value),
    ),
  )
  .describe('Metadata fields common to all versions/kinds of entity.')

export type EntityMeta = typeof EntityMetaSchema.infer

export const EntityRelationSchema = type({
  targetRef: type('string').describe('The entity ref of the target of this relation.'),
  type: type('string').describe('The type of the relation.'),
  '+': 'reject',
}).describe('A relation of a specific type to another entity in the catalog.')

export type EntityRelation = typeof EntityRelationSchema.infer

export const EntitySchema = type({
  'relations?': type(EntityRelationSchema)
    .array()
    .describe('The relations that this entity has with other entities.'),
  'spec?': JsonObjectSchema,
  metadata: EntityMetaSchema,
  kind: type('string').describe('The high level entity type being described.'),
  apiVersion: type('string').describe(
    'The version of specification format for this particular entity that\nthis is written against.',
  ),
}).describe("The parts of the format that's common to all versions/kinds of entity.")

export type Entity = typeof EntitySchema.infer

export const NullableEntitySchema = type(
  type({
    'relations?': type(EntityRelationSchema)
      .array()
      .describe('The relations that this entity has with other entities.'),
    'spec?': JsonObjectSchema,
    metadata: EntityMetaSchema,
    kind: type('string').describe('The high level entity type being described.'),
    apiVersion: type('string').describe(
      'The version of specification format for this particular entity that\nthis is written against.',
    ),
  }).describe("The parts of the format that's common to all versions/kinds of entity."),
).or('null')

export type NullableEntity = typeof NullableEntitySchema.infer

export const EntityAncestryResponseSchema = type({
  items: type(type({ parentEntityRefs: 'string[]', entity: EntitySchema })).array(),
  rootEntityRef: 'string',
  '+': 'reject',
})

export type EntityAncestryResponse = typeof EntityAncestryResponseSchema.infer

export const EntitiesBatchResponseSchema = type({
  items: type(NullableEntitySchema)
    .array()
    .describe(
      'The list of entities, in the same order as the refs in the request. Entries\nthat are null signify that no entity existed with that ref.',
    ),
  '+': 'reject',
})

export type EntitiesBatchResponse = typeof EntitiesBatchResponseSchema.infer

export const EntityFacetSchema = type({ value: 'string', count: 'number', '+': 'reject' })

export type EntityFacet = typeof EntityFacetSchema.infer

export const EntityFacetsResponseSchema = type({
  facets: type({ '[string]': type(EntityFacetSchema).array() }),
  '+': 'reject',
})

export type EntityFacetsResponse = typeof EntityFacetsResponseSchema.infer

export const LocationSchema = type({
  target: 'string',
  type: 'string',
  id: 'string',
  entityRef: type('string').describe(
    'The entity ref of the corresponding Location kind entity, e.g. location:default/generated-<sha1hex>.',
  ),
  '+': 'reject',
}).describe('Entity location for a specific entity.')

export type Location = typeof LocationSchema.infer

export const LocationSpecSchema = type({
  target: 'string',
  type: 'string',
  '+': 'reject',
}).describe('Holds the entity location information.')

export type LocationSpec = typeof LocationSpecSchema.infer

export const LocationsQueryResponseSchema = type({
  items: type(LocationSchema)
    .array()
    .describe('The list of locations paginated by a specific query.'),
  totalItems: 'number',
  pageInfo: type({
    'nextCursor?': type('string').describe('The cursor for the next batch of locations.'),
  }),
  '+': 'reject',
})

export type LocationsQueryResponse = typeof LocationsQueryResponseSchema.infer

export const AnalyzeLocationExistingEntitySchema = type({
  entity: EntitySchema,
  isRegistered: 'boolean',
  location: LocationSpecSchema,
  '+': 'reject',
}).describe(
  "If the folder pointed to already contained catalog info yaml files, they are\nread and emitted like this so that the frontend can inform the user that it\nlocated them and can make sure to register them as well if they weren't\nalready",
)

export type AnalyzeLocationExistingEntity = typeof AnalyzeLocationExistingEntitySchema.infer

export const RecursivePartialEntityRelationSchema = type({
  'targetRef?': type('string').describe('The entity ref of the target of this relation.'),
  'type?': type('string').describe('The type of the relation.'),
  '+': 'reject',
}).describe('A relation of a specific type to another entity in the catalog.')

export type RecursivePartialEntityRelation = typeof RecursivePartialEntityRelationSchema.infer

export const RecursivePartialEntityMetaSchema = type(JsonObjectSchema).and(
  type({
    'links?': type(EntityLinkSchema)
      .array()
      .describe('A list of external hyperlinks related to the entity.'),
    'tags?': type('string[]').describe(
      'A list of single-valued strings, to for example classify catalog entities in\nvarious ways.',
    ),
    'annotations?': MapStringStringSchema,
    'labels?': MapStringStringSchema,
    'description?': type('string').describe(
      'A short (typically relatively few words, on one line) description of the\nentity.',
    ),
    'title?': type('string').describe(
      'A display name of the entity, to be presented in user interfaces instead\nof the `name` property above, when available.\nThis field is sometimes useful when the `name` is cumbersome or ends up\nbeing perceived as overly technical. The title generally does not have\nas stringent format requirements on it, so it may contain special\ncharacters and be more explanatory. Do keep it very short though, and\navoid situations where a title can be confused with the name of another\nentity, or where two entities share a title.\nNote that this is only for display purposes, and may be ignored by some\nparts of the code. Entity references still always make use of the `name`\nproperty, not the title.',
    ),
    'namespace?': type('string').describe('The namespace that the entity belongs to.'),
    'name?': type('string').describe(
      'The name of the entity.\nMust be unique within the catalog at any given point in time, for any\ngiven namespace + kind pair. This value is part of the technical\nidentifier of the entity, and as such it will appear in URLs, database\ntables, entity references, and similar. It is subject to restrictions\nregarding what characters are allowed.\nIf you want to use a different, more human readable string with fewer\nrestrictions on it in user interfaces, see the `title` field below.',
    ),
    'etag?': type('string').describe(
      'An opaque string that changes for each update operation to any part of\nthe entity, including metadata.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, and the server will then reject the\noperation if it does not match the current stored value.',
    ),
    'uid?': type('string').describe(
      'A globally unique ID for the entity.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, but the server is free to reject requests\nthat do so in such a way that it breaks semantics.',
    ),
  }).describe('Metadata fields common to all versions/kinds of entity.'),
)

export type RecursivePartialEntityMeta = typeof RecursivePartialEntityMetaSchema.infer

export const RecursivePartialEntitySchema = type({
  'apiVersion?': type('string').describe(
    'The version of specification format for this particular entity that\nthis is written against.',
  ),
  'kind?': type('string').describe('The high level entity type being described.'),
  'metadata?': RecursivePartialEntityMetaSchema,
  'spec?': JsonObjectSchema,
  'relations?': type(RecursivePartialEntityRelationSchema)
    .array()
    .describe('The relations that this entity has with other entities.'),
  '+': 'reject',
}).describe('Makes all keys of an entire hierarchy optional.')

export type RecursivePartialEntity = typeof RecursivePartialEntitySchema.infer

export const AnalyzeLocationEntityFieldSchema = type({
  description: type('string').describe(
    'A text to show to the user to inform about the choices made. Like, it could say\n"Found a CODEOWNERS file that covers this target, so we suggest leaving this\nfield empty; which would currently make it owned by X" where X is taken from the\ncodeowners file.',
  ),
  value: 'string | null',
  state: type("'analysisSuggestedValue' | 'analysisSuggestedNoValue' | 'needsUserInput'").describe(
    'The outcome of the analysis for this particular field',
  ),
  field: type('string').describe(
    'e.g. "spec.owner"? The frontend needs to know how to "inject" the field into the\nentity again if the user wants to change it',
  ),
  '+': 'reject',
})

export type AnalyzeLocationEntityField = typeof AnalyzeLocationEntityFieldSchema.infer

export const AnalyzeLocationGenerateEntitySchema = type({
  fields: type(AnalyzeLocationEntityFieldSchema).array(),
  entity: RecursivePartialEntitySchema,
  '+': 'reject',
}).describe(
  "This is some form of representation of what the analyzer could deduce.\nWe should probably have a chat about how this can best be conveyed to\nthe frontend. It'll probably contain a (possibly incomplete) entity, plus\nenough info for the frontend to know what form data to show to the user\nfor overriding/completing the info.",
)

export type AnalyzeLocationGenerateEntity = typeof AnalyzeLocationGenerateEntitySchema.infer

export const AnalyzeLocationResponseSchema = type({
  generateEntities: type(AnalyzeLocationGenerateEntitySchema).array(),
  existingEntityFiles: type(AnalyzeLocationExistingEntitySchema).array(),
  '+': 'reject',
})

export type AnalyzeLocationResponse = typeof AnalyzeLocationResponseSchema.infer

export const LocationInputSchema = type({ type: 'string', target: 'string', '+': 'reject' })

export type LocationInput = typeof LocationInputSchema.infer

export const EntitiesQueryResponseSchema = type({
  items: type(EntitySchema)
    .array()
    .describe('The list of entities paginated by a specific filter.'),
  totalItems: 'number',
  pageInfo: type({
    'nextCursor?': type('string').describe('The cursor for the next batch of entities.'),
    'prevCursor?': type('string').describe('The cursor for the previous batch of entities.'),
  }),
  '+': 'reject',
})

export type EntitiesQueryResponse = typeof EntitiesQueryResponseSchema.infer

export const KindParamsSchema = type('string')
export const NamespaceParamsSchema = type('string')
export const NameParamsSchema = type('string')
export const UidParamsSchema = type('string')
export const CursorParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)
export const AfterParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)
export const FieldsParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
    .to('string[]'),
)
export const FilterParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const OffsetParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const OrderFieldParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type(type('string').describe('A two-item tuple of [field, order].')).array(),
)
export const TotalItemsParamsSchema = type("'include' | 'exclude'")

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json': { schema: ErrorSchema } },
}

export const postRefreshHandler = defineHandler({
  json: {
    '~standard': type({
      'authorizationToken?': 'string',
      entityRef: type('string').describe(
        'The reference to a single entity that should be refreshed',
      ),
      '+': 'reject',
    }).describe('Options for requesting a refresh of entities in the catalog.')['~standard'],
  },
})

export const getEntitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'after?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'order?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(EntitySchema).array()['~standard'] },
})

export const getEntitiesByUidUidHandler = defineHandler({
  param: { '~standard': type({ uid: 'string' })['~standard'] },
  response: { '~standard': EntitySchema['~standard'] },
})

export const deleteEntitiesByUidUidHandler = defineHandler({
  param: { '~standard': type({ uid: 'string' })['~standard'] },
})

export const getEntitiesByNameKindNamespaceNameHandler = defineHandler({
  param: {
    '~standard': type({ kind: 'string', namespace: 'string', name: 'string' })['~standard'],
  },
  response: { '~standard': EntitySchema['~standard'] },
})

export const getEntitiesByNameKindNamespaceNameAncestryHandler = defineHandler({
  param: {
    '~standard': type({ kind: 'string', namespace: 'string', name: 'string' })['~standard'],
  },
  response: { '~standard': EntityAncestryResponseSchema['~standard'] },
})

export const postEntitiesByRefsHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  json: {
    '~standard': type({
      entityRefs: 'string[]',
      'fields?': 'string[]',
      'query?': JsonObjectSchema,
    })['~standard'],
  },
  response: { '~standard': EntitiesBatchResponseSchema['~standard'] },
})

export const getEntitiesByQueryHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'orderField?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('string').describe('A two-item tuple of [field, order].')).array(),
      ),
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'filter?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'totalItems?': "'include' | 'exclude'",
      'fullTextFilterTerm?': 'string',
      'fullTextFilterFields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': EntitiesQueryResponseSchema['~standard'] },
})

export const postEntitiesByQueryHandler = defineHandler({
  json: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': 'number',
      'offset?': 'number',
      'orderBy?': type(type({ field: 'string', order: "'asc' | 'desc'" })).array(),
      'fullTextFilter?': type({ 'term?': 'string', 'fields?': 'string[]' }),
      'fields?': 'string[]',
      'totalItems?': type("'include' | 'exclude'").describe(
        "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
      ),
      'query?': JsonObjectSchema,
    })['~standard'],
  },
  response: { '~standard': EntitiesQueryResponseSchema['~standard'] },
})

export const getEntityFacetsHandler = defineHandler({
  query: {
    '~standard': type({
      facet: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': EntityFacetsResponseSchema['~standard'] },
})

export const postEntityFacetsHandler = defineHandler({
  json: { '~standard': type({ facets: 'string[]', 'query?': JsonObjectSchema })['~standard'] },
  response: { '~standard': EntityFacetsResponseSchema['~standard'] },
})

export const getLocationsHandler = defineHandler({
  response: { '~standard': type(type({ data: LocationSchema })).array()['~standard'] },
})

export const postLocationsHandler = defineHandler({
  query: {
    '~standard': type({ 'dryRun?': 'string', 'onConflict?': "'refresh' | 'reject'" })['~standard'],
  },
  json: { '~standard': type({ target: 'string', type: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'exists?': 'boolean',
      entities: type(EntitySchema).array(),
      location: LocationSchema,
    })['~standard'],
  },
})

export const postLocationsByQueryHandler = defineHandler({
  json: {
    '~standard': type({ 'cursor?': 'string', 'limit?': 'number', 'query?': JsonObjectSchema })[
      '~standard'
    ],
  },
  response: { '~standard': LocationsQueryResponseSchema['~standard'] },
})

export const getLocationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': LocationSchema['~standard'] },
})

export const putLocationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': LocationInputSchema['~standard'] },
  response: { '~standard': LocationSchema['~standard'] },
})

export const deleteLocationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getLocationsByEntityKindNamespaceNameHandler = defineHandler({
  param: {
    '~standard': type({ kind: 'string', namespace: 'string', name: 'string' })['~standard'],
  },
  response: { '~standard': LocationSchema['~standard'] },
})

export const postAnalyzeLocationHandler = defineHandler({
  json: {
    '~standard': type({ 'catalogFileName?': 'string', location: LocationInputSchema })['~standard'],
  },
  response: { '~standard': AnalyzeLocationResponseSchema['~standard'] },
})

export const postValidateEntityHandler = defineHandler({
  json: {
    '~standard': type({ location: 'string', entity: type({ '[string]': 'unknown' }) })['~standard'],
  },
})
