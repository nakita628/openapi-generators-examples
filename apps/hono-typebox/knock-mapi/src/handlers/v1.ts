import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  PartialRequestSchema,
  PreviewEmailLayoutRequestSchema,
  AssetUploadRequestSchema,
  MessageTypeRequestSchema,
  VariableRequestSchema,
  GoalAttachmentRequestSchema,
  GuideRequestSchema,
  AudienceRequestSchema,
  CreateEnvironmentRequestSchema,
  WarehouseSyncRequestSchema,
  BroadcastSendRequestSchema,
  WarehouseSyncSettingsRequestSchema,
  SourceRehearseRequestSchema,
  SourceRequestSchema,
  GuideActivationParamsSchema,
  PreviewPartialRequestSchema,
  TagRequestSchema,
  WorkflowRequestSchema,
  BroadcastRequestSchema,
  CloneGoalRequestSchema,
  HeadlessAccountClaimRequestSchema,
  AssetCreateRequestSchema,
  RunWorkflowRequestSchema,
  ReusableRequestRequestSchema,
  FeedbackRequestSchema,
  UpdateEnvironmentRequestSchema,
  PreviewTemplateRequestSchema,
  BroadcastRunRequestSchema,
  EmailLayoutRequestSchema,
  UpsertEnvironmentDefaultsRequestSchema,
  ChannelGroupRequestSchema,
  PreviewWorkflowTemplateRequestSchema,
  GoalRequestSchema,
  TranslationRequestSchema,
  HeadlessAccountCreateRequestSchema,
  WebhookRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get('/v1/variables/:key', tbValidator('param', Type.Object({ key: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/variables/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator('json', VariableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/variables/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/:workflow_key',
    tbValidator('param', Type.Object({ workflow_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key',
    tbValidator('param', Type.Object({ workflow_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit_message: Type.Optional(Type.String()),
        allow_empty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { workflow: WorkflowRequestSchema },
        {
          description: 'Wraps the WorkflowRequest request under the workflow key.',
          examples: [
            {
              workflow: {
                name: 'My Workflow',
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    name: 'Channel 1',
                    ref: 'channel_1',
                    template: {
                      action_url: '{{ vars.app_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**',
                    },
                    type: 'channel',
                  },
                ],
                trigger_events: [
                  {
                    audience_action_type: 'member_added',
                    audience_key: 'pro-users',
                    type: 'audience',
                  },
                ],
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workflows/:workflow_key',
    tbValidator('param', Type.Object({ workflow_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/commits/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/status',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/validate',
    tbValidator('param', Type.Object({ partial_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { partial: PartialRequestSchema },
        {
          description: 'Wraps the PartialRequest request under the partial key.',
          examples: [
            {
              partial: {
                content: '<p>Hello, world!</p>',
                description: 'This is a test partial',
                input_schema: [
                  {
                    key: 'text_field',
                    label: 'My text field',
                    settings: {
                      description: 'A description of the text field',
                      max_length: 100,
                      min_length: 10,
                      required: true,
                    },
                    type: 'text',
                  },
                ],
                name: 'My Partial',
                type: 'html',
                visual_block_enabled: true,
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/channel_providers', (c) => { throw new Error('Not implemented') })
  .get('/v1/whoami', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/sources',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        include: Type.Optional(Type.Array(Type.Literal('environment_settings'))),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/email_layouts/preview',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator('json', PreviewEmailLayoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/validate',
    tbValidator('param', Type.Object({ workflow_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { workflow: WorkflowRequestSchema },
        {
          description: 'Wraps the WorkflowRequest request under the workflow key.',
          examples: [
            {
              workflow: {
                name: 'My Workflow',
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    name: 'Channel 1',
                    ref: 'channel_1',
                    template: {
                      action_url: '{{ vars.app_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**',
                    },
                    type: 'channel',
                  },
                ],
                trigger_events: [
                  {
                    audience_action_type: 'member_added',
                    audience_key: 'pro-users',
                    type: 'audience',
                  },
                ],
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/message_types',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals/:goal_key',
    tbValidator('param', Type.Object({ goal_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key',
    tbValidator('param', Type.Object({ goal_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { goal: GoalRequestSchema },
        {
          description: 'Wraps the GoalRequest request under the goal key.',
          examples: [
            {
              goal: {
                condition: {
                  event: {
                    event_key: 'order.completed',
                    event_type: 'integration_source',
                    integration_source_key: 'stripe',
                    recipient_path: 'body.userId',
                  },
                  match_conditions: [
                    {
                      conditions: [
                        { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                      ],
                      operator: 'and',
                    },
                  ],
                },
                description: 'Tracks when a trial user converts to paid',
                name: 'Trial Conversion',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/goals/:goal_key',
    tbValidator('param', Type.Object({ goal_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/environments', tbValidator('json', CreateEnvironmentRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/assets/:asset_id',
    tbValidator('param', Type.Object({ asset_id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/assets', tbValidator('json', AssetCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/broadcasts/:broadcast_key',
    tbValidator('param', Type.Object({ broadcast_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key',
    tbValidator('param', Type.Object({ broadcast_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { broadcast: BroadcastRequestSchema },
        {
          description: 'Wraps the BroadcastRequest request under the broadcast key.',
          examples: [
            {
              broadcast: {
                categories: ['announcement'],
                description: 'A broadcast to all users',
                name: 'My Broadcast',
                settings: { is_commercial: true, override_preferences: false },
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    name: 'Channel 1',
                    ref: 'channel_1',
                    template: {
                      action_url: '{{ vars.app_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**',
                    },
                    type: 'channel',
                  },
                ],
                tags: ['in-review'],
                target_audience_key: 'all-users',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/broadcasts/:broadcast_key',
    tbValidator('param', Type.Object({ broadcast_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/feedback', tbValidator('json', FeedbackRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/templates/preview',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator('json', PreviewTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/activate',
    tbValidator('param', Type.Object({ guide_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator('json', GuideActivationParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audiences/:audience_key/discard',
    tbValidator('param', Type.Object({ audience_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits/promote',
    tbValidator(
      'query',
      Type.Object({
        to_environment: Type.String(),
        branch: Type.Optional(Type.String()),
        resource_type: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('audience'),
              Type.Literal('email_layout'),
              Type.Literal('guide'),
              Type.Literal('message_type'),
              Type.Literal('partial'),
              Type.Literal('reusable_request'),
              Type.Literal('translation'),
              Type.Literal('workflow'),
            ]),
            Type.Array(
              Type.Union([
                Type.Literal('audience'),
                Type.Literal('email_layout'),
                Type.Literal('guide'),
                Type.Literal('message_type'),
                Type.Literal('partial'),
                Type.Literal('reusable_request'),
                Type.Literal('translation'),
                Type.Literal('workflow'),
              ]),
            ),
          ]),
        ),
        resource_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/run',
    tbValidator('param', Type.Object({ warehouse_sync_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/guides',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/headless_accounts', tbValidator('json', HeadlessAccountCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audiences',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/headless_accounts/challenge', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/reusable_requests/:reusable_request_key/discard',
    tbValidator(
      'param',
      Type.Object({ reusable_request_key: Type.String({ examples: ['fetch-user'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/translations',
    tbValidator(
      'query',
      Type.Object({
        locale_code: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('po')])),
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/translations/:locale_code',
    tbValidator('param', Type.Object({ locale_code: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('po')])),
        namespace: Type.Optional(Type.String()),
        tenant: Type.Optional(Type.String()),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/translations/:locale_code',
    tbValidator('param', Type.Object({ locale_code: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        namespace: Type.String(),
        tenant: Type.Optional(Type.String()),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('po')])),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit_message: Type.Optional(Type.String()),
        allow_empty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { translation: TranslationRequestSchema },
        {
          description: 'Wraps the TranslationRequest request under the translation key.',
          examples: [{ translation: { content: '{"hello":"Hello, world!"}', format: 'json' } }],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/unarchive',
    tbValidator('param', Type.Object({ broadcast_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key/validate',
    tbValidator('param', Type.Object({ goal_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { goal: GoalRequestSchema },
        {
          description: 'Wraps the GoalRequest request under the goal key.',
          examples: [
            {
              goal: {
                condition: {
                  event: {
                    event_key: 'order.completed',
                    event_type: 'integration_source',
                    integration_source_key: 'stripe',
                    recipient_path: 'body.userId',
                  },
                  match_conditions: [
                    {
                      conditions: [
                        { argument: '100', operator: 'greater_than', variable: 'event.amount' },
                      ],
                      operator: 'and',
                    },
                  ],
                },
                description: 'Tracks when a trial user converts to paid',
                name: 'Trial Conversion',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tags/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { tag: TagRequestSchema },
        {
          description: 'Wraps the TagRequest request under the tag key.',
          examples: [{ tag: { color: '#3B82F6', description: 'Billing-related workflows' } }],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/tags/:name', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/:key/rehearse',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    tbValidator('json', SourceRehearseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/schemas',
    tbValidator(
      'query',
      Type.Object({
        item_type: Type.Optional(Type.String()),
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_groups',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/partials/:partial_key',
    tbValidator('param', Type.Object({ partial_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key',
    tbValidator('param', Type.Object({ partial_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit_message: Type.Optional(Type.String()),
        allow_empty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { partial: PartialRequestSchema },
        {
          description: 'Wraps the PartialRequest request under the partial key.',
          examples: [
            {
              partial: {
                content: '<p>Hello, world!</p>',
                description: 'This is a test partial',
                input_schema: [
                  {
                    key: 'text_field',
                    label: 'My text field',
                    settings: {
                      description: 'A description of the text field',
                      max_length: 100,
                      min_length: 10,
                      required: true,
                    },
                    type: 'text',
                  },
                ],
                name: 'My Partial',
                type: 'html',
                visual_block_enabled: true,
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/partials/:partial_key',
    tbValidator('param', Type.Object({ partial_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/variables',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        type: Type.Optional(Type.Union([Type.Literal('public'), Type.Literal('secret')])),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/guides/:guide_key',
    tbValidator('param', Type.Object({ guide_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key',
    tbValidator('param', Type.Object({ guide_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit_message: Type.Optional(Type.String()),
        allow_empty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { guide: GuideRequestSchema },
        {
          description: 'Wraps the GuideRequest request under the guide key.',
          examples: [
            {
              guide: {
                activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
                channel_key: 'in-app-guide',
                description: 'A guide to help users get started with the application',
                name: 'Getting Started Guide',
                steps: [
                  {
                    name: 'Welcome to the App',
                    ref: 'welcome-step',
                    schema_key: 'tooltip',
                    schema_semver: '1.0.0',
                    schema_variant_key: 'default',
                    values: { text_field: 'value' },
                  },
                ],
                target_property_conditions: {
                  all: [
                    {
                      argument: 'some_property',
                      operator: 'equal_to',
                      variable: 'recipient.property',
                    },
                  ],
                },
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/guides/:guide_key',
    tbValidator('param', Type.Object({ guide_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/sources/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { source: SourceRequestSchema },
        {
          description: 'Wraps the SourceRequest request under the source key.',
          examples: [
            {
              source: {
                custom_image_url: null,
                description: 'Receives events over HTTP.',
                environment_settings: {
                  development: {
                    mappings: [],
                    settings: {
                      enforce_verification: false,
                      event_type_path: 'body.event',
                      idempotency_key_path: 'body.messageId',
                      preprocess_script: { language: 'javascript', source: 'return event;' },
                      timestamp_path: 'body.timestamp',
                    },
                  },
                },
                name: 'Universal HTTP Source',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sources/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/validate',
    tbValidator(
      'param',
      Type.Object({ reusable_request_key: Type.String({ examples: ['fetch-user'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { reusable_request: ReusableRequestRequestSchema },
        {
          description: 'Wraps the ReusableRequestRequest request under the reusable_request key.',
          examples: [
            {
              reusable_request: {
                description: 'Loads a user from the API.',
                name: 'Fetch user',
                settings: {
                  body: null,
                  headers: [{ key: 'X-API-Key', value: '1234567890' }],
                  method: 'get',
                  query_params: [{ key: 'key', value: 'value' }],
                  response_path: null,
                  signing_key: null,
                  url: 'https://example.com',
                },
                type: 'http_fetch',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits/:id/promote',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/headless_accounts/status', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/message_types/:message_type_key/validate',
    tbValidator('param', Type.Object({ message_type_key: Type.String({ examples: ['email'] }) })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { message_type: MessageTypeRequestSchema },
        {
          description: 'Wraps the MessageTypeRequest request under the message_type key.',
          examples: [
            {
              message_type: {
                description: 'This is a message type',
                name: 'My Message Type',
                preview: '<div>Hello, world!</div>',
                variants: [
                  {
                    fields: [
                      {
                        key: 'text_field',
                        label: 'My text field',
                        settings: {
                          description: 'A description of the text field',
                          max_length: 100,
                          min_length: 10,
                          required: true,
                        },
                        type: 'text',
                      },
                    ],
                    key: 'default',
                    name: 'Default',
                  },
                ],
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/unarchive',
    tbValidator('param', Type.Object({ workflow_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channels',
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String({ format: 'uuid' })),
        include: Type.Optional(Type.Array(Type.Literal('environment_settings'))),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environment_slug',
    tbValidator(
      'param',
      Type.Object({ environment_slug: Type.String({ examples: ['development'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environment_slug',
    tbValidator('param', Type.Object({ environment_slug: Type.String({ examples: ['staging'] }) })),
    tbValidator('json', UpdateEnvironmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environments/:environment_slug',
    tbValidator('param', Type.Object({ environment_slug: Type.String({ examples: ['staging'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/partials',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_providers/:provider_id',
    tbValidator('param', Type.Object({ provider_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/settings',
    tbValidator('param', Type.Object({ warehouse_sync_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    tbValidator('json', WarehouseSyncSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/message_types/:message_type_key',
    tbValidator('param', Type.Object({ message_type_key: Type.String({ examples: ['email'] }) })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/message_types/:message_type_key',
    tbValidator('param', Type.Object({ message_type_key: Type.String({ examples: ['email'] }) })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit_message: Type.Optional(Type.String()),
        allow_empty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { message_type: MessageTypeRequestSchema },
        {
          description: 'Wraps the MessageTypeRequest request under the message_type key.',
          examples: [
            {
              message_type: {
                description: 'This is a message type',
                name: 'My Message Type',
                preview: '<div>Hello, world!</div>',
                variants: [
                  {
                    fields: [
                      {
                        key: 'text_field',
                        label: 'My text field',
                        settings: {
                          description: 'A description of the text field',
                          max_length: 100,
                          min_length: 10,
                          required: true,
                        },
                        type: 'text',
                      },
                    ],
                    key: 'default',
                    name: 'Default',
                  },
                ],
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/members/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/members/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audiences/:audience_key',
    tbValidator('param', Type.Object({ audience_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audiences/:audience_key',
    tbValidator('param', Type.Object({ audience_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit_message: Type.Optional(Type.String()),
        allow_empty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { audience: AudienceRequestSchema },
        {
          description: 'Wraps the AudienceRequest request under the audience key.',
          examples: [
            {
              audience: {
                description: 'Users on the premium plan',
                name: 'Premium users',
                segments: [
                  {
                    conditions: [
                      { argument: 'premium', operator: 'equal_to', property: 'recipient.plan' },
                    ],
                  },
                ],
                type: 'dynamic',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audiences/:audience_key',
    tbValidator('param', Type.Object({ audience_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        event_type: Type.Optional(Type.String()),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks',
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { webhook: WebhookRequestSchema },
        {
          description: 'Wraps the WebhookRequest request under the webhook key.',
          examples: [
            {
              webhook: {
                active: true,
                description: 'My webhook endpoint',
                event_types: ['message.sent', 'message.delivered'],
                url: 'https://example.com/webhooks',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/discard',
    tbValidator('param', Type.Object({ partial_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preference_center',
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/preference_center',
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          config: Type.Object({}, { description: 'The preference center configuration document.' }),
          enabled: Type.Optional(
            Type.Boolean({
              description: 'Whether the preference center is enabled for recipients.',
            }),
          ),
        },
        {
          description: 'A preference center configuration payload.',
          examples: [
            {
              config: {
                body: 'Select which communications you’d like to receive from us.',
                rows: [
                  {
                    description: 'Receive promotional and non-essential notifications.',
                    name: 'Commercial messages',
                    type: 'commercial_subscribed',
                  },
                ],
                show_account_name: true,
                title: 'Manage preferences',
              },
              enabled: true,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits/:id/revert',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/commits',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        promoted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        resource_type: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('audience'),
              Type.Literal('email_layout'),
              Type.Literal('guide'),
              Type.Literal('message_type'),
              Type.Literal('partial'),
              Type.Literal('reusable_request'),
              Type.Literal('translation'),
              Type.Literal('workflow'),
            ]),
            Type.Array(
              Type.Union([
                Type.Literal('audience'),
                Type.Literal('email_layout'),
                Type.Literal('guide'),
                Type.Literal('message_type'),
                Type.Literal('partial'),
                Type.Literal('reusable_request'),
                Type.Literal('translation'),
                Type.Literal('workflow'),
              ]),
            ),
          ]),
        ),
        resource_id: Type.Optional(Type.String()),
        promote_group_id: Type.Optional(Type.String({ format: 'uuid' })),
        promoted_from_environment: Type.Optional(Type.String()),
        since: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        commit_message: Type.Optional(Type.String()),
        allow_empty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        resource_type: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('audience'),
              Type.Literal('email_layout'),
              Type.Literal('guide'),
              Type.Literal('message_type'),
              Type.Literal('partial'),
              Type.Literal('reusable_request'),
              Type.Literal('translation'),
              Type.Literal('workflow'),
            ]),
            Type.Array(
              Type.Union([
                Type.Literal('audience'),
                Type.Literal('email_layout'),
                Type.Literal('guide'),
                Type.Literal('message_type'),
                Type.Literal('partial'),
                Type.Literal('reusable_request'),
                Type.Literal('translation'),
                Type.Literal('workflow'),
              ]),
            ),
          ]),
        ),
        resource_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/headless_accounts/claim',
    tbValidator('json', HeadlessAccountClaimRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouses/:warehouse_key',
    tbValidator('param', Type.Object({ warehouse_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/billing/summary', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/warehouse_syncs',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/schemas/:item_type',
    tbValidator('param', Type.Object({ item_type: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        collection: Type.Optional(Type.String()),
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/schemas/:item_type',
    tbValidator('param', Type.Object({ item_type: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        collection: Type.Optional(Type.String()),
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/cancel',
    tbValidator('param', Type.Object({ broadcast_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reusable_requests',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environment_slug/defaults',
    tbValidator(
      'param',
      Type.Object({ environment_slug: Type.String({ examples: ['production'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environment_slug/defaults',
    tbValidator(
      'param',
      Type.Object({ environment_slug: Type.String({ examples: ['production'] }) }),
    ),
    tbValidator('json', UpsertEnvironmentDefaultsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/unarchive',
    tbValidator('param', Type.Object({ partial_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reusable_requests/:reusable_request_key',
    tbValidator(
      'param',
      Type.Object({ reusable_request_key: Type.String({ examples: ['fetch-user'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key',
    tbValidator(
      'param',
      Type.Object({ reusable_request_key: Type.String({ examples: ['fetch-user'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit_message: Type.Optional(Type.String()),
        allow_empty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { reusable_request: ReusableRequestRequestSchema },
        {
          description: 'Wraps the ReusableRequestRequest request under the reusable_request key.',
          examples: [
            {
              reusable_request: {
                description: 'Loads a user from the API.',
                name: 'Fetch user',
                settings: {
                  body: null,
                  headers: [{ key: 'X-API-Key', value: '1234567890' }],
                  method: 'get',
                  query_params: [{ key: 'key', value: 'value' }],
                  response_path: null,
                  signing_key: null,
                  url: 'https://example.com',
                },
                type: 'http_fetch',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reusable_requests/:reusable_request_key',
    tbValidator(
      'param',
      Type.Object({ reusable_request_key: Type.String({ examples: ['fetch-user'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/preference_categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audit_logs',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        action: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
        actor_id: Type.Optional(
          Type.Union([
            Type.String({ format: 'uuid' }),
            Type.Array(Type.String({ format: 'uuid' })),
          ]),
        ),
        resource_type: Type.Optional(
          Type.Union([
            Type.Union([
              Type.Literal('account'),
              Type.Literal('account_user'),
              Type.Literal('api_key'),
              Type.Literal('asset'),
              Type.Literal('audience'),
              Type.Literal('broadcast'),
              Type.Literal('channel'),
              Type.Literal('channel_group'),
              Type.Literal('email_layout'),
              Type.Literal('environment'),
              Type.Literal('environment_defaults'),
              Type.Literal('event_action_mapping'),
              Type.Literal('external_audience'),
              Type.Literal('goal'),
              Type.Literal('guide'),
              Type.Literal('guide_group'),
              Type.Literal('invite'),
              Type.Literal('member'),
              Type.Literal('message_type'),
              Type.Literal('object'),
              Type.Literal('partial'),
              Type.Literal('permission_group'),
              Type.Literal('preference_category'),
              Type.Literal('preference_center'),
              Type.Literal('preference_center_domain'),
              Type.Literal('reusable_request'),
              Type.Literal('service_token'),
              Type.Literal('signing_key'),
              Type.Literal('source'),
              Type.Literal('subscription'),
              Type.Literal('tag'),
              Type.Literal('translation'),
              Type.Literal('user'),
              Type.Literal('variable'),
              Type.Literal('view'),
              Type.Literal('webhook'),
              Type.Literal('workflow'),
            ]),
            Type.Array(
              Type.Union([
                Type.Literal('account'),
                Type.Literal('account_user'),
                Type.Literal('api_key'),
                Type.Literal('asset'),
                Type.Literal('audience'),
                Type.Literal('broadcast'),
                Type.Literal('channel'),
                Type.Literal('channel_group'),
                Type.Literal('email_layout'),
                Type.Literal('environment'),
                Type.Literal('environment_defaults'),
                Type.Literal('event_action_mapping'),
                Type.Literal('external_audience'),
                Type.Literal('goal'),
                Type.Literal('guide'),
                Type.Literal('guide_group'),
                Type.Literal('invite'),
                Type.Literal('member'),
                Type.Literal('message_type'),
                Type.Literal('object'),
                Type.Literal('partial'),
                Type.Literal('permission_group'),
                Type.Literal('preference_category'),
                Type.Literal('preference_center'),
                Type.Literal('preference_center_domain'),
                Type.Literal('reusable_request'),
                Type.Literal('service_token'),
                Type.Literal('signing_key'),
                Type.Literal('source'),
                Type.Literal('subscription'),
                Type.Literal('tag'),
                Type.Literal('translation'),
                Type.Literal('user'),
                Type.Literal('variable'),
                Type.Literal('view'),
                Type.Literal('webhook'),
                Type.Literal('workflow'),
              ]),
            ),
          ]),
        ),
        since: Type.Optional(Type.String({ format: 'date-time' })),
        until: Type.Optional(Type.String({ format: 'date-time' })),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/email_layouts/:email_layout_key',
    tbValidator('param', Type.Object({ email_layout_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/email_layouts/:email_layout_key',
    tbValidator('param', Type.Object({ email_layout_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit_message: Type.Optional(Type.String()),
        allow_empty: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { email_layout: EmailLayoutRequestSchema },
        {
          description: 'Wraps the EmailLayoutRequest request under the email_layout key.',
          examples: [
            {
              email_layout: {
                branding_overrides: {
                  dark_logo_url: 'https://cdn.example.com/logo-dark.png',
                  dark_primary_color: '#1A1A2E',
                  dark_primary_color_contrast: '#FFFFFF',
                  primary_color: '#4F46E5',
                  primary_color_contrast: '#FFFFFF',
                },
                footer_links: [{ text: 'Example', url: 'http://example.com' }],
                html_layout: '<html><body>Hello, world!</body></html>',
                name: 'Transactional',
                text_layout: 'Hello, world!',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key/attachments/:resource_type/:resource_key',
    tbValidator(
      'param',
      Type.Object({
        goal_key: Type.String(),
        resource_type: Type.Union([
          Type.Literal('workflow'),
          Type.Literal('guide'),
          Type.Literal('broadcast'),
        ]),
        resource_key: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { attachment: GoalAttachmentRequestSchema },
        {
          description: 'Wraps the GoalAttachmentRequest request under the attachment key.',
          examples: [{ attachment: { attribution_window_days: 7 } }],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/goals/:goal_key/attachments/:resource_type/:resource_key',
    tbValidator(
      'param',
      Type.Object({
        goal_key: Type.String(),
        resource_type: Type.Union([
          Type.Literal('workflow'),
          Type.Literal('guide'),
          Type.Literal('broadcast'),
        ]),
        resource_key: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/run',
    tbValidator('param', Type.Object({ broadcast_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator('json', BroadcastRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/partials/preview',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator('json', PreviewPartialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/assets/uploads', tbValidator('json', AssetUploadRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/warehouses',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/email_layouts/:email_layout_key/validate',
    tbValidator('param', Type.Object({ email_layout_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { email_layout: EmailLayoutRequestSchema },
        {
          description: 'Wraps the EmailLayoutRequest request under the email_layout key.',
          examples: [
            {
              email_layout: {
                branding_overrides: {
                  dark_logo_url: 'https://cdn.example.com/logo-dark.png',
                  dark_primary_color: '#1A1A2E',
                  dark_primary_color_contrast: '#FFFFFF',
                  primary_color: '#4F46E5',
                  primary_color_contrast: '#FFFFFF',
                },
                footer_links: [{ text: 'Example', url: 'http://example.com' }],
                html_layout: '<html><body>Hello, world!</body></html>',
                name: 'Transactional',
                text_layout: 'Hello, world!',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/unarchive',
    tbValidator(
      'param',
      Type.Object({ reusable_request_key: Type.String({ examples: ['fetch-user'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/members',
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:workflow_key/steps/:step_ref/preview_template',
    tbValidator('param', Type.Object({ workflow_key: Type.String(), step_ref: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator('json', PreviewWorkflowTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/translations/:locale_code/validate',
    tbValidator('param', Type.Object({ locale_code: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { translation: TranslationRequestSchema },
        {
          description: 'Wraps the TranslationRequest request under the translation key.',
          examples: [{ translation: { content: '{"hello":"Hello, world!"}', format: 'json' } }],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouse_syncs/:warehouse_sync_key/runs',
    tbValidator('param', Type.Object({ warehouse_sync_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/preference_categories/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/preference_categories/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/branches/:branch_slug/rebase',
    tbValidator(
      'param',
      Type.Object({ branch_slug: Type.String({ examples: ['feature-branch'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broadcasts',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/discard',
    tbValidator('param', Type.Object({ workflow_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/validate',
    tbValidator('param', Type.Object({ guide_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { guide: GuideRequestSchema },
        {
          description: 'Wraps the GuideRequest request under the guide key.',
          examples: [
            {
              guide: {
                activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
                channel_key: 'in-app-guide',
                description: 'A guide to help users get started with the application',
                name: 'Getting Started Guide',
                steps: [
                  {
                    name: 'Welcome to the App',
                    ref: 'welcome-step',
                    schema_key: 'tooltip',
                    schema_semver: '1.0.0',
                    schema_variant_key: 'default',
                    values: { text_field: 'value' },
                  },
                ],
                target_property_conditions: {
                  all: [
                    {
                      argument: 'some_property',
                      operator: 'equal_to',
                      variable: 'recipient.property',
                    },
                  ],
                },
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/run',
    tbValidator('param', Type.Object({ workflow_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator('json', RunWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/send',
    tbValidator('param', Type.Object({ broadcast_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator('json', BroadcastSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/discard',
    tbValidator('param', Type.Object({ guide_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/validate',
    tbValidator('param', Type.Object({ broadcast_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { broadcast: BroadcastRequestSchema },
        {
          description: 'Wraps the BroadcastRequest request under the broadcast key.',
          examples: [
            {
              broadcast: {
                categories: ['announcement'],
                description: 'A broadcast to all users',
                name: 'My Broadcast',
                settings: { is_commercial: true, override_preferences: false },
                steps: [
                  {
                    channel_key: 'in-app-feed',
                    name: 'Channel 1',
                    ref: 'channel_1',
                    template: {
                      action_url: '{{ vars.app_url }}',
                      markdown_body: 'Hello **{{ recipient.name }}**',
                    },
                    type: 'channel',
                  },
                ],
                tags: ['in-review'],
                target_audience_key: 'all-users',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/unarchive',
    tbValidator('param', Type.Object({ guide_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/schemas/:item_type/validate',
    tbValidator('param', Type.Object({ item_type: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        collection: Type.Optional(Type.String()),
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator('json', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_groups/:channel_group_key',
    tbValidator('param', Type.Object({ channel_group_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/channel_groups/:channel_group_key',
    tbValidator('param', Type.Object({ channel_group_key: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { channel_group: ChannelGroupRequestSchema },
        {
          description: 'Wraps the ChannelGroupRequest request under the channel_group key.',
          examples: [
            {
              channel_group: {
                channel_rules: [{ channel_key: 'push-fcm', index: 0, rule_type: 'always' }],
                channel_type: 'push',
                name: 'Push Notification Group',
                operator: 'any',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/channel_groups/:channel_group_key',
    tbValidator('param', Type.Object({ channel_group_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/events',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/validate',
    tbValidator('param', Type.Object({ warehouse_sync_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { warehouse_sync: WarehouseSyncRequestSchema },
        {
          description: 'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
          examples: [
            {
              warehouse_sync: {
                change_tracking: { last_modified_column: 'updated_at' },
                mappings: [
                  { on_null: 'set_null', source_column: 'id', target_field: 'id' },
                  { on_null: 'set_null', source_column: 'email', target_field: 'email' },
                ],
                name: 'Users',
                primary_key_column: 'id',
                source: {
                  mode: 'sql',
                  query: 'SELECT id, email, name, updated_at FROM analytics.users',
                },
                target_type: 'user',
                warehouse_key: 'analytics',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/source_providers', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/audiences/:audience_key/validate',
    tbValidator('param', Type.Object({ audience_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { audience: AudienceRequestSchema },
        {
          description: 'Wraps the AudienceRequest request under the audience key.',
          examples: [
            {
              audience: {
                description: 'Users on the premium plan',
                name: 'Premium users',
                segments: [
                  {
                    conditions: [
                      { argument: 'premium', operator: 'equal_to', property: 'recipient.plan' },
                    ],
                  },
                ],
                type: 'dynamic',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/tags', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/preference_center/reset',
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api_keys/exchange',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        type: Type.Optional(
          Type.Union([Type.Literal('secret'), Type.Literal('public')], { default: 'secret' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/webhooks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { webhook: WebhookRequestSchema },
        {
          description: 'Wraps the WebhookRequest request under the webhook key.',
          examples: [
            {
              webhook: {
                active: true,
                description: 'My webhook endpoint',
                event_types: ['message.sent', 'message.delivered'],
                url: 'https://example.com/webhooks',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouse_syncs/:warehouse_sync_key',
    tbValidator('param', Type.Object({ warehouse_sync_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key',
    tbValidator('param', Type.Object({ warehouse_sync_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        commit: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        commit_message: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { warehouse_sync: WarehouseSyncRequestSchema },
        {
          description: 'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
          examples: [
            {
              warehouse_sync: {
                change_tracking: { last_modified_column: 'updated_at' },
                mappings: [
                  { on_null: 'set_null', source_column: 'id', target_field: 'id' },
                  { on_null: 'set_null', source_column: 'email', target_field: 'email' },
                ],
                name: 'Users',
                primary_key_column: 'id',
                source: {
                  mode: 'sql',
                  query: 'SELECT id, email, name, updated_at FROM analytics.users',
                },
                target_type: 'user',
                warehouse_key: 'analytics',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/goals/:goal_key/clone',
    tbValidator('param', Type.Object({ goal_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { clone: CloneGoalRequestSchema },
        {
          description: 'Wraps the CloneGoalRequest request under the clone key.',
          examples: [
            {
              clone: {
                environment: 'production',
                key: 'trial-conversion-copy',
                name: 'Trial Conversion Copy',
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/activate',
    tbValidator('param', Type.Object({ workflow_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          status: Type.Boolean({
            description:
              'Whether to activate or deactivate the workflow. Set to `true` by default, which will activate the workflow.',
            examples: [true],
          }),
        },
        { examples: [{ status: true }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channels/:channel_key',
    tbValidator('param', Type.Object({ channel_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/email_layouts',
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        branch: Type.Optional(Type.String({ examples: ['feature-branch'] })),
        annotate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        hide_uncommitted_changes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/source_providers/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('branding'),
              Type.Literal('default_action_mappings'),
              Type.Literal('example_payloads'),
              Type.Literal('preprocessing_script'),
              Type.Literal('static_fields'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches/:branch_slug',
    tbValidator(
      'param',
      Type.Object({ branch_slug: Type.String({ examples: ['feature-branch'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_slug',
    tbValidator(
      'param',
      Type.Object({ branch_slug: Type.String({ examples: ['feature-branch'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/branches/:branch_slug',
    tbValidator(
      'param',
      Type.Object({ branch_slug: Type.String({ examples: ['feature-branch'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/logs',
    tbValidator('param', Type.Object({ key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        environment: Type.Optional(Type.String({ examples: ['development'] })),
        date: Type.Optional(Type.String()),
        starting_at: Type.Optional(Type.String({ format: 'date-time' })),
        ending_at: Type.Optional(Type.String({ format: 'date-time' })),
        event: Type.Optional(Type.String()),
        id: Type.Optional(Type.String()),
        include: Type.Optional(Type.Array(Type.Literal('actions'))),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals/:goal_key/attachments',
    tbValidator('param', Type.Object({ goal_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ environment: Type.Optional(Type.String({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
