import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateMailboxRequestSchema, MailboxDetailSchema, MailboxSchema } from '../components'

const t = initTRPC.create()

export const mailboxesRouter = t.router({
  getMailboxes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Obligated domain name for getting mailboxes.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MailboxSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMailboxes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMailboxRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMailboxesMailboxName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }),
          mailboxName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MailboxDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMailboxesMailboxName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }),
          mailboxName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailboxesMailboxNameAutoforward: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }),
          mailboxName: Schema.String,
          copy_to_myself: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Copy to myself' }),
          ),
          email_addresses: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'E-mail addresses to which e-mails are forwarded',
            }),
          ),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailboxesMailboxNameAutoreply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }),
          mailboxName: Schema.String,
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Enabled' })),
          message: Schema.optionalKey(Schema.String.annotate({ description: 'Message' })),
          subject: Schema.optionalKey(Schema.String.annotate({ description: 'Subject' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailboxesMailboxNamePassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mailbox_name: Schema.String.annotate({ description: 'Mailbox name.' }),
          mailboxName: Schema.String,
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
