import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
  .get('/v1/variables/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/variables/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('json', VariableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/variables/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals',
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/:workflow_key',
    sValidator('param', type({ workflow_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key',
    sValidator('param', type({ workflow_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({ workflow: WorkflowRequestSchema }).describe(
        'Wraps the WorkflowRequest request under the workflow key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workflows/:workflow_key',
    sValidator('param', type({ workflow_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/commits/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/sources/:key/status',
    sValidator('param', type({ key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/validate',
    sValidator('param', type({ partial_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator(
      'json',
      type({ partial: PartialRequestSchema }).describe(
        'Wraps the PartialRequest request under the partial key.',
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
      type({
        'environment?': 'string',
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'environment_settings'[]"),
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/email_layouts/preview',
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator('json', PreviewEmailLayoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/validate',
    sValidator('param', type({ workflow_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator(
      'json',
      type({ workflow: WorkflowRequestSchema }).describe(
        'Wraps the WorkflowRequest request under the workflow key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/message_types',
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals/:goal_key',
    sValidator('param', type({ goal_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key',
    sValidator('param', type({ goal_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({ goal: GoalRequestSchema }).describe(
        'Wraps the GoalRequest request under the goal key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/goals/:goal_key',
    sValidator('param', type({ goal_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments',
    sValidator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/environments', sValidator('json', CreateEnvironmentRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/v1/assets/:asset_id', sValidator('param', type({ asset_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/assets',
    sValidator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/assets', sValidator('json', AssetCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/broadcasts/:broadcast_key',
    sValidator('param', type({ broadcast_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key',
    sValidator('param', type({ broadcast_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({ broadcast: BroadcastRequestSchema }).describe(
        'Wraps the BroadcastRequest request under the broadcast key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/broadcasts/:broadcast_key',
    sValidator('param', type({ broadcast_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/feedback', sValidator('json', FeedbackRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/templates/preview',
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator('json', PreviewTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/activate',
    sValidator('param', type({ guide_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator('json', GuideActivationParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audiences/:audience_key/discard',
    sValidator('param', type({ audience_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits/promote',
    sValidator(
      'query',
      type({
        to_environment: 'string',
        'branch?': 'string',
        'resource_type?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(
              "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'resource_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/run',
    sValidator('param', type({ warehouse_sync_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/guides',
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/headless_accounts', sValidator('json', HeadlessAccountCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audiences',
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/headless_accounts/challenge', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/reusable_requests/:reusable_request_key/discard',
    sValidator('param', type({ reusable_request_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/translations',
    sValidator(
      'query',
      type({
        'locale_code?': 'string',
        'namespace?': 'string',
        'tenant?': 'string',
        'format?': "'json' | 'po'",
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/translations/:locale_code',
    sValidator('param', type({ locale_code: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'format?': "'json' | 'po'",
        'namespace?': 'string',
        'tenant?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/translations/:locale_code',
    sValidator('param', type({ locale_code: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        namespace: 'string',
        'tenant?': 'string',
        'format?': "'json' | 'po'",
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({ translation: TranslationRequestSchema }).describe(
        'Wraps the TranslationRequest request under the translation key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/unarchive',
    sValidator('param', type({ broadcast_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key/validate',
    sValidator('param', type({ goal_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator(
      'json',
      type({ goal: GoalRequestSchema }).describe(
        'Wraps the GoalRequest request under the goal key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tags/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'json',
      type({ tag: TagRequestSchema }).describe('Wraps the TagRequest request under the tag key.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/tags/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/sources/:key/rehearse',
    sValidator('param', type({ key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    sValidator('json', SourceRehearseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/schemas',
    sValidator(
      'query',
      type({ 'item_type?': 'string', 'environment?': 'string', 'branch?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_groups',
    sValidator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/partials/:partial_key',
    sValidator('param', type({ partial_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key',
    sValidator('param', type({ partial_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({ partial: PartialRequestSchema }).describe(
        'Wraps the PartialRequest request under the partial key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/partials/:partial_key',
    sValidator('param', type({ partial_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/variables',
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'type?': "'public' | 'secret'",
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/guides/:guide_key',
    sValidator('param', type({ guide_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key',
    sValidator('param', type({ guide_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({ guide: GuideRequestSchema }).describe(
        'Wraps the GuideRequest request under the guide key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/guides/:guide_key',
    sValidator('param', type({ guide_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/sources/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({ source: SourceRequestSchema }).describe(
        'Wraps the SourceRequest request under the source key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sources/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/validate',
    sValidator('param', type({ reusable_request_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator(
      'json',
      type({ reusable_request: ReusableRequestRequestSchema }).describe(
        'Wraps the ReusableRequestRequest request under the reusable_request key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/commits/:id/promote', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/headless_accounts/status', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/message_types/:message_type_key/validate',
    sValidator('param', type({ message_type_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator(
      'json',
      type({ message_type: MessageTypeRequestSchema }).describe(
        'Wraps the MessageTypeRequest request under the message_type key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/unarchive',
    sValidator('param', type({ workflow_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channels',
    sValidator(
      'query',
      type({
        'id?': 'string.uuid',
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'environment_settings'[]"),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environment_slug',
    sValidator('param', type({ environment_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environment_slug',
    sValidator('param', type({ environment_slug: 'string' })),
    sValidator('json', UpdateEnvironmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environments/:environment_slug',
    sValidator('param', type({ environment_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/partials',
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_providers/:provider_id',
    sValidator('param', type({ provider_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/settings',
    sValidator('param', type({ warehouse_sync_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    sValidator('json', WarehouseSyncSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/message_types/:message_type_key',
    sValidator('param', type({ message_type_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/message_types/:message_type_key',
    sValidator('param', type({ message_type_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({ message_type: MessageTypeRequestSchema }).describe(
        'Wraps the MessageTypeRequest request under the message_type key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/members/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/v1/members/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audiences/:audience_key',
    sValidator('param', type({ audience_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audiences/:audience_key',
    sValidator('param', type({ audience_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({ audience: AudienceRequestSchema }).describe(
        'Wraps the AudienceRequest request under the audience key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audiences/:audience_key',
    sValidator('param', type({ audience_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'event_type?': 'string',
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks',
    sValidator('query', type({ 'environment?': 'string' })),
    sValidator(
      'json',
      type({ webhook: WebhookRequestSchema }).describe(
        'Wraps the WebhookRequest request under the webhook key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/discard',
    sValidator('param', type({ partial_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/preference_center', sValidator('query', type({ 'environment?': 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/preference_center',
    sValidator('query', type({ 'environment?': 'string' })),
    sValidator(
      'json',
      type({
        config: type({}).describe('The preference center configuration document.'),
        'enabled?': type('boolean').describe(
          'Whether the preference center is enabled for recipients.',
        ),
      }).describe('A preference center configuration payload.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits/:id/revert',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/commits',
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'promoted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resource_type?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(
              "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'resource_id?': 'string',
        'promote_group_id?': 'string.uuid',
        'promoted_from_environment?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits',
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resource_type?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(
              "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'resource_id?': 'string',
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
    sValidator('param', type({ warehouse_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/billing/summary', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/warehouse_syncs',
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/schemas/:item_type',
    sValidator('param', type({ item_type: 'string' })),
    sValidator(
      'query',
      type({ 'collection?': 'string', 'environment?': 'string', 'branch?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/schemas/:item_type',
    sValidator('param', type({ item_type: 'string' })),
    sValidator(
      'query',
      type({ 'collection?': 'string', 'environment?': 'string', 'branch?': 'string' }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/cancel',
    sValidator('param', type({ broadcast_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reusable_requests',
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environment_slug/defaults',
    sValidator('param', type({ environment_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environment_slug/defaults',
    sValidator('param', type({ environment_slug: 'string' })),
    sValidator('json', UpsertEnvironmentDefaultsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches',
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/unarchive',
    sValidator('param', type({ partial_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reusable_requests/:reusable_request_key',
    sValidator('param', type({ reusable_request_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key',
    sValidator('param', type({ reusable_request_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({ reusable_request: ReusableRequestRequestSchema }).describe(
        'Wraps the ReusableRequestRequest request under the reusable_request key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reusable_requests/:reusable_request_key',
    sValidator('param', type({ reusable_request_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/preference_categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audit_logs',
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'action?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'actor_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'resource_type?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type.enumerated(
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
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type.enumerated(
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
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/email_layouts/:email_layout_key',
    sValidator('param', type({ email_layout_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/email_layouts/:email_layout_key',
    sValidator('param', type({ email_layout_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'json',
      type({ email_layout: EmailLayoutRequestSchema }).describe(
        'Wraps the EmailLayoutRequest request under the email_layout key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key/attachments/:resource_type/:resource_key',
    sValidator(
      'param',
      type({
        goal_key: 'string',
        resource_type: "'workflow' | 'guide' | 'broadcast'",
        resource_key: 'string',
      }),
    ),
    sValidator('query', type({ 'environment?': 'string' })),
    sValidator(
      'json',
      type({ attachment: GoalAttachmentRequestSchema }).describe(
        'Wraps the GoalAttachmentRequest request under the attachment key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/goals/:goal_key/attachments/:resource_type/:resource_key',
    sValidator(
      'param',
      type({
        goal_key: 'string',
        resource_type: "'workflow' | 'guide' | 'broadcast'",
        resource_key: 'string',
      }),
    ),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/run',
    sValidator('param', type({ broadcast_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator('json', BroadcastRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/partials/preview',
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator('json', PreviewPartialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/assets/uploads', sValidator('json', AssetUploadRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/warehouses',
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/email_layouts/:email_layout_key/validate',
    sValidator('param', type({ email_layout_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator(
      'json',
      type({ email_layout: EmailLayoutRequestSchema }).describe(
        'Wraps the EmailLayoutRequest request under the email_layout key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/unarchive',
    sValidator('param', type({ reusable_request_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/members',
    sValidator(
      'query',
      type({
        'role?': 'string',
        'email?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:workflow_key/steps/:step_ref/preview_template',
    sValidator('param', type({ workflow_key: 'string', step_ref: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator('json', PreviewWorkflowTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/translations/:locale_code/validate',
    sValidator('param', type({ locale_code: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator(
      'json',
      type({ translation: TranslationRequestSchema }).describe(
        'Wraps the TranslationRequest request under the translation key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouse_syncs/:warehouse_sync_key/runs',
    sValidator('param', type({ warehouse_sync_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/v1/preference_categories/:name', sValidator('param', type({ name: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/v1/preference_categories/:name',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/branches/:branch_slug/rebase',
    sValidator('param', type({ branch_slug: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broadcasts',
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows',
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/discard',
    sValidator('param', type({ workflow_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/validate',
    sValidator('param', type({ guide_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator(
      'json',
      type({ guide: GuideRequestSchema }).describe(
        'Wraps the GuideRequest request under the guide key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/run',
    sValidator('param', type({ workflow_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator('json', RunWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/send',
    sValidator('param', type({ broadcast_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator('json', BroadcastSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/discard',
    sValidator('param', type({ guide_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/validate',
    sValidator('param', type({ broadcast_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator(
      'json',
      type({ broadcast: BroadcastRequestSchema }).describe(
        'Wraps the BroadcastRequest request under the broadcast key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/unarchive',
    sValidator('param', type({ guide_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/schemas/:item_type/validate',
    sValidator('param', type({ item_type: 'string' })),
    sValidator(
      'query',
      type({ 'collection?': 'string', 'environment?': 'string', 'branch?': 'string' }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_groups/:channel_group_key',
    sValidator('param', type({ channel_group_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/channel_groups/:channel_group_key',
    sValidator('param', type({ channel_group_key: 'string' })),
    sValidator(
      'json',
      type({ channel_group: ChannelGroupRequestSchema }).describe(
        'Wraps the ChannelGroupRequest request under the channel_group key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/channel_groups/:channel_group_key',
    sValidator('param', type({ channel_group_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/events',
    sValidator('param', type({ key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/validate',
    sValidator('param', type({ warehouse_sync_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    sValidator(
      'json',
      type({ warehouse_sync: WarehouseSyncRequestSchema }).describe(
        'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/source_providers', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/audiences/:audience_key/validate',
    sValidator('param', type({ audience_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator(
      'json',
      type({ audience: AudienceRequestSchema }).describe(
        'Wraps the AudienceRequest request under the audience key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/tags', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/preference_center/reset',
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api_keys/exchange',
    sValidator('query', type({ 'environment?': 'string', 'type?': "'secret' | 'public'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/webhooks/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'environment?': 'string' })),
    sValidator(
      'json',
      type({ webhook: WebhookRequestSchema }).describe(
        'Wraps the WebhookRequest request under the webhook key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouse_syncs/:warehouse_sync_key',
    sValidator('param', type({ warehouse_sync_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key',
    sValidator('param', type({ warehouse_sync_key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({ warehouse_sync: WarehouseSyncRequestSchema }).describe(
        'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/goals/:goal_key/clone',
    sValidator('param', type({ goal_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    sValidator(
      'json',
      type({ clone: CloneGoalRequestSchema }).describe(
        'Wraps the CloneGoalRequest request under the clone key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/activate',
    sValidator('param', type({ workflow_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    sValidator(
      'json',
      type({
        status: type('boolean').describe(
          'Whether to activate or deactivate the workflow. Set to `true` by default, which will activate the workflow.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/channels/:channel_key', sValidator('param', type({ channel_key: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/email_layouts',
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/source_providers/:key',
    sValidator('param', type({ key: 'string' })),
    sValidator(
      'query',
      type({
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'branding' | 'default_action_mappings' | 'example_payloads' | 'preprocessing_script' | 'static_fields'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches/:branch_slug',
    sValidator('param', type({ branch_slug: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_slug',
    sValidator('param', type({ branch_slug: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/branches/:branch_slug',
    sValidator('param', type({ branch_slug: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/logs',
    sValidator('param', type({ key: 'string' })),
    sValidator(
      'query',
      type({
        'environment?': 'string',
        'date?': 'string',
        'starting_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ending_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'event?': 'string',
        'id?': 'string',
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'actions'[]"),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals/:goal_key/attachments',
    sValidator('param', type({ goal_key: 'string' })),
    sValidator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
