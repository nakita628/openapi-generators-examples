import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ErrorSchema = v.pipe(
  v.pipe(
    v.looseObject({
      error: v.object({
        name: v.string(),
        message: v.string(),
        stack: v.optional(v.string()),
        code: v.optional(v.string()),
      }),
      request: v.optional(v.object({ method: v.string(), url: v.string() })),
      response: v.object({ statusCode: v.number() }),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['error', 'request', 'response'].includes(key) || v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const JsonObjectSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.partial(v.looseObject({})),
      v.check((input) =>
        Object.values(input).every((value) => v.safeParse(v.any(), value).success),
      ),
    ),
    v.description('A type representing all allowed JSON object values.'),
  ),
  v.metadata({ ref: 'JsonObject' }),
)

export type JsonObject = v.InferOutput<typeof JsonObjectSchema>

export const MapStringStringSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.partial(v.looseObject({})),
      v.check((input) =>
        Object.values(input).every((value) => v.safeParse(v.string(), value).success),
      ),
    ),
    v.description('Construct a type with a set of properties K of type T'),
  ),
  v.metadata({ ref: 'MapStringString' }),
)

export type MapStringString = v.InferOutput<typeof MapStringStringSchema>

export const EntityLinkSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.optional(
        v.pipe(
          v.string(),
          v.description('An optional value to categorize links into specific groups'),
        ),
      ),
      icon: v.optional(
        v.pipe(
          v.string(),
          v.description('An optional semantic key that represents a visual icon.'),
        ),
      ),
      title: v.optional(
        v.pipe(v.string(), v.description('An optional descriptive title for the link.')),
      ),
      url: v.pipe(v.string(), v.description('The url to the external site, document, etc.')),
    }),
    v.description('A link to external information that is related to the entity.'),
  ),
  v.metadata({ ref: 'EntityLink' }),
)

export type EntityLink = v.InferOutput<typeof EntityLinkSchema>

export const EntityMetaSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.looseObject({
        links: v.optional(
          v.pipe(
            v.array(EntityLinkSchema),
            v.description('A list of external hyperlinks related to the entity.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of single-valued strings, to for example classify catalog entities in\nvarious ways.',
            ),
          ),
        ),
        annotations: v.optional(MapStringStringSchema),
        labels: v.optional(MapStringStringSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A short (typically relatively few words, on one line) description of the\nentity.',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A display name of the entity, to be presented in user interfaces instead\nof the `name` property above, when available.\nThis field is sometimes useful when the `name` is cumbersome or ends up\nbeing perceived as overly technical. The title generally does not have\nas stringent format requirements on it, so it may contain special\ncharacters and be more explanatory. Do keep it very short though, and\navoid situations where a title can be confused with the name of another\nentity, or where two entities share a title.\nNote that this is only for display purposes, and may be ignored by some\nparts of the code. Entity references still always make use of the `name`\nproperty, not the title.',
            ),
          ),
        ),
        namespace: v.optional(
          v.pipe(v.string(), v.description('The namespace that the entity belongs to.')),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the entity.\nMust be unique within the catalog at any given point in time, for any\ngiven namespace + kind pair. This value is part of the technical\nidentifier of the entity, and as such it will appear in URLs, database\ntables, entity references, and similar. It is subject to restrictions\nregarding what characters are allowed.\nIf you want to use a different, more human readable string with fewer\nrestrictions on it in user interfaces, see the `title` field below.',
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An opaque string that changes for each update operation to any part of\nthe entity, including metadata.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, and the server will then reject the\noperation if it does not match the current stored value.',
            ),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A globally unique ID for the entity.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, but the server is free to reject requests\nthat do so in such a way that it breaks semantics.',
            ),
          ),
        ),
      }),
      v.check((input) =>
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
            ].includes(key) || v.safeParse(v.any(), value).success,
        ),
      ),
    ),
    v.description('Metadata fields common to all versions/kinds of entity.'),
  ),
  v.metadata({ ref: 'EntityMeta' }),
)

export type EntityMeta = v.InferOutput<typeof EntityMetaSchema>

export const EntityRelationSchema = v.pipe(
  v.pipe(
    v.strictObject({
      targetRef: v.pipe(
        v.string(),
        v.description('The entity ref of the target of this relation.'),
      ),
      type: v.pipe(v.string(), v.description('The type of the relation.')),
    }),
    v.description('A relation of a specific type to another entity in the catalog.'),
  ),
  v.metadata({ ref: 'EntityRelation' }),
)

