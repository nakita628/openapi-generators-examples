import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'The ID of the conversation that is calling Fin via this API.',
            jsonSchemaExamples: ['ext-123'],
          }),
          message: FinAgentMessageSchema,
          user: FinAgentUserSchema,
          attachments: Schema.optionalKey(
            Schema.Array(FinAgentAttachmentSchema)
              .check(Schema.isMaxLength(10))
              .annotate({
                description:
                  'An array of attachments to include with the message. Maximum of 10 attachments.',
              }),
          ),
          conversation_metadata: Schema.optionalKey(FinAgentConversationMetadataSchema),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
              jsonSchemaExamples: ['a1b2c3d4e5'],
            }),
          ),
          response_format: Schema.Literals(['html', 'markdown'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('html')))
            .annotate({
              description:
                "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
              jsonSchemaExamples: ['html'],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/reply',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'The ID of the conversation.',
            jsonSchemaExamples: ['123456'],
          }),
          message: FinAgentMessageSchema,
          user: FinAgentUserSchema,
          attachments: Schema.optionalKey(
            Schema.Array(FinAgentAttachmentSchema)
              .check(Schema.isMaxLength(10))
              .annotate({
                description:
                  'An array of attachments to include with the message. Maximum of 10 attachments.',
              }),
          ),
          response_format: Schema.Literals(['html', 'markdown'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('html')))
            .annotate({
              description:
                "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
              jsonSchemaExamples: ['html'],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/csat',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description:
              'Your external conversation ID — the same ID you started the conversation with, and the one echoed on the `csat_requested` event.',
            jsonSchemaExamples: ['ext-123'],
          }),
          rating: Schema.Literals(['terrible', 'bad', 'ok', 'good', 'amazing']).annotate({
            description:
              "The rating the user selected — one of the `key` values from the `csat_requested` event's options.",
            jsonSchemaExamples: ['amazing'],
          }),
          remark: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional free-text comment the user left alongside the rating. Can be added to an already-rated survey, but only once — the rating locks after a remark is recorded.',
              jsonSchemaExamples: ['Fin solved my problem in seconds.'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/capabilities',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: (() => {
            const M0 = FinAgentUserSchema
            const M1 = Schema.Unknown.annotate({
              description:
                'The user to list capabilities for. If no user exists for the id, one is created from the supplied details; if the user already exists, the supplied email and attributes update it.',
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/ask',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description:
              'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
            jsonSchemaExamples: ['ext-123'],
          }),
          message: FinAgentMessageSchema,
          user: FinAgentUserSchema,
          conversation_metadata: Schema.optionalKey(FinAgentConversationMetadataSchema),
          attachments: Schema.optionalKey(
            Schema.Array(FinAgentAttachmentSchema)
              .check(Schema.isMaxLength(10))
              .annotate({
                description:
                  'An array of attachments to include with the message. Maximum of 10 attachments.',
              }),
          ),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
              jsonSchemaExamples: ['a1b2c3d4e5'],
            }),
          ),
          response_format: Schema.Literals(['html', 'markdown'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('html')))
            .annotate({
              description:
                "The format of the `body` in Fin's replies. Defaults to `html`. Requesting `markdown` on a workspace where it is not enabled returns a 403 error.",
              jsonSchemaExamples: ['html'],
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/procedures/:procedure_id/run',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ procedure_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description:
              'Your external conversation ID. Fin creates a conversation for this ID. If a conversation already exists for it, use `/fin/reply` instead.',
            jsonSchemaExamples: ['ext-123'],
          }),
          user: FinAgentUserSchema,
          message: Schema.optionalKey(
            Schema.Struct({
              body: Schema.String.annotate({
                description: 'The body of the message.',
                jsonSchemaExamples: ['Starting your refund request.'],
              }),
              author: Schema.optionalKey(
                Schema.Literals(['user', 'agent', 'fin']).annotate({
                  description:
                    'Accepted but has no effect. The trigger message is always posted as an operator message.',
                  jsonSchemaExamples: ['agent'],
                }),
              ),
            }).annotate({
              description:
                'Optional message posted to the conversation before the procedure runs. Only `body` is required.',
            }),
          ),
          conversation_metadata: Schema.optionalKey(
            Schema.Struct({
              attributes: Schema.optionalKey(
                Schema.Unknown.annotate({
                  description: 'A hash of conversation attributes. Limit to 20 attributes.\n',
                  jsonSchemaExamples: [{ order_id: '98765' }],
                }),
              ),
            }).annotate({
              description:
                'Metadata about the conversation. Only attributes are accepted (no history).',
            }),
          ),
          environment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The identifier of the environment to start the conversation in. Only Fin for Platforms workspaces use it; other workspaces ignore it. Use the same value as `messenger_environment` in your Messenger installation. Defaults to the workspace's default environment. On a Fin for Platforms workspace, an identifier that matches no environment returns a 422 error.",
              jsonSchemaExamples: ['a1b2c3d4e5'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fin/escalate',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown]))),
    (c) => { throw new Error('Not implemented') },
  )
