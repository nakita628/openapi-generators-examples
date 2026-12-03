import { t, type UnwrapSchema } from 'elysia'
import { CodedErrorSchema, InvalidChannelErrorSchema } from '../../components/schemas'

export const DefaultStreamsModel = {
  addDefaultStreamBody: t.Object({
    stream_id: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'The ID of the target channel.\n',
    }),
  }),
  addDefaultStreamResponse400: t.Union([
    t.Intersect([InvalidChannelErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  removeDefaultStreamBody: t.Object({
    stream_id: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'The ID of the target channel.\n',
    }),
  }),
  removeDefaultStreamResponse400: t.Intersect([InvalidChannelErrorSchema, t.Unknown()]),
} as const

export type DefaultStreamsModel = {
  [k in keyof typeof DefaultStreamsModel]: UnwrapSchema<(typeof DefaultStreamsModel)[k]>
}
