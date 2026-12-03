import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        conversation_id: Type.String({
          description: 'The ID of the conversation that is calling Fin via this API.',
          examples: ['ext-123'],
        }),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        attachments: Type.Optional(
          Type.Array(FinAgentAttachmentSchema, {
            maxItems: 10,
            description:
              'An array of attachments to include with the message. Maximum of 10 attachments.',
          }),
        ),
        conversation_metadata: Type.Optional(FinAgentConversationMetadataSchema),
        environment: Type.Optional(
          Type.String({
            description:
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            examples: ['a1b2c3d4e5'],
          }),
        ),
        response_format: Type.Optional(
          Type.Union([Type.Literal('html'), Type.Literal('markdown')], {
            description:
              "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
            examples: ['html'],
            default: 'html',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/reply',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        conversation_id: Type.String({
          description: 'The ID of the conversation.',
          examples: ['123456'],
        }),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        attachments: Type.Optional(
          Type.Array(FinAgentAttachmentSchema, {
            maxItems: 10,
            description:
              'An array of attachments to include with the message. Maximum of 10 attachments.',
          }),
        ),
        response_format: Type.Optional(
          Type.Union([Type.Literal('html'), Type.Literal('markdown')], {
            description:
              "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
            examples: ['html'],
            default: 'html',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/csat',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        conversation_id: Type.String({
          description:
            'Your external conversation ID — the same ID you started the conversation with, and the one echoed on the `csat_requested` event.',
          examples: ['ext-123'],
        }),
        rating: Type.Union(
          [
            Type.Literal('terrible'),
            Type.Literal('bad'),
            Type.Literal('ok'),
            Type.Literal('good'),
            Type.Literal('amazing'),
          ],
          {
            description:
              "The rating the user selected — one of the `key` values from the `csat_requested` event's options.",
            examples: ['amazing'],
          },
        ),
        remark: Type.Optional(
          Type.String({
            description:
              'Optional free-text comment the user left alongside the rating. Can be added to an already-rated survey, but only once — the rating locks after a remark is recorded.',
            examples: ['Fin solved my problem in seconds.'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/capabilities',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        user: Type.Intersect([
          FinAgentUserSchema,
          Type.Any({
            description:
              'The user to list capabilities for. If no user exists for the id, one is created from the supplied details; if the user already exists, the supplied email and attributes update it.',
          }),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/ask',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        conversation_id: Type.String({
          description:
            'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
          examples: ['ext-123'],
        }),
        message: FinAgentMessageSchema,
        user: FinAgentUserSchema,
        conversation_metadata: Type.Optional(FinAgentConversationMetadataSchema),
        attachments: Type.Optional(
          Type.Array(FinAgentAttachmentSchema, {
            maxItems: 10,
            description:
              'An array of attachments to include with the message. Maximum of 10 attachments.',
          }),
        ),
        environment: Type.Optional(
          Type.String({
            description:
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            examples: ['a1b2c3d4e5'],
          }),
        ),
        response_format: Type.Optional(
          Type.Union([Type.Literal('html'), Type.Literal('markdown')], {
            description:
              "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
            examples: ['html'],
            default: 'html',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/procedures/:procedure_id/run',
    tbValidator('param', Type.Object({ procedure_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator(
      'json',
      Type.Object({
        conversation_id: Type.String({
          description:
            'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
          examples: ['ext-123'],
        }),
        user: FinAgentUserSchema,
        message: Type.Optional(
          Type.Object(
            {
              body: Type.String({
                description: 'The body of the message.',
                examples: ['Starting your refund request.'],
              }),
              author: Type.Optional(
                Type.Union([Type.Literal('user'), Type.Literal('agent'), Type.Literal('fin')], {
                  description:
                    'Accepted but has no effect. The trigger message is always posted as an operator message.',
                  examples: ['agent'],
                }),
              ),
            },
            {
              description:
                'Optional message posted to the conversation before the procedure runs. Only `body` is required.',
            },
          ),
        ),
        conversation_metadata: Type.Optional(
          Type.Object(
            {
              attributes: Type.Optional(
                Type.Any({
                  description: 'A hash of conversation attributes. Limit to 20 attributes.\n',
                  examples: [{ order_id: '98765' }],
                }),
              ),
            },
            {
              description:
                'Metadata about the conversation. Only attributes are accepted (no history).',
            },
          ),
        ),
        environment: Type.Optional(
          Type.String({
            description:
              "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
            examples: ['a1b2c3d4e5'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/escalate',
    tbValidator(
      'header',
      Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) }),
    ),
    tbValidator('json', Type.Union([Type.Any(), Type.Any()])),
    (c) => { throw new Error('Not implemented') },
  )
