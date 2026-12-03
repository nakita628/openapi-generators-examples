import { t } from 'elysia'

export const RecordingStatusUpdateBodyRequestBodySchema = t.Object({
  action: t.Optional(t.Literal('recover')),
})

export const UpdateChannelBodyRequestBodySchema = t.Object({
  name: t.String({ description: 'A new name for the channel.' }),
})

export const UploadVBRequestBodySchema = t.Unknown()
