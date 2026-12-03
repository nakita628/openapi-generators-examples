import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorSchema = z
  .looseObject({
    error: z.object({
      name: z.string(),
      message: z.string(),
      stack: z.string().exactOptional(),
      code: z.string().exactOptional(),
    }),
    request: z.object({ method: z.string(), url: z.string() }).exactOptional(),
    response: z.object({ statusCode: z.number() }),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['error', 'request', 'response'].includes(key) || z.any().safeParse(value).success,
    ),
  )

export type Error = z.infer<typeof ErrorSchema>

export const JsonObjectSchema = z
  .looseObject({})
  .refine((val) => Object.values(val).every((value) => z.any().safeParse(value).success))
  .meta({ description: 'A type representing all allowed JSON object values.' })

export type JsonObject = z.infer<typeof JsonObjectSchema>

export const MapStringStringSchema = z
  .looseObject({})
  .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
  .meta({ description: 'Construct a type with a set of properties K of type T' })

export type MapStringString = z.infer<typeof MapStringStringSchema>

export const EntityLinkSchema = z
  .strictObject({
    type: z
      .string()
      .meta({ description: 'An optional value to categorize links into specific groups' })
      .exactOptional(),
    icon: z
      .string()
      .meta({ description: 'An optional semantic key that represents a visual icon.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'An optional descriptive title for the link.' })
      .exactOptional(),
    url: z.string().meta({ description: 'The url to the external site, document, etc.' }),
  })
  .meta({ description: 'A link to external information that is related to the entity.' })

export type EntityLink = z.infer<typeof EntityLinkSchema>

export const EntityMetaSchema = z
  .looseObject({
    links: z
      .array(EntityLinkSchema)
      .meta({ description: 'A list of external hyperlinks related to the entity.' })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'A list of single-valued strings, to for example classify catalog entities in\nvarious ways.',
      })
      .exactOptional(),
    annotations: MapStringStringSchema.exactOptional(),
    labels: MapStringStringSchema.exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A short (typically relatively few words, on one line) description of the\nentity.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'A display name of the entity, to be presented in user interfaces instead\nof the `name` property above, when available.\nThis field is sometimes useful when the `name` is cumbersome or ends up\nbeing perceived as overly technical. The title generally does not have\nas stringent format requirements on it, so it may contain special\ncharacters and be more explanatory. Do keep it very short though, and\navoid situations where a title can be confused with the name of another\nentity, or where two entities share a title.\nNote that this is only for display purposes, and may be ignored by some\nparts of the code. Entity references still always make use of the `name`\nproperty, not the title.',
      })
      .exactOptional(),
    namespace: z
      .string()
      .meta({ description: 'The namespace that the entity belongs to.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name of the entity.\nMust be unique within the catalog at any given point in time, for any\ngiven namespace + kind pair. This value is part of the technical\nidentifier of the entity, and as such it will appear in URLs, database\ntables, entity references, and similar. It is subject to restrictions\nregarding what characters are allowed.\nIf you want to use a different, more human readable string with fewer\nrestrictions on it in user interfaces, see the `title` field below.',
      }),
    etag: z
      .string()
      .meta({
        description:
          'An opaque string that changes for each update operation to any part of\nthe entity, including metadata.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, and the server will then reject the\noperation if it does not match the current stored value.',
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'A globally unique ID for the entity.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, but the server is free to reject requests\nthat do so in such a way that it breaks semantics.',
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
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
        ].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({ description: 'Metadata fields common to all versions/kinds of entity.' })

export type EntityMeta = z.infer<typeof EntityMetaSchema>

export const EntityRelationSchema = z
  .strictObject({
    targetRef: z.string().meta({ description: 'The entity ref of the target of this relation.' }),
    type: z.string().meta({ description: 'The type of the relation.' }),
  })
  .meta({ description: 'A relation of a specific type to another entity in the catalog.' })

export type EntityRelation = z.infer<typeof EntityRelationSchema>

export const EntitySchema = z
  .object({
    relations: z
      .array(EntityRelationSchema)
      .meta({ description: 'The relations that this entity has with other entities.' })
      .exactOptional(),
    spec: JsonObjectSchema.exactOptional(),
    metadata: EntityMetaSchema,
    kind: z.string().meta({ description: 'The high level entity type being described.' }),
    apiVersion: z
      .string()
      .meta({
        description:
          'The version of specification format for this particular entity that\nthis is written against.',
      }),
  })
  .meta({ description: "The parts of the format that's common to all versions/kinds of entity." })

export type Entity = z.infer<typeof EntitySchema>

export const NullableEntitySchema = z.union([
  z
    .object({
      relations: z
        .array(EntityRelationSchema)
        .meta({ description: 'The relations that this entity has with other entities.' })
        .exactOptional(),
      spec: JsonObjectSchema.exactOptional(),
      metadata: EntityMetaSchema,
      kind: z.string().meta({ description: 'The high level entity type being described.' }),
      apiVersion: z
        .string()
        .meta({
          description:
            'The version of specification format for this particular entity that\nthis is written against.',
        }),
    })
    .meta({
      description: "The parts of the format that's common to all versions/kinds of entity.",
    }),
  z.null(),
])

export type NullableEntity = z.infer<typeof NullableEntitySchema>

export const EntityAncestryResponseSchema = z.strictObject({
  items: z.array(z.object({ parentEntityRefs: z.array(z.string()), entity: EntitySchema })),
  rootEntityRef: z.string(),
})

export type EntityAncestryResponse = z.infer<typeof EntityAncestryResponseSchema>

export const EntitiesBatchResponseSchema = z.strictObject({
  items: z
    .array(NullableEntitySchema)
    .meta({
      description:
        'The list of entities, in the same order as the refs in the request. Entries\nthat are null signify that no entity existed with that ref.',
    }),
})

export type EntitiesBatchResponse = z.infer<typeof EntitiesBatchResponseSchema>

export const EntityFacetSchema = z.strictObject({ value: z.string(), count: z.number() })

export type EntityFacet = z.infer<typeof EntityFacetSchema>

export const EntityFacetsResponseSchema = z.strictObject({
  facets: z.record(z.string(), z.array(EntityFacetSchema)),
})

export type EntityFacetsResponse = z.infer<typeof EntityFacetsResponseSchema>

export const LocationSchema = z
  .strictObject({
    target: z.string(),
    type: z.string(),
    id: z.string(),
    entityRef: z
      .string()
      .meta({
        description:
          'The entity ref of the corresponding Location kind entity, e.g. location:default/generated-<sha1hex>.',
      }),
  })
  .meta({ description: 'Entity location for a specific entity.' })

export type Location = z.infer<typeof LocationSchema>

export const LocationSpecSchema = z
  .strictObject({ target: z.string(), type: z.string() })
  .meta({ description: 'Holds the entity location information.' })

export type LocationSpec = z.infer<typeof LocationSpecSchema>

export const LocationsQueryResponseSchema = z.strictObject({
  items: z
    .array(LocationSchema)
    .meta({ description: 'The list of locations paginated by a specific query.' }),
  totalItems: z.number(),
  pageInfo: z.object({
    nextCursor: z
      .string()
      .meta({ description: 'The cursor for the next batch of locations.' })
      .exactOptional(),
  }),
})

export type LocationsQueryResponse = z.infer<typeof LocationsQueryResponseSchema>

export const AnalyzeLocationExistingEntitySchema = z
  .strictObject({ entity: EntitySchema, isRegistered: z.boolean(), location: LocationSpecSchema })
  .meta({
    description:
      "If the folder pointed to already contained catalog info yaml files, they are\nread and emitted like this so that the frontend can inform the user that it\nlocated them and can make sure to register them as well if they weren't\nalready",
  })

export type AnalyzeLocationExistingEntity = z.infer<typeof AnalyzeLocationExistingEntitySchema>

export const RecursivePartialEntityRelationSchema = z
  .strictObject({
    targetRef: z
      .string()
      .meta({ description: 'The entity ref of the target of this relation.' })
      .exactOptional(),
    type: z.string().meta({ description: 'The type of the relation.' }).exactOptional(),
  })
  .meta({ description: 'A relation of a specific type to another entity in the catalog.' })

export type RecursivePartialEntityRelation = z.infer<typeof RecursivePartialEntityRelationSchema>

export const RecursivePartialEntityMetaSchema = z.intersection(
  JsonObjectSchema,
  z
    .object({
      links: z
        .array(EntityLinkSchema)
        .meta({ description: 'A list of external hyperlinks related to the entity.' })
        .exactOptional(),
      tags: z
        .array(z.string())
        .meta({
          description:
            'A list of single-valued strings, to for example classify catalog entities in\nvarious ways.',
        })
        .exactOptional(),
      annotations: MapStringStringSchema.exactOptional(),
      labels: MapStringStringSchema.exactOptional(),
      description: z
        .string()
        .meta({
          description:
            'A short (typically relatively few words, on one line) description of the\nentity.',
        })
        .exactOptional(),
      title: z
        .string()
        .meta({
          description:
            'A display name of the entity, to be presented in user interfaces instead\nof the `name` property above, when available.\nThis field is sometimes useful when the `name` is cumbersome or ends up\nbeing perceived as overly technical. The title generally does not have\nas stringent format requirements on it, so it may contain special\ncharacters and be more explanatory. Do keep it very short though, and\navoid situations where a title can be confused with the name of another\nentity, or where two entities share a title.\nNote that this is only for display purposes, and may be ignored by some\nparts of the code. Entity references still always make use of the `name`\nproperty, not the title.',
        })
        .exactOptional(),
      namespace: z
        .string()
        .meta({ description: 'The namespace that the entity belongs to.' })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name of the entity.\nMust be unique within the catalog at any given point in time, for any\ngiven namespace + kind pair. This value is part of the technical\nidentifier of the entity, and as such it will appear in URLs, database\ntables, entity references, and similar. It is subject to restrictions\nregarding what characters are allowed.\nIf you want to use a different, more human readable string with fewer\nrestrictions on it in user interfaces, see the `title` field below.',
        })
        .exactOptional(),
      etag: z
        .string()
        .meta({
          description:
            'An opaque string that changes for each update operation to any part of\nthe entity, including metadata.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, and the server will then reject the\noperation if it does not match the current stored value.',
        })
        .exactOptional(),
      uid: z
        .string()
        .meta({
          description:
            'A globally unique ID for the entity.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, but the server is free to reject requests\nthat do so in such a way that it breaks semantics.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Metadata fields common to all versions/kinds of entity.' }),
)

export type RecursivePartialEntityMeta = z.infer<typeof RecursivePartialEntityMetaSchema>

export const RecursivePartialEntitySchema = z
  .strictObject({
    apiVersion: z
      .string()
      .meta({
        description:
          'The version of specification format for this particular entity that\nthis is written against.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({ description: 'The high level entity type being described.' })
      .exactOptional(),
    metadata: RecursivePartialEntityMetaSchema.exactOptional(),
    spec: JsonObjectSchema.exactOptional(),
    relations: z
      .array(RecursivePartialEntityRelationSchema)
      .meta({ description: 'The relations that this entity has with other entities.' })
      .exactOptional(),
  })
  .meta({ description: 'Makes all keys of an entire hierarchy optional.' })

export type RecursivePartialEntity = z.infer<typeof RecursivePartialEntitySchema>

export const AnalyzeLocationEntityFieldSchema = z.strictObject({
  description: z
    .string()
    .meta({
      description:
        'A text to show to the user to inform about the choices made. Like, it could say\n"Found a CODEOWNERS file that covers this target, so we suggest leaving this\nfield empty; which would currently make it owned by X" where X is taken from the\ncodeowners file.',
    }),
  value: z.xor([z.string(), z.null()]),
  state: z
    .enum(['analysisSuggestedValue', 'analysisSuggestedNoValue', 'needsUserInput'])
    .meta({ description: 'The outcome of the analysis for this particular field' }),
  field: z
    .string()
    .meta({
      description:
        'e.g. "spec.owner"? The frontend needs to know how to "inject" the field into the\nentity again if the user wants to change it',
    }),
})

export type AnalyzeLocationEntityField = z.infer<typeof AnalyzeLocationEntityFieldSchema>

export const AnalyzeLocationGenerateEntitySchema = z
  .strictObject({
    fields: z.array(AnalyzeLocationEntityFieldSchema),
    entity: RecursivePartialEntitySchema,
  })
  .meta({
    description:
      "This is some form of representation of what the analyzer could deduce.\nWe should probably have a chat about how this can best be conveyed to\nthe frontend. It'll probably contain a (possibly incomplete) entity, plus\nenough info for the frontend to know what form data to show to the user\nfor overriding/completing the info.",
  })

export type AnalyzeLocationGenerateEntity = z.infer<typeof AnalyzeLocationGenerateEntitySchema>

export const AnalyzeLocationResponseSchema = z.strictObject({
  generateEntities: z.array(AnalyzeLocationGenerateEntitySchema),
  existingEntityFiles: z.array(AnalyzeLocationExistingEntitySchema),
})

export type AnalyzeLocationResponse = z.infer<typeof AnalyzeLocationResponseSchema>

export const LocationInputSchema = z.strictObject({ type: z.string(), target: z.string() })

export type LocationInput = z.infer<typeof LocationInputSchema>

export const EntitiesQueryResponseSchema = z.strictObject({
  items: z
    .array(EntitySchema)
    .meta({ description: 'The list of entities paginated by a specific filter.' }),
  totalItems: z.number(),
  pageInfo: z.object({
    nextCursor: z
      .string()
      .meta({ description: 'The cursor for the next batch of entities.' })
      .exactOptional(),
    prevCursor: z
      .string()
      .meta({ description: 'The cursor for the previous batch of entities.' })
      .exactOptional(),
  }),
})

export type EntitiesQueryResponse = z.infer<typeof EntitiesQueryResponseSchema>

export const KindParamsSchema = z.string()
export const NamespaceParamsSchema = z.string()
export const NameParamsSchema = z.string()
export const UidParamsSchema = z.string()
export const CursorParamsSchema = z.string().min(1)
export const AfterParamsSchema = z.string().min(1)
export const FieldsParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z.preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(z.string()),
  ),
)
export const FilterParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const OffsetParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0),
)
export const LimitParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(0),
)
export const OrderFieldParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string().meta({ description: 'A two-item tuple of [field, order].' })),
)
export const TotalItemsParamsSchema = z.enum(['include', 'exclude'])

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json': { schema: ErrorSchema } },
}

