import { t } from 'elysia'

export const ErrorSchema = t.Object(
  {
    error: t.Object({
      name: t.String(),
      message: t.String(),
      stack: t.Optional(t.String()),
      code: t.Optional(t.String()),
    }),
    request: t.Optional(t.Object({ method: t.String(), url: t.String() })),
    response: t.Object({ statusCode: t.Number() }),
  },
  { additionalProperties: t.Unknown() },
)

export const JsonObjectSchema = t.Record(t.String(), t.Unknown(), {
  description: 'A type representing all allowed JSON object values.',
})

export const MapStringStringSchema = t.Record(t.String(), t.String(), {
  description: 'Construct a type with a set of properties K of type T',
})

export const EntityLinkSchema = t.Object(
  {
    type: t.Optional(
      t.String({ description: 'An optional value to categorize links into specific groups' }),
    ),
    icon: t.Optional(
      t.String({ description: 'An optional semantic key that represents a visual icon.' }),
    ),
    title: t.Optional(t.String({ description: 'An optional descriptive title for the link.' })),
    url: t.String({ description: 'The url to the external site, document, etc.' }),
  },
  {
    additionalProperties: false,
    description: 'A link to external information that is related to the entity.',
  },
)

export const EntityMetaSchema = t.Object(
  {
    links: t.Optional(
      t.Array(EntityLinkSchema, {
        description: 'A list of external hyperlinks related to the entity.',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of single-valued strings, to for example classify catalog entities in\nvarious ways.',
      }),
    ),
    annotations: t.Optional(MapStringStringSchema),
    labels: t.Optional(MapStringStringSchema),
    description: t.Optional(
      t.String({
        description:
          'A short (typically relatively few words, on one line) description of the\nentity.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'A display name of the entity, to be presented in user interfaces instead\nof the `name` property above, when available.\nThis field is sometimes useful when the `name` is cumbersome or ends up\nbeing perceived as overly technical. The title generally does not have\nas stringent format requirements on it, so it may contain special\ncharacters and be more explanatory. Do keep it very short though, and\navoid situations where a title can be confused with the name of another\nentity, or where two entities share a title.\nNote that this is only for display purposes, and may be ignored by some\nparts of the code. Entity references still always make use of the `name`\nproperty, not the title.',
      }),
    ),
    namespace: t.Optional(t.String({ description: 'The namespace that the entity belongs to.' })),
    name: t.String({
      description:
        'The name of the entity.\nMust be unique within the catalog at any given point in time, for any\ngiven namespace + kind pair. This value is part of the technical\nidentifier of the entity, and as such it will appear in URLs, database\ntables, entity references, and similar. It is subject to restrictions\nregarding what characters are allowed.\nIf you want to use a different, more human readable string with fewer\nrestrictions on it in user interfaces, see the `title` field below.',
    }),
    etag: t.Optional(
      t.String({
        description:
          'An opaque string that changes for each update operation to any part of\nthe entity, including metadata.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, and the server will then reject the\noperation if it does not match the current stored value.',
      }),
    ),
    uid: t.Optional(
      t.String({
        description:
          'A globally unique ID for the entity.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, but the server is free to reject requests\nthat do so in such a way that it breaks semantics.',
      }),
    ),
  },
  {
    additionalProperties: t.Unknown(),
    description: 'Metadata fields common to all versions/kinds of entity.',
  },
)

export const EntityRelationSchema = t.Object(
  {
    targetRef: t.String({ description: 'The entity ref of the target of this relation.' }),
    type: t.String({ description: 'The type of the relation.' }),
  },
  {
    additionalProperties: false,
    description: 'A relation of a specific type to another entity in the catalog.',
  },
)

export const EntitySchema = t.Object(
  {
    relations: t.Optional(
      t.Array(EntityRelationSchema, {
        description: 'The relations that this entity has with other entities.',
      }),
    ),
    spec: t.Optional(JsonObjectSchema),
    metadata: EntityMetaSchema,
    kind: t.String({ description: 'The high level entity type being described.' }),
    apiVersion: t.String({
      description:
        'The version of specification format for this particular entity that\nthis is written against.',
    }),
  },
  { description: "The parts of the format that's common to all versions/kinds of entity." },
)

