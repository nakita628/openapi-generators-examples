import { t, type UnwrapSchema } from 'elysia'
import { MailboxSchema } from '../../components/schemas'

export const MailboxesModel = {
  GetMailboxesQuery: t.Object({
    domain_name: t.Optional(
      t.Union([
        t.String({ description: 'Obligated domain name for getting mailboxes.' }),
        t.Null(),
      ]),
    ),
  }),
  GetMailboxesResponse200: t.Array(MailboxSchema),
  GetMailboxParams: t.Object({ mailboxName: t.String() }),
  GetMailboxQuery: t.Object({ mailbox_name: t.String({ description: 'Mailbox name.' }) }),
  DeleteMailboxParams: t.Object({ mailboxName: t.String() }),
  DeleteMailboxQuery: t.Object({ mailbox_name: t.String({ description: 'Mailbox name.' }) }),
  ConfigureMailboxAutoForwardParams: t.Object({ mailboxName: t.String() }),
  ConfigureMailboxAutoForwardQuery: t.Object({
    mailbox_name: t.String({ description: 'Mailbox name.' }),
  }),
  ConfigureMailboxAutoReplyParams: t.Object({ mailboxName: t.String() }),
  ConfigureMailboxAutoReplyQuery: t.Object({
    mailbox_name: t.String({ description: 'Mailbox name.' }),
  }),
  ChangeMailboxPasswordParams: t.Object({ mailboxName: t.String() }),
  ChangeMailboxPasswordQuery: t.Object({
    mailbox_name: t.String({ description: 'Mailbox name.' }),
  }),
} as const

export type MailboxesModel = {
  [k in keyof typeof MailboxesModel]: UnwrapSchema<(typeof MailboxesModel)[k]>
}
