import { t, type UnwrapSchema } from 'elysia'
import {
  AssetSchema,
  AudienceSchema,
  AudienceRequestSchema,
  AuditLogSchema,
  BranchSchema,
  BroadcastSchema,
  BroadcastRequestSchema,
  ChannelSchema,
  ChannelGroupSchema,
  ChannelGroupRequestSchema,
  CloneGoalRequestSchema,
  CommitSchema,
  EmailLayoutSchema,
  EmailLayoutRequestSchema,
  EnvironmentSchema,
  FeedbackSchema,
  GoalSchema,
  GoalAttachmentRequestSchema,
  GoalRequestSchema,
  GoalResourceAttachmentSchema,
  GuideSchema,
  GuideRequestSchema,
  ItemSchemaSchema,
  MemberSchema,
  MessageTypeSchema,
  MessageTypeRequestSchema,
  PageInfoSchema,
  PartialSchema,
  PartialRequestSchema,
  PreferenceCategorySchema,
  PromoteGroupSchema,
  ReusableRequestSchema,
  ReusableRequestRequestSchema,
  SourceSchema,
  SourceRequestSchema,
  TagSchema,
  TagRequestSchema,
  TranslationSchema,
  TranslationRequestSchema,
  VariableSchema,
  WarehouseSchema,
  WarehouseSyncSchema,
  WarehouseSyncRequestSchema,
  WarehouseSyncRunSchema,
  WebhookSchema,
  WebhookRequestSchema,
  WorkflowSchema,
  WorkflowRequestSchema,
} from '../../components/schemas'

