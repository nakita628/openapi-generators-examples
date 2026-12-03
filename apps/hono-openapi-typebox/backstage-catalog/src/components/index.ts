import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const ErrorSchema = Type.Object(
  {
    error: Type.Object({
      name: Type.String(),
      message: Type.String(),
      stack: Type.Optional(Type.String()),
      code: Type.Optional(Type.String()),
    }),
    request: Type.Optional(Type.Object({ method: Type.String(), url: Type.String() })),
    response: Type.Object({ statusCode: Type.Number() }),
  },
  { ref: 'Error', additionalProperties: Type.Any() },
)

export type Error = Static<typeof ErrorSchema>

export const JsonObjectSchema = Type.Object(
  {},
  {
    ref: 'JsonObject',
    additionalProperties: Type.Any(),
    description: 'A type representing all allowed JSON object values.',
  },
)

export type JsonObject = Static<typeof JsonObjectSchema>

export const MapStringStringSchema = Type.Object(
  {},
  {
    ref: 'MapStringString',
    additionalProperties: Type.String(),
    description: 'Construct a type with a set of properties K of type T',
  },
)

export type MapStringString = Static<typeof MapStringStringSchema>

export const EntityLinkSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({ description: 'An optional value to categorize links into specific groups' }),
    ),
    icon: Type.Optional(
      Type.String({ description: 'An optional semantic key that represents a visual icon.' }),
    ),
    title: Type.Optional(
      Type.String({ description: 'An optional descriptive title for the link.' }),
    ),
    url: Type.String({ description: 'The url to the external site, document, etc.' }),
  },
  {
    ref: 'EntityLink',
    additionalProperties: false,
    description: 'A link to external information that is related to the entity.',
  },
)

export type EntityLink = Static<typeof EntityLinkSchema>

export const EntityMetaSchema = Type.Object(
  {
    links: Type.Optional(
      Type.Array(EntityLinkSchema, {
        description: 'A list of external hyperlinks related to the entity.',
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of single-valued strings, to for example classify catalog entities in\nvarious ways.',
      }),
    ),
    annotations: Type.Optional(MapStringStringSchema),
    labels: Type.Optional(MapStringStringSchema),
    description: Type.Optional(
      Type.String({
        description:
          'A short (typically relatively few words, on one line) description of the\nentity.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'A display name of the entity, to be presented in user interfaces instead\nof the `name` property above, when available.\nThis field is sometimes useful when the `name` is cumbersome or ends up\nbeing perceived as overly technical. The title generally does not have\nas stringent format requirements on it, so it may contain special\ncharacters and be more explanatory. Do keep it very short though, and\navoid situations where a title can be confused with the name of another\nentity, or where two entities share a title.\nNote that this is only for display purposes, and may be ignored by some\nparts of the code. Entity references still always make use of the `name`\nproperty, not the title.',
      }),
    ),
    namespace: Type.Optional(
      Type.String({ description: 'The namespace that the entity belongs to.' }),
    ),
    name: Type.String({
      description:
        'The name of the entity.\nMust be unique within the catalog at any given point in time, for any\ngiven namespace + kind pair. This value is part of the technical\nidentifier of the entity, and as such it will appear in URLs, database\ntables, entity references, and similar. It is subject to restrictions\nregarding what characters are allowed.\nIf you want to use a different, more human readable string with fewer\nrestrictions on it in user interfaces, see the `title` field below.',
    }),
    etag: Type.Optional(
      Type.String({
        description:
          'An opaque string that changes for each update operation to any part of\nthe entity, including metadata.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, and the server will then reject the\noperation if it does not match the current stored value.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'A globally unique ID for the entity.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, but the server is free to reject requests\nthat do so in such a way that it breaks semantics.',
      }),
    ),
  },
  {
    ref: 'EntityMeta',
    additionalProperties: Type.Any(),
    description: 'Metadata fields common to all versions/kinds of entity.',
  },
)

export type EntityMeta = Static<typeof EntityMetaSchema>

