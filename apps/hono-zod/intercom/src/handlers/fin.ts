import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        conversation_id: z
          .string()
          .meta({
            description: 'The ID of the conversation that is calling Fin via this API.',
            examples: ['ext-123'],
          }),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        attachments: z
          .array(FinAgentAttachmentSchema)
          .max(10)
          .meta({
            description:
              'An array of attachments to include with the message. Maximum of 10 attachments.',
          })
          .exactOptional(),
        conversation_metadata: FinAgentConversationMetadataSchema.exactOptional(),
        environment: z
          .string()
          .meta({
            description:
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            examples: ['a1b2c3d4e5'],
          })
          .exactOptional(),
        response_format: z
          .enum(['html', 'markdown'])
          .default('html')
          .meta({
            description:
              "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
            examples: ['html'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/reply',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'The ID of the conversation.', examples: ['123456'] }),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        attachments: z
          .array(FinAgentAttachmentSchema)
          .max(10)
          .meta({
            description:
              'An array of attachments to include with the message. Maximum of 10 attachments.',
          })
          .exactOptional(),
        response_format: z
          .enum(['html', 'markdown'])
          .default('html')
          .meta({
            description:
              "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
            examples: ['html'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/csat',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        conversation_id: z
          .string()
          .meta({
            description:
              'Your external conversation ID — the same ID you started the conversation with, and the one echoed on the `csat_requested` event.',
            examples: ['ext-123'],
          }),
        rating: z
          .enum(['terrible', 'bad', 'ok', 'good', 'amazing'])
          .meta({
            description:
              "The rating the user selected — one of the `key` values from the `csat_requested` event's options.",
            examples: ['amazing'],
          }),
        remark: z
          .string()
          .meta({
            description:
              'Optional free-text comment the user left alongside the rating. Can be added to an already-rated survey, but only once — the rating locks after a remark is recorded.',
            examples: ['Fin solved my problem in seconds.'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/capabilities',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        user: z.intersection(
          FinAgentUserSchema,
          z
            .any()
            .meta({
              description:
                'The user to list capabilities for. If no user exists for the id, one is created from the supplied details; if the user already exists, the supplied email and attributes update it.',
            }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/ask',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        conversation_id: z
          .string()
          .meta({
            description:
              'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
            examples: ['ext-123'],
          }),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        conversation_metadata: FinAgentConversationMetadataSchema.exactOptional(),
        attachments: z
          .array(FinAgentAttachmentSchema)
          .max(10)
          .meta({
            description:
              'An array of attachments to include with the message. Maximum of 10 attachments.',
          })
          .exactOptional(),
        environment: z
          .string()
          .meta({
            description:
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            examples: ['a1b2c3d4e5'],
          })
          .exactOptional(),
        response_format: z
          .enum(['html', 'markdown'])
          .default('html')
          .meta({
            description:
              "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
            examples: ['html'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/procedures/:procedure_id/run',
    sValidator('param', z.object({ procedure_id: z.string() })),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator(
      'json',
      z.object({
        conversation_id: z
          .string()
          .meta({
            description:
              'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
            examples: ['ext-123'],
          }),
        user: FinAgentUserSchema,
        message: z
          .object({
            body: z
              .string()
              .meta({
                description: 'The body of the message.',
                examples: ['Starting your refund request.'],
              }),
            author: z
              .enum(['user', 'agent', 'fin'])
              .meta({
                description:
                  'Accepted but has no effect. The trigger message is always posted as an operator message.',
                examples: ['agent'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Optional message posted to the conversation before the procedure runs. Only `body` is required.',
          })
          .exactOptional(),
        conversation_metadata: z
          .object({
            attributes: z
              .any()
              .meta({
                description: 'A hash of conversation attributes. Limit to 20 attributes.\n',
                examples: [{ order_id: '98765' }],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Metadata about the conversation. Only attributes are accepted (no history).',
          })
          .exactOptional(),
        environment: z
          .string()
          .meta({
            description:
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            examples: ['a1b2c3d4e5'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/escalate',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', z.xor([z.any(), z.any()])),
    (c) => { throw new Error('Not implemented') },
  )
