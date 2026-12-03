import { t, type UnwrapSchema } from 'elysia'
import {
  CommonIndicesSchema,
  CommonMetadataSchema,
  CommonNameSchema,
  CommonVersionNumberSchema,
  IndicesCommonIndexTemplateDataStreamConfigurationSchema,
  IndicesGetIndexTemplateIndexTemplateItemSchema,
  IndicesPutIndexTemplateIndexTemplateMappingSchema,
  IndicesSimulateTemplateOverlappingSchema,
  IndicesSimulateTemplateTemplateSchema,
} from '../../components/schemas'

export const IndexTemplateModel = {
  indicesGetIndexTemplate0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    flat_settings: t.Optional(t.Boolean({ default: false })),
    local: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesGetIndexTemplate0Response200: t.Object({
    index_templates: t.Array(IndicesGetIndexTemplateIndexTemplateItemSchema),
  }),
  indicesSimulateTemplate0Query: t.Object({
    cause: t.Optional(
      t.String({
        description:
          'User defined reason for dry-run creating the new template for simulation purposes.',
        default: 'false',
      }),
    ),
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    create: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesSimulateTemplate0Response200: t.Object({
    overlapping: t.Optional(t.Array(IndicesSimulateTemplateOverlappingSchema)),
    template: IndicesSimulateTemplateTemplateSchema,
  }),
  indicesSimulateIndexTemplate0Params: t.Object({
    name: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  indicesSimulateIndexTemplate0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesSimulateIndexTemplate0Body: t.Object(
    {
      allow_auto_create: t.Optional(
        t.Boolean({
          description:
            'This setting overrides the value of the `action.auto_create_index` cluster setting.\nIf set to `true` in a template, then indexes can be automatically created using that template even if auto-creation of indexes is disabled using `actions.auto_create_index`.\nIf set to `false`, then indexes or data streams matching the template must always be explicitly created, and may never be automatically created.',
        }),
      ),
      index_patterns: t.Optional(CommonIndicesSchema),
      composed_of: t.Optional(
        t.Array(CommonNameSchema, {
          description:
            'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
        }),
      ),
      template: t.Optional(IndicesPutIndexTemplateIndexTemplateMappingSchema),
      data_stream: t.Optional(IndicesCommonIndexTemplateDataStreamConfigurationSchema),
      priority: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
        }),
      ),
      version: t.Optional(CommonVersionNumberSchema),
      _meta: t.Optional(CommonMetadataSchema),
    },
    {
      description:
        'New index template definition, which will be included in the simulation, as if it already exists in the system',
    },
  ),
  indicesSimulateIndexTemplate0Response200: t.Object({
    overlapping: t.Optional(t.Array(IndicesSimulateTemplateOverlappingSchema)),
    template: t.Optional(IndicesSimulateTemplateTemplateSchema),
  }),
  indicesSimulateTemplate1Params: t.Object({
    name: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  indicesSimulateTemplate1Query: t.Object({
    cause: t.Optional(
      t.String({
        description:
          'User defined reason for dry-run creating the new template for simulation purposes.',
        default: 'false',
      }),
    ),
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    create: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesSimulateTemplate1Response200: t.Object({
    overlapping: t.Optional(t.Array(IndicesSimulateTemplateOverlappingSchema)),
    template: IndicesSimulateTemplateTemplateSchema,
  }),
  indicesGetIndexTemplate1Params: t.Object({
    name: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  indicesGetIndexTemplate1Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    flat_settings: t.Optional(t.Boolean({ default: false })),
    local: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesGetIndexTemplate1Response200: t.Object({
    index_templates: t.Array(IndicesGetIndexTemplateIndexTemplateItemSchema),
  }),
  indicesPutIndexTemplate1Params: t.Object({
    name: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  indicesPutIndexTemplate1Query: t.Object({
    cause: t.Optional(
      t.String({
        description: 'User defined reason for creating/updating the index template.',
        default: 'false',
      }),
    ),
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    create: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesPutIndexTemplate1Body: t.Object(
    {
      index_patterns: t.Optional(CommonIndicesSchema),
      composed_of: t.Optional(
        t.Array(CommonNameSchema, {
          description:
            'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
        }),
      ),
      template: t.Optional(IndicesPutIndexTemplateIndexTemplateMappingSchema),
      data_stream: t.Optional(IndicesCommonIndexTemplateDataStreamConfigurationSchema),
      priority: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
        }),
      ),
      version: t.Optional(CommonVersionNumberSchema),
      _meta: t.Optional(CommonMetadataSchema),
    },
    { description: 'The template definition' },
  ),
  indicesPutIndexTemplate0Params: t.Object({
    name: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  indicesPutIndexTemplate0Query: t.Object({
    cause: t.Optional(
      t.String({
        description: 'User defined reason for creating/updating the index template.',
        default: 'false',
      }),
    ),
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    create: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesPutIndexTemplate0Body: t.Object(
    {
      index_patterns: t.Optional(CommonIndicesSchema),
      composed_of: t.Optional(
        t.Array(CommonNameSchema, {
          description:
            'An ordered list of component template names.\nComponent templates are merged in the order specified, meaning that the last component template specified has the highest precedence.',
        }),
      ),
      template: t.Optional(IndicesPutIndexTemplateIndexTemplateMappingSchema),
      data_stream: t.Optional(IndicesCommonIndexTemplateDataStreamConfigurationSchema),
      priority: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Priority to determine index template precedence when a new data stream or index is created.\nThe index template with the highest priority is chosen.\nIf no priority is specified the template is treated as though it is of priority 0 (lowest priority).\nThis number is not automatically generated by OpenSearch.',
        }),
      ),
      version: t.Optional(CommonVersionNumberSchema),
      _meta: t.Optional(CommonMetadataSchema),
    },
    { description: 'The template definition' },
  ),
  indicesDeleteIndexTemplate0Params: t.Object({
    name: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  indicesDeleteIndexTemplate0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  indicesExistsIndexTemplate0Params: t.Object({
    name: t.String({ description: 'The name of a resource or configuration element.' }),
  }),
  indicesExistsIndexTemplate0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    flat_settings: t.Optional(
      t.Boolean({ description: 'Return settings in flat format.', default: false }),
    ),
    local: t.Optional(
      t.Boolean({
        description:
          'Return local information, do not retrieve the state from cluster-manager node.',
        default: false,
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
} as const

export type IndexTemplateModel = {
  [k in keyof typeof IndexTemplateModel]: UnwrapSchema<(typeof IndexTemplateModel)[k]>
}
