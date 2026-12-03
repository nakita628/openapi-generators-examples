import { t, type UnwrapSchema } from 'elysia'
import {
  CommonIdSchema,
  CommonIndexNameSchema,
  CommonTypeSchema,
  CommonVersionNumberSchema,
  CoreTermvectorsFilterSchema,
  CoreTermvectorsTermVectorSchema,
} from '../../components/schemas'

export const TermvectorsModel = {
  termvectors0Params: t.Object({ alias: t.String() }),
  termvectors0Query: t.Object({
    field_statistics: t.Optional(t.Boolean({ default: true })),
    fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    offsets: t.Optional(t.Boolean({ default: true })),
    payloads: t.Optional(t.Boolean({ default: true })),
    positions: t.Optional(t.Boolean({ default: true })),
    preference: t.Optional(t.String()),
    realtime: t.Optional(t.Boolean({ default: true })),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    term_statistics: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    version_type: t.Optional(
      t.Union([
        t.Literal('external', {
          description: 'The version number must be greater than the current version.',
        }),
        t.Literal('external_gte', {
          description: 'The version number must be greater than or equal to the current version.',
        }),
        t.Literal('internal', {
          description: 'The version number is managed internally by OpenSearch.',
        }),
      ]),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  termvectors0Body: t.Object(
    {
      doc: t.Optional(
        t.Object(
          {},
          {
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          },
        ),
      ),
      filter: t.Optional(CoreTermvectorsFilterSchema),
      per_field_analyzer: t.Optional(
        t.Record(t.String(), t.String(), {
          description: 'Overrides the default per-field analyzer.',
        }),
      ),
    },
    {
      description:
        'Define parameters and or supply a document to get termvectors for. See documentation.',
    },
  ),
  termvectors0Response200: t.Object({
    found: t.Boolean(),
    _id: t.Optional(CommonIdSchema),
    _index: CommonIndexNameSchema,
    term_vectors: t.Optional(t.Record(t.String(), CoreTermvectorsTermVectorSchema)),
    took: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    _version: CommonVersionNumberSchema,
    _type: t.Optional(CommonTypeSchema),
  }),
  termvectors1Params: t.Object({ alias: t.String() }),
  termvectors1Query: t.Object({
    field_statistics: t.Optional(t.Boolean({ default: true })),
    fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    offsets: t.Optional(t.Boolean({ default: true })),
    payloads: t.Optional(t.Boolean({ default: true })),
    positions: t.Optional(t.Boolean({ default: true })),
    preference: t.Optional(t.String()),
    realtime: t.Optional(t.Boolean({ default: true })),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    term_statistics: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    version_type: t.Optional(
      t.Union([
        t.Literal('external', {
          description: 'The version number must be greater than the current version.',
        }),
        t.Literal('external_gte', {
          description: 'The version number must be greater than or equal to the current version.',
        }),
        t.Literal('internal', {
          description: 'The version number is managed internally by OpenSearch.',
        }),
      ]),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  termvectors1Body: t.Object(
    {
      doc: t.Optional(
        t.Object(
          {},
          {
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          },
        ),
      ),
      filter: t.Optional(CoreTermvectorsFilterSchema),
      per_field_analyzer: t.Optional(
        t.Record(t.String(), t.String(), {
          description: 'Overrides the default per-field analyzer.',
        }),
      ),
    },
    {
      description:
        'Define parameters and or supply a document to get termvectors for. See documentation.',
    },
  ),
  termvectors1Response200: t.Object({
    found: t.Boolean(),
    _id: t.Optional(CommonIdSchema),
    _index: CommonIndexNameSchema,
    term_vectors: t.Optional(t.Record(t.String(), CoreTermvectorsTermVectorSchema)),
    took: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    _version: CommonVersionNumberSchema,
    _type: t.Optional(CommonTypeSchema),
  }),
  termvectors2Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
    alias: t.String(),
  }),
  termvectors2Query: t.Object({
    field_statistics: t.Optional(t.Boolean({ default: true })),
    fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    offsets: t.Optional(t.Boolean({ default: true })),
    payloads: t.Optional(t.Boolean({ default: true })),
    positions: t.Optional(t.Boolean({ default: true })),
    preference: t.Optional(t.String()),
    realtime: t.Optional(t.Boolean({ default: true })),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    term_statistics: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    version_type: t.Optional(
      t.Union([
        t.Literal('external', {
          description: 'The version number must be greater than the current version.',
        }),
        t.Literal('external_gte', {
          description: 'The version number must be greater than or equal to the current version.',
        }),
        t.Literal('internal', {
          description: 'The version number is managed internally by OpenSearch.',
        }),
      ]),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  termvectors2Body: t.Object(
    {
      doc: t.Optional(
        t.Object(
          {},
          {
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          },
        ),
      ),
      filter: t.Optional(CoreTermvectorsFilterSchema),
      per_field_analyzer: t.Optional(
        t.Record(t.String(), t.String(), {
          description: 'Overrides the default per-field analyzer.',
        }),
      ),
    },
    {
      description:
        'Define parameters and or supply a document to get termvectors for. See documentation.',
    },
  ),
  termvectors2Response200: t.Object({
    found: t.Boolean(),
    _id: t.Optional(CommonIdSchema),
    _index: CommonIndexNameSchema,
    term_vectors: t.Optional(t.Record(t.String(), CoreTermvectorsTermVectorSchema)),
    took: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    _version: CommonVersionNumberSchema,
    _type: t.Optional(CommonTypeSchema),
  }),
  termvectors3Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
    alias: t.String(),
  }),
  termvectors3Query: t.Object({
    field_statistics: t.Optional(t.Boolean({ default: true })),
    fields: t.Optional(
      t.Union(
        [
          t.String({
            description:
              'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
          }),
          t.Array(
            t.String({
              description:
                'The path to a field or an array of paths. Some APIs support wildcards in the path, which allows you to select multiple fields.',
            }),
          ),
        ],
        {
          description:
            'A comma-separated list or a wildcard expression specifying the fields to include in the statistics.\nUsed as the default list unless a specific field list is provided in the `completion_fields` or `fielddata_fields` parameters.',
        },
      ),
    ),
    offsets: t.Optional(t.Boolean({ default: true })),
    payloads: t.Optional(t.Boolean({ default: true })),
    positions: t.Optional(t.Boolean({ default: true })),
    preference: t.Optional(t.String()),
    realtime: t.Optional(t.Boolean({ default: true })),
    routing: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    term_statistics: t.Optional(t.Boolean({ default: false })),
    version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    version_type: t.Optional(
      t.Union([
        t.Literal('external', {
          description: 'The version number must be greater than the current version.',
        }),
        t.Literal('external_gte', {
          description: 'The version number must be greater than or equal to the current version.',
        }),
        t.Literal('internal', {
          description: 'The version number is managed internally by OpenSearch.',
        }),
      ]),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  termvectors3Body: t.Object(
    {
      doc: t.Optional(
        t.Object(
          {},
          {
            description:
              'An artificial document (a document not present in the index) for which you want to retrieve term vectors.',
          },
        ),
      ),
      filter: t.Optional(CoreTermvectorsFilterSchema),
      per_field_analyzer: t.Optional(
        t.Record(t.String(), t.String(), {
          description: 'Overrides the default per-field analyzer.',
        }),
      ),
    },
    {
      description:
        'Define parameters and or supply a document to get termvectors for. See documentation.',
    },
  ),
  termvectors3Response200: t.Object({
    found: t.Boolean(),
    _id: t.Optional(CommonIdSchema),
    _index: CommonIndexNameSchema,
    term_vectors: t.Optional(t.Record(t.String(), CoreTermvectorsTermVectorSchema)),
    took: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    _version: CommonVersionNumberSchema,
    _type: t.Optional(CommonTypeSchema),
  }),
} as const

export type TermvectorsModel = {
  [k in keyof typeof TermvectorsModel]: UnwrapSchema<(typeof TermvectorsModel)[k]>
}
