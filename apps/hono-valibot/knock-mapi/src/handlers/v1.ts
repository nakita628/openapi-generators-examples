import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .get('/v1/variables/:key', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/variables/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator('json', VariableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/variables/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/:workflow_key',
    sValidator('param', v.object({ workflow_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key',
    sValidator('param', v.object({ workflow_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          commit: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          commit_message: v.string(),
          allow_empty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ workflow: WorkflowRequestSchema }),
        v.description('Wraps the WorkflowRequest request under the workflow key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workflows/:workflow_key',
    sValidator('param', v.object({ workflow_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/commits/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/status',
    sValidator('param', v.object({ key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/validate',
    sValidator('param', v.object({ partial_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ partial: PartialRequestSchema }),
        v.description('Wraps the PartialRequest request under the partial key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/channel_providers', (c) => { throw new Error('Not implemented') })
  .get('/v1/whoami', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/sources',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('environment_settings')),
          ),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/email_layouts/preview',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator('json', PreviewEmailLayoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/validate',
    sValidator('param', v.object({ workflow_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ workflow: WorkflowRequestSchema }),
        v.description('Wraps the WorkflowRequest request under the workflow key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/message_types',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals/:goal_key',
    sValidator('param', v.object({ goal_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key',
    sValidator('param', v.object({ goal_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ goal: GoalRequestSchema }),
        v.description('Wraps the GoalRequest request under the goal key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/goals/:goal_key',
    sValidator('param', v.object({ goal_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments',
    sValidator(
      'query',
      v.partial(
        v.object({
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/environments', sValidator('json', CreateEnvironmentRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/assets/:asset_id',
    sValidator(
      'param',
      v.object({
        asset_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets',
    sValidator(
      'query',
      v.partial(
        v.object({
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/assets', sValidator('json', AssetCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/broadcasts/:broadcast_key',
    sValidator('param', v.object({ broadcast_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key',
    sValidator('param', v.object({ broadcast_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ broadcast: BroadcastRequestSchema }),
        v.description('Wraps the BroadcastRequest request under the broadcast key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/broadcasts/:broadcast_key',
    sValidator('param', v.object({ broadcast_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/feedback', sValidator('json', FeedbackRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/templates/preview',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator('json', PreviewTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/activate',
    sValidator('param', v.object({ guide_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator('json', GuideActivationParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audiences/:audience_key/discard',
    sValidator('param', v.object({ audience_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits/promote',
    sValidator(
      'query',
      v.object({
        to_environment: v.string(),
        branch: v.optional(v.string()),
        resource_type: v.optional(
          v.union([
            v.picklist([
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ]),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
          ]),
        ),
        resource_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/run',
    sValidator('param', v.object({ warehouse_sync_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/guides',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/headless_accounts', sValidator('json', HeadlessAccountCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audiences',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/headless_accounts/challenge', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/reusable_requests/:reusable_request_key/discard',
    sValidator(
      'param',
      v.object({
        reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/translations',
    sValidator(
      'query',
      v.partial(
        v.object({
          locale_code: v.string(),
          namespace: v.string(),
          tenant: v.string(),
          format: v.picklist(['json', 'po']),
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/translations/:locale_code',
    sValidator('param', v.object({ locale_code: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          format: v.picklist(['json', 'po']),
          namespace: v.string(),
          tenant: v.string(),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/translations/:locale_code',
    sValidator('param', v.object({ locale_code: v.string() })),
    sValidator(
      'query',
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] }))),
        namespace: v.string(),
        tenant: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'po'])),
        annotate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        commit_message: v.optional(v.string()),
        allow_empty: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ translation: TranslationRequestSchema }),
        v.description('Wraps the TranslationRequest request under the translation key.'),
        v.metadata({
          examples: [{ translation: { content: '{"hello":"Hello, world!"}', format: 'json' } }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/unarchive',
    sValidator('param', v.object({ broadcast_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key/validate',
    sValidator('param', v.object({ goal_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ goal: GoalRequestSchema }),
        v.description('Wraps the GoalRequest request under the goal key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tags/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({ tag: TagRequestSchema }),
        v.description('Wraps the TagRequest request under the tag key.'),
        v.metadata({
          examples: [{ tag: { color: '#3B82F6', description: 'Billing-related workflows' } }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/tags/:name', sValidator('param', v.object({ name: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/:key/rehearse',
    sValidator('param', v.object({ key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    sValidator('json', SourceRehearseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/schemas',
    sValidator(
      'query',
      v.partial(
        v.object({
          item_type: v.string(),
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_groups',
    sValidator(
      'query',
      v.partial(
        v.object({
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/partials/:partial_key',
    sValidator('param', v.object({ partial_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key',
    sValidator('param', v.object({ partial_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          commit: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          commit_message: v.string(),
          allow_empty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ partial: PartialRequestSchema }),
        v.description('Wraps the PartialRequest request under the partial key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/partials/:partial_key',
    sValidator('param', v.object({ partial_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/variables',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          type: v.picklist(['public', 'secret']),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/guides/:guide_key',
    sValidator('param', v.object({ guide_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key',
    sValidator('param', v.object({ guide_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          commit: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          commit_message: v.string(),
          allow_empty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ guide: GuideRequestSchema }),
        v.description('Wraps the GuideRequest request under the guide key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/guides/:guide_key',
    sValidator('param', v.object({ guide_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/sources/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ source: SourceRequestSchema }),
        v.description('Wraps the SourceRequest request under the source key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sources/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/validate',
    sValidator(
      'param',
      v.object({
        reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ reusable_request: ReusableRequestRequestSchema }),
        v.description('Wraps the ReusableRequestRequest request under the reusable_request key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/commits/:id/promote', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/headless_accounts/status', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/message_types/:message_type_key/validate',
    sValidator(
      'param',
      v.object({ message_type_key: v.pipe(v.string(), v.metadata({ examples: ['email'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ message_type: MessageTypeRequestSchema }),
        v.description('Wraps the MessageTypeRequest request under the message_type key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/unarchive',
    sValidator('param', v.object({ workflow_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channels',
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('environment_settings')),
          ),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environment_slug',
    sValidator(
      'param',
      v.object({ environment_slug: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environment_slug',
    sValidator(
      'param',
      v.object({ environment_slug: v.pipe(v.string(), v.metadata({ examples: ['staging'] })) }),
    ),
    sValidator('json', UpdateEnvironmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environments/:environment_slug',
    sValidator(
      'param',
      v.object({ environment_slug: v.pipe(v.string(), v.metadata({ examples: ['staging'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/partials',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_providers/:provider_id',
    sValidator('param', v.object({ provider_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/settings',
    sValidator('param', v.object({ warehouse_sync_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    sValidator('json', WarehouseSyncSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/message_types/:message_type_key',
    sValidator(
      'param',
      v.object({ message_type_key: v.pipe(v.string(), v.metadata({ examples: ['email'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/message_types/:message_type_key',
    sValidator(
      'param',
      v.object({ message_type_key: v.pipe(v.string(), v.metadata({ examples: ['email'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          commit: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          commit_message: v.string(),
          allow_empty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ message_type: MessageTypeRequestSchema }),
        v.description('Wraps the MessageTypeRequest request under the message_type key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/members/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/members/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audiences/:audience_key',
    sValidator('param', v.object({ audience_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audiences/:audience_key',
    sValidator('param', v.object({ audience_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          commit: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          commit_message: v.string(),
          allow_empty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ audience: AudienceRequestSchema }),
        v.description('Wraps the AudienceRequest request under the audience key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audiences/:audience_key',
    sValidator('param', v.object({ audience_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          event_type: v.string(),
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks',
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ webhook: WebhookRequestSchema }),
        v.description('Wraps the WebhookRequest request under the webhook key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/discard',
    sValidator('param', v.object({ partial_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preference_center',
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/preference_center',
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          config: v.pipe(
            v.object({}),
            v.description('The preference center configuration document.'),
          ),
          enabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Whether the preference center is enabled for recipients.'),
            ),
          ),
        }),
        v.description('A preference center configuration payload.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits/:id/revert',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/commits',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          promoted: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          resource_type: v.union([
            v.picklist([
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ]),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
          ]),
          resource_id: v.string(),
          promote_group_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          promoted_from_environment: v.string(),
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          until: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          commit_message: v.string(),
          allow_empty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          resource_type: v.union([
            v.picklist([
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ]),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
          ]),
          resource_id: v.string(),
        }),
      ),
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
    sValidator('param', v.object({ warehouse_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/billing/summary', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/warehouse_syncs',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/schemas/:item_type',
    sValidator('param', v.object({ item_type: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          collection: v.string(),
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/schemas/:item_type',
    sValidator('param', v.object({ item_type: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          collection: v.string(),
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/cancel',
    sValidator('param', v.object({ broadcast_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reusable_requests',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environment_slug/defaults',
    sValidator(
      'param',
      v.object({ environment_slug: v.pipe(v.string(), v.metadata({ examples: ['production'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environment_slug/defaults',
    sValidator(
      'param',
      v.object({ environment_slug: v.pipe(v.string(), v.metadata({ examples: ['production'] })) }),
    ),
    sValidator('json', UpsertEnvironmentDefaultsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/unarchive',
    sValidator('param', v.object({ partial_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reusable_requests/:reusable_request_key',
    sValidator(
      'param',
      v.object({
        reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key',
    sValidator(
      'param',
      v.object({
        reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          commit: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          commit_message: v.string(),
          allow_empty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ reusable_request: ReusableRequestRequestSchema }),
        v.description('Wraps the ReusableRequestRequest request under the reusable_request key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reusable_requests/:reusable_request_key',
    sValidator(
      'param',
      v.object({
        reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/preference_categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audit_logs',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          action: v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
          ]),
          actor_id: v.union([
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
            ),
          ]),
          resource_type: v.union([
            v.picklist([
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
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.picklist([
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
          ]),
          since: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          until: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/email_layouts/:email_layout_key',
    sValidator('param', v.object({ email_layout_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/email_layouts/:email_layout_key',
    sValidator('param', v.object({ email_layout_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          commit: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          commit_message: v.string(),
          allow_empty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ email_layout: EmailLayoutRequestSchema }),
        v.description('Wraps the EmailLayoutRequest request under the email_layout key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key/attachments/:resource_type/:resource_key',
    sValidator(
      'param',
      v.object({
        goal_key: v.string(),
        resource_type: v.picklist(['workflow', 'guide', 'broadcast']),
        resource_key: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ attachment: GoalAttachmentRequestSchema }),
        v.description('Wraps the GoalAttachmentRequest request under the attachment key.'),
        v.metadata({ examples: [{ attachment: { attribution_window_days: 7 } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/goals/:goal_key/attachments/:resource_type/:resource_key',
    sValidator(
      'param',
      v.object({
        goal_key: v.string(),
        resource_type: v.picklist(['workflow', 'guide', 'broadcast']),
        resource_key: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/run',
    sValidator('param', v.object({ broadcast_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator('json', BroadcastRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/partials/preview',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator('json', PreviewPartialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/assets/uploads', sValidator('json', AssetUploadRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/warehouses',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/email_layouts/:email_layout_key/validate',
    sValidator('param', v.object({ email_layout_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ email_layout: EmailLayoutRequestSchema }),
        v.description('Wraps the EmailLayoutRequest request under the email_layout key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/unarchive',
    sValidator(
      'param',
      v.object({
        reusable_request_key: v.pipe(v.string(), v.metadata({ examples: ['fetch-user'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/members',
    sValidator(
      'query',
      v.partial(
        v.object({
          role: v.string(),
          email: v.string(),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:workflow_key/steps/:step_ref/preview_template',
    sValidator('param', v.object({ workflow_key: v.string(), step_ref: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator('json', PreviewWorkflowTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/translations/:locale_code/validate',
    sValidator('param', v.object({ locale_code: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ translation: TranslationRequestSchema }),
        v.description('Wraps the TranslationRequest request under the translation key.'),
        v.metadata({
          examples: [{ translation: { content: '{"hello":"Hello, world!"}', format: 'json' } }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouse_syncs/:warehouse_sync_key/runs',
    sValidator('param', v.object({ warehouse_sync_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/preference_categories/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/preference_categories/:name',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/branches/:branch_slug/rebase',
    sValidator(
      'param',
      v.object({ branch_slug: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broadcasts',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/discard',
    sValidator('param', v.object({ workflow_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/validate',
    sValidator('param', v.object({ guide_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ guide: GuideRequestSchema }),
        v.description('Wraps the GuideRequest request under the guide key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/run',
    sValidator('param', v.object({ workflow_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator('json', RunWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/send',
    sValidator('param', v.object({ broadcast_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator('json', BroadcastSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/discard',
    sValidator('param', v.object({ guide_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/validate',
    sValidator('param', v.object({ broadcast_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ broadcast: BroadcastRequestSchema }),
        v.description('Wraps the BroadcastRequest request under the broadcast key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/unarchive',
    sValidator('param', v.object({ guide_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/schemas/:item_type/validate',
    sValidator('param', v.object({ item_type: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          collection: v.string(),
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator('json', v.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_groups/:channel_group_key',
    sValidator('param', v.object({ channel_group_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/channel_groups/:channel_group_key',
    sValidator('param', v.object({ channel_group_key: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({ channel_group: ChannelGroupRequestSchema }),
        v.description('Wraps the ChannelGroupRequest request under the channel_group key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/channel_groups/:channel_group_key',
    sValidator('param', v.object({ channel_group_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/events',
    sValidator('param', v.object({ key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/validate',
    sValidator('param', v.object({ warehouse_sync_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ warehouse_sync: WarehouseSyncRequestSchema }),
        v.description('Wraps the WarehouseSyncRequest request under the warehouse_sync key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/source_providers', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/audiences/:audience_key/validate',
    sValidator('param', v.object({ audience_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ audience: AudienceRequestSchema }),
        v.description('Wraps the AudienceRequest request under the audience key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/tags', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/preference_center/reset',
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api_keys/exchange',
    sValidator(
      'query',
      v.object({
        environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['development'] }))),
        type: v.optional(v.picklist(['secret', 'public']), 'secret'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/webhooks/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ webhook: WebhookRequestSchema }),
        v.description('Wraps the WebhookRequest request under the webhook key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouse_syncs/:warehouse_sync_key',
    sValidator('param', v.object({ warehouse_sync_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key',
    sValidator('param', v.object({ warehouse_sync_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          commit: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          commit_message: v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ warehouse_sync: WarehouseSyncRequestSchema }),
        v.description('Wraps the WarehouseSyncRequest request under the warehouse_sync key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/goals/:goal_key/clone',
    sValidator('param', v.object({ goal_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ clone: CloneGoalRequestSchema }),
        v.description('Wraps the CloneGoalRequest request under the clone key.'),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/activate',
    sValidator('param', v.object({ workflow_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
        }),
      ),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          status: v.pipe(
            v.boolean(),
            v.description(
              'Whether to activate or deactivate the workflow. Set to `true` by default, which will activate the workflow.',
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
        v.metadata({ examples: [{ status: true }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channels/:channel_key',
    sValidator('param', v.object({ channel_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/email_layouts',
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          branch: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })),
          annotate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          hide_uncommitted_changes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/source_providers/:key',
    sValidator('param', v.object({ key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'branding',
                'default_action_mappings',
                'example_payloads',
                'preprocessing_script',
                'static_fields',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches/:branch_slug',
    sValidator(
      'param',
      v.object({ branch_slug: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_slug',
    sValidator(
      'param',
      v.object({ branch_slug: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/branches/:branch_slug',
    sValidator(
      'param',
      v.object({ branch_slug: v.pipe(v.string(), v.metadata({ examples: ['feature-branch'] })) }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/logs',
    sValidator('param', v.object({ key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })),
          date: v.string(),
          starting_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          ending_at: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          event: v.string(),
          id: v.string(),
          include: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('actions')),
          ),
          after: v.string(),
          before: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals/:goal_key/attachments',
    sValidator('param', v.object({ goal_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ environment: v.pipe(v.string(), v.metadata({ examples: ['development'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
