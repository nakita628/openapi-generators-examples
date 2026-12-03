import { t, type UnwrapSchema } from 'elysia'

export const DirectoriesModel = {
  CreateContactInMailinglistParams: t.Object({
    DirectoryId: t.String(),
    MailingListId: t.String(),
  }),
} as const

export type DirectoriesModel = {
  [k in keyof typeof DirectoriesModel]: UnwrapSchema<(typeof DirectoriesModel)[k]>
}
