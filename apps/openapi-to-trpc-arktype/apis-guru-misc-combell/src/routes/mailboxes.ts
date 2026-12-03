import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateMailboxRequestSchema, MailboxDetailSchema, MailboxSchema } from '../components'

const t = initTRPC.create()

export const mailboxesRouter = t.router({
  getMailboxes: t.procedure
    .input(
      type({
        'domain_name?': type('string | null').describe(
          'Obligated domain name for getting mailboxes.',
        ),
      }),
    )
    .output(type(MailboxSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMailboxes: t.procedure.input(CreateMailboxRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMailboxesMailboxName: t.procedure
    .input(type({ mailbox_name: type('string').describe('Mailbox name.'), mailboxName: 'string' }))
    .output(MailboxDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMailboxesMailboxName: t.procedure
    .input(type({ mailbox_name: type('string').describe('Mailbox name.'), mailboxName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailboxesMailboxNameAutoforward: t.procedure
    .input(
      type({
        mailbox_name: type('string').describe('Mailbox name.'),
        mailboxName: 'string',
        'copy_to_myself?': type('boolean').describe('Copy to myself'),
        'email_addresses?': type('string[]').describe(
          'E-mail addresses to which e-mails are forwarded',
        ),
        'enabled?': type('boolean').describe('Enabled'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailboxesMailboxNameAutoreply: t.procedure
    .input(
      type({
        mailbox_name: type('string').describe('Mailbox name.'),
        mailboxName: 'string',
        'enabled?': type('boolean').describe('Enabled'),
        'message?': type('string').describe('Message'),
        'subject?': type('string').describe('Subject'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMailboxesMailboxNamePassword: t.procedure
    .input(
      type({
        mailbox_name: type('string').describe('Mailbox name.'),
        mailboxName: 'string',
        'password?': type('string').describe(
          'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
