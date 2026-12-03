import { t, type UnwrapSchema } from 'elysia'
import {
  OCSMetaSchema,
  PredefinedSchema,
  PrivateSchema,
  PublicSchema,
} from '../../components/schemas'

export const OcsModel = {
  heartbeatHeartbeatHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  heartbeatHeartbeatBody: t.Object({ status: t.String({ description: 'Only online, away' }) }),
  heartbeatHeartbeatResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: PrivateSchema }),
  }),
  heartbeatHeartbeatResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  heartbeatHeartbeatResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  heartbeatHeartbeatResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  predefinedStatusFindAllHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  predefinedStatusFindAllResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(PredefinedSchema) }),
  }),
  predefinedStatusFindAllResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  statusesFindAllQuery: t.Object({
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({ format: 'int64', maximum: 9007199254740991, default: null }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    offset: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, default: null }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    lastId: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, default: null }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  statusesFindAllHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  statusesFindAllResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(PublicSchema) }),
  }),
  statusesFindAllResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  statusesFindParams: t.Object({ userId: t.String() }),
  statusesFindHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  statusesFindResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: PublicSchema }) }),
  statusesFindResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  statusesFindResponse404: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  userStatusGetStatusHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  userStatusGetStatusResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: PrivateSchema }),
  }),
  userStatusGetStatusResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userStatusGetStatusResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userStatusSetStatusHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  userStatusSetStatusBody: t.Object({
    statusType: t.String({ description: 'The new status type' }),
  }),
  userStatusSetStatusResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: PrivateSchema }),
  }),
  userStatusSetStatusResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userStatusSetStatusResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userStatusSetPredefinedMessageHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  userStatusSetPredefinedMessageBody: t.Object({
    messageId: t.String({ description: 'ID of the predefined message' }),
    clearAt: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'When the message should be cleared',
        }),
        t.Null(),
      ]),
    ),
  }),
  userStatusSetPredefinedMessageResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: PrivateSchema }),
  }),
  userStatusSetPredefinedMessageResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userStatusSetPredefinedMessageResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userStatusSetCustomMessageHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  userStatusSetCustomMessageBody: t.Object({
    statusIcon: t.Optional(t.Union([t.String({ description: 'Icon of the status' }), t.Null()])),
    message: t.Optional(t.Union([t.String({ description: 'Message of the status' }), t.Null()])),
    clearAt: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'When the message should be cleared',
        }),
        t.Null(),
      ]),
    ),
  }),
  userStatusSetCustomMessageResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: PrivateSchema }),
  }),
  userStatusSetCustomMessageResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userStatusSetCustomMessageResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userStatusSetCustomMessageResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userStatusClearMessageHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  userStatusClearMessageResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userStatusClearMessageResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  userStatusRevertStatusParams: t.Object({ messageId: t.String() }),
  userStatusRevertStatusHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  userStatusRevertStatusResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Union([PrivateSchema, t.Array(t.Unknown(), { maxItems: 0 })]),
    }),
  }),
  userStatusRevertStatusResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