export type EntityRelation = v.InferOutput<typeof EntityRelationSchema>

export const EntitySchema = v.pipe(
  v.pipe(
    v.object({
      relations: v.optional(
        v.pipe(
          v.array(EntityRelationSchema),
          v.description('The relations that this entity has with other entities.'),
        ),
      ),
      spec: v.optional(JsonObjectSchema),
      metadata: EntityMetaSchema,
      kind: v.pipe(v.string(), v.description('The high level entity type being described.')),
      apiVersion: v.pipe(
        v.string(),
        v.description(
          'The version of specification format for this particular entity that\nthis is written against.',
        ),
      ),
    }),
    v.description("The parts of the format that's common to all versions/kinds of entity."),
  ),
  v.metadata({ ref: 'Entity' }),
)

export type Entity = v.InferOutput<typeof EntitySchema>

export const NullableEntitySchema = v.pipe(
  v.union([
    v.pipe(
      v.object({
        relations: v.optional(
          v.pipe(
            v.array(EntityRelationSchema),
            v.description('The relations that this entity has with other entities.'),
          ),
        ),
        spec: v.optional(JsonObjectSchema),
        metadata: EntityMetaSchema,
        kind: v.pipe(v.string(), v.description('The high level entity type being described.')),
        apiVersion: v.pipe(
          v.string(),
          v.description(
            'The version of specification format for this particular entity that\nthis is written against.',
          ),
        ),
      }),
      v.description("The parts of the format that's common to all versions/kinds of entity."),
    ),
    v.null(),
  ]),
  v.metadata({ ref: 'NullableEntity' }),
)

export type NullableEntity = v.InferOutput<typeof NullableEntitySchema>

export const EntityAncestryResponseSchema = v.pipe(
  v.strictObject({
    items: v.array(v.object({ parentEntityRefs: v.array(v.string()), entity: EntitySchema })),
    rootEntityRef: v.string(),
  }),
  v.metadata({ ref: 'EntityAncestryResponse' }),
)

export type EntityAncestryResponse = v.InferOutput<typeof EntityAncestryResponseSchema>

export const EntitiesBatchResponseSchema = v.pipe(
  v.strictObject({
    items: v.pipe(
      v.array(NullableEntitySchema),
      v.description(
        'The list of entities, in the same order as the refs in the request. Entries\nthat are null signify that no entity existed with that ref.',
      ),
    ),
  }),
  v.metadata({ ref: 'EntitiesBatchResponse' }),
)

export type EntitiesBatchResponse = v.InferOutput<typeof EntitiesBatchResponseSchema>

export const EntityFacetSchema = v.pipe(
  v.strictObject({ value: v.string(), count: v.number() }),
  v.metadata({ ref: 'EntityFacet' }),
)

export type EntityFacet = v.InferOutput<typeof EntityFacetSchema>

export const EntityFacetsResponseSchema = v.pipe(
  v.strictObject({ facets: v.record(v.string(), v.array(EntityFacetSchema)) }),
  v.metadata({ ref: 'EntityFacetsResponse' }),
)

export type EntityFacetsResponse = v.InferOutput<typeof EntityFacetsResponseSchema>

