import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FinAgentAttachmentSchema,
  FinAgentAttributeErrorsSchema,
  FinAgentConversationMetadataSchema,
  FinAgentMessageSchema,
  FinAgentUserSchema,
} from '../components'

const t = initTRPC.create()

export const finRouter = t.router({
  postFinStart: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          'The ID of the conversation that is calling Fin via this API.',
        ),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        'attachments?': type(type(FinAgentAttachmentSchema).array())
          .and(type('unknown[] <= 10'))
          .describe(
            'An array of attachments to include with the message. Maximum of 10 attachments.',
          ),
        'conversation_metadata?': FinAgentConversationMetadataSchema,
        'environment?': type('string').describe(
          "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
        ),
        'response_format?': type("'html' | 'markdown'").describe(
          "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
        ),
      }),
    )
    .output(
      type({
        'conversation_id?': type('string').describe('The ID of the conversation.'),
        'intercom_conversation_id?': type('string').describe(
          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
        ),
        'user_id?': type('string').describe('The ID of the user.'),
        'status?': type(
          "'thinking' | 'replying' | 'awaiting_user_reply' | 'escalated' | 'resolved' | 'complete'",
        ).describe(
          "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
        ),
        'created_at_ms?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp the response was created at, with millisecond precision.'),
        'errors?': FinAgentAttributeErrorsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinReply: t.procedure
    .input(
      type({
        conversation_id: type('string').describe('The ID of the conversation.'),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        'attachments?': type(type(FinAgentAttachmentSchema).array())
          .and(type('unknown[] <= 10'))
          .describe(
            'An array of attachments to include with the message. Maximum of 10 attachments.',
          ),
        'response_format?': type("'html' | 'markdown'").describe(
          "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
        ),
      }),
    )
    .output(
      type({
        'conversation_id?': type('string').describe('The ID of the conversation.'),
        'intercom_conversation_id?': type('string').describe(
          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
        ),
        'user_id?': type('string').describe('The ID of the user.'),
        'status?': type(
          "'thinking' | 'replying' | 'awaiting_user_reply' | 'escalated' | 'resolved' | 'complete'",
        ).describe(
          "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
        ),
        'created_at_ms?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp the response was created at, with millisecond precision.'),
        'errors?': FinAgentAttributeErrorsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinCsat: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          'Your external conversation ID — the same ID you started the conversation with, and the one echoed on the `csat_requested` event.',
        ),
        rating: type("'terrible' | 'bad' | 'ok' | 'good' | 'amazing'").describe(
          "The rating the user selected — one of the `key` values from the `csat_requested` event's options.",
        ),
        'remark?': type('string').describe(
          'Optional free-text comment the user left alongside the rating. Can be added to an already-rated survey, but only once — the rating locks after a remark is recorded.',
        ),
      }),
    )
    .output(
      type({
        'conversation_id?': type('string').describe('The external ID of the rated conversation.'),
        'rating?': type("'terrible' | 'bad' | 'ok' | 'good' | 'amazing'").describe(
          'The rating now recorded on the conversation.',
        ),
        'status?': type("'rated'").describe('The result of the submission.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinCapabilities: t.procedure
    .input(
      type({
        user: type(FinAgentUserSchema).and(
          type('unknown').describe(
            'The user to list capabilities for. If no user exists for the id, one is created from the supplied details; if the user already exists, the supplied email and attributes update it.',
          ),
        ),
      }),
    )
    .output(
      type({
        'version?': type('string').describe(
          'The API version the capabilities document was generated for.',
        ),
        'capabilities?': type(
          type({
            'name?': type('string').describe(
              'The capability name. Procedures are named `run_procedure_<title_slug>_<id>`, with the slug cut to 80 characters, or `run_procedure_<id>` when the title gives no usable slug (for example a blank or non-Latin title); the static actions are named `reply`, `ask`, and `escalate`.',
            ),
            'description?': type('string | null').describe(
              'A description of the capability. For a procedure, the text is wrapped in `<untrusted-content>` tags, and is null when the procedure has no description.',
            ),
            'inputSchema?': type('unknown').describe(
              "A JSON Schema describing the request body to send to the capability's endpoint.",
            ),
            'endpoint?': type('string').describe(
              'The endpoint path to call to use this capability.',
            ),
            'method?': type('string').describe('The HTTP method to use.'),
          }),
        )
          .array()
          .describe('The list of capabilities available to this user, as tool definitions.'),
        'errors?': FinAgentAttributeErrorsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinAsk: t.procedure
    .input(
      type({
        conversation_id: type('string').describe(
          'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
        ),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        'conversation_metadata?': FinAgentConversationMetadataSchema,
        'attachments?': type(type(FinAgentAttachmentSchema).array())
          .and(type('unknown[] <= 10'))
          .describe(
            'An array of attachments to include with the message. Maximum of 10 attachments.',
          ),
        'environment?': type('string').describe(
          "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
        ),
        'response_format?': type("'html' | 'markdown'").describe(
          "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
        ),
      }),
    )
    .output(
      type({
        'conversation_id?': type('string').describe('The external ID of the conversation.'),
        'intercom_conversation_id?': type('string').describe(
          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
        ),
        'user_id?': type('string').describe('The ID of the user.'),
        'status?': type("'thinking' | 'replying' | 'resolved' | 'complete'").describe(
          "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
        ),
        'created_at_ms?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp the response was created at, with millisecond precision.'),
        'errors?': FinAgentAttributeErrorsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinProceduresProcedureIdRun: t.procedure
    .input(
      type({
        procedure_id: 'string',
        conversation_id: type('string').describe(
          'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
        ),
        user: FinAgentUserSchema,
        'message?': type({
          body: type('string').describe('The body of the message.'),
          'author?': type("'user' | 'agent' | 'fin'").describe(
            'Accepted but has no effect. The trigger message is always posted as an operator message.',
          ),
        }).describe(
          'Optional message posted to the conversation before the procedure runs. Only `body` is required.',
        ),
        'conversation_metadata?': type({
          'attributes?': type('unknown').describe(
            'A hash of conversation attributes. Limit to 20 attributes.\n',
          ),
        }).describe('Metadata about the conversation. Only attributes are accepted (no history).'),
        'environment?': type('string').describe(
          "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
        ),
      }),
    )
    .output(
      type({
        'conversation_id?': type('string').describe('The ID of the conversation.'),
        'intercom_conversation_id?': type('string').describe(
          'The internal Intercom conversation ID, useful for matching this Agent API session to the conversation in Intercom.',
        ),
        'user_id?': type('string').describe('The ID of the user.'),
        'procedure_id?': type('string').describe('The ID of the procedure that was run.'),
        'status?': type(
          "'thinking' | 'replying' | 'awaiting_user_reply' | 'escalated' | 'resolved' | 'complete'",
        ).describe(
          "Fin's status when the request was accepted. Always `thinking`; later statuses arrive as events.\n",
        ),
        'created_at_ms?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp the response was created at, with millisecond precision.'),
        'errors?': FinAgentAttributeErrorsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFinEscalate: t.procedure
    .input(type('unknown | unknown'))
    .output(
      type({
        'conversation_id?': type('string').describe(
          'The external ID of the conversation. When you escalate an existing conversation by `conversation_id`, this echoes the ID you sent. When you escalate a `user`, Fin creates an agent conversation for the escalation and generates this ID for it.',
        ),
        'intercom_conversation_id?': type('string').describe(
          'The internal Intercom ID of the agent conversation created for the escalation. Returned only when escalating on behalf of a `user`. Fin closes this conversation once the handoff completes; the teammate works in a separate Helpdesk conversation.',
        ),
        'status?': type("'escalated'").describe('The resulting status of the conversation.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
