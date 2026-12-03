import { t, type UnwrapSchema } from 'elysia'

export const IndexPhpModel = {
  avatarGetAvatarDarkParams: t.Object({
    userId: t.String({ minLength: 1 }),
    size: t
      .Transform(
        t.Union([
          t.Union([t.Literal('64'), t.Literal('512')]),
          t.UnionEnum([64, 512], { default: undefined }),
        ]),
      )
      .Decode((v): 64 | 512 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  avatarGetAvatarDarkQuery: t.Object({
    guestFallback: t.Optional(t.Boolean({ default: false })),
    v: t.Optional(t.String({ default: '' })),
  }),
  avatarGetAvatarDarkResponse404: t.Unknown(),
  avatarGetAvatarParams: t.Object({
    userId: t.String({ minLength: 1 }),
    size: t
      .Transform(
        t.Union([
          t.Union([t.Literal('64'), t.Literal('512')]),
          t.UnionEnum([64, 512], { default: undefined }),
        ]),
      )
      .Decode((v): 64 | 512 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  avatarGetAvatarQuery: t.Object({
    guestFallback: t.Optional(t.Boolean({ default: false })),
    v: t.Optional(t.String({ default: '' })),
  }),
  avatarGetAvatarResponse404: t.Unknown(),
  csrfTokenIndexResponse200: t.Object({ token: t.String() }),
  csrfTokenIndexResponse403: t.Unknown(),
  clientFlowLoginV2PollBody: t.Object({ token: t.String({ description: 'Token of the flow' }) }),
  clientFlowLoginV2PollResponse404: t.Unknown(),
  clientFlowLoginV2InitHeaders: t.Object({ 'user-agent': t.Optional(t.String()) }),
  guestAvatarGetAvatarParams: t.Object({
    guestName: t.String(),
    size: t
      .Transform(
        t.Union([
          t.Union([t.Literal('64'), t.Literal('512')]),
          t.UnionEnum([64, 512], { default: undefined }),
        ]),
      )
      .Decode((v): 64 | 512 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  guestAvatarGetAvatarQuery: t.Object({
    darkTheme: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean({ default: false }), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  guestAvatarGetAvatarDarkParams: t.Object({
    guestName: t.String(),
    size: t
      .Transform(
        t.Union([
          t.Union([t.Literal('64'), t.Literal('512')]),
          t.UnionEnum([64, 512], { default: undefined }),
        ]),
      )
      .Decode((v): 64 | 512 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  loginConfirmPasswordBody: t.Object({
    password: t.String({ description: 'The password of the user' }),
  }),
  loginConfirmPasswordResponse200: t.Object({
    lastLogin: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  loginConfirmPasswordResponse401: t.Object({ message: t.String() }),
  loginConfirmPasswordResponse403: t.Unknown(),
  ocmDiscoveryResponse200: t.Object({
    enabled: t.Boolean(),
    apiVersion: t.String(),
    endPoint: t.String(),
    resourceTypes: t.Array(
      t.Object({
        name: t.String(),
        shareTypes: t.Array(t.String()),
        protocols: t.Object({ webdav: t.String() }),
      }),
    ),
  }),
  ocmDiscoveryResponse500: t.Object({ message: t.String() }),
  previewGetPreviewQuery: t.Object({
    file: t.Optional(t.String({ default: '' })),
    x: t.Optional(
      t.Integer({ format: 'int64', minimum: -1, maximum: 9007199254740991, default: 32 }),
    ),
    y: t.Optional(
      t.Integer({ format: 'int64', minimum: -1, maximum: 9007199254740991, default: 32 }),
    ),
    a: t.Optional(t.Boolean({ default: false })),
    forceIcon: t.Optional(t.Boolean({ default: true })),
    mode: t.Optional(t.UnionEnum(['fill', 'cover'], { default: 'fill' })),
    mimeFallback: t.Optional(t.Boolean({ default: false })),
  }),
  previewGetPreviewResponse400: t.Unknown(),
  previewGetPreviewResponse401: t.Object({ message: t.String() }),
  previewGetPreviewResponse403: t.Unknown(),
  previewGetPreviewResponse404: t.Unknown(),
  previewGetPreviewByFileIdQuery: t.Object({
    fileId: t.Integer({ format: 'int64', minimum: 1, maximum: 9007199254740991 }),
    x: t.Optional(
      t.Integer({ format: 'int64', minimum: -1, maximum: 9007199254740991, default: 32 }),
    ),
    y: t.Optional(
      t.Integer({ format: 'int64', minimum: -1, maximum: 9007199254740991, default: 32 }),
    ),
    a: t.Optional(t.Boolean({ default: false })),
    forceIcon: t.Optional(t.Boolean({ default: true })),
    mode: t.Optional(t.UnionEnum(['fill', 'cover'], { default: 'fill' })),
    mimeFallback: t.Optional(t.Boolean({ default: false })),
  }),
  previewGetPreviewByFileIdResponse400: t.Unknown(),
  previewGetPreviewByFileIdResponse401: t.Object({ message: t.String() }),
  previewGetPreviewByFileIdResponse403: t.Unknown(),
  previewGetPreviewByFileIdResponse404: t.Unknown(),
  previewGetMimeIconUrlQuery: t.Object({
    mime: t.Optional(t.String({ default: 'application/octet-stream' })),
  }),
  referencePreviewParams: t.Object({ referenceId: t.String() }),
  referencePreviewResponse404: t.String(),
  wipeCheckWipeBody: t.Object({ token: t.String({ description: 'App password' }) }),
  wipeCheckWipeResponse200: t.Object({ wipe: t.Boolean() }),
  wipeCheckWipeResponse404: t.Unknown(),
  wipeWipeDoneBody: t.Object({ token: t.String({ description: 'App password' }) }),
  wipeWipeDoneResponse200: t.Unknown(),
  wipeWipeDoneResponse404: t.Unknown(),
} as const

export type IndexPhpModel = {
  [k in keyof typeof IndexPhpModel]: UnwrapSchema<(typeof IndexPhpModel)[k]>
}
