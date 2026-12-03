import { t, type UnwrapSchema } from 'elysia'
import { CommandSchema, CommandTypeSchema } from '../../components/schemas'

export const CommandsModel = {
  getCommandsQuery: t.Object({
    all: t.Optional(t.Boolean()),
    userId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    deviceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    groupId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    refresh: t.Optional(t.Boolean()),
  }),
  getCommandsResponse200: t.Array(CommandSchema),
  getCommandsSendQuery: t.Object({
    deviceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getCommandsSendResponse200: t.Array(CommandSchema),
  getCommandsTypesQuery: t.Object({
    deviceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    protocol: t.Optional(t.String()),
    textChannel: t.Optional(t.Boolean()),
  }),
  getCommandsTypesResponse200: t.Array(CommandTypeSchema),
  putCommandsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteCommandsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type CommandsModel = {
  [k in keyof typeof CommandsModel]: UnwrapSchema<(typeof CommandsModel)[k]>
}
