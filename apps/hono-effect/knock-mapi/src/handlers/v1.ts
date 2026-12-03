import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
  .get(
    '/v1/variables/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/variables/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(VariableRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/variables/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/:workflow_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflow: WorkflowRequestSchema }).annotate({
          description: 'Wraps the WorkflowRequest request under the workflow key.',
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/commits/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/validate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partial: PartialRequestSchema }).annotate({
          description: 'Wraps the PartialRequest request under the partial key.',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('environment_settings'))),
            ),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PreviewEmailLayoutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/validate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflow: WorkflowRequestSchema }).annotate({
          description: 'Wraps the WorkflowRequest request under the workflow key.',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals/:goal_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ goal: GoalRequestSchema }).annotate({
          description: 'Wraps the GoalRequest request under the goal key.',
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/environments',
    sValidator('json', Schema.toStandardSchemaV1(CreateEnvironmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/assets/:asset_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ asset_id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assets',
    sValidator('json', Schema.toStandardSchemaV1(AssetCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broadcasts/:broadcast_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcast: BroadcastRequestSchema }).annotate({
          description: 'Wraps the BroadcastRequest request under the broadcast key.',
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/feedback',
    sValidator('json', Schema.toStandardSchemaV1(FeedbackRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates/preview',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PreviewTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/activate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GuideActivationParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audiences/:audience_key/discard',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ audience_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits/promote',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          to_environment: Schema.String,
          branch: Schema.optionalKey(Schema.String),
          resource_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'audience',
                'email_layout',
                'guide',
                'message_type',
                'partial',
                'reusable_request',
                'translation',
                'workflow',
              ]),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals([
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
              ),
            ]),
          ),
          resource_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/run',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/guides',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/headless_accounts',
    sValidator('json', Schema.toStandardSchemaV1(HeadlessAccountCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audiences',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/translations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale_code: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.Literals(['json', 'po'])),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/translations/:locale_code',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ locale_code: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          format: Schema.optionalKey(Schema.Literals(['json', 'po'])),
          namespace: Schema.optionalKey(Schema.String),
          tenant: Schema.optionalKey(Schema.String),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/translations/:locale_code',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ locale_code: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          namespace: Schema.String,
          tenant: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.Literals(['json', 'po'])),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ translation: TranslationRequestSchema }).annotate({
          description: 'Wraps the TranslationRequest request under the translation key.',
          jsonSchemaExamples: [
            { translation: { content: '{"hello":"Hello, world!"}', format: 'json' } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/unarchive',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key/validate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ goal: GoalRequestSchema }).annotate({
          description: 'Wraps the GoalRequest request under the goal key.',
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tag: TagRequestSchema }).annotate({
          description: 'Wraps the TagRequest request under the tag key.',
          jsonSchemaExamples: [
            { tag: { color: '#3B82F6', description: 'Billing-related workflows' } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/:key/rehearse',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SourceRehearseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/schemas',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          item_type: Schema.optionalKey(Schema.String),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_groups',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/partials/:partial_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ partial: PartialRequestSchema }).annotate({
          description: 'Wraps the PartialRequest request under the partial key.',
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/variables',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          type: Schema.optionalKey(Schema.Literals(['public', 'secret'])),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/guides/:guide_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ guide: GuideRequestSchema }).annotate({
          description: 'Wraps the GuideRequest request under the guide key.',
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/sources/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ source: SourceRequestSchema }).annotate({
          description: 'Wraps the SourceRequest request under the source key.',
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/validate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ reusable_request: ReusableRequestRequestSchema }).annotate({
          description: 'Wraps the ReusableRequestRequest request under the reusable_request key.',
          jsonSchemaExamples: [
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
  .put(
    '/v1/commits/:id/promote',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/headless_accounts/status', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/message_types/:message_type_key/validate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_type_key: Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ message_type: MessageTypeRequestSchema }).annotate({
          description: 'Wraps the MessageTypeRequest request under the message_type key.',
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channels',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('environment_settings'))),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environment_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['staging'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateEnvironmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environments/:environment_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['staging'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/partials',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_providers/:provider_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ provider_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WarehouseSyncSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/message_types/:message_type_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_type_key: Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_type_key: Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ message_type: MessageTypeRequestSchema }).annotate({
          description: 'Wraps the MessageTypeRequest request under the message_type key.',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/members/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audiences/:audience_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ audience_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audiences/:audience_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ audience_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ audience: AudienceRequestSchema }).annotate({
          description: 'Wraps the AudienceRequest request under the audience key.',
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ audience_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          event_type: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook: WebhookRequestSchema }).annotate({
          description: 'Wraps the WebhookRequest request under the webhook key.',
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preference_center',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/preference_center',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config: Schema.Struct({}).annotate({
            description: 'The preference center configuration document.',
          }),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the preference center is enabled for recipients.',
            }),
          ),
        }).annotate({
          description: 'A preference center configuration payload.',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/commits',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          promoted: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          resource_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'audience',
                'email_layout',
                'guide',
                'message_type',
                'partial',
                'reusable_request',
                'translation',
                'workflow',
              ]),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals([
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
              ),
            ]),
          ),
          resource_id: Schema.optionalKey(Schema.String),
          promote_group_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          promoted_from_environment: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          resource_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
                'audience',
                'email_layout',
                'guide',
                'message_type',
                'partial',
                'reusable_request',
                'translation',
                'workflow',
              ]),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals([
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
              ),
            ]),
          ),
          resource_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/headless_accounts/claim',
    sValidator('json', Schema.toStandardSchemaV1(HeadlessAccountClaimRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouses/:warehouse_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ warehouse_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/billing/summary', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/warehouse_syncs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/schemas/:item_type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ item_type: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(Schema.String),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/schemas/:item_type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ item_type: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(Schema.String),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reusable_requests',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['production'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environment_slug/defaults',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment_slug: Schema.String.annotate({ jsonSchemaExamples: ['production'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpsertEnvironmentDefaultsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/unarchive',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ partial_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reusable_requests/:reusable_request_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ reusable_request: ReusableRequestRequestSchema }).annotate({
          description: 'Wraps the ReusableRequestRequest request under the reusable_request key.',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/preference_categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/audit_logs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          action: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String)),
              ),
            ]),
          ),
          actor_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isUUID()),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
              ),
            ]),
          ),
          resource_type: Schema.optionalKey(
            Schema.Union([
              Schema.Literals([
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
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.Literals([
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
              ),
            ]),
          ),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/email_layouts/:email_layout_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ email_layout_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/email_layouts/:email_layout_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ email_layout_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
          allow_empty: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ email_layout: EmailLayoutRequestSchema }).annotate({
          description: 'Wraps the EmailLayoutRequest request under the email_layout key.',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          goal_key: Schema.String,
          resource_type: Schema.Literals(['workflow', 'guide', 'broadcast']),
          resource_key: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ attachment: GoalAttachmentRequestSchema }).annotate({
          description: 'Wraps the GoalAttachmentRequest request under the attachment key.',
          jsonSchemaExamples: [{ attachment: { attribution_window_days: 7 } }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/goals/:goal_key/attachments/:resource_type/:resource_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          goal_key: Schema.String,
          resource_type: Schema.Literals(['workflow', 'guide', 'broadcast']),
          resource_key: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/run',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BroadcastRunRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/partials/preview',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PreviewPartialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assets/uploads',
    sValidator('json', Schema.toStandardSchemaV1(AssetUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouses',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/email_layouts/:email_layout_key/validate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ email_layout_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ email_layout: EmailLayoutRequestSchema }).annotate({
          description: 'Wraps the EmailLayoutRequest request under the email_layout key.',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reusable_request_key: Schema.String.annotate({ jsonSchemaExamples: ['fetch-user'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/members',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:workflow_key/steps/:step_ref/preview_template',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflow_key: Schema.String, step_ref: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PreviewWorkflowTemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/translations/:locale_code/validate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ locale_code: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ translation: TranslationRequestSchema }).annotate({
          description: 'Wraps the TranslationRequest request under the translation key.',
          jsonSchemaExamples: [
            { translation: { content: '{"hello":"Hello, world!"}', format: 'json' } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouse_syncs/:warehouse_sync_key/runs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/preference_categories/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/preference_categories/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/branches/:branch_slug/rebase',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch_slug: Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broadcasts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/discard',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/validate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ guide: GuideRequestSchema }).annotate({
          description: 'Wraps the GuideRequest request under the guide key.',
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RunWorkflowRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/send',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BroadcastSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/discard',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/validate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ broadcast_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ broadcast: BroadcastRequestSchema }).annotate({
          description: 'Wraps the BroadcastRequest request under the broadcast key.',
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ guide_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/schemas/:item_type/validate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ item_type: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(Schema.String),
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_groups/:channel_group_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ channel_group_key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/channel_groups/:channel_group_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ channel_group_key: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ channel_group: ChannelGroupRequestSchema }).annotate({
          description: 'Wraps the ChannelGroupRequest request under the channel_group key.',
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ channel_group_key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/events',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/validate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ warehouse_sync: WarehouseSyncRequestSchema }).annotate({
          description: 'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ audience_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ audience: AudienceRequestSchema }).annotate({
          description: 'Wraps the AudienceRequest request under the audience key.',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api_keys/exchange',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          type: Schema.Literals(['secret', 'public']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('secret')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/webhooks/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ webhook: WebhookRequestSchema }).annotate({
          description: 'Wraps the WebhookRequest request under the webhook key.',
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouse_syncs/:warehouse_sync_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ warehouse_sync_key: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          commit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          commit_message: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ warehouse_sync: WarehouseSyncRequestSchema }).annotate({
          description: 'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ clone: CloneGoalRequestSchema }).annotate({
          description: 'Wraps the CloneGoalRequest request under the clone key.',
          jsonSchemaExamples: [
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ workflow_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Boolean.annotate({
            description:
              'Whether to activate or deactivate the workflow. Set to `true` by default, which will activate the workflow.',
            jsonSchemaExamples: [true],
          }),
        }).annotate({ jsonSchemaExamples: [{ status: true }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channels/:channel_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ channel_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/email_layouts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
          ),
          annotate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          hide_uncommitted_changes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/source_providers/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'branding',
                    'default_action_mappings',
                    'example_payloads',
                    'preprocessing_script',
                    'static_fields',
                  ]),
                ),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch_slug: Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch_slug: Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/branches/:branch_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch_slug: Schema.String.annotate({ jsonSchemaExamples: ['feature-branch'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/logs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
          date: Schema.optionalKey(Schema.String),
          starting_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ending_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          event: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('actions'))),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals/:goal_key/attachments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ goal_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['development'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
