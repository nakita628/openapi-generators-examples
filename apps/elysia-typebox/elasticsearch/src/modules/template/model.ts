import { t, type UnwrapSchema } from 'elysia'
import {
  TypesVersionNumberSchema,
  TypesMappingTypeMappingSchema,
  IndicesTypesAliasSchema,
  IndicesTypesIndexSettingsSchema,
  IndicesTypesTemplateMappingSchema,
} from '../../components/schemas'

export const TemplateModel = {
  indicesGetTemplate1Params: t.Object({ name: t.Union([t.String(), t.Array(t.String())]) }),
  indicesGetTemplate1Query: t.Object({
    flat_settings: t.Optional(t.Boolean({ default: false })),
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
  indicesGetTemplate1Response200: t.Record(t.String(), IndicesTypesTemplateMappingSchema),
  indicesPutTemplateParams: t.Object({ name: t.String() }),
  indicesPutTemplateQuery: t.Object({
    create: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    order: t.Optional(t.Number()),
    cause: t.Optional(t.String()),
  }),
  indicesPutTemplateBody: t.Object({
    aliases: t.Optional(
      t.Record(t.String(), IndicesTypesAliasSchema, { description: 'Aliases for the index.' }),
    ),
    index_patterns: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Array of wildcard expressions used to match the names\nof indices during creation.',
      }),
    ),
    mappings: t.Optional(TypesMappingTypeMappingSchema),
    order: t.Optional(
      t.Number({
        description:
          "Order in which Elasticsearch applies this template if index\nmatches multiple templates.\n\nTemplates with lower 'order' values are merged first. Templates with higher\n'order' values are merged later, overriding templates with lower values.",
      }),
    ),
    settings: t.Optional(IndicesTypesIndexSettingsSchema),
    version: t.Optional(TypesVersionNumberSchema),
  }),
  indicesPutTemplate1Params: t.Object({ name: t.String() }),
  indicesPutTemplate1Query: t.Object({
    create: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    order: t.Optional(t.Number()),
    cause: t.Optional(t.String()),
  }),
  indicesPutTemplate1Body: t.Object({
    aliases: t.Optional(
      t.Record(t.String(), IndicesTypesAliasSchema, { description: 'Aliases for the index.' }),
    ),
    index_patterns: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Array of wildcard expressions used to match the names\nof indices during creation.',
      }),
    ),
    mappings: t.Optional(TypesMappingTypeMappingSchema),
    order: t.Optional(
      t.Number({
        description:
          "Order in which Elasticsearch applies this template if index\nmatches multiple templates.\n\nTemplates with lower 'order' values are merged first. Templates with higher\n'order' values are merged later, overriding templates with lower values.",
      }),
    ),
    settings: t.Optional(IndicesTypesIndexSettingsSchema),
    version: t.Optional(TypesVersionNumberSchema),
  }),
  indicesDeleteTemplateParams: t.Object({ name: t.String() }),
  indicesDeleteTemplateQuery: t.Object({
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
  }),
  indicesExistsTemplateParams: t.Object({ name: t.Union([t.String(), t.Array(t.String())]) }),
  indicesExistsTemplateQuery: t.Object({
    flat_settings: t.Optional(t.Boolean({ default: false })),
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
  indicesGetTemplateQuery: t.Object({
    flat_settings: t.Optional(t.Boolean({ default: false })),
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
  indicesGetTemplateResponse200: t.Record(t.String(), IndicesTypesTemplateMappingSchema),
} as const

export type TemplateModel = {
  [k in keyof typeof TemplateModel]: UnwrapSchema<(typeof TemplateModel)[k]>
}
