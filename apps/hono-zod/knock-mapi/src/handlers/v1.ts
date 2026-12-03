import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .get('/v1/variables/:key', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/variables/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator('json', VariableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/variables/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/:workflow_key',
    sValidator('param', z.object({ workflow_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key',
    sValidator('param', z.object({ workflow_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        force: z.stringbool().exactOptional(),
        commit: z.stringbool().exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ workflow: WorkflowRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workflows/:workflow_key',
    sValidator('param', z.object({ workflow_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/commits/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/sources/:key/status',
    sValidator('param', z.object({ key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/validate',
    sValidator('param', z.object({ partial_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ partial: PartialRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/channel_providers', (c) => { throw new Error('Not implemented') })
  .get('/v1/whoami', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/sources',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('environment_settings')),
          )
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/email_layouts/preview',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', PreviewEmailLayoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/validate',
    sValidator('param', z.object({ workflow_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ workflow: WorkflowRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/message_types',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals/:goal_key',
    sValidator('param', z.object({ goal_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key',
    sValidator('param', z.object({ goal_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ goal: GoalRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/goals/:goal_key',
    sValidator('param', z.object({ goal_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments',
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/environments', sValidator('json', CreateEnvironmentRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/v1/assets/:asset_id', sValidator('param', z.object({ asset_id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/assets',
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/assets', sValidator('json', AssetCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/broadcasts/:broadcast_key',
    sValidator('param', z.object({ broadcast_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key',
    sValidator('param', z.object({ broadcast_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ broadcast: BroadcastRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/broadcasts/:broadcast_key',
    sValidator('param', z.object({ broadcast_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/feedback', sValidator('json', FeedbackRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/templates/preview',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', PreviewTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/activate',
    sValidator('param', z.object({ guide_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', GuideActivationParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audiences/:audience_key/discard',
    sValidator('param', z.object({ audience_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits/promote',
    sValidator(
      'query',
      z.object({
        to_environment: z.string(),
        branch: z.string().exactOptional(),
        resource_type: z
          .union([
            z.enum([
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'audience',
                  'email_layout',
                  'guide',
                  'message_type',
                  'partial',
                  'reusable_request',
                  'translation',
                  'workflow',
                ]),
              ),
            ),
          ])
          .exactOptional(),
        resource_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/run',
    sValidator('param', z.object({ warehouse_sync_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/guides',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/headless_accounts', sValidator('json', HeadlessAccountCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audiences',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/headless_accounts/challenge', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/reusable_requests/:reusable_request_key/discard',
    sValidator(
      'param',
      z.object({ reusable_request_key: z.string().meta({ examples: ['fetch-user'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/translations',
    sValidator(
      'query',
      z.object({
        locale_code: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        format: z.enum(['json', 'po']).exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/translations/:locale_code',
    sValidator('param', z.object({ locale_code: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        format: z.enum(['json', 'po']).exactOptional(),
        namespace: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/translations/:locale_code',
    sValidator('param', z.object({ locale_code: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        namespace: z.string(),
        tenant: z.string().exactOptional(),
        format: z.enum(['json', 'po']).exactOptional(),
        annotate: z.stringbool().exactOptional(),
        force: z.stringbool().exactOptional(),
        commit: z.stringbool().exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ translation: TranslationRequestSchema })
        .meta({
          description: 'Wraps the TranslationRequest request under the translation key.',
          examples: [{ translation: { content: '{"hello":"Hello, world!"}', format: 'json' } }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/unarchive',
    sValidator('param', z.object({ broadcast_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key/validate',
    sValidator('param', z.object({ goal_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ goal: GoalRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tags/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'json',
      z
        .object({ tag: TagRequestSchema })
        .meta({
          description: 'Wraps the TagRequest request under the tag key.',
          examples: [{ tag: { color: '#3B82F6', description: 'Billing-related workflows' } }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/tags/:name', sValidator('param', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/:key/rehearse',
    sValidator('param', z.object({ key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', SourceRehearseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/schemas',
    sValidator(
      'query',
      z.object({
        item_type: z.string().exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_groups',
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/partials/:partial_key',
    sValidator('param', z.object({ partial_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key',
    sValidator('param', z.object({ partial_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        force: z.stringbool().exactOptional(),
        commit: z.stringbool().exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ partial: PartialRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/partials/:partial_key',
    sValidator('param', z.object({ partial_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/variables',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        type: z.enum(['public', 'secret']).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/guides/:guide_key',
    sValidator('param', z.object({ guide_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key',
    sValidator('param', z.object({ guide_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        force: z.stringbool().exactOptional(),
        commit: z.stringbool().exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ guide: GuideRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/guides/:guide_key',
    sValidator('param', z.object({ guide_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/sources/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ source: SourceRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sources/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/validate',
    sValidator(
      'param',
      z.object({ reusable_request_key: z.string().meta({ examples: ['fetch-user'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ reusable_request: ReusableRequestRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/commits/:id/promote', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/headless_accounts/status', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/message_types/:message_type_key/validate',
    sValidator('param', z.object({ message_type_key: z.string().meta({ examples: ['email'] }) })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ message_type: MessageTypeRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/unarchive',
    sValidator('param', z.object({ workflow_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channels',
    sValidator(
      'query',
      z.object({
        id: z.uuid().exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('environment_settings')),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environment_slug',
    sValidator(
      'param',
      z.object({ environment_slug: z.string().meta({ examples: ['development'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environment_slug',
    sValidator('param', z.object({ environment_slug: z.string().meta({ examples: ['staging'] }) })),
    sValidator('json', UpdateEnvironmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environments/:environment_slug',
    sValidator('param', z.object({ environment_slug: z.string().meta({ examples: ['staging'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/partials',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_providers/:provider_id',
    sValidator('param', z.object({ provider_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/settings',
    sValidator('param', z.object({ warehouse_sync_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', WarehouseSyncSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/message_types/:message_type_key',
    sValidator('param', z.object({ message_type_key: z.string().meta({ examples: ['email'] }) })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/message_types/:message_type_key',
    sValidator('param', z.object({ message_type_key: z.string().meta({ examples: ['email'] }) })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        force: z.stringbool().exactOptional(),
        commit: z.stringbool().exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ message_type: MessageTypeRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/members/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/v1/members/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audiences/:audience_key',
    sValidator('param', z.object({ audience_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audiences/:audience_key',
    sValidator('param', z.object({ audience_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        force: z.stringbool().exactOptional(),
        commit: z.stringbool().exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ audience: AudienceRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audiences/:audience_key',
    sValidator('param', z.object({ audience_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        event_type: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ webhook: WebhookRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/discard',
    sValidator('param', z.object({ partial_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preference_center',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/preference_center',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          config: z
            .object({})
            .meta({ description: 'The preference center configuration document.' }),
          enabled: z
            .boolean()
            .meta({ description: 'Whether the preference center is enabled for recipients.' })
            .exactOptional(),
        })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits/:id/revert',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/commits',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        promoted: z.stringbool().exactOptional(),
        resource_type: z
          .union([
            z.enum([
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'audience',
                  'email_layout',
                  'guide',
                  'message_type',
                  'partial',
                  'reusable_request',
                  'translation',
                  'workflow',
                ]),
              ),
            ),
          ])
          .exactOptional(),
        resource_id: z.string().exactOptional(),
        promote_group_id: z.uuid().exactOptional(),
        promoted_from_environment: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.stringbool().exactOptional(),
        resource_type: z
          .union([
            z.enum([
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'audience',
                  'email_layout',
                  'guide',
                  'message_type',
                  'partial',
                  'reusable_request',
                  'translation',
                  'workflow',
                ]),
              ),
            ),
          ])
          .exactOptional(),
        resource_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/headless_accounts/claim',
    sValidator('json', HeadlessAccountClaimRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouses/:warehouse_key',
    sValidator('param', z.object({ warehouse_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/billing/summary', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/warehouse_syncs',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/schemas/:item_type',
    sValidator('param', z.object({ item_type: z.string() })),
    sValidator(
      'query',
      z.object({
        collection: z.string().exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/schemas/:item_type',
    sValidator('param', z.object({ item_type: z.string() })),
    sValidator(
      'query',
      z.object({
        collection: z.string().exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/cancel',
    sValidator('param', z.object({ broadcast_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reusable_requests',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environment_slug/defaults',
    sValidator(
      'param',
      z.object({ environment_slug: z.string().meta({ examples: ['production'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environment_slug/defaults',
    sValidator(
      'param',
      z.object({ environment_slug: z.string().meta({ examples: ['production'] }) }),
    ),
    sValidator('json', UpsertEnvironmentDefaultsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/unarchive',
    sValidator('param', z.object({ partial_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reusable_requests/:reusable_request_key',
    sValidator(
      'param',
      z.object({ reusable_request_key: z.string().meta({ examples: ['fetch-user'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key',
    sValidator(
      'param',
      z.object({ reusable_request_key: z.string().meta({ examples: ['fetch-user'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        force: z.stringbool().exactOptional(),
        commit: z.stringbool().exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ reusable_request: ReusableRequestRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reusable_requests/:reusable_request_key',
    sValidator(
      'param',
      z.object({ reusable_request_key: z.string().meta({ examples: ['fetch-user'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/preference_categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audit_logs',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        action: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
        actor_id: z
          .union([
            z.uuid(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            ),
          ])
          .exactOptional(),
        resource_type: z
          .union([
            z.enum([
              'account',
              'account_user',
              'api_key',
              'asset',
              'audience',
              'broadcast',
              'channel',
              'channel_group',
              'email_layout',
              'environment',
              'environment_defaults',
              'event_action_mapping',
              'external_audience',
              'goal',
              'guide',
              'guide_group',
              'invite',
              'member',
              'message_type',
              'object',
              'partial',
              'permission_group',
              'preference_category',
              'preference_center',
              'preference_center_domain',
              'reusable_request',
              'service_token',
              'signing_key',
              'source',
              'subscription',
              'tag',
              'translation',
              'user',
              'variable',
              'view',
              'webhook',
              'workflow',
            ]),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.enum([
                  'account',
                  'account_user',
                  'api_key',
                  'asset',
                  'audience',
                  'broadcast',
                  'channel',
                  'channel_group',
                  'email_layout',
                  'environment',
                  'environment_defaults',
                  'event_action_mapping',
                  'external_audience',
                  'goal',
                  'guide',
                  'guide_group',
                  'invite',
                  'member',
                  'message_type',
                  'object',
                  'partial',
                  'permission_group',
                  'preference_category',
                  'preference_center',
                  'preference_center_domain',
                  'reusable_request',
                  'service_token',
                  'signing_key',
                  'source',
                  'subscription',
                  'tag',
                  'translation',
                  'user',
                  'variable',
                  'view',
                  'webhook',
                  'workflow',
                ]),
              ),
            ),
          ])
          .exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/email_layouts/:email_layout_key',
    sValidator('param', z.object({ email_layout_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/email_layouts/:email_layout_key',
    sValidator('param', z.object({ email_layout_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        force: z.stringbool().exactOptional(),
        commit: z.stringbool().exactOptional(),
        commit_message: z.string().exactOptional(),
        allow_empty: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ email_layout: EmailLayoutRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key/attachments/:resource_type/:resource_key',
    sValidator(
      'param',
      z.object({
        goal_key: z.string(),
        resource_type: z.enum(['workflow', 'guide', 'broadcast']),
        resource_key: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ attachment: GoalAttachmentRequestSchema })
        .meta({
          description: 'Wraps the GoalAttachmentRequest request under the attachment key.',
          examples: [{ attachment: { attribution_window_days: 7 } }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/goals/:goal_key/attachments/:resource_type/:resource_key',
    sValidator(
      'param',
      z.object({
        goal_key: z.string(),
        resource_type: z.enum(['workflow', 'guide', 'broadcast']),
        resource_key: z.string(),
      }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/run',
    sValidator('param', z.object({ broadcast_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BroadcastRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/partials/preview',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', PreviewPartialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/assets/uploads', sValidator('json', AssetUploadRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/warehouses',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/email_layouts/:email_layout_key/validate',
    sValidator('param', z.object({ email_layout_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ email_layout: EmailLayoutRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/unarchive',
    sValidator(
      'param',
      z.object({ reusable_request_key: z.string().meta({ examples: ['fetch-user'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/members',
    sValidator(
      'query',
      z.object({
        role: z.string().exactOptional(),
        email: z.string().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:workflow_key/steps/:step_ref/preview_template',
    sValidator('param', z.object({ workflow_key: z.string(), step_ref: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', PreviewWorkflowTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/translations/:locale_code/validate',
    sValidator('param', z.object({ locale_code: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ translation: TranslationRequestSchema })
        .meta({
          description: 'Wraps the TranslationRequest request under the translation key.',
          examples: [{ translation: { content: '{"hello":"Hello, world!"}', format: 'json' } }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouse_syncs/:warehouse_sync_key/runs',
    sValidator('param', z.object({ warehouse_sync_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/preference_categories/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/preference_categories/:name',
    sValidator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/branches/:branch_slug/rebase',
    sValidator(
      'param',
      z.object({ branch_slug: z.string().meta({ examples: ['feature-branch'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broadcasts',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/discard',
    sValidator('param', z.object({ workflow_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/validate',
    sValidator('param', z.object({ guide_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ guide: GuideRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/run',
    sValidator('param', z.object({ workflow_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', RunWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/send',
    sValidator('param', z.object({ broadcast_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', BroadcastSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/discard',
    sValidator('param', z.object({ guide_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/validate',
    sValidator('param', z.object({ broadcast_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ broadcast: BroadcastRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/unarchive',
    sValidator('param', z.object({ guide_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/schemas/:item_type/validate',
    sValidator('param', z.object({ item_type: z.string() })),
    sValidator(
      'query',
      z.object({
        collection: z.string().exactOptional(),
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_groups/:channel_group_key',
    sValidator('param', z.object({ channel_group_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/channel_groups/:channel_group_key',
    sValidator('param', z.object({ channel_group_key: z.string() })),
    sValidator(
      'json',
      z
        .object({ channel_group: ChannelGroupRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/channel_groups/:channel_group_key',
    sValidator('param', z.object({ channel_group_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/events',
    sValidator('param', z.object({ key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/validate',
    sValidator('param', z.object({ warehouse_sync_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ warehouse_sync: WarehouseSyncRequestSchema }).meta({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/source_providers', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/audiences/:audience_key/validate',
    sValidator('param', z.object({ audience_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ audience: AudienceRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/tags', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/preference_center/reset',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api_keys/exchange',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        type: z.enum(['secret', 'public']).default('secret').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/webhooks/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ webhook: WebhookRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouse_syncs/:warehouse_sync_key',
    sValidator('param', z.object({ warehouse_sync_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key',
    sValidator('param', z.object({ warehouse_sync_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        commit: z.stringbool().exactOptional(),
        commit_message: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({ warehouse_sync: WarehouseSyncRequestSchema }).meta({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/goals/:goal_key/clone',
    sValidator('param', z.object({ goal_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ clone: CloneGoalRequestSchema })
        .meta({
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
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/activate',
    sValidator('param', z.object({ workflow_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          status: z
            .boolean()
            .meta({
              description:
                'Whether to activate or deactivate the workflow. Set to `true` by default, which will activate the workflow.',
              examples: [true],
            }),
        })
        .meta({ examples: [{ status: true }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channels/:channel_key',
    sValidator('param', z.object({ channel_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/email_layouts',
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        branch: z
          .string()
          .meta({ examples: ['feature-branch'] })
          .exactOptional(),
        annotate: z.stringbool().exactOptional(),
        hide_uncommitted_changes: z.stringbool().exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/source_providers/:key',
    sValidator('param', z.object({ key: z.string() })),
    sValidator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'branding',
                'default_action_mappings',
                'example_payloads',
                'preprocessing_script',
                'static_fields',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches/:branch_slug',
    sValidator(
      'param',
      z.object({ branch_slug: z.string().meta({ examples: ['feature-branch'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_slug',
    sValidator(
      'param',
      z.object({ branch_slug: z.string().meta({ examples: ['feature-branch'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/branches/:branch_slug',
    sValidator(
      'param',
      z.object({ branch_slug: z.string().meta({ examples: ['feature-branch'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/logs',
    sValidator('param', z.object({ key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
        date: z.string().exactOptional(),
        starting_at: z.iso.datetime({ offset: true }).exactOptional(),
        ending_at: z.iso.datetime({ offset: true }).exactOptional(),
        event: z.string().exactOptional(),
        id: z.string().exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('actions')),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals/:goal_key/attachments',
    sValidator('param', z.object({ goal_key: z.string() })),
    sValidator(
      'query',
      z.object({
        environment: z
          .string()
          .meta({ examples: ['development'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
