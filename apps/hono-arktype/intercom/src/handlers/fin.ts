import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  FinAgentMessageSchema,
  FinAgentUserSchema,
  FinAgentAttachmentSchema,
  FinAgentConversationMetadataSchema,
  IntercomVersionSchema,
} from '../components'

export const finHandler = new Hono()
  .post(
    '/fin/start',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/reply',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/csat',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/capabilities',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator(
      'json',
      type({
        user: type(FinAgentUserSchema).and(
          type('unknown').describe(
            'The user to list capabilities for. If no user exists for the id, one is created from the supplied details; if the user already exists, the supplied email and attributes update it.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/ask',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/procedures/:procedure_id/run',
    sValidator('param', type({ procedure_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator(
      'json',
      type({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/escalate',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', type('unknown | unknown')),
    (c) => { throw new Error('Not implemented') },
  )
