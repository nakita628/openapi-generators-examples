import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    error: Schema.Struct({
      name: Schema.String,
      message: Schema.String,
      stack: Schema.optionalKey(Schema.String),
      code: Schema.optionalKey(Schema.String),
    }),
    request: Schema.optionalKey(Schema.Struct({ method: Schema.String, url: Schema.String })),
    response: Schema.Struct({ statusCode: Schema.Number }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['error', 'request', 'response'].includes(key) ||
        Schema.is(Schema.toEncoded(Schema.Unknown))(value),
    ),
  ),
)

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const JsonObjectSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(
    Schema.makeFilter((input) =>
      Object.values(input).every((value) => Schema.is(Schema.toEncoded(Schema.Unknown))(value)),
    ),
  )
  .annotate({ description: 'A type representing all allowed JSON object values.' })

export type JsonObject = Schema.Schema.Type<typeof JsonObjectSchema>

export const MapStringStringSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(
    Schema.makeFilter((input) =>
      Object.values(input).every((value) => Schema.is(Schema.toEncoded(Schema.String))(value)),
    ),
  )
  .annotate({ description: 'Construct a type with a set of properties K of type T' })

export type MapStringString = Schema.Schema.Type<typeof MapStringStringSchema>

export const EntityLinkSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An optional value to categorize links into specific groups',
      }),
    ),
    icon: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An optional semantic key that represents a visual icon.',
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({ description: 'An optional descriptive title for the link.' }),
    ),
    url: Schema.String.annotate({ description: 'The url to the external site, document, etc.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'icon', 'title', 'url'].includes(key)),
    ),
  )
  .annotate({ description: 'A link to external information that is related to the entity.' })

export type EntityLink = Schema.Schema.Type<typeof EntityLinkSchema>

export const EntityMetaSchema = Schema.StructWithRest(
  Schema.Struct({
    links: Schema.optionalKey(
      Schema.Array(EntityLinkSchema).annotate({
        description: 'A list of external hyperlinks related to the entity.',
      }),
    ),
    tags: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'A list of single-valued strings, to for example classify catalog entities in\nvarious ways.',
      }),
    ),
    annotations: Schema.optionalKey(MapStringStringSchema),
    labels: Schema.optionalKey(MapStringStringSchema),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A short (typically relatively few words, on one line) description of the\nentity.',
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A display name of the entity, to be presented in user interfaces instead\nof the `name` property above, when available.\nThis field is sometimes useful when the `name` is cumbersome or ends up\nbeing perceived as overly technical. The title generally does not have\nas stringent format requirements on it, so it may contain special\ncharacters and be more explanatory. Do keep it very short though, and\navoid situations where a title can be confused with the name of another\nentity, or where two entities share a title.\nNote that this is only for display purposes, and may be ignored by some\nparts of the code. Entity references still always make use of the `name`\nproperty, not the title.',
      }),
    ),
    namespace: Schema.optionalKey(
      Schema.String.annotate({ description: 'The namespace that the entity belongs to.' }),
    ),
    name: Schema.String.annotate({
      description:
        'The name of the entity.\nMust be unique within the catalog at any given point in time, for any\ngiven namespace + kind pair. This value is part of the technical\nidentifier of the entity, and as such it will appear in URLs, database\ntables, entity references, and similar. It is subject to restrictions\nregarding what characters are allowed.\nIf you want to use a different, more human readable string with fewer\nrestrictions on it in user interfaces, see the `title` field below.',
    }),
    etag: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An opaque string that changes for each update operation to any part of\nthe entity, including metadata.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, and the server will then reject the\noperation if it does not match the current stored value.',
      }),
    ),
    uid: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A globally unique ID for the entity.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, but the server is free to reject requests\nthat do so in such a way that it breaks semantics.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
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
          ].includes(key) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({ description: 'Metadata fields common to all versions/kinds of entity.' })

export type EntityMeta = Schema.Schema.Type<typeof EntityMetaSchema>

