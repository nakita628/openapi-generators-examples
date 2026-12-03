import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('The ID of the conversation that is calling Fin via this API.'),
          v.metadata({ examples: ['ext-123'] }),
        ),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        attachments: v.optional(
          v.pipe(
            v.pipe(v.array(FinAgentAttachmentSchema), v.maxLength(10)),
            v.description(
              'An array of attachments to include with the message. Maximum of 10 attachments.',
            ),
          ),
        ),
        conversation_metadata: v.optional(FinAgentConversationMetadataSchema),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            ),
            v.metadata({ examples: ['a1b2c3d4e5'] }),
          ),
        ),
        response_format: v.pipe(
          v.optional(v.picklist(['html', 'markdown']), 'html'),
          v.description(
            "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
          ),
          v.metadata({ examples: ['html'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/reply',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('The ID of the conversation.'),
          v.metadata({ examples: ['123456'] }),
        ),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        attachments: v.optional(
          v.pipe(
            v.pipe(v.array(FinAgentAttachmentSchema), v.maxLength(10)),
            v.description(
              'An array of attachments to include with the message. Maximum of 10 attachments.',
            ),
          ),
        ),
        response_format: v.pipe(
          v.optional(v.picklist(['html', 'markdown']), 'html'),
          v.description(
            "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
          ),
          v.metadata({ examples: ['html'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/csat',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description(
            'Your external conversation ID — the same ID you started the conversation with, and the one echoed on the `csat_requested` event.',
          ),
          v.metadata({ examples: ['ext-123'] }),
        ),
        rating: v.pipe(
          v.picklist(['terrible', 'bad', 'ok', 'good', 'amazing']),
          v.description(
            "The rating the user selected — one of the `key` values from the `csat_requested` event's options.",
          ),
          v.metadata({ examples: ['amazing'] }),
        ),
        remark: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional free-text comment the user left alongside the rating. Can be added to an already-rated survey, but only once — the rating locks after a remark is recorded.',
            ),
            v.metadata({ examples: ['Fin solved my problem in seconds.'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/capabilities',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        user: v.intersect([
          FinAgentUserSchema,
          v.pipe(
            v.any(),
            v.description(
              'The user to list capabilities for. If no user exists for the id, one is created from the supplied details; if the user already exists, the supplied email and attributes update it.',
            ),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/ask',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description(
            'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
          ),
          v.metadata({ examples: ['ext-123'] }),
        ),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        conversation_metadata: v.optional(FinAgentConversationMetadataSchema),
        attachments: v.optional(
          v.pipe(
            v.pipe(v.array(FinAgentAttachmentSchema), v.maxLength(10)),
            v.description(
              'An array of attachments to include with the message. Maximum of 10 attachments.',
            ),
          ),
        ),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            ),
            v.metadata({ examples: ['a1b2c3d4e5'] }),
          ),
        ),
        response_format: v.pipe(
          v.optional(v.picklist(['html', 'markdown']), 'html'),
          v.description(
            "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
          ),
          v.metadata({ examples: ['html'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/procedures/:procedure_id/run',
    sValidator('param', v.object({ procedure_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator(
      'json',
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description(
            'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
          ),
          v.metadata({ examples: ['ext-123'] }),
        ),
        user: FinAgentUserSchema,
        message: v.optional(
          v.pipe(
            v.object({
              body: v.pipe(
                v.string(),
                v.description('The body of the message.'),
                v.metadata({ examples: ['Starting your refund request.'] }),
              ),
              author: v.optional(
                v.pipe(
                  v.picklist(['user', 'agent', 'fin']),
                  v.description(
                    'Accepted but has no effect. The trigger message is always posted as an operator message.',
                  ),
                  v.metadata({ examples: ['agent'] }),
                ),
              ),
            }),
            v.description(
              'Optional message posted to the conversation before the procedure runs. Only `body` is required.',
            ),
          ),
        ),
        conversation_metadata: v.optional(
          v.pipe(
            v.partial(
              v.object({
                attributes: v.pipe(
                  v.any(),
                  v.description('A hash of conversation attributes. Limit to 20 attributes.\n'),
                  v.metadata({ examples: [{ order_id: '98765' }] }),
                ),
              }),
            ),
            v.description(
              'Metadata about the conversation. Only attributes are accepted (no history).',
            ),
          ),
        ),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            ),
            v.metadata({ examples: ['a1b2c3d4e5'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/escalate',
    sValidator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    sValidator('json', v.union([v.any(), v.any()])),
    (c) => { throw new Error('Not implemented') },
  )
