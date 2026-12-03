import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  TypesIdSchema,
  TypesDurationSchema,
  TypesMetadataSchema,
  TypesSortResultsSchema,
  TypesDurationValueUnitMillisSchema,
  TypesQueryDslQueryContainerSchema,
  TypesNameSchema,
  TypesSortSchema,
  TypesNamesSchema,
  WatcherTypesActionExecutionModeSchema,
  WatcherTypesSimulatedActionsSchema,
  WatcherTypesScheduleTriggerEventSchema,
  WatcherTypesWatchSchema,
  WatcherTypesActionSchema,
  WatcherTypesConditionContainerSchema,
  TypesTransformContainerSchema,
  WatcherTypesInputContainerSchema,
  WatcherTypesTriggerContainerSchema,
  WatcherStatsWatcherMetricSchema,
} from '../components'

export const watcherHandler = new Hono()
  .put(
    '/_watcher/watch/:watch_id/_ack',
    tbValidator('param', Type.Object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_ack',
    tbValidator('param', Type.Object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/:watch_id/_ack/:action_id',
    tbValidator('param', Type.Object({ watch_id: TypesNameSchema, action_id: TypesNamesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_ack/:action_id',
    tbValidator('param', Type.Object({ watch_id: TypesNameSchema, action_id: TypesNamesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/:watch_id/_activate',
    tbValidator('param', Type.Object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_activate',
    tbValidator('param', Type.Object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/:watch_id/_deactivate',
    tbValidator('param', Type.Object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:watch_id/_deactivate',
    tbValidator('param', Type.Object({ watch_id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_watcher/watch/:id', tbValidator('param', Type.Object({ id: TypesNameSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/_watcher/watch/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        if_primary_term: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        if_seq_no: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        version: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        actions: Type.Optional(
          Type.Record(Type.String(), WatcherTypesActionSchema, {
            description: 'The list of actions that will be run if the condition matches.',
          }),
        ),
        condition: Type.Optional(WatcherTypesConditionContainerSchema),
        input: Type.Optional(WatcherTypesInputContainerSchema),
        metadata: Type.Optional(TypesMetadataSchema),
        throttle_period: Type.Optional(TypesDurationSchema),
        throttle_period_in_millis: Type.Optional(TypesDurationValueUnitMillisSchema),
        transform: Type.Optional(TypesTransformContainerSchema),
        trigger: Type.Optional(WatcherTypesTriggerContainerSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:id',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        if_primary_term: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        if_seq_no: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        version: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        actions: Type.Optional(
          Type.Record(Type.String(), WatcherTypesActionSchema, {
            description: 'The list of actions that will be run if the condition matches.',
          }),
        ),
        condition: Type.Optional(WatcherTypesConditionContainerSchema),
        input: Type.Optional(WatcherTypesInputContainerSchema),
        metadata: Type.Optional(TypesMetadataSchema),
        throttle_period: Type.Optional(TypesDurationSchema),
        throttle_period_in_millis: Type.Optional(TypesDurationValueUnitMillisSchema),
        transform: Type.Optional(TypesTransformContainerSchema),
        trigger: Type.Optional(WatcherTypesTriggerContainerSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_watcher/watch/:id',
    tbValidator('param', Type.Object({ id: TypesNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/:id/_execute',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        debug: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        action_modes: Type.Optional(
          Type.Record(Type.String(), WatcherTypesActionExecutionModeSchema, {
            description:
              'Determines how to handle the watch actions as part of the watch execution.',
          }),
        ),
        alternative_input: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'When present, the watch uses this object as a payload instead of executing its own input.',
          }),
        ),
        ignore_condition: Type.Optional(
          Type.Boolean({
            description:
              'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
            default: false,
          }),
        ),
        record_execution: Type.Optional(
          Type.Boolean({
            description:
              'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
            default: false,
          }),
        ),
        simulated_actions: Type.Optional(WatcherTypesSimulatedActionsSchema),
        trigger_data: Type.Optional(WatcherTypesScheduleTriggerEventSchema),
        watch: Type.Optional(
          Type.Intersect([WatcherTypesWatchSchema], {
            default: 'null',
            description:
              'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/:id/_execute',
    tbValidator('param', Type.Object({ id: TypesIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        debug: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        action_modes: Type.Optional(
          Type.Record(Type.String(), WatcherTypesActionExecutionModeSchema, {
            description:
              'Determines how to handle the watch actions as part of the watch execution.',
          }),
        ),
        alternative_input: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'When present, the watch uses this object as a payload instead of executing its own input.',
          }),
        ),
        ignore_condition: Type.Optional(
          Type.Boolean({
            description:
              'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
            default: false,
          }),
        ),
        record_execution: Type.Optional(
          Type.Boolean({
            description:
              'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
            default: false,
          }),
        ),
        simulated_actions: Type.Optional(WatcherTypesSimulatedActionsSchema),
        trigger_data: Type.Optional(WatcherTypesScheduleTriggerEventSchema),
        watch: Type.Optional(
          Type.Intersect([WatcherTypesWatchSchema], {
            default: 'null',
            description:
              'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/watch/_execute',
    tbValidator(
      'query',
      Type.Object({
        debug: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        action_modes: Type.Optional(
          Type.Record(Type.String(), WatcherTypesActionExecutionModeSchema, {
            description:
              'Determines how to handle the watch actions as part of the watch execution.',
          }),
        ),
        alternative_input: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'When present, the watch uses this object as a payload instead of executing its own input.',
          }),
        ),
        ignore_condition: Type.Optional(
          Type.Boolean({
            description:
              'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
            default: false,
          }),
        ),
        record_execution: Type.Optional(
          Type.Boolean({
            description:
              'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
            default: false,
          }),
        ),
        simulated_actions: Type.Optional(WatcherTypesSimulatedActionsSchema),
        trigger_data: Type.Optional(WatcherTypesScheduleTriggerEventSchema),
        watch: Type.Optional(
          Type.Intersect([WatcherTypesWatchSchema], {
            default: 'null',
            description:
              'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/watch/_execute',
    tbValidator(
      'query',
      Type.Object({
        debug: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        action_modes: Type.Optional(
          Type.Record(Type.String(), WatcherTypesActionExecutionModeSchema, {
            description:
              'Determines how to handle the watch actions as part of the watch execution.',
          }),
        ),
        alternative_input: Type.Optional(
          Type.Record(Type.String(), Type.Object({}), {
            description:
              'When present, the watch uses this object as a payload instead of executing its own input.',
          }),
        ),
        ignore_condition: Type.Optional(
          Type.Boolean({
            description:
              'When set to `true`, the watch execution uses the always condition. This can also be specified as an HTTP parameter.',
            default: false,
          }),
        ),
        record_execution: Type.Optional(
          Type.Boolean({
            description:
              'When set to `true`, the watch record representing the watch execution result is persisted to the `.watcher-history` index for the current time.\nIn addition, the status of the watch is updated, possibly throttling subsequent runs.\nThis can also be specified as an HTTP parameter.',
            default: false,
          }),
        ),
        simulated_actions: Type.Optional(WatcherTypesSimulatedActionsSchema),
        trigger_data: Type.Optional(WatcherTypesScheduleTriggerEventSchema),
        watch: Type.Optional(
          Type.Intersect([WatcherTypesWatchSchema], {
            default: 'null',
            description:
              'When present, this watch is used instead of the one specified in the request.\nThis watch is not persisted to the index and `record_execution` cannot be set.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/settings',
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_watcher/settings',
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
        timeout: Type.Optional(TypesDurationSchema),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        'index.auto_expand_replicas': Type.Optional(Type.String()),
        'index.number_of_replicas': Type.Optional(Type.Number()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/_query/watches',
    tbValidator(
      'json',
      Type.Object({
        from: Type.Optional(
          Type.Number({
            description: 'The offset from the first result to fetch.\nIt must be non-negative.',
            default: 0,
          }),
        ),
        size: Type.Optional(
          Type.Number({
            description: 'The number of hits to return.\nIt must be non-negative.',
            default: 10,
          }),
        ),
        query: Type.Optional(TypesQueryDslQueryContainerSchema),
        sort: Type.Optional(TypesSortSchema),
        search_after: Type.Optional(TypesSortResultsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/_query/watches',
    tbValidator(
      'json',
      Type.Object({
        from: Type.Optional(
          Type.Number({
            description: 'The offset from the first result to fetch.\nIt must be non-negative.',
            default: 0,
          }),
        ),
        size: Type.Optional(
          Type.Number({
            description: 'The number of hits to return.\nIt must be non-negative.',
            default: 10,
          }),
        ),
        query: Type.Optional(TypesQueryDslQueryContainerSchema),
        sort: Type.Optional(TypesSortSchema),
        search_after: Type.Optional(TypesSortResultsSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/_start',
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/stats',
    tbValidator(
      'query',
      Type.Object({
        emit_stacktraces: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        metric: Type.Optional(
          Type.Union([
            WatcherStatsWatcherMetricSchema,
            Type.Array(WatcherStatsWatcherMetricSchema),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_watcher/stats/:metric',
    tbValidator(
      'param',
      Type.Object({
        metric: Type.Union([
          WatcherStatsWatcherMetricSchema,
          Type.Array(WatcherStatsWatcherMetricSchema),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        emit_stacktraces: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        metric: Type.Optional(
          Type.Union([
            WatcherStatsWatcherMetricSchema,
            Type.Array(WatcherStatsWatcherMetricSchema),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_watcher/_stop',
    tbValidator(
      'query',
      Type.Object({
        master_timeout: Type.Optional(Type.Intersect([TypesDurationSchema], { default: '30s' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