export const EntityRelationSchema = Schema.StructWithRest(
  Schema.Struct({
    targetRef: Schema.String.annotate({
      description: 'The entity ref of the target of this relation.',
    }),
    type: Schema.String.annotate({ description: 'The type of the relation.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['targetRef', 'type'].includes(key)),
    ),
  )
  .annotate({ description: 'A relation of a specific type to another entity in the catalog.' })

export type EntityRelation = Schema.Schema.Type<typeof EntityRelationSchema>

export const EntitySchema = Schema.Struct({
  relations: Schema.optionalKey(
    Schema.Array(EntityRelationSchema).annotate({
      description: 'The relations that this entity has with other entities.',
    }),
  ),
  spec: Schema.optionalKey(JsonObjectSchema),
  metadata: EntityMetaSchema,
  kind: Schema.String.annotate({ description: 'The high level entity type being described.' }),
  apiVersion: Schema.String.annotate({
    description:
      'The version of specification format for this particular entity that\nthis is written against.',
  }),
}).annotate({
  description: "The parts of the format that's common to all versions/kinds of entity.",
})

export type Entity = Schema.Schema.Type<typeof EntitySchema>

export const NullableEntitySchema = Schema.Union([
  Schema.Struct({
    relations: Schema.optionalKey(
      Schema.Array(EntityRelationSchema).annotate({
        description: 'The relations that this entity has with other entities.',
      }),
    ),
    spec: Schema.optionalKey(JsonObjectSchema),
    metadata: EntityMetaSchema,
    kind: Schema.String.annotate({ description: 'The high level entity type being described.' }),
    apiVersion: Schema.String.annotate({
      description:
        'The version of specification format for this particular entity that\nthis is written against.',
    }),
  }).annotate({
    description: "The parts of the format that's common to all versions/kinds of entity.",
  }),
  Schema.Null,
])

export type NullableEntity = Schema.Schema.Type<typeof NullableEntitySchema>

export const EntityAncestryResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.Array(
      Schema.Struct({ parentEntityRefs: Schema.Array(Schema.String), entity: EntitySchema }),
    ),
    rootEntityRef: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'rootEntityRef'].includes(key)),
  ),
)

export type EntityAncestryResponse = Schema.Schema.Type<typeof EntityAncestryResponseSchema>

