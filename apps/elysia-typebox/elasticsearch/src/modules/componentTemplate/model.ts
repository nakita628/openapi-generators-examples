import { t, type UnwrapSchema } from 'elysia'
import {
  TypesMetadataSchema,
  TypesVersionNumberSchema,
  ClusterTypesComponentTemplateSchema,
  IndicesPutIndexTemplateIndexTemplateMappingSchema,
} from '../../components/schemas'

export const ComponentTemplateModel = {
  clusterGetComponentTemplate1Params: t.Object({ name: t.String() }),
  clusterGetComponentTemplate1Query: t.Object({
    flat_settings: t.Optional(t.Boolean({ default: false })),
    settings_filter: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    include_defaults: t.Optional(t.Boolean({ default: false })),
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
  clusterGetComponentTemplate1Response200: t.Object({
    component_templates: t.Array(ClusterTypesComponentTemplateSchema),
  }),
  clusterPutComponentTemplateParams: t.Object({ name: t.String() }),
  clusterPutComponentTemplateQuery: t.Object({
    create: t.Optional(t.Boolean({ default: false })),
    cause: t.Optional(t.String({ default: 'api' })),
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
  clusterPutComponentTemplateBody: t.Object({
    template: IndicesPutIndexTemplateIndexTemplateMappingSchema,
    version: t.Optional(TypesVersionNumberSchema),
    _meta: t.Optional(TypesMetadataSchema),
    deprecated: t.Optional(
      t.Boolean({
        description:
          'Marks this index template as deprecated. When creating or updating a non-deprecated index template\nthat uses deprecated components, Elasticsearch will emit a deprecation warning.',
      }),
    ),
  }),
  clusterPutComponentTemplate1Params: t.Object({ name: t.String() }),
  clusterPutComponentTemplate1Query: t.Object({
    create: t.Optional(t.Boolean({ default: false })),
    cause: t.Optional(t.String({ default: 'api' })),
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
  clusterPutComponentTemplate1Body: t.Object({
    template: IndicesPutIndexTemplateIndexTemplateMappingSchema,
    version: t.Optional(TypesVersionNumberSchema),
    _meta: t.Optional(TypesMetadataSchema),
    deprecated: t.Optional(
      t.Boolean({
        description:
          'Marks this index template as deprecated. When creating or updating a non-deprecated index template\nthat uses deprecated components, Elasticsearch will emit a deprecation warning.',
      }),
    ),
  }),
  clusterDeleteComponentTemplateParams: t.Object({
    name: t.Union([t.String(), t.Array(t.String())]),
  }),
  clusterDeleteComponentTemplateQuery: t.Object({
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
  clusterExistsComponentTemplateParams: t.Object({
    name: t.Union([t.String(), t.Array(t.String())]),
  }),
  clusterExistsComponentTemplateQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    local: t.Optional(t.Boolean({ default: false })),
  }),
  clusterGetComponentTemplateQuery: t.Object({
    flat_settings: t.Optional(t.Boolean({ default: false })),
    settings_filter: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    include_defaults: t.Optional(t.Boolean({ default: false })),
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
  clusterGetComponentTemplateResponse200: t.Object({
    component_templates: t.Array(ClusterTypesComponentTemplateSchema),
  }),
} as const

export type ComponentTemplateModel = {
  [k in keyof typeof ComponentTemplateModel]: UnwrapSchema<(typeof ComponentTemplateModel)[k]>
}