export const EntityRelationSchema = Type.Object(
  {
    targetRef: Type.String({ description: 'The entity ref of the target of this relation.' }),
    type: Type.String({ description: 'The type of the relation.' }),
  },
  {
    ref: 'EntityRelation',
    additionalProperties: false,
    description: 'A relation of a specific type to another entity in the catalog.',
  },
)

export type EntityRelation = Static<typeof EntityRelationSchema>

export const EntitySchema = Type.Object(
  {
    relations: Type.Optional(
      Type.Array(EntityRelationSchema, {
        description: 'The relations that this entity has with other entities.',
      }),
    ),
    spec: Type.Optional(JsonObjectSchema),
    metadata: EntityMetaSchema,
    kind: Type.String({ description: 'The high level entity type being described.' }),
    apiVersion: Type.String({
      description:
        'The version of specification format for this particular entity that\nthis is written against.',
    }),
  },
  {
    ref: 'Entity',
    description: "The parts of the format that's common to all versions/kinds of entity.",
  },
)

export type Entity = Static<typeof EntitySchema>

export const NullableEntitySchema = Type.Union(
  [
    Type.Object(
      {
        relations: Type.Optional(
          Type.Array(EntityRelationSchema, {
            description: 'The relations that this entity has with other entities.',
          }),
        ),
        spec: Type.Optional(JsonObjectSchema),
        metadata: EntityMetaSchema,
        kind: Type.String({ description: 'The high level entity type being described.' }),
        apiVersion: Type.String({
          description:
            'The version of specification format for this particular entity that\nthis is written against.',
        }),
      },
      { description: "The parts of the format that's common to all versions/kinds of entity." },
    ),
    Type.Null(),
  ],
  { ref: 'NullableEntity' },
)

export type NullableEntity = Static<typeof NullableEntitySchema>

export const EntityAncestryResponseSchema = Type.Object(
  {
    items: Type.Array(
      Type.Object({ parentEntityRefs: Type.Array(Type.String()), entity: EntitySchema }),
    ),
    rootEntityRef: Type.String(),
  },
  { ref: 'EntityAncestryResponse', additionalProperties: false },
)

export type EntityAncestryResponse = Static<typeof EntityAncestryResponseSchema>

export const EntitiesBatchResponseSchema = Type.Object(
  {
    items: Type.Array(NullableEntitySchema, {
      description:
        'The list of entities, in the same order as the refs in the request. Entries\nthat are null signify that no entity existed with that ref.',
    }),
  },
  { ref: 'EntitiesBatchResponse', additionalProperties: false },
)

export type EntitiesBatchResponse = Static<typeof EntitiesBatchResponseSchema>

export const EntityFacetSchema = Type.Object(
  { value: Type.String(), count: Type.Number() },
  { ref: 'EntityFacet', additionalProperties: false },
)

export type EntityFacet = Static<typeof EntityFacetSchema>

export const EntityFacetsResponseSchema = Type.Object(
  { facets: Type.Record(Type.String(), Type.Array(EntityFacetSchema)) },
  { ref: 'EntityFacetsResponse', additionalProperties: false },
)

export type EntityFacetsResponse = Static<typeof EntityFacetsResponseSchema>

export const LocationSchema = Type.Object(
  {
    target: Type.String(),
    type: Type.String(),
    id: Type.String(),
    entityRef: Type.String({
      description:
        'The entity ref of the corresponding Location kind entity, e.g. location:default/generated-<sha1hex>.',
    }),
  },
  {
    ref: 'Location',
    additionalProperties: false,
    description: 'Entity location for a specific entity.',
  },
)

export type Location = Static<typeof LocationSchema>

export const LocationSpecSchema = Type.Object(
  { target: Type.String(), type: Type.String() },
  {
    ref: 'LocationSpec',
    additionalProperties: false,
    description: 'Holds the entity location information.',
  },
)

export type LocationSpec = Static<typeof LocationSpecSchema>

export const LocationsQueryResponseSchema = Type.Object(
  {
    items: Type.Array(LocationSchema, {
      description: 'The list of locations paginated by a specific query.',
    }),
    totalItems: Type.Number(),
    pageInfo: Type.Object({
      nextCursor: Type.Optional(
        Type.String({ description: 'The cursor for the next batch of locations.' }),
      ),
    }),
  },
  { ref: 'LocationsQueryResponse', additionalProperties: false },
)

