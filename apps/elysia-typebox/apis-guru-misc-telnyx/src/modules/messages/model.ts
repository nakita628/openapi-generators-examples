import { t, type UnwrapSchema } from 'elysia'
import { OutboundMessagePayloadSchema } from '../../components/schemas'

export const MessagesModel = {
  createMessageResponse200: t.Object(
    { data: t.Optional(OutboundMessagePayloadSchema) },
    { title: 'Message Response' },
  ),
  createLongCodeMessageResponse200: t.Object(
    { data: t.Optional(OutboundMessagePayloadSchema) },
    { title: 'Message Response' },
  ),
  createNumberPoolMessageResponse200: t.Object(
    { data: t.Optional(OutboundMessagePayloadSchema) },
    { title: 'Message Response' },
  ),
  createShortCodeMessageResponse200: t.Object(
    { data: t.Optional(OutboundMessagePayloadSchema) },
    { title: 'Message Response' },
  ),
  retrieveMessageParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  retrieveMessageResponse200: t.Object(
    { data: t.Optional(OutboundMessagePayloadSchema) },
    { title: 'Message Response' },
  ),
} as const

export type MessagesModel = {
  [k in keyof typeof MessagesModel]: UnwrapSchema<(typeof MessagesModel)[k]>
}
