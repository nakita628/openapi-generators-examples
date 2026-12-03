import { t, type UnwrapSchema } from 'elysia'
import {
  CommonIdSchema,
  CoreMtermvectorsOperationSchema,
  CoreMtermvectorsTermVectorsResultSchema,
} from '../../components/schemas'

export const MtermvectorsModel = {
  mtermvectors0Query: t.Object({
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
    ids: t.Optional(t.Array(t.String({ description: 'The unique identifier for a resource.' }))),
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
  mtermvectors0Body: t.Object(
    {
      docs: t.Optional(
        t.Array(CoreMtermvectorsOperationSchema, {
          description: 'Array of existing or artificial documents.',
        }),
      ),
      ids: t.Optional(
        t.Array(CommonIdSchema, {
          description:
            "Simplified syntax to specify documents by their ID if they're in the same index.",
        }),
      ),
    },
    {
      description:
        'Define ids, documents, parameters or a list of parameters per document here. You must at least provide a list of document ids. See documentation.',
    },
  ),
  mtermvectors0Response200: t.Object({ docs: t.Array(CoreMtermvectorsTermVectorsResultSchema) }),
  mtermvectors1Query: t.Object({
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
    ids: t.Optional(t.Array(t.String({ description: 'The unique identifier for a resource.' }))),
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
  mtermvectors1Body: t.Object(
    {
      docs: t.Optional(
        t.Array(CoreMtermvectorsOperationSchema, {
          description: 'Array of existing or artificial documents.',
        }),
      ),
      ids: t.Optional(
        t.Array(CommonIdSchema, {
          description:
            "Simplified syntax to specify documents by their ID if they're in the same index.",
        }),
      ),
    },
    {
      description:
        'Define ids, documents, parameters or a list of parameters per document here. You must at least provide a list of document ids. See documentation.',
    },
  ),
  mtermvectors1Response200: t.Object({ docs: t.Array(CoreMtermvectorsTermVectorsResultSchema) }),
  mtermvectors2Params: t.Object({ alias: t.String() }),
  mtermvectors2Query: t.Object({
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
    ids: t.Optional(t.Array(t.String({ description: 'The unique identifier for a resource.' }))),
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
  mtermvectors2Body: t.Object(
    {
      docs: t.Optional(
        t.Array(CoreMtermvectorsOperationSchema, {
          description: 'Array of existing or artificial documents.',
        }),
      ),
      ids: t.Optional(
        t.Array(CommonIdSchema, {
          description:
            "Simplified syntax to specify documents by their ID if they're in the same index.",
        }),
      ),
    },
    {
      description:
        'Define ids, documents, parameters or a list of parameters per document here. You must at least provide a list of document ids. See documentation.',
    },
  ),
  mtermvectors2Response200: t.Object({ docs: t.Array(CoreMtermvectorsTermVectorsResultSchema) }),
  mtermvectors3Params: t.Object({ alias: t.String() }),
  mtermvectors3Query: t.Object({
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
    ids: t.Optional(t.Array(t.String({ description: 'The unique identifier for a resource.' }))),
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
  mtermvectors3Body: t.Object(
    {
      docs: t.Optional(
        t.Array(CoreMtermvectorsOperationSchema, {
          description: 'Array of existing or artificial documents.',
        }),
      ),
      ids: t.Optional(
        t.Array(CommonIdSchema, {
          description:
            "Simplified syntax to specify documents by their ID if they're in the same index.",
        }),
      ),
    },
    {
      description:
        'Define ids, documents, parameters or a list of parameters per document here. You must at least provide a list of document ids. See documentation.',
    },
  ),
  mtermvectors3Response200: t.Object({ docs: t.Array(CoreMtermvectorsTermVectorsResultSchema) }),
} as const

export type MtermvectorsModel = {
  [k in keyof typeof MtermvectorsModel]: UnwrapSchema<(typeof MtermvectorsModel)[k]>
}