export const postRefreshHandler = defineHandler({
  json: z
    .strictObject({
      authorizationToken: z.string().exactOptional(),
      entityRef: z
        .string()
        .meta({ description: 'The reference to a single entity that should be refreshed' }),
    })
    .meta({ description: 'Options for requesting a refresh of entities in the catalog.' }),
})

export const getEntitiesHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    filter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    after: z.string().min(1).exactOptional(),
    order: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(EntitySchema),
})

export const getEntitiesByUidUidHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  response: EntitySchema,
})

export const deleteEntitiesByUidUidHandler = defineHandler({ param: z.object({ uid: z.string() }) })

export const getEntitiesByNameKindNamespaceNameHandler = defineHandler({
  param: z.object({ kind: z.string(), namespace: z.string(), name: z.string() }),
  response: EntitySchema,
})

export const getEntitiesByNameKindNamespaceNameAncestryHandler = defineHandler({
  param: z.object({ kind: z.string(), namespace: z.string(), name: z.string() }),
  response: EntityAncestryResponseSchema,
})

export const postEntitiesByRefsHandler = defineHandler({
  query: z.object({
    filter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  json: z.object({
    entityRefs: z.array(z.string()),
    fields: z.array(z.string()).exactOptional(),
    query: JsonObjectSchema.exactOptional(),
  }),
  response: EntitiesBatchResponseSchema,
})

export const getEntitiesByQueryHandler = defineHandler({
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    orderField: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ description: 'A two-item tuple of [field, order].' })),
      )
      .exactOptional(),
    cursor: z.string().min(1).exactOptional(),
    filter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    totalItems: z.enum(['include', 'exclude']).exactOptional(),
    fullTextFilterTerm: z.string().exactOptional(),
    fullTextFilterFields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: EntitiesQueryResponseSchema,
})

