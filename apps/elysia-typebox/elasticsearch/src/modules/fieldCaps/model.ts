import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalFieldCapsFieldCapabilitySchema,
  TypesFieldsSchema,
  TypesIndicesSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesQueryDslQueryContainerSchema,
} from '../../components/schemas'

export const FieldCapsModel = {
  fieldCapsQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_unmapped: t.Optional(t.Boolean({ default: false })),
    filters: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    types: t.Optional(t.Array(t.String())),
    include_empty_fields: t.Optional(t.Boolean({ default: true })),
  }),
  fieldCapsBody: t.Object({
    fields: t.Optional(TypesFieldsSchema),
    index_filter: t.Optional(TypesQueryDslQueryContainerSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
  }),
  fieldCapsResponse200: t.Object({
    indices: TypesIndicesSchema,
    fields: t.Record(t.String(), t.Record(t.String(), GlobalFieldCapsFieldCapabilitySchema)),
  }),
  fieldCaps1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_unmapped: t.Optional(t.Boolean({ default: false })),
    filters: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    types: t.Optional(t.Array(t.String())),
    include_empty_fields: t.Optional(t.Boolean({ default: true })),
  }),
  fieldCaps1Body: t.Object({
    fields: t.Optional(TypesFieldsSchema),
    index_filter: t.Optional(TypesQueryDslQueryContainerSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
  }),
  fieldCaps1Response200: t.Object({
    indices: TypesIndicesSchema,
    fields: t.Record(t.String(), t.Record(t.String(), GlobalFieldCapsFieldCapabilitySchema)),
  }),
  fieldCaps2Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  fieldCaps2Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_unmapped: t.Optional(t.Boolean({ default: false })),
    filters: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    types: t.Optional(t.Array(t.String())),
    include_empty_fields: t.Optional(t.Boolean({ default: true })),
  }),
  fieldCaps2Body: t.Object({
    fields: t.Optional(TypesFieldsSchema),
    index_filter: t.Optional(TypesQueryDslQueryContainerSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
  }),
  fieldCaps2Response200: t.Object({
    indices: TypesIndicesSchema,
    fields: t.Record(t.String(), t.Record(t.String(), GlobalFieldCapsFieldCapabilitySchema)),
  }),
  fieldCaps3Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  fieldCaps3Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    fields: t.Optional(
      t.Union([
        t.String({
          description:
            "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
        }),
        t.Array(
          t.String({
            description:
              "Path to field or array of paths. Some API's support wildcards in the path to select multiple fields.",
          }),
        ),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_unmapped: t.Optional(t.Boolean({ default: false })),
    filters: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    types: t.Optional(t.Array(t.String())),
    include_empty_fields: t.Optional(t.Boolean({ default: true })),
  }),
  fieldCaps3Body: t.Object({
    fields: t.Optional(TypesFieldsSchema),
    index_filter: t.Optional(TypesQueryDslQueryContainerSchema),
    runtime_mappings: t.Optional(TypesMappingRuntimeFieldsSchema),
  }),
  fieldCaps3Response200: t.Object({
    indices: TypesIndicesSchema,
    fields: t.Record(t.String(), t.Record(t.String(), GlobalFieldCapsFieldCapabilitySchema)),
  }),
} as const

export type FieldCapsModel = {
  [k in keyof typeof FieldCapsModel]: UnwrapSchema<(typeof FieldCapsModel)[k]>
}
