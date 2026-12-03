import { t, type UnwrapSchema } from 'elysia'
import {
  CommonIdSchema,
  CommonInlineScriptSchema,
  CommonStoredScriptSchema,
  CommonTResultSchema,
  CoreScriptsPainlessExecutePainlessContextSetupSchema,
} from '../../components/schemas'

export const ScriptsModel = {
  getScript0Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
  }),
  getScript0Query: t.Object({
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
  getScript0Response200: t.Object({
    _id: CommonIdSchema,
    found: t.Boolean(),
    script: t.Optional(CommonStoredScriptSchema),
  }),
  putScript1Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
  }),
  putScript1Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    context: t.Optional(t.String()),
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
  putScript1Body: t.Object({ script: CommonStoredScriptSchema }, { description: 'The document' }),
  putScript0Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
  }),
  putScript0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    context: t.Optional(t.String()),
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
  putScript0Body: t.Object({ script: CommonStoredScriptSchema }, { description: 'The document' }),
  deleteScript0Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
  }),
  deleteScript0Query: t.Object({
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
  putScript3Params: t.Object({
    context: t.String({ description: 'The name of a resource or configuration element.' }),
    id: t.String({ description: 'The unique identifier for a resource.' }),
  }),
  putScript3Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    context: t.Optional(t.String()),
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
  putScript3Body: t.Object({ script: CommonStoredScriptSchema }, { description: 'The document' }),
  putScript2Params: t.Object({
    context: t.String({ description: 'The name of a resource or configuration element.' }),
    id: t.String({ description: 'The unique identifier for a resource.' }),
  }),
  putScript2Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    context: t.Optional(t.String()),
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
  putScript2Body: t.Object({ script: CommonStoredScriptSchema }, { description: 'The document' }),
  scriptsPainlessExecute0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  scriptsPainlessExecute0Body: t.Object(
    {
      context: t.Optional(t.String({ description: 'The context that the script should run in.' })),
      context_setup: t.Optional(CoreScriptsPainlessExecutePainlessContextSetupSchema),
      script: t.Optional(CommonInlineScriptSchema),
    },
    { description: 'The script to execute' },
  ),
  scriptsPainlessExecute0Response200: t.Object({ result: CommonTResultSchema }),
  scriptsPainlessExecute1Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  scriptsPainlessExecute1Body: t.Object(
    {
      context: t.Optional(t.String({ description: 'The context that the script should run in.' })),
      context_setup: t.Optional(CoreScriptsPainlessExecutePainlessContextSetupSchema),
      script: t.Optional(CommonInlineScriptSchema),
    },
    { description: 'The script to execute' },
  ),
  scriptsPainlessExecute1Response200: t.Object({ result: CommonTResultSchema }),
} as const

export type ScriptsModel = {
  [k in keyof typeof ScriptsModel]: UnwrapSchema<(typeof ScriptsModel)[k]>
}