export const V1Model = {
  getVariableParams: t.Object({ key: t.String() }),
  upsertVariableParams: t.Object({ key: t.String() }),
  deleteVariableParams: t.Object({ key: t.String() }),
  deleteVariableQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  listGoalsQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    annotate: t.Optional(t.Boolean()),
  }),
  listGoalsResponse200: t.Object(
    {
      entries: t.Array(GoalSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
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
            created_at: '2024-06-01T00:00:00Z',
            description: 'Tracks when a trial user converts to paid',
            environment: 'development',
            key: 'trial-conversion',
            name: 'Trial Conversion',
            sha: 'abc123def456',
            updated_at: '2024-06-01T00:00:00Z',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedGoalResponse',
      description: 'A paginated list of Goal. Contains a list of entries and page information.',
    },
  ),
  getWorkflowParams: t.Object({ workflow_key: t.String() }),
  getWorkflowQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
  }),
  upsertWorkflowParams: t.Object({ workflow_key: t.String() }),
  upsertWorkflowQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    force: t.Optional(t.Boolean()),
    commit: t.Optional(t.Boolean()),
    commit_message: t.Optional(t.String()),
    allow_empty: t.Optional(t.Boolean()),
  }),
  upsertWorkflowBody: t.Object(
    { workflow: WorkflowRequestSchema },
    {
      example: {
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
            { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
          ],
        },
      },
      title: 'WrappedWorkflowRequestRequest',
      description: 'Wraps the WorkflowRequest request under the workflow key.',
    },
  ),
  upsertWorkflowResponse200: t.Object(
    { workflow: WorkflowSchema },
    {
      example: {
        workflow: {
          active: false,
          categories: ['marketing', 'black-friday'],
          conditions: {
            all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
          },
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'This is a dummy workflow for demo purposes.',
          environment: 'development',
          key: 'december-16-demo',
          name: 'december-16-demo',
          settings: { override_preferences: true },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          steps: [
            {
              channel_key: 'in-app-feed',
              channel_type: 'in_app_feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ data.onboarding_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
              },
              type: 'channel',
            },
            { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
            {
              channel_key: 'postmark',
              channel_type: 'email',
              ref: 'email_1',
              template: {
                html_body:
                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                settings: { layout_key: 'default' },
                subject: 'Welcome to {{ vars.app_name }}!',
              },
              type: 'channel',
            },
          ],
          tags: ['onboarding', 'growth'],
          trigger_data_json_schema: {
            properties: { onboarding_url: { type: 'string' } },
            required: ['onboarding_url'],
            type: 'object',
          },
          trigger_events: [
            { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
          ],
          trigger_frequency: 'every_trigger',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
      title: 'WrappedWorkflowResponse',
      description: 'Wraps the Workflow response under the `workflow` key.',
    },
  ),
  archiveWorkflowParams: t.Object({ workflow_key: t.String() }),
  archiveWorkflowQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  archiveWorkflowResponse200: t.Object(
    {
      result: t.String({ example: 'success', description: 'The result of the archive operation.' }),
      workflow: WorkflowSchema,
    },
    {
      example: {
        result: 'success',
        workflow: {
          active: false,
          categories: ['marketing', 'black-friday'],
          conditions: {
            all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
          },
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'This is a dummy workflow for demo purposes.',
          environment: 'development',
          key: 'december-16-demo',
          name: 'december-16-demo',
          settings: { override_preferences: true },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          steps: [
            {
              channel_key: 'in-app-feed',
              channel_type: 'in_app_feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ data.onboarding_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
              },
              type: 'channel',
            },
            { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
            {
              channel_key: 'postmark',
              channel_type: 'email',
              ref: 'email_1',
              template: {
                html_body:
                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                settings: { layout_key: 'default' },
                subject: 'Welcome to {{ vars.app_name }}!',
              },
              type: 'channel',
            },
          ],
          tags: ['onboarding', 'growth'],
          trigger_data_json_schema: {
            properties: { onboarding_url: { type: 'string' } },
            required: ['onboarding_url'],
            type: 'object',
          },
          trigger_events: [
            { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
          ],
          trigger_frequency: 'every_trigger',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
      title: 'ArchiveWorkflowResponse',
      description: 'The response from archiving a workflow.',
    },
  ),
  getCommitParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getSourceStatusParams: t.Object({ key: t.String() }),
  getSourceStatusQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  validatePartialParams: t.Object({ partial_key: t.String() }),
  validatePartialQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  validatePartialBody: t.Object(
    { partial: PartialRequestSchema },
    {
      example: {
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
      title: 'WrappedPartialRequestRequest',
      description: 'Wraps the PartialRequest request under the partial key.',
    },
  ),
  validatePartialResponse200: t.Object(
    { partial: PartialSchema },
    {
      example: {
        partial: {
          content: '<p>Hello, world!</p>',
          description: 'This is a test partial',
          environment: 'development',
          icon_name: 'icon-name',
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
          inserted_at: '2021-01-01T00:00:00Z',
          key: 'my-partial',
          name: 'My Partial',
          type: 'html',
          updated_at: '2021-01-01T00:00:00Z',
          valid: true,
          visual_block_enabled: true,
        },
      },
      title: 'WrappedPartialResponse',
      description: 'Wraps the Partial response under the `partial` key.',
    },
  ),
  listSourcesQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    include: t.Optional(t.Array(t.Literal('environment_settings'))),
    annotate: t.Optional(t.Boolean()),
  }),
  previewEmailLayoutQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  validateWorkflowParams: t.Object({ workflow_key: t.String() }),
  validateWorkflowQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  validateWorkflowBody: t.Object(
    { workflow: WorkflowRequestSchema },
    {
      example: {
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
            { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
          ],
        },
      },
      title: 'WrappedWorkflowRequestRequest',
      description: 'Wraps the WorkflowRequest request under the workflow key.',
    },
  ),
  validateWorkflowResponse200: t.Object(
    { workflow: WorkflowSchema },
    {
      example: {
        workflow: {
          active: false,
          categories: ['marketing', 'black-friday'],
          conditions: {
            all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
          },
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'This is a dummy workflow for demo purposes.',
          environment: 'development',
          key: 'december-16-demo',
          name: 'december-16-demo',
          settings: { override_preferences: true },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          steps: [
            {
              channel_key: 'in-app-feed',
              channel_type: 'in_app_feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ data.onboarding_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
              },
              type: 'channel',
            },
            { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
            {
              channel_key: 'postmark',
              channel_type: 'email',
              ref: 'email_1',
              template: {
                html_body:
                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                settings: { layout_key: 'default' },
                subject: 'Welcome to {{ vars.app_name }}!',
              },
              type: 'channel',
            },
          ],
          tags: ['onboarding', 'growth'],
          trigger_data_json_schema: {
            properties: { onboarding_url: { type: 'string' } },
            required: ['onboarding_url'],
            type: 'object',
          },
          trigger_events: [
            { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
          ],
          trigger_frequency: 'every_trigger',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
      title: 'WrappedWorkflowResponse',
      description: 'Wraps the Workflow response under the `workflow` key.',
    },
  ),
  listMessageTypesQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listMessageTypesResponse200: t.Object(
    {
      entries: t.Array(MessageTypeSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            archived_at: null,
            created_at: '2021-01-01T00:00:00Z',
            deleted_at: null,
            description: 'Email message type',
            environment: 'development',
            icon_name: 'email',
            key: 'email',
            name: 'Email',
            owner: 'user',
            preview: '<div>Hello, world!</div>',
            semver: '1.0.0',
            sha: '1234567890',
            updated_at: '2021-01-01T00:00:00Z',
            valid: true,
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
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedMessageTypeResponse',
      description:
        'A paginated list of MessageType. Contains a list of entries and page information.',
    },
  ),
  getGoalParams: t.Object({ goal_key: t.String() }),
  getGoalQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
  }),
  upsertGoalParams: t.Object({ goal_key: t.String() }),
  upsertGoalQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    annotate: t.Optional(t.Boolean()),
  }),
  upsertGoalBody: t.Object(
    { goal: GoalRequestSchema },
    {
      example: {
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
      title: 'WrappedGoalRequestRequest',
      description: 'Wraps the GoalRequest request under the goal key.',
    },
  ),
  upsertGoalResponse200: t.Object(
    { goal: GoalSchema },
    {
      example: {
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
          created_at: '2024-06-01T00:00:00Z',
          description: 'Tracks when a trial user converts to paid',
          environment: 'development',
          key: 'trial-conversion',
          name: 'Trial Conversion',
          sha: 'abc123def456',
          updated_at: '2024-06-01T00:00:00Z',
        },
      },
      title: 'WrappedGoalResponse',
      description: 'Wraps the Goal response under the `goal` key.',
    },
  ),
  archiveGoalParams: t.Object({ goal_key: t.String() }),
  archiveGoalQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  archiveGoalResponse200: t.Object(
    {
      result: t.String({ example: 'success', description: 'The result of the archive operation.' }),
    },
    {
      example: { result: 'success' },
      title: 'ArchiveGoalResponse',
      description: 'The response from archiving a goal.',
    },
  ),
  listEnvironmentsQuery: t.Object({
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listEnvironmentsResponse200: t.Object(
    {
      entries: t.Array(EnvironmentSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            created_at: '2022-10-31T19:59:03Z',
            deleted_at: null,
            hide_pii_data: false,
            label_color: '#000000',
            last_commit_at: '2022-10-31T19:59:03Z',
            name: 'Development',
            order: 0,
            owner: 'system',
            slug: 'development',
            updated_at: '2022-10-31T19:59:03Z',
            visibility: 'visible',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedEnvironmentResponse',
      description:
        'A paginated list of Environment. Contains a list of entries and page information.',
    },
  ),
  archiveAssetParams: t.Object({ asset_id: t.String({ format: 'uuid' }) }),
  archiveAssetResponse200: t.Object(
    {
      result: t.String({ example: 'success', description: 'The result of the archive operation.' }),
    },
    {
      example: { result: 'success' },
      title: 'ArchiveAssetResponse',
      description: 'The response from archiving an asset.',
    },
  ),
  listAssetsQuery: t.Object({
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listAssetsResponse200: t.Object(
    {
      entries: t.Array(AssetSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            asset_type: 'library_asset',
            created_at: '2021-01-01T00:00:00Z',
            filename: 'logo.png',
            id: '018f02cd-9230-71d2-8f70-b40e5e2a4f6d',
            mime_type: 'image/png',
            updated_at: '2021-01-01T00:00:00Z',
            url: 'https://assets.example.com/acc_123/proj_123/asset.png',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedAssetResponse',
      description: 'A paginated list of Asset. Contains a list of entries and page information.',
    },
  ),
  getBroadcastParams: t.Object({ broadcast_key: t.String() }),
  getBroadcastQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
  }),
  upsertBroadcastParams: t.Object({ broadcast_key: t.String() }),
  upsertBroadcastQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
  }),
  upsertBroadcastBody: t.Object(
    { broadcast: BroadcastRequestSchema },
    {
      example: {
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
      title: 'WrappedBroadcastRequestRequest',
      description: 'Wraps the BroadcastRequest request under the broadcast key.',
    },
  ),
  upsertBroadcastResponse200: t.Object(
    { broadcast: BroadcastSchema },
    {
      example: {
        broadcast: {
          categories: ['marketing', 'promotions'],
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'Holiday promotion broadcast for December',
          environment: 'development',
          key: 'december-promotion',
          name: 'December Promotion',
          scheduled_at: null,
          sent_at: null,
          settings: { is_commercial: true, override_preferences: false },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          status: 'draft',
          steps: [
            {
              channel_key: 'in-app-feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ vars.app_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**',
              },
              type: 'channel',
            },
          ],
          tags: ['in-review'],
          target_audience_key: 'premium-users',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
      title: 'WrappedBroadcastResponse',
      description: 'Wraps the Broadcast response under the `broadcast` key.',
    },
  ),
  archiveBroadcastParams: t.Object({ broadcast_key: t.String() }),
  archiveBroadcastQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  archiveBroadcastResponse200: t.Object(
    {
      result: t.String({ example: 'success', description: 'The result of the archive operation.' }),
    },
    {
      example: { result: 'success' },
      title: 'ArchiveBroadcastResponse',
      description: 'The response from archiving a broadcast.',
    },
  ),
  createFeedbackResponse201: t.Object(
    { feedback: FeedbackSchema },
    {
      example: {
        feedback: {
          created_at: '2021-01-01T00:00:00Z',
          id: '2f9a3b8e-6d1c-4c55-9b6e-0a7f3f2d1c84',
        },
      },
      title: 'WrappedFeedbackResponse',
      description: 'Wraps the Feedback response under the `feedback` key.',
    },
  ),
  previewTemplateQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  activateGuideParams: t.Object({ guide_key: t.String() }),
  activateGuideQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  activateGuideResponse200: t.Object(
    { guide: GuideSchema },
    {
      example: {
        guide: {
          activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
          active: true,
          archived_at: null,
          channel_key: 'in-app-guide',
          created_at: '2024-01-01T00:00:00Z',
          description: 'A guide to help users get started with the application',
          environment: 'development',
          key: 'getting-started',
          name: 'Getting Started Guide',
          semver: '0.0.1',
          sha: '1234567890',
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
          tags: ['onboarding', 'growth'],
          target_audience_key: null,
          target_property_conditions: {
            all: [
              { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
            ],
          },
          type: 'banner',
          updated_at: '2024-01-01T00:00:00Z',
          valid: true,
        },
      },
      title: 'WrappedGuideResponse',
      description: 'Wraps the Guide response under the `guide` key.',
    },
  ),
  discardAudienceChangesParams: t.Object({ audience_key: t.String() }),
  discardAudienceChangesQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
  }),
  discardAudienceChangesResponse200: t.Object(
    { audience: AudienceSchema },
    {
      example: {
        audience: {
          created_at: '2024-01-15T10:30:00Z',
          description: 'Customers who signed up in the last 30 days.',
          environment: 'development',
          key: 'new-customers',
          name: 'New customers',
          segments: [
            {
              conditions: [
                {
                  argument: '30_days_ago',
                  operator: 'greater_than',
                  property: 'recipient.created_at',
                },
              ],
            },
          ],
          sha: 'a1b2c3d4e5f6',
          type: 'dynamic',
          updated_at: '2024-06-20T14:45:00Z',
        },
      },
      title: 'WrappedAudienceResponse',
      description: 'Wraps the Audience response under the `audience` key.',
    },
  ),
  promoteAllCommitsQuery: t.Object({
    to_environment: t.String(),
    branch: t.Optional(t.String()),
    resource_type: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'audience',
            'email_layout',
            'guide',
            'message_type',
            'partial',
            'reusable_request',
            'translation',
            'workflow',
          ],
          { default: undefined },
        ),
        t.Array(
          t.UnionEnum(
            [
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ],
            { default: undefined },
          ),
        ),
      ]),
    ),
    resource_id: t.Optional(t.String()),
  }),
  promoteAllCommitsResponse200: t.Object(
    {
      promote_group: t.Union([PromoteGroupSchema, t.Null()]),
      result: t.String({ example: 'success', description: 'The result of the promote operation.' }),
    },
    {
      example: {
        promote_group: {
          actor: { email: 'john.doe@example.com', name: 'John Doe' },
          commit_count: 3,
          created_at: '2021-01-01T00:00:00Z',
          id: '6f1b1c3e-3c1f-4b1d-8f0e-5f6d9d6a2c11',
          source: 'development',
          source_type: 'environment',
          to_environment: 'production',
        },
        result: 'success',
      },
      title: 'PromoteAllResponse',
      description: 'The response from promoting all changes.',
    },
  ),
  runWarehouseSyncParams: t.Object({ warehouse_sync_key: t.String() }),
  runWarehouseSyncQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
  }),
  runWarehouseSyncResponse200: t.Object(
    { warehouse_sync: WarehouseSyncSchema },
    {
      example: {
        warehouse_sync: {
          change_tracking: { last_modified_column: 'updated_at' },
          created_at: '2026-10-01T12:00:00Z',
          description: 'Syncs users from the analytics warehouse',
          enabled: true,
          environment: 'development',
          frequency_minutes: 60,
          has_unpublished_changes: false,
          key: 'users',
          last_failure: null,
          last_published_at: '2026-11-01T12:00:00Z',
          mappings: [
            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
            { on_null: 'preserve', source_column: 'name', target_field: 'name' },
          ],
          name: 'Users',
          primary_key_column: 'id',
          publish_error: null,
          sha: 'abc123def456',
          source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
          status: 'live',
          target: null,
          target_type: 'user',
          updated_at: '2026-11-01T12:00:00Z',
          version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
          warehouse_key: 'analytics',
        },
      },
      title: 'WrappedWarehouseSyncResponse',
      description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
    },
  ),
  listGuidesQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listGuidesResponse200: t.Object(
    {
      entries: t.Array(GuideSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
            active: true,
            archived_at: null,
            channel_key: 'in-app-guide',
            created_at: '2024-01-01T00:00:00Z',
            description: 'A guide to help users get started with the application',
            environment: 'development',
            key: 'getting-started',
            name: 'Getting Started Guide',
            semver: '0.0.1',
            sha: '1234567890',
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
            tags: ['onboarding', 'growth'],
            target_audience_key: null,
            target_property_conditions: {
              all: [
                { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
              ],
            },
            type: 'banner',
            updated_at: '2024-01-01T00:00:00Z',
            valid: true,
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedGuideResponse',
      description: 'A paginated list of Guide. Contains a list of entries and page information.',
    },
  ),
  createHeadlessAccountResponse400: t.Object(
    {},
    {
      description:
        'Returned when a proof-of-work solution is required and is missing, wrong, expired or already used. The `challenge` field has a new challenge to solve.',
    },
  ),
  createHeadlessAccountResponse403: t.Object(
    {},
    { description: 'Returned when the request carries an Origin header, which browsers add.' },
  ),
  createHeadlessAccountResponse429: t.Object(
    {},
    {
      description:
        'Returned when too many accounts were created from this address or overall, or too many are waiting to be claimed. The Retry-After header says when to try again.',
    },
  ),
  createHeadlessAccountResponse500: t.Object(
    {},
    { description: 'Returned when the account could not be created. Try again later.' },
  ),
  createHeadlessAccountResponse503: t.Object(
    {},
    {
      description:
        'Returned when headless accounts are turned off or briefly unavailable. The Retry-After header says when to try again.',
    },
  ),
  listAudiencesQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
  }),
  listAudiencesResponse200: t.Object(
    {
      entries: t.Array(AudienceSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            created_at: '2024-01-15T10:30:00Z',
            description: 'Customers who signed up in the last 30 days.',
            environment: 'development',
            key: 'new-customers',
            name: 'New customers',
            segments: [
              {
                conditions: [
                  {
                    argument: '30_days_ago',
                    operator: 'greater_than',
                    property: 'recipient.created_at',
                  },
                ],
              },
            ],
            sha: 'a1b2c3d4e5f6',
            type: 'dynamic',
            updated_at: '2024-06-20T14:45:00Z',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedAudienceResponse',
      description: 'A paginated list of Audience. Contains a list of entries and page information.',
    },
  ),
  createHeadlessAccountChallengeResponse403: t.Object(
    {},
    { description: 'Returned when the request carries an Origin header, which browsers add.' },
  ),
  createHeadlessAccountChallengeResponse429: t.Object(
    {},
    {
      description:
        'Returned when too many challenges were requested from this address. The Retry-After header says when to try again.',
    },
  ),
  createHeadlessAccountChallengeResponse503: t.Object(
    {},
    {
      description:
        'Returned when headless accounts are turned off. The Retry-After header says when to try again.',
    },
  ),
  discardReusableRequestChangesParams: t.Object({
    reusable_request_key: t.String({ example: 'fetch-user' }),
  }),
  discardReusableRequestChangesQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  discardReusableRequestChangesResponse200: t.Object(
    { reusable_request: ReusableRequestSchema },
    {
      example: {
        reusable_request: {
          created_at: '2021-01-01T00:00:00Z',
          description: 'Loads a user from the API.',
          environment: 'development',
          key: 'fetch-user',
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
          sha: 'abc123',
          type: 'http_fetch',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
      title: 'WrappedReusableRequestResponse',
      description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
    },
  ),
  listTranslationsQuery: t.Object({
    locale_code: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    tenant: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['json', 'po'], { default: undefined })),
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listTranslationsResponse200: t.Object(
    {
      entries: t.Array(TranslationSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            content: '{"hello":"Hello, world!"}',
            format: 'json',
            inserted_at: '2021-01-01T00:00:00Z',
            locale_code: 'en',
            namespace: 'my_app',
            updated_at: '2021-01-01T00:00:00Z',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedTranslationResponse',
      description:
        'A paginated list of Translation. Contains a list of entries and page information.',
    },
  ),
  getTranslationParams: t.Object({ locale_code: t.String() }),
  getTranslationQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    format: t.Optional(t.UnionEnum(['json', 'po'], { default: undefined })),
    namespace: t.Optional(t.String()),
    tenant: t.Optional(t.String()),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
  }),
  getTranslationResponse200: t.Object(
    { translation: TranslationSchema },
    {
      example: {
        translation: {
          content: '{"hello":"Hello, world!"}',
          format: 'json',
          inserted_at: '2021-01-01T00:00:00Z',
          locale_code: 'en',
          namespace: 'my_app',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
      title: 'WrappedTranslationResponse',
      description: 'Wraps the Translation response under the `translation` key.',
    },
  ),
  upsertTranslationParams: t.Object({ locale_code: t.String() }),
  upsertTranslationQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    namespace: t.String(),
    tenant: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['json', 'po'], { default: undefined })),
    annotate: t.Optional(t.Boolean()),
    force: t.Optional(t.Boolean()),
    commit: t.Optional(t.Boolean()),
    commit_message: t.Optional(t.String()),
    allow_empty: t.Optional(t.Boolean()),
  }),
  upsertTranslationBody: t.Object(
    { translation: TranslationRequestSchema },
    {
      example: { translation: { content: '{"hello":"Hello, world!"}', format: 'json' } },
      title: 'WrappedTranslationRequestRequest',
      description: 'Wraps the TranslationRequest request under the translation key.',
    },
  ),
  upsertTranslationResponse200: t.Object(
    { translation: TranslationSchema },
    {
      example: {
        translation: {
          content: '{"hello":"Hello, world!"}',
          format: 'json',
          inserted_at: '2021-01-01T00:00:00Z',
          locale_code: 'en',
          namespace: 'my_app',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
      title: 'WrappedTranslationResponse',
      description: 'Wraps the Translation response under the `translation` key.',
    },
  ),
  unarchiveBroadcastParams: t.Object({ broadcast_key: t.String() }),
  unarchiveBroadcastQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  unarchiveBroadcastResponse200: t.Object(
    { broadcast: BroadcastSchema },
    {
      example: {
        broadcast: {
          categories: ['marketing', 'promotions'],
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'Holiday promotion broadcast for December',
          environment: 'development',
          key: 'december-promotion',
          name: 'December Promotion',
          scheduled_at: null,
          sent_at: null,
          settings: { is_commercial: true, override_preferences: false },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          status: 'draft',
          steps: [
            {
              channel_key: 'in-app-feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ vars.app_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**',
              },
              type: 'channel',
            },
          ],
          tags: ['in-review'],
          target_audience_key: 'premium-users',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
      title: 'WrappedBroadcastResponse',
      description: 'Wraps the Broadcast response under the `broadcast` key.',
    },
  ),
  validateGoalParams: t.Object({ goal_key: t.String() }),
  validateGoalQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  validateGoalBody: t.Object(
    { goal: GoalRequestSchema },
    {
      example: {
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
      title: 'WrappedGoalRequestRequest',
      description: 'Wraps the GoalRequest request under the goal key.',
    },
  ),
  validateGoalResponse200: t.Object(
    { goal: GoalSchema },
    {
      example: {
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
          created_at: '2024-06-01T00:00:00Z',
          description: 'Tracks when a trial user converts to paid',
          environment: 'development',
          key: 'trial-conversion',
          name: 'Trial Conversion',
          sha: 'abc123def456',
          updated_at: '2024-06-01T00:00:00Z',
        },
      },
      title: 'WrappedGoalResponse',
      description: 'Wraps the Goal response under the `goal` key.',
    },
  ),
  upsertTagParams: t.Object({ name: t.String() }),
  upsertTagBody: t.Object(
    { tag: TagRequestSchema },
    {
      example: { tag: { color: '#3B82F6', description: 'Billing-related workflows' } },
      title: 'WrappedTagRequestRequest',
      description: 'Wraps the TagRequest request under the tag key.',
    },
  ),
  upsertTagResponse200: t.Object(
    { tag: TagSchema },
    {
      example: {
        tag: {
          color: '#3B82F6',
          created_at: '2021-01-01T00:00:00Z',
          description: 'Billing-related workflows',
          name: 'billing',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
      title: 'WrappedTagResponse',
      description: 'Wraps the Tag response under the `tag` key.',
    },
  ),
  deleteTagParams: t.Object({ name: t.String() }),
  rehearseSourceParams: t.Object({ key: t.String() }),
  rehearseSourceQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  listSchemasQuery: t.Object({
    item_type: t.Optional(t.String()),
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  listSchemasResponse200: t.Object(
    {
      entries: t.Array(ItemSchemaSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            item_id: 'accounts',
            item_type: 'object',
            properties: [
              {
                description: "The user's current billing plan.",
                item_type: null,
                key: 'plan',
                preview_text: 'Enterprise',
                type: 'string',
                visible: true,
              },
            ],
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedItemSchemaResponse',
      description:
        'A paginated list of ItemSchema. Contains a list of entries and page information.',
    },
  ),
  listChannelGroupsQuery: t.Object({
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listChannelGroupsResponse200: t.Object(
    {
      entries: t.Array(ChannelGroupSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            channel_rules: [
              {
                channel: {
                  archived_at: null,
                  created_at: '2021-01-01T00:00:00Z',
                  custom_icon_url: null,
                  id: '01234567-89ab-cdef-0123-456789abcdef',
                  key: 'my-sendgrid-channel',
                  name: 'My Sendgrid Channel',
                  provider: 'sendgrid',
                  type: 'email',
                  updated_at: '2021-01-01T00:00:00Z',
                  visible_in: ['workflow', 'broadcast'],
                },
                created_at: '2021-01-01T00:00:00Z',
                index: 0,
                rule_type: 'always',
                updated_at: '2021-01-01T00:00:00Z',
              },
            ],
            channel_type: 'push',
            created_at: '2021-01-01T00:00:00Z',
            key: 'push-group',
            name: 'Push Notification Group',
            operator: 'any',
            source: 'user',
            updated_at: '2021-01-01T00:00:00Z',
            visible_in: ['workflow', 'broadcast'],
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedChannelGroupResponse',
      description:
        'A paginated list of ChannelGroup. Contains a list of entries and page information.',
    },
  ),
  getPartialParams: t.Object({ partial_key: t.String() }),
  getPartialQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
  }),
  upsertPartialParams: t.Object({ partial_key: t.String() }),
  upsertPartialQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    force: t.Optional(t.Boolean()),
    commit: t.Optional(t.Boolean()),
    commit_message: t.Optional(t.String()),
    allow_empty: t.Optional(t.Boolean()),
  }),
  upsertPartialBody: t.Object(
    { partial: PartialRequestSchema },
    {
      example: {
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
      title: 'WrappedPartialRequestRequest',
      description: 'Wraps the PartialRequest request under the partial key.',
    },
  ),
  upsertPartialResponse200: t.Object(
    { partial: PartialSchema },
    {
      example: {
        partial: {
          content: '<p>Hello, world!</p>',
          description: 'This is a test partial',
          environment: 'development',
          icon_name: 'icon-name',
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
          inserted_at: '2021-01-01T00:00:00Z',
          key: 'my-partial',
          name: 'My Partial',
          type: 'html',
          updated_at: '2021-01-01T00:00:00Z',
          valid: true,
          visual_block_enabled: true,
        },
      },
      title: 'WrappedPartialResponse',
      description: 'Wraps the Partial response under the `partial` key.',
    },
  ),
  archivePartialParams: t.Object({ partial_key: t.String() }),
  archivePartialQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  archivePartialResponse200: t.Object(
    {
      result: t.String({ example: 'success', description: 'The result of the archive operation.' }),
    },
    {
      example: { result: 'success' },
      title: 'ArchivePartialResponse',
      description: 'The response from archiving a partial.',
    },
  ),
  listVariablesQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    type: t.Optional(t.UnionEnum(['public', 'secret'], { default: undefined })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listVariablesResponse200: t.Object(
    {
      entries: t.Array(VariableSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            description: 'This is a description of my variable.',
            environment_values: { development: 'dev_value', production: 'prod_value' },
            inserted_at: '2021-01-01T00:00:00Z',
            key: 'my_variable',
            type: 'public',
            updated_at: '2021-01-01T00:00:00Z',
            value: 'my_value',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedVariableResponse',
      description: 'A paginated list of Variable. Contains a list of entries and page information.',
    },
  ),
  getGuideParams: t.Object({ guide_key: t.String() }),
  getGuideQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
  }),
  upsertGuideParams: t.Object({ guide_key: t.String() }),
  upsertGuideQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    force: t.Optional(t.Boolean()),
    commit: t.Optional(t.Boolean()),
    commit_message: t.Optional(t.String()),
    allow_empty: t.Optional(t.Boolean()),
  }),
  upsertGuideBody: t.Object(
    { guide: GuideRequestSchema },
    {
      example: {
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
              { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
            ],
          },
        },
      },
      title: 'WrappedGuideRequestRequest',
      description: 'Wraps the GuideRequest request under the guide key.',
    },
  ),
  upsertGuideResponse200: t.Object(
    { guide: GuideSchema },
    {
      example: {
        guide: {
          activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
          active: true,
          archived_at: null,
          channel_key: 'in-app-guide',
          created_at: '2024-01-01T00:00:00Z',
          description: 'A guide to help users get started with the application',
          environment: 'development',
          key: 'getting-started',
          name: 'Getting Started Guide',
          semver: '0.0.1',
          sha: '1234567890',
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
          tags: ['onboarding', 'growth'],
          target_audience_key: null,
          target_property_conditions: {
            all: [
              { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
            ],
          },
          type: 'banner',
          updated_at: '2024-01-01T00:00:00Z',
          valid: true,
        },
      },
      title: 'WrappedGuideResponse',
      description: 'Wraps the Guide response under the `guide` key.',
    },
  ),
  archiveGuideParams: t.Object({ guide_key: t.String() }),
  archiveGuideQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  archiveGuideResponse200: t.Object(
    {
      result: t.String({ example: 'success', description: 'The result of the archive operation.' }),
    },
    {
      example: { result: 'success' },
      title: 'ArchiveGuideResponse',
      description: 'The response from archiving a guide.',
    },
  ),
  getSourceParams: t.Object({ key: t.String() }),
  getSourceQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    annotate: t.Optional(t.Boolean()),
  }),
  upsertSourceParams: t.Object({ key: t.String() }),
  upsertSourceQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    annotate: t.Optional(t.Boolean()),
  }),
  upsertSourceBody: t.Object(
    { source: SourceRequestSchema },
    {
      example: {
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
      title: 'WrappedSourceRequestRequest',
      description: 'Wraps the SourceRequest request under the source key.',
    },
  ),
  upsertSourceResponse200: t.Object(
    { source: SourceSchema },
    {
      example: {
        source: {
          created_at: '2021-01-01T00:00:00Z',
          custom_image_url: null,
          description: 'Receives events from Segment.',
          environment_settings: {
            development: {
              mappings: [],
              settings: {
                endpoint: 'https://api.knock.app/integrations/receive/src_123',
                enforce_idempotency: true,
                enforce_verification: false,
                event_type_path: 'body.event',
                handle_identifies: true,
                idempotency_key_path: 'body.messageId',
                preprocess_script: { language: 'javascript', source: 'return event;' },
                timestamp_path: 'body.timestamp',
              },
              updated_at: '2021-01-01T00:00:00Z',
            },
          },
          key: 'segment-source',
          name: 'Segment Source',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
      title: 'WrappedSourceResponse',
      description: 'Wraps the Source response under the `source` key.',
    },
  ),
  deleteSourceParams: t.Object({ key: t.String() }),
  deleteSourceQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  validateReusableRequestParams: t.Object({
    reusable_request_key: t.String({ example: 'fetch-user' }),
  }),
  validateReusableRequestQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  validateReusableRequestBody: t.Object(
    { reusable_request: ReusableRequestRequestSchema },
    {
      example: {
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
      title: 'WrappedReusableRequestRequestRequest',
      description: 'Wraps the ReusableRequestRequest request under the reusable_request key.',
    },
  ),
  validateReusableRequestResponse200: t.Object(
    { reusable_request: ReusableRequestSchema },
    {
      example: {
        reusable_request: {
          created_at: '2021-01-01T00:00:00Z',
          description: 'Loads a user from the API.',
          environment: 'development',
          key: 'fetch-user',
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
          sha: 'abc123',
          type: 'http_fetch',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
      title: 'WrappedReusableRequestResponse',
      description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
    },
  ),
  promoteOneCommitParams: t.Object({ id: t.String() }),
  promoteOneCommitResponse200: t.Object(
    { commit: CommitSchema, promote_group: PromoteGroupSchema },
    {
      example: {
        commit: {
          author: { email: 'john.doe@example.com', name: 'John Doe' },
          commit_message: 'This is a commit message',
          created_at: '2021-01-01T00:00:00Z',
          environment: 'development',
          id: '123e4567-e89b-12d3-a456-426614174000',
          promote_group_id: null,
          promoted_from_commit_id: null,
          resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
        },
        promote_group: {
          actor: { email: 'john.doe@example.com', name: 'John Doe' },
          commit_count: 3,
          created_at: '2021-01-01T00:00:00Z',
          id: '6f1b1c3e-3c1f-4b1d-8f0e-5f6d9d6a2c11',
          source: 'development',
          source_type: 'environment',
          to_environment: 'production',
        },
      },
      title: 'WrappedCommitResponse',
      description: 'Wraps the Commit response under the `commit` key.',
    },
  ),
  getHeadlessAccountStatusResponse403: t.Object(
    {},
    { description: 'Returned when the token was not issued for a headless account.' },
  ),
  getHeadlessAccountStatusResponse429: t.Object(
    {},
    {
      description:
        'Returned when the account is polled more than once a second. The Retry-After header says when to try again.',
    },
  ),
  validateMessageTypeParams: t.Object({ message_type_key: t.String({ example: 'email' }) }),
  validateMessageTypeQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  validateMessageTypeBody: t.Object(
    { message_type: MessageTypeRequestSchema },
    {
      example: {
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
      title: 'WrappedMessageTypeRequestRequest',
      description: 'Wraps the MessageTypeRequest request under the message_type key.',
    },
  ),
  validateMessageTypeResponse200: t.Object(
    { message_type: MessageTypeSchema },
    {
      example: {
        message_type: {
          archived_at: null,
          created_at: '2021-01-01T00:00:00Z',
          deleted_at: null,
          description: 'Email message type',
          environment: 'development',
          icon_name: 'email',
          key: 'email',
          name: 'Email',
          owner: 'user',
          preview: '<div>Hello, world!</div>',
          semver: '1.0.0',
          sha: '1234567890',
          updated_at: '2021-01-01T00:00:00Z',
          valid: true,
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
      title: 'WrappedMessageTypeResponse',
      description: 'Wraps the MessageType response under the `message_type` key.',
    },
  ),
  unarchiveWorkflowParams: t.Object({ workflow_key: t.String() }),
  unarchiveWorkflowQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
  }),
  unarchiveWorkflowResponse200: t.Object(
    { workflow: WorkflowSchema },
    {
      example: {
        workflow: {
          active: false,
          categories: ['marketing', 'black-friday'],
          conditions: {
            all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
          },
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'This is a dummy workflow for demo purposes.',
          environment: 'development',
          key: 'december-16-demo',
          name: 'december-16-demo',
          settings: { override_preferences: true },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          steps: [
            {
              channel_key: 'in-app-feed',
              channel_type: 'in_app_feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ data.onboarding_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
              },
              type: 'channel',
            },
            { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
            {
              channel_key: 'postmark',
              channel_type: 'email',
              ref: 'email_1',
              template: {
                html_body:
                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                settings: { layout_key: 'default' },
                subject: 'Welcome to {{ vars.app_name }}!',
              },
              type: 'channel',
            },
          ],
          tags: ['onboarding', 'growth'],
          trigger_data_json_schema: {
            properties: { onboarding_url: { type: 'string' } },
            required: ['onboarding_url'],
            type: 'object',
          },
          trigger_events: [
            { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
          ],
          trigger_frequency: 'every_trigger',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
      title: 'WrappedWorkflowResponse',
      description: 'Wraps the Workflow response under the `workflow` key.',
    },
  ),
  listChannelsQuery: t.Object({
    id: t.Optional(t.String({ format: 'uuid' })),
    include: t.Optional(t.Array(t.Literal('environment_settings'))),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listChannelsResponse200: t.Object(
    {
      entries: t.Array(ChannelSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            archived_at: null,
            created_at: '2021-01-01T00:00:00Z',
            custom_icon_url: null,
            id: '01234567-89ab-cdef-0123-456789abcdef',
            key: 'my-sendgrid-channel',
            name: 'My Sendgrid Channel',
            provider: 'sendgrid',
            type: 'email',
            updated_at: '2021-01-01T00:00:00Z',
            visible_in: ['workflow', 'broadcast'],
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedChannelResponse',
      description: 'A paginated list of Channel. Contains a list of entries and page information.',
    },
  ),
  getEnvironmentParams: t.Object({ environment_slug: t.String({ example: 'development' }) }),
  updateEnvironmentParams: t.Object({ environment_slug: t.String({ example: 'staging' }) }),
  deleteEnvironmentParams: t.Object({ environment_slug: t.String({ example: 'staging' }) }),
  listPartialsQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listPartialsResponse200: t.Object(
    {
      entries: t.Array(PartialSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            content: '<p>Hello, world!</p>',
            description: 'This is a test partial',
            environment: 'development',
            icon_name: 'icon-name',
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
            inserted_at: '2021-01-01T00:00:00Z',
            key: 'my-partial',
            name: 'My Partial',
            type: 'html',
            updated_at: '2021-01-01T00:00:00Z',
            valid: true,
            visual_block_enabled: true,
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedPartialResponse',
      description: 'A paginated list of Partial. Contains a list of entries and page information.',
    },
  ),
  getChannelProviderParams: t.Object({ provider_id: t.String() }),
  updateWarehouseSyncSettingsParams: t.Object({ warehouse_sync_key: t.String() }),
  updateWarehouseSyncSettingsQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
  }),
  updateWarehouseSyncSettingsResponse200: t.Object(
    { warehouse_sync: WarehouseSyncSchema },
    {
      example: {
        warehouse_sync: {
          change_tracking: { last_modified_column: 'updated_at' },
          created_at: '2026-10-01T12:00:00Z',
          description: 'Syncs users from the analytics warehouse',
          enabled: true,
          environment: 'development',
          frequency_minutes: 60,
          has_unpublished_changes: false,
          key: 'users',
          last_failure: null,
          last_published_at: '2026-11-01T12:00:00Z',
          mappings: [
            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
            { on_null: 'preserve', source_column: 'name', target_field: 'name' },
          ],
          name: 'Users',
          primary_key_column: 'id',
          publish_error: null,
          sha: 'abc123def456',
          source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
          status: 'live',
          target: null,
          target_type: 'user',
          updated_at: '2026-11-01T12:00:00Z',
          version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
          warehouse_key: 'analytics',
        },
      },
      title: 'WrappedWarehouseSyncResponse',
      description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
    },
  ),
  getMessageTypeParams: t.Object({ message_type_key: t.String({ example: 'email' }) }),
  getMessageTypeQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
  }),
  upsertMessageTypeParams: t.Object({ message_type_key: t.String({ example: 'email' }) }),
  upsertMessageTypeQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    force: t.Optional(t.Boolean()),
    commit: t.Optional(t.Boolean()),
    commit_message: t.Optional(t.String()),
    allow_empty: t.Optional(t.Boolean()),
  }),
  upsertMessageTypeBody: t.Object(
    { message_type: MessageTypeRequestSchema },
    {
      example: {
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
      title: 'WrappedMessageTypeRequestRequest',
      description: 'Wraps the MessageTypeRequest request under the message_type key.',
    },
  ),
  upsertMessageTypeResponse200: t.Object(
    { message_type: MessageTypeSchema },
    {
      example: {
        message_type: {
          archived_at: null,
          created_at: '2021-01-01T00:00:00Z',
          deleted_at: null,
          description: 'Email message type',
          environment: 'development',
          icon_name: 'email',
          key: 'email',
          name: 'Email',
          owner: 'user',
          preview: '<div>Hello, world!</div>',
          semver: '1.0.0',
          sha: '1234567890',
          updated_at: '2021-01-01T00:00:00Z',
          valid: true,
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
      title: 'WrappedMessageTypeResponse',
      description: 'Wraps the MessageType response under the `message_type` key.',
    },
  ),
  getMemberParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  removeMemberParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getAudienceParams: t.Object({ audience_key: t.String() }),
  getAudienceQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
  }),
  upsertAudienceParams: t.Object({ audience_key: t.String() }),
  upsertAudienceQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    force: t.Optional(t.Boolean()),
    commit: t.Optional(t.Boolean()),
    commit_message: t.Optional(t.String()),
    allow_empty: t.Optional(t.Boolean()),
  }),
  upsertAudienceBody: t.Object(
    { audience: AudienceRequestSchema },
    {
      example: {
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
      title: 'WrappedAudienceRequestRequest',
      description: 'Wraps the AudienceRequest request under the audience key.',
    },
  ),
  upsertAudienceResponse200: t.Object(
    { audience: AudienceSchema },
    {
      example: {
        audience: {
          created_at: '2024-01-15T10:30:00Z',
          description: 'Customers who signed up in the last 30 days.',
          environment: 'development',
          key: 'new-customers',
          name: 'New customers',
          segments: [
            {
              conditions: [
                {
                  argument: '30_days_ago',
                  operator: 'greater_than',
                  property: 'recipient.created_at',
                },
              ],
            },
          ],
          sha: 'a1b2c3d4e5f6',
          type: 'dynamic',
          updated_at: '2024-06-20T14:45:00Z',
        },
      },
      title: 'WrappedAudienceResponse',
      description: 'Wraps the Audience response under the `audience` key.',
    },
  ),
  archiveAudienceParams: t.Object({ audience_key: t.String() }),
  archiveAudienceQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  archiveAudienceResponse200: t.Object(
    {
      result: t.String({ example: 'success', description: 'The result of the archive operation.' }),
    },
    {
      example: { result: 'success' },
      title: 'ArchiveAudienceResponse',
      description: 'The response from archiving an audience.',
    },
  ),
  listWebhooksQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    event_type: t.Optional(t.String()),
    active: t.Optional(t.Boolean()),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listWebhooksResponse200: t.Object(
    {
      entries: t.Array(WebhookSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            active: true,
            created_at: '2021-01-01T00:00:00Z',
            description: 'My webhook endpoint',
            event_types: ['message.sent', 'message.delivered'],
            id: '01234567-89ab-cdef-0123-456789abcdef',
            updated_at: '2021-01-01T00:00:00Z',
            url: 'https://example.com/webhooks',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedWebhookResponse',
      description: 'A paginated list of Webhook. Contains a list of entries and page information.',
    },
  ),
  createWebhookQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  createWebhookBody: t.Object(
    { webhook: WebhookRequestSchema },
    {
      example: {
        webhook: {
          active: true,
          description: 'My webhook endpoint',
          event_types: ['message.sent', 'message.delivered'],
          url: 'https://example.com/webhooks',
        },
      },
      title: 'WrappedWebhookRequestRequest',
      description: 'Wraps the WebhookRequest request under the webhook key.',
    },
  ),
  createWebhookResponse200: t.Object(
    { webhook: WebhookSchema },
    {
      example: {
        webhook: {
          active: true,
          created_at: '2021-01-01T00:00:00Z',
          description: 'My webhook endpoint',
          event_types: ['message.sent', 'message.delivered'],
          id: '01234567-89ab-cdef-0123-456789abcdef',
          updated_at: '2021-01-01T00:00:00Z',
          url: 'https://example.com/webhooks',
        },
      },
      title: 'WrappedWebhookResponse',
      description: 'Wraps the Webhook response under the `webhook` key.',
    },
  ),
  discardPartialChangesParams: t.Object({ partial_key: t.String() }),
  discardPartialChangesQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  discardPartialChangesResponse200: t.Object(
    { partial: PartialSchema },
    {
      example: {
        partial: {
          content: '<p>Hello, world!</p>',
          description: 'This is a test partial',
          environment: 'development',
          icon_name: 'icon-name',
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
          inserted_at: '2021-01-01T00:00:00Z',
          key: 'my-partial',
          name: 'My Partial',
          type: 'html',
          updated_at: '2021-01-01T00:00:00Z',
          valid: true,
          visual_block_enabled: true,
        },
      },
      title: 'WrappedPartialResponse',
      description: 'Wraps the Partial response under the `partial` key.',
    },
  ),
  getPreferenceCenterQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
  }),
  getPreferenceCenterResponse200: t.Object(
    {
      config: t.Optional(
        t.Object({}, { description: 'The preference center configuration document.' }),
      ),
      enabled: t.Optional(
        t.Boolean({ description: 'Whether the preference center is enabled for recipients.' }),
      ),
    },
    {
      example: {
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
      description: 'The preference center configuration for a single environment.',
    },
  ),
  upsertPreferenceCenterQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
  }),
  upsertPreferenceCenterBody: t.Object(
    {
      config: t.Object({}, { description: 'The preference center configuration document.' }),
      enabled: t.Optional(
        t.Boolean({ description: 'Whether the preference center is enabled for recipients.' }),
      ),
    },
    {
      example: {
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
      title: 'PreferenceCenterRequest',
      description: 'A preference center configuration payload.',
    },
  ),
  upsertPreferenceCenterResponse200: t.Object(
    {
      config: t.Optional(
        t.Object({}, { description: 'The preference center configuration document.' }),
      ),
      enabled: t.Optional(
        t.Boolean({ description: 'Whether the preference center is enabled for recipients.' }),
      ),
    },
    {
      example: {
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
      description: 'The preference center configuration for a single environment.',
    },
  ),
  revertCommitParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  revertCommitQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  revertCommitResponse200: t.Object(
    { commit: CommitSchema },
    {
      example: {
        commit: {
          author: { email: 'john.doe@example.com', name: 'John Doe' },
          commit_message: 'This is a commit message',
          created_at: '2021-01-01T00:00:00Z',
          environment: 'development',
          id: '123e4567-e89b-12d3-a456-426614174000',
          promote_group_id: null,
          promoted_from_commit_id: null,
          resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
        },
      },
      title: 'RevertCommitResponse',
      description: 'The response from reverting a commit, with the new commit under `commit`.',
    },
  ),
  listCommitsQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    promoted: t.Optional(t.Boolean()),
    resource_type: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'audience',
            'email_layout',
            'guide',
            'message_type',
            'partial',
            'reusable_request',
            'translation',
            'workflow',
          ],
          { default: undefined },
        ),
        t.Array(
          t.UnionEnum(
            [
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ],
            { default: undefined },
          ),
        ),
      ]),
    ),
    resource_id: t.Optional(t.String()),
    promote_group_id: t.Optional(t.String({ format: 'uuid' })),
    promoted_from_environment: t.Optional(t.String()),
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listCommitsResponse200: t.Object(
    {
      entries: t.Array(CommitSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            author: { email: 'john.doe@example.com', name: 'John Doe' },
            commit_message: 'This is a commit message',
            created_at: '2021-01-01T00:00:00Z',
            environment: 'development',
            id: '123e4567-e89b-12d3-a456-426614174000',
            promote_group_id: null,
            promoted_from_commit_id: null,
            resource: { identifier: 'my-email-layout', metadata: null, type: 'email_layout' },
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedCommitResponse',
      description: 'A paginated list of Commit. Contains a list of entries and page information.',
    },
  ),
  commitAllChangesQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    commit_message: t.Optional(t.String()),
    allow_empty: t.Optional(t.Boolean()),
    resource_type: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'audience',
            'email_layout',
            'guide',
            'message_type',
            'partial',
            'reusable_request',
            'translation',
            'workflow',
          ],
          { default: undefined },
        ),
        t.Array(
          t.UnionEnum(
            [
              'audience',
              'email_layout',
              'guide',
              'message_type',
              'partial',
              'reusable_request',
              'translation',
              'workflow',
            ],
            { default: undefined },
          ),
        ),
      ]),
    ),
    resource_id: t.Optional(t.String()),
  }),
  commitAllChangesResponse200: t.Object(
    {
      result: t.String({ example: 'success', description: 'The result of the commit operation.' }),
    },
    {
      example: { result: 'success' },
      title: 'CommitAllResponse',
      description: 'The response from committing all changes.',
    },
  ),
  claimHeadlessAccountResponse403: t.Object(
    {},
    { description: 'Returned when the token was not issued for a headless account.' },
  ),
  claimHeadlessAccountResponse409: t.Object(
    {},
    { description: 'Returned when the account is already claimed, or is still being set up.' },
  ),
  claimHeadlessAccountResponse410: t.Object(
    {},
    { description: 'Returned when the claim window has closed.' },
  ),
  claimHeadlessAccountResponse422: t.Object(
    {},
    { description: 'Returned when the email is missing or is not a valid email address.' },
  ),
  claimHeadlessAccountResponse429: t.Object(
    {},
    {
      description:
        'Returned when too many claims were started. The Retry-After header says when to try again.',
    },
  ),
  claimHeadlessAccountResponse503: t.Object(
    {},
    {
      description:
        'Returned when headless accounts are turned off. The Retry-After header says when to try again.',
    },
  ),
  getWarehouseParams: t.Object({ warehouse_key: t.String() }),
  getWarehouseQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  getBillingSummaryResponse429: t.Object(
    {},
    { description: 'Returned when the account exceeds one request per second for this endpoint.' },
  ),
  listWarehouseSyncsQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
  }),
  listWarehouseSyncsResponse200: t.Object(
    {
      entries: t.Array(WarehouseSyncSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            change_tracking: { last_modified_column: 'updated_at' },
            created_at: '2026-10-01T12:00:00Z',
            description: 'Syncs users from the analytics warehouse',
            enabled: true,
            environment: 'development',
            frequency_minutes: 60,
            has_unpublished_changes: false,
            key: 'users',
            last_failure: null,
            last_published_at: '2026-11-01T12:00:00Z',
            mappings: [
              { on_null: 'set_null', source_column: 'id', target_field: 'id' },
              { on_null: 'set_null', source_column: 'email', target_field: 'email' },
              { on_null: 'preserve', source_column: 'name', target_field: 'name' },
            ],
            name: 'Users',
            primary_key_column: 'id',
            publish_error: null,
            sha: 'abc123def456',
            source: {
              mode: 'sql',
              query: 'SELECT id, email, name, updated_at FROM analytics.users',
            },
            status: 'live',
            target: null,
            target_type: 'user',
            updated_at: '2026-11-01T12:00:00Z',
            version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
            warehouse_key: 'analytics',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedWarehouseSyncResponse',
      description:
        'A paginated list of WarehouseSync. Contains a list of entries and page information.',
    },
  ),
  getSchemaParams: t.Object({ item_type: t.String() }),
  getSchemaQuery: t.Object({
    collection: t.Optional(t.String()),
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  getSchemaResponse200: t.Object({}),
  upsertSchemaParams: t.Object({ item_type: t.String() }),
  upsertSchemaQuery: t.Object({
    collection: t.Optional(t.String()),
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  upsertSchemaBody: t.Object({}),
  upsertSchemaResponse200: t.Object({}),
  cancelBroadcastParams: t.Object({ broadcast_key: t.String() }),
  cancelBroadcastQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  cancelBroadcastResponse200: t.Object(
    { broadcast: BroadcastSchema },
    {
      example: {
        broadcast: {
          categories: ['marketing', 'promotions'],
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'Holiday promotion broadcast for December',
          environment: 'development',
          key: 'december-promotion',
          name: 'December Promotion',
          scheduled_at: null,
          sent_at: null,
          settings: { is_commercial: true, override_preferences: false },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          status: 'draft',
          steps: [
            {
              channel_key: 'in-app-feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ vars.app_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**',
              },
              type: 'channel',
            },
          ],
          tags: ['in-review'],
          target_audience_key: 'premium-users',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
      title: 'WrappedBroadcastResponse',
      description: 'Wraps the Broadcast response under the `broadcast` key.',
    },
  ),
  listReusableRequestsQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listReusableRequestsResponse200: t.Object(
    {
      entries: t.Array(ReusableRequestSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            created_at: '2021-01-01T00:00:00Z',
            description: 'Loads a user from the API.',
            environment: 'development',
            key: 'fetch-user',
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
            sha: 'abc123',
            type: 'http_fetch',
            updated_at: '2021-01-01T00:00:00Z',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedReusableRequestResponse',
      description:
        'A paginated list of ReusableRequest. Contains a list of entries and page information.',
    },
  ),
  getEnvironmentDefaultsParams: t.Object({ environment_slug: t.String({ example: 'production' }) }),
  upsertEnvironmentDefaultsParams: t.Object({
    environment_slug: t.String({ example: 'production' }),
  }),
  listBranchesQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listBranchesResponse200: t.Object(
    {
      entries: t.Array(BranchSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            created_at: '2022-10-31T19:59:03Z',
            deleted_at: null,
            last_commit_at: '2022-10-31T19:59:03Z',
            slug: 'feature-branch',
            updated_at: '2022-10-31T19:59:03Z',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedBranchResponse',
      description: 'A paginated list of Branch. Contains a list of entries and page information.',
    },
  ),
  unarchivePartialParams: t.Object({ partial_key: t.String() }),
  unarchivePartialQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
  }),
  unarchivePartialResponse200: t.Object(
    { partial: PartialSchema },
    {
      example: {
        partial: {
          content: '<p>Hello, world!</p>',
          description: 'This is a test partial',
          environment: 'development',
          icon_name: 'icon-name',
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
          inserted_at: '2021-01-01T00:00:00Z',
          key: 'my-partial',
          name: 'My Partial',
          type: 'html',
          updated_at: '2021-01-01T00:00:00Z',
          valid: true,
          visual_block_enabled: true,
        },
      },
      title: 'WrappedPartialResponse',
      description: 'Wraps the Partial response under the `partial` key.',
    },
  ),
  getReusableRequestParams: t.Object({ reusable_request_key: t.String({ example: 'fetch-user' }) }),
  getReusableRequestQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
  }),
  upsertReusableRequestParams: t.Object({
    reusable_request_key: t.String({ example: 'fetch-user' }),
  }),
  upsertReusableRequestQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    force: t.Optional(t.Boolean()),
    commit: t.Optional(t.Boolean()),
    commit_message: t.Optional(t.String()),
    allow_empty: t.Optional(t.Boolean()),
  }),
  upsertReusableRequestBody: t.Object(
    { reusable_request: ReusableRequestRequestSchema },
    {
      example: {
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
      title: 'WrappedReusableRequestRequestRequest',
      description: 'Wraps the ReusableRequestRequest request under the reusable_request key.',
    },
  ),
  upsertReusableRequestResponse200: t.Object(
    { reusable_request: ReusableRequestSchema },
    {
      example: {
        reusable_request: {
          created_at: '2021-01-01T00:00:00Z',
          description: 'Loads a user from the API.',
          environment: 'development',
          key: 'fetch-user',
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
          sha: 'abc123',
          type: 'http_fetch',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
      title: 'WrappedReusableRequestResponse',
      description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
    },
  ),
  archiveReusableRequestParams: t.Object({
    reusable_request_key: t.String({ example: 'fetch-user' }),
  }),
  archiveReusableRequestQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
  }),
  archiveReusableRequestResponse200: t.Object(
    {
      result: t.String({ example: 'success', description: 'The result of the archive operation.' }),
    },
    {
      example: { result: 'success' },
      title: 'ArchiveReusableRequestResponse',
      description: 'The response from archiving a reusable request.',
    },
  ),
  listAuditLogsQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    action: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    actor_id: t.Optional(
      t.Union([t.String({ format: 'uuid' }), t.Array(t.String({ format: 'uuid' }))]),
    ),
    resource_type: t.Optional(
      t.Union([
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        t.Array(
          t.UnionEnum(
            [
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
            ],
            { default: undefined },
          ),
        ),
      ]),
    ),
    since: t.Optional(t.Date()),
    until: t.Optional(t.Date()),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listAuditLogsResponse200: t.Object(
    {
      entries: t.Array(AuditLogSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            action: 'workflow.updated',
            actor: {
              email: 'ada@example.com',
              id: '5c0e1a2b-3d4e-5f6a-7b8c-9d0e1f2a3b4c',
              name: 'Ada Lovelace',
            },
            agent_session_id: null,
            environment: 'development',
            id: '8f1c0b2e-6a4d-4f1a-9c3e-1b2d3e4f5a6b',
            inserted_at: '2026-10-15T18:04:00Z',
            ip_address: '203.0.113.10',
            location: { city: 'New York', country_code: 'US', region_code: 'NY' },
            project_id: '11111111-2222-3333-4444-555555555555',
            request_id: 'req_01HZX',
            request_source: 'dashboard',
            resource: {
              id: '99999999-aaaa-bbbb-cccc-dddddddddddd',
              identifier: 'welcome',
              type: 'workflow',
            },
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedAuditLogResponse',
      description: 'A paginated list of AuditLog. Contains a list of entries and page information.',
    },
  ),
  getEmailLayoutParams: t.Object({ email_layout_key: t.String() }),
  getEmailLayoutQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
  }),
  upsertEmailLayoutParams: t.Object({ email_layout_key: t.String() }),
  upsertEmailLayoutQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    force: t.Optional(t.Boolean()),
    commit: t.Optional(t.Boolean()),
    commit_message: t.Optional(t.String()),
    allow_empty: t.Optional(t.Boolean()),
  }),
  upsertEmailLayoutBody: t.Object(
    { email_layout: EmailLayoutRequestSchema },
    {
      example: {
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
      title: 'WrappedEmailLayoutRequestRequest',
      description: 'Wraps the EmailLayoutRequest request under the email_layout key.',
    },
  ),
  upsertEmailLayoutResponse200: t.Object(
    { email_layout: EmailLayoutSchema },
    {
      example: {
        email_layout: {
          branding_overrides: {
            dark_logo_url: 'https://cdn.example.com/logo-dark.png',
            dark_primary_color: '#1A1A2E',
            dark_primary_color_contrast: '#FFFFFF',
            primary_color: '#4F46E5',
            primary_color_contrast: '#FFFFFF',
          },
          created_at: '2021-01-01T00:00:00Z',
          environment: 'development',
          footer_links: [{ text: 'Example', url: 'http://example.com' }],
          html_layout: '<html><body>Hello, world!</body></html>',
          key: 'transactional',
          name: 'Transactional',
          sha: '1234567890',
          text_layout: 'Hello, world!',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
      title: 'WrappedEmailLayoutResponse',
      description: 'Wraps the EmailLayout response under the `email_layout` key.',
    },
  ),
  attachGoalParams: t.Object({
    goal_key: t.String(),
    resource_type: t.UnionEnum(['workflow', 'guide', 'broadcast'], { default: undefined }),
    resource_key: t.String(),
  }),
  attachGoalQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  attachGoalBody: t.Object(
    { attachment: GoalAttachmentRequestSchema },
    {
      example: { attachment: { attribution_window_days: 7 } },
      title: 'WrappedGoalAttachmentRequestRequest',
      description: 'Wraps the GoalAttachmentRequest request under the attachment key.',
    },
  ),
  attachGoalResponse200: t.Object(
    { attachment: GoalResourceAttachmentSchema },
    {
      example: {
        attachment: {
          attribution_window_days: 7,
          goal_key: 'trial-conversion',
          resource_key: 'trial-onboarding',
          resource_type: 'workflow',
        },
      },
      title: 'WrappedGoalResourceAttachmentResponse',
      description: 'Wraps the GoalResourceAttachment response under the `attachment` key.',
    },
  ),
  detachGoalParams: t.Object({
    goal_key: t.String(),
    resource_type: t.UnionEnum(['workflow', 'guide', 'broadcast'], { default: undefined }),
    resource_key: t.String(),
  }),
  detachGoalQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  detachGoalResponse200: t.Object(
    {
      result: t.String({ example: 'success', description: 'The result of the detach operation.' }),
    },
    {
      example: { result: 'success' },
      title: 'DetachGoalResponse',
      description: 'The response from detaching a goal.',
    },
  ),
  runBroadcastParams: t.Object({ broadcast_key: t.String() }),
  runBroadcastQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  previewPartialQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  listWarehousesQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listWarehousesResponse200: t.Object(
    {
      entries: t.Array(WarehouseSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            connection_error: null,
            connection_settings: {
              database: 'ANALYTICS',
              host: 'acme.snowflakecomputing.com',
              port: 443,
              username: 'KNOCK',
            },
            connection_status: 'connected',
            created_at: '2026-10-01T12:00:00Z',
            key: 'analytics',
            last_tested_at: '2026-11-01T12:00:00Z',
            name: 'Analytics',
            type: 'snowflake',
            updated_at: '2026-11-01T12:00:00Z',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedWarehouseResponse',
      description:
        'A paginated list of Warehouse. Contains a list of entries and page information.',
    },
  ),
  validateEmailLayoutParams: t.Object({ email_layout_key: t.String() }),
  validateEmailLayoutQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  validateEmailLayoutBody: t.Object(
    { email_layout: EmailLayoutRequestSchema },
    {
      example: {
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
      title: 'WrappedEmailLayoutRequestRequest',
      description: 'Wraps the EmailLayoutRequest request under the email_layout key.',
    },
  ),
  validateEmailLayoutResponse200: t.Object(
    { email_layout: EmailLayoutSchema },
    {
      example: {
        email_layout: {
          branding_overrides: {
            dark_logo_url: 'https://cdn.example.com/logo-dark.png',
            dark_primary_color: '#1A1A2E',
            dark_primary_color_contrast: '#FFFFFF',
            primary_color: '#4F46E5',
            primary_color_contrast: '#FFFFFF',
          },
          created_at: '2021-01-01T00:00:00Z',
          environment: 'development',
          footer_links: [{ text: 'Example', url: 'http://example.com' }],
          html_layout: '<html><body>Hello, world!</body></html>',
          key: 'transactional',
          name: 'Transactional',
          sha: '1234567890',
          text_layout: 'Hello, world!',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
      title: 'WrappedEmailLayoutResponse',
      description: 'Wraps the EmailLayout response under the `email_layout` key.',
    },
  ),
  unarchiveReusableRequestParams: t.Object({
    reusable_request_key: t.String({ example: 'fetch-user' }),
  }),
  unarchiveReusableRequestQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
  }),
  unarchiveReusableRequestResponse200: t.Object(
    { reusable_request: ReusableRequestSchema },
    {
      example: {
        reusable_request: {
          created_at: '2021-01-01T00:00:00Z',
          description: 'Loads a user from the API.',
          environment: 'development',
          key: 'fetch-user',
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
          sha: 'abc123',
          type: 'http_fetch',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
      title: 'WrappedReusableRequestResponse',
      description: 'Wraps the ReusableRequest response under the `reusable_request` key.',
    },
  ),
  listMembersQuery: t.Object({
    role: t.Optional(t.String()),
    email: t.Optional(t.String()),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listMembersResponse200: t.Object(
    {
      entries: t.Array(MemberSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            created_at: '2024-01-15T10:30:00Z',
            id: 'd4b8e8e0-1234-5678-9abc-def012345678',
            role: 'admin',
            updated_at: '2024-06-20T14:45:00Z',
            user: {
              avatar_url: 'https://www.gravatar.com/avatar/abc123',
              created_at: '2024-01-10T08:00:00Z',
              email: 'jane@example.com',
              id: 'a1b2c3d4-5678-9abc-def0-123456789abc',
              name: 'Jane Doe',
              updated_at: '2024-06-18T12:00:00Z',
            },
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedMemberResponse',
      description: 'A paginated list of Member. Contains a list of entries and page information.',
    },
  ),
  previewWorkflowTemplateParams: t.Object({ workflow_key: t.String(), step_ref: t.String() }),
  previewWorkflowTemplateQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  validateTranslationParams: t.Object({ locale_code: t.String() }),
  validateTranslationQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  validateTranslationBody: t.Object(
    { translation: TranslationRequestSchema },
    {
      example: { translation: { content: '{"hello":"Hello, world!"}', format: 'json' } },
      title: 'WrappedTranslationRequestRequest',
      description: 'Wraps the TranslationRequest request under the translation key.',
    },
  ),
  validateTranslationResponse200: t.Object(
    { translation: TranslationSchema },
    {
      example: {
        translation: {
          content: '{"hello":"Hello, world!"}',
          format: 'json',
          inserted_at: '2021-01-01T00:00:00Z',
          locale_code: 'en',
          namespace: 'my_app',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
      title: 'WrappedTranslationResponse',
      description: 'Wraps the Translation response under the `translation` key.',
    },
  ),
  listWarehouseSyncRunsParams: t.Object({ warehouse_sync_key: t.String() }),
  listWarehouseSyncRunsQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
  }),
  listWarehouseSyncRunsResponse200: t.Object(
    {
      entries: t.Array(WarehouseSyncRunSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            ended_at: '2026-11-01T12:02:30Z',
            error: null,
            id: '4b8e9a52-1c7d-4f0e-8a3b-6d2f5e9c1b07',
            load_id: '9d3c2b1a-7e6f-4a5b-8c9d-0e1f2a3b4c5d',
            records_errored: 0,
            records_processed: 1200,
            rows_applied: 1200,
            rows_failed: 0,
            started_at: '2026-11-01T12:00:05Z',
            status: 'completed',
            submitted_at: '2026-11-01T12:00:00Z',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedWarehouseSyncRunResponse',
      description:
        'A paginated list of WarehouseSyncRun. Contains a list of entries and page information.',
    },
  ),
  upsertPreferenceCategoryParams: t.Object({ name: t.String() }),
  upsertPreferenceCategoryResponse200: t.Object(
    { preference_category: PreferenceCategorySchema },
    {
      example: {
        preference_category: {
          created_at: '2021-01-01T00:00:00Z',
          name: 'billing',
          updated_at: '2021-01-01T00:00:00Z',
        },
      },
      title: 'WrappedPreferenceCategoryResponse',
      description: 'Wraps the PreferenceCategory response under the `preference_category` key.',
    },
  ),
  deletePreferenceCategoryParams: t.Object({ name: t.String() }),
  rebaseBranchParams: t.Object({ branch_slug: t.String({ example: 'feature-branch' }) }),
  rebaseBranchQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  listBroadcastsQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
  }),
  listBroadcastsResponse200: t.Object(
    {
      entries: t.Array(BroadcastSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            categories: ['marketing', 'promotions'],
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'Holiday promotion broadcast for December',
            environment: 'development',
            key: 'december-promotion',
            name: 'December Promotion',
            scheduled_at: null,
            sent_at: null,
            settings: { is_commercial: true, override_preferences: false },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            status: 'draft',
            steps: [
              {
                channel_key: 'in-app-feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ vars.app_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**',
                },
                type: 'channel',
              },
            ],
            tags: ['in-review'],
            target_audience_key: 'premium-users',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedBroadcastResponse',
      description:
        'A paginated list of Broadcast. Contains a list of entries and page information.',
    },
  ),
  listWorkflowsQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
  }),
  listWorkflowsResponse200: t.Object(
    {
      entries: t.Array(WorkflowSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            active: false,
            categories: ['marketing', 'black-friday'],
            conditions: {
              all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
            },
            created_at: '2022-12-16T19:07:50.027113Z',
            description: 'This is a dummy workflow for demo purposes.',
            environment: 'development',
            key: 'december-16-demo',
            name: 'december-16-demo',
            settings: { override_preferences: true },
            sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
            steps: [
              {
                channel_key: 'in-app-feed',
                channel_type: 'in_app_feed',
                description: 'Main in-app feed',
                name: 'In-app step',
                ref: 'in_app_feed_1',
                template: {
                  action_url: '{{ data.onboarding_url }}',
                  markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
                },
                type: 'channel',
              },
              {
                ref: 'delay_1',
                settings: { delay_for: { unit: 'hours', value: 1 } },
                type: 'delay',
              },
              {
                channel_key: 'postmark',
                channel_type: 'email',
                ref: 'email_1',
                template: {
                  html_body:
                    "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                  settings: { layout_key: 'default' },
                  subject: 'Welcome to {{ vars.app_name }}!',
                },
                type: 'channel',
              },
            ],
            tags: ['onboarding', 'growth'],
            trigger_data_json_schema: {
              properties: { onboarding_url: { type: 'string' } },
              required: ['onboarding_url'],
              type: 'object',
            },
            trigger_events: [
              { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
            ],
            trigger_frequency: 'every_trigger',
            updated_at: '2023-02-08T22:15:19.846681Z',
            valid: true,
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedWorkflowResponse',
      description: 'A paginated list of Workflow. Contains a list of entries and page information.',
    },
  ),
  discardWorkflowChangesParams: t.Object({ workflow_key: t.String() }),
  discardWorkflowChangesQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  discardWorkflowChangesResponse200: t.Object(
    { workflow: WorkflowSchema },
    {
      example: {
        workflow: {
          active: false,
          categories: ['marketing', 'black-friday'],
          conditions: {
            all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
          },
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'This is a dummy workflow for demo purposes.',
          environment: 'development',
          key: 'december-16-demo',
          name: 'december-16-demo',
          settings: { override_preferences: true },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          steps: [
            {
              channel_key: 'in-app-feed',
              channel_type: 'in_app_feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ data.onboarding_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
              },
              type: 'channel',
            },
            { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
            {
              channel_key: 'postmark',
              channel_type: 'email',
              ref: 'email_1',
              template: {
                html_body:
                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                settings: { layout_key: 'default' },
                subject: 'Welcome to {{ vars.app_name }}!',
              },
              type: 'channel',
            },
          ],
          tags: ['onboarding', 'growth'],
          trigger_data_json_schema: {
            properties: { onboarding_url: { type: 'string' } },
            required: ['onboarding_url'],
            type: 'object',
          },
          trigger_events: [
            { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
          ],
          trigger_frequency: 'every_trigger',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
      title: 'WrappedWorkflowResponse',
      description: 'Wraps the Workflow response under the `workflow` key.',
    },
  ),
  validateGuideParams: t.Object({ guide_key: t.String() }),
  validateGuideQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  validateGuideBody: t.Object(
    { guide: GuideRequestSchema },
    {
      example: {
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
              { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
            ],
          },
        },
      },
      title: 'WrappedGuideRequestRequest',
      description: 'Wraps the GuideRequest request under the guide key.',
    },
  ),
  validateGuideResponse200: t.Object(
    { guide: GuideSchema },
    {
      example: {
        guide: {
          activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
          active: true,
          archived_at: null,
          channel_key: 'in-app-guide',
          created_at: '2024-01-01T00:00:00Z',
          description: 'A guide to help users get started with the application',
          environment: 'development',
          key: 'getting-started',
          name: 'Getting Started Guide',
          semver: '0.0.1',
          sha: '1234567890',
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
          tags: ['onboarding', 'growth'],
          target_audience_key: null,
          target_property_conditions: {
            all: [
              { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
            ],
          },
          type: 'banner',
          updated_at: '2024-01-01T00:00:00Z',
          valid: true,
        },
      },
      title: 'WrappedGuideResponse',
      description: 'Wraps the Guide response under the `guide` key.',
    },
  ),
  runWorkflowParams: t.Object({ workflow_key: t.String() }),
  runWorkflowQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  sendBroadcastParams: t.Object({ broadcast_key: t.String() }),
  sendBroadcastQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  sendBroadcastResponse200: t.Object(
    { broadcast: BroadcastSchema },
    {
      example: {
        broadcast: {
          categories: ['marketing', 'promotions'],
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'Holiday promotion broadcast for December',
          environment: 'development',
          key: 'december-promotion',
          name: 'December Promotion',
          scheduled_at: null,
          sent_at: null,
          settings: { is_commercial: true, override_preferences: false },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          status: 'draft',
          steps: [
            {
              channel_key: 'in-app-feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ vars.app_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**',
              },
              type: 'channel',
            },
          ],
          tags: ['in-review'],
          target_audience_key: 'premium-users',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
      title: 'WrappedBroadcastResponse',
      description: 'Wraps the Broadcast response under the `broadcast` key.',
    },
  ),
  discardGuideChangesParams: t.Object({ guide_key: t.String() }),
  discardGuideChangesQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  discardGuideChangesResponse200: t.Object(
    { guide: GuideSchema },
    {
      example: {
        guide: {
          activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
          active: true,
          archived_at: null,
          channel_key: 'in-app-guide',
          created_at: '2024-01-01T00:00:00Z',
          description: 'A guide to help users get started with the application',
          environment: 'development',
          key: 'getting-started',
          name: 'Getting Started Guide',
          semver: '0.0.1',
          sha: '1234567890',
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
          tags: ['onboarding', 'growth'],
          target_audience_key: null,
          target_property_conditions: {
            all: [
              { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
            ],
          },
          type: 'banner',
          updated_at: '2024-01-01T00:00:00Z',
          valid: true,
        },
      },
      title: 'WrappedGuideResponse',
      description: 'Wraps the Guide response under the `guide` key.',
    },
  ),
  validateBroadcastParams: t.Object({ broadcast_key: t.String() }),
  validateBroadcastQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  validateBroadcastBody: t.Object(
    { broadcast: BroadcastRequestSchema },
    {
      example: {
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
      title: 'WrappedBroadcastRequestRequest',
      description: 'Wraps the BroadcastRequest request under the broadcast key.',
    },
  ),
  validateBroadcastResponse200: t.Object(
    { broadcast: BroadcastSchema },
    {
      example: {
        broadcast: {
          categories: ['marketing', 'promotions'],
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'Holiday promotion broadcast for December',
          environment: 'development',
          key: 'december-promotion',
          name: 'December Promotion',
          scheduled_at: null,
          sent_at: null,
          settings: { is_commercial: true, override_preferences: false },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          status: 'draft',
          steps: [
            {
              channel_key: 'in-app-feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ vars.app_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**',
              },
              type: 'channel',
            },
          ],
          tags: ['in-review'],
          target_audience_key: 'premium-users',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
      title: 'WrappedBroadcastResponse',
      description: 'Wraps the Broadcast response under the `broadcast` key.',
    },
  ),
  unarchiveGuideParams: t.Object({ guide_key: t.String() }),
  unarchiveGuideQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  unarchiveGuideResponse200: t.Object(
    { guide: GuideSchema },
    {
      example: {
        guide: {
          activation_url_patterns: [{ directive: 'allow', pathname: '/dashboard/*' }],
          active: true,
          archived_at: null,
          channel_key: 'in-app-guide',
          created_at: '2024-01-01T00:00:00Z',
          description: 'A guide to help users get started with the application',
          environment: 'development',
          key: 'getting-started',
          name: 'Getting Started Guide',
          semver: '0.0.1',
          sha: '1234567890',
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
          tags: ['onboarding', 'growth'],
          target_audience_key: null,
          target_property_conditions: {
            all: [
              { argument: 'some_property', operator: 'equal_to', variable: 'recipient.property' },
            ],
          },
          type: 'banner',
          updated_at: '2024-01-01T00:00:00Z',
          valid: true,
        },
      },
      title: 'WrappedGuideResponse',
      description: 'Wraps the Guide response under the `guide` key.',
    },
  ),
  validateSchemaParams: t.Object({ item_type: t.String() }),
  validateSchemaQuery: t.Object({
    collection: t.Optional(t.String()),
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  validateSchemaBody: t.Object({}),
  validateSchemaResponse200: t.Object({}),
  getChannelGroupParams: t.Object({ channel_group_key: t.String() }),
  upsertChannelGroupParams: t.Object({ channel_group_key: t.String() }),
  upsertChannelGroupBody: t.Object(
    { channel_group: ChannelGroupRequestSchema },
    {
      example: {
        channel_group: {
          channel_rules: [{ channel_key: 'push-fcm', index: 0, rule_type: 'always' }],
          channel_type: 'push',
          name: 'Push Notification Group',
          operator: 'any',
        },
      },
      title: 'WrappedChannelGroupRequestRequest',
      description: 'Wraps the ChannelGroupRequest request under the channel_group key.',
    },
  ),
  upsertChannelGroupResponse200: t.Object(
    { channel_group: ChannelGroupSchema },
    {
      example: {
        channel_group: {
          channel_rules: [
            {
              channel: {
                archived_at: null,
                created_at: '2021-01-01T00:00:00Z',
                custom_icon_url: null,
                id: '01234567-89ab-cdef-0123-456789abcdef',
                key: 'my-sendgrid-channel',
                name: 'My Sendgrid Channel',
                provider: 'sendgrid',
                type: 'email',
                updated_at: '2021-01-01T00:00:00Z',
                visible_in: ['workflow', 'broadcast'],
              },
              created_at: '2021-01-01T00:00:00Z',
              index: 0,
              rule_type: 'always',
              updated_at: '2021-01-01T00:00:00Z',
            },
          ],
          channel_type: 'push',
          created_at: '2021-01-01T00:00:00Z',
          key: 'push-group',
          name: 'Push Notification Group',
          operator: 'any',
          source: 'user',
          updated_at: '2021-01-01T00:00:00Z',
          visible_in: ['workflow', 'broadcast'],
        },
      },
      title: 'WrappedChannelGroupResponse',
      description: 'Wraps the ChannelGroup response under the `channel_group` key.',
    },
  ),
  deleteChannelGroupParams: t.Object({ channel_group_key: t.String() }),
  deleteChannelGroupResponse422: t.Object(
    {},
    {
      description:
        'Returned with the code `channel_group_in_use` when a workflow or unsent broadcast targets the channel group.',
    },
  ),
  listSourceEventsParams: t.Object({ key: t.String() }),
  listSourceEventsQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
  }),
  validateWarehouseSyncParams: t.Object({ warehouse_sync_key: t.String() }),
  validateWarehouseSyncQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
  }),
  validateWarehouseSyncBody: t.Object(
    { warehouse_sync: WarehouseSyncRequestSchema },
    {
      example: {
        warehouse_sync: {
          change_tracking: { last_modified_column: 'updated_at' },
          mappings: [
            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
          ],
          name: 'Users',
          primary_key_column: 'id',
          source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
          target_type: 'user',
          warehouse_key: 'analytics',
        },
      },
      title: 'WrappedWarehouseSyncRequestRequest',
      description: 'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
    },
  ),
  validateWarehouseSyncResponse200: t.Object(
    { warehouse_sync: WarehouseSyncRequestSchema },
    {
      example: {
        warehouse_sync: {
          change_tracking: { last_modified_column: 'updated_at' },
          mappings: [
            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
          ],
          name: 'Users',
          primary_key_column: 'id',
          source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
          target_type: 'user',
          warehouse_key: 'analytics',
        },
      },
      title: 'WrappedWarehouseSyncRequestResponse',
      description: 'Wraps the WarehouseSyncRequest response under the `warehouse_sync` key.',
    },
  ),
  validateAudienceParams: t.Object({ audience_key: t.String() }),
  validateAudienceQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  validateAudienceBody: t.Object(
    { audience: AudienceRequestSchema },
    {
      example: {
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
      title: 'WrappedAudienceRequestRequest',
      description: 'Wraps the AudienceRequest request under the audience key.',
    },
  ),
  validateAudienceResponse200: t.Object(
    { audience: AudienceSchema },
    {
      example: {
        audience: {
          created_at: '2024-01-15T10:30:00Z',
          description: 'Customers who signed up in the last 30 days.',
          environment: 'development',
          key: 'new-customers',
          name: 'New customers',
          segments: [
            {
              conditions: [
                {
                  argument: '30_days_ago',
                  operator: 'greater_than',
                  property: 'recipient.created_at',
                },
              ],
            },
          ],
          sha: 'a1b2c3d4e5f6',
          type: 'dynamic',
          updated_at: '2024-06-20T14:45:00Z',
        },
      },
      title: 'WrappedAudienceResponse',
      description: 'Wraps the Audience response under the `audience` key.',
    },
  ),
  resetPreferenceCenterQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
  }),
  resetPreferenceCenterResponse200: t.Object(
    {
      config: t.Optional(
        t.Object({}, { description: 'The preference center configuration document.' }),
      ),
      enabled: t.Optional(
        t.Boolean({ description: 'Whether the preference center is enabled for recipients.' }),
      ),
    },
    {
      example: {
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
      description: 'The preference center configuration for a single environment.',
    },
  ),
  exchangeForApiKeyQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    type: t.Optional(t.UnionEnum(['secret', 'public'], { default: 'secret' })),
  }),
  exchangeForApiKeyResponse200: t.Object(
    {
      api_key: t.String({
        description: 'The API key exchanged from the service token, of the requested `type`.',
      }),
    },
    {
      example: { api_key: 'sk_1234567890' },
      title: 'ExchangeForApiKeyResponse',
      description: 'Returns an API key that can be used to make requests to the public API.',
    },
  ),
  getWebhookParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  getWebhookQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  updateWebhookParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  updateWebhookQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  updateWebhookBody: t.Object(
    { webhook: WebhookRequestSchema },
    {
      example: {
        webhook: {
          active: true,
          description: 'My webhook endpoint',
          event_types: ['message.sent', 'message.delivered'],
          url: 'https://example.com/webhooks',
        },
      },
      title: 'WrappedWebhookRequestRequest',
      description: 'Wraps the WebhookRequest request under the webhook key.',
    },
  ),
  updateWebhookResponse200: t.Object(
    { webhook: WebhookSchema },
    {
      example: {
        webhook: {
          active: true,
          created_at: '2021-01-01T00:00:00Z',
          description: 'My webhook endpoint',
          event_types: ['message.sent', 'message.delivered'],
          id: '01234567-89ab-cdef-0123-456789abcdef',
          updated_at: '2021-01-01T00:00:00Z',
          url: 'https://example.com/webhooks',
        },
      },
      title: 'WrappedWebhookResponse',
      description: 'Wraps the Webhook response under the `webhook` key.',
    },
  ),
  archiveWebhookParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  archiveWebhookQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  archiveWebhookResponse200: t.Object(
    {
      result: t.String({ example: 'success', description: 'The result of the archive operation.' }),
    },
    {
      example: { result: 'success' },
      title: 'ArchiveWebhookResponse',
      description: 'The response from archiving a webhook.',
    },
  ),
  getWarehouseSyncParams: t.Object({ warehouse_sync_key: t.String() }),
  getWarehouseSyncQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
  }),
  upsertWarehouseSyncParams: t.Object({ warehouse_sync_key: t.String() }),
  upsertWarehouseSyncQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    commit: t.Optional(t.Boolean()),
    commit_message: t.Optional(t.String()),
  }),
  upsertWarehouseSyncBody: t.Object(
    { warehouse_sync: WarehouseSyncRequestSchema },
    {
      example: {
        warehouse_sync: {
          change_tracking: { last_modified_column: 'updated_at' },
          mappings: [
            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
          ],
          name: 'Users',
          primary_key_column: 'id',
          source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
          target_type: 'user',
          warehouse_key: 'analytics',
        },
      },
      title: 'WrappedWarehouseSyncRequestRequest',
      description: 'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
    },
  ),
  upsertWarehouseSyncResponse200: t.Object(
    { warehouse_sync: WarehouseSyncSchema },
    {
      example: {
        warehouse_sync: {
          change_tracking: { last_modified_column: 'updated_at' },
          created_at: '2026-10-01T12:00:00Z',
          description: 'Syncs users from the analytics warehouse',
          enabled: true,
          environment: 'development',
          frequency_minutes: 60,
          has_unpublished_changes: false,
          key: 'users',
          last_failure: null,
          last_published_at: '2026-11-01T12:00:00Z',
          mappings: [
            { on_null: 'set_null', source_column: 'id', target_field: 'id' },
            { on_null: 'set_null', source_column: 'email', target_field: 'email' },
            { on_null: 'preserve', source_column: 'name', target_field: 'name' },
          ],
          name: 'Users',
          primary_key_column: 'id',
          publish_error: null,
          sha: 'abc123def456',
          source: { mode: 'sql', query: 'SELECT id, email, name, updated_at FROM analytics.users' },
          status: 'live',
          target: null,
          target_type: 'user',
          updated_at: '2026-11-01T12:00:00Z',
          version_id: '8f0a5c1e-4f5b-4c3e-9c62-2b0e3d1f7a10',
          warehouse_key: 'analytics',
        },
      },
      title: 'WrappedWarehouseSyncResponse',
      description: 'Wraps the WarehouseSync response under the `warehouse_sync` key.',
    },
  ),
  cloneGoalParams: t.Object({ goal_key: t.String() }),
  cloneGoalQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  cloneGoalBody: t.Object(
    { clone: CloneGoalRequestSchema },
    {
      example: {
        clone: {
          environment: 'production',
          key: 'trial-conversion-copy',
          name: 'Trial Conversion Copy',
        },
      },
      title: 'WrappedCloneGoalRequestRequest',
      description: 'Wraps the CloneGoalRequest request under the clone key.',
    },
  ),
  cloneGoalResponse200: t.Object(
    { goal: GoalSchema },
    {
      example: {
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
          created_at: '2024-06-01T00:00:00Z',
          description: 'Tracks when a trial user converts to paid',
          environment: 'development',
          key: 'trial-conversion',
          name: 'Trial Conversion',
          sha: 'abc123def456',
          updated_at: '2024-06-01T00:00:00Z',
        },
      },
      title: 'WrappedGoalResponse',
      description: 'Wraps the Goal response under the `goal` key.',
    },
  ),
  activateWorkflowParams: t.Object({ workflow_key: t.String() }),
  activateWorkflowQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
  }),
  activateWorkflowBody: t.Object(
    {
      status: t.Boolean({
        example: true,
        description:
          'Whether to activate or deactivate the workflow. Set to `true` by default, which will activate the workflow.',
      }),
    },
    { example: { status: true } },
  ),
  activateWorkflowResponse200: t.Object(
    { workflow: WorkflowSchema },
    {
      example: {
        workflow: {
          active: false,
          categories: ['marketing', 'black-friday'],
          conditions: {
            all: [{ argument: 'admin', operator: 'equal_to', variable: 'recipient.role' }],
          },
          created_at: '2022-12-16T19:07:50.027113Z',
          description: 'This is a dummy workflow for demo purposes.',
          environment: 'development',
          key: 'december-16-demo',
          name: 'december-16-demo',
          settings: { override_preferences: true },
          sha: 'f7e9d3b2a1c8e6m4k5j7h9g0i2l3n4p6q8r0t1u3v5w7x9y',
          steps: [
            {
              channel_key: 'in-app-feed',
              channel_type: 'in_app_feed',
              description: 'Main in-app feed',
              name: 'In-app step',
              ref: 'in_app_feed_1',
              template: {
                action_url: '{{ data.onboarding_url }}',
                markdown_body: 'Hello **{{ recipient.name }}**. Click here to get started.',
              },
              type: 'channel',
            },
            { ref: 'delay_1', settings: { delay_for: { unit: 'hours', value: 1 } }, type: 'delay' },
            {
              channel_key: 'postmark',
              channel_type: 'email',
              ref: 'email_1',
              template: {
                html_body:
                  "<p>Hello, {{ recipient.name }}! Welcome to {{ vars.app_name }} <a href='{{ data.onboarding_url }}'>Get started here</a>.</p>",
                settings: { layout_key: 'default' },
                subject: 'Welcome to {{ vars.app_name }}!',
              },
              type: 'channel',
            },
          ],
          tags: ['onboarding', 'growth'],
          trigger_data_json_schema: {
            properties: { onboarding_url: { type: 'string' } },
            required: ['onboarding_url'],
            type: 'object',
          },
          trigger_events: [
            { audience_action_type: 'member_added', audience_key: 'pro-users', type: 'audience' },
          ],
          trigger_frequency: 'every_trigger',
          updated_at: '2023-02-08T22:15:19.846681Z',
          valid: true,
        },
      },
      title: 'WrappedWorkflowResponse',
      description: 'Wraps the Workflow response under the `workflow` key.',
    },
  ),
  getChannelParams: t.Object({ channel_key: t.String() }),
  listEmailLayoutsQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    branch: t.Optional(t.String({ example: 'feature-branch' })),
    annotate: t.Optional(t.Boolean()),
    hide_uncommitted_changes: t.Optional(t.Boolean()),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listEmailLayoutsResponse200: t.Object(
    {
      entries: t.Array(EmailLayoutSchema, { description: 'A list of entries.' }),
      page_info: PageInfoSchema,
    },
    {
      example: {
        entries: [
          {
            branding_overrides: {
              dark_logo_url: 'https://cdn.example.com/logo-dark.png',
              dark_primary_color: '#1A1A2E',
              dark_primary_color_contrast: '#FFFFFF',
              primary_color: '#4F46E5',
              primary_color_contrast: '#FFFFFF',
            },
            created_at: '2021-01-01T00:00:00Z',
            environment: 'development',
            footer_links: [{ text: 'Example', url: 'http://example.com' }],
            html_layout: '<html><body>Hello, world!</body></html>',
            key: 'transactional',
            name: 'Transactional',
            sha: '1234567890',
            text_layout: 'Hello, world!',
            updated_at: '2021-01-01T00:00:00Z',
          },
        ],
        page_info: { after: null, before: null, page_size: 25 },
      },
      title: 'PaginatedEmailLayoutResponse',
      description:
        'A paginated list of EmailLayout. Contains a list of entries and page information.',
    },
  ),
  getSourceProviderParams: t.Object({ key: t.String() }),
  getSourceProviderQuery: t.Object({
    include: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'branding',
            'default_action_mappings',
            'example_payloads',
            'preprocessing_script',
            'static_fields',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getBranchParams: t.Object({ branch_slug: t.String({ example: 'feature-branch' }) }),
  getBranchQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  createBranchParams: t.Object({ branch_slug: t.String({ example: 'feature-branch' }) }),
  createBranchQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  deleteBranchParams: t.Object({ branch_slug: t.String({ example: 'feature-branch' }) }),
  deleteBranchQuery: t.Object({ environment: t.Optional(t.String({ example: 'development' })) }),
  listSourceLogsParams: t.Object({ key: t.String() }),
  listSourceLogsQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
    date: t.Optional(t.String()),
    starting_at: t.Optional(t.Date()),
    ending_at: t.Optional(t.Date()),
    event: t.Optional(t.String()),
    id: t.Optional(t.String()),
    include: t.Optional(t.Array(t.Literal('actions'))),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listGoalAttachmentsParams: t.Object({ goal_key: t.String() }),
  listGoalAttachmentsQuery: t.Object({
    environment: t.Optional(t.String({ example: 'development' })),
  }),
  listGoalAttachmentsResponse200: t.Object(
    {
      attachments: t.Array(GoalResourceAttachmentSchema, {
        description: "The goal's attachments in the environment.",
      }),
    },
    {
      example: {
        attachments: [
          {
            attribution_window_days: 7,
            goal_key: 'trial-conversion',
            resource_key: 'trial-onboarding',
            resource_type: 'workflow',
          },
        ],
      },
      title: 'ListGoalAttachmentsResponse',
      description: "The goal's attachments in the environment.",
    },
  ),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