export const EntitiesBatchResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.Array(NullableEntitySchema).annotate({
      description:
        'The list of entities, in the same order as the refs in the request. Entries\nthat are null signify that no entity existed with that ref.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['items'].includes(key))))

export type EntitiesBatchResponse = Schema.Schema.Type<typeof EntitiesBatchResponseSchema>

export const EntityFacetSchema = Schema.StructWithRest(
  Schema.Struct({ value: Schema.String, count: Schema.Number }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['value', 'count'].includes(key))),
)

export type EntityFacet = Schema.Schema.Type<typeof EntityFacetSchema>

export const EntityFacetsResponseSchema = Schema.StructWithRest(
  Schema.Struct({ facets: Schema.Record(Schema.String, Schema.Array(EntityFacetSchema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['facets'].includes(key))))

export type EntityFacetsResponse = Schema.Schema.Type<typeof EntityFacetsResponseSchema>

export const LocationSchema = Schema.StructWithRest(
  Schema.Struct({
    target: Schema.String,
    type: Schema.String,
    id: Schema.String,
    entityRef: Schema.String.annotate({
      description:
        'The entity ref of the corresponding Location kind entity, e.g. location:default/generated-<sha1hex>.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['target', 'type', 'id', 'entityRef'].includes(key)),
    ),
  )
  .annotate({ description: 'Entity location for a specific entity.' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const LocationSpecSchema = Schema.StructWithRest(
  Schema.Struct({ target: Schema.String, type: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['target', 'type'].includes(key)),
    ),
  )
  .annotate({ description: 'Holds the entity location information.' })

export type LocationSpec = Schema.Schema.Type<typeof LocationSpecSchema>

export const LocationsQueryResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.Array(LocationSchema).annotate({
      description: 'The list of locations paginated by a specific query.',
    }),
    totalItems: Schema.Number,
    pageInfo: Schema.Struct({
      nextCursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The cursor for the next batch of locations.' }),
      ),
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'totalItems', 'pageInfo'].includes(key)),
  ),
)

export type LocationsQueryResponse = Schema.Schema.Type<typeof LocationsQueryResponseSchema>

export const AnalyzeLocationExistingEntitySchema = Schema.StructWithRest(
  Schema.Struct({
    entity: EntitySchema,
    isRegistered: Schema.Boolean,
    location: LocationSpecSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['entity', 'isRegistered', 'location'].includes(key)),
    ),
  )
  .annotate({
    description:
      "If the folder pointed to already contained catalog info yaml files, they are\nread and emitted like this so that the frontend can inform the user that it\nlocated them and can make sure to register them as well if they weren't\nalready",
  })

export type AnalyzeLocationExistingEntity = Schema.Schema.Type<
  typeof AnalyzeLocationExistingEntitySchema
>

export const RecursivePartialEntityRelationSchema = Schema.StructWithRest(
  Schema.Struct({
    targetRef: Schema.optionalKey(
      Schema.String.annotate({ description: 'The entity ref of the target of this relation.' }),
    ),
    type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of the relation.' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['targetRef', 'type'].includes(key)),
    ),
  )
  .annotate({ description: 'A relation of a specific type to another entity in the catalog.' })

export type RecursivePartialEntityRelation = Schema.Schema.Type<
  typeof RecursivePartialEntityRelationSchema
>

export const RecursivePartialEntityMetaSchema = (() => {
  const M0 = JsonObjectSchema
  const M1 = Schema.Struct({
    links: Schema.optionalKey(
      Schema.Array(EntityLinkSchema).annotate({
        description: 'A list of external hyperlinks related to the entity.',
      }),
    ),
    tags: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'A list of single-valued strings, to for example classify catalog entities in\nvarious ways.',
      }),
    ),
    annotations: Schema.optionalKey(MapStringStringSchema),
    labels: Schema.optionalKey(MapStringStringSchema),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A short (typically relatively few words, on one line) description of the\nentity.',
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A display name of the entity, to be presented in user interfaces instead\nof the `name` property above, when available.\nThis field is sometimes useful when the `name` is cumbersome or ends up\nbeing perceived as overly technical. The title generally does not have\nas stringent format requirements on it, so it may contain special\ncharacters and be more explanatory. Do keep it very short though, and\navoid situations where a title can be confused with the name of another\nentity, or where two entities share a title.\nNote that this is only for display purposes, and may be ignored by some\nparts of the code. Entity references still always make use of the `name`\nproperty, not the title.',
      }),
    ),
    namespace: Schema.optionalKey(
      Schema.String.annotate({ description: 'The namespace that the entity belongs to.' }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The name of the entity.\nMust be unique within the catalog at any given point in time, for any\ngiven namespace + kind pair. This value is part of the technical\nidentifier of the entity, and as such it will appear in URLs, database\ntables, entity references, and similar. It is subject to restrictions\nregarding what characters are allowed.\nIf you want to use a different, more human readable string with fewer\nrestrictions on it in user interfaces, see the `title` field below.',
      }),
    ),
    etag: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An opaque string that changes for each update operation to any part of\nthe entity, including metadata.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, and the server will then reject the\noperation if it does not match the current stored value.',
      }),
    ),
    uid: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A globally unique ID for the entity.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, but the server is free to reject requests\nthat do so in such a way that it breaks semantics.',
      }),
    ),
  }).annotate({ description: 'Metadata fields common to all versions/kinds of entity.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type RecursivePartialEntityMeta = Schema.Schema.Type<typeof RecursivePartialEntityMetaSchema>

export const RecursivePartialEntitySchema = Schema.StructWithRest(
  Schema.Struct({
    apiVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The version of specification format for this particular entity that\nthis is written against.',
      }),
    ),
    kind: Schema.optionalKey(
      Schema.String.annotate({ description: 'The high level entity type being described.' }),
    ),
    metadata: Schema.optionalKey(RecursivePartialEntityMetaSchema),
    spec: Schema.optionalKey(JsonObjectSchema),
    relations: Schema.optionalKey(
      Schema.Array(RecursivePartialEntityRelationSchema).annotate({
        description: 'The relations that this entity has with other entities.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['apiVersion', 'kind', 'metadata', 'spec', 'relations'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Makes all keys of an entire hierarchy optional.' })

export type RecursivePartialEntity = Schema.Schema.Type<typeof RecursivePartialEntitySchema>

export const AnalyzeLocationEntityFieldSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.String.annotate({
      description:
        'A text to show to the user to inform about the choices made. Like, it could say\n"Found a CODEOWNERS file that covers this target, so we suggest leaving this\nfield empty; which would currently make it owned by X" where X is taken from the\ncodeowners file.',
    }),
    value: Schema.Union([Schema.String, Schema.Null]),
    state: Schema.Literals([
      'analysisSuggestedValue',
      'analysisSuggestedNoValue',
      'needsUserInput',
    ]).annotate({ description: 'The outcome of the analysis for this particular field' }),
    field: Schema.String.annotate({
      description:
        'e.g. "spec.owner"? The frontend needs to know how to "inject" the field into the\nentity again if the user wants to change it',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['description', 'value', 'state', 'field'].includes(key)),
  ),
)

export type AnalyzeLocationEntityField = Schema.Schema.Type<typeof AnalyzeLocationEntityFieldSchema>

export const AnalyzeLocationGenerateEntitySchema = Schema.StructWithRest(
  Schema.Struct({
    fields: Schema.Array(AnalyzeLocationEntityFieldSchema),
    entity: RecursivePartialEntitySchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['fields', 'entity'].includes(key)),
    ),
  )
  .annotate({
    description:
      "This is some form of representation of what the analyzer could deduce.\nWe should probably have a chat about how this can best be conveyed to\nthe frontend. It'll probably contain a (possibly incomplete) entity, plus\nenough info for the frontend to know what form data to show to the user\nfor overriding/completing the info.",
  })

export type AnalyzeLocationGenerateEntity = Schema.Schema.Type<
  typeof AnalyzeLocationGenerateEntitySchema
>

export const AnalyzeLocationResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    generateEntities: Schema.Array(AnalyzeLocationGenerateEntitySchema),
    existingEntityFiles: Schema.Array(AnalyzeLocationExistingEntitySchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['generateEntities', 'existingEntityFiles'].includes(key)),
  ),
)

