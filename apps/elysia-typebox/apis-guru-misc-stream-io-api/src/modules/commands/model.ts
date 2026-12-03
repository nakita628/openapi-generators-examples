import { t, type UnwrapSchema } from 'elysia'

export const CommandsModel = {
  GetCommandParams: t.Object({ name: t.String() }),
  UpdateCommandParams: t.Object({
    name: t.String({ title: 'Name', description: 'Unique command name', writeOnly: true }),
  }),
  DeleteCommandParams: t.Object({ name: t.String() }),
} as const

export type CommandsModel = {
  [k in keyof typeof CommandsModel]: UnwrapSchema<(typeof CommandsModel)[k]>
}