export type LocationsQueryResponse = Static<typeof LocationsQueryResponseSchema>

export const AnalyzeLocationExistingEntitySchema = Type.Object(
  { entity: EntitySchema, isRegistered: Type.Boolean(), location: LocationSpecSchema },
  {
    ref: 'AnalyzeLocationExistingEntity',
    additionalProperties: false,
    description:
      "If the folder pointed to already contained catalog info yaml files, they are\nread and emitted like this so that the frontend can inform the user that it\nlocated them and can make sure to register them as well if they weren't\nalready",
  },
)

export type AnalyzeLocationExistingEntity = Static<typeof AnalyzeLocationExistingEntitySchema>

export const RecursivePartialEntityRelationSchema = Type.Object(
  {
    targetRef: Type.Optional(
      Type.String({ description: 'The entity ref of the target of this relation.' }),
    ),
    type: Type.Optional(Type.String({ description: 'The type of the relation.' })),
  },
  {
    ref: 'RecursivePartialEntityRelation',
    additionalProperties: false,
    description: 'A relation of a specific type to another entity in the catalog.',
  },
)

export type RecursivePartialEntityRelation = Static<typeof RecursivePartialEntityRelationSchema>

export const RecursivePartialEntityMetaSchema = Type.Intersect(
  [
    JsonObjectSchema,
    Type.Object(
      {
        links: Type.Optional(
          Type.Array(EntityLinkSchema, {
            description: 'A list of external hyperlinks related to the entity.',
          }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'A list of single-valued strings, to for example classify catalog entities in\nvarious ways.',
          }),
        ),
        annotations: Type.Optional(MapStringStringSchema),
        labels: Type.Optional(MapStringStringSchema),
        description: Type.Optional(
          Type.String({
            description:
              'A short (typically relatively few words, on one line) description of the\nentity.',
          }),
        ),
        title: Type.Optional(
          Type.String({
            description:
              'A display name of the entity, to be presented in user interfaces instead\nof the `name` property above, when available.\nThis field is sometimes useful when the `name` is cumbersome or ends up\nbeing perceived as overly technical. The title generally does not have\nas stringent format requirements on it, so it may contain special\ncharacters and be more explanatory. Do keep it very short though, and\navoid situations where a title can be confused with the name of another\nentity, or where two entities share a title.\nNote that this is only for display purposes, and may be ignored by some\nparts of the code. Entity references still always make use of the `name`\nproperty, not the title.',
          }),
        ),
        namespace: Type.Optional(
          Type.String({ description: 'The namespace that the entity belongs to.' }),
        ),
        name: Type.Optional(
          Type.String({
            description:
              'The name of the entity.\nMust be unique within the catalog at any given point in time, for any\ngiven namespace + kind pair. This value is part of the technical\nidentifier of the entity, and as such it will appear in URLs, database\ntables, entity references, and similar. It is subject to restrictions\nregarding what characters are allowed.\nIf you want to use a different, more human readable string with fewer\nrestrictions on it in user interfaces, see the `title` field below.',
          }),
        ),
        etag: Type.Optional(
          Type.String({
            description:
              'An opaque string that changes for each update operation to any part of\nthe entity, including metadata.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, and the server will then reject the\noperation if it does not match the current stored value.',
          }),
        ),
        uid: Type.Optional(
          Type.String({
            description:
              'A globally unique ID for the entity.\nThis field can not be set by the user at creation time, and the server\nwill reject an attempt to do so. The field will be populated in read\noperations. The field can (optionally) be specified when performing\nupdate or delete operations, but the server is free to reject requests\nthat do so in such a way that it breaks semantics.',
          }),
        ),
      },
      { description: 'Metadata fields common to all versions/kinds of entity.' },
    ),
  ],
  { ref: 'RecursivePartialEntityMeta' },
)

export type RecursivePartialEntityMeta = Static<typeof RecursivePartialEntityMetaSchema>

