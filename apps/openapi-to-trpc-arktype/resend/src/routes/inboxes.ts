import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttachmentSchema,
  CreateInboxDraftResponseSuccessSchema,
  CreateInboxLabelResponseSuccessSchema,
  CreateInboxOptionsSchema,
  CreateInboxResponseSuccessSchema,
  ForwardInboxThreadEmailResponseSuccessSchema,
  InboxAgentSchema,
  InboxDraftAttachmentInputSchema,
  InboxDraftSchema,
  InboxSchema,
  InboxThreadEmailSchema,
  InboxThreadLabelListSchema,
  InboxThreadSummarySchema,
  ListInboxDraftsResponseSuccessSchema,
  ListInboxLabelsResponseSuccessSchema,
  ListInboxThreadEmailsResponseSuccessSchema,
  ListInboxThreadsResponseSuccessSchema,
  ListInboxesResponseSuccessSchema,
  RemoveInboxDraftResponseSuccessSchema,
  RemoveInboxLabelResponseSuccessSchema,
  RemoveInboxResponseSuccessSchema,
  RemoveInboxThreadResponseSuccessSchema,
  ReplyInboxThreadEmailResponseSuccessSchema,
  SearchInboxThreadsResponseSuccessSchema,
  SendInboxDraftResponseSuccessSchema,
  UpdateInboxAgentResponseSuccessSchema,
  UpdateInboxDraftResponseSuccessSchema,
  UpdateInboxLabelResponseSuccessSchema,
  UpdateInboxResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const inboxesRouter = t.router({
  getInboxes: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListInboxesResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxes: t.procedure
    .input(CreateInboxOptionsSchema)
    .output(CreateInboxResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxId: t.procedure
    .input(type({ inbox_id: 'string' }))
    .output(InboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxId: t.procedure
    .input(type({ inbox_id: 'string' }))
    .output(RemoveInboxResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxId: t.procedure
    .input(
      type({
        inbox_id: 'string',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'New internal name for the inbox. Recipients do not see it. Between 1 and 64 characters after trimming.',
          ),
        'from_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 78 || ctx.mustBe('at most 78 characters'))
          .describe(
            'The name recipients see when mail is sent from this inbox. A plain name, not a `Name <email>` address. Max 78 characters. It cannot contain a colon, `<`, `>`, line breaks, or other control characters. An email address inside the name must be on a domain the team has verified for sending. An empty string removes it.',
          ),
      }),
    )
    .output(UpdateInboxResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdAgent: t.procedure
    .input(type({ inbox_id: 'string' }))
    .output(InboxAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxIdAgent: t.procedure
    .input(
      type({
        inbox_id: 'string',
        'instructions?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
            ),
        )
          .or('null')
          .describe(
            'Instructions the agent follows when it handles the threads of the inbox. Max 4000 characters. Leading and trailing whitespace is trimmed, and the trimmed value must not be empty. Send null to clear the instructions.',
          ),
        'tone?': type(
          "'concise_professional' | 'concise_casual' | 'expanded_professional' | 'expanded_casual' | null",
        ).describe('The tone the agent writes in. Send null to clear the tone.'),
        'actions?': type(
          "'draft_reply' | 'forward_thread' | 'add_labels' | 'assign_thread' | 'mark_as_spam' | 'archive' | 'move_to_trash'",
        )
          .array()
          .describe(
            'The actions the agent can take. Replaces the whole set. Duplicates are removed. Send an empty array to disable all actions. The old names `archive_thread` and `delete_thread` return a 422. Use `archive` and `move_to_trash`.',
          ),
      }),
    )
    .output(UpdateInboxAgentResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdLabels: t.procedure
    .input(type({ inbox_id: 'string' }))
    .output(ListInboxLabelsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdLabels: t.procedure
    .input(
      type({
        inbox_id: 'string',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'The name of the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
          ),
        'color?': type('string')
          .and(/^#[0-9A-Fa-f]{6}$/)
          .describe(
            'The color of the label, as a `#RRGGBB` hex color. It is stored in uppercase. When omitted, a random color from the dashboard palette is used.',
          ),
      }),
    )
    .output(CreateInboxLabelResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdLabelsLabelId: t.procedure
    .input(type({ inbox_id: 'string', label_id: 'string.uuid' }))
    .output(RemoveInboxLabelResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxIdLabelsLabelId: t.procedure
    .input(
      type({
        inbox_id: 'string',
        label_id: 'string.uuid',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'A new name for the label. Max 64 characters. Leading and trailing whitespace is trimmed. Must not match another label on the inbox, compared without case.',
          ),
        'color?': type('string')
          .and(/^#[0-9A-Fa-f]{6}$/)
          .describe(
            'A new color for the label, as a `#RRGGBB` hex color. It is stored in uppercase.',
          ),
      }),
    )
    .output(UpdateInboxLabelResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreads: t.procedure
    .input(
      type({
        inbox_id: 'string',
        'folders?': type("'inbox' | 'archive' | 'spam' | 'sent' | 'trash'").array(),
        'labels?': type('string.uuid[]').and(type('unknown[] <= 50')),
        'read?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListInboxThreadsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreadsSearch: t.procedure
    .input(
      type({
        inbox_id: 'string',
        'query?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        'from?': type('string[]').and(type('unknown[] <= 20')),
        'to?': type('string[]').and(type('unknown[] <= 20')),
        'cc?': type('string[]').and(type('unknown[] <= 20')),
        'bcc?': type('string[]').and(type('unknown[] <= 20')),
        'has_attachment?': 'boolean',
        'start_date?': 'string',
        'end_date?': 'string',
        'folders?': type("'inbox' | 'archive' | 'spam' | 'sent' | 'trash'").array(),
        'labels?': type('string.uuid[]').and(type('unknown[] <= 50')),
        'read?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(SearchInboxThreadsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreadsThreadId: t.procedure
    .input(type({ inbox_id: 'string', thread_id: 'string.uuid' }))
    .output(InboxThreadSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdThreadsThreadId: t.procedure
    .input(type({ inbox_id: 'string', thread_id: 'string.uuid' }))
    .output(RemoveInboxThreadResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxIdThreadsThreadId: t.procedure
    .input(
      type({
        inbox_id: 'string',
        thread_id: 'string.uuid',
        'read?': type('boolean').describe('Marks every email in the thread read or unread.'),
        'folder?': type("'inbox' | 'archive' | 'spam' | 'trash'").describe(
          'Moves the thread to this folder. `sent` is assigned automatically and cannot be set.',
        ),
      }),
    )
    .output(InboxThreadSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInboxesInboxIdThreadsThreadIdLabels: t.procedure
    .input(
      type({
        inbox_id: 'string',
        thread_id: 'string.uuid',
        labels: type('string.uuid[]')
          .and(type('unknown[] <= 100'))
          .describe(
            'The IDs of the labels the thread carries after the change. Up to 100 IDs, each a label of the inbox. Pass an empty array to take every label off the thread.',
          ),
      }),
    )
    .output(InboxThreadLabelListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdThreadsThreadIdLabels: t.procedure
    .input(
      type({
        inbox_id: 'string',
        thread_id: 'string.uuid',
        labels: type('string.uuid[]')
          .and(type('1 <= unknown[] <= 10'))
          .describe(
            'The IDs of the labels to apply to the thread. Between 1 and 10 IDs, each a label of the inbox.',
          ),
      }),
    )
    .output(InboxThreadLabelListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdThreadsThreadIdLabelsLabelId: t.procedure
    .input(type({ inbox_id: 'string', thread_id: 'string.uuid', label_id: 'string.uuid' }))
    .output(InboxThreadLabelListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreadsThreadIdEmails: t.procedure
    .input(
      type({
        inbox_id: 'string',
        thread_id: 'string.uuid',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListInboxThreadEmailsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdThreadsThreadIdEmailsEmailId: t.procedure
    .input(type({ inbox_id: 'string', thread_id: 'string.uuid', email_id: 'string.uuid' }))
    .output(InboxThreadEmailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdThreadsThreadIdEmailsEmailIdReply: t.procedure
    .input(
      type({
        inbox_id: 'string',
        thread_id: 'string.uuid',
        email_id: 'string.uuid',
        'cc?': type(type('string').or(type('string[]').and(type('unknown[] <= 49'))))
          .or('null')
          .describe(
            'CC recipient email address. For multiple addresses, send as an array of strings. Without `reply_all`, the reply copies only these addresses. With `reply_all`, these addresses are merged with the copied recipients, without duplicates. `cc` and `bcc` combined must be fewer than 50 addresses. After the `to` recipients are added, the reply cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          ),
        'bcc?': type(type('string').or(type('string[]').and(type('unknown[] <= 49'))))
          .or('null')
          .describe(
            'BCC recipient email address. For multiple addresses, send as an array of strings. BCC recipients of the original message are never copied. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          ),
        'html?': type('string').describe('The HTML body of the reply.'),
        'text?': type('string').describe('The plain-text body of the reply.'),
        'subject?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
          .describe(
            'The subject of the reply. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Re:` if it does not already start with it.',
          ),
        'reply_all?': type('boolean').describe(
          "Reply to everyone on the original message. For a message the inbox received, the reply goes to its `Reply-To` addresses, or to its sender when it has none, and copies the other addresses of its `To` header and its `cc` recipients in `cc`. For a message the inbox sent, the reply goes to that message's `Reply-To` addresses when they are not the inbox address, otherwise to its `to` recipients, and copies its `cc` recipients. The inbox address is always excluded, and duplicates are removed.",
        ),
        'attachments?': type(type(AttachmentSchema).array())
          .or('null')
          .describe(
            'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. The `content` of all files can total at most 25 MB. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request.',
          ),
        'headers?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe(
            'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
          ),
      }),
    )
    .output(ReplyInboxThreadEmailResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdThreadsThreadIdEmailsEmailIdForward: t.procedure
    .input(
      type({
        inbox_id: 'string',
        thread_id: 'string.uuid',
        email_id: 'string.uuid',
        to: type('string')
          .or(type('string[]').and(type('1 <= unknown[] <= 50')))
          .describe(
            'Recipient email address. For multiple addresses, send as an array of strings. Must name at least one address. `to`, `cc` and `bcc` combined cannot exceed 50 recipients. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          ),
        'cc?': type(type('string').or(type('string[]').and(type('unknown[] <= 50'))))
          .or('null')
          .describe(
            'CC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          ),
        'bcc?': type(type('string').or(type('string[]').and(type('unknown[] <= 50'))))
          .or('null')
          .describe(
            'BCC recipient email address. For multiple addresses, send as an array of strings. Counts toward the 50-recipient limit. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          ),
        'html?': type('string').describe('An HTML note sent above the quoted original.'),
        'text?': type('string').describe('A plain-text note sent above the quoted original.'),
        'subject?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
          .describe(
            'The subject of the forward. Cannot be only whitespace or contain a line break. When omitted, the thread subject is used, prefixed with `Fwd:` if it does not already start with it.',
          ),
        'attachments?': type(type(AttachmentSchema).array())
          .or('null')
          .describe(
            'Files to attach, as on `POST /emails`. Each one needs `content` or `path`. They share one limit with the attachments of the original message, which the forward also sends. Together they can have at most 25 MB of `content`. A `path` file does not count toward the 25 MB, because it is fetched when the email is sent. An empty file, a blocked file type, a `path` that does not start with `http` or that starts with `http://localhost:`, or a `content_type` that is not a valid MIME type returns a 422. Other `path` problems fail the email when it is sent, not the request.',
          ),
        'headers?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe(
            'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
          ),
      }),
    )
    .output(ForwardInboxThreadEmailResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdDrafts: t.procedure
    .input(
      type({
        inbox_id: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ListInboxDraftsResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdDrafts: t.procedure
    .input(
      type({
        inbox_id: 'string',
        'to?': type(type('string').or(type('string[]').and(type('unknown[] <= 50'))))
          .or('null')
          .describe(
            'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name, for example `Ada Lovelace <ada@example.org>`. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          ),
        'cc?': type(type('string').or(type('string[]').and(type('unknown[] <= 50'))))
          .or('null')
          .describe(
            'The CC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          ),
        'bcc?': type(type('string').or(type('string[]').and(type('unknown[] <= 50'))))
          .or('null')
          .describe(
            'The BCC recipients. For multiple addresses, send an array of strings. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          ),
        'subject?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
            ),
        )
          .or('null')
          .describe(
            'The subject. Max 2000 characters. A string that is only whitespace, or that contains a line break, is rejected.',
          ),
        'html?': type('string | null').describe('The HTML body.'),
        'text?': type('string | null').describe('The plain text body.'),
        'attachments?': type(type(InboxDraftAttachmentInputSchema).array())
          .or('null')
          .describe(
            'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422.',
          ),
        'thread_id?': type('string.uuid').describe(
          'The Thread ID to reply in. Must be sent with `reply_to_email_id`.',
        ),
        'reply_to_email_id?': type('string.uuid').describe(
          'The Email ID to reply to, as returned in `data[].id` by the list thread emails endpoint. Must be sent with `thread_id`.',
        ),
      }),
    )
    .output(CreateInboxDraftResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdDraftsDraftId: t.procedure
    .input(type({ inbox_id: 'string', draft_id: 'string.uuid' }))
    .output(InboxDraftSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdDraftsDraftId: t.procedure
    .input(type({ inbox_id: 'string', draft_id: 'string.uuid' }))
    .output(RemoveInboxDraftResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchInboxesInboxIdDraftsDraftId: t.procedure
    .input(
      type({
        inbox_id: 'string',
        draft_id: 'string.uuid',
        'to?': type(type('string').or(type('string[]').and(type('unknown[] <= 50'))))
          .or('null')
          .describe(
            'The recipients. For multiple addresses, send an array of strings. Each value can include a friendly name. Pass `null` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          ),
        'cc?': type(type('string').or(type('string[]').and(type('unknown[] <= 50'))))
          .or('null')
          .describe(
            'The CC recipients. Pass `null` or `[]` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          ),
        'bcc?': type(type('string').or(type('string[]').and(type('unknown[] <= 50'))))
          .or('null')
          .describe(
            'The BCC recipients. Pass `null` or `[]` to clear. Each address is `email@example.com` or `Name <email@example.com>`. An address that is not valid returns a 422.',
          ),
        'subject?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
            ),
        )
          .or('null')
          .describe(
            'The subject. Max 2000 characters. Cannot be only whitespace or contain a line break. Pass `null` to clear.',
          ),
        'html?': type('string | null').describe('The HTML body. Pass `null` to clear.'),
        'text?': type('string | null').describe('The plain text body. Pass `null` to clear.'),
        'attachments?': type(type(InboxDraftAttachmentInputSchema).array())
          .or('null')
          .describe(
            'Files to store on the draft. Each one needs a `filename` and either `content` or a `path` URL. A `path` file is downloaded when the request is made and stored on the draft. When both are sent, `path` is ignored. A `content_id` returns a 422. The files on a draft, downloaded ones included, can total at most 25 MB. A `path` that does not start with `http` or `https`, or that cannot be downloaded, returns a 422, and so does a request whose downloads take more than 20 seconds together. An empty file or a blocked file type returns a 422. Sending the field replaces every attachment on the draft. Send `[]` to remove them all. `null` also removes them all.',
          ),
      }),
    )
    .output(UpdateInboxDraftResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdDraftsDraftIdSend: t.procedure
    .input(
      type({
        inbox_id: 'string',
        draft_id: 'string.uuid',
        'headers?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe(
            'Custom headers to add to the email. The `In-Reply-To`, `References` and `Reply-To` headers are set by Resend and cannot be set here. Sending one of them, in any letter case, returns a 422. Header names cannot be empty, and names and values cannot contain line breaks or null characters, or the request returns a 422. `null` means no custom headers.',
          ),
      }),
    )
    .output(SendInboxDraftResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
