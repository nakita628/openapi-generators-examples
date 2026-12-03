import { t, type UnwrapSchema } from 'elysia'

export const CommunicationModel = {
  communicationQuery: t.Object({ all: t.Optional(t.Boolean({ default: false })) }),
} as const

export type CommunicationModel = {
  [k in keyof typeof CommunicationModel]: UnwrapSchema<(typeof CommunicationModel)[k]>
}