export const LocationSchema = v.pipe(
  v.pipe(
    v.strictObject({
      target: v.string(),
      type: v.string(),
      id: v.string(),
      entityRef: v.pipe(
        v.string(),
        v.description(
          'The entity ref of the corresponding Location kind entity, e.g. location:default/generated-<sha1hex>.',
        ),
      ),
    }),
    v.description('Entity location for a specific entity.'),
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const LocationSpecSchema = v.pipe(
  v.pipe(
    v.strictObject({ target: v.string(), type: v.string() }),
    v.description('Holds the entity location information.'),
  ),
  v.metadata({ ref: 'LocationSpec' }),
)

export type LocationSpec = v.InferOutput<typeof LocationSpecSchema>

export const LocationsQueryResponseSchema = v.pipe(
  v.strictObject({
    items: v.pipe(
      v.array(LocationSchema),
      v.description('The list of locations paginated by a specific query.'),
    ),
    totalItems: v.number(),
    pageInfo: v.partial(
      v.object({
        nextCursor: v.pipe(
          v.string(),
          v.description('The cursor for the next batch of locations.'),
        ),
      }),
    ),
  }),
  v.metadata({ ref: 'LocationsQueryResponse' }),
)

export type LocationsQueryResponse = v.InferOutput<typeof LocationsQueryResponseSchema>

export const AnalyzeLocationExistingEntitySchema = v.pipe(
  v.pipe(
    v.strictObject({
      entity: EntitySchema,
      isRegistered: v.boolean(),
      location: LocationSpecSchema,
    }),
    v.description(
      "If the folder pointed to already contained catalog info yaml files, they are\nread and emitted like this so that the frontend can inform the user that it\nlocated them and can make sure to register them as well if they weren't\nalready",
    ),
  ),
  v.metadata({ ref: 'AnalyzeLocationExistingEntity' }),
)

export type AnalyzeLocationExistingEntity = v.InferOutput<
  typeof AnalyzeLocationExistingEntitySchema
>

export const RecursivePartialEntityRelationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        targetRef: v.pipe(
          v.string(),
          v.description('The entity ref of the target of this relation.'),
        ),
        type: v.pipe(v.string(), v.description('The type of the relation.')),
      }),
    ),
    v.description('A relation of a specific type to another entity in the catalog.'),
  ),
  v.metadata({ ref: 'RecursivePartialEntityRelation' }),
)

export type RecursivePartialEntityRelation = v.InferOutput<
  typeof RecursivePartialEntityRelationSchema
>

export const RecursivePartialEntityMetaSchema = v.pipe(
  v.intersect([
    JsonObjectSchema,
    v.pipe(
      v.partial(
        v.object({
          links: v.pipe(
            v.array(EntityLinkSchema),
            v.description('A list of external hyperlinks related to the entity.'),
          ),
          tags: v.pipe(
            v.array(v.string()),
            v.description(
              'A list of single-valued strings, to for example classify catalog entities in\nvarious ways.',
            ),
          ),
          annotations: MapStringStringSchema,
          labels: MapStringStringSchema,
          description: v.pipe(
            v.string(),
            v.description(
              'A short (typically relatively few words, on one line) description of the\nentity.',
            ),
          ),
          title: v.pipe(
            v.string(),
            v.description(
              'A display name of the entity, to be presented in user interfaces instead\nof the `name` property above, when available.\nThis field is sometimes useful when the `name` is cumbersome or ends up\nbeing perceived as overly technical. The title generally does not have\nas stringent format requirements on it, so it may contain special\ncharacters and be more explanatory. Do keep it very short though, and\navoid situations where a title can be confused with the name of another\nentity, or where two entities share a title.\nNote that this is only for display purposes, and may be ignored by some\nparts of the code. Entity references still always make use of the `name`\nproperty, not the title.',
            ),
          ),
          namespace: v.pipe(v.string(), v.description('The namespace that the entity belongs to.')),
          name: v.pipe(
            v.string(),
            v.description(
              'The name of the entity.\nMust be unique within the catalog at any given point in time, for any\ngiven namespace + kind pair. This value is part of the technical\nidentifier of the entity, and as such it will appear in URLs, database\ntables, entity references, and similar. It is subject to restrictions\nregarding what characters are allowed.\nIf you want to use a different, more human readable string with fewer\nrestrictions on it in user interfaces, see the `title` field below.',
            ),
          ),
          etag: v.pipe(
            v.string(),
            v.description(
              'An opaque string that changes for each update operation to any part of\nthe entity, including metadata.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, and the server will then reject the\noperation if it does not match the current stored value.',
            ),
          ),
          uid: v.pipe(
            v.string(),
            v.description(
              'A globally unique ID for the entity.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, but the server is free to reject requests\nthat do so in such a way that it breaks semantics.',
            ),
          ),
        }),
      ),
      v.description('Metadata fields common to all versions/kinds of entity.'),
    ),
  ]),
  v.metadata({ ref: 'RecursivePartialEntityMeta' }),
)

export type RecursivePartialEntityMeta = v.InferOutput<typeof RecursivePartialEntityMetaSchema>

export const RecursivePartialEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        apiVersion: v.pipe(
          v.string(),
          v.description(
            'The version of specification format for this particular entity that\nthis is written against.',
          ),
        ),
        kind: v.pipe(v.string(), v.description('The high level entity type being described.')),
        metadata: RecursivePartialEntityMetaSchema,
        spec: JsonObjectSchema,
        relations: v.pipe(
          v.array(RecursivePartialEntityRelationSchema),
          v.description('The relations that this entity has with other entities.'),
        ),
      }),
    ),
    v.description('Makes all keys of an entire hierarchy optional.'),
  ),
  v.metadata({ ref: 'RecursivePartialEntity' }),
)

