import { t, type UnwrapSchema } from 'elysia'

export const ChanneltypesModel = {
  GetChannelTypeParams: t.Object({
    name: t.String({ title: 'Name', description: 'Channel type name', writeOnly: true }),
  }),
  UpdateChannelTypeParams: t.Object({ name: t.String({ writeOnly: true }) }),
  DeleteChannelTypeParams: t.Object({
    name: t.String({ title: 'Name', description: 'Channel type name', writeOnly: true }),
  }),
} as const

export type ChanneltypesModel = {
  [k in keyof typeof ChanneltypesModel]: UnwrapSchema<(typeof ChanneltypesModel)[k]>
}
