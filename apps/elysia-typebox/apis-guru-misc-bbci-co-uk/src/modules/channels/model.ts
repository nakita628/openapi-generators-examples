import { t, type UnwrapSchema } from 'elysia'

export const ChannelsModel = {
  Get_Channels_Query: t.Object({
    region: t.Optional(t.String()),
    lang: t.UnionEnum(['en', 'cy', 'ga', 'gd', 'pi'], { default: undefined }),
  }),
  GetBroadcastsByChannelParams: t.Object({ channel: t.String() }),
  GetBroadcastsByChannelQuery: t.Object({
    lang: t.UnionEnum(['en', 'cy', 'ga', 'gd', 'pi'], { default: undefined }),
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
    mixin: t.Optional(t.UnionEnum(['live', 'promotions'], { default: undefined })),
    per_page: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    from: t.Optional(t.String()),
  }),
  GetHighlightsByChannelParams: t.Object({ channel: t.String() }),
  GetHighlightsByChannelQuery: t.Object({
    lang: t.UnionEnum(['en', 'cy', 'ga', 'gd', 'pi'], { default: undefined }),
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
    live: t.Optional(t.Boolean()),
    mixin: t.Optional(t.UnionEnum(['live', 'promotions'], { default: undefined })),
  }),
  GetProgrammesByChannelParams: t.Object({ channel: t.String() }),
  GetProgrammesByChannelQuery: t.Object({
    lang: t.UnionEnum(['en', 'cy', 'ga', 'gd', 'pi'], { default: undefined }),
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
    page: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    per_page: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  GetScheduleByChannelParams: t.Object({ channel: t.String(), date: t.String() }),
  GetScheduleByChannelQuery: t.Object({
    lang: t.UnionEnum(['en', 'cy', 'ga', 'gd', 'pi'], { default: undefined }),
    rights: t.UnionEnum(['mobile', 'tv', 'web'], { default: 'web' }),
    availability: t.UnionEnum(['all', 'available'], { default: 'available' }),
  }),
} as const

export type ChannelsModel = {
  [k in keyof typeof ChannelsModel]: UnwrapSchema<(typeof ChannelsModel)[k]>
}