export const NullableEntitySchema = t.Union([
  t.Object(
    {
      relations: t.Optional(
        t.Array(EntityRelationSchema, {
          description: 'The relations that this entity has with other entities.',
        }),
      ),
      spec: t.Optional(JsonObjectSchema),
      metadata: EntityMetaSchema,
      kind: t.String({ description: 'The high level entity type being described.' }),
      apiVersion: t.String({
        description:
          'The version of specification format for this particular entity that\nthis is written against.',
      }),
    },
    { description: "The parts of the format that's common to all versions/kinds of entity." },
  ),
  t.Null(),
])

export const EntityAncestryResponseSchema = t.Object(
  {
    items: t.Array(t.Object({ parentEntityRefs: t.Array(t.String()), entity: EntitySchema })),
    rootEntityRef: t.String(),
  },
  { additionalProperties: false },
)

export const EntitiesBatchResponseSchema = t.Object(
  {
    items: t.Array(NullableEntitySchema, {
      description:
        'The list of entities, in the same order as the refs in the request. Entries\nthat are null signify that no entity existed with that ref.',
    }),
  },
  { additionalProperties: false },
)

export const EntityFacetSchema = t.Object(
  { value: t.String(), count: t.Number() },
  { additionalProperties: false },
)

export const EntityFacetsResponseSchema = t.Object(
  { facets: t.Record(t.String(), t.Array(EntityFacetSchema)) },
  { additionalProperties: false },
)

export const LocationSchema = t.Object(
  {
    target: t.String(),
    type: t.String(),
    id: t.String(),
    entityRef: t.String({
      description:
        'The entity ref of the corresponding Location kind entity, e.g. location:default/generated-<sha1hex>.',
    }),
  },
  { additionalProperties: false, description: 'Entity location for a specific entity.' },
)

export const LocationSpecSchema = t.Object(
  { target: t.String(), type: t.String() },
  { additionalProperties: false, description: 'Holds the entity location information.' },
)

export const LocationsQueryResponseSchema = t.Object(
  {
    items: t.Array(LocationSchema, {
      description: 'The list of locations paginated by a specific query.',
    }),
    totalItems: t.Number(),
    pageInfo: t.Object({
      nextCursor: t.Optional(
        t.String({ description: 'The cursor for the next batch of locations.' }),
      ),
    }),
  },
  { additionalProperties: false },
)

export const AnalyzeLocationExistingEntitySchema = t.Object(
  { entity: EntitySchema, isRegistered: t.Boolean(), location: LocationSpecSchema },
  {
    additionalProperties: false,
    description:
      "If the folder pointed to already contained catalog info yaml files, they are\nread and emitted like this so that the frontend can inform the user that it\nlocated them and can make sure to register them as well if they weren't\nalready",
  },
)

export const RecursivePartialEntityRelationSchema = t.Object(
  {
    targetRef: t.Optional(
      t.String({ description: 'The entity ref of the target of this relation.' }),
    ),
    type: t.Optional(t.String({ description: 'The type of the relation.' })),
  },
  {
    additionalProperties: false,
    description: 'A relation of a specific type to another entity in the catalog.',
  },
)

