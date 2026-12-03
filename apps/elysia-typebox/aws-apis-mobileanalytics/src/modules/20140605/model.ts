import { t, type UnwrapSchema } from 'elysia'
import { EventSchema } from '../../components/schemas'

export const _20140605Model = {
  PutEventsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-client-context': t.String(),
    'x-amz-client-context-encoding': t.Optional(t.String()),
  }),
  PutEventsBody: t.Object({
    events: t.Array(EventSchema, { description: 'An array of Event JSON objects' }),
  }),
} as const

export type _20140605Model = {
  [k in keyof typeof _20140605Model]: UnwrapSchema<(typeof _20140605Model)[k]>
}