export const RecursivePartialEntitySchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'The version of specification format for this particular entity that\nthis is written against.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'The high level entity type being described.' }),
    ),
    metadata: Type.Optional(RecursivePartialEntityMetaSchema),
    spec: Type.Optional(JsonObjectSchema),
    relations: Type.Optional(
      Type.Array(RecursivePartialEntityRelationSchema, {
        description: 'The relations that this entity has with other entities.',
      }),
    ),
  },
  {
    ref: 'RecursivePartialEntity',
    additionalProperties: false,
    description: 'Makes all keys of an entire hierarchy optional.',
  },
)

export type RecursivePartialEntity = Static<typeof RecursivePartialEntitySchema>

export const AnalyzeLocationEntityFieldSchema = Type.Object(
  {
    description: Type.String({
      description:
        'A text to show to the user to inform about the choices made. Like, it could say\n"Found a CODEOWNERS file that covers this target, so we suggest leaving this\nfield empty; which would currently make it owned by X" where X is taken from the\ncodeowners file.',
    }),
    value: Type.Union([Type.String(), Type.Null()]),
    state: Type.Union(
      [
        Type.Literal('analysisSuggestedValue'),
        Type.Literal('analysisSuggestedNoValue'),
        Type.Literal('needsUserInput'),
      ],
      { description: 'The outcome of the analysis for this particular field' },
    ),
    field: Type.String({
      description:
        'e.g. "spec.owner"? The frontend needs to know how to "inject" the field into the\nentity again if the user wants to change it',
    }),
  },
  { ref: 'AnalyzeLocationEntityField', additionalProperties: false },
)

export type AnalyzeLocationEntityField = Static<typeof AnalyzeLocationEntityFieldSchema>

export const AnalyzeLocationGenerateEntitySchema = Type.Object(
  { fields: Type.Array(AnalyzeLocationEntityFieldSchema), entity: RecursivePartialEntitySchema },
  {
    ref: 'AnalyzeLocationGenerateEntity',
    additionalProperties: false,
    description:
      "This is some form of representation of what the analyzer could deduce.\nWe should probably have a chat about how this can best be conveyed to\nthe frontend. It'll probably contain a (possibly incomplete) entity, plus\nenough info for the frontend to know what form data to show to the user\nfor overriding/completing the info.",
  },
)

export type AnalyzeLocationGenerateEntity = Static<typeof AnalyzeLocationGenerateEntitySchema>

export const AnalyzeLocationResponseSchema = Type.Object(
  {
    generateEntities: Type.Array(AnalyzeLocationGenerateEntitySchema),
    existingEntityFiles: Type.Array(AnalyzeLocationExistingEntitySchema),
  },
  { ref: 'AnalyzeLocationResponse', additionalProperties: false },
)

export type AnalyzeLocationResponse = Static<typeof AnalyzeLocationResponseSchema>

export const LocationInputSchema = Type.Object(
  { type: Type.String(), target: Type.String() },
  { ref: 'LocationInput', additionalProperties: false },
)

export type LocationInput = Static<typeof LocationInputSchema>

export const EntitiesQueryResponseSchema = Type.Object(
  {
    items: Type.Array(EntitySchema, {
      description: 'The list of entities paginated by a specific filter.',
    }),
    totalItems: Type.Number(),
    pageInfo: Type.Object({
      nextCursor: Type.Optional(
        Type.String({ description: 'The cursor for the next batch of entities.' }),
      ),
      prevCursor: Type.Optional(
        Type.String({ description: 'The cursor for the previous batch of entities.' }),
      ),
    }),
  },
  { ref: 'EntitiesQueryResponse', additionalProperties: false },
)

export type EntitiesQueryResponse = Static<typeof EntitiesQueryResponseSchema>

export const KindParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NamespaceParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UidParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CursorParamsSchema = resolver(toStandardSchemaV1(Type.String({ minLength: 1 })))
export const AfterParamsSchema = resolver(toStandardSchemaV1(Type.String({ minLength: 1 })))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const FilterParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OrderFieldParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.String({ description: 'A two-item tuple of [field, order].' })),
  ),
)
export const TotalItemsParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('include'), Type.Literal('exclude')])),
)

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
