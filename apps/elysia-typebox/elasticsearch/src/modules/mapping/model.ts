import { t, type UnwrapSchema } from 'elysia'
import {
  TypesMetadataSchema,
  TypesMappingDynamicMappingSchema,
  TypesMappingDynamicTemplateSchema,
  TypesMappingFieldNamesFieldSchema,
  TypesMappingPropertySchema,
  TypesMappingRoutingFieldSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesMappingSourceFieldSchema,
  IndicesGetFieldMappingTypeFieldMappingsSchema,
  IndicesGetMappingIndexMappingRecordSchema,
} from '../../components/schemas'

export const MappingModel = {
  indicesGetFieldMappingParams: t.Object({
    fields: t.Union([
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
  }),
  indicesGetFieldMappingQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_defaults: t.Optional(t.Boolean({ default: false })),
  }),
  indicesGetFieldMappingResponse200: t.Record(
    t.String(),
    IndicesGetFieldMappingTypeFieldMappingsSchema,
  ),
  indicesGetFieldMapping1Params: t.Object({
    alias: t.Union([t.String(), t.Array(t.String())]),
    fields: t.Union([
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
  }),
  indicesGetFieldMapping1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    include_defaults: t.Optional(t.Boolean({ default: false })),
  }),
  indicesGetFieldMapping1Response200: t.Record(
    t.String(),
    IndicesGetFieldMappingTypeFieldMappingsSchema,
  ),
  indicesGetMappingQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    local: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  indicesGetMappingResponse200: t.Record(t.String(), IndicesGetMappingIndexMappingRecordSchema),
  indicesGetMapping1Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesGetMapping1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    local: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  indicesGetMapping1Response200: t.Record(t.String(), IndicesGetMappingIndexMappingRecordSchema),
  indicesPutMappingParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesPutMappingQuery: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    write_index_only: t.Optional(t.Boolean({ default: false })),
  }),
  indicesPutMappingBody: t.Object({
    date_detection: t.Optional(
      t.Boolean({ description: 'Controls whether dynamic date detection is enabled.' }),
    ),
    dynamic: t.Optional(TypesMappingDynamicMappingSchema),
    dynamic_date_formats: t.Optional(
      t.Array(t.String(), {
        description:
          "If date detection is enabled then new string fields are checked\nagainst 'dynamic_date_formats' and if the value matches then\na new date field is added instead of string.",
      }),
    ),
    dynamic_templates: t.Optional(
      t.Array(
        t.Record(t.String(), TypesMappingDynamicTemplateSchema, {
          minProperties: 1,
          maxProperties: 1,
        }),
        { description: 'Specify dynamic templates for the mapping.' },
      ),
    ),
    _field_names: t.Optional(TypesMappingFieldNamesFieldSchema),
    _meta: t.Optional(TypesMetadataSchema),
    numeric_detection: t.Optional(
      t.Boolean({
        description: 'Automatically map strings into numeric data types for all fields.',
        default: false,
      }),
    ),
    properties: t.Optional(
      t.Record(t.String(), TypesMappingPropertySchema, {
        description:
          'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
      }),
    ),
    _routing: t.Optional(TypesMappingRoutingFieldSchema),
    _source: t.Optional(TypesMappingSourceFieldSchema),
    runtime: t.Optional(TypesMappingRuntimeFieldsSchema),
  }),
  indicesPutMapping1Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  indicesPutMapping1Query: t.Object({
    allow_no_indices: t.Optional(t.Boolean({ default: true })),
    expand_wildcards: t.Optional(
      t.Union([
        t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined }),
        t.Array(t.UnionEnum(['all', 'open', 'closed', 'hidden', 'none'], { default: undefined })),
      ]),
    ),
    ignore_unavailable: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    write_index_only: t.Optional(t.Boolean({ default: false })),
  }),
  indicesPutMapping1Body: t.Object({
    date_detection: t.Optional(
      t.Boolean({ description: 'Controls whether dynamic date detection is enabled.' }),
    ),
    dynamic: t.Optional(TypesMappingDynamicMappingSchema),
    dynamic_date_formats: t.Optional(
      t.Array(t.String(), {
        description:
          "If date detection is enabled then new string fields are checked\nagainst 'dynamic_date_formats' and if the value matches then\na new date field is added instead of string.",
      }),
    ),
    dynamic_templates: t.Optional(
      t.Array(
        t.Record(t.String(), TypesMappingDynamicTemplateSchema, {
          minProperties: 1,
          maxProperties: 1,
        }),
        { description: 'Specify dynamic templates for the mapping.' },
      ),
    ),
    _field_names: t.Optional(TypesMappingFieldNamesFieldSchema),
    _meta: t.Optional(TypesMetadataSchema),
    numeric_detection: t.Optional(
      t.Boolean({
        description: 'Automatically map strings into numeric data types for all fields.',
        default: false,
      }),
    ),
    properties: t.Optional(
      t.Record(t.String(), TypesMappingPropertySchema, {
        description:
          'Mapping for a field. For new fields, this mapping can include:\n\n- Field name\n- Field data type\n- Mapping parameters',
      }),
    ),
    _routing: t.Optional(TypesMappingRoutingFieldSchema),
    _source: t.Optional(TypesMappingSourceFieldSchema),
    runtime: t.Optional(TypesMappingRuntimeFieldsSchema),
  }),
} as const

export type MappingModel = {
  [k in keyof typeof MappingModel]: UnwrapSchema<(typeof MappingModel)[k]>
}