export type RecursivePartialEntity = v.InferOutput<typeof RecursivePartialEntitySchema>

export const AnalyzeLocationEntityFieldSchema = v.pipe(
  v.strictObject({
    description: v.pipe(
      v.string(),
      v.description(
        'A text to show to the user to inform about the choices made. Like, it could say\n"Found a CODEOWNERS file that covers this target, so we suggest leaving this\nfield empty; which would currently make it owned by X" where X is taken from the\ncodeowners file.',
      ),
    ),
    value: v.union([v.string(), v.null()]),
    state: v.pipe(
      v.picklist(['analysisSuggestedValue', 'analysisSuggestedNoValue', 'needsUserInput']),
      v.description('The outcome of the analysis for this particular field'),
    ),
    field: v.pipe(
      v.string(),
      v.description(
        'e.g. "spec.owner"? The frontend needs to know how to "inject" the field into the\nentity again if the user wants to change it',
      ),
    ),
  }),
  v.metadata({ ref: 'AnalyzeLocationEntityField' }),
)

export type AnalyzeLocationEntityField = v.InferOutput<typeof AnalyzeLocationEntityFieldSchema>

export const AnalyzeLocationGenerateEntitySchema = v.pipe(
  v.pipe(
    v.strictObject({
      fields: v.array(AnalyzeLocationEntityFieldSchema),
      entity: RecursivePartialEntitySchema,
    }),
    v.description(
      "This is some form of representation of what the analyzer could deduce.\nWe should probably have a chat about how this can best be conveyed to\nthe frontend. It'll probably contain a (possibly incomplete) entity, plus\nenough info for the frontend to know what form data to show to the user\nfor overriding/completing the info.",
    ),
  ),
  v.metadata({ ref: 'AnalyzeLocationGenerateEntity' }),
)

export type AnalyzeLocationGenerateEntity = v.InferOutput<
  typeof AnalyzeLocationGenerateEntitySchema
>

export const AnalyzeLocationResponseSchema = v.pipe(
  v.strictObject({
    generateEntities: v.array(AnalyzeLocationGenerateEntitySchema),
    existingEntityFiles: v.array(AnalyzeLocationExistingEntitySchema),
  }),
  v.metadata({ ref: 'AnalyzeLocationResponse' }),
)

export type AnalyzeLocationResponse = v.InferOutput<typeof AnalyzeLocationResponseSchema>

export const LocationInputSchema = v.pipe(
  v.strictObject({ type: v.string(), target: v.string() }),
  v.metadata({ ref: 'LocationInput' }),
)

export type LocationInput = v.InferOutput<typeof LocationInputSchema>

export const EntitiesQueryResponseSchema = v.pipe(
  v.strictObject({
    items: v.pipe(
      v.array(EntitySchema),
      v.description('The list of entities paginated by a specific filter.'),
    ),
    totalItems: v.number(),
    pageInfo: v.partial(
      v.object({
        nextCursor: v.pipe(v.string(), v.description('The cursor for the next batch of entities.')),
        prevCursor: v.pipe(
          v.string(),
          v.description('The cursor for the previous batch of entities.'),
        ),
      }),
    ),
  }),
  v.metadata({ ref: 'EntitiesQueryResponse' }),
)

export type EntitiesQueryResponse = v.InferOutput<typeof EntitiesQueryResponseSchema>

export const KindParamsSchema = resolver(v.string())
export const NamespaceParamsSchema = resolver(v.string())
export const NameParamsSchema = resolver(v.string())
export const UidParamsSchema = resolver(v.string())
export const CursorParamsSchema = resolver(v.pipe(v.string(), v.minCodePoints(1)))
export const AfterParamsSchema = resolver(v.pipe(v.string(), v.minCodePoints(1)))
export const FieldsParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const FilterParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const OffsetParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(0),
  ),
)
export const LimitParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 0 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(0),
  ),
)
export const OrderFieldParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.pipe(v.string(), v.description('A two-item tuple of [field, order].'))),
  ),
)
export const TotalItemsParamsSchema = resolver(v.picklist(['include', 'exclude']))

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