export const postEntitiesByQueryHandler = defineHandler({
  json: z.object({
    cursor: z.string().exactOptional(),
    limit: z.number().exactOptional(),
    offset: z.number().exactOptional(),
    orderBy: z
      .array(z.object({ field: z.string(), order: z.enum(['asc', 'desc']) }))
      .exactOptional(),
    fullTextFilter: z
      .object({ term: z.string().exactOptional(), fields: z.array(z.string()).exactOptional() })
      .exactOptional(),
    fields: z.array(z.string()).exactOptional(),
    totalItems: z
      .enum(['include', 'exclude'])
      .meta({
        description:
          "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
      })
      .exactOptional(),
    query: JsonObjectSchema.exactOptional(),
  }),
  response: EntitiesQueryResponseSchema,
})

export const getEntityFacetsHandler = defineHandler({
  query: z.object({
    facet: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
    filter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: EntityFacetsResponseSchema,
})

export const postEntityFacetsHandler = defineHandler({
  json: z.object({ facets: z.array(z.string()), query: JsonObjectSchema.exactOptional() }),
  response: EntityFacetsResponseSchema,
})

export const getLocationsHandler = defineHandler({
  response: z.array(z.object({ data: LocationSchema })),
})

export const postLocationsHandler = defineHandler({
  query: z.object({
    dryRun: z.string().exactOptional(),
    onConflict: z.enum(['refresh', 'reject']).exactOptional(),
  }),
  json: z.object({ target: z.string(), type: z.string() }),
  response: z.object({
    exists: z.boolean().exactOptional(),
    entities: z.array(EntitySchema),
    location: LocationSchema,
  }),
})

export const postLocationsByQueryHandler = defineHandler({
  json: z.object({
    cursor: z.string().exactOptional(),
    limit: z.number().exactOptional(),
    query: JsonObjectSchema.exactOptional(),
  }),
  response: LocationsQueryResponseSchema,
})

export const getLocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: LocationSchema,
})

export const putLocationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: LocationInputSchema,
  response: LocationSchema,
})

export const deleteLocationsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getLocationsByEntityKindNamespaceNameHandler = defineHandler({
  param: z.object({ kind: z.string(), namespace: z.string(), name: z.string() }),
  response: LocationSchema,
})

export const postAnalyzeLocationHandler = defineHandler({
  json: z.object({ catalogFileName: z.string().exactOptional(), location: LocationInputSchema }),
  response: AnalyzeLocationResponseSchema,
})

export const postValidateEntityHandler = defineHandler({
  json: z.object({ location: z.string(), entity: z.record(z.string(), z.any()) }),
})