export const RecursivePartialEntityMetaSchema = t.Intersect([
  JsonObjectSchema,
  t.Object(
    {
      links: t.Optional(
        t.Array(EntityLinkSchema, {
          description: 'A list of external hyperlinks related to the entity.',
        }),
      ),
      tags: t.Optional(
        t.Array(t.String(), {
          description:
            'A list of single-valued strings, to for example classify catalog entities in\nvarious ways.',
        }),
      ),
      annotations: t.Optional(MapStringStringSchema),
      labels: t.Optional(MapStringStringSchema),
      description: t.Optional(
        t.String({
          description:
            'A short (typically relatively few words, on one line) description of the\nentity.',
        }),
      ),
      title: t.Optional(
        t.String({
          description:
            'A display name of the entity, to be presented in user interfaces instead\nof the `name` property above, when available.\nThis field is sometimes useful when the `name` is cumbersome or ends up\nbeing perceived as overly technical. The title generally does not have\nas stringent format requirements on it, so it may contain special\ncharacters and be more explanatory. Do keep it very short though, and\navoid situations where a title can be confused with the name of another\nentity, or where two entities share a title.\nNote that this is only for display purposes, and may be ignored by some\nparts of the code. Entity references still always make use of the `name`\nproperty, not the title.',
        }),
      ),
      namespace: t.Optional(t.String({ description: 'The namespace that the entity belongs to.' })),
      name: t.Optional(
        t.String({
          description:
            'The name of the entity.\nMust be unique within the catalog at any given point in time, for any\ngiven namespace + kind pair. This value is part of the technical\nidentifier of the entity, and as such it will appear in URLs, database\ntables, entity references, and similar. It is subject to restrictions\nregarding what characters are allowed.\nIf you want to use a different, more human readable string with fewer\nrestrictions on it in user interfaces, see the `title` field below.',
        }),
      ),
      etag: t.Optional(
        t.String({
          description:
            'An opaque string that changes for each update operation to any part of\nthe entity, including metadata.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, and the server will then reject the\noperation if it does not match the current stored value.',
        }),
      ),
      uid: t.Optional(
        t.String({
          description:
            'A globally unique ID for the entity.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, but the server is free to reject requests\nthat do so in such a way that it breaks semantics.',
        }),
      ),
    },
    { description: 'Metadata fields common to all versions/kinds of entity.' },
  ),
])

export const RecursivePartialEntitySchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'The version of specification format for this particular entity that\nthis is written against.',
      }),
    ),
    kind: t.Optional(t.String({ description: 'The high level entity type being described.' })),
    metadata: t.Optional(RecursivePartialEntityMetaSchema),
    spec: t.Optional(JsonObjectSchema),
    relations: t.Optional(
      t.Array(RecursivePartialEntityRelationSchema, {
        description: 'The relations that this entity has with other entities.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Makes all keys of an entire hierarchy optional.' },
)

export const AnalyzeLocationEntityFieldSchema = t.Object(
  {
    description: t.String({
      description:
        'A text to show to the user to inform about the choices made. Like, it could say\n"Found a CODEOWNERS file that covers this target, so we suggest leaving this\nfield empty; which would currently make it owned by X" where X is taken from the\ncodeowners file.',
    }),
    value: t.Union([t.String(), t.Null()]),
    state: t.UnionEnum(['analysisSuggestedValue', 'analysisSuggestedNoValue', 'needsUserInput'], {
      description: 'The outcome of the analysis for this particular field',
      default: undefined,
    }),
    field: t.String({
      description:
        'e.g. "spec.owner"? The frontend needs to know how to "inject" the field into the\nentity again if the user wants to change it',
    }),
  },
  { additionalProperties: false },
)

export const AnalyzeLocationGenerateEntitySchema = t.Object(
  { fields: t.Array(AnalyzeLocationEntityFieldSchema), entity: RecursivePartialEntitySchema },
  {
    additionalProperties: false,
    description:
      "This is some form of representation of what the analyzer could deduce.\nWe should probably have a chat about how this can best be conveyed to\nthe frontend. It'll probably contain a (possibly incomplete) entity, plus\nenough info for the frontend to know what form data to show to the user\nfor overriding/completing the info.",
  },
)

export const AnalyzeLocationResponseSchema = t.Object(
  {
    generateEntities: t.Array(AnalyzeLocationGenerateEntitySchema),
    existingEntityFiles: t.Array(AnalyzeLocationExistingEntitySchema),
  },
  { additionalProperties: false },
)

export const LocationInputSchema = t.Object(
  { type: t.String(), target: t.String() },
  { additionalProperties: false },
)

export const EntitiesQueryResponseSchema = t.Object(
  {
    items: t.Array(EntitySchema, {
      description: 'The list of entities paginated by a specific filter.',
    }),
    totalItems: t.Number(),
    pageInfo: t.Object({
      nextCursor: t.Optional(
        t.String({ description: 'The cursor for the next batch of entities.' }),
      ),
      prevCursor: t.Optional(
        t.String({ description: 'The cursor for the previous batch of entities.' }),
      ),
    }),
  },
  { additionalProperties: false },
)