export type AnalyzeLocationResponse = Schema.Schema.Type<typeof AnalyzeLocationResponseSchema>

export const LocationInputSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.String, target: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'target'].includes(key))),
)

export type LocationInput = Schema.Schema.Type<typeof LocationInputSchema>

export const EntitiesQueryResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.Array(EntitySchema).annotate({
      description: 'The list of entities paginated by a specific filter.',
    }),
    totalItems: Schema.Number,
    pageInfo: Schema.Struct({
      nextCursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The cursor for the next batch of entities.' }),
      ),
      prevCursor: Schema.optionalKey(
        Schema.String.annotate({ description: 'The cursor for the previous batch of entities.' }),
      ),
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['items', 'totalItems', 'pageInfo'].includes(key)),
  ),
)

export type EntitiesQueryResponse = Schema.Schema.Type<typeof EntitiesQueryResponseSchema>

export const KindParamsSchema = Schema.String
export const NamespaceParamsSchema = Schema.String
export const NameParamsSchema = Schema.String
export const UidParamsSchema = Schema.String
export const CursorParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)
export const AfterParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)
export const FieldsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const FilterParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const OffsetParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
export const OrderFieldParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(Schema.String.annotate({ description: 'A two-item tuple of [field, order].' })),
  ),
)
export const TotalItemsParamsSchema = Schema.Literals(['include', 'exclude'])

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json': { schema: ErrorSchema } },
}

