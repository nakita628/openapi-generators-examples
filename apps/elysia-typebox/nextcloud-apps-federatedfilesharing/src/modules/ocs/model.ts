import { t, type UnwrapSchema } from 'elysia'
import { OCSMetaSchema } from '../../components/schemas'

export const OcsModel = {
  requestHandlerCreateShareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  requestHandlerCreateShareBody: t.Object({
    remote: t.Optional(
      t.Union([t.String({ description: 'Address of the remote', default: null }), t.Null()]),
    ),
    token: t.Optional(
      t.Union([
        t.String({ description: 'Shared secret between servers', default: null }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([t.String({ description: 'Name of the shared resource', default: null }), t.Null()]),
    ),
    owner: t.Optional(
      t.Union([t.String({ description: 'Display name of the receiver', default: null }), t.Null()]),
    ),
    sharedBy: t.Optional(
      t.Union([t.String({ description: 'Display name of the sender', default: null }), t.Null()]),
    ),
    shareWith: t.Optional(
      t.Union([
        t.String({ description: 'ID of the user that receives the share', default: null }),
        t.Null(),
      ]),
    ),
    remoteId: t.Optional(
      t.Union([t.String({ description: 'ID of the remote', default: null }), t.Null()]),
    ),
    sharedByFederatedId: t.Optional(
      t.Union([t.String({ description: 'Federated ID of the sender', default: null }), t.Null()]),
    ),
    ownerFederatedId: t.Optional(
      t.Union([t.String({ description: 'Federated ID of the receiver', default: null }), t.Null()]),
    ),
  }),
  requestHandlerCreateShareResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  requestHandlerReShareParams: t.Object({ id: t.String() }),
  requestHandlerReShareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  requestHandlerReShareBody: t.Object({
    token: t.Optional(
      t.Union([
        t.String({ description: 'Shared secret between servers', default: null }),
        t.Null(),
      ]),
    ),
    shareWith: t.Optional(
      t.Union([
        t.String({ description: 'ID of the user that receives the share', default: null }),
        t.Null(),
      ]),
    ),
    remoteId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'ID of the remote',
          default: 0,
        }),
        t.Null(),
      ]),
    ),
  }),
  requestHandlerReShareResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ token: t.String(), remoteId: t.String() }),
    }),
  }),
  requestHandlerReShareResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  requestHandlerUpdatePermissionsParams: t.Object({ id: t.String() }),
  requestHandlerUpdatePermissionsHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  requestHandlerUpdatePermissionsBody: t.Object({
    token: t.Optional(
      t.Union([
        t.String({ description: 'Shared secret between servers', default: null }),
        t.Null(),
      ]),
    ),
    permissions: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'New permissions',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  }),
  requestHandlerUpdatePermissionsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  requestHandlerUpdatePermissionsResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  requestHandlerAcceptShareParams: t.Object({ id: t.String() }),
  requestHandlerAcceptShareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  requestHandlerAcceptShareBody: t.Object({
    token: t.Optional(
      t.Union([
        t.String({ description: 'Shared secret between servers', default: null }),
        t.Null(),
      ]),
    ),
  }),
  requestHandlerAcceptShareResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  requestHandlerDeclineShareParams: t.Object({ id: t.String() }),
  requestHandlerDeclineShareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  requestHandlerDeclineShareBody: t.Object({
    token: t.Optional(
      t.Union([
        t.String({ description: 'Shared secret between servers', default: null }),
        t.Null(),
      ]),
    ),
  }),
  requestHandlerDeclineShareResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  requestHandlerUnshareParams: t.Object({ id: t.String() }),
  requestHandlerUnshareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  requestHandlerUnshareBody: t.Object({
    token: t.Optional(
      t.Union([
        t.String({ description: 'Shared secret between servers', default: null }),
        t.Null(),
      ]),
    ),
  }),
  requestHandlerUnshareResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  requestHandlerRevokeParams: t.Object({ id: t.String() }),
  requestHandlerRevokeHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  requestHandlerRevokeBody: t.Object({
    token: t.Optional(
      t.Union([
        t.String({ description: 'Shared secret between servers', default: null }),
        t.Null(),
      ]),
    ),
  }),
  requestHandlerRevokeResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  requestHandlerRevokeResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  requestHandlerMoveParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestHandlerMoveHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  requestHandlerMoveBody: t.Object({
    token: t.Optional(
      t.Union([
        t.String({ description: 'Shared secret between servers', default: null }),
        t.Null(),
      ]),
    ),
    remote: t.Optional(
      t.Union([t.String({ description: 'Address of the remote', default: null }), t.Null()]),
    ),
    remote_id: t.Optional(
      t.Union([t.String({ description: 'ID of the remote', default: null }), t.Null()]),
    ),
  }),
  requestHandlerMoveResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ remote: t.String(), owner: t.String() }),
    }),
  }),
  requestHandlerMoveResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
