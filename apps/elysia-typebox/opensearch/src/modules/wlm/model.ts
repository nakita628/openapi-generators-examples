import { t, type UnwrapSchema } from 'elysia'
import { WlmCommonQueryGroupResponseSchema } from '../../components/schemas'

export const WlmModel = {
  wlmGetQueryGroup0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  wlmGetQueryGroup0Response200: t.Object({
    query_groups: t.Optional(t.Array(WlmCommonQueryGroupResponseSchema)),
  }),
  wlmCreateQueryGroup0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  wlmGetQueryGroup1Params: t.Object({ name: t.String() }),
  wlmGetQueryGroup1Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  wlmGetQueryGroup1Response200: t.Object({
    query_groups: t.Optional(t.Array(WlmCommonQueryGroupResponseSchema)),
  }),
  wlmUpdateQueryGroup0Params: t.Object({ name: t.String() }),
  wlmUpdateQueryGroup0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  wlmDeleteQueryGroup0Params: t.Object({ name: t.String() }),
  wlmDeleteQueryGroup0Query: t.Object({
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  wlmDeleteQueryGroup0Response200: t.Object({ acknowledged: t.Optional(t.Boolean()) }),
} as const

export type WlmModel = { [k in keyof typeof WlmModel]: UnwrapSchema<(typeof WlmModel)[k]> }