export const postRefreshHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        authorizationToken: Schema.optionalKey(Schema.String),
        entityRef: Schema.String.annotate({
          description: 'The reference to a single entity that should be refreshed',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['authorizationToken', 'entityRef'].includes(key)),
        ),
      )
      .annotate({ description: 'Options for requesting a refresh of entities in the catalog.' }),
  ),
})

export const getEntitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      filter: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      after: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      order: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EntitySchema)),
})

export const getEntitiesByUidUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String })),
  response: Schema.toStandardSchemaV1(EntitySchema),
})

export const deleteEntitiesByUidUidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String })),
})

export const getEntitiesByNameKindNamespaceNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ kind: Schema.String, namespace: Schema.String, name: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(EntitySchema),
})

export const getEntitiesByNameKindNamespaceNameAncestryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ kind: Schema.String, namespace: Schema.String, name: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(EntityAncestryResponseSchema),
})

export const postEntitiesByRefsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      entityRefs: Schema.Array(Schema.String),
      fields: Schema.optionalKey(Schema.Array(Schema.String)),
      query: Schema.optionalKey(JsonObjectSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntitiesBatchResponseSchema),
})

export const getEntitiesByQueryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      offset: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      orderField: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.annotate({ description: 'A two-item tuple of [field, order].' }),
            ),
          ),
        ),
      ),
      cursor: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      filter: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      totalItems: Schema.optionalKey(Schema.Literals(['include', 'exclude'])),
      fullTextFilterTerm: Schema.optionalKey(Schema.String),
      fullTextFilterFields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntitiesQueryResponseSchema),
})

export const postEntitiesByQueryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.Number),
      offset: Schema.optionalKey(Schema.Number),
      orderBy: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({ field: Schema.String, order: Schema.Literals(['asc', 'desc']) }),
        ),
      ),
      fullTextFilter: Schema.optionalKey(
        Schema.Struct({
          term: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
      fields: Schema.optionalKey(Schema.Array(Schema.String)),
      totalItems: Schema.optionalKey(
        Schema.Literals(['include', 'exclude']).annotate({
          description:
            "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
        }),
      ),
      query: Schema.optionalKey(JsonObjectSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntitiesQueryResponseSchema),
})

export const getEntityFacetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      facet: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      filter: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityFacetsResponseSchema),
})

export const postEntityFacetsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      facets: Schema.Array(Schema.String),
      query: Schema.optionalKey(JsonObjectSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityFacetsResponseSchema),
})

export const getLocationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({ data: LocationSchema }))),
})

export const postLocationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dryRun: Schema.optionalKey(Schema.String),
      onConflict: Schema.optionalKey(Schema.Literals(['refresh', 'reject'])),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String, type: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      exists: Schema.optionalKey(Schema.Boolean),
      entities: Schema.Array(EntitySchema),
      location: LocationSchema,
    }),
  ),
})

export const postLocationsByQueryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.Number),
      query: Schema.optionalKey(JsonObjectSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(LocationsQueryResponseSchema),
})

export const getLocationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(LocationSchema),
})

export const putLocationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(LocationInputSchema),
  response: Schema.toStandardSchemaV1(LocationSchema),
})

export const deleteLocationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getLocationsByEntityKindNamespaceNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ kind: Schema.String, namespace: Schema.String, name: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(LocationSchema),
})

export const postAnalyzeLocationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      catalogFileName: Schema.optionalKey(Schema.String),
      location: LocationInputSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(AnalyzeLocationResponseSchema),
})

export const postValidateEntityHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      location: Schema.String,
      entity: Schema.Record(Schema.String, Schema.Unknown),
    }),
  ),
})
