import { t } from 'elysia'

export const AddonCreateUpdateSchemaSchema = t.Object(
  {
    provider: t.String({
      example: 'webhook',
      description:
        'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
    }),
    description: t.Optional(
      t.String({
        example:
          'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
        description: 'A description of the addon.',
      }),
    ),
    enabled: t.Boolean({ description: 'Whether the addon should be enabled or not.' }),
    parameters: t.Record(t.String(), t.Unknown(), {
      example: { url: 'http://localhost:4242/webhook' },
      description:
        'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
    }),
    events: t.Array(t.String(), {
      example: ['feature-created', 'feature-updated'],
      description: 'The event types that will trigger this specific addon.',
    }),
    projects: t.Optional(
      t.Array(t.String(), {
        example: ['new-landing-project', 'signups-v2'],
        description:
          'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
      }),
    ),
    environments: t.Optional(
      t.Array(t.String(), {
        example: ['development', 'production'],
        description:
          'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
      }),
    ),
  },
  {
    description:
      'Data required to create or update an [Unleash addon](https://docs.getunleash.io/integrate) instance.',
  },
)

export const AddonParameterSchemaSchema = t.Object(
  {
    name: t.String({
      example: 'emojiIcon',
      description:
        'The name of the parameter as it is used in code. References to this parameter should use this value.',
    }),
    displayName: t.String({
      example: 'Emoji Icon',
      description: 'The name of the parameter as it is shown to the end user in the Admin UI.',
    }),
    type: t.String({
      example: 'text',
      description:
        'The type of the parameter. Corresponds roughly to [HTML `input` field types](https://developer.mozilla.org/docs/Web/HTML/Element/Input#input_types). Multi-line input fields are indicated as `textfield` (equivalent to the HTML `textarea` tag). Collections of user-defined key-value pairs are indicated as `keyvaluepairs`.',
    }),
    description: t.Optional(
      t.String({
        example: 'The emoji_icon to use when posting messages to slack. Defaults to ":unleash:".',
        description:
          'A description of the parameter. This should explain to the end user what the parameter is used for.',
      }),
    ),
    placeholder: t.Optional(
      t.String({
        example: ':unleash:',
        description:
          'The default value for this parameter. This value is used if no other value is provided.',
      }),
    ),
    required: t.Boolean({
      example: false,
      description:
        'Whether this parameter is required or not. If a parameter is required, you must give it a value when you create the addon. If it is not required it can be left out. It may receive a default value in those cases. Parameters of type `keyvaluepairs` ignore this attribute.',
    }),
    sensitive: t.Boolean({
      example: false,
      description:
        'Indicates whether this parameter is **sensitive** or not. Unleash will not return sensitive parameters to API requests. It will instead use a number of asterisks to indicate that a value is set, e.g. "******". The number of asterisks does not correlate to the parameter\'s value. Parameters of type `keyvaluepairs` ignore this attribute.',
    }),
  },
  { additionalProperties: false, description: 'An addon parameter definition.' },
)

export const AddonSchemaSchema = t.Object(
  {
    id: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 27,
      description: "The addon's unique identifier.",
    }),
    provider: t.String({
      example: 'webhook',
      description: 'The addon provider, such as "webhook" or "slack".',
    }),
    description: t.Union([
      t.String({
        example:
          'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
        description: 'A description of the addon. `null` if no description exists.',
      }),
      t.Null(),
    ]),
    enabled: t.Boolean({ description: 'Whether the addon is enabled or not.' }),
    parameters: t.Record(t.String(), t.Unknown(), {
      example: { url: 'http://localhost:4242/webhook' },
      description:
        'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose.',
    }),
    events: t.Array(t.String(), {
      example: ['feature-created', 'feature-updated'],
      description: 'The event types that trigger this specific addon.',
    }),
    projects: t.Optional(
      t.Array(t.String(), {
        example: ['new-landing-project', 'signups-v2'],
        description:
          'The projects that this addon listens to events from. An empty list means it listens to events from **all** projects.',
      }),
    ),
    environments: t.Optional(
      t.Array(t.String(), {
        example: ['development', 'production'],
        description:
          'The list of environments that this addon listens to events from. An empty list means it listens to events from **all** environments.',
      }),
    ),
  },
  {
    description:
      "An [addon](https://docs.getunleash.io/integrate) instance description. Contains data about what kind of provider it uses, whether it's enabled or not, what events it listens for, and more.",
  },
)

export const TagTypeSchemaSchema = t.Object(
  {
    name: t.String({ example: 'color', description: 'The name of the tag type.' }),
    description: t.Optional(
      t.String({
        example: 'A tag type for describing the color of a tag.',
        description: 'The description of the tag type.',
      }),
    ),
    icon: t.Optional(
      t.Union([
        t.String({ example: 'not-really-used', description: 'The icon of the tag type.' }),
        t.Null(),
      ]),
    ),
    color: t.Optional(
      t.Union([
        t.String({
          pattern: '^#[0-9A-Fa-f]{6}$',
          example: '#FFFFFF',
          description: 'The hexadecimal color code for the tag type.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'A tag type.' },
)

export const AddonTypeSchemaSchema = t.Object(
  {
    name: t.String({
      example: 'my-app',
      description:
        "The name of the addon type. When creating new addons, this goes in the payload's `type` field.",
    }),
    displayName: t.String({
      example: 'App for Unleash',
      description: "The addon type's name as it should be displayed in the admin UI.",
    }),
    documentationUrl: t.String({
      example: 'https://docs.getunleash.io/integrate/',
      description: 'A URL to where you can find more information about using this addon type.',
    }),
    description: t.String({
      example: 'The Unleash App for X.',
      description: 'A description of the addon type.',
    }),
    howTo: t.Optional(
      t.String({
        example: 'This is **how you use** this addon type...\n  - Step 1\n  - Step 2\n  - Step 3',
        description:
          'A long description of how to use this addon type. This will be displayed on the top of configuration page. Can contain markdown.',
      }),
    ),
    tagTypes: t.Optional(
      t.Array(TagTypeSchemaSchema, {
        example: [
          {
            name: 'addon-name',
            description: 'Addon tag used by the addon to specify the unleash config.',
            icon: 'S',
          },
        ],
        description:
          'A list of [Unleash tag types](https://docs.getunleash.io/concepts/feature-flags#tags) that this addon uses. These tags will be added to the Unleash instance when an addon of this type is created.',
      }),
    ),
    parameters: t.Optional(
      t.Array(AddonParameterSchemaSchema, {
        example: [
          {
            name: 'url',
            displayName: 'Addon URL',
            description: '(Required)',
            type: 'url',
            required: true,
            sensitive: true,
          },
          {
            name: 'username',
            displayName: 'Username',
            placeholder: 'Unleash',
            description: 'The username to use when using the addon.',
            type: 'text',
            required: false,
            sensitive: false,
          },
          {
            name: 'emojiIcon',
            displayName: 'Emoji Icon',
            placeholder: ':unleash:',
            description: 'The emoji_icon to use when posting messages. Defaults to ":unleash:".',
            type: 'text',
            required: false,
            sensitive: false,
          },
          {
            name: 'defaultChannel',
            displayName: 'Default channel',
            description:
              '(Required) Default channel to post updates to if not specified in the addon-tag',
            type: 'text',
            required: true,
            sensitive: false,
          },
        ],
        description:
          "The addon provider's parameters. Use these to configure an addon of this provider type. Items with `required: true` must be provided.",
      }),
    ),
    events: t.Optional(
      t.Array(t.String(), {
        example: [
          'feature-created',
          'feature-updated',
          'feature-archived',
          'feature-revived',
          'feature-stale-on',
          'feature-stale-off',
          'feature-environment-enabled',
          'feature-environment-disabled',
          'feature-strategy-remove',
          'feature-strategy-update',
          'feature-strategy-add',
          'feature-metadata-updated',
          'feature-variants-updated',
          'feature-project-change',
        ],
        description:
          'All the [event types](https://docs.getunleash.io/concepts/events#event-types) that are available for this addon provider.',
      }),
    ),
    installation: t.Optional(
      t.Object(
        {
          url: t.String({
            example: 'https://app-for-install.getunleash.io/install',
            description:
              'A URL to where the addon configuration should redirect to install addons of this type.',
          }),
          title: t.Optional(
            t.String({
              example: 'App for Unleash installation',
              description:
                'The title of the installation configuration. This will be displayed to the user when installing addons of this type.',
            }),
          ),
          helpText: t.Optional(
            t.String({
              example:
                'Clicking the Install button will send you to Addon to initiate the installation procedure for the Unleash App for App for your workspace',
              description:
                'The help text of the installation configuration. This will be displayed to the user when installing addons of this type.',
            }),
          ),
        },
        {
          additionalProperties: false,
          description: 'The installation configuration for this addon type.',
        },
      ),
    ),
    serverInstallation: t.Optional(
      t.Object(
        {
          path: t.String({
            example: 'github/app-manifest',
            description:
              "The path of the installation, relative to `/api/admin/integrations`. On a project's integrations page the button adds the project as a `project` query parameter.",
          }),
          title: t.Optional(
            t.String({
              example: 'Create a GitHub App',
              description:
                'The title of the installation. This will be displayed to the user when installing addons of this type.',
            }),
          ),
          helpText: t.Optional(
            t.String({
              example: 'Fill in the organization below, then click Install & connect.',
              description:
                'The help text of the installation. This will be displayed to the user when installing addons of this type.',
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            "This is an experimental property. It may change or be removed as we work on it. Please don't depend on it yet. An installation that Unleash handles itself: the install button opens `path` in the same tab, with the non-sensitive parameters filled in the form as `parameters[name]` query parameters.",
        },
      ),
    ),
    fixedEvents: t.Optional(
      t.Boolean({
        example: true,
        description:
          "This is an experimental property. It may change or be removed as we work on it. Please don't depend on it yet. Whether every addon of this type listens to all of its `events`. Hides filter from the form.",
      }),
    ),
    environmentIndependent: t.Optional(
      t.Boolean({
        example: true,
        description:
          "This is an experimental property. It may change or be removed as we work on it. Please don't depend on it yet. Whether the events of this addon type are independent of environments, so that no environment filter is offered.",
      }),
    ),
    alerts: t.Optional(
      t.Array(
        t.Object(
          {
            type: t.UnionEnum(['success', 'info', 'warning', 'error'], {
              example: 'info',
              description: 'The type of alert. This determines the color of the alert.',
              default: undefined,
            }),
            text: t.String({
              example: 'Please ensure you have the Unleash App for X installed.',
              description: 'The text of the alert. This is what will be displayed to the user.',
            }),
            link: t.Optional(
              t.Object(
                {
                  url: t.String({
                    example: 'https://docs.getunleash.io/integrate/slack-app',
                    description: 'The URL of the link.',
                  }),
                  title: t.Optional(
                    t.Union([
                      t.String({
                        example: 'Read these instructions to migrate to new Slack App smoothly.',
                        description: 'The display title of the link.',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'An optional link to display at the end of the alert text.',
                },
              ),
            ),
          },
          { additionalProperties: false },
        ),
        {
          description:
            'A list of alerts to display to the user when installing addons of this type.',
        },
      ),
    ),
    deprecated: t.Optional(
      t.String({
        example: 'This integration is deprecated. Please try the new integration instead.',
        description:
          'This should be used to inform the user that this addon type is deprecated and should not be used. Deprecated addons will show a badge with this information on the UI.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'An addon provider. Defines a specific addon type and what the end user must configure when creating a new addon of that type.',
  },
)

export const AddonsSchemaSchema = t.Object(
  {
    addons: t.Array(AddonSchemaSchema, {
      description: 'All the addons that exist on this instance of Unleash.',
    }),
    providers: t.Array(AddonTypeSchemaSchema, {
      example: [
        {
          name: 'webhook',
          displayName: 'Webhook',
          description:
            'A Webhook is a generic way to post messages from Unleash to third party services.',
          documentationUrl: 'https://docs.getunleash.io/integrate/webhook',
          parameters: [
            {
              name: 'url',
              displayName: 'Webhook URL',
              description:
                '(Required) Unleash will perform a HTTP Post to the specified URL (one retry if first attempt fails)',
              type: 'url',
              required: true,
              sensitive: true,
            },
            {
              name: 'contentType',
              displayName: 'Content-Type',
              placeholder: 'application/json',
              description:
                '(Optional) The Content-Type header to use. Defaults to "application/json".',
              type: 'text',
              required: false,
              sensitive: false,
            },
            {
              name: 'authorization',
              displayName: 'Authorization',
              placeholder: '',
              description: '(Optional) The Authorization header to use. Not used if left blank.',
              type: 'text',
              required: false,
              sensitive: true,
            },
            {
              name: 'bodyTemplate',
              displayName: 'Body template',
              placeholder:
                '{\n  "event": "{{event.type}}",\n  "createdBy": "{{event.createdBy}}",\n  "featureToggle": "{{event.data.name}}",\n  "timestamp": "{{event.data.createdAt}}"\n}',
              description:
                "(Optional) You may format the body using a mustache template. If you don't specify anything, the format will be similar to the events format (https://docs.getunleash.io/concepts/events)",
              type: 'textfield',
              required: false,
              sensitive: false,
            },
          ],
          events: [
            'feature-created',
            'feature-updated',
            'feature-archived',
            'feature-revived',
            'feature-stale-on',
            'feature-stale-off',
            'feature-environment-enabled',
            'feature-environment-disabled',
            'feature-strategy-remove',
            'feature-strategy-update',
            'feature-strategy-add',
            'feature-metadata-updated',
            'feature-variants-updated',
            'feature-project-change',
            'feature-tagged',
            'feature-untagged',
            'change-request-created',
            'change-request-discarded',
            'change-added',
            'change-discarded',
            'change-request-approved',
            'change-request-approval-added',
            'change-request-cancelled',
            'change-request-sent-to-review',
            'change-request-applied',
          ],
        },
        {
          name: 'new-app',
          displayName: 'Addon Name',
          description: 'The App for X that can be combined with Unleash.',
          documentationUrl: 'https://docs.getunleash.io/integrate/',
          parameters: [
            {
              name: 'accessToken',
              displayName: 'Access token',
              description: '(Required)',
              type: 'text',
              required: true,
              sensitive: true,
            },
            {
              name: 'defaultChannels',
              displayName: 'Channels',
              description:
                'A comma-separated list of channels to post the configured events to. These channels are always notified, regardless of the event type or the presence of a addon tag.',
              type: 'text',
              required: false,
              sensitive: false,
            },
          ],
          events: ['addon-config-created', 'feature-created'],
          tagTypes: [
            {
              name: 'tag-name',
              description: 'A tag used by the X-addon to specify a configuration.',
              icon: 'S',
            },
          ],
        },
        {
          name: 'teams-workflow',
          displayName: 'Microsoft Teams Workflow',
          description:
            'Allows Unleash to post updates to Microsoft Teams through a predefined Workflow',
          documentationUrl: 'https://docs.getunleash.io/integrate/teams-workflow',
          parameters: [
            {
              name: 'url',
              displayName: 'Microsoft Teams Workflow webhook URL',
              description: '(Required)',
              type: 'url',
              required: true,
              sensitive: true,
            },
          ],
          events: [
            'feature-created',
            'feature-updated',
            'feature-archived',
            'feature-revived',
            'feature-stale-on',
            'feature-stale-off',
            'feature-environment-enabled',
            'feature-environment-disabled',
            'feature-strategy-remove',
            'feature-strategy-update',
            'feature-strategy-add',
            'feature-metadata-updated',
            'feature-variants-updated',
            'feature-project-change',
            'feature-potentially-stale-on',
            'change-added',
            'change-discarded',
            'change-edited',
            'change-request-applied',
            'change-request-approval-added',
            'change-request-approved',
            'change-request-cancelled',
            'change-request-created',
            'change-request-discarded',
            'change-request-rejected',
            'change-request-sent-to-review',
            'change-request-scheduled',
            'change-request-scheduled-application-success',
            'change-request-scheduled-application-failure',
            'change-request-schedule-suspended',
            'release-plan-progressions-paused',
            'release-plan-progressions-resumed',
          ],
        },
        {
          name: 'teams',
          displayName: 'Microsoft Teams',
          description: 'Allows Unleash to post updates to Microsoft Teams.',
          deprecated:
            'This plugin is deprecated due to Microsoft no longer supporting direct incoming webhooks. Use teams-workflow instead',
          documentationUrl: 'https://docs.getunleash.io/integrate/teams',
          parameters: [
            {
              name: 'url',
              displayName: 'Microsoft Teams webhook URL',
              description: '(Required)',
              type: 'url',
              required: true,
              sensitive: true,
            },
          ],
          events: [
            'feature-created',
            'feature-updated',
            'feature-archived',
            'feature-revived',
            'feature-stale-on',
            'feature-stale-off',
            'feature-environment-enabled',
            'feature-environment-disabled',
            'feature-strategy-remove',
            'feature-strategy-update',
            'feature-strategy-add',
            'feature-metadata-updated',
            'feature-variants-updated',
            'feature-project-change',
          ],
        },
        {
          name: 'datadog',
          displayName: 'Datadog',
          description: 'Allows Unleash to post updates to Datadog.',
          documentationUrl: 'https://docs.getunleash.io/integrate/datadog',
          parameters: [
            {
              name: 'url',
              displayName: 'Datadog Events URL',
              description:
                "Default URL: https://api.datadoghq.com/api/v1/events. Needs to be changed if your're not using the US1 site.",
              type: 'url',
              required: false,
              sensitive: false,
            },
            {
              name: 'apiKey',
              displayName: 'Datadog API key',
              placeholder: 'j96c23b0f12a6b3434a8d710110bd862',
              description: '(Required) API key to connect to Datadog',
              type: 'text',
              required: true,
              sensitive: true,
            },
          ],
          events: [
            'feature-created',
            'feature-updated',
            'feature-archived',
            'feature-revived',
            'feature-stale-on',
            'feature-stale-off',
            'feature-environment-enabled',
            'feature-environment-disabled',
            'feature-strategy-remove',
            'feature-strategy-update',
            'feature-strategy-add',
            'feature-metadata-updated',
            'feature-project-change',
            'feature-variants-updated',
          ],
          tagTypes: [
            {
              name: 'datadog',
              description:
                'All Datadog tags added to a specific feature are sent to datadog event stream.',
              icon: 'D',
            },
          ],
        },
      ],
      description:
        'A list of  all available addon providers, along with their parameters and descriptions.',
    }),
  },
  {
    description:
      'An object containing two things:\n1. A list of all [addons](https://docs.getunleash.io/integrate) defined on this Unleash instance\n2. A list of all addon providers defined on this instance',
  },
)

export const AdminCountSchemaSchema = t.Object(
  {
    password: t.Number({ description: 'Total number of admins that have a password set.' }),
    noPassword: t.Number({
      description:
        'Total number of admins that do not have a password set. May be SSO, but may also be users that did not set a password yet.',
    }),
    service: t.Number({
      description: 'Total number of service accounts that have the admin root role.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Contains total admin counts for an Unleash instance.',
  },
)

export const AdminFeaturesQuerySchemaSchema = t.Object(
  {
    tag: t.Optional(
      t.Array(t.String({ pattern: '\\w+:\\w+' }), {
        example: ['simple:mytag'],
        description: 'Used to filter by tags. For each entry, a TAGTYPE:TAGVALUE is expected',
      }),
    ),
    namePrefix: t.Optional(
      t.String({
        example: 'demo.part1',
        description: 'A case-insensitive prefix filter for the names of feature flags',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Query parameters used to modify the list of features returned.',
  },
)

export const ConstraintSchemaSchema = t.Object(
  {
    contextName: t.String({
      example: 'appName',
      description: 'The name of the context field that this constraint should apply to.',
    }),
    operator: t.UnionEnum(
      [
        'NOT_IN',
        'IN',
        'STR_ENDS_WITH',
        'STR_STARTS_WITH',
        'STR_CONTAINS',
        'NUM_EQ',
        'NUM_GT',
        'NUM_GTE',
        'NUM_LT',
        'NUM_LTE',
        'DATE_AFTER',
        'DATE_BEFORE',
        'SEMVER_EQ',
        'SEMVER_GT',
        'SEMVER_LT',
        'SEMVER_GTE',
        'SEMVER_LTE',
        'REGEX',
        'IN_CIDR',
      ],
      {
        example: 'IN',
        description:
          'The operator to use when evaluating this constraint. For more information about the various operators, refer to [the strategy constraint operator documentation](https://docs.getunleash.io/concepts/activation-strategies#constraint-operators).',
        default: undefined,
      },
    ),
    caseInsensitive: t.Optional(
      t.Boolean({
        description:
          'Whether the operator should be case sensitive or not. Defaults to `false` (being case sensitive).',
        default: false,
      }),
    ),
    inverted: t.Optional(
      t.Boolean({
        description:
          'Whether the result should be negated or not. If `true`, will turn a `true` result into a `false` result and vice versa.',
        default: false,
      }),
    ),
    values: t.Optional(
      t.Array(t.String(), {
        example: ['my-app', 'my-other-app'],
        description:
          'The context values that should be used for constraint evaluation. Use this property instead of `value` for properties that accept multiple values.',
      }),
    ),
    value: t.Optional(
      t.String({
        minLength: 1,
        example: 'my-app',
        description:
          'The context value that should be used for constraint evaluation. Use this property instead of `values` for properties that only accept single values.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A strategy constraint. For more information, refer to [the strategy constraint reference documentation](https://docs.getunleash.io/concepts/activation-strategies#constraints)',
  },
)

export const AdminSegmentSchemaSchema = t.Object(
  {
    id: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 2,
      description: 'The ID of this segment',
    }),
    name: t.String({ example: 'ios-users', description: 'The name of this segment' }),
    description: t.Optional(
      t.Union([
        t.String({ example: 'IOS users segment', description: 'The description for this segment' }),
        t.Null(),
      ]),
    ),
    constraints: t.Array(ConstraintSchemaSchema, {
      description: 'The list of constraints that are used in this segment',
    }),
    usedInFeatures: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 3,
          description:
            'The number of feature flags that use this segment. The number also includes the any flags with pending change requests that would add this segment.',
        }),
        t.Null(),
      ]),
    ),
    usedInProjects: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 2,
          description:
            'The number of projects that use this segment. The number includes any projects with pending change requests that would add this segment.',
        }),
        t.Null(),
      ]),
    ),
    project: t.Optional(
      t.Union([
        t.String({
          example: 'red-vista',
          description:
            'The project the segment belongs to. Only present if the segment is a project-specific segment.',
        }),
        t.Null(),
      ]),
    ),
    createdBy: t.Optional(
      t.Union([
        t.String({
          example: 'someone@example.com',
          description: "The creator's email or username",
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.Date({
      example: '2023-04-12T11:13:31.960Z',
      description: 'When the segment was created',
    }),
  },
  {
    additionalProperties: false,
    description: 'A description of a [segment](https://docs.getunleash.io/concepts/segments)',
  },
)

export const SdkFlatContextSchemaSchema = t.Object(
  {
    appName: t.String({
      minLength: 1,
      example: 'My cool application.',
      description: 'The name of the application.',
    }),
    currentTime: t.Optional(
      t.Date({
        example: '2022-07-05T12:56:41+02:00',
        description:
          'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
      }),
    ),
    environment: t.Optional(
      t.String({ description: 'The environment the app is running in.', deprecated: true }),
    ),
    remoteAddress: t.Optional(
      t.String({ example: '192.168.1.1', description: "The app's IP address" }),
    ),
    sessionId: t.Optional(
      t.String({
        example: 'b65e7b23-fec0-4814-a129-0e9861ef18fc',
        description: 'An identifier for the current session',
      }),
    ),
    userId: t.Optional(
      t.String({
        example: 'username@provider.com',
        description: 'An identifier for the current user',
      }),
    ),
  },
  { description: 'The Unleash context with flattened properties' },
)

export const OverrideSchemaSchema = t.Object(
  {
    contextName: t.String({
      example: 'userId',
      description: 'The name of the context field used to determine overrides',
    }),
    values: t.Array(t.String(), {
      example: ['red', 'blue'],
      description: 'Which values that should be overriden',
    }),
  },
  {
    additionalProperties: false,
    description:
      'An override for deciding which variant should be assigned to a user based on the context name',
  },
)

export const VariantSchemaSchema = t.Object(
  {
    name: t.String({
      example: 'blue_group',
      description: 'The variants name. Is unique for this feature flag',
    }),
    weight: t.Number({
      minimum: 0,
      maximum: 1000,
      description:
        'The weight is the likelihood of any one user getting this variant. It is a number between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
    }),
    weightType: t.Optional(
      t.UnionEnum(['variable', 'fix'], {
        example: 'variable',
        description:
          'Set to fix if this variant must have exactly the weight allocated to it. If the type is variable, the weight will adjust so that the total weight of all variants adds up to 1000',
        default: undefined,
      }),
    ),
    stickiness: t.Optional(
      t.String({
        example: 'custom.context.field',
        description:
          '[Stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) is how Unleash guarantees that the same user gets the same variant every time',
      }),
    ),
    payload: t.Optional(
      t.Object(
        {
          type: t.UnionEnum(['json', 'csv', 'string', 'number'], {
            description:
              'The type of the value. Commonly used types are string, number, json and csv.',
            default: undefined,
          }),
          value: t.String({ description: 'The actual value of payload' }),
        },
        {
          additionalProperties: false,
          example: { type: 'json', value: '{"color": "red"}' },
          description: 'Extra data configured for this variant',
        },
      ),
    ),
    overrides: t.Optional(
      t.Array(OverrideSchemaSchema, {
        description:
          'Overrides assigning specific variants to specific users. The weighting system automatically assigns users to specific groups for you, but any overrides in this list will take precedence.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A variant allows for further separation of users into segments. See [our excellent documentation](https://docs.getunleash.io/concepts/feature-flag-variants#what-are-variants) for a more detailed description',
  },
)

export const PlaygroundConstraintSchemaSchema = t.Object(
  {
    contextName: t.String({
      example: 'appName',
      description: 'The name of the context field that this constraint should apply to.',
    }),
    operator: t.UnionEnum(
      [
        'NOT_IN',
        'IN',
        'STR_ENDS_WITH',
        'STR_STARTS_WITH',
        'STR_CONTAINS',
        'NUM_EQ',
        'NUM_GT',
        'NUM_GTE',
        'NUM_LT',
        'NUM_LTE',
        'DATE_AFTER',
        'DATE_BEFORE',
        'SEMVER_EQ',
        'SEMVER_GT',
        'SEMVER_LT',
        'SEMVER_GTE',
        'SEMVER_LTE',
        'REGEX',
        'IN_CIDR',
      ],
      {
        example: 'IN',
        description:
          'The operator to use when evaluating this constraint. For more information about the various operators, refer to [the strategy constraint operator documentation](https://docs.getunleash.io/concepts/activation-strategies#constraint-operators).',
        default: undefined,
      },
    ),
    caseInsensitive: t.Optional(
      t.Boolean({
        description:
          'Whether the operator should be case sensitive or not. Defaults to `false` (being case sensitive).',
        default: false,
      }),
    ),
    inverted: t.Optional(
      t.Boolean({
        description:
          'Whether the result should be negated or not. If `true`, will turn a `true` result into a `false` result and vice versa.',
        default: false,
      }),
    ),
    values: t.Optional(
      t.Array(t.String(), {
        example: ['my-app', 'my-other-app'],
        description:
          'The context values that should be used for constraint evaluation. Use this property instead of `value` for properties that accept multiple values.',
      }),
    ),
    value: t.Optional(
      t.String({
        minLength: 1,
        example: 'my-app',
        description:
          'The context value that should be used for constraint evaluation. Use this property instead of `values` for properties that only accept single values.',
      }),
    ),
    result: t.Boolean({ description: 'Whether this was evaluated as true or false.' }),
  },
  {
    additionalProperties: false,
    description:
      'A strategy constraint. For more information, refer to [the strategy constraint reference documentation](https://docs.getunleash.io/concepts/activation-strategies#constraints)',
  },
)

export const PlaygroundSegmentSchemaSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, description: "The segment's id." }),
    name: t.String({ example: 'segment A', description: 'The name of the segment.' }),
    result: t.Boolean({ description: 'Whether this was evaluated as true or false.' }),
    constraints: t.Array(PlaygroundConstraintSchemaSchema, {
      description: 'The list of constraints in this segment.',
    }),
  },
  {
    additionalProperties: false,
    description: 'The evaluated result of a segment as used by the Playground.',
  },
)

export const ParametersSchemaSchema = t.Record(t.String(), t.String(), {
  description: 'A list of parameters for a strategy',
})

export const PlaygroundStrategySchemaSchema = t.Object(
  {
    name: t.String({ description: "The strategy's name." }),
    title: t.Optional(
      t.String({ example: 'Beta rollout', description: "Description of the feature's purpose." }),
    ),
    id: t.String({
      example: '3AECCF7E-FF82-4174-8287-8EBE06079A50',
      description: "The strategy's id.",
    }),
    result: t.Union(
      [
        t.Object(
          {
            evaluationStatus: t.UnionEnum(['incomplete', 'unevaluated'], {
              description:
                "Signals that this strategy could not be evaluated. This is most likely because you're using a custom strategy that Unleash doesn't know about. The `unevaluated` result is also returned if the strategy is disabled.",
              default: undefined,
            }),
            enabled: t.Union([t.Literal(false), t.Literal('unknown')], {
              description:
                "Whether this strategy resolves to `false` or if it might resolve to `true`. Because Unleash can't evaluate the strategy, it can't say for certain whether it will be `true`, but if you have failing constraints or segments, it _can_ determine that your strategy would be `false`.",
            }),
          },
          { additionalProperties: false },
        ),
        t.Object(
          {
            evaluationStatus: t.Literal('complete', {
              description: 'Signals that this strategy was evaluated successfully.',
            }),
            enabled: t.Boolean({ description: 'Whether this strategy evaluates to true or not.' }),
            variant: t.Optional(
              t.Union([
                t.Object(
                  {
                    name: t.String({
                      example: 'red-variant',
                      description:
                        "The variant's name. If there is no variant or if the toggle is disabled, this will be `disabled`",
                    }),
                    enabled: t.Boolean({
                      description:
                        "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
                    }),
                    payload: t.Optional(
                      t.Object(
                        {
                          type: t.UnionEnum(['json', 'csv', 'string', 'number'], {
                            description: 'The format of the payload.',
                            default: undefined,
                          }),
                          value: t.String({
                            example: '{"property": "value"}',
                            description: 'The payload value stringified.',
                          }),
                        },
                        {
                          additionalProperties: false,
                          description: 'An optional payload attached to the variant.',
                        },
                      ),
                    ),
                  },
                  {
                    additionalProperties: false,
                    example: { name: 'green', enabled: true },
                    description:
                      "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of the feature's defined variants.",
                  },
                ),
                t.Null(),
              ]),
            ),
            variants: t.Optional(
              t.Array(VariantSchemaSchema, { description: 'The feature variants.' }),
            ),
          },
          { additionalProperties: false },
        ),
      ],
      {
        description:
          "The strategy's evaluation result. If the strategy is a custom strategy that Unleash can't evaluate, `evaluationStatus` will be `unknown`. Otherwise, it will be `true` or `false`",
      },
    ),
    disabled: t.Union([
      t.Boolean({
        example: false,
        description: "The strategy's status. Disabled strategies are not evaluated",
      }),
      t.Null(),
    ]),
    segments: t.Array(PlaygroundSegmentSchemaSchema, {
      description: "The strategy's segments and their evaluation results.",
    }),
    constraints: t.Array(PlaygroundConstraintSchemaSchema, {
      description: "The strategy's constraints and their evaluation results.",
    }),
    parameters: ParametersSchemaSchema,
    links: t.Object(
      {
        edit: t.String({
          example:
            '/projects/some-project/features/some-feature/strategies/edit?environmentId=some-env&strategyId= 3AECCF7E-FF82-4174-8287-8EBE06079A50',
        }),
      },
      { description: 'A set of links to actions you can perform on this strategy' },
    ),
  },
  {
    additionalProperties: false,
    description: 'An evaluated feature flag strategy as used by the Playground',
  },
)

export const AdvancedPlaygroundEnvironmentFeatureSchemaSchema = t.Object(
  {
    name: t.String({ example: 'my-feature', description: "The feature's name." }),
    environment: t.String({ example: 'development', description: "The feature's environment." }),
    context: SdkFlatContextSchemaSchema,
    projectId: t.String({
      example: 'my-project',
      description: 'The ID of the project that contains this feature.',
    }),
    strategies: t.Object(
      {
        result: t.Union([t.Boolean(), t.Literal('unknown')], {
          description:
            "The cumulative results of all the feature's strategies. Can be `true`,\n                                  `false`, or `unknown`.\n                                  This property will only be `unknown`\n                                  if one or more of the strategies can't be fully evaluated and the rest of the strategies\n                                  all resolve to `false`.",
        }),
        data: t.Array(PlaygroundStrategySchemaSchema, {
          description: 'The strategies that apply to this feature.',
        }),
      },
      {
        additionalProperties: false,
        description: "Feature's applicable strategies and cumulative results of the strategies",
      },
    ),
    isEnabledInCurrentEnvironment: t.Boolean({
      description:
        'Whether the feature is active and would be evaluated in the provided environment in a normal SDK context.',
    }),
    isEnabled: t.Boolean({
      example: true,
      description:
        "Whether this feature is enabled or not in the current environment.\n                          If a feature can't be fully evaluated (that is, `strategies.result` is `unknown`),\n                          this will be `false` to align with how client SDKs treat unresolved feature states.",
    }),
    variant: t.Union([
      t.Object(
        {
          name: t.String({
            example: 'red-variant',
            description:
              "The variant's name. If there is no variant or if the flag is disabled, this will be `disabled`",
          }),
          enabled: t.Boolean({
            description:
              "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
          }),
          payload: t.Optional(
            t.Object(
              {
                type: t.String({ description: 'The format of the payload.' }),
                value: t.String({
                  example: '{"property": "value"}',
                  description: 'The payload value stringified.',
                }),
              },
              {
                additionalProperties: false,
                description: 'An optional payload attached to the variant.',
              },
            ),
          ),
          feature_enabled: t.Optional(
            t.Boolean({
              description:
                'Whether the feature is enabled or not. If the feature is disabled, this property will be `false`',
            }),
          ),
        },
        {
          additionalProperties: false,
          example: { name: 'green', enabled: true },
          description:
            "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of the feature's defined variants.",
        },
      ),
      t.Null(),
    ]),
    variants: t.Array(VariantSchemaSchema, { description: 'The feature variants.' }),
  },
  {
    additionalProperties: false,
    description: 'A simplified feature flag model intended for the Unleash playground.',
  },
)

export const AdvancedPlaygroundFeatureSchemaSchema = t.Object(
  {
    name: t.String({ example: 'my-feature', description: "The feature's name." }),
    projectId: t.String({
      example: 'my-project',
      description: 'The ID of the project that contains this feature.',
    }),
    environments: t.Record(t.String(), t.Array(AdvancedPlaygroundEnvironmentFeatureSchemaSchema), {
      description: 'The lists of features that have been evaluated grouped by environment.',
    }),
  },
  {
    additionalProperties: false,
    description: 'A simplified feature flag model intended for the Unleash playground.',
  },
)

export const SdkContextSchemaSchema = t.Object(
  {
    appName: t.String({
      minLength: 1,
      example: 'My cool application.',
      description: 'The name of the application.',
    }),
    currentTime: t.Optional(
      t.Date({
        example: '2022-07-05T12:56:41+02:00',
        description:
          'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
      }),
    ),
    environment: t.Optional(
      t.String({ description: 'The environment the app is running in.', deprecated: true }),
    ),
    properties: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { customContextField: 'this is one!', otherCustomField: '3' },
        description: 'Additional Unleash context properties',
      }),
    ),
    remoteAddress: t.Optional(
      t.String({ example: '192.168.1.1', description: "The app's IP address" }),
    ),
    sessionId: t.Optional(
      t.String({
        example: 'b65e7b23-fec0-4814-a129-0e9861ef18fc',
        description: 'An identifier for the current session',
      }),
    ),
    userId: t.Optional(
      t.String({
        example: 'username@provider.com',
        description: 'An identifier for the current user',
      }),
    ),
  },
  { description: 'The Unleash context as modeled in client SDKs' },
)

export const AdvancedPlaygroundRequestSchemaSchema = t.Object(
  {
    environments: t.Array(t.String({ pattern: '^[a-zA-Z0-9~_.-]+$', minLength: 1 }), {
      minItems: 1,
      example: ['development', 'production'],
      description: 'The environments to evaluate toggles in.',
    }),
    projects: t.Optional(
      t.Union(
        [
          t.Array(t.String(), {
            example: ['my-project'],
            description: 'A list of projects to check for toggles in.',
          }),
          t.Literal('*', { description: 'Check toggles in all projects.' }),
        ],
        { description: 'A list of projects to check for toggles in.' },
      ),
    ),
    context: SdkContextSchemaSchema,
  },
  {
    description:
      'Data for the playground API to evaluate toggles in advanced mode with environment and context multi selection',
  },
)

export const AdvancedPlaygroundResponseSchemaSchema = t.Object(
  {
    input: AdvancedPlaygroundRequestSchemaSchema,
    features: t.Array(AdvancedPlaygroundFeatureSchemaSchema, {
      description: 'The list of features that have been evaluated.',
    }),
    warnings: t.Optional(
      t.Object(
        {
          invalidContextProperties: t.Optional(
            t.Array(t.String(), {
              description:
                'A list of top-level context properties that were provided as input that are not valid due to being the wrong type.',
            }),
          ),
        },
        { description: 'Warnings that occurred during evaluation.' },
      ),
    ),
  },
  {
    additionalProperties: false,
    description: 'The state of all features given the provided input.',
  },
)

export const ApiTokenSchemaSchema = t.Object(
  {
    appName: t.Optional(
      t.String({
        example: 'checkout-service',
        description:
          'The immutable appName of the explicitly associated Application, when configured.',
      }),
    ),
    secret: t.Optional(
      t.Union([
        t.String({
          example: 'project:environment.xyzrandomstring',
          description: 'The token used for authentication.',
        }),
        t.Null(),
      ]),
    ),
    tokenName: t.String({
      example: 'some-user',
      description: 'A unique name for this particular token',
    }),
    type: t.UnionEnum(['client', 'admin', 'frontend', 'backend'], {
      example: 'client',
      description: 'The type of API token',
      default: undefined,
    }),
    environment: t.Optional(
      t.String({
        example: 'development',
        description: 'The environment the token has access to.',
        default: 'development',
      }),
    ),
    project: t.Optional(
      t.String({
        example: 'developerexperience',
        description: 'The project this token belongs to.',
      }),
    ),
    projects: t.Array(t.String(), {
      example: ['developerexperience', 'enterprisegrowth'],
      description:
        'The list of projects this token has access to. If the token has access to specific projects they will be listed here. If the token has access to all projects it will be represented as `[*]`',
    }),
    expiresAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-04-19T08:15:14.000Z',
          description:
            "The token's expiration date. NULL if the token doesn't have an expiration set.",
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.Date({
      example: '2023-04-19T08:15:14.000Z',
      description: 'When the token was created.',
    }),
    seenAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-04-19T08:15:14.000Z',
          description:
            'When the token was last seen/used to authenticate with. NULL if the token has not yet been used for authentication.',
        }),
        t.Null(),
      ]),
    ),
    alias: t.Optional(
      t.Union([
        t.String({
          example: 'randomid-or-some-alias',
          description:
            "Alias is no longer in active use and will often be NULL. It's kept around as a way of allowing old proxy tokens created with the old metadata format to keep working.",
        }),
        t.Null(),
      ]),
    ),
    secure: t.Optional(
      t.Union([
        t.Boolean({
          example: true,
          description:
            'True if using the new api token format. This means copy token will no longer work',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'An overview of an [Unleash API token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys).',
  },
)

export const ApiTokensSchemaSchema = t.Object(
  { tokens: t.Array(ApiTokenSchemaSchema, { description: 'A list of Unleash API tokens.' }) },
  {
    additionalProperties: false,
    description:
      'An object with [Unleash API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys)',
  },
)

export const ApplicationCreatedSchemaSchema = t.Object(
  {
    appName: t.String({
      example: 'checkout-service',
      description: 'The name SDKs report and tokens link to.',
    }),
    description: t.Union([
      t.String({
        example: 'Payment and basket service',
        description: 'What the application does.',
      }),
      t.Null(),
    ]),
    createdAt: t.Date({
      example: '2026-11-20T09:12:00.000Z',
      description: 'When the application was created.',
    }),
  },
  { additionalProperties: false, description: 'An application that was created in Unleash.' },
)

export const ApplicationEnvironmentInstancesSchemaSchema = t.Object(
  {
    instances: t.Array(
      t.Object(
        {
          instanceId: t.String({
            example: 'b77f3d13-5f48-4a7b-a3f4-a449b97ce43a',
            description:
              'A unique identifier identifying the instance of the application running the SDK. Often changes based on execution environment. For instance: two pods in Kubernetes will have two different instanceIds',
          }),
          sdkVersion: t.Optional(
            t.Union([
              t.String({
                example: 'unleash-client-java:7.0.0',
                description:
                  'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
              }),
              t.Null(),
            ]),
          ),
          clientIp: t.Optional(
            t.Union([
              t.String({
                example: '192.168.0.1',
                description:
                  'An IP address identifying the instance of the application running the SDK',
              }),
              t.Null(),
            ]),
          ),
          lastSeen: t.Optional(
            t.Date({
              example: '2023-04-19T08:15:14.000Z',
              description: 'The last time the application environment instance was seen',
            }),
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'A list of instances' },
    ),
  },
  {
    additionalProperties: false,
    description:
      'Data about an application environment instances that are connected to Unleash via an SDK.',
  },
)

export const ApplicationEnvironmentIssuesSchemaSchema = t.Object(
  {
    missingFeatures: t.Array(t.String(), {
      example: ['feature1', 'feature2'],
      description: 'The list of features that are missing in Unleash',
    }),
    outdatedSdks: t.Array(t.String(), {
      example: ['unleash-client-node:5.4.0', 'unleash-client-node:5.3.0'],
      description: 'The list of used SDKs that are outdated',
    }),
  },
  {
    additionalProperties: false,
    description: 'This list of issues that might be wrong with the application',
  },
)

export const ApplicationOverviewEnvironmentSchemaSchema = t.Object(
  {
    name: t.String({ example: 'production', description: 'Name of the application environment' }),
    instanceCount: t.Number({
      example: 5,
      description: 'The number of instances of the application environment',
    }),
    sdks: t.Array(t.String(), {
      example: ['unleash-client-node:5.4.0', 'unleash-client-node:5.3.0'],
      description: 'SDKs used in the application environment',
    }),
    frontendSdks: t.Array(t.String(), {
      example: ['unleash-client-js:3.7.5'],
      description: 'Frontend SDKs used in the application environment',
    }),
    backendSdks: t.Array(t.String(), {
      example: ['unleash-client-node:5.4.0'],
      description: 'Backend SDKs used in the application environment',
    }),
    lastSeen: t.Union([
      t.Date({
        example: '2023-04-19T08:15:14.000Z',
        description: 'The last time the application environment was seen',
      }),
      t.Null(),
    ]),
    issues: ApplicationEnvironmentIssuesSchemaSchema,
  },
  { additionalProperties: false, description: 'Data about an application environment' },
)

export const ApplicationOverviewIssuesSchemaSchema = t.Object(
  {
    missingStrategies: t.Array(t.String(), {
      example: ['feature1', 'feature2'],
      description: 'The list of strategies that are missing from Unleash',
    }),
  },
  {
    additionalProperties: false,
    description: 'This list of issues that might be wrong with the application',
  },
)

export const ApplicationOverviewSchemaSchema = t.Object(
  {
    projects: t.Array(t.String(), {
      example: ['default', 'payment'],
      description: 'The list of projects the application has been using.',
    }),
    featureCount: t.Number({
      example: 5,
      description: 'The number of features the application has been using.',
    }),
    environments: t.Array(ApplicationOverviewEnvironmentSchemaSchema, {
      description: 'The list of environments the application has been using.',
    }),
    issues: ApplicationOverviewIssuesSchemaSchema,
  },
  {
    additionalProperties: false,
    description: "Data about an application that's connected to Unleash via an SDK.",
  },
)

export const ApplicationUsageSchemaSchema = t.Object(
  {
    project: t.String({ example: 'main-project', description: 'Name of the project' }),
    environments: t.Array(t.String(), {
      example: ['development', 'production'],
      description: 'Which environments have been accessed in this project.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Data about an project that have been used by applications.',
  },
)

export const ApplicationSchemaSchema = t.Object(
  {
    appName: t.String({ example: 'accounting', description: 'Name of the application' }),
    sdkVersion: t.Optional(
      t.String({
        example: 'unleash-client-java:8.0.0',
        description:
          'Which SDK and version the application reporting uses. Typically represented as `<identifier>:<version>`',
      }),
    ),
    strategies: t.Optional(
      t.Array(t.String(), {
        example: ['standard', 'gradualRollout', 'mySpecialCustomStrategy'],
        description:
          'Which [strategies](https://docs.getunleash.io/concepts#activation-strategies) the application has loaded. Useful when trying to figure out if your [custom strategy](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) has been loaded in the SDK',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Application for reporting page visits',
        description:
          'Extra information added about the application reporting the metrics. Only present if added via the Unleash Admin interface',
      }),
    ),
    url: t.Optional(
      t.String({
        example: 'https://github.com/Unleash/unleash-proxy-client-js',
        description:
          'A link to reference the application reporting the metrics. Could for instance be a GitHub link to the repository of the application',
      }),
    ),
    color: t.Optional(
      t.String({
        example: 'red',
        description:
          "The CSS color that is used to color the application's entry in the application list",
      }),
    ),
    icon: t.Optional(
      t.String({
        example: 'https://github.com/favicon.ico',
        description:
          "An URL to an icon file to be used for the applications's entry in the application list",
      }),
    ),
    usage: t.Optional(
      t.Array(ApplicationUsageSchemaSchema, {
        description: 'The list of projects the application has been using.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: "Data about an application that's connected to Unleash via an SDK.",
  },
)

export const ApplicationsSchemaSchema = t.Object(
  {
    total: t.Integer({
      maximum: 9007199254740991,
      example: 50,
      description: 'The total number of project applications.',
    }),
    applications: t.Array(ApplicationSchemaSchema, {
      description: 'The list of applications that have connected to this Unleash instance.',
    }),
  },
  {
    additionalProperties: false,
    description:
      'An object containing a list of applications that have connected to Unleash via an SDK.',
  },
)

export const BatchFeaturesSchemaSchema = t.Object(
  {
    features: t.Array(t.String(), {
      example: ['my-feature-4', 'my-feature-5', 'my-feature-6'],
      description: 'List of feature flag names',
    }),
  },
  { description: 'A list of feature flag names for batch operations' },
)

export const BatchStaleSchemaSchema = t.Object(
  {
    features: t.Array(t.String({ example: 'my-feature-5', description: 'A feature name' }), {
      example: ['my-feature-1', 'my-feature-2', 'my-feature-3'],
      description: 'A list of features to mark as (not) stale',
    }),
    stale: t.Boolean({
      example: true,
      description:
        'Whether the list of features should be marked as stale or not stale. If `true`, the features will be marked as stale. If `false`, the features will be marked as not stale.',
    }),
  },
  {
    description:
      'A list of features to operate on and whether they should be marked as stale or as not stale.',
  },
)

export const DateSchemaSchema = t.Union(
  [
    t.Date({
      example: '2023-07-27T11:23:44Z',
      description:
        'An [RFC-3339](https://www.rfc-editor.org/rfc/rfc3339.html)-compliant timestamp.',
    }),
    t.Integer({
      maximum: 9007199254740991,
      example: 1690449593,
      description: 'A [UNIX timestamp](https://en.wikipedia.org/wiki/Unix_time).',
    }),
  ],
  {
    description: 'A representation of a date. Either as a date-time string or as a UNIX timestamp.',
  },
)

export const BulkRegistrationSchemaSchema = t.Object(
  {
    connectVia: t.Optional(
      t.Array(t.Object({ appName: t.String(), instanceId: t.String() }), {
        example: [{ appName: 'unleash-edge', instanceId: 'edge-pod-bghzv5' }],
        description:
          'A list of applications this app registration has been registered through. If connected directly to Unleash, this is an empty list. \n This can be used in later visualizations to tell how many levels of proxy or Edge instances our SDKs have connected through',
      }),
    ),
    appName: t.String({
      example: 'Ingress load balancer',
      description: 'The name of the application that is evaluating toggles',
    }),
    environment: t.String({
      example: 'development',
      description: 'Which environment the application is running in',
    }),
    instanceId: t.String({
      example: 'application-name-dacb1234',
      description:
        'A [(somewhat) unique identifier](https://docs.getunleash.io/sdks/node#advanced-usage) for the application',
    }),
    interval: t.Optional(
      t.Number({
        example: 10,
        description: 'How often (in seconds) the application refreshes its features',
      }),
    ),
    started: t.Optional(DateSchemaSchema),
    strategies: t.Optional(
      t.Array(t.String(), {
        example: ['standard', 'gradualRollout'],
        description:
          'Enabled [strategies](https://docs.getunleash.io/concepts/activation-strategies) in the application',
      }),
    ),
    projects: t.Optional(
      t.Array(t.String(), {
        example: ['projectA', 'projectB'],
        description: 'The list of projects used in the application',
      }),
    ),
    sdkVersion: t.Optional(
      t.String({
        example: 'unleash-client-java:8.0.0',
        description: 'The version the sdk is running. Typically <client>:<version>',
      }),
    ),
    sdkType: t.Optional(
      t.Union([
        t.Union([t.Literal('frontend'), t.Literal('backend'), t.Null()], {
          example: 'backend',
          description: 'The sdk type',
        }),
        t.Null(),
      ]),
    ),
    sdkFlavor: t.Optional(
      t.String({
        maxLength: 256,
        example: 'unleash-openfeature-node-provider',
        description:
          'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider), forwarded by Edge so adoption of the integration can be tracked alongside sdkVersion.',
      }),
    ),
    sdkFlavorVersion: t.Optional(
      t.String({
        maxLength: 32,
        example: '1.0.1',
        description: 'The version of the integration identified by sdkFlavor.',
      }),
    ),
  },
  {
    description:
      "An application registration. Defines the format POSTed by our backend SDKs when they're starting up",
  },
)

export const ClientMetricsEnvSchemaSchema = t.Object(
  {
    featureName: t.String({
      example: 'my.special.feature',
      description: 'Name of the feature checked by the SDK',
    }),
    appName: t.String({
      example: 'accounting',
      description: 'The name of the application the SDK is being used in',
    }),
    environment: t.String({
      example: 'development',
      description: 'Which environment the SDK is being used in',
    }),
    timestamp: t.Optional(DateSchemaSchema),
    yes: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 974,
        description: 'How many times the toggle evaluated to true',
      }),
    ),
    no: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 50,
        description: 'How many times the toggle evaluated to false',
      }),
    ),
    variants: t.Optional(
      t.Record(t.String(), t.Integer({ minimum: 0, maximum: 9007199254740991 }), {
        example: { variantA: 15, variantB: 25, variantC: 5 },
        description: 'How many times each variant was returned',
      }),
    ),
  },
  { description: 'Used for reporting feature evaluation results from SDKs' },
)

export const ImpactMetricsSchemaSchema = t.Union(
  [
    t.Object({
      name: t.String({ example: 'my-counter', description: 'Name of the impact metric' }),
      help: t.String({
        example: 'Counts the number of operations',
        description: 'Human-readable description of what the metric measures',
      }),
      type: t.UnionEnum(['counter', 'gauge'], {
        example: 'counter',
        description: 'Type of the metric',
        default: undefined,
      }),
      samples: t.Array(
        t.Object(
          {
            value: t.Number({ example: 10, description: 'The value of the metric sample' }),
            labels: t.Optional(
              t.Record(t.String(), t.Union([t.String(), t.Number()]), {
                example: { application: 'my-app', environment: 'production' },
                description: 'Optional labels for the metric sample',
              }),
            ),
          },
          { description: 'A sample of a numeric metric with a value and optional labels' },
        ),
        { description: 'Samples of the numeric metric' },
      ),
    }),
    t.Object({
      name: t.String({ example: 'my-histogram', description: 'Name of the impact metric' }),
      help: t.String({
        example: 'Measures request duration',
        description: 'Human-readable description of what the metric measures',
      }),
      type: t.Literal('histogram', { example: 'histogram', description: 'Type of the metric' }),
      samples: t.Array(
        t.Object(
          {
            count: t.Number({ example: 100, description: 'Total count of observations' }),
            sum: t.Number({ example: 1500, description: 'Sum of all observed values' }),
            buckets: t.Array(
              t.Object({
                le: t.Union([t.Number(), t.Literal('+Inf')], {
                  example: 0.5,
                  description: 'Upper bound of the bucket',
                }),
                count: t.Number({
                  example: 30,
                  description: 'Count of observations in this bucket',
                }),
              }),
              { description: 'Histogram buckets' },
            ),
            labels: t.Optional(
              t.Record(t.String(), t.Union([t.String(), t.Number()]), {
                example: { application: 'my-app', environment: 'production' },
                description: 'Optional labels for the metric sample',
              }),
            ),
          },
          {
            description:
              'A sample of a histogram metric with count, sum, buckets and optional labels',
          },
        ),
        { description: 'Samples of the histogram metric' },
      ),
    }),
  ],
  { description: 'Used for reporting impact metrics from SDKs' },
)

export const BulkMetricsSchemaSchema = t.Object(
  {
    applications: t.Array(BulkRegistrationSchemaSchema, {
      description: 'A list of applications registered by an Unleash SDK',
    }),
    metrics: t.Array(ClientMetricsEnvSchemaSchema, {
      description:
        'a list of client usage metrics registered by downstream providers. (Typically Unleash Edge)',
    }),
    impactMetrics: t.Optional(
      t.Array(ImpactMetricsSchemaSchema, {
        description:
          'a list of custom impact metrics registered by downstream providers. (Typically Unleash Edge)',
      }),
    ),
    seenTokens: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of API tokens observed by downstream providers. (Typically Unleash Edge)',
      }),
    ),
  },
  {
    description:
      'A batch of metrics accumulated by Edge (or other compatible applications). Includes both application registrations as well usage metrics from clients',
  },
)

export const BulkToggleFeaturesSchemaSchema = t.Object(
  {
    features: t.Array(t.String({ description: 'The feature name we want to toggle' }), {
      example: ['feature-a', 'feature-b'],
      description: 'The features that we want to bulk toggle',
    }),
  },
  { description: 'The feature list used for bulk toggle operations' },
)

export const ChangePasswordSchemaSchema = t.Object(
  {
    token: t.String({
      example: '$2a$15$QzeW/y5/MEppCWVEkoX5euejobYOLSd4We21LQjjKlWH9l2I3wCke',
      description:
        'A reset token used to validate that the user is allowed to change the password.',
    }),
    password: t.String({
      example: 'correct horse battery staple',
      description: 'The new password for the user',
    }),
  },
  {
    additionalProperties: false,
    description: 'Change password as long as the token is a valid token',
  },
)

export const ClientApplicationSchemaSchema = t.Object(
  {
    appName: t.String({
      minLength: 1,
      example: 'example-app',
      description:
        'An identifier for the app that uses the sdk, should be static across SDK restarts',
    }),
    instanceId: t.Optional(
      t.String({
        example: 'b77f3d13-5f48-4a7b-a3f4-a449b97ce43a',
        description:
          'A unique identifier identifying the instance of the application running the SDK. Often changes based on execution environment. For instance: two pods in Kubernetes will have two different instanceIds',
      }),
    ),
    sdkVersion: t.Optional(
      t.String({
        example: 'unleash-client-java:7.0.0',
        description:
          'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
      }),
    ),
    platformName: t.Optional(
      t.String({
        example: '.NET Core',
        description:
          'The platform the application is running on. For languages that compile to binaries, this can be omitted',
      }),
    ),
    platformVersion: t.Optional(
      t.String({
        example: '3.1',
        description:
          'The version of the platform the application is running on. Languages that compile to binaries, this is expected to be the compiler version used to assemble the binary.',
      }),
    ),
    yggdrasilVersion: t.Optional(
      t.String({
        example: '1.0.0',
        description:
          'The semantic version of the Yggdrasil engine used by the client. If the client is using a native engine this can be omitted.',
      }),
    ),
    specVersion: t.Optional(
      t.String({
        example: '3.0.0',
        description: 'The version of the Unleash client specification the client supports',
      }),
    ),
    sdkFlavor: t.Optional(
      t.String({
        maxLength: 256,
        example: 'unleash-openfeature-node-provider',
        description:
          'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider). Sent so adoption of the integration can be tracked alongside sdkVersion.',
      }),
    ),
    sdkFlavorVersion: t.Optional(
      t.String({
        maxLength: 32,
        example: '1.0.1',
        description:
          'The version of the integration identified by sdk flavor, that has been built on top of an Unleash SDK',
      }),
    ),
    interval: t.Number({
      minimum: 0,
      example: 10,
      description: 'How often (in seconds) does the client refresh its toggles',
    }),
    started: t.Union([t.Date(), t.Number()], {
      example: '2023-06-13T16:35:00.000Z',
      description: 'Either an RFC-3339 timestamp or a unix timestamp in seconds',
    }),
    strategies: t.Array(t.String(), {
      example: ['default', 'gradualRollout', 'remoteAddress'],
      description: 'Which strategies the SDKs runtime knows about',
    }),
  },
  { description: 'A client application is an instance of one of our SDKs' },
)

export const StrategyVariantSchemaSchema = t.Object(
  {
    name: t.String({
      example: 'blue_group',
      description: 'The variant name. Must be unique for this feature flag',
    }),
    weight: t.Integer({
      minimum: 0,
      maximum: 1000,
      description:
        'The weight is the likelihood of any one user getting this variant. It is an integer between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
    }),
    weightType: t.UnionEnum(['variable', 'fix'], {
      example: 'fix',
      description:
        'Set to `fix` if this variant must have exactly the weight allocated to it. If the type is `variable`, the weight will adjust so that the total weight of all variants adds up to 1000. Refer to the [variant weight documentation](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight).',
      default: undefined,
    }),
    stickiness: t.String({
      example: 'custom.context.field',
      description:
        'The [stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) to use for distribution of this variant. Stickiness is how Unleash guarantees that the same user gets the same variant every time',
    }),
    payload: t.Optional(
      t.Object(
        {
          type: t.UnionEnum(['json', 'csv', 'string', 'number'], {
            description:
              'The type of the value. Commonly used types are string, number, json and csv.',
            default: undefined,
          }),
          value: t.String({ description: 'The actual value of payload' }),
        },
        {
          example: { type: 'json', value: '{"color": "red"}' },
          description: 'Extra data configured for this variant',
        },
      ),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Strategy variants allow you to attach any data to strategies instead of only returning `true`/`false`. Strategy variants take precedence over environment-level variants.',
  },
)

export const FeatureStrategySchemaSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '6b5157cb-343a-41e7-bfa3-7b4ec3044840',
        description: 'A uuid for the feature strategy',
      }),
    ),
    name: t.String({ example: 'flexibleRollout', description: 'The name or type of strategy' }),
    title: t.Optional(
      t.Union([
        t.String({
          example: 'Gradual Rollout 25-Prod',
          description: 'A descriptive title for the strategy',
        }),
        t.Null(),
      ]),
    ),
    disabled: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
        }),
        t.Null(),
      ]),
    ),
    featureName: t.Optional(
      t.String({
        example: 'myAwesomeFeature',
        description: 'The name or feature the strategy is attached to',
      }),
    ),
    sortOrder: t.Optional(
      t.Number({ example: 9999, description: 'The order of the strategy in the list' }),
    ),
    segments: t.Optional(
      t.Array(t.Number(), {
        example: [1, 2],
        description: 'A list of segment ids attached to the strategy',
      }),
    ),
    constraints: t.Optional(
      t.Array(ConstraintSchemaSchema, {
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      }),
    ),
    variants: t.Optional(
      t.Array(StrategyVariantSchemaSchema, { description: 'Strategy level variants' }),
    ),
    parameters: t.Optional(ParametersSchemaSchema),
  },
  {
    additionalProperties: false,
    description: 'A single activation strategy configuration schema for a feature',
  },
)

export const DependentFeatureSchemaSchema = t.Object(
  {
    feature: t.String({
      example: 'parent_feature',
      description: 'The name of the feature we depend on.',
    }),
    enabled: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the parent feature should be enabled. When `false` variants are ignored. `true` by default.',
      }),
    ),
    variants: t.Optional(
      t.Array(t.String(), {
        example: ['variantA', 'variantB'],
        description:
          'The list of variants the parent feature should resolve to. Leave empty when you only want to check the `enabled` status.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Feature dependency on a parent feature in read model',
  },
)

export const ClientFeatureSchemaSchema = t.Object(
  {
    name: t.String({
      example: 'new.payment.flow.stripe',
      description: 'The unique name of a feature flag. Is validated to be URL safe on creation',
    }),
    type: t.Optional(
      t.String({
        example: 'release',
        description:
          'What kind of feature flag is this. Refer to the documentation on [feature flag types](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types) for more information',
      }),
    ),
    enabled: t.Boolean({
      example: true,
      description:
        'Whether the feature flag is enabled for the current API key or not. This is ANDed with the evaluation results of the strategies list, so if this is false, the evaluation result will always be false',
    }),
    impressionData: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'Set to true if SDKs should trigger [impression events](https://docs.getunleash.io/concepts/impression-data) when this flag is evaluated',
        }),
        t.Null(),
      ]),
    ),
    project: t.Optional(
      t.String({
        example: 'new.payment.flow',
        description: 'Which project this feature flag belongs to',
      }),
    ),
    strategies: t.Optional(
      t.Array(FeatureStrategySchemaSchema, {
        description:
          'Evaluation strategies for this flag. Each entry in this list will be evaluated and ORed together',
      }),
    ),
    variants: t.Optional(
      t.Union([
        t.Array(VariantSchemaSchema, {
          description:
            '[Variants](https://docs.getunleash.io/concepts/feature-flag-variants#what-are-variants) configured for this flag',
        }),
        t.Null(),
      ]),
    ),
    dependencies: t.Optional(
      t.Array(DependentFeatureSchemaSchema, { description: 'Feature dependencies for this flag' }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Feature flag configuration used by SDKs to evaluate state of a flag',
  },
)

export const ClientSegmentSchemaSchema = t.Object(
  {
    id: t.Number({ description: "The segment's id." }),
    name: t.Optional(t.String({ example: 'segment A', description: 'The name of the segment.' })),
    constraints: t.Array(ConstraintSchemaSchema, {
      description: 'List of constraints that determine which users are part of the segment',
    }),
  },
  {
    additionalProperties: false,
    description: 'Represents a client API segment of users defined by a set of constraints.',
  },
)

export const ClientFeaturesDeltaSchemaSchema = t.Object(
  {
    events: t.Array(
      t.Union([
        t.Object({
          eventId: t.Number(),
          type: t.Literal('feature-updated'),
          feature: ClientFeatureSchemaSchema,
        }),
        t.Object({
          eventId: t.Number(),
          type: t.Literal('feature-removed'),
          featureName: t.String(),
          project: t.String(),
        }),
        t.Object({
          eventId: t.Number(),
          type: t.Literal('segment-updated'),
          segment: ClientSegmentSchemaSchema,
        }),
        t.Object({
          eventId: t.Number(),
          type: t.Literal('segment-removed'),
          segmentId: t.Number(),
        }),
        t.Object({
          eventId: t.Number(),
          type: t.Literal('hydration'),
          features: t.Array(ClientFeatureSchemaSchema),
          segments: t.Array(ClientSegmentSchemaSchema),
        }),
      ]),
      { description: 'A list of delta events.' },
    ),
  },
  { description: 'Schema for delta updates of feature configurations.' },
)

export const ClientFeaturesQuerySchemaSchema = t.Object(
  {
    tag: t.Optional(
      t.Array(t.Array(t.String()), {
        example: [['simple:payment', 'simple:stripejourney']],
        description: 'Features tagged with one of these tags are included',
      }),
    ),
    project: t.Optional(
      t.Array(t.String(), {
        example: ['new.payment.flow'],
        description:
          'Features that are part of these projects are included in this response. This is now handled by API tokens and was marked as deprecated in v5',
        deprecated: true,
      }),
    ),
    namePrefix: t.Optional(
      t.String({
        example: 'payment',
        description:
          'Features are filtered to only include features whose name starts with this prefix',
      }),
    ),
    environment: t.Optional(
      t.String({
        description:
          'Strategies for the feature flag configured for this environment are included. This is now handled by API tokens and was marked as deprecated in v5',
        deprecated: true,
      }),
    ),
    inlineSegmentConstraints: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Set to true if requesting client does not support Unleash-Client-Specification 4.2.2 or newer. Modern SDKs will have this set to false, since they will be able to merge constraints and segments themselves',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Query parameters active for a client features request',
  },
)

export const ClientFeaturesSchemaSchema = t.Object(
  {
    version: t.Number({
      minimum: 0,
      example: 2,
      description:
        'A version number for the format used in the response. Most Unleash instances now return version 2, which includes segments as a separate array',
    }),
    features: t.Array(ClientFeatureSchemaSchema, {
      description: 'A list of feature flags with their configuration',
    }),
    segments: t.Optional(
      t.Array(ClientSegmentSchemaSchema, {
        description:
          'A list of [Segments](https://docs.getunleash.io/concepts/segments) configured for this Unleash instance',
      }),
    ),
    query: t.Optional(ClientFeaturesQuerySchemaSchema),
  },
  { description: 'Configuration data for backend SDKs for evaluating feature flags.' },
)

export const ClientMetricsSchemaSchema = t.Object(
  {
    appName: t.String({
      minLength: 1,
      example: 'insurance-selector',
      description: 'The name of the application that is evaluating toggles',
    }),
    instanceId: t.Optional(
      t.String({
        example: 'application-name-dacb1234',
        description:
          'A [(somewhat) unique identifier](https://docs.getunleash.io/sdks/node#advanced-usage) for the application',
      }),
    ),
    sdkVersion: t.Optional(
      t.String({
        example: 'unleash-client-java:7.0.0',
        description:
          'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
      }),
    ),
    platformName: t.Optional(
      t.String({
        example: '.NET Core',
        description:
          'The platform the application is running on. For languages that compile to binaries, this can be omitted',
      }),
    ),
    platformVersion: t.Optional(
      t.String({
        example: '3.1',
        description:
          'The version of the platform the application is running on. Languages that compile to binaries, this is expected to be the compiler version used to assemble the binary.',
      }),
    ),
    yggdrasilVersion: t.Optional(
      t.String({
        example: '1.0.0',
        description:
          'The semantic version of the Yggdrasil engine used by the client. If the client is using a native engine this can be omitted.',
      }),
    ),
    specVersion: t.Optional(
      t.String({
        example: '3.0.0',
        description: 'The version of the Unleash client specification the client supports',
      }),
    ),
    sdkFlavor: t.Optional(
      t.String({
        maxLength: 256,
        example: 'unleash-openfeature-node-provider',
        description:
          'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider). Sent so adoption of the integration can be tracked alongside sdkVersion.',
      }),
    ),
    sdkFlavorVersion: t.Optional(
      t.String({
        maxLength: 32,
        example: '1.0.1',
        description:
          'The version of the integration identified by sdk flavor, that has been built on top of an Unleash SDK',
      }),
    ),
    bucket: t.Optional(
      t.Union([
        t.Object(
          {
            start: DateSchemaSchema,
            stop: DateSchemaSchema,
            toggles: t.Record(
              t.String(),
              t.Object({
                yes: t.Optional(
                  t.Number({
                    minimum: 0,
                    example: 974,
                    description: 'How many times the toggle evaluated to true',
                  }),
                ),
                no: t.Optional(
                  t.Integer({
                    minimum: 0,
                    maximum: 9007199254740991,
                    example: 50,
                    description: 'How many times the toggle evaluated to false',
                  }),
                ),
                variants: t.Optional(
                  t.Union([
                    t.Record(t.String(), t.Integer({ minimum: 0, maximum: 9007199254740991 }), {
                      example: { variantA: 15, variantB: 25, variantC: 5 },
                      description:
                        'An object describing how many times each variant was returned. Variant names are used as properties, and the number of times they were exposed is the corresponding value (i.e. `{ [variantName]: number }`).',
                    }),
                    t.Null(),
                  ]),
                ),
              }),
              {
                example: {
                  myCoolToggle: { yes: 25, no: 42, variants: { blue: 6, green: 15, red: 46 } },
                  myOtherToggle: { yes: 0, no: 100 },
                },
                description: 'an object containing feature names with yes/no plus variant usage',
              },
            ),
          },
          {
            description:
              'Holds all metrics gathered over a window of time. Typically 1 hour wide. May be omitted or null when the request only carries impact metrics.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  { description: 'Client usage metrics, accumulated in buckets of hour by hour by default' },
)

export const CloneFeatureSchemaSchema = t.Object(
  {
    name: t.String({ example: 'new-feature', description: 'The name of the new feature' }),
    replaceGroupId: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether to use the new feature name as its group ID or not. Group ID is used for calculating [stickiness](https://docs.getunleash.io/concepts/stickiness#calculation). Defaults to true.',
      }),
    ),
  },
  { description: 'Copy of a feature with a new name' },
)

export const LegalValueSchemaSchema = t.Object(
  {
    value: t.String({ example: '#c154c1', description: 'The valid value' }),
    description: t.Optional(
      t.String({ example: 'Deep fuchsia', description: 'Describes this specific legal value' }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Describes a legal value. Typically used to limit possible values for contextFields or strategy properties',
  },
)

export const ContextFieldSchemaSchema = t.Object(
  {
    name: t.String({ example: 'userId', description: 'The name of the context field' }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Used to uniquely identify users',
          description: 'The description of the context field.',
        }),
        t.Null(),
      ]),
    ),
    stickiness: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Does this context field support being used for [stickiness](https://docs.getunleash.io/concepts/stickiness) calculations',
      }),
    ),
    sortOrder: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 900,
        description:
          'Used when sorting a list of context fields. Is also used as a tiebreaker if a list of context fields is sorted alphabetically.',
      }),
    ),
    createdAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-06-29T10:19:00.000Z',
          description: 'When this context field was created',
        }),
        t.Null(),
      ]),
    ),
    usedInFeatures: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 3,
          description: 'Number of projects where this context field is used in',
        }),
        t.Null(),
      ]),
    ),
    usedInProjects: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 2,
          description: 'Number of projects where this context field is used in',
        }),
        t.Null(),
      ]),
    ),
    legalValues: t.Optional(
      t.Array(LegalValueSchemaSchema, {
        description:
          'Allowed values for this context field schema. Can be used to narrow down accepted input',
      }),
    ),
    project: t.Optional(
      t.String({
        example: 'my-project',
        description: 'The project this context field belongs to (if it is project-specific)',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A representation of a [context field](https://docs.getunleash.io/concepts/unleash-context).',
  },
)

export const ContextFieldStrategiesSchemaSchema = t.Object(
  {
    strategies: t.Array(
      t.Object({
        id: t.String({
          example: '433ae8d9-dd69-4ad0-bc46-414aedbe9c55',
          description: 'The ID of the strategy.',
        }),
        featureName: t.String({
          example: 'best-feature',
          description: 'The name of the feature that contains this strategy.',
        }),
        projectId: t.String({ description: 'The ID of the project that contains this feature.' }),
        environment: t.String({
          description: 'The ID of the environment where this strategy is in.',
        }),
        strategyName: t.String({ description: 'The name of the strategy.' }),
      }),
      { description: 'List of strategies using the context field' },
    ),
  },
  { description: 'A wrapper object containing all strategies that use a specific context field' },
)

export const ContextFieldsSchemaSchema = t.Array(ContextFieldSchemaSchema, {
  description: 'A list of context fields',
})

export const CreateApiTokenSchemaSchema = t.Object({
  expiresAt: t.Optional(
    t.Date({
      example: '2023-07-04T11:26:24+02:00',
      description: 'The time when this token should expire.',
    }),
  ),
  type: t.String({
    pattern:
      '^([Cc][Ll][Ii][Ee][Nn][Tt]|[Bb][Aa][Cc][Kk][Ee][Nn][Dd]|[Ff][Rr][Oo][Nn][Tt][Ee][Nn][Dd])$',
    example: 'frontend',
    description:
      'A client or frontend token. Must be one of the strings "client" (deprecated), "backend" (preferred over "client") or "frontend" (not case sensitive).',
  }),
  environment: t.Optional(
    t.String({
      example: 'development',
      description: 'The environment that the token should be valid for. Defaults to "default"',
    }),
  ),
  project: t.Optional(
    t.String({
      example: 'project-851',
      description:
        'The project that the token should be valid for. Defaults to "*" meaning every project. This property is mutually incompatible with the `projects` property. If you specify one, you cannot specify the other.',
    }),
  ),
  projects: t.Optional(
    t.Array(t.String(), {
      example: ['project-851', 'project-852'],
      description:
        'A list of projects that the token should be valid for. This property is mutually incompatible with the `project` property. If you specify one, you cannot specify the other.',
    }),
  ),
  tokenName: t.String({ example: 'token-64522', description: 'The name of the token.' }),
  appName: t.Optional(t.String({ minLength: 1, example: 'checkout-service' })),
})

export const CreateApplicationRequestSchemaSchema = t.Object(
  {
    appName: t.String({
      pattern: '^[A-Za-z0-9][A-Za-z0-9._~-]*$',
      maxLength: 255,
      example: 'checkout-service',
      description:
        'The name SDKs report and tokens link to. It can never change. Letters, digits, `.`, `_`, `~` and `-`, starting with a letter or digit.',
    }),
    description: t.Optional(
      t.String({
        maxLength: 255,
        example: 'Payment and basket service',
        description: 'What the application does.',
      }),
    ),
  },
  { description: 'An application to create before any SDK reports it.' },
)

export const CreateApplicationSchemaSchema = t.Object(
  {
    strategies: t.Optional(
      t.Array(t.String(), {
        example: ['standard', 'gradualRollout', 'mySpecialCustomStrategy'],
        description:
          'Which [strategies](https://docs.getunleash.io/concepts#activation-strategies) the application has loaded. Useful when trying to figure out if your [custom strategy](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) has been loaded in the SDK',
      }),
    ),
    url: t.Optional(
      t.String({
        example: 'https://github.com/Unleash/unleash-proxy-client-js',
        description:
          'A link to reference the application reporting the metrics. Could for instance be a GitHub link to the repository of the application',
      }),
    ),
    color: t.Optional(
      t.String({
        example: 'red',
        description:
          "Css color to be used to color the application's entry in the application list",
      }),
    ),
    icon: t.Optional(
      t.String({
        example: 'https://github.com/favicon.ico',
        description:
          "An URL to an icon file to be used for the applications's entry in the application list",
      }),
    ),
  },
  { description: 'Reported application information from Unleash SDKs' },
)

export const CreateContextFieldSchemaSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: "The user's subscription tier",
        description: 'A description of the context field',
      }),
    ),
    stickiness: t.Optional(
      t.Boolean({
        example: false,
        description:
          '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
      }),
    ),
    sortOrder: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'How this context field should be sorted if no other sort order is selected',
      }),
    ),
    legalValues: t.Optional(
      t.Array(LegalValueSchemaSchema, {
        example: [{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }],
        description: 'A list of allowed values for this context field',
      }),
    ),
    project: t.Optional(
      t.String({
        example: 'my-project',
        description: 'The project this context field belongs to (if it is project-specific)',
      }),
    ),
    name: t.String({ example: 'subscriptionTier', description: 'The name of the context field.' }),
  },
  { description: 'Data used to create a context field configuration.' },
)

export const CreateDependentFeatureSchemaSchema = t.Object(
  {
    feature: t.String({
      example: 'parent_feature',
      description: 'The name of the feature we depend on.',
    }),
    enabled: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the parent feature should be enabled. When `false` variants are ignored. `true` by default.',
      }),
    ),
    variants: t.Optional(
      t.Array(t.String(), {
        example: ['variantA', 'variantB'],
        description:
          'The list of variants the parent feature should resolve to. Leave empty when you only want to check the `enabled` status.',
      }),
    ),
  },
  { description: 'Feature dependency on a parent feature in write model' },
)

export const CreateFeatureNamingPatternSchemaSchema = t.Object(
  {
    pattern: t.Union([
      t.String({
        example: '^[A-Za-z]+\\.[A-Za-z]+\\.[A-Za-z0-9-]+$',
        description:
          'A JavaScript regular expression pattern, without the start and end delimiters. Optional flags are not allowed.',
      }),
      t.Null(),
    ]),
    example: t.Optional(
      t.Union([
        t.String({
          example: 'dx.feature.1-135',
          description:
            'An example of a feature name that matches the pattern. Must itself match the pattern supplied.',
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example:
            '<project>.<featureName>.<ticket>\n\nThe flag name should contain the project name, the feature name, and the ticket number, each separated by a dot.',
          description:
            'A description of the pattern in a human-readable format. Will be shown to users when they create a new feature flag.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Create a feature naming pattern' },
)

export const TagSchemaSchema = t.Object(
  {
    value: t.String({
      minLength: 2,
      maxLength: 50,
      example: 'a-tag-value',
      description: 'The value of the tag.',
    }),
    type: t.String({
      minLength: 2,
      maxLength: 50,
      example: 'simple',
      description: 'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
    }),
    color: t.Optional(
      t.Union([
        t.String({
          pattern: '^#[0-9A-Fa-f]{6}$',
          example: '#FFFFFF',
          description: 'The hexadecimal color code for the tag type.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Representation of a [tag](https://docs.getunleash.io/concepts/feature-flags#tags)',
  },
)

export const CreateFeatureSchemaSchema = t.Object(
  {
    name: t.String({ example: 'disable-comments', description: 'Unique feature name' }),
    type: t.Optional(
      t.UnionEnum(['experiment', 'kill-switch', 'release', 'operational', 'permission', 'sunset'], {
        example: 'release',
        description:
          "The feature flag's [type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types). One of experiment, kill-switch, release, operational, permission, or sunset",
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Controls disabling of the comments section in case of an incident',
          description: 'Detailed description of the feature',
        }),
        t.Null(),
      ]),
    ),
    impressionData: t.Optional(
      t.Boolean({
        example: false,
        description:
          '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
      }),
    ),
    tags: t.Optional(t.Array(TagSchemaSchema, { description: 'Tags to add to the feature.' })),
  },
  { description: 'Data used to create a new feature flag.' },
)

export const CreateStrategyVariantSchemaSchema = t.Object(
  {
    name: t.String({
      example: 'blue_group',
      description: 'The variant name. Must be unique for this feature flag',
    }),
    weight: t.Integer({
      minimum: 0,
      maximum: 1000,
      description:
        'The weight is the likelihood of any one user getting this variant. It is an integer between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
    }),
    weightType: t.UnionEnum(['variable', 'fix'], {
      example: 'fix',
      description:
        'Set to `fix` if this variant must have exactly the weight allocated to it. If the type is `variable`, the weight will adjust so that the total weight of all variants adds up to 1000. Refer to the [variant weight documentation](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight).',
      default: undefined,
    }),
    stickiness: t.String({
      example: 'custom.context.field',
      description:
        'The [stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) to use for distribution of this variant. Stickiness is how Unleash guarantees that the same user gets the same variant every time',
    }),
    payload: t.Optional(
      t.Object(
        {
          type: t.UnionEnum(['json', 'csv', 'string', 'number'], {
            description:
              'The type of the value. Commonly used types are string, number, json and csv.',
            default: undefined,
          }),
          value: t.String({ description: 'The actual value of payload' }),
        },
        {
          example: { type: 'json', value: '{"color": "red"}' },
          description: 'Extra data configured for this variant',
        },
      ),
    ),
  },
  {
    description:
      'Strategy variants allow you to attach any data to strategies instead of only returning `true`/`false`. Strategy variants take precedence over environment-level variants.',
  },
)

export const CreateFeatureStrategySchemaSchema = t.Object(
  {
    name: t.String({ example: 'flexibleRollout', description: 'The name of the strategy type' }),
    title: t.Optional(
      t.Union([
        t.String({
          example: 'Gradual Rollout 25-Prod',
          description: 'A descriptive title for the strategy',
        }),
        t.Null(),
      ]),
    ),
    disabled: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
        }),
        t.Null(),
      ]),
    ),
    sortOrder: t.Optional(
      t.Number({ example: 9999, description: 'The order of the strategy in the list' }),
    ),
    constraints: t.Optional(
      t.Array(ConstraintSchemaSchema, {
        example: [
          {
            values: ['1', '2'],
            inverted: false,
            operator: 'IN',
            contextName: 'appName',
            caseInsensitive: false,
          },
        ],
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      }),
    ),
    variants: t.Optional(
      t.Array(CreateStrategyVariantSchemaSchema, { description: 'Strategy level variants' }),
    ),
    parameters: t.Optional(ParametersSchemaSchema),
    segments: t.Optional(
      t.Array(t.Number(), {
        example: [1, 2],
        description: 'Ids of segments to use for this strategy',
      }),
    ),
  },
  { description: 'Create a strategy configuration in a feature' },
)

export const CreateGroupSchemaSchema = t.Object(
  {
    name: t.String({ example: 'DX team', description: 'The name of the group' }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Current members of the DX squad',
          description: 'A custom description of the group',
        }),
        t.Null(),
      ]),
    ),
    mappingsSSO: t.Optional(
      t.Array(t.String(), {
        example: ['SSOGroup1', 'SSOGroup2'],
        description: 'A list of SSO groups that should map to this Unleash group',
      }),
    ),
    rootRole: t.Optional(
      t.Union([
        t.Number({
          example: 1,
          description:
            'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
        }),
        t.Null(),
      ]),
    ),
    users: t.Optional(
      t.Array(
        t.Object(
          {
            user: t.Object(
              {
                id: t.Integer({
                  minimum: 0,
                  maximum: 9007199254740991,
                  example: 123,
                  description: 'The user id',
                }),
              },
              { description: 'A minimal user object' },
            ),
          },
          { description: 'A minimal user object' },
        ),
        { description: 'A list of users belonging to this group' },
      ),
    ),
  },
  { description: 'A detailed information about a user group' },
)

export const CreateInvitedUserSchemaSchema = t.Object(
  {
    username: t.Optional(
      t.String({
        example: 'Hunter',
        description: "The user's username. Must be unique if provided.",
      }),
    ),
    email: t.String({
      example: 'hunter@example.com',
      description: "The invited user's email address",
    }),
    name: t.String({ example: 'Hunter Burgan', description: "The user's name" }),
    password: t.String({ example: 'hunter2', description: "The user's password" }),
  },
  {
    additionalProperties: false,
    description: 'Data used to create a user that has been invited to Unleash.',
  },
)

export const CreatePatSchemaSchema = t.Object(
  {
    description: t.String({
      example: 'user:xyzrandomstring',
      description: "The PAT's description.",
    }),
    expiresAt: t.Date({
      example: '2023-04-19T08:15:14.000Z',
      description: "The PAT's expiration date.",
    }),
  },
  {
    description:
      'Describes the properties required to create a [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PAT. PATs are automatically scoped to the authenticated user.',
  },
)

export const CreateProjectApiTokenSchemaSchema = t.Object(
  {
    type: t.String({
      pattern:
        '^([Cc][Ll][Ii][Ee][Nn][Tt]|[Bb][Aa][Cc][Kk][Ee][Nn][Dd]|[Ff][Rr][Oo][Nn][Tt][Ee][Nn][Dd])$',
      example: 'frontend',
      description:
        'A client or frontend token. Must be one of the strings "client" (deprecated), "backend" (preferred over "client") or "frontend" (not case sensitive).',
    }),
    environment: t.Optional(
      t.String({
        example: 'development',
        description: 'The environment that the token should be valid for. Defaults to "default".',
        default: 'default',
      }),
    ),
    expiresAt: t.Optional(
      t.Date({
        example: '2023-10-01T00:00:00Z',
        description:
          'The date and time when the token should expire. The date should be in ISO 8601 format.',
      }),
    ),
    tokenName: t.String({
      example: 'some-user',
      description: 'A unique name for this particular token',
    }),
  },
  {
    description:
      'The schema for creating a project API token. This schema is used to create a new project API token.',
  },
)

export const CreateStrategySchemaSchema = t.Object(
  {
    name: t.String({
      example: 'my-custom-strategy',
      description: 'The name of the strategy type. Must be unique.',
    }),
    title: t.Optional(
      t.String({ example: 'My awesome strategy', description: 'The title of the strategy' }),
    ),
    description: t.Optional(
      t.String({
        example: 'Enable the feature for users who have not logged in before.',
        description: 'A description of the strategy type.',
      }),
    ),
    editable: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the strategy type is editable or not. Defaults to `true`.',
      }),
    ),
    deprecated: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the strategy type is deprecated or not. Defaults to `false`.',
      }),
    ),
    parameters: t.Array(
      t.Object({
        name: t.String({ example: 'Rollout percentage', description: 'The name of the parameter' }),
        type: t.UnionEnum(['string', 'percentage', 'list', 'number', 'boolean'], {
          example: 'percentage',
          description:
            'The [type of the parameter](https://docs.getunleash.io/concepts/activation-strategies#parameters)',
          default: undefined,
        }),
        description: t.Optional(
          t.String({
            example: 'How many percent of users should see this feature?',
            description:
              'A description of this strategy parameter. Use this to indicate to the users what the parameter does.',
          }),
        ),
        required: t.Optional(
          t.Boolean({
            example: false,
            description:
              'Whether this parameter must be configured when using the strategy. Defaults to `false`',
          }),
        ),
      }),
      {
        description:
          'The parameter list lets you pass arguments to your custom activation strategy. These will be made available to your custom strategy implementation.',
      },
    ),
  },
  {
    description:
      'The data required to create a strategy type. Refer to the docs on [custom strategy types](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) for more information.',
  },
)

export const CreateTagSchemaSchema = t.Object(
  {
    value: t.String({
      pattern: '^\\s*\\S.{0,48}\\S\\s*$',
      example: 'a-tag-value',
      description:
        'The value of the tag. The value must be between 2 and 50 characters long. Leading and trailing whitespace is ignored and will be trimmed before saving the tag value.',
    }),
    type: t.String({
      minLength: 2,
      maxLength: 50,
      example: 'simple',
      description: 'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
    }),
    color: t.Optional(
      t.Union([
        t.String({
          pattern: '^#[0-9A-Fa-f]{6}$',
          example: '#FFFFFF',
          description: 'The hexadecimal color code for the tag type.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Data used to create a new [tag](https://docs.getunleash.io/concepts/feature-flags#tags)',
  },
)

export const CreateUserResponseSchemaSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, example: 123, description: 'The user id' }),
    name: t.Optional(
      t.Union([t.String({ example: 'User', description: 'Name of the user' }), t.Null()]),
    ),
    email: t.Optional(t.String({ example: 'user@example.com', description: 'Email of the user' })),
    username: t.Optional(
      t.Union([
        t.String({ example: 'hunter', description: 'A unique username for the user' }),
        t.Null(),
      ]),
    ),
    imageUrl: t.Optional(
      t.String({
        example: 'https://example.com/242x200.png',
        description: 'URL used for the user profile image',
      }),
    ),
    inviteLink: t.Optional(
      t.String({
        example: 'http://localhost:4242/invite-link/some-secret',
        description:
          'If the user is actively inviting other users, this is the link that can be shared with other users',
      }),
    ),
    loginAttempts: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 3,
        description: 'How many unsuccessful attempts at logging in has the user made',
      }),
    ),
    emailSent: t.Optional(
      t.Boolean({ example: false, description: 'Is the welcome email sent to the user or not' }),
    ),
    rootRole: t.Optional(
      t.Union(
        [
          t.Integer({ minimum: 0, maximum: 9007199254740991, example: 1 }),
          t.UnionEnum(['Admin', 'Editor', 'Viewer', 'Owner', 'Member', 'Reader'], {
            example: 'Admin',
            default: undefined,
          }),
        ],
        {
          description:
            'Which [root role](https://docs.getunleash.io/concepts/rbac#predefined-roles) this user is assigned. Usually a numeric role ID, but can be a string when returning newly created user with an explicit string role.',
        },
      ),
    ),
    seenAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-06-30T11:42:00.345Z',
          description: 'The last time this user logged in',
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(
      t.Date({
        example: '2023-06-30T11:41:00.123Z',
        description: 'The user was created at this time',
      }),
    ),
    accountType: t.Optional(
      t.UnionEnum(['User', 'Service Account'], {
        example: 'User',
        description: 'A user is either an actual User or a Service Account',
        default: undefined,
      }),
    ),
    permissions: t.Optional(t.Array(t.String(), { description: 'Deprecated' })),
    scimId: t.Optional(
      t.Union([
        t.String({
          example: '01HTMEXAMPLESCIMID7SWWGHN6',
          description: 'The SCIM ID of the user, only present if managed by SCIM',
        }),
        t.Null(),
      ]),
    ),
    seatType: t.Optional(
      t.Union([
        t.String({ example: 'Regular', description: 'The seat type of this user' }),
        t.Null(),
      ]),
    ),
    companyRole: t.Optional(
      t.Union([
        t.String({ example: 'Developer', description: 'The role of the user within the company.' }),
        t.Null(),
      ]),
    ),
    productUpdatesEmailConsent: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description: 'Whether the user has consented to receive product update emails.',
        }),
        t.Null(),
      ]),
    ),
    activeSessions: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 2,
          description: 'Count of active browser sessions for this user',
        }),
        t.Null(),
      ]),
    ),
    deletedSessions: t.Optional(
      t.Number({
        example: 1,
        description: 'Experimental. The number of deleted browser sessions after last login',
      }),
    ),
  },
  { additionalProperties: false, description: 'An Unleash user after creation' },
)

export const CreateUserSchemaSchema = t.Object(
  {
    username: t.Optional(
      t.String({
        example: 'hunter',
        description: "The user's username. Must be provided if email is not provided.",
      }),
    ),
    email: t.Optional(
      t.String({
        example: 'user@example.com',
        description: "The user's email address. Must be provided if username is not provided.",
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Sam Seawright',
        description: "The user's name (not the user's username).",
      }),
    ),
    password: t.Optional(
      t.String({ example: 'k!5As3HquUrQ', description: 'Password for the user' }),
    ),
    rootRole: t.Union(
      [
        t.Integer({ minimum: 0, maximum: 9007199254740991, example: 1 }),
        t.UnionEnum(['Admin', 'Editor', 'Viewer', 'Owner', 'Member', 'Reader'], {
          example: 'Admin',
          default: undefined,
        }),
      ],
      {
        description:
          "The role to assign to the user. Can be either the role's ID or its unique name.",
      },
    ),
    sendEmail: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether to send a welcome email with a login link to the user or not. Defaults to `true`.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The payload must contain at least one of the name and email properties, though which one is up to you. For the user to be able to log in to the system, the user must have an email.',
  },
)

export const DependenciesExistSchemaSchema = t.Boolean({
  description: '`true` when any dependencies exist, `false` when no dependencies exist.',
})

export const DoraFeaturesSchemaSchema = t.Object(
  {
    name: t.String({ description: 'The name of a feature flag' }),
    timeToProduction: t.Number({
      description: 'The average number of days it takes a feature flag to get into production',
    }),
  },
  {
    additionalProperties: false,
    description: 'The representation of a dora time to production feature metric',
  },
)

export const EdgeEnvironmentProjectsListSchemaSchema = t.Object(
  {
    tokens: t.Array(
      t.Object(
        {
          environment: t.String({
            example: 'development',
            description: 'The name of an existing environment',
          }),
          projects: t.Array(t.String({ example: 'default' }), {
            description: "The list of projects Edge wants access to, or '*' for a wildcard token",
          }),
        },
        {
          additionalProperties: false,
          description: 'A list of requested environment -> projects tuples.',
        },
      ),
      { description: 'A list of requested api tokens.' },
    ),
  },
  { description: 'Schema to request api tokens for a list of environment -> projects tuples' },
)

export const EdgeTokenSchemaSchema = t.Object(
  {
    projects: t.Array(t.String(), {
      example: ['developerexperience', 'enterprisegrowth'],
      description:
        'The list of projects this token has access to. If the token has access to specific projects they will be listed here. If the token has access to all projects it will be represented as [`*`]',
    }),
    environment: t.String({
      example: 'development',
      description: 'The environment this token as access to',
    }),
    type: t.UnionEnum(['client', 'admin', 'frontend', 'backend'], {
      example: 'client',
      description:
        "The [API token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys)'s **type**. Unleash supports three different types of API tokens ([ADMIN](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#admin-tokens), [CLIENT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#backend-tokens), [FRONTEND](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#frontend-tokens)). They all have varying access, so when validating a token it's important to know what kind you're dealing with",
      default: undefined,
    }),
    token: t.String({
      example: '*:development.5c806b5320c88cf27e81f3e9b97dab298a77d5879316e3c2d806206b',
      description:
        'The actual token value. [Unleash API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys) are comprised of three parts. <project(s)>:<environment>.randomcharacters',
    }),
  },
  {
    additionalProperties: false,
    description:
      'A representation of a client token, limiting access to [CLIENT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#backend-tokens) (used by serverside SDKs) or [FRONTEND](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#frontend-tokens) (used by proxy SDKs)',
  },
)

export const EmailSchemaSchema = t.Object(
  { email: t.String({ example: 'test@example.com', description: 'The email address' }) },
  {
    additionalProperties: false,
    description:
      'Represents the email of a user. Used to send email communication (reset password, welcome mail etc)',
  },
)

export const EnvironmentProjectSchemaSchema = t.Object(
  {
    name: t.String({ example: 'development', description: 'The name of the environment' }),
    type: t.String({
      example: 'production',
      description:
        'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types).',
    }),
    enabled: t.Boolean({
      example: true,
      description: '`true` if the environment is enabled for the project, otherwise `false`',
    }),
    protected: t.Boolean({
      example: false,
      description:
        '`true` if the environment is protected, otherwise `false`. A *protected* environment can not be deleted.',
    }),
    sortOrder: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'Priority of the environment in a list of environments, the lower the value, the higher up in the list the environment will appear',
    }),
    projectApiTokenCount: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 5,
        description:
          'The number of client and front-end API tokens that have access to this project',
      }),
    ),
    projectEnabledToggleCount: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 7,
        description: 'The number of features enabled in this environment for this project',
      }),
    ),
    defaultStrategy: t.Optional(FeatureStrategySchemaSchema),
    visible: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Indicates whether the environment can be enabled for feature flags in the project',
      }),
    ),
    requiredApprovals: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          example: 3,
          description:
            'Experimental field. The number of approvals required before a change request can be applied in this environment.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: "Describes a project's configuration in a given environment.",
  },
)

export const EnvironmentSchemaSchema = t.Object(
  {
    name: t.String({ example: 'my-dev-env', description: 'The name of the environment' }),
    type: t.String({
      example: 'development',
      description:
        'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types).',
    }),
    enabled: t.Boolean({
      example: true,
      description: '`true` if the environment is enabled for the project, otherwise `false`.',
    }),
    protected: t.Boolean({
      example: true,
      description:
        '`true` if the environment is protected, otherwise `false`. A *protected* environment can not be deleted.',
    }),
    sortOrder: t.Integer({
      maximum: 9007199254740991,
      example: 3,
      description:
        'Priority of the environment in a list of environments, the lower the value, the higher up in the list the environment will appear. Needs to be an integer',
    }),
    projectCount: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 10,
          description: 'The number of projects with this environment',
        }),
        t.Null(),
      ]),
    ),
    apiTokenCount: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 6,
          description: 'The number of API tokens for the project environment',
        }),
        t.Null(),
      ]),
    ),
    enabledToggleCount: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 10,
          description: 'The number of enabled toggles for the project environment',
        }),
        t.Null(),
      ]),
    ),
    requiredApprovals: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          example: 3,
          description:
            'Experimental field. The number of approvals required before a change request can be applied in this environment.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'A definition of the project environment' },
)

export const EnvironmentsProjectSchemaSchema = t.Object(
  {
    version: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Version of the environments schema',
    }),
    environments: t.Array(EnvironmentProjectSchemaSchema, { description: 'List of environments' }),
  },
  { additionalProperties: false, description: 'Environments defined for a given project' },
)

export const EnvironmentsSchemaSchema = t.Object(
  {
    version: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Version of the environments schema',
    }),
    environments: t.Array(EnvironmentSchemaSchema, { description: 'List of environments' }),
  },
  { additionalProperties: false, description: 'A versioned list of environments' },
)

export const EventCreatorsSchemaSchema = t.Array(
  t.Object(
    {
      id: t.Integer({ maximum: 9007199254740991, example: 50, description: 'The user id.' }),
      name: t.String({
        example: 'User',
        description:
          "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
      }),
    },
    { additionalProperties: false },
  ),
  { description: 'A list of event creators' },
)

export const EventSchemaSchema = t.Object(
  {
    id: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The ID of the event. An increasing natural number.',
    }),
    createdAt: t.Date({
      example: '2023-07-05T12:56:00.000Z',
      description: 'The time the event happened as a RFC 3339-conformant timestamp.',
    }),
    type: t.UnionEnum(
      [
        'application-created',
        'feature-created',
        'feature-deleted',
        'feature-updated',
        'feature-metadata-updated',
        'feature-variants-updated',
        'feature-environment-variants-updated',
        'feature-project-change',
        'feature-archived',
        'feature-revived',
        'feature-import',
        'feature-tagged',
        'feature-tag-import',
        'feature-strategy-update',
        'feature-strategy-add',
        'feature-strategy-remove',
        'feature-type-updated',
        'feature-completed',
        'feature-uncompleted',
        'feature-link-added',
        'feature-link-removed',
        'feature-link-updated',
        'feature-payload-schema-updated',
        'feature-payload-schema-deleted',
        'strategy-order-changed',
        'feature-untagged',
        'feature-stale-on',
        'feature-stale-off',
        'drop-features',
        'feature-environment-enabled',
        'feature-environment-disabled',
        'strategy-created',
        'strategy-deleted',
        'strategy-deprecated',
        'strategy-reactivated',
        'strategy-updated',
        'strategy-import',
        'drop-strategies',
        'context-field-created',
        'context-field-updated',
        'context-field-deleted',
        'project-access-added',
        'project-access-user-roles-updated',
        'project-access-group-roles-updated',
        'project-access-user-roles-deleted',
        'project-access-group-roles-deleted',
        'project-access-updated',
        'project-created',
        'project-updated',
        'project-deleted',
        'project-archived',
        'project-revived',
        'project-import',
        'project-user-added',
        'project-user-removed',
        'project-user-role-changed',
        'project-group-added',
        'role-created',
        'role-updated',
        'role-deleted',
        'drop-projects',
        'tag-created',
        'tag-deleted',
        'tag-updated',
        'tag-import',
        'drop-tags',
        'tag-type-created',
        'tag-type-deleted',
        'tag-type-updated',
        'tag-type-import',
        'drop-tag-types',
        'addon-config-created',
        'addon-config-updated',
        'addon-config-deleted',
        'db-pool-update',
        'user-created',
        'user-updated',
        'user-deleted',
        'drop-environments',
        'environment-import',
        'environment-created',
        'environment-updated',
        'environment-deleted',
        'segment-created',
        'segment-updated',
        'segment-deleted',
        'group-created',
        'group-updated',
        'group-deleted',
        'group-user-added',
        'group-user-removed',
        'setting-created',
        'setting-updated',
        'setting-deleted',
        'client-metrics',
        'client-register',
        'pat-created',
        'pat-deleted',
        'service-account-token-created',
        'service-account-token-deleted',
        'public-signup-token-created',
        'public-signup-token-user-added',
        'public-signup-token-updated',
        'change-request-created',
        'change-request-discarded',
        'change-added',
        'change-discarded',
        'change-edited',
        'change-request-rejected',
        'change-request-approved',
        'change-request-approval-added',
        'change-request-cancelled',
        'change-request-sent-to-review',
        'change-request-schedule-suspended',
        'change-request-applied',
        'change-request-scheduled',
        'change-request-scheduled-application-success',
        'change-request-scheduled-application-failure',
        'change-request-configuration-updated',
        'api-token-created',
        'api-token-updated',
        'api-token-deleted',
        'feature-favorited',
        'feature-unfavorited',
        'project-favorited',
        'project-unfavorited',
        'features-exported',
        'features-imported',
        'service-account-created',
        'service-account-deleted',
        'service-account-updated',
        'feature-potentially-stale-on',
        'feature-dependency-added',
        'feature-dependency-removed',
        'feature-dependencies-removed',
        'banner-created',
        'banner-updated',
        'banner-deleted',
        'safeguard-changed',
        'safeguard-deleted',
        'safeguard-triggered',
        'release-plan-progressions-resumed',
        'release-plan-progressions-paused',
        'project-environment-added',
        'project-environment-removed',
        'default-strategy-updated',
        'segment-import',
        'signal-endpoint-created',
        'signal-endpoint-updated',
        'signal-endpoint-deleted',
        'signal-endpoint-token-created',
        'signal-endpoint-token-updated',
        'signal-endpoint-token-deleted',
        'actions-created',
        'actions-updated',
        'actions-deleted',
        'release-plan-template-created',
        'release-plan-template-updated',
        'release-plan-template-deleted',
        'release-plan-template-archived',
        'release-plan-added',
        'release-plan-removed',
        'release-plan-milestone-started',
        'milestone-progression-created',
        'milestone-progression-updated',
        'milestone-progression-deleted',
        'milestone-progression-changed',
        'user-preference-updated',
        'scim-users-deleted',
        'scim-groups-deleted',
        'cdn-token-created',
        'change-request-requested-approvers-updated',
        'impact-metric-created',
        'impact-metric-updated',
        'impact-metric-deleted',
        'user-access-request-registered',
        'user-access-request-approved',
        'user-access-request-rejected',
        'remote-mcp-server-settings-updated',
      ],
      {
        example: 'feature-created',
        description:
          'What [type](https://docs.getunleash.io/concepts/events#event-types) of event this is',
        default: undefined,
      },
    ),
    createdBy: t.String({ example: 'johndoe', description: 'Which user created this event' }),
    createdByUserId: t.Optional(
      t.Union([
        t.Number({ example: 1337, description: 'The is of the user that created this event' }),
        t.Null(),
      ]),
    ),
    environment: t.Optional(
      t.Union([
        t.String({
          example: 'development',
          description: 'The feature flag environment the event relates to, if applicable.',
        }),
        t.Null(),
      ]),
    ),
    project: t.Optional(
      t.Union([
        t.String({
          example: 'default',
          description: 'The project the event relates to, if applicable.',
        }),
        t.Null(),
      ]),
    ),
    featureName: t.Optional(
      t.Union([
        t.String({
          example: 'my.first.feature',
          description: 'The name of the feature flag the event relates to, if applicable.',
        }),
        t.Null(),
      ]),
    ),
    data: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            example: {
              name: 'new-feature',
              description: 'Flag description',
              type: 'release',
              project: 'my-project',
              stale: false,
              variants: [],
              createdAt: '2022-05-31T13:32:20.547Z',
              lastSeenAt: null,
              impressionData: true,
            },
            description:
              'Extra associated data related to the event, such as feature flag state, segment configuration, etc., if applicable.',
          },
        ),
        t.Null(),
      ]),
    ),
    preData: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            example: {
              name: 'new-feature',
              description: 'Flag description',
              type: 'release',
              project: 'my-project',
              stale: false,
              variants: [],
              createdAt: '2022-05-31T13:32:20.547Z',
              lastSeenAt: null,
              impressionData: true,
            },
            description: "Data relating to the previous state of the event's subject.",
          },
        ),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(TagSchemaSchema, { description: 'Any tags related to the event, if applicable.' }),
        t.Null(),
      ]),
    ),
    label: t.Optional(
      t.Union([
        t.String({ description: 'The concise, human-readable name of the event.' }),
        t.Null(),
      ]),
    ),
    summary: t.Optional(
      t.Union([t.String({ description: 'A markdown-formatted summary of the event.' }), t.Null()]),
    ),
    ip: t.Optional(
      t.Union([
        t.String({
          example: '192.168.1.1',
          description:
            'The IP address of the user that created the event. Only available in Enterprise.',
        }),
        t.Null(),
      ]),
    ),
    groupType: t.Optional(
      t.String({
        example: 'change-request',
        description: 'The type of transaction group this event belongs to, if applicable.',
      }),
    ),
    groupId: t.Optional(
      t.String({
        example: '01HQVX5K8P9EXAMPLE123456',
        description:
          'The unique identifier for the transaction group this event belongs to, if applicable.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'An event describing something happening in the system',
  },
)

export const EventSearchResponseSchemaSchema = t.Object(
  {
    events: t.Array(EventSchemaSchema, { description: 'The list of events' }),
    total: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 842,
      description: 'The total count of events',
    }),
  },
  {
    additionalProperties: false,
    description: 'A list of events that have been registered by the system',
  },
)

export const EventsSchemaSchema = t.Object(
  {
    version: t.Literal(1, {
      example: 1,
      description:
        'The api version of this response. A natural increasing number. Only increases if format changes',
    }),
    events: t.Array(EventSchemaSchema, { description: 'The list of events' }),
    totalEvents: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 842,
        description: 'The total count of events',
      }),
    ),
  },
  { additionalProperties: false, description: 'A list of events that has happened in the system' },
)

export const ExportQuerySchemaSchema = t.Union(
  [
    t.Object({
      environment: t.String({
        example: 'development',
        description: 'The environment to export from',
      }),
      downloadFile: t.Optional(
        t.Boolean({ example: true, description: 'Whether to return a downloadable file' }),
      ),
      features: t.Array(t.String({ minLength: 1 }), {
        example: ['MyAwesomeFeature'],
        description:
          'Selects features to export by name. If the list is empty all features are returned.',
      }),
    }),
    t.Object({
      environment: t.String({
        example: 'development',
        description: 'The environment to export from',
      }),
      downloadFile: t.Optional(
        t.Boolean({ example: true, description: 'Whether to return a downloadable file' }),
      ),
      tag: t.String({ example: 'release', description: 'Selects features to export by tag.' }),
    }),
    t.Object({
      environment: t.String({
        example: 'development',
        description: 'The environment to export from',
      }),
      downloadFile: t.Optional(
        t.Boolean({ example: true, description: 'Whether to return a downloadable file' }),
      ),
      project: t.String({
        example: 'my-project',
        description:
          'Selects project to export the features from. Used when no tags or features are provided.',
      }),
    }),
  ],
  { description: 'Available query parameters for  the deprecated export/import functionality.' },
)

export const ReleasePlanMilestoneStrategySchemaSchema = t.Object(
  {
    id: t.String({
      example: '01JB9GGTGQYEQ9D40R17T3YVW3',
      description: "The milestone strategy's ID. Milestone strategy IDs are ulids.",
    }),
    milestoneId: t.String({
      example: '01JB9GGTGQYEQ9D40R17T3YVW1',
      description: 'The ID of the milestone that this strategy belongs to.',
    }),
    sortOrder: t.Number({ example: 9999, description: 'The order of the strategy in the list' }),
    title: t.Optional(
      t.Union([
        t.String({
          example: 'Gradual Rollout 25-Prod',
          description: 'A descriptive title for the strategy',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ example: 'flexibleRollout', description: 'The name of the strategy type' }),
    strategyName: t.String({
      example: 'flexibleRollout',
      description: 'The name of the strategy type',
      deprecated: true,
    }),
    parameters: t.Optional(ParametersSchemaSchema),
    constraints: t.Optional(
      t.Array(ConstraintSchemaSchema, {
        example: [
          {
            values: ['1', '2'],
            inverted: false,
            operator: 'IN',
            contextName: 'appName',
            caseInsensitive: false,
          },
        ],
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      }),
    ),
    variants: t.Optional(
      t.Array(CreateStrategyVariantSchemaSchema, { description: 'Strategy level variants' }),
    ),
    segments: t.Optional(
      t.Array(t.Number(), {
        example: [1, 2],
        description: 'Ids of segments to use for this strategy',
      }),
    ),
    disabled: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Schema representing the creation of a release plan milestone strategy.',
  },
)

export const ReleasePlanMilestoneSchemaSchema = t.Object(
  {
    id: t.String({
      example: '01JB9GGTGQYEQ9D40R17T3YVW1',
      description: "The milestone's ID. Milestone IDs are ulids.",
    }),
    name: t.String({ example: 'My milestone', description: 'The name of the milestone.' }),
    sortOrder: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The order of the milestone in the release plan.',
    }),
    releasePlanDefinitionId: t.String({
      example: '01JB9GGTGQYEQ9D40R17T3YVW2',
      description: 'The ID of the release plan/template that this milestone belongs to.',
    }),
    startedAt: t.Optional(
      t.Union([
        t.Date({
          example: '2024-01-01T00:00:00.000Z',
          description: 'The date and time when the milestone was started.',
        }),
        t.Null(),
      ]),
    ),
    transitionCondition: t.Optional(
      t.Union([
        t.Object({}, { description: 'The condition configuration for the transition.' }),
        t.Null(),
      ]),
    ),
    progressionExecutedAt: t.Optional(
      t.Union([
        t.Date({
          example: '2024-01-01T00:00:00.000Z',
          description: 'The date and time when the milestone progression was executed.',
        }),
        t.Null(),
      ]),
    ),
    pausedAt: t.Optional(
      t.Union([
        t.Date({
          example: '2024-01-01T00:00:00.000Z',
          description: 'The date and time when the milestone was paused.',
        }),
        t.Null(),
      ]),
    ),
    strategies: t.Optional(
      t.Array(ReleasePlanMilestoneStrategySchemaSchema, {
        description: 'A list of strategies that are attached to this milestone.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Schema representing the creation of a release plan milestone.',
  },
)

export const SafeguardTriggerConditionSchemaSchema = t.Object(
  {
    operator: t.UnionEnum(['>', '<'], {
      example: '>',
      description: 'The comparison operator for the threshold check.',
      default: undefined,
    }),
    threshold: t.Number({ example: 100, description: 'The threshold value to compare against.' }),
  },
  { additionalProperties: false, description: 'The condition that triggers the safeguard.' },
)

export const ReleasePlanSafeguardSchemaSchema = t.Object(
  {
    id: t.String({
      example: '01JB9GGTGQYEQ9D40R17T3YVW1',
      description: 'The unique ULID identifier for this safeguard',
    }),
    action: t.Object(
      {
        type: t.String({
          example: 'pauseReleasePlanProgressions',
          description: 'The type of action to perform.',
        }),
        id: t.String({
          example: '01JB9GGTGQYEQ9D40R17T3YVW2',
          description: 'The ID of the release plan this safeguard applies to.',
        }),
      },
      {
        additionalProperties: false,
        description: 'The action to take when the safeguard is triggered.',
      },
    ),
    triggerCondition: SafeguardTriggerConditionSchemaSchema,
    impactMetric: t.Object(
      {
        id: t.String({
          example: '01JB9GGTGQYEQ9D40R17T3YVW1',
          description: 'The unique identifier for this impact metric',
        }),
        metricName: t.String({
          example: 'unleash_counter_feature_toggle_usage_total',
          description:
            'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
        }),
        timeRange: t.UnionEnum(['hour', 'day', 'week', 'month'], {
          example: 'day',
          description: 'The time range for the metric data.',
          default: undefined,
        }),
        aggregationMode: t.UnionEnum(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50'], {
          example: 'rps',
          description: 'The aggregation mode for the metric data.',
          default: undefined,
        }),
        labelSelectors: t.Record(t.String(), t.Array(t.String()), {
          example: { environment: ['development'], project: ['default'] },
          description: 'The selected labels and their values for filtering the metric data.',
        }),
        source: t.Optional(
          t.UnionEnum(['internal', 'external'], {
            example: 'internal',
            description:
              'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
            default: undefined,
          }),
        ),
      },
      {
        additionalProperties: false,
        description: 'The metric configuration used to evaluate the safeguard condition.',
      },
    ),
  },
  { additionalProperties: false, description: 'A safeguard configuration for a release plan.' },
)

export const ReleasePlanSchemaSchema = t.Object(
  {
    id: t.String({
      example: '01JB9GGTGQYEQ9D40R17T3YVW2',
      description: "The release plan/template's ID. Release template IDs are ulids.",
    }),
    discriminator: t.Literal('plan', {
      example: 'plan',
      description: 'A field to distinguish between release plans and release templates.',
    }),
    name: t.String({
      example: 'My release plan',
      description: 'The name of the release template.',
    }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'This is my release plan',
          description: 'A description of the release template.',
        }),
        t.Null(),
      ]),
    ),
    featureName: t.String({
      example: 'my-feature',
      description: 'The name of the feature that uses this release plan.',
    }),
    environment: t.String({
      example: 'production',
      description: 'The environment that this release plan is for.',
    }),
    createdByUserId: t.Number({
      example: 53,
      description: 'Release template: The ID of the user who created this template.',
    }),
    createdAt: t.Date({
      example: '2022-01-01T00:00:00Z',
      description: 'The date and time that the release template was created.',
    }),
    activeMilestoneId: t.Optional(
      t.Union([
        t.String({
          example: '01JB9GGTGQYEQ9D40R17T3YVW1',
          description: 'The ID of the currently active milestone in this release plan.',
        }),
        t.Null(),
      ]),
    ),
    milestones: t.Array(ReleasePlanMilestoneSchemaSchema, {
      description: 'A list of the milestones in this release template.',
    }),
    releasePlanTemplateId: t.String({
      example: '01JB9GGTGQYEQ9D40R17T3YVW2',
      description: 'The ID of the release plan template that this release plan is based on.',
    }),
    safeguards: t.Optional(
      t.Array(ReleasePlanSafeguardSchemaSchema, {
        description: 'An array of safeguards configured for this release plan.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Schema representing the creation of a release plan.',
  },
)

export const FeatureEnvironmentSafeguardSchemaSchema = t.Object(
  {
    id: t.String({
      example: '01JB9GGTGQYEQ9D40R17T3YVW1',
      description: 'The unique ULID identifier for this safeguard',
    }),
    action: t.Object(
      {
        type: t.String({
          example: 'disableFeatureEnvironment',
          description: 'The type of action to perform.',
        }),
        featureName: t.String({ description: 'The feature flag name this safeguard applies to.' }),
        environment: t.String({ description: 'The environment this safeguard applies to.' }),
        project: t.String({ description: 'The project this safeguard applies to.' }),
      },
      {
        additionalProperties: false,
        description: 'Disable a feature in an environment when triggered.',
      },
    ),
    triggerCondition: SafeguardTriggerConditionSchemaSchema,
    impactMetric: t.Object(
      {
        id: t.String({
          example: '01JB9GGTGQYEQ9D40R17T3YVW1',
          description: 'The unique identifier for this impact metric',
        }),
        metricName: t.String({
          example: 'unleash_counter_feature_toggle_usage_total',
          description:
            'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
        }),
        timeRange: t.UnionEnum(['hour', 'day', 'week', 'month'], {
          example: 'day',
          description: 'The time range for the metric data.',
          default: undefined,
        }),
        aggregationMode: t.UnionEnum(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50'], {
          example: 'rps',
          description: 'The aggregation mode for the metric data.',
          default: undefined,
        }),
        labelSelectors: t.Record(t.String(), t.Array(t.String()), {
          example: { environment: ['development'], project: ['default'] },
          description: 'The selected labels and their values for filtering the metric data.',
        }),
        source: t.Optional(
          t.UnionEnum(['internal', 'external'], {
            example: 'internal',
            description:
              'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
            default: undefined,
          }),
        ),
      },
      {
        additionalProperties: false,
        description: 'The metric configuration used to evaluate the safeguard condition.',
      },
    ),
  },
  {
    additionalProperties: false,
    description: 'A safeguard configuration for a feature environment.',
  },
)

export const FeatureEnvironmentSchemaSchema = t.Object(
  {
    name: t.String({ example: 'my-dev-env', description: 'The name of the environment' }),
    featureName: t.Optional(
      t.String({ example: 'disable-comments', description: 'The name of the feature' }),
    ),
    environment: t.Optional(
      t.String({ example: 'development', description: 'The name of the environment' }),
    ),
    type: t.Optional(
      t.String({ example: 'development', description: 'The type of the environment' }),
    ),
    enabled: t.Boolean({
      example: true,
      description: '`true` if the feature is enabled for the environment, otherwise `false`.',
    }),
    sortOrder: t.Optional(
      t.Number({
        example: 3,
        description: 'The sort order of the feature environment in the feature environments list',
      }),
    ),
    variantCount: t.Optional(t.Number({ description: 'The number of defined variants' })),
    strategies: t.Optional(
      t.Array(FeatureStrategySchemaSchema, {
        description: 'A list of activation strategies for the feature environment',
      }),
    ),
    variants: t.Optional(
      t.Array(VariantSchemaSchema, {
        description: 'A list of variants for the feature environment',
      }),
    ),
    changeRequestIds: t.Optional(
      t.Array(t.Number(), {
        description:
          'Experimental. A list of change request identifiers for actionable change requests that are not Cancelled, Rejected or Approved.',
      }),
    ),
    milestoneName: t.Optional(
      t.String({
        example: 'Phase One',
        description: 'Experimental: The name of the currently active release plan milestone',
      }),
    ),
    milestoneOrder: t.Optional(
      t.Number({
        example: 0,
        description:
          'Experimental: The zero-indexed order of currently active milestone in the list of all release plan milestones',
      }),
    ),
    totalMilestones: t.Optional(
      t.Number({
        example: 0,
        description:
          'Experimental: The total number of milestones in the feature environment release plan',
      }),
    ),
    lastSeenAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-01-28T16:21:39.975Z',
          description: 'The date when metrics where last collected for the feature environment',
        }),
        t.Null(),
      ]),
    ),
    hasStrategies: t.Optional(
      t.Boolean({ description: 'Whether the feature has any strategies defined.' }),
    ),
    hasEnabledStrategies: t.Optional(
      t.Boolean({ description: 'Whether the feature has any enabled strategies defined.' }),
    ),
    releasePlans: t.Optional(
      t.Array(ReleasePlanSchemaSchema, {
        description: 'Release plans for this feature environment',
      }),
    ),
    safeguards: t.Optional(
      t.Array(FeatureEnvironmentSafeguardSchemaSchema, {
        description: 'Safeguards for this feature environment',
      }),
    ),
    yes: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 974,
        description: 'How many times the feature evaluated to true (enabled)',
      }),
    ),
    no: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 50,
        description: 'How many times the feature evaluated to false (disabled)',
      }),
    ),
  },
  { additionalProperties: false, description: 'A detailed description of the feature environment' },
)

export const FeatureSchemaSchema = t.Object(
  {
    name: t.String({ example: 'disable-comments', description: 'Unique feature name' }),
    type: t.Optional(
      t.String({
        example: 'kill-switch',
        description:
          'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Controls disabling of the comments section in case of an incident',
          description: 'Detailed description of the feature',
        }),
        t.Null(),
      ]),
    ),
    archived: t.Optional(
      t.Boolean({ example: true, description: '`true` if the feature is archived' }),
    ),
    project: t.Optional(
      t.String({ example: 'dx-squad', description: 'Name of the project the feature belongs to' }),
    ),
    enabled: t.Optional(
      t.Boolean({
        example: true,
        description: '`true` if the feature is enabled, otherwise `false`.',
      }),
    ),
    stale: t.Optional(
      t.Boolean({
        example: false,
        description:
          '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
      }),
    ),
    favorite: t.Optional(
      t.Boolean({
        example: true,
        description: '`true` if the feature was favorited, otherwise `false`.',
      }),
    ),
    impressionData: t.Optional(
      t.Boolean({
        example: false,
        description:
          '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
      }),
    ),
    createdAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-01-28T15:21:39.975Z',
          description: 'The date the feature was created',
        }),
        t.Null(),
      ]),
    ),
    createdBy: t.Optional(
      t.Object(
        {
          id: t.Integer({ maximum: 9007199254740991, example: 123, description: 'The user id' }),
          name: t.String({ example: 'User', description: 'Name of the user' }),
          imageUrl: t.String({
            example: 'https://example.com/242x200.png',
            description: 'URL used for the user profile image',
          }),
        },
        { additionalProperties: false, description: 'User who created the feature flag' },
      ),
    ),
    archivedAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-01-29T15:21:39.975Z',
          description: 'The date the feature was archived',
        }),
        t.Null(),
      ]),
    ),
    environments: t.Optional(
      t.Array(FeatureEnvironmentSchemaSchema, {
        description: 'The list of environments where the feature can be used',
      }),
    ),
    tags: t.Optional(
      t.Union([t.Array(TagSchemaSchema, { description: 'The list of feature tags' }), t.Null()]),
    ),
    children: t.Optional(
      t.Array(t.String({ example: 'some-feature' }), {
        description:
          'The list of child feature names. This is an experimental field and may change.',
      }),
    ),
    lifecycle: t.Optional(
      t.Object(
        {
          stage: t.UnionEnum(['initial', 'pre-live', 'live', 'completed', 'archived'], {
            example: 'initial',
            description: 'The name of the current lifecycle stage',
            default: undefined,
          }),
          status: t.Optional(
            t.Union([
              t.String({
                example: 'kept',
                description:
                  'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
              }),
              t.Null(),
            ]),
          ),
          enteredStageAt: t.Date({
            example: '2023-01-28T15:21:39.975Z',
            description: 'When the feature entered this stage',
          }),
        },
        { additionalProperties: false, description: 'Current lifecycle stage of the feature' },
      ),
    ),
    dependencies: t.Optional(
      t.Array(
        t.Object(
          {
            feature: t.String({
              example: 'some-feature',
              description: 'The name of the parent feature',
            }),
            enabled: t.Optional(
              t.Boolean({
                example: true,
                description: 'Whether the parent feature is enabled or not',
              }),
            ),
            variants: t.Optional(
              t.Array(t.String({ example: 'some-feature-blue-variant' }), {
                description:
                  'The list of variants the parent feature should resolve to. Only valid when feature is enabled.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
        {
          description:
            'The list of parent dependencies. This is an experimental field and may change.',
        },
      ),
    ),
    collaborators: t.Optional(
      t.Object(
        {
          users: t.Array(
            t.Object(
              {
                id: t.Integer({
                  maximum: 9007199254740991,
                  example: 123,
                  description: "The user's id",
                }),
                name: t.String({
                  example: 'User',
                  description:
                    "The user's name, username, or email (prioritized in that order). If none of those are present, this property will be set to the string `unknown`",
                }),
                imageUrl: t.String({
                  example: 'https://example.com/242x200.png',
                  description: "The URL to the user's profile image",
                }),
              },
              { description: 'A simple representation of a user.' },
            ),
            {
              description:
                'Users who have made any changes to this feature flags. The list is sorted in reverse chronological order (most recent changes first)',
            },
          ),
        },
        {
          description: 'Information related to users who have made changes to this feature flage.',
        },
      ),
    ),
    links: t.Optional(
      t.Array(
        t.Object(
          {
            id: t.String({
              example: '01JTJNCJ5XVP2KPJFA03YRBZCA',
              description: 'The id of the link',
            }),
            url: t.String({
              example: 'https://github.com/search?q=cleanupReminder&type=code',
              description: 'The URL the feature is linked to',
            }),
            title: t.Optional(
              t.Union([
                t.String({ example: 'Github cleanup', description: 'The description of the link' }),
                t.Null(),
              ]),
            ),
            feature: t.Optional(
              t.String({
                example: 'disable-comments',
                description: 'The name of the feature this link belongs to',
              }),
            ),
          },
          { additionalProperties: false },
        ),
        { description: 'The list of links. This is an experimental field and may change.' },
      ),
    ),
    payloadSchema: t.Optional(
      t.Object(
        {},
        {
          description:
            'The JSON Schema document, draft 2020-12, that describes the variant payloads of the flag. Absent when the flag has none. Only present on Unleash Enterprise. This is an experimental field and may change.',
        },
      ),
    ),
    lifetimeDays: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 40,
        description:
          'The lifetime of this flag in days. If the value is `0`, the flag is expected to be permanent. Absent when the flag uses the lifetime of its feature type. This is an experimental field and may change.',
      }),
    ),
    expectedLifetimeEndsAt: t.Optional(
      t.Union([
        t.Date({
          example: '2026-11-16T14:34:12.123Z',
          description:
            'The date the flag is expected to reach the end of its lifetime. `null` if the flag is permanent. This is an experimental field and may change.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'A feature flag definition' },
)

export const FeatureTagSchemaSchema = t.Object(
  {
    featureName: t.String({
      example: 'my-feature',
      description: 'The name of the feature this tag is applied to',
    }),
    tagType: t.Optional(
      t.String({
        example: 'simple',
        description:
          'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
      }),
    ),
    tagValue: t.String({ example: 'my-tag', description: 'The value of the tag' }),
    createdByUserId: t.Optional(
      t.Union([
        t.Number({ example: 1, description: 'The id of the user who created this tag' }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Describes a tag applied to a feature' },
)

export const FeatureDependenciesSchemaSchema = t.Object(
  {
    feature: t.String({ example: 'child_feature', description: 'The name of the child feature.' }),
    dependencies: t.Array(DependentFeatureSchemaSchema, {
      description: 'List of parent features for the child feature',
    }),
  },
  {
    additionalProperties: false,
    description: 'Feature dependency connection between a child feature and its dependencies',
  },
)

export const LinkSchemaSchema = t.Object(
  {
    url: t.String({
      example: 'https://github.com/search?q=cleanupReminder&type=code',
      description: 'The URL the feature is linked to',
    }),
    title: t.Optional(
      t.Union([
        t.String({ example: 'Github cleanup', description: 'The description of the link' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'The link to any URL related to the feature' },
)

export const FeatureLinksSchemaSchema = t.Object(
  {
    feature: t.String({ example: 'child_feature', description: 'The name of the child feature.' }),
    links: t.Array(LinkSchemaSchema, { description: 'List of feature links' }),
  },
  { additionalProperties: false, description: 'A list of links for a feature' },
)

export const ExportResultSchemaSchema = t.Object(
  {
    features: t.Array(FeatureSchemaSchema, {
      example: [
        {
          name: 'my-feature',
          description: 'best feature ever',
          type: 'release',
          project: 'default',
          stale: false,
          impressionData: false,
          archived: false,
        },
      ],
      description: 'All the exported features.',
    }),
    featureStrategies: t.Array(FeatureStrategySchemaSchema, {
      example: [
        {
          name: 'flexibleRollout',
          id: '924974d7-8003-43ee-87eb-c5f887c06fd1',
          featureName: 'my-feature',
          title: 'Rollout 50%',
          parameters: { groupId: 'default', rollout: '50', stickiness: 'random' },
          constraints: [],
          disabled: false,
          segments: [1],
        },
      ],
      description:
        'All strategy instances that are used by the exported features in the `features` list.',
    }),
    featureEnvironments: t.Optional(
      t.Array(FeatureEnvironmentSchemaSchema, {
        example: [
          {
            enabled: true,
            featureName: 'my-feature',
            environment: 'development',
            variants: [
              {
                name: 'a',
                weight: 500,
                overrides: [],
                stickiness: 'random',
                weightType: 'variable',
              },
              {
                name: 'b',
                weight: 500,
                overrides: [],
                stickiness: 'random',
                weightType: 'variable',
              },
            ],
            name: 'variant-testing',
          },
        ],
        description:
          'Environment-specific configuration for all the features in the `features` list. Includes data such as whether the feature is enabled in the selected export environment, whether there are any variants assigned, etc.',
      }),
    ),
    contextFields: t.Optional(
      t.Array(ContextFieldSchemaSchema, {
        example: [
          {
            name: 'appName',
            description: 'Allows you to constrain on application name',
            stickiness: false,
            sortOrder: 2,
            legalValues: [],
          },
        ],
        description:
          'A list of all the context fields that are in use by any of the strategies in the `featureStrategies` list.',
      }),
    ),
    featureTags: t.Optional(
      t.Array(FeatureTagSchemaSchema, {
        example: [{ featureName: 'my-feature', tagType: 'simple', tagValue: 'user-facing' }],
        description:
          'A list of all the tags that have been applied to any of the features in the `features` list.',
      }),
    ),
    segments: t.Optional(
      t.Array(t.Object({ id: t.Number(), name: t.String() }, { additionalProperties: false }), {
        example: [{ id: 1, name: 'new-segment-name' }],
        description:
          'A list of all the segments that are used by the strategies in the `featureStrategies` list.',
      }),
    ),
    tagTypes: t.Array(TagTypeSchemaSchema, {
      example: [
        { name: 'simple', description: 'Used to simplify filtering of features', icon: '#' },
      ],
      description: 'A list of all of the tag types that are used in the `featureTags` list.',
    }),
    dependencies: t.Optional(
      t.Array(FeatureDependenciesSchemaSchema, {
        description: 'A list of all the dependencies for features in `features` list.',
      }),
    ),
    links: t.Optional(
      t.Array(FeatureLinksSchemaSchema, {
        description: 'A list of links for features in `features` list.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'The result of the export operation, providing you with the feature flag definitions, strategy definitions and the rest of the elements relevant to the features (tags, environments etc.)',
  },
)

export const FeatureEnvironmentMetricsSchemaSchema = t.Object(
  {
    featureName: t.Optional(
      t.String({ example: 'my.special.feature', description: 'The name of the feature' }),
    ),
    appName: t.Optional(
      t.String({
        example: 'accounting',
        description: 'The name of the application the SDK is being used in',
      }),
    ),
    environment: t.String({
      example: 'development',
      description: 'Which environment the SDK is being used in',
    }),
    timestamp: DateSchemaSchema,
    yes: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 974,
      description: 'How many times the toggle evaluated to true',
    }),
    no: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 50,
      description: 'How many times the toggle evaluated to false',
    }),
    variants: t.Optional(
      t.Record(t.String(), t.Integer({ minimum: 0, maximum: 9007199254740991 }), {
        example: { variantA: 15, variantB: 25, variantC: 5 },
        description: 'How many times each variant was returned',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'How many times `feautreName` was evaluated to `true` (yes) and `false` (no) for `appName` in `environmnet`',
  },
)

export const FeatureEnvironmentTotalUsageSchemaSchema = t.Object(
  {
    environment: t.String({
      example: 'development',
      description: 'The environment the metrics were recorded in',
    }),
    yes: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 974,
      description: 'How many times the flag evaluated to true',
    }),
    no: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 50,
      description: 'How many times the flag evaluated to false',
    }),
  },
  {
    additionalProperties: false,
    description:
      'How many times the feature flag was evaluated to `true` (yes) and `false` (no) in an environment, accumulated over the metrics retention period',
  },
)

export const FeatureEventsSchemaSchema = t.Object(
  {
    version: t.Optional(t.Literal(1, { example: 1, description: 'An API versioning number' })),
    toggleName: t.Optional(
      t.String({
        example: 'my.first.feature.flag',
        description: 'The name of the feature flag these events relate to',
      }),
    ),
    events: t.Array(EventSchemaSchema, { description: 'The list of events' }),
    totalEvents: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 13,
        description: 'How many events are there for this feature flag',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'One or more events happening to a specific feature flag',
  },
)

export const FeatureLifecycleCompletedSchemaSchema = t.Object(
  {
    status: t.UnionEnum(['kept', 'discarded'], {
      example: 'kept',
      description: 'The status of the feature after it has been marked as completed',
      default: undefined,
    }),
    statusValue: t.Optional(
      t.String({
        example: 'variant1',
        description: 'The metadata value passed in together with status',
      }),
    ),
  },
  { additionalProperties: false, description: 'A feature that has been marked as completed' },
)

export const FeatureLifecycleCountSchemaSchema = t.Object(
  {
    initial: t.Number({ example: 1, description: 'Number of features in the initial stage' }),
    preLive: t.Number({ example: 1, description: 'Number of features in the pre-live stage' }),
    live: t.Number({ example: 1, description: 'Number of features in the live stage' }),
    completed: t.Number({ example: 1, description: 'Number of features in the completed stage' }),
    archived: t.Number({ example: 1, description: 'Number of features in the archived stage' }),
  },
  { additionalProperties: false, description: 'A number features in each of the lifecycle stages' },
)

export const FeatureLifecycleSchemaSchema = t.Array(
  t.Object(
    {
      stage: t.UnionEnum(['initial', 'pre-live', 'live', 'completed', 'archived'], {
        example: 'initial',
        description: 'The name of the lifecycle stage that got recorded for a given feature',
        default: undefined,
      }),
      status: t.Optional(
        t.String({
          example: 'kept',
          description:
            'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
        }),
      ),
      enteredStageAt: t.Date({
        example: '2023-01-28T16:21:39.975Z',
        description: 'The date when the feature entered a given stage',
      }),
    },
    { additionalProperties: false, description: 'The lifecycle stage of the feature' },
  ),
  { description: 'A list of lifecycle stages for a given feature' },
)

export const FeatureMetricsSchemaSchema = t.Object(
  {
    version: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The version of this schema',
    }),
    maturity: t.String({
      example: 'stable',
      description: 'The maturity level of this API (alpha, beta, stable, deprecated)',
    }),
    data: t.Array(FeatureEnvironmentMetricsSchemaSchema, {
      description: 'Metrics gathered per environment',
    }),
  },
  { additionalProperties: false, description: 'A batch of feature metrics' },
)

export const FeatureSearchEnvironmentSchemaSchema = t.Object(
  {
    name: t.String({ example: 'my-dev-env', description: 'The name of the environment' }),
    featureName: t.Optional(
      t.String({ example: 'disable-comments', description: 'The name of the feature' }),
    ),
    environment: t.Optional(
      t.String({ example: 'development', description: 'The name of the environment' }),
    ),
    type: t.String({ example: 'development', description: 'The type of the environment' }),
    enabled: t.Boolean({
      example: true,
      description: '`true` if the feature is enabled for the environment, otherwise `false`.',
    }),
    sortOrder: t.Optional(
      t.Number({
        example: 3,
        description: 'The sort order of the feature environment in the feature environments list',
      }),
    ),
    variantCount: t.Optional(t.Number({ description: 'The number of defined variants' })),
    strategies: t.Optional(
      t.Array(FeatureStrategySchemaSchema, {
        description: 'A list of activation strategies for the feature environment',
      }),
    ),
    variants: t.Optional(
      t.Array(VariantSchemaSchema, {
        description: 'A list of variants for the feature environment',
      }),
    ),
    changeRequestIds: t.Optional(
      t.Array(t.Number(), {
        description:
          'Experimental. A list of change request identifiers for actionable change requests that are not Cancelled, Rejected or Approved.',
      }),
    ),
    milestoneName: t.Optional(
      t.String({
        example: 'Phase One',
        description: 'Experimental: The name of the currently active release plan milestone',
      }),
    ),
    milestoneOrder: t.Optional(
      t.Number({
        example: 0,
        description:
          'Experimental: The zero-indexed order of currently active milestone in the list of all release plan milestones',
      }),
    ),
    totalMilestones: t.Optional(
      t.Number({
        example: 0,
        description:
          'Experimental: The total number of milestones in the feature environment release plan',
      }),
    ),
    lastSeenAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-01-28T16:21:39.975Z',
          description: 'The date when metrics where last collected for the feature environment',
        }),
        t.Null(),
      ]),
    ),
    hasStrategies: t.Optional(
      t.Boolean({ description: 'Whether the feature has any strategies defined.' }),
    ),
    hasEnabledStrategies: t.Optional(
      t.Boolean({ description: 'Whether the feature has any enabled strategies defined.' }),
    ),
    releasePlans: t.Optional(
      t.Array(ReleasePlanSchemaSchema, {
        description: 'Release plans for this feature environment',
      }),
    ),
    safeguards: t.Optional(
      t.Array(FeatureEnvironmentSafeguardSchemaSchema, {
        description: 'Safeguards for this feature environment',
      }),
    ),
    yes: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 974,
        description: 'How many times the toggle evaluated to true in last hour bucket',
      }),
    ),
    no: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 50,
        description: 'How many times the toggle evaluated to false in last hour bucket',
      }),
    ),
  },
  { additionalProperties: false, description: 'A detailed description of the feature environment' },
)

export const FeatureSearchResponseSchemaSchema = t.Object(
  {
    name: t.String({ example: 'disable-comments', description: 'Unique feature name' }),
    type: t.String({
      example: 'kill-switch',
      description:
        'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
    }),
    description: t.Union([
      t.String({
        example: 'Controls disabling of the comments section in case of an incident',
        description: 'Detailed description of the feature',
      }),
      t.Null(),
    ]),
    dependencyType: t.Union([
      t.Union([t.Literal('parent'), t.Literal('child'), t.Null()], {
        example: 'parent',
        description:
          "The type of dependency. 'parent' means that the feature is a parent feature, 'child' means that the feature is a child feature.",
      }),
      t.Null(),
    ]),
    project: t.String({
      example: 'dx-squad',
      description: 'Name of the project the feature belongs to',
    }),
    stale: t.Boolean({
      example: false,
      description:
        '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
    }),
    favorite: t.Boolean({
      example: true,
      description: '`true` if the feature was favorited, otherwise `false`.',
    }),
    impressionData: t.Boolean({
      example: false,
      description:
        '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
    }),
    createdAt: t.Union([
      t.Date({
        example: '2023-01-28T15:21:39.975Z',
        description: 'The date the feature was created',
      }),
      t.Null(),
    ]),
    archivedAt: t.Union([
      t.Date({
        example: '2023-01-29T15:21:39.975Z',
        description: 'The date the feature was archived',
      }),
      t.Null(),
    ]),
    environments: t.Array(FeatureSearchEnvironmentSchemaSchema, {
      description: 'The list of environments where the feature can be used',
    }),
    segments: t.Array(t.String(), {
      example: ['pro-users', 'main-segment'],
      description: 'The list of segments the feature is enabled for.',
    }),
    tags: t.Optional(
      t.Union([t.Array(TagSchemaSchema, { description: 'The list of feature tags' }), t.Null()]),
    ),
    lifecycle: t.Optional(
      t.Object(
        {
          stage: t.UnionEnum(['initial', 'pre-live', 'live', 'completed', 'archived'], {
            example: 'initial',
            description: 'The name of the current lifecycle stage',
            default: undefined,
          }),
          status: t.Optional(
            t.Union([
              t.String({
                example: 'kept',
                description:
                  'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
              }),
              t.Null(),
            ]),
          ),
          enteredStageAt: t.Date({
            example: '2023-01-28T15:21:39.975Z',
            description: 'When the feature entered this stage',
          }),
        },
        { additionalProperties: false, description: 'Current lifecycle stage of the feature' },
      ),
    ),
    createdBy: t.Object(
      {
        id: t.Integer({ maximum: 9007199254740991, example: 123, description: 'The user id' }),
        name: t.String({ example: 'User', description: 'Name of the user' }),
        imageUrl: t.String({
          example: 'https://example.com/242x200.png',
          description: 'URL used for the user profile image',
        }),
      },
      { additionalProperties: false, description: 'User who created the feature flag' },
    ),
  },
  { additionalProperties: false, description: 'A feature flag definition' },
)

export const FeatureStrategySegmentSchemaSchema = t.Object(
  {
    segmentId: t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The ID of the segment',
    }),
    featureStrategyId: t.String({
      example: 'e2caa08f-30c4-4aa3-b955-54ca9e93dc13',
      description: 'The ID of the strategy',
    }),
  },
  {
    additionalProperties: false,
    description: 'An object containing a segment identifier and a strategy identifier.',
  },
)

export const FeatureTypeCountSchemaSchema = t.Object(
  {
    type: t.String({
      example: 'kill-switch',
      description:
        'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
    }),
    count: t.Number({ example: 1, description: 'Number of feature flags of this type' }),
  },
  { additionalProperties: false, description: 'A count of feature flags of a specific type' },
)

export const FeatureTypeSchemaSchema = t.Object(
  {
    id: t.String({
      example: 'kill-switch',
      description: 'The identifier of this feature flag type.',
    }),
    name: t.String({
      example: 'Kill switch',
      description: 'The display name of this feature flag type.',
    }),
    description: t.String({
      example:
        'Kill switch feature flags are used to quickly turn on or off critical functionality in your system.',
      description: 'A description of what this feature flag type is intended to be used for.',
    }),
    lifetimeDays: t.Union([
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 40,
        description:
          'How many days it takes before a feature flag of this type is flagged as [potentially stale](https://docs.getunleash.io/concepts/technical-debt#stale-and-potentially-stale-toggles) by Unleash. If this value is `null`, Unleash will never mark it as potentially stale.',
      }),
      t.Null(),
    ]),
  },
  {
    additionalProperties: false,
    description:
      'A [feature flag type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types).',
  },
)

export const FeatureTypesSchemaSchema = t.Object(
  {
    version: t.Literal(1, {
      example: 1,
      description:
        'The schema version used to describe the feature flag types listed in the `types` property.',
    }),
    types: t.Array(FeatureTypeSchemaSchema, {
      example: [
        {
          id: 'release',
          name: 'Release',
          description: 'Release feature flags are used to release new features.',
          lifetimeDays: 40,
        },
        {
          id: 'experiment',
          name: 'Experiment',
          description:
            'Experiment feature flags are used to test and verify multiple different versions of a feature.',
          lifetimeDays: 40,
        },
        {
          id: 'operational',
          name: 'Operational',
          description: 'Operational feature flags are used to control aspects of a rollout.',
          lifetimeDays: 7,
        },
        {
          id: 'kill-switch',
          name: 'Kill switch',
          description:
            'Kill switch feature flags are used to quickly turn on or off critical functionality in your system.',
          lifetimeDays: null,
        },
        {
          id: 'permission',
          name: 'Permission',
          description: 'Permission feature flags are used to control permissions in your system.',
          lifetimeDays: null,
        },
      ],
      description: 'The list of feature flag types.',
    }),
  },
  {
    additionalProperties: false,
    description:
      'A list of [feature flag types](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types) and the schema version used to represent those feature types.',
  },
)

export const FeatureUsageSchemaSchema = t.Object(
  {
    version: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'The version of this schema',
    }),
    maturity: t.String({
      example: 'stable',
      description: 'The maturity level of this API (alpha, beta, stable, deprecated)',
    }),
    featureName: t.String({
      example: 'my.special.feature',
      description: 'The name of the feature',
    }),
    lastHourUsage: t.Array(FeatureEnvironmentMetricsSchemaSchema, {
      description:
        'Last hour statistics. Accumulated per feature per environment. Contains counts for evaluations to true (yes) and to false (no)',
    }),
    totalUsage: t.Optional(
      t.Array(FeatureEnvironmentTotalUsageSchemaSchema, {
        description:
          'Total usage per environment, accumulated over the metrics retention period and sorted by environment name.',
      }),
    ),
    seenApplications: t.Array(t.String(), {
      example: ['accounting', 'billing', 'booking'],
      description: 'A list of applications seen using this feature',
    }),
  },
  {
    additionalProperties: false,
    description:
      'How many applications have seen this feature flag, as well as how this feature was evaluated the last hour',
  },
)

export const FeatureVariantsSchemaSchema = t.Object(
  {
    version: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The version of the feature variants schema.',
    }),
    variants: t.Array(VariantSchemaSchema, {
      description: 'All variants defined for a specific feature flag.',
    }),
  },
  { additionalProperties: false, description: 'A versioned collection of feature flag variants.' },
)

export const FeedbackCreateSchemaSchema = t.Object(
  {
    neverShow: t.Optional(
      t.Boolean({
        example: false,
        description:
          '`true` if the user has asked never to see this feedback questionnaire again. Defaults to `false`.',
      }),
    ),
    feedbackId: t.String({ example: 'pnps', description: 'The name of the feedback session' }),
  },
  { description: 'User feedback information to be created.' },
)

export const FeedbackResponseSchemaSchema = t.Object(
  {
    userId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'The ID of the user that gave the feedback.',
      }),
    ),
    neverShow: t.Optional(
      t.Boolean({
        example: false,
        description: '`true` if the user has asked never to see this feedback questionnaire again.',
      }),
    ),
    given: t.Optional(
      t.Union([
        t.Date({
          example: '2023-07-06T08:29:21.282Z',
          description: 'When this feedback was given',
        }),
        t.Null(),
      ]),
    ),
    feedbackId: t.Optional(
      t.String({ example: 'pnps', description: 'The name of the feedback session' }),
    ),
  },
  {
    additionalProperties: false,
    description: 'User feedback information about a particular feedback item.',
  },
)

export const FeedbackUpdateSchemaSchema = t.Object(
  {
    userId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'The ID of the user that gave the feedback.',
      }),
    ),
    neverShow: t.Optional(
      t.Boolean({
        example: false,
        description: '`true` if the user has asked never to see this feedback questionnaire again.',
      }),
    ),
    given: t.Optional(
      t.Union([
        t.Date({
          example: '2023-07-06T08:29:21.282Z',
          description: 'When this feedback was given',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'User feedback information to be updated.' },
)

export const FlagCreatorsSchemaSchema = t.Object(
  {
    total: t.Integer({
      maximum: 9007199254740991,
      example: 50,
      description: 'The total number of flag creators matching the search and access filters.',
    }),
    flagCreators: t.Array(
      t.Object(
        {
          id: t.Integer({ maximum: 9007199254740991, example: 50, description: 'The user id.' }),
          name: t.String({
            example: 'User',
            description:
              "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'The flag creators returned in the current page.' },
    ),
  },
  { description: 'A paginated list of users who have created flags across accessible projects.' },
)

export const FrontendApiClientSchemaSchema = t.Object(
  {
    appName: t.String({ description: 'Name of the application using Unleash' }),
    instanceId: t.Optional(
      t.String({
        description: 'Instance id for this application (typically hostname, podId or similar)',
      }),
    ),
    sdkVersion: t.Optional(
      t.String({ description: 'Optional field that describes the sdk version (name:version)' }),
    ),
    environment: t.Optional(
      t.String({ example: 'development', description: 'deprecated', deprecated: true }),
    ),
    interval: t.Number({
      description:
        'At which interval, in milliseconds, will this client be expected to send metrics',
    }),
    started: t.Union([t.Date(), t.Number()], {
      description: 'When this client started. Should be reported as ISO8601 time.',
    }),
    strategies: t.Array(t.String(), {
      description: 'List of strategies implemented by this application',
    }),
  },
  { description: 'Frontend SDK client registration information' },
)

export const FrontendApiFeatureSchemaSchema = t.Object(
  {
    name: t.String({ example: 'disable-comments', description: 'Unique feature name.' }),
    enabled: t.Boolean({ example: true, description: 'Always set to `true`.' }),
    impressionData: t.Boolean({
      example: false,
      description:
        '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
    }),
    variant: t.Optional(
      t.Object(
        {
          name: t.String({
            example: 'blue_group',
            description: 'The variants name. Is unique for this feature flag',
          }),
          enabled: t.Boolean({
            example: true,
            description: 'Whether the variant is enabled or not.',
          }),
          payload: t.Optional(
            t.Object(
              {
                type: t.UnionEnum(['json', 'csv', 'string', 'number'], {
                  description: 'The format of the payload.',
                  default: undefined,
                }),
                value: t.String({ description: 'The payload value stringified.' }),
              },
              {
                additionalProperties: false,
                example: { type: 'json', value: '{"color": "red"}' },
                description: 'Extra data configured for this variant',
              },
            ),
          ),
          feature_enabled: t.Optional(
            t.Boolean({ example: true, description: 'Whether the feature is enabled or not.' }),
          ),
          featureEnabled: t.Optional(
            t.Boolean({
              example: true,
              description: 'Use `feature_enabled` instead.',
              deprecated: true,
            }),
          ),
        },
        { additionalProperties: false, description: 'Variant details' },
      ),
    ),
  },
  { additionalProperties: false, description: 'Frontend API feature' },
)

export const FrontendApiFeaturesPostSchemaSchema = t.Object(
  {
    context: t.Optional(
      t.Object(
        {
          appName: t.Optional(
            t.String({
              minLength: 1,
              example: 'My cool application.',
              description: 'The name of the application.',
            }),
          ),
          currentTime: t.Optional(
            t.Date({
              example: '2022-07-05T12:56:41+02:00',
              description:
                'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
            }),
          ),
          environment: t.Optional(
            t.String({ description: 'The environment the app is running in.', deprecated: true }),
          ),
          properties: t.Optional(
            t.Record(t.String(), t.String(), {
              example: { customContextField: 'this is one!', otherCustomField: '3' },
              description: 'Additional Unleash context properties',
            }),
          ),
          remoteAddress: t.Optional(
            t.String({ example: '192.168.1.1', description: "The app's IP address" }),
          ),
          sessionId: t.Optional(
            t.String({
              example: 'b65e7b23-fec0-4814-a129-0e9861ef18fc',
              description: 'An identifier for the current session',
            }),
          ),
          userId: t.Optional(
            t.String({
              example: 'username@provider.com',
              description: 'An identifier for the current user',
            }),
          ),
        },
        { description: 'The Unleash context.' },
      ),
    ),
  },
  { description: 'The Unleash frontend API POST request body.' },
)

export const FrontendApiFeaturesSchemaSchema = t.Object(
  {
    toggles: t.Array(FrontendApiFeatureSchemaSchema, {
      description: 'The actual features returned to the Frontend SDK',
    }),
  },
  { additionalProperties: false, description: 'Frontend SDK features list' },
)

export const GroupItemSchemaSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, description: 'The group id' }),
    ),
    name: t.String({ example: 'DX team', description: 'The name of the group' }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Current members of the DX squad',
          description: 'A custom description of the group',
        }),
        t.Null(),
      ]),
    ),
    mappingsSSO: t.Optional(
      t.Array(t.String(), {
        example: ['SSOGroup1', 'SSOGroup2'],
        description: 'A list of SSO groups that should map to this Unleash group',
      }),
    ),
    rootRole: t.Optional(
      t.Union([
        t.Number({
          example: 1,
          description:
            'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
        }),
        t.Null(),
      ]),
    ),
    scimId: t.Optional(
      t.Union([
        t.String({
          example: '01HTMEXAMPLESCIMID7SWWGHN7',
          description: 'The SCIM ID of the group, only present if managed by SCIM',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'A detailed information about a user group' },
)

export const UserSchemaSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, example: 123, description: 'The user id' }),
    name: t.Optional(
      t.Union([t.String({ example: 'User', description: 'Name of the user' }), t.Null()]),
    ),
    email: t.Optional(t.String({ example: 'user@example.com', description: 'Email of the user' })),
    username: t.Optional(
      t.Union([
        t.String({ example: 'hunter', description: 'A unique username for the user' }),
        t.Null(),
      ]),
    ),
    imageUrl: t.Optional(
      t.String({
        example: 'https://example.com/242x200.png',
        description: 'URL used for the user profile image',
      }),
    ),
    inviteLink: t.Optional(
      t.String({
        example: 'http://localhost:4242/invite-link/some-secret',
        description:
          'If the user is actively inviting other users, this is the link that can be shared with other users',
      }),
    ),
    loginAttempts: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 3,
        description: 'How many unsuccessful attempts at logging in has the user made',
      }),
    ),
    emailSent: t.Optional(
      t.Boolean({ example: false, description: 'Is the welcome email sent to the user or not' }),
    ),
    rootRole: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description:
          'Which [root role](https://docs.getunleash.io/concepts/rbac#predefined-roles) this user is assigned',
      }),
    ),
    seenAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-06-30T11:42:00.345Z',
          description: 'The last time this user logged in',
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(
      t.Date({
        example: '2023-06-30T11:41:00.123Z',
        description: 'The user was created at this time',
      }),
    ),
    accountType: t.Optional(
      t.UnionEnum(['User', 'Service Account'], {
        example: 'User',
        description: 'A user is either an actual User or a Service Account',
        default: undefined,
      }),
    ),
    permissions: t.Optional(t.Array(t.String(), { description: 'Deprecated' })),
    scimId: t.Optional(
      t.Union([
        t.String({
          example: '01HTMEXAMPLESCIMID7SWWGHN6',
          description: 'The SCIM ID of the user, only present if managed by SCIM',
        }),
        t.Null(),
      ]),
    ),
    seatType: t.Optional(
      t.Union([
        t.String({ example: 'Regular', description: 'The seat type of this user' }),
        t.Null(),
      ]),
    ),
    companyRole: t.Optional(
      t.Union([
        t.String({ example: 'Developer', description: 'The role of the user within the company.' }),
        t.Null(),
      ]),
    ),
    productUpdatesEmailConsent: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description: 'Whether the user has consented to receive product update emails.',
        }),
        t.Null(),
      ]),
    ),
    activeSessions: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 2,
          description: 'Count of active browser sessions for this user',
        }),
        t.Null(),
      ]),
    ),
    deletedSessions: t.Optional(
      t.Number({
        example: 1,
        description: 'Experimental. The number of deleted browser sessions after last login',
      }),
    ),
  },
  { additionalProperties: false, description: 'An Unleash user' },
)

export const GroupUserModelSchemaSchema = t.Object(
  {
    joinedAt: t.Optional(
      t.Date({
        example: '2023-06-30T11:41:00.123Z',
        description: 'The date when the user joined the group',
      }),
    ),
    createdBy: t.Optional(
      t.Union([
        t.String({
          example: 'admin',
          description: 'The username of the user who added this user to this group',
        }),
        t.Null(),
      ]),
    ),
    user: UserSchemaSchema,
  },
  { additionalProperties: false, description: 'Details for a single user belonging to a group' },
)

export const GroupSchemaSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, description: 'The group id' }),
    ),
    name: t.String({ example: 'DX team', description: 'The name of the group' }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Current members of the DX squad',
          description: 'A custom description of the group',
        }),
        t.Null(),
      ]),
    ),
    mappingsSSO: t.Optional(
      t.Array(t.String(), {
        example: ['SSOGroup1', 'SSOGroup2'],
        description: 'A list of SSO groups that should map to this Unleash group',
      }),
    ),
    rootRole: t.Optional(
      t.Union([
        t.Number({
          example: 1,
          description:
            'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
        }),
        t.Null(),
      ]),
    ),
    createdBy: t.Optional(
      t.Union([
        t.String({ example: 'admin', description: 'A user who created this group' }),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(
      t.Union([
        t.Date({ example: '2023-06-30T11:41:00.123Z', description: 'When was this group created' }),
        t.Null(),
      ]),
    ),
    users: t.Optional(
      t.Array(GroupUserModelSchemaSchema, {
        description: 'A list of users belonging to this group',
      }),
    ),
    projects: t.Optional(
      t.Array(t.String(), {
        example: ['default', 'my-project'],
        description: 'A list of projects where this group is used',
      }),
    ),
    userCount: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description: 'The number of users that belong to this group',
      }),
    ),
    scimId: t.Optional(
      t.Union([
        t.String({
          example: '01HTMEXAMPLESCIMID7SWWGHN7',
          description: 'The SCIM ID of the group, only present if managed by SCIM',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'A detailed information about a user group' },
)

export const GroupWriteResponseSchemaSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 1, description: 'The group id' }),
    ),
    name: t.String({ example: 'DX team', description: 'The name of the group' }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Current members of the DX squad',
          description: 'A custom description of the group',
        }),
        t.Null(),
      ]),
    ),
    mappingsSSO: t.Optional(
      t.Array(t.String(), {
        example: ['SSOGroup1', 'SSOGroup2'],
        description: 'A list of SSO groups that should map to this Unleash group',
      }),
    ),
    rootRole: t.Optional(
      t.Union([
        t.Number({
          example: 1,
          description:
            'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
        }),
        t.Null(),
      ]),
    ),
    createdBy: t.Optional(
      t.Union([
        t.String({ example: 'admin', description: 'A user who created this group' }),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(
      t.Union([
        t.Date({ example: '2023-06-30T11:41:00.123Z', description: 'When was this group created' }),
        t.Null(),
      ]),
    ),
    projects: t.Optional(
      t.Array(t.String(), {
        example: ['default', 'my-project'],
        description: 'A list of projects where this group is used',
      }),
    ),
    userCount: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description: 'The number of users that belong to this group',
      }),
    ),
    scimId: t.Optional(
      t.Union([
        t.String({
          example: '01HTMEXAMPLESCIMID7SWWGHN7',
          description: 'The SCIM ID of the group, only present if managed by SCIM',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A user group returned after create or update. User membership is intentionally omitted; fetch the group resource when membership details are needed.',
  },
)

export const GroupsSchemaSchema = t.Object(
  { groups: t.Optional(t.Array(GroupSchemaSchema, { description: 'A list of groups' })) },
  {
    additionalProperties: false,
    description: 'A list of [user groups](https://docs.getunleash.io/concepts/rbac#user-groups)',
  },
)

export const HealthCheckSchemaSchema = t.Object(
  {
    health: t.UnionEnum(['GOOD', 'BAD'], {
      example: 'GOOD',
      description:
        'The state this Unleash instance is in. GOOD if the server is up and running. It never returns BAD, if the server is unhealthy you will get an unsuccessful http response.',
      default: undefined,
    }),
  },
  {
    additionalProperties: false,
    description:
      'Used by service orchestrators to decide whether this Unleash instance should be marked as healthy or unhealthy',
  },
)

export const ProjectEnvironmentSchemaSchema = t.Object(
  {
    environment: t.String({
      example: 'development',
      description: 'The environment to add to the project',
    }),
    changeRequestsEnabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether change requests should be enabled or for this environment on the project or not',
      }),
    ),
    defaultStrategy: t.Optional(CreateFeatureStrategySchemaSchema),
  },
  {
    additionalProperties: false,
    description:
      'Add an environment to a project, optionally also sets if change requests are enabled for this environment on the project',
  },
)

export const ProjectStatsSchemaSchema = t.Object(
  {
    avgTimeToProdCurrentWindow: t.Number({
      example: 10,
      description:
        'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
    }),
    createdCurrentWindow: t.Number({
      example: 15,
      description: 'The number of feature flags created during the current window',
    }),
    createdPastWindow: t.Number({
      example: 15,
      description: 'The number of feature flags created during the previous window',
    }),
    archivedCurrentWindow: t.Number({
      example: 5,
      description: 'The number of feature flags that were archived during the current window',
    }),
    archivedPastWindow: t.Number({
      example: 5,
      description: 'The number of feature flags that were archived during the previous window',
    }),
    projectActivityCurrentWindow: t.Number({
      example: 100,
      description: 'The number of project events that occurred during the current window',
    }),
    projectActivityPastWindow: t.Number({
      example: 100,
      description: 'The number of project events that occurred during the previous window',
    }),
    projectMembersAddedCurrentWindow: t.Number({
      example: 1,
      description: 'The number of members that were added to the project during the current window',
    }),
  },
  {
    additionalProperties: false,
    description:
      'Statistics for a project, including the average time to production, number of features created, the project activity and more.\n\nStats are divided into current and previous **windows**.\n- The **current window** is the past 30 days.\n- The **previous window** is the 30 days **before** the current window (from 60 to 30 days ago)',
  },
)

export const HealthOverviewSchemaSchema = t.Object(
  {
    version: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The project overview version.',
    }),
    name: t.String({ example: 'enterprisegrowth', description: "The project's name" }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'The project for all things enterprisegrowth',
          description: "The project's description",
        }),
        t.Null(),
      ]),
    ),
    defaultStickiness: t.String({
      example: 'userId',
      description:
        'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
    }),
    mode: t.UnionEnum(['open', 'protected', 'private'], {
      example: 'open',
      description:
        "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
      default: undefined,
    }),
    featureLimit: t.Optional(
      t.Union([
        t.Number({
          example: 100,
          description:
            'A limit on the number of features allowed in the project. Null if no limit.',
        }),
        t.Null(),
      ]),
    ),
    members: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 5,
      description: 'The number of users/members in the project.',
    }),
    health: t.Integer({
      maximum: 9007199254740991,
      example: 95,
      description: 'Use `technicalDebt` instead.',
      deprecated: true,
    }),
    technicalDebt: t.Number({
      minimum: 0,
      maximum: 100,
      example: 25,
      description:
        "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
    }),
    environments: t.Array(ProjectEnvironmentSchemaSchema, {
      description:
        'An array containing the names of all the environments configured for the project.',
    }),
    features: t.Array(FeatureSchemaSchema, {
      description:
        'An array containing an overview of all the features of the project and their individual status',
    }),
    updatedAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-04-19T08:15:14.000Z',
          description: 'When the project was last updated.',
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-04-19T08:15:14.000Z',
          description: 'When the project was last updated.',
        }),
        t.Null(),
      ]),
    ),
    favorite: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Indicates if the project has been marked as a favorite by the current user requesting the project health overview.',
      }),
    ),
    stats: t.Optional(ProjectStatsSchemaSchema),
    featureNaming: t.Optional(CreateFeatureNamingPatternSchemaSchema),
  },
  {
    additionalProperties: false,
    description:
      "An overview of a project's stats and its health as described in the documentation on [technical debt](https://docs.getunleash.io/concepts/technical-debt)",
  },
)

export const HealthReportSchemaSchema = t.Object(
  {
    version: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The project overview version.',
    }),
    name: t.String({ example: 'enterprisegrowth', description: "The project's name" }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'The project for all things enterprisegrowth',
          description: "The project's description",
        }),
        t.Null(),
      ]),
    ),
    defaultStickiness: t.String({
      example: 'userId',
      description:
        'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
    }),
    mode: t.UnionEnum(['open', 'protected', 'private'], {
      example: 'open',
      description:
        "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
      default: undefined,
    }),
    featureLimit: t.Optional(
      t.Union([
        t.Number({
          example: 100,
          description:
            'A limit on the number of features allowed in the project. Null if no limit.',
        }),
        t.Null(),
      ]),
    ),
    members: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 5,
      description: 'The number of users/members in the project.',
    }),
    health: t.Integer({
      maximum: 9007199254740991,
      example: 95,
      description: 'Use `technicalDebt` instead.',
      deprecated: true,
    }),
    technicalDebt: t.Number({
      minimum: 0,
      maximum: 100,
      example: 25,
      description:
        "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
    }),
    environments: t.Array(ProjectEnvironmentSchemaSchema, {
      description:
        'An array containing the names of all the environments configured for the project.',
    }),
    features: t.Array(FeatureSchemaSchema, {
      description:
        'An array containing an overview of all the features of the project and their individual status',
    }),
    updatedAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-04-19T08:15:14.000Z',
          description: 'When the project was last updated.',
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-04-19T08:15:14.000Z',
          description: 'When the project was last updated.',
        }),
        t.Null(),
      ]),
    ),
    favorite: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Indicates if the project has been marked as a favorite by the current user requesting the project health overview.',
      }),
    ),
    stats: t.Optional(ProjectStatsSchemaSchema),
    featureNaming: t.Optional(CreateFeatureNamingPatternSchemaSchema),
    potentiallyStaleCount: t.Number({
      example: 5,
      description: 'The number of potentially stale feature flags.',
    }),
    activeCount: t.Number({ example: 2, description: 'The number of active feature flags.' }),
    staleCount: t.Number({ example: 10, description: 'The number of stale feature flags.' }),
  },
  {
    additionalProperties: false,
    description:
      'A report of the current health of the requested project, with datapoints like counters of currently active, stale, and potentially stale feature flags.',
  },
)

export const IdSchemaSchema = t.Object(
  { id: t.String({ example: 'user@example.com', description: 'User email' }) },
  { additionalProperties: false, description: 'Email id used for password reset' },
)

export const IdsSchemaSchema = t.Object(
  {
    ids: t.Array(t.Number({ minimum: 0 }), {
      example: [12, 212],
      description: 'Ids, for instance userid',
    }),
  },
  { additionalProperties: false, description: 'Used for bulk deleting multiple ids' },
)

export const ImportTogglesSchemaSchema = t.Object(
  {
    project: t.String({
      example: 'My awesome project',
      description: 'The exported [project](https://docs.getunleash.io/concepts/projects)',
    }),
    environment: t.String({
      example: 'development',
      description: 'The exported [environment](https://docs.getunleash.io/concepts/environments)',
    }),
    data: ExportResultSchemaSchema,
  },
  {
    additionalProperties: false,
    description: 'The result of the export operation for a project and environment, used at import',
  },
)

export const ImportTogglesValidateItemSchemaSchema = t.Object(
  {
    message: t.String({
      example:
        'You cannot import a feature that already exist in other projects. You already have the following features defined outside of project default:',
      description: 'The validation error message',
    }),
    affectedItems: t.Array(t.String(), {
      example: ['some-feature-a', 'some-feature-b'],
      description: 'The items affected by this error message ',
    }),
  },
  {
    additionalProperties: false,
    description: 'A description of an error or warning pertaining to a feature flag import job.',
  },
)

export const ImportTogglesValidateSchemaSchema = t.Object(
  {
    errors: t.Array(ImportTogglesValidateItemSchemaSchema, {
      example: [
        {
          message:
            'You cannot import a feature that already exist in other projects. You already have the following features defined outside of project default:',
          affectedItems: ['my-feature (in project project-854)'],
        },
      ],
      description:
        'A list of errors that prevent the provided data from being successfully imported.',
    }),
    warnings: t.Array(ImportTogglesValidateItemSchemaSchema, {
      example: [
        {
          message:
            'The following strategy types will be used in import. Please make sure the strategy type parameters are configured as in source environment:',
          affectedItems: ['custom-strategy-7'],
        },
      ],
      description: 'A list of warnings related to the provided data.',
    }),
    permissions: t.Optional(
      t.Array(ImportTogglesValidateItemSchemaSchema, {
        example: [],
        description:
          'Any additional permissions required to import the data. If the list is empty, you require no additional permissions beyond what your user already has.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'An object containing [feature import](https://docs.getunleash.io/concepts/import-export) validation results.',
  },
)

export const InactiveUserSchemaSchema = t.Object(
  {
    id: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 123,
      description: 'The user id',
    }),
    name: t.Optional(
      t.Union([t.String({ example: 'Ned Ryerson', description: 'Name of the user' }), t.Null()]),
    ),
    email: t.Optional(t.String({ example: 'user@example.com', description: 'Email of the user' })),
    username: t.Optional(
      t.Union([
        t.String({ example: 'nedryerson', description: 'A unique username for the user' }),
        t.Null(),
      ]),
    ),
    seenAt: t.Optional(
      t.Union([
        t.Date({
          example: '2024-01-25T11:42:00.345Z',
          description: 'The last time this user logged in',
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(
      t.Date({
        example: '2023-12-31T23:59:59.999Z',
        description: 'The user was created at this time',
      }),
    ),
    patSeenAt: t.Optional(
      t.Union([
        t.Date({
          example: '2024-01-01T23:59:59.999Z',
          description: "The last time this user's PAT token (if any) was used",
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'A Unleash user that has been flagged as inactive' },
)

export const InactiveUsersSchemaSchema = t.Object(
  {
    version: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: 'The version of this schema. Used to keep track of compatibility',
    }),
    inactiveUsers: t.Array(InactiveUserSchemaSchema, {
      description: 'The list of users that are flagged as inactive',
    }),
    totalInactiveUsers: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'The total number of inactive users',
    }),
  },
  { additionalProperties: false, description: 'A list of users that has been flagged as inactive' },
)

export const InstanceAdminStatsSchemaSchema = t.Object(
  {
    instanceId: t.String({
      example: 'ed3861ae-78f9-4e8c-8e57-b57efc15f82b',
      description:
        'A unique identifier for this instance. Generated by the database migration scripts at first run. Typically a UUID.',
    }),
    timestamp: t.Optional(
      t.Union([
        t.Date({
          example: '2023-06-12T12:25:06Z',
          description: 'When these statistics were produced',
        }),
        t.Null(),
      ]),
    ),
    versionOSS: t.Optional(
      t.String({
        example: '5.1.7',
        description: 'The version of Unleash OSS that is bundled in this instance',
      }),
    ),
    versionEnterprise: t.Optional(
      t.String({
        example: '5.1.7',
        description: 'The version of Unleash Enterprise that is bundled in this instance',
      }),
    ),
    users: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 8,
        description: 'The number of users this instance has',
      }),
    ),
    previousDayMetricsBucketsCount: t.Optional(
      t.Object(
        {
          enabledCount: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              example: 10,
              description:
                'The number of enabled/disabled metrics buckets recorded in the previous day',
            }),
          ),
          variantCount: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              example: 10,
              description: 'The number of variant metrics buckets recorded in the previous day',
            }),
          ),
        },
        {
          description:
            'The number client metrics buckets records recorded in the previous day. # features * # apps * # envs * # hours with metrics',
        },
      ),
    ),
    activeUsers: t.Optional(
      t.Object(
        {
          last7: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              example: 5,
              description: 'The number of active users in the last 7 days',
            }),
          ),
          last30: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              example: 10,
              description: 'The number of active users in the last 30 days',
            }),
          ),
          last60: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              example: 12,
              description: 'The number of active users in the last 60 days',
            }),
          ),
          last90: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              example: 15,
              description: 'The number of active users in the last 90 days',
            }),
          ),
        },
        { description: 'The number of active users in the last 7, 30 and 90 days' },
      ),
    ),
    licensedUsers: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 10,
        description:
          'The number of users who had access to Unleash within the last 30 days, including those who may have been deleted during this period.',
      }),
    ),
    productionChanges: t.Optional(
      t.Object(
        {
          last30: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              example: 10,
              description: 'The number of changes in production in the last 30 days',
            }),
          ),
          last60: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              example: 12,
              description: 'The number of changes in production in the last 60 days',
            }),
          ),
          last90: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              example: 15,
              description: 'The number of changes in production in the last 90 days',
            }),
          ),
        },
        {
          description:
            'The number of changes to the production environment in the last 30, 60 and 90 days',
        },
      ),
    ),
    featureToggles: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 47,
        description: 'The number of feature-toggles this instance has',
      }),
    ),
    projects: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 3,
        description: 'The number of projects defined in this instance.',
      }),
    ),
    contextFields: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 7,
        description: 'The number of context fields defined in this instance.',
      }),
    ),
    roles: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 5,
        description: 'The number of roles defined in this instance',
      }),
    ),
    groups: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 12,
        description: 'The number of groups defined in this instance',
      }),
    ),
    environments: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 3,
        description: 'The number of environments defined in this instance',
      }),
    ),
    segments: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 19,
        description: 'The number of segments defined in this instance',
      }),
    ),
    strategies: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 8,
        description: 'The number of strategies defined in this instance',
      }),
    ),
    SAMLenabled: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether or not SAML authentication is enabled for this instance',
      }),
    ),
    OIDCenabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether or not OIDC authentication is enabled for this instance',
      }),
    ),
    clientApps: t.Optional(
      t.Array(
        t.Object(
          {
            range: t.Optional(
              t.UnionEnum(['allTime', '30d', '7d'], {
                example: '30d',
                description: 'A description of a time range',
                default: undefined,
              }),
            ),
            count: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1,
                description:
                  'The number of client applications that have been observed in this period',
              }),
            ),
          },
          {
            description:
              'An entry describing how many client applications has been observed over the defined range',
          },
        ),
        {
          description:
            'A count of connected applications in the last week, last month and all time since last restart',
        },
      ),
    ),
    featureExports: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 0,
        description: 'The number of export operations on this instance',
      }),
    ),
    featureImports: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 0,
        description: 'The number of import operations on this instance',
      }),
    ),
    apiTokens: t.Optional(
      t.Object(
        {
          admin: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              example: 5,
              description: 'The number of admin tokens.',
            }),
          ),
          client: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              example: 5,
              description: 'The number of client tokens.',
            }),
          ),
          frontend: t.Optional(
            t.Integer({
              minimum: 0,
              maximum: 9007199254740991,
              example: 5,
              description: 'The number of frontend tokens.',
            }),
          ),
        },
        { description: 'The number of API tokens in Unleash, split by type' },
      ),
    ),
    maxEnvironmentStrategies: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 3,
        description:
          'The highest number of strategies used on a single feature flag in a single environment.',
      }),
    ),
    maxConstraints: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 4,
        description: 'The highest number of constraints used on a single strategy.',
      }),
    ),
    maxConstraintValues: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 17,
        description: 'The highest number of constraint values used on a single constraint.',
      }),
    ),
    releaseTemplates: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 2,
        description: 'The number of release templates in this instance',
      }),
    ),
    releasePlans: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description: 'The number of release plans in this instance',
      }),
    ),
    edgeInstanceUsage: t.Optional(
      t.Record(t.String(), t.Number({ minimum: 0 }), {
        example: { '2025-09': 2.25, '2025-08': 1.75, '2024-10': 0.45 },
        description:
          'The average number of edge instances, per month, in the last 12 months, rounded to 3 decimal places',
      }),
    ),
    readOnlyUsers: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description: 'The number of ReadOnly users in this instance',
      }),
    ),
    sum: t.Optional(
      t.String({
        example: 'b023323477abb1eb145bebf3cdb30a1c2063e3edc1f7ae474ed8ed6c80de9a3b',
        description:
          'A SHA-256 checksum of the instance statistics to be used to verify that the data in this object has not been tampered with',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Information about an instance and statistics about usage of various features of Unleash',
  },
)

export const IntegrationEventSchemaSchema = t.Object(
  {
    id: t.String({
      pattern: '^[0-9]+$',
      example: '7',
      description:
        "The integration event's ID. Integration event IDs are incrementing integers. In other words, a more recently created integration event will always have a higher ID than an older one. This ID is represented as a string since it is a BigInt.",
    }),
    integrationId: t.Integer({
      maximum: 9007199254740991,
      example: 42,
      description: 'The ID of the integration that the integration event belongs to.',
    }),
    createdAt: t.Date({
      example: '2023-12-27T13:37:00+01:00',
      description:
        'The date and time of when the integration event was created. In other words, the date and time of when the integration handled the event.',
    }),
    state: t.UnionEnum(['success', 'failed', 'successWithErrors'], {
      example: 'failed',
      description:
        'The state of the integration event. Can be one of `success`, `failed` or `successWithErrors`.',
      default: undefined,
    }),
    stateDetails: t.String({
      example: 'Status code: 429 - Rate limit reached.',
      description: 'Details about the state of the integration event.',
    }),
    event: EventSchemaSchema,
    details: t.Object(
      {},
      {
        example: {
          message: '*user@yourcompany.com* created a new *slack-app* integration configuration',
          channels: ['engineering', 'unleash-updates'],
        },
        description:
          'Detailed information about the integration event. The contents vary depending on the type of integration and the specific details.',
      },
    ),
  },
  { additionalProperties: false, description: 'An object describing an integration event.' },
)

export const IntegrationEventsSchemaSchema = t.Object(
  {
    integrationEvents: t.Array(IntegrationEventSchemaSchema, {
      description: 'A list of integration events.',
    }),
  },
  {
    additionalProperties: false,
    description: 'A response model with a list of integration events.',
  },
)

export const LoginSchemaSchema = t.Object(
  {
    username: t.String({ example: 'user', description: 'The username trying to log in' }),
    password: t.String({
      example: 'hunter2',
      description: 'The password of the user trying to log in',
    }),
  },
  { additionalProperties: false, description: 'A username/password login request' },
)

export const MaintenanceSchemaSchema = t.Object(
  {
    enabled: t.Boolean({
      example: true,
      description: 'Whether maintenance mode is enabled or not.',
    }),
  },
  {
    additionalProperties: false,
    description: "The current state of Unleash's maintenance mode feature.",
  },
)

export const PermissionSchemaSchema = t.Object(
  {
    permission: t.String({
      example: 'UPDATE_FEATURE_STRATEGY',
      description:
        '[Project](https://docs.getunleash.io/concepts/rbac#project-level-permissions) or [environment](https://docs.getunleash.io/concepts/rbac#environment-level-permissions) permission name',
    }),
    project: t.Optional(
      t.String({ example: 'my-project', description: 'The project this permission applies to' }),
    ),
    environment: t.Optional(
      t.String({
        example: 'development',
        description: 'The environment this permission applies to',
      }),
    ),
  },
  { additionalProperties: false, description: 'Project and environment permissions' },
)

export const MeSchemaSchema = t.Object(
  {
    user: UserSchemaSchema,
    permissions: t.Array(PermissionSchemaSchema, {
      description: 'User permissions for projects and environments',
    }),
    feedback: t.Array(FeedbackResponseSchemaSchema, { description: 'User feedback information' }),
    splash: t.Record(t.String(), t.Boolean(), { description: 'Splash screen configuration' }),
  },
  { additionalProperties: false, description: 'Detailed user information' },
)

export const MetricQuerySchemaSchema = t.Object(
  {
    metricName: t.String({
      example: 'unleash_counter_feature_toggle_usage_total',
      description:
        'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
    }),
    timeRange: t.UnionEnum(['hour', 'day', 'week', 'month'], {
      example: 'day',
      description: 'The time range for the metric data.',
      default: undefined,
    }),
    aggregationMode: t.UnionEnum(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50'], {
      example: 'rps',
      description: 'The aggregation mode for the metric data.',
      default: undefined,
    }),
    labelSelectors: t.Record(t.String(), t.Array(t.String()), {
      example: { environment: ['development'], project: ['default'] },
      description: 'The selected labels and their values for filtering the metric data.',
    }),
    source: t.Optional(
      t.UnionEnum(['internal', 'external'], {
        example: 'internal',
        description:
          'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Common metric query configuration for selecting and filtering metric data.',
  },
)

export const NameSchemaSchema = t.Object(
  { name: t.String({ example: 'betaUser', description: 'The name of the represented object.' }) },
  { additionalProperties: false, description: 'An object with a name' },
)

export const OnboardingStatusSchemaSchema = t.Union(
  [
    t.Object(
      {
        status: t.UnionEnum(['onboarding-started', 'sdk-connected', 'onboarded'], {
          example: 'onboarding-started',
          default: undefined,
        }),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        status: t.Literal('first-flag-created', { example: 'first-flag-created' }),
        feature: t.String({
          example: 'my-feature-flag',
          description: 'The name of the feature flag',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { status: 'first-flag-created', feature: 'my-feature-flag' },
    description: 'The current onboarding status of a project.',
  },
)

export const OutdatedSdksSchemaSchema = t.Object(
  {
    sdks: t.Array(
      t.Object(
        {
          sdkVersion: t.String({
            example: 'unleash-client-java:7.0.0',
            description:
              'An outdated SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
          }),
          applications: t.Array(
            t.String({ example: 'accounting', description: 'Name of the application' }),
            { description: 'A list of applications using the SDK version' },
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'A list of SDKs' },
    ),
  },
  { additionalProperties: false, description: 'Data about outdated SDKs that should be upgraded.' },
)

export const ParentFeatureOptionsSchemaSchema = t.Array(t.String(), {
  description:
    'A list of parent feature names available for a given child feature. Features that have their own parents are excluded.',
})

export const ParentVariantOptionsSchemaSchema = t.Array(t.String(), {
  description:
    'A list of parent variant names available for a given parent feature. This list includes strategy variants and feature environment variants.',
})

export const PasswordSchemaSchema = t.Object(
  {
    password: t.String({
      example: 'k!5As3HquUrQ',
      description: 'The new password to change or validate.',
    }),
    oldPassword: t.Optional(
      t.String({
        example: 'Oldk!5As3HquUrQ',
        description:
          'The old password the user is changing. This field is for the non-admin users changing their own password.',
      }),
    ),
    confirmPassword: t.Optional(
      t.String({
        example: 'k!5As3HquUrQ',
        description:
          'The confirmation of the new password. This field is for the non-admin users changing their own password.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Fields used to create new password or update old password',
  },
)

export const PatSchemaSchema = t.Object(
  {
    id: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        "The PAT's ID. PAT IDs are incrementing integers. In other words, a more recently created PAT will always have a higher ID than an older one.",
    }),
    secret: t.Optional(
      t.String({
        example: 'user:xyzrandomstring',
        description:
          'The token used for authentication. It is automatically generated by Unleash when the PAT is created and that is the only time this property is returned.',
      }),
    ),
    createdAt: t.Date({
      example: '2023-04-19T08:15:14.000Z',
      description: 'The date and time of when the PAT was created.',
    }),
    seenAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-04-19T08:15:14.000Z',
          description:
            'When the PAT was last seen/used to authenticate with. `null` if it has not been used yet.',
        }),
        t.Null(),
      ]),
    ),
    userId: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1337,
        description: 'The ID of the user this PAT belongs to.',
      }),
    ),
    expiryWarning: t.Optional(
      t.UnionEnum(['expires-soon', 'expired'], {
        example: 'expires-soon',
        description:
          'A warning about the expiration of this PAT, absent when there is nothing to warn about. `expires-soon` means the PAT is past the middle of its lifetime and expires within one of the configured `tokenExpiryNotificationDays` lead times; `expired` means it is no longer usable.',
        default: undefined,
      }),
    ),
    description: t.String({
      example: 'user:xyzrandomstring',
      description: "The PAT's description.",
    }),
    expiresAt: t.Date({
      example: '2023-04-19T08:15:14.000Z',
      description: "The PAT's expiration date.",
    }),
  },
  {
    description:
      'Describes a [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PAT. PATs are automatically scoped to the authenticated user.',
  },
)

export const PatchSchemaSchema = t.Object(
  {
    path: t.String({ example: '/type', description: 'The path to the property to operate on' }),
    op: t.UnionEnum(['add', 'remove', 'replace', 'copy', 'move', 'test'], {
      example: 'replace',
      description: 'The kind of operation to perform',
      default: undefined,
    }),
    from: t.Optional(
      t.String({
        example: '/type',
        description: 'The target to move or copy from, if performing one of those operations',
      }),
    ),
    value: t.Optional(t.Unknown()),
  },
  { description: 'A [JSON patch](https://www.rfc-editor.org/rfc/rfc6902) operation description' },
)

export const PatchesSchemaSchema = t.Array(PatchSchemaSchema, { description: 'A list of patches' })

export const PatsSchemaSchema = t.Object(
  { pats: t.Optional(t.Array(PatSchemaSchema, { description: 'A collection of PATs.' })) },
  {
    description:
      'Contains a collection of [personal access tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PATs. PATs are automatically scoped to the authenticated user.',
  },
)

export const PersonalDashboardProjectDetailsSchemaSchema = t.Object(
  {
    insights: t.Object(
      {
        avgHealthCurrentWindow: t.Union([
          t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            example: 80,
            description: "The project's average health score over the last 4 weeks",
          }),
          t.Null(),
        ]),
        avgHealthPastWindow: t.Union([
          t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            example: 70,
            description: "The project's average health score over the previous 4-week window",
          }),
          t.Null(),
        ]),
        totalFlags: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 100,
          description: 'The current number of non-archived flags',
        }),
        activeFlags: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 98,
          description: 'The number of active flags that are not stale or potentially stale',
        }),
        staleFlags: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 0,
          description: 'The current number of flags that have been manually marked as stale',
        }),
        potentiallyStaleFlags: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 2,
          description: 'The number of potentially stale flags as calculated by Unleash',
        }),
        health: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 80,
          description: 'Use `technicalDebt` instead.',
          deprecated: true,
        }),
        technicalDebt: t.Integer({
          minimum: 0,
          maximum: 100,
          example: 25,
          description:
            "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
        }),
      },
      {
        additionalProperties: false,
        description:
          'Insights for the project, including flag data and project health information.',
      },
    ),
    onboardingStatus: OnboardingStatusSchemaSchema,
    latestEvents: t.Array(
      t.Object(
        {
          id: t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            description: 'The ID of the event.',
          }),
          summary: t.Union([
            t.String({
              description: '**[Experimental]** A markdown-formatted summary of the event.',
            }),
            t.Null(),
          ]),
          createdBy: t.String({ example: 'johndoe', description: 'Which user created this event' }),
          createdByImageUrl: t.String({
            example: 'https://example.com/242x200.png',
            description: 'URL used for the user profile image of the event author',
          }),
          createdAt: t.Date({
            example: '2021-09-01T12:00:00Z',
            description: 'When the event was recorded',
          }),
        },
        { additionalProperties: false, description: 'An event summary' },
      ),
      { description: 'The latest events for the project.' },
    ),
    owners: t.Union(
      [
        t.Array(
          t.Union([
            t.Object({
              ownerType: t.Literal('user'),
              name: t.String({ example: 'User Name' }),
              imageUrl: t.Optional(
                t.Union([t.String({ example: 'https://example.com/image.jpg' }), t.Null()]),
              ),
              email: t.Optional(t.Union([t.String({ example: 'user@example.com' }), t.Null()])),
            }),
            t.Object({ ownerType: t.Literal('group'), name: t.String({ example: 'Group Name' }) }),
          ]),
          { minItems: 1 },
        ),
        t.Array(t.Object({ ownerType: t.Literal('system') }), { minItems: 1, maxItems: 1 }),
      ],
      {
        description:
          'The users and/or groups that have the "owner" role in this project. If no such users or groups exist, the list will contain the "system" owner instead.',
      },
    ),
    roles: t.Array(
      t.Object(
        {
          name: t.String({ example: 'Owner', description: 'The name of the role' }),
          id: t.Integer({
            maximum: 9007199254740991,
            example: 4,
            description: 'The id of the role',
          }),
          type: t.UnionEnum(['custom', 'project'], {
            example: 'project',
            description: 'The type of the role',
            default: undefined,
          }),
        },
        { additionalProperties: false, description: 'An Unleash role.' },
      ),
      { description: 'The list of roles that the user has in this project.' },
    ),
  },
  { additionalProperties: false, description: 'Project details in personal dashboard' },
)

export const PersonalDashboardSchemaSchema = t.Object(
  {
    admins: t.Array(
      t.Object({
        id: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The user ID.' }),
        name: t.Optional(t.String({ example: 'Ash Ketchum', description: "The user's name." })),
        username: t.Optional(
          t.String({ example: 'pokémaster13', description: "The user's username." }),
        ),
        imageUrl: t.Optional(t.String({ example: 'https://example.com/peek-at-you.jpg' })),
        email: t.Optional(t.String({ example: 'user@example.com' })),
      }),
      { description: 'Users with the admin role in Unleash.' },
    ),
    projectOwners: t.Array(
      t.Object({
        ownerType: t.Literal('user', {
          description: 'The type of the owner; will always be `user`.',
        }),
        name: t.String({
          example: 'User Name',
          description:
            "The name displayed for the user. Can be the user's name, username, or email, depending on what they have provided.",
        }),
        imageUrl: t.Optional(
          t.Union([
            t.String({
              example: 'https://example.com/image.jpg',
              description: "The URL of the user's profile image.",
            }),
            t.Null(),
          ]),
        ),
        email: t.Optional(
          t.Union([
            t.String({ example: 'user@example.com', description: "The user's email address." }),
            t.Null(),
          ]),
        ),
      }),
      {
        description:
          'Users with the project owner role in Unleash. Only contains owners of projects that are visible to the user.',
      },
    ),
    projects: t.Array(
      t.Object(
        {
          id: t.String({ example: 'my-project-id', description: 'The id of the project' }),
          name: t.String({ example: 'My Project', description: 'The name of the project' }),
          health: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            example: 50,
            description: 'Use `technicalDebt` instead.',
            deprecated: true,
          }),
          technicalDebt: t.Integer({
            minimum: 0,
            maximum: 100,
            example: 25,
            description:
              "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
          }),
          memberCount: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            example: 4,
            description: 'The number of members this project has',
          }),
          featureCount: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            example: 10,
            description: 'The number of features this project has',
          }),
        },
        { additionalProperties: false },
      ),
      {
        description:
          'A list of projects that a user participates in with any role e.g. member or owner or any custom role',
      },
    ),
    flags: t.Array(
      t.Object(
        {
          name: t.String({ example: 'my-flag', description: 'The name of the flag' }),
          project: t.String({
            example: 'my-project-id',
            description: 'The id of the feature project',
          }),
          type: t.String({ example: 'release', description: 'The type of the feature flag' }),
        },
        { additionalProperties: false },
      ),
      { description: 'A list of flags a user created or favorited' },
    ),
  },
  { additionalProperties: false, description: 'Project and flags relevant to the user' },
)

export const PlaygroundFeatureRequestSchemaSchema = t.Object(
  {
    environment: t.String({
      example: 'development',
      description: 'The environment to evaluate the feature flag in.',
    }),
    context: SdkContextSchemaSchema,
  },
  { description: 'Data for the playground API to evaluate a single feature flag' },
)

export const PlaygroundFeatureSchemaSchema = t.Object(
  {
    name: t.String({ example: 'my-feature', description: "The feature's name." }),
    projectId: t.String({
      example: 'my-project',
      description: 'The ID of the project that contains this feature.',
    }),
    strategies: t.Object(
      {
        result: t.Union([t.Boolean(), t.Literal('unknown')], {
          description:
            "The cumulative results of all the feature's strategies. Can be `true`,\n                                  `false`, or `unknown`.\n                                  This property will only be `unknown`\n                                  if one or more of the strategies can't be fully evaluated and the rest of the strategies\n                                  all resolve to `false`.",
        }),
        data: t.Array(PlaygroundStrategySchemaSchema, {
          description: 'The strategies that apply to this feature.',
        }),
      },
      {
        additionalProperties: false,
        description: "The feature's applicable strategies and cumulative results of the strategies",
      },
    ),
    hasUnsatisfiedDependency: t.Optional(
      t.Boolean({
        description: 'Whether the feature has a parent dependency that is not satisfied',
      }),
    ),
    isEnabledInCurrentEnvironment: t.Boolean({
      description:
        'Whether the feature is active and would be evaluated in the provided environment in a normal SDK context.',
    }),
    isEnabled: t.Boolean({
      example: true,
      description:
        "Whether this feature is enabled or not in the current environment.\n                          If a feature can't be fully evaluated (that is, `strategies.result` is `unknown`),\n                          this will be `false` to align with how client SDKs treat unresolved feature states.",
    }),
    variant: t.Union([
      t.Object(
        {
          name: t.String({
            example: 'red-variant',
            description:
              "The variant's name. If there is no variant or if the flag is disabled, this will be `disabled`",
          }),
          enabled: t.Boolean({
            description:
              "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
          }),
          payload: t.Optional(
            t.Object(
              {
                type: t.String({ description: 'The format of the payload.' }),
                value: t.String({
                  example: '{"property": "value"}',
                  description: 'The payload value stringified.',
                }),
              },
              {
                additionalProperties: false,
                description: 'An optional payload attached to the variant.',
              },
            ),
          ),
          feature_enabled: t.Optional(
            t.Boolean({ example: true, description: 'Use `featureEnabled` instead.' }),
          ),
          featureEnabled: t.Optional(
            t.Boolean({
              example: true,
              description: 'Whether the feature is enabled or not.',
              deprecated: true,
            }),
          ),
        },
        {
          additionalProperties: false,
          example: { name: 'green', enabled: true },
          description:
            "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of thefeature's defined variants.",
        },
      ),
      t.Null(),
    ]),
    variants: t.Array(VariantSchemaSchema, { description: 'The feature variants.' }),
  },
  {
    additionalProperties: false,
    description: 'A simplified feature flag model intended for the Unleash playground.',
  },
)

export const PlaygroundFeatureResponseSchemaSchema = t.Object(
  { input: PlaygroundFeatureRequestSchemaSchema, feature: PlaygroundFeatureSchemaSchema },
  {
    additionalProperties: false,
    description: 'The state of a single feature given the provided input.',
  },
)

export const PlaygroundRequestSchemaSchema = t.Object(
  {
    environment: t.String({
      example: 'development',
      description: 'The environment to evaluate feature flags in.',
    }),
    projects: t.Optional(
      t.Union(
        [
          t.Array(t.String(), {
            example: ['my-project'],
            description: 'A list of projects to check for feature flags in.',
          }),
          t.Literal('*', { description: 'Check feature flags in all projects.' }),
        ],
        { description: 'A list of projects to check for feature flags in.' },
      ),
    ),
    context: SdkContextSchemaSchema,
  },
  { description: 'Data for the playground API to evaluate feature flags' },
)

export const PlaygroundResponseSchemaSchema = t.Object(
  {
    input: PlaygroundRequestSchemaSchema,
    features: t.Array(PlaygroundFeatureSchemaSchema, {
      description: 'The list of features that have been evaluated.',
    }),
  },
  {
    additionalProperties: false,
    description: 'The state of all features given the provided input.',
  },
)

export const RoleSchemaSchema = t.Object(
  {
    id: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 9,
      description: 'The role id',
    }),
    type: t.String({
      example: 'root',
      description:
        'A role can either be a global root role (applies to all projects) or a project role',
    }),
    name: t.String({ example: 'Editor', description: 'The name of the role' }),
    description: t.Optional(
      t.String({
        example:
          'Users with the editor role have access to most features in Unleash but can not manage users and roles in the global scope. Editors will be added as project owners when creating projects and get superuser rights within the context of these projects. Users with the editor role will also get access to most permissions on the default project by default.',
        description: "A more detailed description of the role and what use it's intended for",
      }),
    ),
    project: t.Optional(
      t.Union([
        t.String({ example: 'default', description: 'What project the role belongs to' }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A role holds permissions to allow Unleash to decide what actions a role holder is allowed to perform',
  },
)

export const ProfileSchemaSchema = t.Object(
  {
    rootRole: RoleSchemaSchema,
    projects: t.Array(t.String(), {
      example: ['my-projectA', 'my-projectB'],
      description: 'Which projects this user is a member of',
    }),
    groups: t.Array(GroupItemSchemaSchema, {
      example: [],
      description: 'Experimental: Which groups this user is a member of',
    }),
    subscriptions: t.Array(t.String(), {
      example: ['productivity-report'],
      description: 'Which email subscriptions this user is subscribed to',
    }),
    features: t.Array(FeatureSchemaSchema, {
      example: [],
      description: 'Deprecated, always returns empty array',
    }),
    canChangePassword: t.Boolean({
      example: true,
      description: 'Whether the current user has a local password that can be changed.',
    }),
  },
  { additionalProperties: false, description: 'User profile overview' },
)

export const ProjectActivitySchemaSchema = t.Array(
  t.Object(
    {
      date: t.String({ example: '2022-12-14', description: 'Activity date' }),
      count: t.Integer({ minimum: 0, maximum: 9007199254740991, description: 'Activity count' }),
    },
    { additionalProperties: false },
  ),
  {
    description:
      'An array of project activity information. Each item contains a date and the total number of activities for that date.',
  },
)

export const ProjectApplicationSdkSchemaSchema = t.Object(
  {
    name: t.String({
      example: 'unleash-client-node',
      description: 'Name of the SDK package that the application is using.',
    }),
    versions: t.Array(t.String(), {
      example: ['4.1.1'],
      description: 'The versions of the SDK that the application is using.',
    }),
  },
  { additionalProperties: false, description: 'A project application instance SDK.' },
)

export const ProjectApplicationSchemaSchema = t.Object(
  {
    name: t.String({
      description:
        'Name of the application that is using the SDK. This is the same as the appName in the SDK configuration.',
    }),
    environments: t.Array(t.String(), {
      example: ['development', 'production'],
      description:
        'The environments that the application is using. This is the same as the environment in the SDK configuration.',
    }),
    instances: t.Array(t.String(), {
      example: ['prod-b4ca', 'prod-ac8a'],
      description: 'The instances of the application that are using the SDK.',
    }),
    sdks: t.Array(ProjectApplicationSdkSchemaSchema, {
      description: 'The SDKs that the application is using.',
    }),
  },
  { additionalProperties: false, description: 'A project application instance.' },
)

export const ProjectApplicationsSchemaSchema = t.Object(
  {
    total: t.Integer({
      maximum: 9007199254740991,
      example: 50,
      description: 'The total number of project applications.',
    }),
    applications: t.Array(ProjectApplicationSchemaSchema, {
      description: 'All applications defined for a specific project.',
    }),
  },
  { description: 'A list of project applications' },
)

export const ProjectDoraMetricsSchemaSchema = t.Object(
  {
    projectAverage: t.Optional(
      t.Number({
        description:
          'The average time it takes a feature flag to be enabled in production. The measurement unit is days.',
      }),
    ),
    features: t.Array(DoraFeaturesSchemaSchema, {
      description:
        'An array of objects containing feature flag name and timeToProduction values. The measurement unit of timeToProduction is days.',
    }),
  },
  { additionalProperties: false, description: 'A projects dora metrics' },
)

export const ProjectFeatureEnvironmentSchemaSchema = t.Object(
  {
    name: t.String({ example: 'my-dev-env', description: 'The name of the environment' }),
    type: t.String({ example: 'development', description: 'The type of the environment' }),
    enabled: t.Boolean({
      example: true,
      description: '`true` if the feature is enabled for the environment, otherwise `false`.',
    }),
    sortOrder: t.Number({
      example: 3,
      description: 'The sort order of the feature environment in the feature environments list',
    }),
    variantCount: t.Number({ description: 'The number of defined variants' }),
    lastSeenAt: t.Union([
      t.Date({
        example: '2023-01-28T16:21:39.975Z',
        description: 'The date when metrics where last collected for the feature environment',
      }),
      t.Null(),
    ]),
    hasStrategies: t.Optional(
      t.Boolean({ description: 'Whether the feature has any strategies defined.' }),
    ),
    hasEnabledStrategies: t.Optional(
      t.Boolean({ description: 'Whether the feature has any enabled strategies defined.' }),
    ),
  },
  { additionalProperties: false, description: 'A detailed description of the feature environment' },
)

export const ProjectFeatureSchemaSchema = t.Object(
  {
    name: t.String({ example: 'disable-comments', description: 'Unique feature name' }),
    type: t.String({
      example: 'kill-switch',
      description:
        'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
    }),
    description: t.Union([
      t.String({
        example: 'Controls disabling of the comments section in case of an incident',
        description: 'Detailed description of the feature',
      }),
      t.Null(),
    ]),
    stale: t.Boolean({
      example: false,
      description:
        '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
    }),
    favorite: t.Boolean({
      example: true,
      description: '`true` if the feature was favorited, otherwise `false`.',
    }),
    impressionData: t.Boolean({
      example: false,
      description:
        '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
    }),
    createdAt: t.Date({
      example: '2023-01-28T15:21:39.975Z',
      description: 'The date the feature was created',
    }),
    environments: t.Array(ProjectFeatureEnvironmentSchemaSchema, {
      description: 'The list of environments where the feature can be used',
    }),
    tags: t.Optional(
      t.Union([t.Array(TagSchemaSchema, { description: 'The list of feature tags' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'A project feature flag definition' },
)

export const ProjectFeaturesSchemaSchema = t.Object(
  {
    version: t.Integer({
      maximum: 9007199254740991,
      description: "The version of the feature's schema",
    }),
    features: t.Array(ProjectFeatureSchemaSchema, { description: 'A list of features' }),
  },
  { additionalProperties: false, description: 'A list of features in a project', deprecated: true },
)

export const ProjectFlagCreatorsSchemaSchema = t.Array(
  t.Object(
    {
      id: t.Integer({ maximum: 9007199254740991, example: 50, description: 'The user id.' }),
      name: t.String({
        example: 'User',
        description:
          "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
      }),
    },
    { additionalProperties: false },
  ),
  { description: 'A list of project flag creators' },
)

export const ProjectInsightsSchemaSchema = t.Object(
  {
    stats: ProjectStatsSchemaSchema,
    health: t.Object(
      {
        rating: t.Integer({
          maximum: 9007199254740991,
          example: 95,
          description:
            "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
        }),
        activeCount: t.Number({ example: 12, description: 'The number of active feature flags.' }),
        potentiallyStaleCount: t.Number({
          example: 5,
          description: 'The number of potentially stale feature flags.',
        }),
        staleCount: t.Number({ example: 10, description: 'The number of stale feature flags.' }),
      },
      {
        description: 'Use `technicalDebt` instead. Summary of the project health',
        deprecated: true,
      },
    ),
    technicalDebt: t.Object(
      {
        rating: t.Integer({
          minimum: 0,
          maximum: 100,
          example: 25,
          description:
            "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
        }),
        activeCount: t.Number({ example: 12, description: 'The number of active feature flags.' }),
        potentiallyStaleCount: t.Number({
          example: 5,
          description: 'The number of potentially stale feature flags.',
        }),
        staleCount: t.Number({ example: 10, description: 'The number of stale feature flags.' }),
      },
      { description: 'Summary of the projects technical debt' },
    ),
    leadTime: ProjectDoraMetricsSchemaSchema,
    featureTypeCounts: t.Array(FeatureTypeCountSchemaSchema, {
      description: 'The number of features of each type',
    }),
    members: t.Object(
      {
        currentMembers: t.Number({
          example: 10,
          description: 'The number of total project members',
        }),
        change: t.Number({
          example: 10,
          description: 'The change in the number of project members compared to the previous month',
        }),
      },
      { description: 'Active/inactive users summary' },
    ),
  },
  {
    additionalProperties: false,
    description:
      'A high-level overview of a project insights. It contains information such as project statistics, overall health, types of flags, members overview, change requests overview.',
  },
)

export const ProjectLinkTemplateSchemaSchema = t.Object(
  {
    title: t.Optional(
      t.Union([
        t.String({ example: 'Code search', description: 'The title of the link.' }),
        t.Null(),
      ]),
    ),
    urlTemplate: t.String({
      example: 'https://github.com/search?type=code&q=repo%3AUnleash%2F{{project}}+{{feature}}',
      description:
        'The URL to use as a template. Can contain {{project}} or {{feature}} as placeholders.',
    }),
  },
  {
    additionalProperties: false,
    description: 'A template for a link that can be automatically added to new feature flags.',
  },
)

export const ProjectOverviewSchemaSchema = t.Object(
  {
    stats: t.Optional(ProjectStatsSchemaSchema),
    version: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The schema version used to describe the project overview',
    }),
    name: t.String({ example: 'dx-squad', description: 'The name of this project' }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'DX squad feature release',
          description: 'Additional information about the project',
        }),
        t.Null(),
      ]),
    ),
    defaultStickiness: t.Optional(
      t.String({
        example: 'userId',
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['open', 'protected', 'private'], {
        example: 'open',
        description:
          "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
        default: undefined,
      }),
    ),
    featureLimit: t.Optional(
      t.Union([
        t.Number({
          example: 100,
          description:
            'A limit on the number of features allowed in the project. Null if no limit.',
        }),
        t.Null(),
      ]),
    ),
    featureNaming: t.Optional(CreateFeatureNamingPatternSchemaSchema),
    linkTemplates: t.Optional(
      t.Array(ProjectLinkTemplateSchemaSchema, {
        description:
          'A list of templates for links that will be automatically added to new feature flags.',
      }),
    ),
    members: t.Optional(
      t.Number({ example: 4, description: 'The number of members this project has' }),
    ),
    health: t.Optional(
      t.Number({ example: 50, description: 'Use `technicalDebt` instead.', deprecated: true }),
    ),
    technicalDebt: t.Optional(
      t.Number({
        minimum: 0,
        maximum: 100,
        example: 25,
        description:
          "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
      }),
    ),
    environments: t.Optional(
      t.Array(ProjectEnvironmentSchemaSchema, {
        example: [
          { environment: 'development' },
          {
            environment: 'production',
            defaultStrategy: {
              name: 'flexibleRollout',
              constraints: [],
              parameters: { rollout: '50', stickiness: 'customAppName', groupId: 'stickyFlag' },
            },
          },
        ],
        description: 'The environments that are enabled for this project',
      }),
    ),
    featureTypeCounts: t.Optional(
      t.Array(FeatureTypeCountSchemaSchema, {
        description: 'The number of features of each type that are in this project',
      }),
    ),
    updatedAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-02-10T08:36:35.262Z',
          description: 'When the project was last updated.',
        }),
        t.Null(),
      ]),
    ),
    archivedAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-02-10T08:36:35.262Z',
          description: 'When the project was archived.',
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-02-10T08:36:35.262Z',
          description: 'When the project was created.',
        }),
        t.Null(),
      ]),
    ),
    favorite: t.Optional(
      t.Boolean({
        example: true,
        description: '`true` if the project was favorited, otherwise `false`.',
      }),
    ),
    onboardingStatus: OnboardingStatusSchemaSchema,
  },
  {
    additionalProperties: false,
    description:
      'A high-level overview of a project. It contains information such as project statistics, the name of the project, what members and what features it contains, etc.',
  },
)

export const ProjectSchemaSchema = t.Object(
  {
    id: t.String({ example: 'dx-squad', description: 'The id of this project' }),
    name: t.String({ example: 'DX-Squad', description: 'The name of this project' }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'DX squad feature release',
          description: 'Additional information about the project',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    health: t.Optional(
      t.Number({
        example: 50,
        description: "An indicator of the project's health on a scale from 0 to 100",
        deprecated: true,
      }),
    ),
    technicalDebt: t.Optional(
      t.Number({
        minimum: 0,
        maximum: 100,
        example: 25,
        description:
          "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
        deprecated: true,
      }),
    ),
    featureCount: t.Optional(
      t.Number({ example: 10, description: 'The number of features this project has' }),
    ),
    staleFeatureCount: t.Optional(
      t.Number({
        example: 10,
        description: 'The number of stale features this project has',
        deprecated: true,
      }),
    ),
    potentiallyStaleFeatureCount: t.Optional(
      t.Number({
        example: 10,
        description: 'The number of potentially stale features this project has',
        deprecated: true,
      }),
    ),
    memberCount: t.Optional(
      t.Number({ example: 4, description: 'The number of members this project has' }),
    ),
    cleanupCount: t.Optional(
      t.Number({
        example: 3,
        description:
          'The number of features in this project that have completed their lifecycle and are ready for cleanup',
      }),
    ),
    onboardingStatus: t.Optional(OnboardingStatusSchemaSchema),
    createdAt: t.Optional(
      t.Date({ example: '2023-07-27T12:12:28Z', description: 'When this project was created.' }),
    ),
    updatedAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-07-28T12:12:28Z',
          description: 'When this project was last updated.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    lastUpdatedAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-07-28T12:12:28Z',
          description: 'When this project was last updated.',
        }),
        t.Null(),
      ]),
    ),
    archivedAt: t.Optional(
      t.Union([
        t.Date({ example: '2023-07-28T12:12:28Z', description: 'When this project was archived.' }),
        t.Null(),
      ]),
    ),
    favorite: t.Optional(
      t.Boolean({
        example: true,
        description: '`true` if the project was favorited, otherwise `false`.',
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['open', 'protected', 'private'], {
        example: 'open',
        description:
          "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
        default: undefined,
      }),
    ),
    defaultStickiness: t.Optional(
      t.String({
        example: 'userId',
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        deprecated: true,
      }),
    ),
    avgTimeToProduction: t.Optional(
      t.Number({
        example: 10,
        description:
          'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
        deprecated: true,
      }),
    ),
    lastReportedFlagUsage: t.Optional(
      t.Union([
        t.Date({
          example: '2023-07-28T12:12:28Z',
          description:
            'Across all flags in your project this is the last time usage metrics where reported from connected applications.',
        }),
        t.Null(),
      ]),
    ),
    owners: t.Optional(
      t.Union(
        [
          t.Array(
            t.Union([
              t.Object({
                ownerType: t.Literal('user'),
                name: t.String({ example: 'User Name' }),
                imageUrl: t.Optional(
                  t.Union([t.String({ example: 'https://example.com/image.jpg' }), t.Null()]),
                ),
                email: t.Optional(t.Union([t.String({ example: 'user@example.com' }), t.Null()])),
              }),
              t.Object({
                ownerType: t.Literal('group'),
                name: t.String({ example: 'Group Name' }),
              }),
            ]),
            { minItems: 1 },
          ),
          t.Array(t.Object({ ownerType: t.Literal('system') }), { minItems: 1, maxItems: 1 }),
        ],
        {
          description:
            'The users and/or groups that have the "owner" role in this project. If no such users or groups exist, the list will contain the "system" owner instead.',
          deprecated: true,
        },
      ),
    ),
  },
  {
    additionalProperties: false,
    description: 'A definition of the project used for projects listing purposes',
  },
)

export const ProjectStatusSchemaSchema = t.Object(
  {
    activityCountByDate: ProjectActivitySchemaSchema,
    health: t.Object(
      {
        current: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 100,
          description:
            "The project's current health score, based on the ratio of healthy flags to stale and potentially stale flags.",
        }),
      },
      { additionalProperties: false, description: "Information about the project's health rating" },
    ),
    technicalDebt: t.Object(
      {
        current: t.Integer({
          minimum: 0,
          maximum: 100,
          example: 100,
          description:
            "The project's current health score, based on the ratio of healthy flags to stale and potentially stale flags.",
        }),
      },
      { additionalProperties: false, description: "Information about the project's health rating" },
    ),
    resources: t.Object(
      {
        apiTokens: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'The number of API tokens created specifically for this project.',
        }),
        members: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The number of users who have been granted roles in this project. Does not include users who have access via groups.',
        }),
        segments: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'The number of segments that are scoped to this project.',
        }),
      },
      { additionalProperties: false, description: 'Key resources within the project' },
    ),
    staleFlags: t.Object(
      {
        total: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'The total number of flags in this project that are stale or potentially stale.',
        }),
      },
      {
        additionalProperties: false,
        description: 'Information on stale and potentially stale flags in this project.',
      },
    ),
    lifecycleSummary: t.Object(
      {
        initial: t.Object(
          {
            averageDays: t.Union([
              t.Number({
                example: 5,
                description:
                  "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
              }),
              t.Null(),
            ]),
            currentFlags: t.Integer({
              maximum: 9007199254740991,
              example: 10,
              description: 'The number of feature flags currently in a stage in this project.',
            }),
          },
          {
            additionalProperties: false,
            description: 'Statistics on feature flags in a given stage in this project.',
          },
        ),
        preLive: t.Object(
          {
            averageDays: t.Union([
              t.Number({
                example: 5,
                description:
                  "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
              }),
              t.Null(),
            ]),
            currentFlags: t.Integer({
              maximum: 9007199254740991,
              example: 10,
              description: 'The number of feature flags currently in a stage in this project.',
            }),
          },
          {
            additionalProperties: false,
            description: 'Statistics on feature flags in a given stage in this project.',
          },
        ),
        live: t.Object(
          {
            averageDays: t.Union([
              t.Number({
                example: 5,
                description:
                  "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
              }),
              t.Null(),
            ]),
            currentFlags: t.Integer({
              maximum: 9007199254740991,
              example: 10,
              description: 'The number of feature flags currently in a stage in this project.',
            }),
          },
          {
            additionalProperties: false,
            description: 'Statistics on feature flags in a given stage in this project.',
          },
        ),
        completed: t.Object(
          {
            averageDays: t.Union([
              t.Number({
                example: 5,
                description:
                  "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
              }),
              t.Null(),
            ]),
            currentFlags: t.Integer({
              maximum: 9007199254740991,
              example: 10,
              description: 'The number of feature flags currently in a stage in this project.',
            }),
          },
          {
            additionalProperties: false,
            description: 'Statistics on feature flags in a given stage in this project.',
          },
        ),
        archived: t.Object(
          {
            currentFlags: t.Integer({
              maximum: 9007199254740991,
              example: 10,
              description:
                'The number of archived feature flags in this project. If a flag is deleted permanently, it will no longer be counted as part of this statistic.',
            }),
            last30Days: t.Integer({
              maximum: 9007199254740991,
              example: 5,
              description:
                'The number of flags in this project that have been changed over the last 30 days.',
            }),
          },
          {
            additionalProperties: false,
            description: 'Information on archived flags in this project.',
          },
        ),
      },
      {
        additionalProperties: false,
        description: 'Feature flag lifecycle statistics for this project.',
      },
    ),
  },
  {
    additionalProperties: false,
    description:
      'Schema representing the overall status of a project, including an array of activity records. Each record in the activity array contains a date and a count, providing a snapshot of the project’s activity level over time.',
  },
)

export const ProjectsSchemaSchema = t.Object(
  {
    version: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The schema version used to represent the project data.',
    }),
    projects: t.Array(ProjectSchemaSchema, {
      description: 'A list of projects in the Unleash instance',
    }),
  },
  {
    additionalProperties: false,
    description: 'An overview of all the projects in the Unleash instance',
  },
)

export const PublicSignupTokenCreateSchemaSchema = t.Object(
  {
    name: t.String({ description: "The token's name." }),
    expiresAt: t.Date({ description: "The token's expiration date." }),
  },
  {
    additionalProperties: false,
    description:
      'Used for creating a [public invite link](https://docs.getunleash.io/concepts/public-signup#public-sign-up-tokens)',
  },
)

export const PublicSignupTokenSchemaSchema = t.Object(
  {
    secret: t.String({
      example: 'a3c84b25409ea8ca1782ef17f94a42fc',
      description:
        'The actual value of the token. This is the part that is used by Unleash to create an invite link',
    }),
    url: t.Union([
      t.String({
        example:
          'https://sandbox.getunleash.io/enterprise/new-user?invite=a3c84b25409ea8ca1782ef17f94a42fc',
        description:
          'The public signup link for the token. Users who follow this link will be taken to a signup page where they can create an Unleash user.',
      }),
      t.Null(),
    ]),
    name: t.String({
      example: 'Invite public viewers',
      description: "The token's name. Only for displaying in the UI",
    }),
    enabled: t.Boolean({
      example: true,
      description:
        'Whether the token is active. This property will always be `false` for a token that has expired.',
    }),
    expiresAt: t.Date({
      example: '2023-04-12T11:13:31.960Z',
      description: 'The time when the token will expire.',
    }),
    createdAt: t.Date({
      example: '2023-04-12T11:13:31.960Z',
      description: 'When the token was created.',
    }),
    createdBy: t.Union([
      t.String({ example: 'someone@example.com', description: "The creator's email or username" }),
      t.Null(),
    ]),
    users: t.Optional(
      t.Union([
        t.Array(UserSchemaSchema, {
          description: 'Array of users that have signed up using the token.',
        }),
        t.Null(),
      ]),
    ),
    role: RoleSchemaSchema,
  },
  {
    additionalProperties: false,
    description:
      'Used for transporting a [public invite link](https://docs.getunleash.io/concepts/public-signup#public-sign-up-tokens)',
  },
)

export const PublicSignupTokenUpdateSchemaSchema = t.Object(
  {
    expiresAt: t.Optional(
      t.Date({ example: '2023-04-11T15:46:56Z', description: "The token's expiration date." }),
    ),
    enabled: t.Optional(
      t.Boolean({ example: true, description: 'Whether the token is active or not.' }),
    ),
  },
  {
    additionalProperties: false,
    description:
      "Used by Unleash for updating a token's expiration date or, when deleting the invite link, it's status",
  },
)

export const PublicSignupTokensSchemaSchema = t.Object(
  {
    tokens: t.Array(PublicSignupTokenSchemaSchema, {
      example: [
        {
          secret: 'a3c84b25409ea8ca1782ef17f94a42fc',
          url: 'https://my_unleash_instance/new-user?invite=a3c84b25409ea8ca1782ef17f94a42fc',
          name: 'Invite public viewers',
          enabled: false,
          expiresAt: '2023-04-12T11:13:31.960Z',
          createdAt: '2023-04-12T11:13:31.960Z',
          createdBy: 'someone',
          users: null,
          role: { id: 3, type: 'root', name: 'Viewer' },
        },
      ],
      description: 'An array of all the public signup tokens',
    }),
  },
  {
    additionalProperties: false,
    description: 'A wrapper object containing all the public signup tokens',
  },
)

export const PushVariantsSchemaSchema = t.Object(
  {
    variants: t.Optional(
      t.Array(VariantSchemaSchema, {
        description: 'The variants to write to the provided environments',
      }),
    ),
    environments: t.Optional(
      t.Array(t.String(), { description: 'The enviromnents to write the provided variants to' }),
    ),
  },
  { description: 'Data used when copying variants into a new environment.' },
)

export const ReadyCheckSchemaSchema = t.Object(
  {
    health: t.Literal('GOOD', {
      example: 'GOOD',
      description:
        'The readiness state this Unleash instance is in. GOOD if the server is up and running. If the server is unhealthy you will get an unsuccessful http response.',
    }),
  },
  {
    additionalProperties: false,
    description:
      'Used by service orchestrators to decide whether this Unleash instance should be considered ready to serve requests.',
  },
)

export const RecordUiErrorSchemaSchema = t.Object(
  {
    errorMessage: t.String({ description: 'The error message' }),
    errorStack: t.Optional(t.String({ description: 'The stack trace of the error' })),
  },
  { description: 'An object representing an error from the UI' },
)

export const ReleasePlanTemplateIdSchemaSchema = t.Object(
  {
    templateId: t.String({
      example: '01JB9GGTGQYEQ9D40R17T3YVW2',
      description: "The release plan template's ID. Release template IDs are ulids.",
    }),
  },
  {
    additionalProperties: false,
    description:
      'Schema for creating a release plan for a feature flag environment by copying and applying the configuration from a release plan template.',
  },
)

export const ReleasePlanTemplateSchemaSchema = t.Object(
  {
    id: t.String({
      example: '01JB9GGTGQYEQ9D40R17T3YVW2',
      description: "The release plan/template's ID. Release template IDs are ulids.",
    }),
    discriminator: t.Literal('template', {
      example: 'template',
      description: 'A field to distinguish between release plans and release templates.',
    }),
    name: t.String({
      example: 'My release plan',
      description: 'The name of the release template.',
    }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'This is my release plan',
          description: 'A description of the release template.',
        }),
        t.Null(),
      ]),
    ),
    project: t.Optional(
      t.Union([
        t.String({
          example: 'my-project',
          description:
            'The project this release template belongs to. `null` for global release templates available in all projects.',
        }),
        t.Null(),
      ]),
    ),
    createdByUserId: t.Number({
      example: 53,
      description: 'Release template: The ID of the user who created this template.',
    }),
    createdAt: t.Date({
      example: '2022-01-01T00:00:00Z',
      description: 'The date and time that the release template was created.',
    }),
    milestones: t.Optional(
      t.Array(ReleasePlanMilestoneSchemaSchema, {
        description: 'A list of the milestones in this release template.',
      }),
    ),
    archivedAt: t.Optional(
      t.Union([
        t.Date({
          example: '2022-01-01T00:00:00Z',
          description: 'The date and time that the release template was archived.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Schema representing the creation of a release template.',
  },
)

export const ReleasePlanTemplatesSchemaSchema = t.Array(ReleasePlanTemplateSchemaSchema, {
  description: 'A collection of release plan templates',
})

export const ReleasePlansSchemaSchema = t.Array(ReleasePlanSchemaSchema, {
  description: 'A collection of release plans',
})

export const RenameTagSchemaSchema = t.Object(
  {
    value: t.String({
      pattern: '^\\s*\\S.{0,48}\\S\\s*$',
      example: 'a-new-tag-value',
      description:
        'The new value of the tag. The value must be between 2 and 50 characters long. If the value already exists for the same tag type, the two tags are merged. Leading and trailing whitespace is ignored and will be trimmed before saving the tag value.',
    }),
  },
  {
    additionalProperties: false,
    description:
      'The new value for an existing [tag](https://docs.getunleash.io/concepts/feature-flags#tags)',
  },
)

export const RequestsPerSecondSchemaSchema = t.Object(
  {
    status: t.Optional(
      t.UnionEnum(['success', 'failure'], {
        example: 'success',
        description: 'Whether the query against prometheus succeeded or failed',
        default: undefined,
      }),
    ),
    data: t.Optional(
      t.Object(
        {
          resultType: t.Optional(
            t.UnionEnum(['matrix', 'vector', 'scalar', 'string'], {
              example: 'vector',
              description: 'Prometheus compatible result type.',
              default: undefined,
            }),
          ),
          result: t.Optional(
            t.Array(
              t.Object(
                {
                  metric: t.Optional(
                    t.Object(
                      {
                        appName: t.Optional(
                          t.String({
                            example: 'mySdk',
                            description: 'Name of the application this metric relates to',
                          }),
                        ),
                        endpoint: t.Optional(
                          t.String({
                            example: '/api/frontend',
                            description: 'Which endpoint has been accessed',
                          }),
                        ),
                      },
                      { description: 'A key value set representing the metric' },
                    ),
                  ),
                  values: t.Optional(
                    t.Array(
                      t.Array(
                        t.Union([
                          t.String({ description: 'An identifier for the line in the graph' }),
                          t.Number({ description: 'The number of requests at this point in time' }),
                        ]),
                        {
                          description:
                            'Either the x axis represented as a number or the y axis represented as a string',
                        },
                      ),
                      {
                        description:
                          'An array of arrays. Each element of the array is an array of size 2 consisting of the 2 axis for the graph: in position zero the x axis represented as a number and position one the y axis represented as string',
                      },
                    ),
                  ),
                },
                { description: 'A representation of a single metric to build a line in a graph' },
              ),
              {
                description:
                  'An array of values per metric. Each one represents a line in the graph labeled by its metric name',
              },
            ),
          ),
        },
        { description: 'The query result from prometheus' },
      ),
    ),
  },
  { description: 'Statistics for usage of Unleash, formatted so it can easily be used in a graph' },
)

export const RequestsPerSecondSegmentedSchemaSchema = t.Object(
  {
    clientMetrics: t.Optional(RequestsPerSecondSchemaSchema),
    adminMetrics: t.Optional(RequestsPerSecondSchemaSchema),
  },
  { description: 'Get usage metrics separated by client and admin paths' },
)

export const ResetPasswordSchemaSchema = t.Object(
  {
    resetPasswordUrl: t.String({
      format: 'uri',
      example: 'https://unleash.reset.com',
      description: 'A URL pointing to a location where the user can reset their password',
    }),
  },
  {
    additionalProperties: false,
    description: 'Data used to provide users a way to reset their passwords.',
  },
)

export const ResourceLimitsSchemaSchema = t.Object(
  {
    segmentValues: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'The maximum number of values per segment allowed.',
    }),
    strategySegments: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'The maximum number of strategy segments allowed.',
    }),
    actionSetActions: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'The maximum number of actions per action set allowed.',
    }),
    actionSetsPerProject: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'The maximum number of action set definitions per project allowed.',
    }),
    actionSetFilters: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'The maximum number of filters per action set allowed.',
    }),
    actionSetFilterValues: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'The maximum number of filter values inside an action set allowed.',
    }),
    signalEndpoints: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'The maximum number of signal endpoints allowed.',
    }),
    signalTokensPerEndpoint: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'The maximum number of signal tokens per endpoint allowed.',
    }),
    featureEnvironmentStrategies: t.Integer({
      maximum: 9007199254740991,
      example: 30,
      description: 'The maximum number of feature environment strategies allowed.',
    }),
    constraintValues: t.Integer({
      maximum: 9007199254740991,
      example: 250,
      description: 'The maximum number of values for a single constraint.',
    }),
    constraints: t.Integer({
      maximum: 9007199254740991,
      example: 30,
      description: 'The maximum number of constraints in a single strategy.',
    }),
    environments: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 50,
      description: 'The maximum number of environments allowed.',
    }),
    apiTokens: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 2000,
      description:
        'The maximum number of SDK and admin API tokens you can have at the same time. This limit applies only to backend and frontend SDK tokens and to admin tokens. Personal access tokens are not subject to this limit. The limit applies to the total number of tokens across all projects in your organization.',
    }),
    projects: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 500,
      description: 'The maximum number of projects allowed.',
    }),
    segments: t.Integer({
      maximum: 9007199254740991,
      example: 300,
      description: 'The maximum number of segments allowed.',
    }),
    featureFlags: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 5000,
      description:
        'The maximum number of feature flags you can have at the same time. Archived flags do not count towards this limit.',
    }),
    releaseTemplates: t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description: 'The maximum number of release templates allowed.',
    }),
    readOnlyUsers: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 50,
        description: 'The maximum number of read-only users allowed.',
      }),
    ),
  },
  { additionalProperties: false, description: 'A map of resource names and their limits.' },
)

export const RolesSchemaSchema = t.Object(
  {
    version: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: 'The version of the role schema used',
    }),
    roles: t.Array(RoleSchemaSchema, { description: 'A list of roles' }),
  },
  { additionalProperties: false, description: 'A list of roles' },
)

export const SearchFeaturesSchemaSchema = t.Object(
  {
    features: t.Array(FeatureSearchResponseSchemaSchema, {
      description: 'The full list of features in this project matching search and filter criteria.',
    }),
    total: t.Optional(
      t.Number({
        example: 10,
        description: 'Total count of the features matching search and filter criteria',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'A list of features matching search and filter criteria.',
  },
)

export const SegmentSchemaSchema = t.Object(
  {
    id: t.Number({ description: "The segment's id." }),
    name: t.Optional(t.String({ example: 'segment A', description: 'The name of the segment.' })),
    constraints: t.Array(ConstraintSchemaSchema, {
      description: 'List of constraints that determine which users are part of the segment',
    }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Segment A description',
          description: 'The description of the segment.',
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(
      t.Date({
        example: '2023-07-05T12:56:00.000Z',
        description: 'The time the segment was created as a RFC 3339-conformant timestamp.',
      }),
    ),
    createdBy: t.Optional(
      t.String({ example: 'johndoe', description: 'Which user created this segment' }),
    ),
    project: t.Optional(
      t.Union([
        t.String({
          example: 'default',
          description: 'The project the segment relates to, if applicable.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Represents a segment of users defined by a set of constraints.',
  },
)

export const SegmentStrategiesSchemaSchema = t.Object(
  {
    strategies: t.Array(
      t.Object({
        id: t.String({
          example: 'e465c813-cffb-4232-b184-82b1d6fe9d3d',
          description: 'The ID of the strategy',
        }),
        featureName: t.String({
          example: 'new-signup-flow',
          description: 'The name of the feature flag that this strategy belongs to.',
        }),
        projectId: t.String({
          example: 'red-vista',
          description: 'The ID of the project that the strategy belongs to.',
        }),
        environment: t.String({
          example: 'development',
          description: 'The ID of the environment that the strategy belongs to.',
        }),
        strategyName: t.String({
          example: 'flexibleRollout',
          description: "The name of the strategy's type.",
        }),
      }),
      { description: 'The list of strategies' },
    ),
    changeRequestStrategies: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.String({
              example: 'e465c813-cffb-4232-b184-82b1d6fe9d3d',
              description:
                "The ID of the strategy. Not present on new strategies that haven't been added to the feature flag yet.",
            }),
          ),
          featureName: t.String({
            example: 'new-signup-flow',
            description: 'The name of the feature flag that this strategy belongs to.',
          }),
          projectId: t.String({
            example: 'red-vista',
            description: 'The ID of the project that the strategy belongs to.',
          }),
          environment: t.String({
            example: 'development',
            description: 'The ID of the environment that the strategy belongs to.',
          }),
          strategyName: t.String({
            example: 'flexibleRollout',
            description: "The name of the strategy's type.",
          }),
        }),
        { description: 'A list of strategies that use this segment in active change requests.' },
      ),
    ),
  },
  {
    additionalProperties: false,
    description: 'A collection of strategies belonging to a specified segment.',
  },
)

export const SegmentsSchemaSchema = t.Object(
  {
    segments: t.Optional(t.Array(AdminSegmentSchemaSchema, { description: 'A list of segments' })),
  },
  {
    description:
      'Data containing a list of [segments](https://docs.getunleash.io/concepts/segments)',
  },
)

export const SessionKeepAliveSchemaSchema = t.Object(
  {
    expiresInMs: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 900000,
        description:
          'Milliseconds until the session ends, whichever of the idle window and the maximum age runs out first. Reporting activity moves the idle one; nothing moves the maximum age, which is counted down whether or not an idle window is configured.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'What is left of the calling session, as a duration rather than a point in time, so that a wrong clock on the caller cannot matter.',
  },
)

export const SetCorsSchemaSchema = t.Object(
  {
    frontendApiOrigins: t.Optional(
      t.Array(t.String(), {
        example: ['*'],
        description: 'The list of origins that the front-end API should accept requests from.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Unleash CORS configuration.' },
)

export const SetStrategySortOrderSchemaSchema = t.Array(
  t.Object(
    {
      id: t.String({
        example: '9c40958a-daac-400e-98fb-3bb438567008',
        description: 'The ID of the strategy',
      }),
      sortOrder: t.Number({ example: 1, description: 'The new sort order of the strategy' }),
    },
    { additionalProperties: false, description: 'A strategy with its new sort order' },
  ),
  { description: 'An array of strategies with their new sort order' },
)

export const SignupDataSchemaSchema = t.Object(
  {
    shouldSetPassword: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the user should set a password as part of the signup process.',
      }),
    ),
    name: t.Optional(t.String({ example: 'Mark Scout', description: "The user's name." })),
    companyRole: t.Optional(
      t.String({ example: 'Developer', description: 'The role of the user within the company.' }),
    ),
    companyName: t.Optional(
      t.String({ example: 'Lumon Industries', description: 'The name of the company.' }),
    ),
    companyIsNA: t.Optional(
      t.Boolean({ example: true, description: 'Whether the company is based in North America.' }),
    ),
    productUpdatesEmailConsent: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the user has consented to receive product update emails.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'An object describing the user and company signup data.',
  },
)

export const SortOrderSchemaSchema = t.Record(
  t.String(),
  t.Integer({
    maximum: 9007199254740991,
    example: 6,
    description: 'Sort order for the object whose ID is the key used for this property.',
  }),
  { description: 'A map of object IDs and their corresponding sort orders.' },
)

export const SplashRequestSchemaSchema = t.Object(
  {
    userId: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The ID of the user that was shown the splash screen.',
    }),
    splashId: t.String({
      example: 'new-splash-screen',
      description: 'The ID of the splash screen that was shown.',
    }),
  },
  { description: 'Data related to a user having seen a splash screen.' },
)

export const SplashResponseSchemaSchema = t.Object(
  {
    userId: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The ID of the user that was shown the splash screen.',
    }),
    splashId: t.String({
      example: 'new-splash-screen',
      description: 'The ID of the splash screen that was shown.',
    }),
    seen: t.Boolean({
      example: true,
      description: 'Indicates whether the user has seen the splash screen or not.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Data related to a user having seen a splash screen.',
  },
)

export const StrategySchemaSchema = t.Object(
  {
    title: t.Optional(
      t.Union([
        t.String({
          example: 'GradualRollout - Prod25',
          description: 'An optional title for the strategy',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({ example: 'flexibleRollout', description: 'The name (type) of the strategy' }),
    displayName: t.Union([
      t.String({
        example: 'Gradual Rollout',
        description: 'A human friendly name for the strategy',
      }),
      t.Null(),
    ]),
    description: t.Union([
      t.String({
        example: 'Gradual rollout to logged in users',
        description: 'A short description of the strategy',
      }),
      t.Null(),
    ]),
    editable: t.Boolean({
      example: true,
      description:
        'Whether the strategy can be edited or not. Strategies bundled with Unleash cannot be edited.',
    }),
    deprecated: t.Boolean({ example: true, description: '' }),
    parameters: t.Array(
      t.Object(
        {
          name: t.Optional(t.String({ example: 'percentage' })),
          type: t.Optional(t.String({ example: 'percentage' })),
          description: t.Optional(t.String({ example: 'Gradual rollout to logged in users' })),
          required: t.Optional(t.Boolean({ example: true })),
        },
        { additionalProperties: false },
      ),
      { description: 'A list of relevant parameters for each strategy' },
    ),
  },
  {
    additionalProperties: false,
    description:
      'The [activation strategy](https://docs.getunleash.io/concepts/activation-strategies) schema',
  },
)

export const StrategiesSchemaSchema = t.Object(
  {
    version: t.Literal(1, { example: 1, description: 'Version of the strategies schema' }),
    strategies: t.Array(StrategySchemaSchema, { description: 'List of strategies' }),
  },
  { additionalProperties: false, description: 'List of strategies' },
)

export const SubmitSignupDataSchemaSchema = t.Object(
  {
    name: t.Optional(t.String({ example: 'Mark Scout', description: "The user's name." })),
    companyRole: t.Optional(
      t.String({ example: 'Developer', description: 'The role of the user within the company.' }),
    ),
    companyName: t.Optional(
      t.String({ example: 'Lumon Industries', description: 'The name of the company.' }),
    ),
    companyIsNA: t.Optional(
      t.Boolean({ example: true, description: 'Whether the company is based in North America.' }),
    ),
    productUpdatesEmailConsent: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the user has consented to receive product update emails.',
      }),
    ),
    hearAboutUs: t.Optional(
      t.String({
        example: 'Search Engine (Google, Bing, etc.)',
        description: 'How the user heard about Unleash.',
      }),
    ),
    password: t.Optional(
      t.String({ example: 'k!5As3HquUrQ', description: "The user's new password." }),
    ),
  },
  {
    additionalProperties: false,
    description: 'An object describing the user and company signup data submission.',
  },
)

export const TagTypeWithUsageSchemaSchema = t.Object(
  {
    name: t.String({ example: 'color', description: 'The name of the tag type.' }),
    description: t.Optional(
      t.String({
        example: 'A tag type for describing the color of a tag.',
        description: 'The description of the tag type.',
      }),
    ),
    icon: t.Optional(
      t.Union([
        t.String({ example: 'not-really-used', description: 'The icon of the tag type.' }),
        t.Null(),
      ]),
    ),
    color: t.Optional(
      t.Union([
        t.String({
          pattern: '^#[0-9A-Fa-f]{6}$',
          example: '#FFFFFF',
          description: 'The hexadecimal color code for the tag type.',
        }),
        t.Null(),
      ]),
    ),
    valueCount: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 12,
        description: 'The number of values of this tag type.',
      }),
    ),
    usedInProjects: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 4,
        description:
          'The number of projects with at least one flag, active or archived, tagged with this tag type.',
      }),
    ),
  },
  { additionalProperties: false, description: 'A tag type with how widely it is used.' },
)

export const TagTypesSchemaSchema = t.Object(
  {
    version: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The version of the schema used to model the tag types.',
    }),
    tagTypes: t.Array(TagTypeWithUsageSchemaSchema, { description: 'The list of tag types.' }),
  },
  {
    additionalProperties: false,
    description:
      'A list of tag types with a version number representing the schema used to model the tag types.',
  },
)

export const TagValuesUsageSchemaSchema = t.Object(
  {
    limit: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 50,
      description: 'The maximum number of values in this page.',
    }),
    offset: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of values skipped before this page.',
    }),
    total: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 12,
      description: 'The number of values of this tag type.',
    }),
    tagValues: t.Array(
      t.Object(
        {
          value: t.String({ example: 'payments', description: 'The tag value.' }),
          usedInActiveFeatures: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            example: 3,
            description:
              'The number of active flags with this tag, in projects the user can access.',
          }),
          usedInArchivedFeatures: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            example: 1,
            description:
              'The number of archived flags with this tag, in projects the user can access.',
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'The tag values in this page, sorted by value.' },
    ),
  },
  {
    additionalProperties: false,
    description: 'A page of the values of a tag type, with how many flags use each value.',
  },
)

export const TagWithVersionSchemaSchema = t.Object(
  {
    version: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The version of the schema used to model the tag.',
    }),
    tag: TagSchemaSchema,
  },
  {
    additionalProperties: false,
    description: 'A tag with a version number representing the schema used to model the tag.',
  },
)

export const UpdateTagsSchemaSchema = t.Object(
  {
    addedTags: t.Array(TagSchemaSchema, { description: 'Tags to add to the feature.' }),
    removedTags: t.Array(TagSchemaSchema, { description: 'Tags to remove from the feature.' }),
  },
  {
    additionalProperties: false,
    example: {
      addedTags: [{ value: 'tag-to-add', type: 'simple' }],
      removedTags: [{ value: 'tag-to-remove', type: 'simple' }],
    },
    description:
      "Represents a set of changes to a feature's tags, such as adding or removing tags.",
  },
)

export const TagsBulkAddSchemaSchema = t.Object(
  {
    features: t.Array(t.String({ minLength: 1 }), {
      description: 'The list of features that will be affected by the tag changes.',
    }),
    tags: UpdateTagsSchemaSchema,
  },
  {
    additionalProperties: false,
    description: 'Represents tag changes to be applied to a list of features.',
  },
)

export const TagsSchemaSchema = t.Object(
  {
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'The version of the schema used to model the tags.',
    }),
    tags: t.Array(TagSchemaSchema, { description: 'A list of tags.' }),
  },
  { additionalProperties: false, description: 'A list of tags with a version number' },
)

export const TelemetrySettingsSchemaSchema = t.Object(
  {
    versionInfoCollectionEnabled: t.Boolean({
      example: true,
      description: 'Whether collection of version info is enabled/active.',
    }),
    featureInfoCollectionEnabled: t.Boolean({
      example: true,
      description: 'Whether collection of feature usage metrics is enabled/active.',
    }),
  },
  {
    additionalProperties: false,
    description:
      'Contains information about which settings are configured for version info collection and feature usage collection.',
  },
)

export const ToggleMaintenanceSchemaSchema = t.Object(
  {
    enabled: t.Boolean({
      example: true,
      description:
        '`true` if you want to activate maintenance mode, `false` if you want to deactivate it.',
    }),
  },
  { description: 'Data used when to activate or deactivate maintenance mode for Unleash.' },
)

export const TokenStringListSchemaSchema = t.Object(
  {
    tokens: t.Array(t.String(), {
      example: ['aproject:development.randomstring', '[]:production.randomstring'],
      description: 'Tokens that we want to get access information about',
    }),
  },
  { description: 'A list of unleash tokens to validate against known tokens' },
)

export const TokenUserSchemaSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, example: 7, description: 'The user id' }),
    name: t.Optional(t.String({ example: 'Test McTest', description: 'The name of the user' })),
    email: t.String({ example: 'test@example.com', description: 'The email of the user' }),
    token: t.String({
      example: 'user:xyzrandomstring',
      description: 'A token uniquely identifying a user',
    }),
    createdBy: t.Union([
      t.String({
        example: 'admin@example.com',
        description: 'A username or email identifying which user created this token',
      }),
      t.Null(),
    ]),
    role: RoleSchemaSchema,
  },
  { additionalProperties: false, description: 'A user identified by a token' },
)

export const TransitionConditionSchemaSchema = t.Union(
  [
    t.Object(
      {
        type: t.Optional(
          t.Literal('time', {
            example: 'time',
            description: 'Discriminator for time-based transitions. Omitting it means time-based.',
          }),
        ),
        intervalMinutes: t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          example: 30,
          description: 'The interval in minutes before transitioning',
        }),
      },
      {
        additionalProperties: false,
        description: 'Transition after a fixed amount of time from milestone start',
      },
    ),
    t.Object(
      {
        type: t.Literal('exposure', {
          example: 'exposure',
          description: 'Discriminator for exposure-based transitions',
        }),
        minimumExposures: t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          example: 1000,
          description:
            'The total number of enabled evaluations of the feature required before transitioning',
        }),
      },
      {
        additionalProperties: false,
        description:
          'Transition once the feature has been exposed (evaluated as enabled) enough times in total',
      },
    ),
  ],
  {
    example: { type: 'time', intervalMinutes: 30 },
    description: 'A transition condition for milestone progression',
  },
)

export const VariantFlagSchemaSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        example: 'blue',
        description: 'The name of the variant. Will always be disabled if `enabled` is false.',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({ example: true, description: 'Whether the variant is enabled or not.' }),
    ),
    payload: t.Optional(
      t.Object(
        {
          type: t.Optional(
            t.UnionEnum(['string', 'json', 'csv', 'number'], {
              example: 'json',
              description: 'The type of data contained.',
              default: undefined,
            }),
          ),
          value: t.Optional(
            t.String({
              example: '{ "starter": "squirtle" }',
              description: 'The actual associated data',
            }),
          ),
        },
        {
          additionalProperties: false,
          description: 'Additional data associated with this variant.',
        },
      ),
    ),
    feature_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Whether the feature is enabled or not.' }),
    ),
    featureEnabled: t.Optional(
      t.Boolean({ example: true, description: 'Use `feature_enabled` instead.', deprecated: true }),
    ),
  },
  {
    additionalProperties: false,
    description: 'A representation of an evaluated Unleash feature variant.',
  },
)

export const VersionSchemaSchema = t.Object(
  {
    current: t.Object(
      {
        oss: t.Optional(
          t.String({
            example: '5.3.0-main',
            description:
              'The OSS version used when building this Unleash instance, represented as a git revision belonging to the [main Unleash git repo](https://github.com/Unleash/unleash/)',
          }),
        ),
        enterprise: t.Optional(
          t.String({
            example: '5.3.0-main+2105.45ed03c9',
            description:
              'The Enterpris version of Unleash used to build this instance, represented as a git revision belonging to the [Unleash Enterprise](https://github.com/ivarconr/unleash-enterprise) repository. Will be an empty string if no enterprise version was used,',
          }),
        ),
      },
      { additionalProperties: false, description: 'The current version of Unleash.' },
    ),
    latest: t.Object(
      {
        oss: t.Optional(
          t.String({
            example: '5.1.5',
            description: 'The latest available OSS version of Unleash',
          }),
        ),
        enterprise: t.Optional(
          t.String({
            example: '5.1.5',
            description: 'The latest available Enterprise version of Unleash',
          }),
        ),
      },
      {
        additionalProperties: false,
        description:
          'Information about the latest available Unleash releases. Will be an empty object if no data is available.',
      },
    ),
    isLatest: t.Boolean({
      example: true,
      description:
        'Whether the Unleash server is running the latest release (`true`) or if there are updates available (`false`)',
    }),
    instanceId: t.Optional(
      t.String({
        example: '0d652a82-43db-4144-8e02-864b0b030710',
        description: 'The instance identifier of the Unleash instance',
      }),
    ),
    buildDate: t.Optional(
      t.Union([
        t.Date({
          example: '2023-06-30T11:41:00.123Z',
          description: 'The date and time of when this Unleash instance version was built',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Detailed information about an Unleash version' },
)

export const UiConfigSchemaSchema = t.Object(
  {
    slogan: t.Optional(
      t.String({
        example: 'The enterprise-ready feature flag service.',
        description: 'The slogan to display in the UI footer.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Unleash enterprise',
        description: 'The name of this Unleash instance. Used to build the text in the footer.',
      }),
    ),
    version: t.String({ example: '5.3.0-main', description: 'The current version of Unleash' }),
    environment: t.Optional(
      t.String({
        example: 'Enterprise',
        description: 'What kind of Unleash instance it is: Enterprise, Pro, or Open source',
      }),
    ),
    billing: t.Optional(
      t.UnionEnum(['subscription', 'pay-as-you-go'], {
        example: 'subscription',
        description: 'The billing model in use for this Unleash instance.',
        default: undefined,
      }),
    ),
    edgeUrl: t.Optional(
      t.String({
        example: 'https://yourcompany.edge.getunleash.io',
        description: 'The URL of the Unleash Edge instance.',
      }),
    ),
    unleashUrl: t.String({
      example: 'https://unleash.mycompany.com/enterprise',
      description: 'The URL of the Unleash instance.',
    }),
    logRocketAppId: t.Optional(
      t.String({
        example: '1knhci/unleash-sandbox',
        description:
          'The LogRocket app ID used to initialize session replay in the admin UI. Only used when the `logRocketEnabled` flag is on.',
      }),
    ),
    hubspotPortalId: t.Optional(
      t.String({
        example: '1234567',
        description:
          'The HubSpot portal ID. Currently used to load the customer support chat widget when the `hubspotChatEnabled` flag is on and the instance is a PAYG trial; may be reused by future HubSpot integrations.',
      }),
    ),
    baseUriPath: t.String({
      example: '/enterprise',
      description: 'The base URI path at which this Unleash instance is listening.',
    }),
    feedbackUriPath: t.Optional(
      t.String({
        example: '/feedback',
        description: 'The URI path at which the feedback endpoint is listening.',
      }),
    ),
    sessionKeepAliveIntervalSeconds: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 60,
        description:
          'How often the admin UI should report that the user is still active, in seconds. `0` means it should not: either the instance has no idle timeout or the feature is off.',
      }),
    ),
    disablePasswordAuth: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether password authentication should be disabled or not.',
      }),
    ),
    emailEnabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether this instance can send out emails or not.',
      }),
    ),
    maintenanceMode: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether maintenance mode is currently active or not.',
      }),
    ),
    resourceLimits: t.Optional(ResourceLimitsSchemaSchema),
    prometheusAPIAvailable: t.Optional(
      t.Boolean({ example: true, description: 'Whether a Prometheus API is available.' }),
    ),
    impactMetrics: t.Optional(
      t.UnionEnum(['disabled', 'unconfigured', 'external', 'internal', 'full'], {
        example: 'internal',
        description:
          'Impact metrics availability for this instance. `disabled` when the killswitch is on; `unconfigured` when no source is set up yet; `internal`/`external`/`full` depending on which data sources are available.',
        default: undefined,
      }),
    ),
    frontendApiOrigins: t.Optional(
      t.Array(t.String(), {
        example: ['*'],
        description: 'The list of origins that the front-end API should accept requests from.',
      }),
    ),
    flags: t.Optional(
      t.Record(t.String(), t.Union([t.Boolean(), VariantFlagSchemaSchema]), {
        example: {
          messageBanner: { name: 'disabled', enabled: false },
          featuresExportImport: true,
        },
        description:
          'Additional (largely experimental) features that are enabled in this Unleash instance.',
      }),
    ),
    links: t.Optional(
      t.Array(t.Object({}), {
        example: [
          {
            value: 'Documentation',
            icon: 'library_books',
            href: 'https://docs.getunleash.io',
            title: 'User documentation',
          },
          {
            value: 'GitHub',
            icon: 'c_github',
            href: 'https://github.com/Unleash/unleash',
            title: 'Source code on GitHub',
          },
        ],
        description: 'Relevant links to use in the UI.',
      }),
    ),
    authenticationType: t.Optional(
      t.UnionEnum(['open-source', 'demo', 'enterprise', 'hosted', 'custom', 'none'], {
        example: 'enterprise',
        description: 'The type of authentication enabled for this Unleash instance',
        default: undefined,
      }),
    ),
    versionInfo: VersionSchemaSchema,
    oidcConfiguredThroughEnv: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the OIDC configuration is set through environment variables or not.',
      }),
    ),
    samlConfiguredThroughEnv: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the SAML configuration is set through environment variables or not.',
      }),
    ),
    maxSessionsCount: t.Optional(
      t.Number({ example: 10, description: 'The maximum number of sessions that a user has.' }),
    ),
    unleashContext: t.Optional(
      t.Object({}, { description: 'The context object used to configure the Unleash instance.' }),
    ),
    storiesPageEnabled: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the internal `/_stories` component gallery route is enabled. Controlled by the `ENABLE_STORIES_PAGE` environment variable.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'A collection of properties used to configure the Unleash Admin UI.',
  },
)

export const UnknownFlagSchemaSchema = t.Object(
  {
    name: t.String({ example: 'my-unknown-flag', description: 'The name of the unknown flag.' }),
    lastSeenAt: t.Date({
      example: '2023-10-01T12:00:00Z',
      description: 'The date and time when the unknown flag was last reported.',
    }),
    lastEventAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-10-01T12:00:00Z',
          description:
            'The date and time when the last event for the unknown flag name occurred, if any.',
        }),
        t.Null(),
      ]),
    ),
    reports: t.Optional(
      t.Array(
        t.Object(
          {
            appName: t.String({
              example: 'my-app',
              description: 'The name of the application that reported the unknown flag.',
            }),
            environments: t.Array(
              t.Object(
                {
                  environment: t.String({
                    example: 'production',
                    description: 'The environment in which the unknown flag was reported.',
                  }),
                  seenAt: t.Date({
                    example: '2023-10-01T12:00:00Z',
                    description:
                      'The date and time when the unknown flag was last seen in this environment.',
                  }),
                },
                { additionalProperties: false },
              ),
              {
                description:
                  'The list of environments where this application reported the unknown flag.',
              },
            ),
          },
          { additionalProperties: false },
        ),
        { description: 'The list of reports for this unknown flag.' },
      ),
    ),
  },
  { additionalProperties: false, description: 'An unknown flag report' },
)

export const UnknownFlagsResponseSchemaSchema = t.Object(
  {
    unknownFlags: t.Array(UnknownFlagSchemaSchema, {
      description: 'The list of recently reported unknown flags.',
    }),
  },
  { additionalProperties: false, description: 'A list of unknown flag reports' },
)

export const UpdateApiTokenSchemaSchema = t.Object(
  {
    expiresAt: t.Date({
      example: '2023-09-04T11:26:24+02:00',
      description: 'The new time when this token should expire.',
    }),
  },
  { description: 'An object with fields to updated for a given API token.' },
)

export const UpdateContextFieldSchemaSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: "The user's subscription tier",
        description: 'A description of the context field',
      }),
    ),
    stickiness: t.Optional(
      t.Boolean({
        example: false,
        description:
          '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
      }),
    ),
    sortOrder: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'How this context field should be sorted if no other sort order is selected',
      }),
    ),
    legalValues: t.Optional(
      t.Array(LegalValueSchemaSchema, {
        example: [{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }],
        description: 'A list of allowed values for this context field',
      }),
    ),
    project: t.Optional(
      t.String({
        example: 'my-project',
        description: 'The project this context field belongs to (if it is project-specific)',
      }),
    ),
  },
  { description: 'Data to update an existing context field configuration.' },
)

export const UpdateFeatureSchemaSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'Controls disabling of the comments section in case of an incident',
        description: 'Detailed description of the feature',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['experiment', 'kill-switch', 'release', 'operational', 'permission', 'sunset'], {
        example: 'kill-switch',
        description:
          'Type of the flag e.g. experiment, kill-switch, release, operational, permission, sunset',
        default: undefined,
      }),
    ),
    stale: t.Optional(
      t.Boolean({ example: true, description: '`true` if the feature is archived' }),
    ),
    archived: t.Optional(
      t.Boolean({
        example: true,
        description:
          'If `true` the feature flag will be moved to the [archive](https://docs.getunleash.io/concepts/feature-flags#archive-a-feature-flag) with a property `archivedAt` set to current time',
      }),
    ),
    impressionData: t.Optional(
      t.Boolean({
        example: false,
        description: '`true` if the impression data collection is enabled for the feature',
      }),
    ),
  },
  { description: 'Data used for updating a feature flag' },
)

export const UpdateFeatureStrategySchemaSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          "The name of the strategy type. This property is deprecated and the ability to change a strategy's type will be removed in a future release.",
        deprecated: true,
      }),
    ),
    sortOrder: t.Optional(
      t.Number({
        description: 'The order of the strategy in the list in feature environment configuration',
      }),
    ),
    constraints: t.Optional(
      t.Array(ConstraintSchemaSchema, {
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      }),
    ),
    title: t.Optional(
      t.Union([
        t.String({
          example: 'Gradual Rollout 25-Prod',
          description: 'A descriptive title for the strategy',
        }),
        t.Null(),
      ]),
    ),
    disabled: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'A toggle to disable the strategy. defaults to true. Disabled strategies are not evaluated or returned to the SDKs',
        }),
        t.Null(),
      ]),
    ),
    variants: t.Optional(
      t.Array(StrategyVariantSchemaSchema, { description: 'Strategy level variants' }),
    ),
    segments: t.Optional(
      t.Array(t.Number(), {
        example: [1, 2],
        description: 'A list of segment ids attached to the strategy',
      }),
    ),
    parameters: t.Optional(ParametersSchemaSchema),
  },
  { description: 'Update a strategy configuration in a feature' },
)

export const UpdateFeatureStrategySegmentsSchemaSchema = t.Object(
  {
    projectId: t.String({
      example: 'red-vista',
      description: 'The ID of the project that the strategy belongs to.',
    }),
    strategyId: t.String({
      example: '15d1e20b-6310-4e17-a0c2-9fb84de3053a',
      description: 'The ID of the strategy to update segments for.',
    }),
    environmentId: t.String({
      example: 'development',
      description: 'The ID of the strategy environment.',
    }),
    segmentIds: t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991 }), {
      example: [1, 5, 6],
      description:
        'The new list of segments (IDs) to use for this strategy. Any segments not in this list will be removed from the strategy.',
    }),
  },
  { description: 'Data required to update segments for a strategy.' },
)

export const UpdateFeatureTypeLifetimeSchemaSchema = t.Object(
  {
    lifetimeDays: t.Union([
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        example: 7,
        description:
          'The new lifetime (in days) that you want to assign to the feature flag type. If the value is `null` or `0`, then the feature flags of that type will never be marked as potentially stale. Otherwise, they will be considered potentially stale after the number of days indicated by this property.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'Data used when updating the lifetime of a [feature flag type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types).',
  },
)

export const UpdateStrategySchemaSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'Enable the feature for users who have not logged in before.',
        description: 'A description of the strategy type.',
      }),
    ),
    parameters: t.Array(
      t.Object({
        name: t.String({ example: 'Rollout percentage', description: 'The name of the parameter' }),
        type: t.UnionEnum(['string', 'percentage', 'list', 'number', 'boolean'], {
          example: 'percentage',
          description:
            'The [type of the parameter](https://docs.getunleash.io/concepts/activation-strategies#parameters)',
          default: undefined,
        }),
        description: t.Optional(
          t.String({
            example: 'How many percent of users should see this feature?',
            description:
              'A description of this strategy parameter. Use this to indicate to the users what the parameter does.',
          }),
        ),
        required: t.Optional(
          t.Boolean({
            example: false,
            description:
              'Whether this parameter must be configured when using the strategy. Defaults to `false`',
          }),
        ),
      }),
      {
        description:
          'The parameter list lets you pass arguments to your custom activation strategy. These will be made available to your custom strategy implementation.',
      },
    ),
  },
  { description: 'The data required to update a strategy type.' },
)

export const UpdateTagTypeSchemaSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'A tag type for describing the color of a tag.',
        description: 'The description of the tag type.',
      }),
    ),
    icon: t.Optional(
      t.String({ example: 'not-really-used', description: 'The icon of the tag type.' }),
    ),
    color: t.Optional(
      t.String({
        pattern: '^#[0-9A-Fa-f]{6}$',
        example: '#FFFFFF',
        description: 'The hexadecimal color code for the tag type.',
      }),
    ),
  },
  { description: 'The request body for updating a tag type.' },
)

export const UpdateUserSchemaSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        example: 'user@example.com',
        description: "The user's email address. Must be provided if username is not provided.",
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'Sam Seawright',
        description: "The user's name (not the user's username).",
      }),
    ),
    rootRole: t.Optional(
      t.Union(
        [
          t.Integer({ minimum: 0, maximum: 9007199254740991, example: 1 }),
          t.UnionEnum(['Admin', 'Editor', 'Viewer', 'Owner', 'Member', 'Reader'], {
            example: 'Admin',
            default: undefined,
          }),
        ],
        {
          description:
            "The role to assign to the user. Can be either the role's ID or its unique name.",
        },
      ),
    ),
  },
  { description: 'All fields that can be directly changed for the user' },
)

export const UpsertSegmentSchemaSchema = t.Object(
  {
    name: t.String({ example: 'beta-users', description: 'The name of the segment' }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Users willing to help us test and build new features.',
          description: 'A description of what the segment is for',
        }),
        t.Null(),
      ]),
    ),
    project: t.Optional(
      t.Union([
        t.String({
          example: 'red-vista',
          description: 'The project the segment belongs to if any.',
        }),
        t.Null(),
      ]),
    ),
    constraints: t.Array(ConstraintSchemaSchema, {
      description: 'The list of constraints that make up this segment',
    }),
  },
  { description: 'Data used to create or update a segment' },
)

export const UserAccessOverviewSchemaSchema = t.Object(
  {
    overview: t.Object(
      {
        root: t.Array(
          t.Object(
            {
              id: t.Integer({
                maximum: 9007199254740991,
                example: 1,
                description: 'The ID of the permission',
              }),
              name: t.String({
                example: 'CREATE_FEATURE_STRATEGY',
                description: 'The name of the permission',
              }),
              displayName: t.String({
                example: 'Create activation strategies',
                description: 'The display name of the permission',
              }),
              type: t.String({ example: 'environment', description: 'The type of the permission' }),
              environment: t.Optional(
                t.Union([
                  t.String({
                    example: 'dev',
                    description: 'The environment that the permission applies to',
                  }),
                  t.Null(),
                ]),
              ),
              hasPermission: t.Boolean({
                example: true,
                description: 'Whether the user has this permission',
              }),
            },
            { additionalProperties: false },
          ),
          { description: 'The list of root permissions' },
        ),
        groups: t.Array(GroupItemSchemaSchema, {
          description: 'Experimental: The list of groups the user is in',
        }),
        project: t.Array(
          t.Object(
            {
              id: t.Integer({
                maximum: 9007199254740991,
                example: 1,
                description: 'The ID of the permission',
              }),
              name: t.String({
                example: 'CREATE_FEATURE_STRATEGY',
                description: 'The name of the permission',
              }),
              displayName: t.String({
                example: 'Create activation strategies',
                description: 'The display name of the permission',
              }),
              type: t.String({ example: 'environment', description: 'The type of the permission' }),
              environment: t.Optional(
                t.Union([
                  t.String({
                    example: 'dev',
                    description: 'The environment that the permission applies to',
                  }),
                  t.Null(),
                ]),
              ),
              hasPermission: t.Boolean({
                example: true,
                description: 'Whether the user has this permission',
              }),
            },
            { additionalProperties: false },
          ),
          { description: 'The list of project permissions' },
        ),
        environment: t.Array(
          t.Object(
            {
              id: t.Integer({
                maximum: 9007199254740991,
                example: 1,
                description: 'The ID of the permission',
              }),
              name: t.String({
                example: 'CREATE_FEATURE_STRATEGY',
                description: 'The name of the permission',
              }),
              displayName: t.String({
                example: 'Create activation strategies',
                description: 'The display name of the permission',
              }),
              type: t.String({ example: 'environment', description: 'The type of the permission' }),
              environment: t.Optional(
                t.Union([
                  t.String({
                    example: 'dev',
                    description: 'The environment that the permission applies to',
                  }),
                  t.Null(),
                ]),
              ),
              hasPermission: t.Boolean({
                example: true,
                description: 'Whether the user has this permission',
              }),
            },
            { additionalProperties: false },
          ),
          { description: 'The list of environment permissions' },
        ),
      },
      {
        additionalProperties: false,
        description: 'The access overview (list of permissions) for the user',
      },
    ),
    user: UserSchemaSchema,
    rootRole: RoleSchemaSchema,
    projectRoles: t.Array(
      t.Object(
        {
          id: t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            example: 9,
            description: 'The role id',
          }),
          type: t.String({
            example: 'root',
            description:
              'A role can either be a global root role (applies to all projects) or a project role',
          }),
          name: t.String({ example: 'Editor', description: 'The name of the role' }),
          description: t.Optional(
            t.String({
              example:
                'Users with the editor role have access to most features in Unleash but can not manage users and roles in the global scope. Editors will be added as project owners when creating projects and get superuser rights within the context of these projects. Users with the editor role will also get access to most permissions on the default project by default.',
              description: "A more detailed description of the role and what use it's intended for",
            }),
          ),
          project: t.Optional(
            t.Union([
              t.String({ example: 'default', description: 'What project the role belongs to' }),
              t.Null(),
            ]),
          ),
          permissions: t.Array(
            t.Object(
              {
                id: t.Integer({
                  maximum: 9007199254740991,
                  example: 1,
                  description: 'The ID of the permission',
                }),
                name: t.String({
                  example: 'CREATE_FEATURE_STRATEGY',
                  description: 'The name of the permission',
                }),
                displayName: t.String({
                  example: 'Create activation strategies',
                  description: 'The display name of the permission',
                }),
                type: t.String({
                  example: 'environment',
                  description: 'The type of the permission',
                }),
                environment: t.Optional(
                  t.Union([
                    t.String({
                      example: 'dev',
                      description: 'The environment that the permission applies to',
                    }),
                    t.Null(),
                  ]),
                ),
              },
              { additionalProperties: false },
            ),
            { description: 'The permissions that this role has' },
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'The list of project roles that this user has in the selected project' },
    ),
  },
  {
    additionalProperties: false,
    description: 'Describes the access overview (list of permissions and metadata) for a user.',
  },
)

export const UserRecentFlagSchemaSchema = t.Object(
  {
    name: t.String({ example: 'disable-comments', description: 'Unique feature name' }),
    type: t.String({
      example: 'kill-switch',
      description:
        'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
    }),
    description: t.Union([
      t.String({
        example: 'Controls disabling of the comments section in case of an incident',
        description: 'Detailed description of the feature',
      }),
      t.Null(),
    ]),
    dependencyType: t.Union([
      t.Union([t.Literal('parent'), t.Literal('child'), t.Null()], {
        example: 'parent',
        description:
          "The type of dependency. 'parent' means that the feature is a parent feature, 'child' means that the feature is a child feature.",
      }),
      t.Null(),
    ]),
    project: t.String({
      example: 'dx-squad',
      description: 'Name of the project the feature belongs to',
    }),
    stale: t.Boolean({
      example: false,
      description:
        '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
    }),
    favorite: t.Boolean({
      example: true,
      description: '`true` if the feature was favorited, otherwise `false`.',
    }),
    impressionData: t.Boolean({
      example: false,
      description:
        '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
    }),
    createdAt: t.Union([
      t.Date({
        example: '2023-01-28T15:21:39.975Z',
        description: 'The date the feature was created',
      }),
      t.Null(),
    ]),
    archivedAt: t.Union([
      t.Date({
        example: '2023-01-29T15:21:39.975Z',
        description: 'The date the feature was archived',
      }),
      t.Null(),
    ]),
    environments: t.Array(FeatureSearchEnvironmentSchemaSchema, {
      description: 'The list of environments where the feature can be used',
    }),
    segments: t.Array(t.String(), {
      example: ['pro-users', 'main-segment'],
      description: 'The list of segments the feature is enabled for.',
    }),
    tags: t.Optional(
      t.Union([t.Array(TagSchemaSchema, { description: 'The list of feature tags' }), t.Null()]),
    ),
    lifecycle: t.Optional(
      t.Object(
        {
          stage: t.UnionEnum(['initial', 'pre-live', 'live', 'completed', 'archived'], {
            example: 'initial',
            description: 'The name of the current lifecycle stage',
            default: undefined,
          }),
          status: t.Optional(
            t.Union([
              t.String({
                example: 'kept',
                description:
                  'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
              }),
              t.Null(),
            ]),
          ),
          enteredStageAt: t.Date({
            example: '2023-01-28T15:21:39.975Z',
            description: 'When the feature entered this stage',
          }),
        },
        { additionalProperties: false, description: 'Current lifecycle stage of the feature' },
      ),
    ),
    createdBy: t.Object(
      {
        id: t.Integer({ maximum: 9007199254740991, example: 123, description: 'The user id' }),
        name: t.String({ example: 'User', description: 'Name of the user' }),
        imageUrl: t.String({
          example: 'https://example.com/242x200.png',
          description: 'URL used for the user profile image',
        }),
      },
      { additionalProperties: false, description: 'User who created the feature flag' },
    ),
    userLastUpdatedAt: t.Date({
      example: '2026-11-09T12:00:00.000Z',
      description: 'When the current user created or last changed this flag.',
    }),
  },
  { additionalProperties: false, description: 'A flag the current user recently worked on.' },
)

export const UserRecentFlagsSchemaSchema = t.Object(
  {
    flags: t.Array(UserRecentFlagSchemaSchema, {
      description: 'The page of flags the current user most recently worked on.',
    }),
    limit: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 100,
      description: 'The maximum number of flags returned in this page.',
    }),
    offset: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of flags skipped before this page.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Flags the current user interacted with, most recent first.',
  },
)

export const UserSettingSchemaSchema = t.Object(
  {
    value: t.Unknown(),
    expiresAt: t.Optional(
      t.Date({
        example: '2026-12-01T12:00:00.000Z',
        description: 'When the setting expires. Left out when it never expires.',
      }),
    ),
  },
  { additionalProperties: false, description: 'One setting of the current user.' },
)

export const UserSettingsSchemaSchema = t.Object(
  {
    settings: t.Record(t.String(), UserSettingSchemaSchema, {
      example: {
        'unleash-theme': { value: 'dark' },
        'feedback-module-survey-grace:v1': { value: true, expiresAt: '2026-12-01T12:00:00.000Z' },
      },
      description: 'Settings by key. Keys are free-form and chosen by the client.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Settings of the current user, such as UI preferences.',
  },
)

export const UsersGroupsBaseSchemaSchema = t.Object(
  {
    groups: t.Optional(
      t.Array(GroupSchemaSchema, {
        example: [{ id: 1, name: 'unleash-e2e-7095756699593281', userCount: 1, rootRole: null }],
        description: 'A list of user groups and their configuration.',
      }),
    ),
    users: t.Optional(
      t.Array(UserSchemaSchema, {
        example: [
          {
            id: 4,
            name: 'unleash-e2e-user2-7095756699593281',
            email: 'unleash-e2e-user2-7095756699593281@test.com',
            accountType: 'User',
          },
          { id: 1, username: 'admin', accountType: 'User' },
        ],
        description: 'A list of users.',
      }),
    ),
  },
  { additionalProperties: false, description: 'An overview of user groups and users.' },
)

export const UsersSchemaSchema = t.Object(
  {
    users: t.Array(UserSchemaSchema, { description: 'A list of users in the Unleash instance.' }),
    rootRoles: t.Optional(
      t.Array(RoleSchemaSchema, {
        description:
          'A list of [root roles](https://docs.getunleash.io/concepts/rbac#predefined-roles) in the Unleash instance.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Users and root roles' },
)

export const UsersSearchSchemaSchema = t.Array(UserSchemaSchema, { description: 'A list of users' })

export const ValidateArchiveFeaturesSchemaSchema = t.Object(
  {
    parentsWithChildFeatures: t.Array(t.String(), {
      example: ['my-feature-4', 'my-feature-5', 'my-feature-6'],
      description:
        'List of parent features that would orphan child features that are not part of the archive operation',
    }),
    hasDeletedDependencies: t.Boolean({
      example: true,
      description: 'Whether any dependencies will be deleted as part of archive',
    }),
  },
  { additionalProperties: false, description: 'Validation details for features archive operation' },
)

export const ValidateFeatureSchemaSchema = t.Object(
  {
    name: t.String({ example: 'my-feature-3', description: 'The feature name to validate.' }),
    projectId: t.Optional(
      t.Union([
        t.String({
          example: 'project-y',
          description:
            'The id of the project that the feature flag will belong to. If the target project has a feature naming pattern defined, the name will be validated against that pattern.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: "Data used to validate a feature flag's name." },
)

export const ValidatePasswordSchemaSchema = t.Object(
  { password: t.String({ example: 'hunter2', description: 'The password to validate' }) },
  {
    additionalProperties: false,
    description:
      'Used to validate passwords obeying [Unleash password guidelines](https://docs.getunleash.io/using-unleash/deploy/configuring-unleash#securing-unleash)',
  },
)

export const ValidateTagTypeSchemaSchema = t.Object(
  {
    valid: t.Boolean({ example: true, description: 'Whether or not the tag type is valid.' }),
    tagType: TagTypeSchemaSchema,
  },
  { description: 'The result of validating a tag type.' },
)

export const ValidatedEdgeTokensSchemaSchema = t.Object(
  {
    tokens: t.Array(EdgeTokenSchemaSchema, {
      description:
        'The list of Unleash token objects. Each object contains the token itself and some additional metadata.',
    }),
  },
  {
    additionalProperties: false,
    description: 'A object containing a list of valid Unleash tokens.',
  },
)

export const VariantsSchemaSchema = t.Array(VariantSchemaSchema, {
  description: 'A list of variants',
})

export const ActionableChangeRequestsSchemaSchema = t.Object(
  {
    total: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'The number of actionable change requests in the project.',
    }),
  },
  { description: 'Data related to actionable change requests in a project.' },
)

export const AdminPermissionSchemaSchema = t.Object(
  {
    id: t.Integer({
      maximum: 9007199254740991,
      example: 3,
      description: 'The identifier for this permission',
    }),
    name: t.String({ example: 'UPDATE_FEATURE', description: 'The name of this permission' }),
    displayName: t.String({
      example: 'Update feature flags',
      description: 'The name to display in listings of permissions',
    }),
    type: t.String({
      example: 'project',
      description:
        'What level this permission applies to. Either root, project or the name of the environment it applies to',
    }),
    environment: t.Optional(
      t.Union([
        t.String({
          example: 'development',
          description: 'Which environment this permission applies to',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Describes a single permission' },
)

export const AdminPermissionsSchemaSchema = t.Object(
  {
    permissions: t.Object(
      {
        root: t.Optional(
          t.Array(AdminPermissionSchemaSchema, {
            description:
              'Permissions available at the root level, i.e. not connected to any specific project or environment',
          }),
        ),
        project: t.Array(AdminPermissionSchemaSchema, {
          description: 'Permissions available at the project level',
        }),
        environments: t.Array(
          t.Object(
            {
              name: t.String({
                example: 'development',
                description: 'The name of the environment',
              }),
              permissions: t.Array(AdminPermissionSchemaSchema, {
                description: 'Permissions available for this environment',
              }),
            },
            { additionalProperties: false },
          ),
          { description: 'A list of environments with available permissions per environment' },
        ),
      },
      {
        additionalProperties: false,
        description: 'Returns permissions available at all three levels (root|project|environment)',
      },
    ),
    version: t.UnionEnum([1, 2], {
      example: 1,
      description:
        'The api version of this response. A natural increasing number. Only increases if format changes',
      default: undefined,
    }),
  },
  { additionalProperties: false, description: 'What kind of permissions are available' },
)

export const ChangeProjectSchemaSchema = t.Object(
  {
    newProjectId: t.String({
      example: 'newProject',
      description: 'The project to move the feature flag to.',
    }),
  },
  { description: 'Data required to move a feature flag to a project.' },
)

export const CloneEnvironmentSchemaSchema = t.Object(
  {
    name: t.String({
      example: 'development',
      description: 'The name of the new cloned environment, this cannot be changed later',
    }),
    type: t.String({
      example: 'development',
      description: 'Updates the type of environment (i.e. development or production).',
    }),
    projects: t.Optional(
      t.Array(t.String(), {
        description: 'A list of projects that should be included in the cloned environment.',
      }),
    ),
    clonePermissions: t.Optional(
      t.Boolean({
        description:
          'Copies the RBAC permissions from the source environment if true. Defaults to true',
      }),
    ),
  },
  { description: 'Data used to clone an environment.' },
)

export const CreateEnvironmentSchemaSchema = t.Object(
  {
    name: t.String({
      pattern: '^[a-zA-Z0-9~_.-]+$',
      description:
        'The name of the environment. Must be a URL-friendly string according to [RFC 3968, section 2.3](https://www.rfc-editor.org/rfc/rfc3986#section-2.3)',
    }),
    type: t.String({
      minLength: 1,
      description:
        'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types) you would like to create. Unleash officially recognizes the following values:\n- `development`\n- `test`\n- `preproduction`\n- `production`\n\nIf you pass a string that is not one of the recognized values, Unleash will accept it, but it will carry no special semantics.',
    }),
    enabled: t.Optional(
      t.Boolean({
        description:
          'Newly created environments are enabled by default. Set this property to `false` to create the environment in a disabled state.',
      }),
    ),
    sortOrder: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Defines where in the list of environments to place this environment. The list uses an ascending sort, so lower numbers are shown first. You can change this value later.',
      }),
    ),
    requiredApprovals: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          example: 3,
          description:
            'Experimental field. The number of approvals required before a change request can be applied in this environment.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Data required to create a new [environment](https://docs.getunleash.io/concepts/environments)',
  },
)

export const CreateProjectSchemaSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        pattern: '[A-Za-z0-9_~.-]*',
        example: 'pet-shop',
        description:
          "The project's identifier. If this property is not present or is an empty string, Unleash will generate the project id automatically. This property is deprecated.",
        deprecated: true,
      }),
    ),
    name: t.String({
      pattern: '^(?!\\s*$).+',
      example: 'Pet shop',
      description:
        "The project's name. The name must contain at least one non-whitespace character.",
    }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'This project contains features related to the new pet shop.',
          description: "The project's description.",
        }),
        t.Null(),
      ]),
    ),
    mode: t.Optional(
      t.UnionEnum(['open', 'protected', 'private'], {
        example: 'open',
        description: 'A mode of the project affecting what actions are possible in this project',
        default: 'open',
      }),
    ),
    defaultStickiness: t.Optional(
      t.String({
        example: 'userId',
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        default: 'default',
      }),
    ),
    environments: t.Optional(
      t.Array(t.String({ example: 'production' }), {
        example: ['production', 'development'],
        description:
          'A list of environments that should be enabled for this project. If this property is missing, Unleash will default to enabling all non-deprecated environments for the project. An empty list will result in no environment enabled for the project.',
      }),
    ),
    changeRequestEnvironments: t.Optional(
      t.Array(
        t.Object({
          name: t.String({
            example: 'production',
            description: 'The name of the environment to configure change requests for.',
          }),
          requiredApprovals: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 3,
              description:
                'The number of approvals required for a change request to be fully approved and ready to applied in this environment. If no value is provided, it will be set to the default number, which is 1. Values will be clamped to between 1 and 10 inclusive.',
              default: 1,
            }),
          ),
        }),
        {
          description:
            'A list of environments that should have change requests enabled. If the list includes environments not in the `environments` list, they will still have change requests enabled.',
        },
      ),
    ),
  },
  {
    description:
      'Data used to create a new [project](https://docs.getunleash.io/concepts/projects).',
  },
)

export const CreateRoleWithPermissionsSchemaSchema = t.Union(
  [
    t.Object({
      name: t.String({
        example: 'external-contributors',
        description: 'The name of the custom role',
      }),
      description: t.Optional(
        t.String({
          example:
            'Users with external-contributors role have limited access to most features in Unleash',
          description:
            "A more detailed description of the custom role and what use it's intended for",
        }),
      ),
      type: t.Optional(
        t.UnionEnum(['root-custom', 'custom'], {
          example: 'root-custom',
          description:
            '[Custom root roles](https://docs.getunleash.io/concepts/rbac#custom-root-roles) (type=root-custom) are root roles with a custom set of permissions. [Custom project roles](https://docs.getunleash.io/concepts/rbac#custom-project-roles) (type=custom) contain a specific set of permissions for project resources.',
          default: undefined,
        }),
      ),
      permissions: t.Optional(
        t.Array(
          t.Object({
            name: t.String({
              example: 'CREATE_PROJECT',
              description: 'The name of the permission',
            }),
            environment: t.Optional(
              t.Union([
                t.String({
                  example: 'development',
                  description:
                    'The environments of the permission if the permission is environment specific',
                }),
                t.Null(),
              ]),
            ),
          }),
          { description: 'A list of permissions assigned to this role' },
        ),
      ),
    }),
    t.Object({
      name: t.String({
        example: 'external-contributors',
        description: 'The name of the custom role',
      }),
      description: t.Optional(
        t.String({
          example:
            'Users with external-contributors role have limited access to most features in Unleash',
          description:
            "A more detailed description of the custom role and what use it's intended for",
        }),
      ),
      type: t.Optional(
        t.Literal('custom', {
          example: 'custom',
          description:
            '[Custom project roles](https://docs.getunleash.io/concepts/rbac#custom-project-roles) contain a specific set of permissions for project resources.',
        }),
      ),
      permissions: t.Optional(
        t.Array(
          t.Object({
            id: t.Number({ example: 2, description: 'The id of the permission' }),
            name: t.Optional(
              t.String({ example: 'CREATE_PROJECT', description: 'The name of the permission' }),
            ),
            environment: t.Optional(
              t.Union([
                t.String({
                  example: 'development',
                  description:
                    'The environments of the permission if the permission is environment specific',
                }),
                t.Null(),
              ]),
            ),
          }),
          { description: 'A list of permissions assigned to this role' },
        ),
      ),
    }),
  ],
  {
    description:
      'A write model for the custom role and permissions to allow Unleash to decide what actions a role holder is allowed to perform',
  },
)

export const InvoicesSchemaSchema = t.Array(
  t.Object(
    {
      amountFormatted: t.String({
        example: '€ 123.00',
        description: 'A formatted representation of the amount due.',
      }),
      paid: t.Boolean({
        example: true,
        description: '`true` if the invoice has been paid, `false` if it has not.',
      }),
      status: t.String({ example: 'pending', description: 'The current status of the invoice' }),
      dueDate: t.Optional(
        t.String({ example: '2018-11-13', description: 'When the invoice is due' }),
      ),
      invoiceURL: t.String({
        format: 'uri',
        example: 'https://invoice.url',
        description: 'A URL pointing to where the invoice can be found.',
      }),
      invoicePDF: t.String({
        format: 'uri',
        example: 'https://invoice.url/pdf',
        description: 'A link to a PDF-version of the invoice.',
      }),
    },
    { additionalProperties: false, description: 'Data describing an invoice' },
  ),
  { description: 'A list of invoices' },
)

export const OidcSettingsSchemaSchema = t.Union(
  [
    t.Object({
      enabled: t.Literal(true, {
        example: true,
        description: 'Whether to enable or disable OpenID Connect for this instance',
      }),
      discoverUrl: t.Optional(
        t.String({
          format: 'uri',
          example: 'https://myoidchost.azure.com/.well-known/openid-configuration',
          description:
            'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
        }),
      ),
      clientId: t.String({
        example: 'FB87266D-CDDB-4BCF-BB1F-8392FD0EDC1B',
        description: 'The OIDC client ID of this application.',
      }),
      secret: t.String({
        example: 'qjcVfeFjEfoYAF3AEsX2IMUWYuUzAbXO',
        description: 'Shared secret from OpenID server. Used to authenticate login requests',
      }),
      autoCreate: t.Optional(
        t.Boolean({ description: 'Auto create users based on email addresses from login tokens' }),
      ),
      enableSingleSignOut: t.Optional(
        t.Boolean({
          description:
            'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
        }),
      ),
      defaultRootRole: t.Optional(
        t.UnionEnum(['Viewer', 'Editor', 'Admin'], {
          description:
            '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
          default: undefined,
        }),
      ),
      defaultRootRoleId: t.Optional(
        t.Number({
          example: 2,
          description:
            'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
        }),
      ),
      emailDomains: t.Optional(
        t.String({
          example: 'getunleash.io,getunleash.ai',
          description:
            'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
        }),
      ),
      acrValues: t.Optional(
        t.String({
          example: 'urn:okta:loa:2fa:any phr',
          description:
            'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
        }),
      ),
      idTokenSigningAlgorithm: t.Optional(
        t.UnionEnum(['RS256', 'RS384', 'RS512'], {
          example: 'RS256',
          description:
            'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
          default: undefined,
        }),
      ),
      enableGroupSyncing: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
        }),
      ),
      groupJsonPath: t.Optional(
        t.String({
          example: 'groups',
          description:
            'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
        }),
      ),
      addGroupsScope: t.Optional(
        t.Boolean({
          example: false,
          description:
            "When enabled Unleash will also request the 'groups' scope as part of the login request.",
        }),
      ),
      enablePkce: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
        }),
      ),
      extraScopes: t.Optional(
        t.String({
          example: 'custom_scope1 custom_scope2',
          description:
            'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
        }),
      ),
    }),
    t.Object({
      enabled: t.Optional(
        t.Literal(false, {
          example: false,
          description: 'Whether to enable or disable OpenID Connect for this instance',
        }),
      ),
      discoverUrl: t.Optional(
        t.String({
          format: 'uri',
          example: 'https://myoidchost.azure.com/.well-known/openid-configuration',
          description:
            'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
        }),
      ),
      clientId: t.Optional(
        t.String({
          example: 'FB87266D-CDDB-4BCF-BB1F-8392FD0EDC1B',
          description: 'The OIDC client ID of this application.',
        }),
      ),
      secret: t.Optional(
        t.String({
          example: 'qjcVfeFjEfoYAF3AEsX2IMUWYuUzAbXO',
          description: 'Shared secret from OpenID server. Used to authenticate login requests',
        }),
      ),
      autoCreate: t.Optional(
        t.Boolean({ description: 'Auto create users based on email addresses from login tokens' }),
      ),
      enableSingleSignOut: t.Optional(
        t.Boolean({
          description:
            'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
        }),
      ),
      defaultRootRole: t.Optional(
        t.UnionEnum(['Viewer', 'Editor', 'Admin'], {
          description:
            '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
          default: undefined,
        }),
      ),
      defaultRootRoleId: t.Optional(
        t.Number({
          example: 2,
          description:
            'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
        }),
      ),
      emailDomains: t.Optional(
        t.String({
          example: 'getunleash.io,getunleash.ai',
          description:
            'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
        }),
      ),
      acrValues: t.Optional(
        t.String({
          example: 'urn:okta:loa:2fa:any phr',
          description:
            'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
        }),
      ),
      idTokenSigningAlgorithm: t.Optional(
        t.UnionEnum(['RS256', 'RS384', 'RS512'], {
          example: 'RS256',
          description:
            'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
          default: undefined,
        }),
      ),
      enableGroupSyncing: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
        }),
      ),
      groupJsonPath: t.Optional(
        t.String({
          example: 'groups',
          description:
            'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
        }),
      ),
      addGroupsScope: t.Optional(
        t.Boolean({
          example: false,
          description:
            "When enabled Unleash will also request the 'groups' scope as part of the login request.",
        }),
      ),
      enablePkce: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
        }),
      ),
      extraScopes: t.Optional(
        t.String({
          example: 'custom_scope1 custom_scope2',
          description:
            'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
        }),
      ),
    }),
  ],
  { description: 'Settings for configuring OpenID Connect as a login provider for Unleash' },
)

export const PasswordAuthSchemaSchema = t.Object(
  {
    disabled: t.Optional(
      t.Boolean({ example: false, description: 'Is username/password authentication disabled' }),
    ),
  },
  { description: 'Does the server allow username/password authentication' },
)

export const UserWithProjectRoleSchemaSchema = t.Object(
  {
    isAPI: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether this user is authenticated through Unleash tokens or logged in with a session',
        deprecated: true,
      }),
    ),
    name: t.Optional(t.String({ example: 'Hunter Burgan', description: 'The name of the user' })),
    email: t.Optional(
      t.Union([
        t.String({ example: 'hunter@hunter.com', description: "The user's email address" }),
        t.Null(),
      ]),
    ),
    id: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 1,
      description: "The user's ID in the Unleash system",
    }),
    imageUrl: t.Optional(
      t.Union([
        t.String({ format: 'uri', description: "A URL pointing to the user's image." }),
        t.Null(),
      ]),
    ),
    addedAt: t.Optional(
      t.Date({
        example: '2023-08-01T14:35:16Z',
        description: 'When this user was added to the project',
      }),
    ),
    roleId: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 5,
        description: 'The ID of the role this user has in the given project',
      }),
    ),
    roles: t.Optional(
      t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991, example: 5 }), {
        description: 'A list of roles this user has in the given project',
      }),
    ),
  },
  { description: 'Data about a user including their project role' },
)

export const ProjectUsersSchemaSchema = t.Object(
  {
    users: t.Array(UserWithProjectRoleSchemaSchema, {
      description: 'A list of users with access to this project and their role within it.',
    }),
    roles: t.Array(RoleSchemaSchema, {
      description: 'A list of roles that are available for this project',
    }),
  },
  {
    additionalProperties: false,
    description: 'An overview of users and available roles within a project.',
    deprecated: true,
  },
)

export const ProjectAccessConfigurationSchemaSchema = t.Object(
  {
    roles: t.Array(
      t.Object({
        id: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description: 'The id of the role.',
          }),
        ),
        groups: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            example: [1, 2, 3],
            description: 'A list of group ids that will be assigned this role',
          }),
        ),
        users: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            example: [1, 2, 3],
            description: 'A list of user ids that will be assigned this role',
          }),
        ),
      }),
      { description: 'A list of roles that are available within this project.' },
    ),
  },
  {
    additionalProperties: false,
    description:
      'An object describing roles for a project and what users and groups are part of that role.',
  },
)

export const GroupWithProjectRoleSchemaSchema = t.Object(
  {
    name: t.Optional(t.String({ example: 'DX team', description: 'The name of the group' })),
    id: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 1,
      description: "The group's ID in the Unleash system",
    }),
    addedAt: t.Optional(
      t.Date({
        example: '2023-08-01T14:35:16Z',
        description: 'When this group was added to the project',
      }),
    ),
    roleId: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 5,
        description: 'The ID of the role this group has in the given project',
      }),
    ),
    roles: t.Optional(
      t.Array(t.Integer({ minimum: 0, maximum: 9007199254740991, example: 5 }), {
        description: 'A list of roles this user has in the given project',
      }),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Current members of the DX squad',
          description: 'A custom description of the group',
        }),
        t.Null(),
      ]),
    ),
    mappingsSSO: t.Optional(
      t.Array(t.String(), {
        example: ['SSOGroup1', 'SSOGroup2'],
        description: 'A list of SSO groups that should map to this Unleash group',
      }),
    ),
    rootRole: t.Optional(
      t.Union([
        t.Number({
          example: 1,
          description:
            'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
        }),
        t.Null(),
      ]),
    ),
    createdBy: t.Optional(
      t.Union([
        t.String({ example: 'admin', description: 'A user who created this group' }),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(
      t.Union([
        t.Date({ example: '2023-06-30T11:41:00.123Z', description: 'When was this group created' }),
        t.Null(),
      ]),
    ),
    users: t.Optional(
      t.Array(GroupUserModelSchemaSchema, {
        description: 'A list of users belonging to this group',
      }),
    ),
    scimId: t.Optional(
      t.Union([
        t.String({
          example: '01HTMEXAMPLESCIMID7SWWGHN7',
          description: 'The SCIM ID of the group, only present if managed by SCIM',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'Data about a group including their project role' },
)

export const ProjectAccessSchemaSchema = t.Object(
  {
    groups: t.Array(GroupWithProjectRoleSchemaSchema, {
      description: 'A list of groups that have access to this project',
    }),
    users: t.Array(UserWithProjectRoleSchemaSchema, {
      description: 'A list of users and their roles within this project',
    }),
    roles: t.Array(RoleSchemaSchema, {
      description: 'A list of roles that are available within this project.',
    }),
  },
  {
    additionalProperties: false,
    description: 'An object describing access permissions for a given project.',
  },
)

export const ProjectAddAccessSchemaSchema = t.Object(
  {
    roles: t.Array(
      t.Integer({ minimum: 0, maximum: 9007199254740991, example: 5, description: 'A role ID' }),
      { description: 'A list of role IDs' },
    ),
    groups: t.Array(
      t.Integer({ minimum: 0, maximum: 9007199254740991, example: 5, description: 'A group ID' }),
      { description: 'A list of group IDs' },
    ),
    users: t.Array(
      t.Integer({ minimum: 0, maximum: 9007199254740991, example: 5, description: 'A user ID' }),
      { description: 'A list of user IDs' },
    ),
  },
  {
    description:
      'An object containing a collection of roles, a collection of groups and a collection of users.',
  },
)

export const ProjectCreatedSchemaSchema = t.Object(
  {
    id: t.String({
      pattern: '[A-Za-z0-9_~.-]+',
      example: 'pet-shop',
      description: "The project's identifier.",
    }),
    name: t.String({ minLength: 1, example: 'Pet shop', description: "The project's name." }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'This project contains features related to the new pet shop.',
          description: "The project's description.",
        }),
        t.Null(),
      ]),
    ),
    featureLimit: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 100,
          description:
            'A limit on the number of features allowed in the project. `null` if no limit.',
        }),
        t.Null(),
      ]),
    ),
    mode: t.Optional(
      t.UnionEnum(['open', 'protected', 'private'], {
        example: 'open',
        description: 'A mode of the project affecting what actions are possible in this project',
        default: undefined,
      }),
    ),
    defaultStickiness: t.Optional(
      t.String({
        example: 'userId',
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
      }),
    ),
    environments: t.Optional(
      t.Array(t.String(), {
        example: ['production', 'staging'],
        description: 'The environments enabled for the project.',
      }),
    ),
    changeRequestEnvironments: t.Optional(
      t.Array(
        t.Object({
          name: t.String({
            example: 'production',
            description:
              'The name of the environment this change request configuration applies to.',
          }),
          requiredApprovals: t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 3,
            description:
              'The number of approvals required for a change request to be fully approved and ready to applied in this environment. If no value is provided, it will be set to the default number, which is 1. The value must be greater than or equal to 1.',
            default: 1,
          }),
        }),
        { description: 'The list of environments that have change requests enabled.' },
      ),
    ),
  },
  { additionalProperties: false, description: 'Details about the newly created project.' },
)

export const ProjectRoleSchemaSchema = t.Object(
  {
    project: t.String({
      example: 'project-a',
      description: 'The id of the project user and group count are counted for.',
    }),
    role: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3,
        description: 'Id of the role the user and group count are counted for.',
      }),
    ),
    userCount: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description: 'Number of users mapped to this project.',
      }),
    ),
    serviceAccountCount: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description: 'Number of service accounts mapped to this project.',
      }),
    ),
    groupCount: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 1,
        description: 'Number of groups mapped to this project.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'An overview of how many users and groups are mapped to the specified project with the specified role.',
  },
)

export const ProjectRoleUsageSchemaSchema = t.Object(
  {
    projects: t.Optional(
      t.Array(ProjectRoleSchemaSchema, {
        description:
          'A collection of projects with counts of users and groups mapped to them with specified roles.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A collection of projects with counts of users and groups mapped to them with specified roles.',
  },
)

export const RoleWithPermissionsSchemaSchema = t.Object(
  {
    id: t.Number({ example: 9, description: 'The role id' }),
    type: t.String({
      example: 'root',
      description:
        'A role can either be a global `root` role, or a `project` role or a `custom` project role or a custom global `root-custom` role',
    }),
    name: t.String({ example: 'Editor', description: 'The name of the role' }),
    description: t.Optional(
      t.String({
        example:
          'Users with the editor role have access to most features in Unleash but can not manage users and roles in the global scope. Editors will be added as project owners when creating projects and get superuser rights within the context of these projects. Users with the editor role will also get access to most permissions on the default project by default.',
        description: "A more detailed description of the role and what use it's intended for",
      }),
    ),
    permissions: t.Array(AdminPermissionSchemaSchema, {
      description: 'A list of permissions assigned to this role',
    }),
  },
  {
    additionalProperties: false,
    description:
      'A read model for the role and permissions to allow Unleash to decide what actions a role holder is allowed to perform',
  },
)

export const RoleWithVersionSchemaSchema = t.Object(
  {
    version: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: 'The version of this schema',
    }),
    roles: RoleSchemaSchema,
  },
  {
    additionalProperties: false,
    description: 'A single user role received after creation or update of a role',
  },
)

export const RolesWithVersionSchemaSchema = t.Object(
  {
    version: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: 'The version of this schema',
    }),
    roles: t.Array(RoleSchemaSchema, { description: 'A list of roles' }),
  },
  { additionalProperties: false, description: 'A collection of user roles' },
)

export const SamlSettingsSchemaSchema = t.Union(
  [
    t.Object({
      enabled: t.Optional(
        t.Literal(true, {
          example: true,
          description: 'Whether to enable or disable SAML 2.0 for this instance',
        }),
      ),
      entityId: t.String({
        example: 'http://localhost:8080/auth/realms/master',
        description: 'The SAML 2.0 entity ID',
      }),
      signOnUrl: t.String({
        example: 'http://localhost:8080/auth/realms/master/protocol/saml',
        description: 'Which URL to use for Single Sign On',
      }),
      certificate: t.String({
        example:
          'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
        description: 'The X509 certificate used to validate requests',
      }),
      signOutUrl: t.Optional(
        t.String({
          example: 'http://localhost:8080/auth/realms/master/protocol/saml',
          description: 'Which URL to use for Single Sign Out',
        }),
      ),
      spCertificate: t.Optional(
        t.String({
          example:
            'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
          description: 'Signing certificate for sign out requests',
        }),
      ),
      autoCreate: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
        }),
      ),
      emailDomains: t.Optional(
        t.String({
          example: 'getunleash.io,unleash-hosted.com',
          description:
            'A comma separated list of email domains that Unleash will auto create user accounts for.',
        }),
      ),
      defaultRootRole: t.Optional(
        t.UnionEnum(['Viewer', 'Editor', 'Admin'], {
          example: 'Editor',
          description: 'Assign this root role to auto created users',
          default: undefined,
        }),
      ),
      defaultRootRoleId: t.Optional(
        t.Number({
          example: 2,
          description:
            'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
        }),
      ),
      enableGroupSyncing: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
        }),
      ),
      groupJsonPath: t.Optional(
        t.String({
          example: 'groups',
          description:
            'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
        }),
      ),
    }),
    t.Object({
      enabled: t.Optional(
        t.Literal(false, {
          example: false,
          description: 'Whether to enable or disable SAML 2.0 for this instance',
        }),
      ),
      entityId: t.Optional(
        t.String({
          example: 'http://localhost:8080/auth/realms/master',
          description: 'The SAML 2.0 entity ID',
        }),
      ),
      signOnUrl: t.Optional(
        t.String({
          example: 'http://localhost:8080/auth/realms/master/protocol/saml',
          description: 'Which URL to use for Single Sign On',
        }),
      ),
      certificate: t.Optional(
        t.String({
          example:
            'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
          description: 'The X509 certificate used to validate requests',
        }),
      ),
      signOutUrl: t.Optional(
        t.String({
          example: 'http://localhost:8080/auth/realms/master/protocol/saml',
          description: 'Which URL to use for Single Sign Out',
        }),
      ),
      spCertificate: t.Optional(
        t.String({
          example:
            'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
          description: 'Signing certificate for sign out requests',
        }),
      ),
      autoCreate: t.Optional(
        t.Boolean({
          example: true,
          description:
            'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
        }),
      ),
      emailDomains: t.Optional(
        t.String({
          example: 'getunleash.io,unleash-hosted.com',
          description:
            'A comma separated list of email domains that Unleash will auto create user accounts for.',
        }),
      ),
      defaultRootRole: t.Optional(
        t.UnionEnum(['Viewer', 'Editor', 'Admin'], {
          example: 'Editor',
          description: 'Assign this root role to auto created users',
          default: undefined,
        }),
      ),
      defaultRootRoleId: t.Optional(
        t.Number({
          example: 2,
          description:
            'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
        }),
      ),
      enableGroupSyncing: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
        }),
      ),
      groupJsonPath: t.Optional(
        t.String({
          example: 'groups',
          description:
            'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
        }),
      ),
    }),
  ],
  { description: 'Settings used to authenticate via SAML' },
)

export const UpdateMilestoneStrategySchemaSchema = t.Object(
  {
    sortOrder: t.Optional(
      t.Number({
        description: 'The order of the strategy in the list in feature environment configuration',
      }),
    ),
    constraints: t.Optional(
      t.Array(ConstraintSchemaSchema, {
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      }),
    ),
    title: t.Optional(
      t.Union([
        t.String({
          example: 'Gradual Rollout 25-Prod',
          description: 'A descriptive title for the strategy',
        }),
        t.Null(),
      ]),
    ),
    disabled: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'A toggle to disable the strategy. defaults to true. Disabled strategies are not evaluated or returned to the SDKs',
        }),
        t.Null(),
      ]),
    ),
    variants: t.Optional(
      t.Array(StrategyVariantSchemaSchema, { description: 'Strategy level variants' }),
    ),
    segments: t.Optional(
      t.Array(t.Number(), {
        example: [1, 2],
        description: 'A list of segment ids attached to the strategy',
      }),
    ),
    parameters: t.Optional(ParametersSchemaSchema),
  },
  { description: 'Update a milestone strategy configuration for a feature flag' },
)

export const CreateSafeguardSchemaSchema = t.Object(
  {
    impactMetric: t.Object(
      {
        metricName: t.String({
          example: 'unleash_counter_feature_toggle_usage_total',
          description:
            'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
        }),
        timeRange: t.UnionEnum(['hour', 'day', 'week', 'month'], {
          example: 'day',
          description: 'The time range for the metric data.',
          default: undefined,
        }),
        aggregationMode: t.UnionEnum(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50'], {
          example: 'rps',
          description: 'The aggregation mode for the metric data.',
          default: undefined,
        }),
        labelSelectors: t.Record(t.String(), t.Array(t.String()), {
          example: { environment: ['development'], project: ['default'] },
          description: 'The selected labels and their values for filtering the metric data.',
        }),
        source: t.Optional(
          t.UnionEnum(['internal', 'external'], {
            example: 'internal',
            description:
              'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
            default: undefined,
          }),
        ),
      },
      { description: 'Metric configuration that should be evaluated for the safeguard.' },
    ),
    triggerCondition: SafeguardTriggerConditionSchemaSchema,
  },
  {
    additionalProperties: false,
    description: 'Request body to create a safeguard with metric-based alert condition.',
  },
)

export const ChangeRequestCreateSchemaSchema = t.Union(
  [
    t.Object({
      action: t.Literal('updateSegment', { description: 'The name of this action.' }),
      payload: UpsertSegmentSchemaSchema,
    }),
    t.Object({
      action: t.Literal('deleteSegment', { description: 'The name of this action.' }),
      payload: t.Object(
        {
          id: t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'The ID of the segment to delete.',
          }),
        },
        { description: 'Required data to delete a segment.' },
      ),
    }),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('updateEnabled', { description: 'The name of this action.' }),
        payload: t.Object({
          enabled: t.Boolean({ example: true, description: 'The new state of the feature.' }),
          shouldActivateDisabledStrategies: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
            }),
          ),
        }),
      },
      { description: 'Update the enabled state for a feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('addStrategy', { description: 'The name of this action.' }),
        payload: CreateFeatureStrategySchemaSchema,
      },
      { description: 'Add a strategy to the feature' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('updateMilestoneStrategy', { description: 'The name of this action.' }),
        payload: UpdateMilestoneStrategySchemaSchema,
      },
      { description: 'Update a milestone strategy belonging to this feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('updateStrategy', { description: 'The name of this action.' }),
        payload: UpdateFeatureStrategySchemaSchema,
      },
      { description: 'Update a strategy belonging to this feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteStrategy', { description: 'The name of this action.' }),
        payload: t.Object({
          id: t.String({
            example: '0103487d-8788-4cda-af59-0a68642dbc5a',
            description: 'The ID of the strategy to update.',
          }),
        }),
      },
      { description: 'Delete a strategy from this feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('archiveFeature', { description: 'The name of this action.' }),
      },
      { description: 'Archive a feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('patchVariant', { description: 'The name of this action.' }),
        payload: t.Object({ variants: t.Array(VariantSchemaSchema) }),
      },
      { description: 'Update variants for this feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('reorderStrategy', { description: 'The name of this action.' }),
        payload: SetStrategySortOrderSchemaSchema,
      },
      { description: 'Reorder strategies for this feature' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('addDependency', { description: 'The name of this action.' }),
        payload: CreateDependentFeatureSchemaSchema,
      },
      { description: 'Add a parent feature dependency.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteDependency', { description: 'The name of this action.' }),
      },
      { description: 'Remove a parent feature dependency or all dependencies if no payload.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('addReleasePlan', { description: 'The name of this action.' }),
        payload: ReleasePlanTemplateIdSchemaSchema,
      },
      { description: 'Add a release plan to this feature environment.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('startMilestone', { description: 'The name of this action.' }),
        payload: t.Object(
          {
            milestoneId: t.String({
              example: '01JB9GGTGQYEQ9D40R17T3YVW3',
              description: 'The ID of the milestone to start. This ID is an ulid',
            }),
            planId: t.String({
              example: '01JB9GGTGQYEQ9D40R17T3YVW3',
              description: 'The ID of the release plan. This ID is an ulid',
            }),
          },
          { description: 'The ID of the release plan and which of its milestones to start.' },
        ),
      },
      { description: 'Start milestone of feature environment release plan.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteReleasePlan', { description: 'The name of this action.' }),
        payload: t.Object(
          {
            planId: t.String({
              example: '01JB9GGTGQYEQ9D40R17T3YVW3',
              description: 'The Id of the release plan. This id is an ulid',
            }),
          },
          { description: 'The Id of the release plan to remove.' },
        ),
      },
      { description: 'Remove a release plan from feature environment.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('changeMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: t.Object({
          sourceMilestone: t.String({
            example: '01K7NXD655W7R89659K58RE07A',
            description: 'The ID of the source milestone',
          }),
          targetMilestone: t.String({
            example: '11K7NXD655W7R89659K58RE07B',
            description: 'The ID of the target milestone',
          }),
          transitionCondition: TransitionConditionSchemaSchema,
        }),
      },
      { description: 'Create or update milestone progression from one milestone to another.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: t.Object({
          sourceMilestone: t.String({
            example: '01K7NXD655W7R89659K58RE07A',
            description: 'The ID of the source milestone with progression to delete.',
          }),
        }),
      },
      { description: 'Delete milestone progression.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('resumeMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: t.Object({
          planId: t.String({
            example: '01JB9GGTGQYEQ9D40R17T3YVW3',
            description: "The release plan's unique identifier (ULID format)",
          }),
        }),
      },
      { description: 'Resume paused milestone progressions for a release plan.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('changeReleasePlanSafeguard', {
          description: 'The name of this action.',
        }),
        payload: t.Object({
          planId: t.String({
            example: '01JB9GGTGQYEQ9D40R17T3YVW3',
            description: 'The ID of the release plan. This ID is an ulid',
          }),
          safeguard: CreateSafeguardSchemaSchema,
        }),
      },
      { description: 'Create or update a safeguard for a release plan.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteReleasePlanSafeguard', {
          description: 'The name of this action.',
        }),
        payload: t.Object({
          planId: t.String({
            example: '01JB9GGTGQYEQ9D40R17T3YVW3',
            description: 'The ID of the release plan. This ID is an ulid',
          }),
          safeguardId: t.String({
            example: '01K7NXD655W7R89659K58RE07A',
            description: 'The ID of the safeguard to delete.',
          }),
        }),
      },
      { description: 'Delete a safeguard from a release plan.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('changeFeatureEnvSafeguard', { description: 'The name of this action.' }),
        payload: t.Object({ safeguard: CreateSafeguardSchemaSchema }),
      },
      { description: 'Create or update a safeguard for a feature environment.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteFeatureEnvSafeguard', { description: 'The name of this action.' }),
        payload: t.Object({
          safeguardId: t.String({
            example: '01K7NXD655W7R89659K58RE07A',
            description: 'The ID of the safeguard to delete.',
          }),
        }),
      },
      { description: 'Delete a safeguard from a feature environment.' },
    ),
  ],
  {
    description:
      'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single feature or segment change.',
  },
)

export const ChangeRequestOneOrManyCreateSchemaSchema = t.Union(
  [
    t.Object({
      action: t.Literal('updateSegment', { description: 'The name of this action.' }),
      payload: UpsertSegmentSchemaSchema,
    }),
    t.Object({
      action: t.Literal('deleteSegment', { description: 'The name of this action.' }),
      payload: t.Object(
        {
          id: t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'The ID of the segment to delete.',
          }),
        },
        { description: 'Required data to delete a segment.' },
      ),
    }),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('updateEnabled', { description: 'The name of this action.' }),
        payload: t.Object({
          enabled: t.Boolean({ example: true, description: 'The new state of the feature.' }),
          shouldActivateDisabledStrategies: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
            }),
          ),
        }),
      },
      { description: 'Update the enabled state for a feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('addStrategy', { description: 'The name of this action.' }),
        payload: CreateFeatureStrategySchemaSchema,
      },
      { description: 'Add a strategy to the feature' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('updateMilestoneStrategy', { description: 'The name of this action.' }),
        payload: UpdateMilestoneStrategySchemaSchema,
      },
      { description: 'Update a milestone strategy belonging to this feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('updateStrategy', { description: 'The name of this action.' }),
        payload: UpdateFeatureStrategySchemaSchema,
      },
      { description: 'Update a strategy belonging to this feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteStrategy', { description: 'The name of this action.' }),
        payload: t.Object({
          id: t.String({
            example: '0103487d-8788-4cda-af59-0a68642dbc5a',
            description: 'The ID of the strategy to update.',
          }),
        }),
      },
      { description: 'Delete a strategy from this feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('archiveFeature', { description: 'The name of this action.' }),
      },
      { description: 'Archive a feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('patchVariant', { description: 'The name of this action.' }),
        payload: t.Object({ variants: t.Array(VariantSchemaSchema) }),
      },
      { description: 'Update variants for this feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('reorderStrategy', { description: 'The name of this action.' }),
        payload: SetStrategySortOrderSchemaSchema,
      },
      { description: 'Reorder strategies for this feature' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('addDependency', { description: 'The name of this action.' }),
        payload: CreateDependentFeatureSchemaSchema,
      },
      { description: 'Add a parent feature dependency.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteDependency', { description: 'The name of this action.' }),
      },
      { description: 'Remove a parent feature dependency or all dependencies if no payload.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('addReleasePlan', { description: 'The name of this action.' }),
        payload: ReleasePlanTemplateIdSchemaSchema,
      },
      { description: 'Add a release plan to this feature environment.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('startMilestone', { description: 'The name of this action.' }),
        payload: t.Object(
          {
            milestoneId: t.String({
              example: '01JB9GGTGQYEQ9D40R17T3YVW3',
              description: 'The ID of the milestone to start. This ID is an ulid',
            }),
            planId: t.String({
              example: '01JB9GGTGQYEQ9D40R17T3YVW3',
              description: 'The ID of the release plan. This ID is an ulid',
            }),
          },
          { description: 'The ID of the release plan and which of its milestones to start.' },
        ),
      },
      { description: 'Start milestone of feature environment release plan.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteReleasePlan', { description: 'The name of this action.' }),
        payload: t.Object(
          {
            planId: t.String({
              example: '01JB9GGTGQYEQ9D40R17T3YVW3',
              description: 'The Id of the release plan. This id is an ulid',
            }),
          },
          { description: 'The Id of the release plan to remove.' },
        ),
      },
      { description: 'Remove a release plan from feature environment.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('changeMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: t.Object({
          sourceMilestone: t.String({
            example: '01K7NXD655W7R89659K58RE07A',
            description: 'The ID of the source milestone',
          }),
          targetMilestone: t.String({
            example: '11K7NXD655W7R89659K58RE07B',
            description: 'The ID of the target milestone',
          }),
          transitionCondition: TransitionConditionSchemaSchema,
        }),
      },
      { description: 'Create or update milestone progression from one milestone to another.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: t.Object({
          sourceMilestone: t.String({
            example: '01K7NXD655W7R89659K58RE07A',
            description: 'The ID of the source milestone with progression to delete.',
          }),
        }),
      },
      { description: 'Delete milestone progression.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('resumeMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: t.Object({
          planId: t.String({
            example: '01JB9GGTGQYEQ9D40R17T3YVW3',
            description: "The release plan's unique identifier (ULID format)",
          }),
        }),
      },
      { description: 'Resume paused milestone progressions for a release plan.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('changeReleasePlanSafeguard', {
          description: 'The name of this action.',
        }),
        payload: t.Object({
          planId: t.String({
            example: '01JB9GGTGQYEQ9D40R17T3YVW3',
            description: 'The ID of the release plan. This ID is an ulid',
          }),
          safeguard: CreateSafeguardSchemaSchema,
        }),
      },
      { description: 'Create or update a safeguard for a release plan.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteReleasePlanSafeguard', {
          description: 'The name of this action.',
        }),
        payload: t.Object({
          planId: t.String({
            example: '01JB9GGTGQYEQ9D40R17T3YVW3',
            description: 'The ID of the release plan. This ID is an ulid',
          }),
          safeguardId: t.String({
            example: '01K7NXD655W7R89659K58RE07A',
            description: 'The ID of the safeguard to delete.',
          }),
        }),
      },
      { description: 'Delete a safeguard from a release plan.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('changeFeatureEnvSafeguard', { description: 'The name of this action.' }),
        payload: t.Object({ safeguard: CreateSafeguardSchemaSchema }),
      },
      { description: 'Create or update a safeguard for a feature environment.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteFeatureEnvSafeguard', { description: 'The name of this action.' }),
        payload: t.Object({
          safeguardId: t.String({
            example: '01K7NXD655W7R89659K58RE07A',
            description: 'The ID of the safeguard to delete.',
          }),
        }),
      },
      { description: 'Delete a safeguard from a feature environment.' },
    ),
    t.Array(ChangeRequestCreateSchemaSchema),
  ],
  { description: 'Either a single change or a list of changes to create a change request from.' },
)

export const ChangeRequestChangeSchemaSchema = t.Object(
  {
    id: t.Number({ example: 33, description: 'The ID of this change.' }),
    action: t.String({
      example: 'updateStrategy',
      description: 'The kind of action that the change contains information about.',
    }),
    conflict: t.Optional(
      t.String({
        example: 'Strategy has been deleted',
        description:
          'A description of the conflict caused by this change. Only present if there are any conflicts.',
      }),
    ),
    payload: t.Optional(
      t.Union(
        [t.String(), t.Boolean(), t.Object({}), t.Number(), SetStrategySortOrderSchemaSchema],
        { description: 'The data required to perform this action.' },
      ),
    ),
    createdBy: t.Optional(
      t.Object(
        {
          username: t.Optional(
            t.Union([t.String({ description: "The user's username." }), t.Null()]),
          ),
          imageUrl: t.Optional(
            t.Union([
              t.String({
                format: 'uri',
                description: "The URL where the user's image can be found.",
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'The user who created this change.' },
      ),
    ),
    createdAt: t.Optional(
      t.Date({
        example: '2023-07-31T13:22:03+02:00',
        description: 'When this change was suggested',
      }),
    ),
    scheduleConflicts: t.Optional(
      t.Object(
        {
          changeRequests: t.Array(
            t.Object({
              id: t.Number({ description: 'The ID of the change request.' }),
              title: t.Optional(
                t.String({
                  description:
                    'The title of the change request, if any. Only present if there is a title.',
                }),
              ),
            }),
            {
              description:
                'The list of scheduled change requests that would cause conflict with this change.',
            },
          ),
        },
        {
          description:
            'Information about scheduled change requests that would casue conflicts with this change if applied.',
        },
      ),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A change request change, containing info about the type of change and the specific changes.',
  },
)

export const ChangeRequestDefaultChangeSchemaSchema = t.Object(
  {
    action: t.String({ example: 'addStrategy', description: 'The kind of action this is.' }),
    payload: t.Object(
      {},
      {
        example: {
          name: 'flexibleRollout',
          title: '',
          disabled: false,
          segments: [],
          parameters: { groupId: 'my-feature', rollout: '100', stickiness: 'default' },
          constraints: [
            {
              values: ['ux'],
              inverted: false,
              operator: 'STR_CONTAINS',
              contextName: 'userId',
              caseInsensitive: false,
            },
          ],
        },
        description: 'The necessary data to perform this change.',
      },
    ),
  },
  {
    additionalProperties: false,
    description:
      'A description of a default change that will be applied with the change request to prevent invalid states.\n\nDefault changes are changes that are applied in addition to explicit user-specified changes when a change request is applied. Any default changes are applied in the background and are not a real part of the change request.',
  },
)

export const ChangeRequestFeatureSchemaSchema = t.Object(
  {
    name: t.String({ example: 'my-feature', description: 'The name of the feature' }),
    conflict: t.Optional(
      t.String({
        example: 'Feature has been archived',
        description:
          'A string describing the conflicts related to this change. Only present if there are any conflicts on the feature level.',
      }),
    ),
    changes: t.Array(ChangeRequestChangeSchemaSchema, {
      description:
        'List of changes inside change request. This list may be empty when listing all change requests for a project.',
    }),
    defaultChange: t.Optional(ChangeRequestDefaultChangeSchemaSchema),
  },
  { additionalProperties: false, description: 'A feature and all its suggested changes.' },
)

export const ChangeRequestCreateFeatureSchemaSchema = t.Union(
  [
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('updateEnabled', { description: 'The name of this action.' }),
        payload: t.Object({
          enabled: t.Boolean({ example: true, description: 'The new state of the feature.' }),
          shouldActivateDisabledStrategies: t.Optional(
            t.Boolean({
              example: true,
              description:
                'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
            }),
          ),
        }),
      },
      { description: 'Update the enabled state for a feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('addStrategy', { description: 'The name of this action.' }),
        payload: CreateFeatureStrategySchemaSchema,
      },
      { description: 'Add a strategy to the feature' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('updateMilestoneStrategy', { description: 'The name of this action.' }),
        payload: UpdateMilestoneStrategySchemaSchema,
      },
      { description: 'Update a milestone strategy belonging to this feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('updateStrategy', { description: 'The name of this action.' }),
        payload: UpdateFeatureStrategySchemaSchema,
      },
      { description: 'Update a strategy belonging to this feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteStrategy', { description: 'The name of this action.' }),
        payload: t.Object({
          id: t.String({
            example: '0103487d-8788-4cda-af59-0a68642dbc5a',
            description: 'The ID of the strategy to update.',
          }),
        }),
      },
      { description: 'Delete a strategy from this feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('archiveFeature', { description: 'The name of this action.' }),
      },
      { description: 'Archive a feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('patchVariant', { description: 'The name of this action.' }),
        payload: t.Object({ variants: t.Array(VariantSchemaSchema) }),
      },
      { description: 'Update variants for this feature.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('reorderStrategy', { description: 'The name of this action.' }),
        payload: SetStrategySortOrderSchemaSchema,
      },
      { description: 'Reorder strategies for this feature' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('addDependency', { description: 'The name of this action.' }),
        payload: CreateDependentFeatureSchemaSchema,
      },
      { description: 'Add a parent feature dependency.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteDependency', { description: 'The name of this action.' }),
      },
      { description: 'Remove a parent feature dependency or all dependencies if no payload.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('addReleasePlan', { description: 'The name of this action.' }),
        payload: ReleasePlanTemplateIdSchemaSchema,
      },
      { description: 'Add a release plan to this feature environment.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('startMilestone', { description: 'The name of this action.' }),
        payload: t.Object(
          {
            milestoneId: t.String({
              example: '01JB9GGTGQYEQ9D40R17T3YVW3',
              description: 'The ID of the milestone to start. This ID is an ulid',
            }),
            planId: t.String({
              example: '01JB9GGTGQYEQ9D40R17T3YVW3',
              description: 'The ID of the release plan. This ID is an ulid',
            }),
          },
          { description: 'The ID of the release plan and which of its milestones to start.' },
        ),
      },
      { description: 'Start milestone of feature environment release plan.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteReleasePlan', { description: 'The name of this action.' }),
        payload: t.Object(
          {
            planId: t.String({
              example: '01JB9GGTGQYEQ9D40R17T3YVW3',
              description: 'The Id of the release plan. This id is an ulid',
            }),
          },
          { description: 'The Id of the release plan to remove.' },
        ),
      },
      { description: 'Remove a release plan from feature environment.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('changeMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: t.Object({
          sourceMilestone: t.String({
            example: '01K7NXD655W7R89659K58RE07A',
            description: 'The ID of the source milestone',
          }),
          targetMilestone: t.String({
            example: '11K7NXD655W7R89659K58RE07B',
            description: 'The ID of the target milestone',
          }),
          transitionCondition: TransitionConditionSchemaSchema,
        }),
      },
      { description: 'Create or update milestone progression from one milestone to another.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: t.Object({
          sourceMilestone: t.String({
            example: '01K7NXD655W7R89659K58RE07A',
            description: 'The ID of the source milestone with progression to delete.',
          }),
        }),
      },
      { description: 'Delete milestone progression.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('resumeMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: t.Object({
          planId: t.String({
            example: '01JB9GGTGQYEQ9D40R17T3YVW3',
            description: "The release plan's unique identifier (ULID format)",
          }),
        }),
      },
      { description: 'Resume paused milestone progressions for a release plan.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('changeReleasePlanSafeguard', {
          description: 'The name of this action.',
        }),
        payload: t.Object({
          planId: t.String({
            example: '01JB9GGTGQYEQ9D40R17T3YVW3',
            description: 'The ID of the release plan. This ID is an ulid',
          }),
          safeguard: CreateSafeguardSchemaSchema,
        }),
      },
      { description: 'Create or update a safeguard for a release plan.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteReleasePlanSafeguard', {
          description: 'The name of this action.',
        }),
        payload: t.Object({
          planId: t.String({
            example: '01JB9GGTGQYEQ9D40R17T3YVW3',
            description: 'The ID of the release plan. This ID is an ulid',
          }),
          safeguardId: t.String({
            example: '01K7NXD655W7R89659K58RE07A',
            description: 'The ID of the safeguard to delete.',
          }),
        }),
      },
      { description: 'Delete a safeguard from a release plan.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('changeFeatureEnvSafeguard', { description: 'The name of this action.' }),
        payload: t.Object({ safeguard: CreateSafeguardSchemaSchema }),
      },
      { description: 'Create or update a safeguard for a feature environment.' },
    ),
    t.Object(
      {
        feature: t.String({
          example: 'my-best-feature',
          description: 'The name of the feature that this change applies to.',
        }),
        action: t.Literal('deleteFeatureEnvSafeguard', { description: 'The name of this action.' }),
        payload: t.Object({
          safeguardId: t.String({
            example: '01K7NXD655W7R89659K58RE07A',
            description: 'The ID of the safeguard to delete.',
          }),
        }),
      },
      { description: 'Delete a safeguard from a feature environment.' },
    ),
  ],
  {
    description:
      'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single feature change.',
  },
)

export const ChangeRequestCreateSegmentSchemaSchema = t.Union(
  [
    t.Object({
      action: t.Literal('updateSegment', { description: 'The name of this action.' }),
      payload: UpsertSegmentSchemaSchema,
    }),
    t.Object({
      action: t.Literal('deleteSegment', { description: 'The name of this action.' }),
      payload: t.Object(
        {
          id: t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'The ID of the segment to delete.',
          }),
        },
        { description: 'Required data to delete a segment.' },
      ),
    }),
  ],
  {
    description:
      'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single segment change.',
  },
)

export const ChangeRequestApprovalSchemaSchema = t.Object(
  {
    createdBy: t.Object(
      {
        id: t.Optional(
          t.Number({ example: 33, description: 'The ID of the user who gave this approval.' }),
        ),
        username: t.Optional(
          t.String({ example: 'unleash-user', description: "The approving user's username." }),
        ),
        imageUrl: t.Optional(
          t.String({ format: 'uri', description: "The URL where the user's image can be found." }),
        ),
      },
      { description: 'Information about the user who gave this approval.' },
    ),
    createdAt: t.Date({
      example: '2022-12-12T12:13:24.218Z',
      description: 'When the approval was given.',
    }),
  },
  {
    additionalProperties: false,
    description:
      'Information about a [change request](https://docs.getunleash.io/concepts/change-requests) approval.',
  },
)

export const ChangeRequestEnvironmentConfigSchemaSchema = t.Object(
  {
    environment: t.String({
      example: 'my-dev-environment',
      description: 'The environment that this configuration applies to.',
    }),
    type: t.String({
      example: 'development',
      description:
        'The [type of the environment](https://docs.getunleash.io/concepts/environments#environment-types) listed in `environment`.',
    }),
    changeRequestEnabled: t.Boolean({
      example: true,
      description: '`true` if this environment has change requests enabled, otherwise `false`.',
    }),
    requiredApprovals: t.Union([
      t.Number({
        example: 2,
        description:
          'The number of approvals that are required for a change request to be fully approved and ready to be applied in this environment.',
      }),
      t.Null(),
    ]),
  },
  {
    additionalProperties: false,
    description:
      'The [change request](https://docs.getunleash.io/concepts/change-requests) configuration for a specific environment.',
  },
)

export const ChangeRequestConfigSchemaSchema = t.Array(ChangeRequestEnvironmentConfigSchemaSchema, {
  description:
    'A list of environment-specific [change request](https://docs.getunleash.io/concepts/change-requests) configurations.',
})

export const ChangeRequestAddCommentSchemaSchema = t.Object(
  { text: t.String({ example: 'This is a comment', description: 'The content of the comment.' }) },
  {
    additionalProperties: false,
    description:
      'Data used to add a comment to a [change request](https://docs.getunleash.io/concepts/change-requests).',
  },
)

export const ChangeRequestCommentSchemaSchema = t.Object(
  {
    id: t.Optional(
      t.Number({ example: 33, description: "The comment's ID. Unique per change request." }),
    ),
    text: t.String({ example: 'This is a comment', description: 'The content of the comment.' }),
    createdBy: t.Object(
      {
        username: t.Optional(
          t.Union([
            t.String({ example: 'unleash-user', description: "The user's username." }),
            t.Null(),
          ]),
        ),
        imageUrl: t.Optional(
          t.Union([
            t.String({
              format: 'uri',
              description: "The URL where the user's image can be found.",
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'Information about the user who posted the comment' },
    ),
    createdAt: t.Date({
      example: '2022-12-12T12:13:24.218Z',
      description: 'When the comment was made.',
    }),
  },
  {
    additionalProperties: false,
    description:
      'A comment belonging to a [change request](https://docs.getunleash.io/concepts/change-requests).',
  },
)

export const UpdateChangeRequestEnvironmentConfigSchemaSchema = t.Object(
  {
    changeRequestsEnabled: t.Boolean({
      description: '`true` if change requests should be enabled, otherwise `false`.',
    }),
    requiredApprovals: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 3,
        description:
          'The number of approvals required before a change request can be applied in this environment.',
      }),
    ),
  },
  { description: 'Data used to update change request in an environment' },
)

export const ChangeRequestSegmentChangeSchemaSchema = t.Object(
  {
    id: t.Number({ example: 33, description: 'The ID of this change.' }),
    action: t.String({
      example: 'updateStrategy',
      description: 'The kind of action that the change contains information about.',
    }),
    conflict: t.Optional(
      t.String({
        example: 'Strategy has been deleted',
        description:
          'A description of the conflict caused by this change. Only present if there are any conflicts.',
      }),
    ),
    payload: t.Union(
      [t.String(), t.Boolean(), t.Object({}), t.Number(), SetStrategySortOrderSchemaSchema],
      { description: 'The data required to perform this action.' },
    ),
    createdBy: t.Optional(
      t.Object(
        {
          username: t.Optional(
            t.Union([t.String({ description: "The user's username." }), t.Null()]),
          ),
          imageUrl: t.Optional(
            t.Union([
              t.String({
                format: 'uri',
                description: "The URL where the user's image can be found.",
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'The user who created this change.' },
      ),
    ),
    createdAt: t.Optional(
      t.Date({
        example: '2023-07-31T13:22:03+02:00',
        description: 'When this change was suggested',
      }),
    ),
    scheduleConflicts: t.Optional(
      t.Object(
        {
          changeRequests: t.Array(
            t.Object({
              id: t.Number({ description: 'The ID of the change request.' }),
              title: t.Optional(
                t.String({
                  description:
                    'The title of the change request, if any. Only present if there is a title.',
                }),
              ),
            }),
            {
              description:
                'The list of scheduled change requests that would cause conflict with this change.',
            },
          ),
        },
        {
          description:
            'Information about scheduled change requests that would casue conflicts with this change if applied.',
        },
      ),
    ),
    name: t.String({ example: 'beta-users', description: 'The current name of the segment' }),
  },
  {
    additionalProperties: false,
    description:
      'A change request segment change, containing info about the type of segment change and the specific changes.',
  },
)

export const ChangeRequestSetApproversSchemaSchema = t.Object(
  {
    reviewers: t.Array(
      t.Number({ example: 1, description: 'The ids of users to request approval from.' }),
      {
        description:
          'An array of user ids to request approval from. This will replace the current approvers.',
      },
    ),
  },
  {
    description:
      "Data used to update a [change request](https://docs.getunleash.io/concepts/change-requests)'s requested approvers.",
  },
)

export const ChangeRequestScheduleSchemaSchema = t.Union(
  [
    t.Object(
      {
        scheduledAt: t.Date({
          example: '2023-07-31T13:33:02Z',
          description: 'When this change request will be applied.',
        }),
        status: t.Literal('pending', {
          example: 'pending',
          description: 'The status of the schedule.',
        }),
      },
      { additionalProperties: false, description: 'A pending schedule for a change request.' },
    ),
    t.Object(
      {
        scheduledAt: t.Date({
          example: '2023-07-31T13:33:02Z',
          description: 'When Unleash last attempted to apply this change request.',
        }),
        status: t.Literal('failed', {
          example: 'failed',
          description: 'The status of the schedule.',
        }),
        reason: t.String({
          example: 'conflicts',
          description: 'The reason the scheduled failed to apply.',
        }),
        failureReason: t.Optional(
          t.Union([
            t.String({
              example: 'conflicts',
              description:
                'The reason the scheduled failed to apply. Deprecated in favor of the `reason` property.',
              deprecated: true,
            }),
            t.Null(),
          ]),
        ),
      },
      { additionalProperties: false, description: 'A failed schedule for a change request.' },
    ),
    t.Object(
      {
        scheduledAt: t.Date({
          example: '2023-07-31T13:33:02Z',
          description:
            'When Unleash would have attempted to apply this change request if the schedule was not suspended.',
        }),
        status: t.Literal('suspended', {
          example: 'suspended',
          description: 'The status of the schedule.',
        }),
        reason: t.String({
          example:
            'The user who scheduled this change request (user id: 123) has been deleted from this Unleash instance.',
          description: 'Why the schedule was suspended.',
        }),
      },
      { additionalProperties: false, description: 'A suspended schedule for a change request.' },
    ),
  ],
  {
    description:
      "A schedule for a change request's application. The schedule can either be pending, failed, or suspended. The schedule will always contain the state of the schedule and the last scheduled time, but other data varies between the different states.",
  },
)

export const ChangeRequestSchemaSchema = t.Union(
  [
    t.Object(
      {
        id: t.Number({ example: 3, description: "This change requests's ID." }),
        title: t.Optional(
          t.String({
            example: 'Increasing gradual rollout',
            description: "A title describing the change request's content.",
          }),
        ),
        environment: t.String({
          example: 'development',
          description: 'The environment in which the changes should be applied.',
        }),
        minApprovals: t.Number({
          example: 2,
          description:
            'The minimum number of approvals required before this change request can be applied.',
        }),
        project: t.String({
          example: 'unleash-project',
          description: 'The project this change request belongs to.',
        }),
        features: t.Array(ChangeRequestFeatureSchemaSchema, {
          description: 'The list of features and their changes that relate to this change request.',
        }),
        segments: t.Array(ChangeRequestSegmentChangeSchemaSchema, {
          description: 'The list of segments and their changes that relate to this change request.',
        }),
        approvals: t.Optional(
          t.Array(ChangeRequestApprovalSchemaSchema, {
            description: 'A list of approvals that this change request has received.',
          }),
        ),
        rejections: t.Optional(
          t.Array(ChangeRequestApprovalSchemaSchema, {
            description: 'A list of rejections that this change request has received. ',
          }),
        ),
        comments: t.Optional(
          t.Array(ChangeRequestCommentSchemaSchema, {
            description: 'All comments that have been made on this change request.',
          }),
        ),
        createdBy: t.Object(
          {
            username: t.Optional(t.Union([t.String({ example: 'Hunter' }), t.Null()])),
            imageUrl: t.Optional(
              t.Union([
                t.String({ format: 'uri', description: "The URL of the user's profile image." }),
                t.Null(),
              ]),
            ),
          },
          { description: 'The user who created this change request.' },
        ),
        createdAt: t.Date({
          example: '2023-07-31T13:33:02Z',
          description: 'When this change request was created.',
        }),
        stateTimestamps: t.Record(t.String(), t.Date({ example: '2023-08-01T10:15:30Z' }), {
          example: {
            Draft: '2023-07-31T13:33:02Z',
            'In review': '2023-08-01T10:15:30Z',
            Approved: '2023-08-02T09:01:00Z',
          },
          description:
            'A mapping of each state this change request has entered to the most recent time when it entered that state. If a change request has entered the same state multiple times, only the most recent timestamp will be included.',
        }),
        state: t.UnionEnum(['Draft', 'In review', 'Approved', 'Applied', 'Cancelled', 'Rejected'], {
          description: 'The current state of the change request.',
          default: undefined,
        }),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        id: t.Number({ example: 3, description: "This change requests's ID." }),
        title: t.Optional(
          t.String({
            example: 'Increasing gradual rollout',
            description: "A title describing the change request's content.",
          }),
        ),
        environment: t.String({
          example: 'development',
          description: 'The environment in which the changes should be applied.',
        }),
        minApprovals: t.Number({
          example: 2,
          description:
            'The minimum number of approvals required before this change request can be applied.',
        }),
        project: t.String({
          example: 'unleash-project',
          description: 'The project this change request belongs to.',
        }),
        features: t.Array(ChangeRequestFeatureSchemaSchema, {
          description: 'The list of features and their changes that relate to this change request.',
        }),
        segments: t.Array(ChangeRequestSegmentChangeSchemaSchema, {
          description: 'The list of segments and their changes that relate to this change request.',
        }),
        approvals: t.Optional(
          t.Array(ChangeRequestApprovalSchemaSchema, {
            description: 'A list of approvals that this change request has received.',
          }),
        ),
        rejections: t.Optional(
          t.Array(ChangeRequestApprovalSchemaSchema, {
            description: 'A list of rejections that this change request has received. ',
          }),
        ),
        comments: t.Optional(
          t.Array(ChangeRequestCommentSchemaSchema, {
            description: 'All comments that have been made on this change request.',
          }),
        ),
        createdBy: t.Object(
          {
            username: t.Optional(t.Union([t.String({ example: 'Hunter' }), t.Null()])),
            imageUrl: t.Optional(
              t.Union([
                t.String({ format: 'uri', description: "The URL of the user's profile image." }),
                t.Null(),
              ]),
            ),
          },
          { description: 'The user who created this change request.' },
        ),
        createdAt: t.Date({
          example: '2023-07-31T13:33:02Z',
          description: 'When this change request was created.',
        }),
        stateTimestamps: t.Record(t.String(), t.Date({ example: '2023-08-01T10:15:30Z' }), {
          example: {
            Draft: '2023-07-31T13:33:02Z',
            'In review': '2023-08-01T10:15:30Z',
            Approved: '2023-08-02T09:01:00Z',
          },
          description:
            'A mapping of each state this change request has entered to the most recent time when it entered that state. If a change request has entered the same state multiple times, only the most recent timestamp will be included.',
        }),
        state: t.Literal('Scheduled', { description: 'The current state of the change request.' }),
        schedule: ChangeRequestScheduleSchemaSchema,
      },
      { additionalProperties: false },
    ),
  ],
  { description: 'A [change request](https://docs.getunleash.io/concepts/change-requests)' },
)

export const ChangeRequestSearchItemSchemaSchema = t.Union(
  [
    t.Object(
      {
        id: t.Number({ example: 1368, description: 'Unique identifier for the change request.' }),
        title: t.Optional(
          t.String({
            example: 'Increase rollout to 65%',
            description:
              'Title of the change request. Only present if a custom title is set for this change request.',
          }),
        ),
        environment: t.String({
          example: 'production',
          description: 'Environment where the change request applies.',
        }),
        project: t.String({
          example: 'dx',
          description: 'Project ID where the change request belongs.',
        }),
        createdBy: t.Object(
          {
            id: t.Number({ example: 42, description: 'Unique identifier of the user.' }),
            username: t.Optional(
              t.String({ example: 'Tymek Czech', description: 'Username of the user.' }),
            ),
            imageUrl: t.Optional(
              t.String({
                format: 'uri',
                example:
                  'https://gravatar.com/avatar/8f5a1ce5f210eb56f8d9a2ba1a5940c224c916d5e91159d4036fb46cc6d059dd?s=42&d=retro&r=g',
                description: 'Avatar image URL for the user.',
              }),
            ),
          },
          { additionalProperties: false, description: 'User who created the change request.' },
        ),
        createdAt: t.Date({
          example: '2025-04-30T13:04:48.482Z',
          description: 'Date and time when the change request was created.',
        }),
        features: t.Array(t.String(), {
          example: ['feature-a', 'feature-b'],
          description: 'List of feature names affected by this change request.',
        }),
        segments: t.Array(t.String(), {
          example: ['segment-a', 'segment-b'],
          description: 'List of segment names affected by this change request.',
        }),
        state: t.UnionEnum(['Draft', 'Approved', 'In review', 'Applied', 'Rejected', 'Cancelled'], {
          example: 'Applied',
          description: 'The current state of the change request.',
          default: undefined,
        }),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        id: t.Number({ example: 1368, description: 'Unique identifier for the change request.' }),
        title: t.Optional(
          t.String({
            example: 'Increase rollout to 65%',
            description:
              'Title of the change request. Only present if a custom title is set for this change request.',
          }),
        ),
        environment: t.String({
          example: 'production',
          description: 'Environment where the change request applies.',
        }),
        project: t.String({
          example: 'dx',
          description: 'Project ID where the change request belongs.',
        }),
        createdBy: t.Object(
          {
            id: t.Number({ example: 42, description: 'Unique identifier of the user.' }),
            username: t.Optional(
              t.String({ example: 'Tymek Czech', description: 'Username of the user.' }),
            ),
            imageUrl: t.Optional(
              t.String({
                format: 'uri',
                example:
                  'https://gravatar.com/avatar/8f5a1ce5f210eb56f8d9a2ba1a5940c224c916d5e91159d4036fb46cc6d059dd?s=42&d=retro&r=g',
                description: 'Avatar image URL for the user.',
              }),
            ),
          },
          { additionalProperties: false, description: 'User who created the change request.' },
        ),
        createdAt: t.Date({
          example: '2025-04-30T13:04:48.482Z',
          description: 'Date and time when the change request was created.',
        }),
        features: t.Array(t.String(), {
          example: ['feature-a', 'feature-b'],
          description: 'List of feature names affected by this change request.',
        }),
        segments: t.Array(t.String(), {
          example: ['segment-a', 'segment-b'],
          description: 'List of segment names affected by this change request.',
        }),
        state: t.Literal('Scheduled', {
          example: 'Scheduled',
          description: 'The current state of the change request.',
        }),
        schedule: ChangeRequestScheduleSchemaSchema,
      },
      { additionalProperties: false },
    ),
  ],
  { description: 'A single change request item in search results.' },
)

export const ChangeRequestSearchResponseSchemaSchema = t.Object(
  {
    changeRequests: t.Array(ChangeRequestSearchItemSchemaSchema, {
      description: 'List of change requests matching the search criteria.',
    }),
    total: t.Number({
      example: 42,
      description: 'Total number of change requests matching the search criteria.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Response containing a list of change requests and total count.',
  },
)

export const ChangeRequestsCountSchemaSchema = t.Object(
  {
    total: t.Number({
      example: 10,
      description: 'The number of total change requests in this project',
    }),
    applied: t.Number({ example: 5, description: 'The number of applied change requests' }),
    rejected: t.Number({ example: 2, description: 'The number of rejected change requests' }),
    reviewRequired: t.Number({
      example: 2,
      description: 'The number of change requests awaiting the review',
    }),
    approved: t.Number({ example: 1, description: 'The number of approved change requests' }),
    scheduled: t.Number({ example: 1, description: 'The number of scheduled change requests' }),
  },
  {
    additionalProperties: false,
    description:
      'Count of change requests in different stages of the [process](https://docs.getunleash.io/concepts/change-requests#change-request-flow).',
  },
)

export const ChangeRequestsSchemaSchema = t.Array(
  t.Union(
    [
      t.Object(
        {
          id: t.Number({ example: 3, description: "This change requests's ID." }),
          title: t.Optional(
            t.String({
              example: 'Increasing gradual rollout',
              description: "A title describing the change request's content.",
            }),
          ),
          environment: t.String({
            example: 'development',
            description: 'The environment in which the changes should be applied.',
          }),
          minApprovals: t.Optional(
            t.Number({
              example: 2,
              description:
                'The minimum number of approvals required before this change request can be applied.',
              deprecated: true,
            }),
          ),
          project: t.String({
            example: 'unleash-project',
            description: 'The project this change request belongs to.',
          }),
          features: t.Array(ChangeRequestFeatureSchemaSchema, {
            description:
              'The list of features and their changes that relate to this change request.',
          }),
          segments: t.Array(ChangeRequestSegmentChangeSchemaSchema, {
            description:
              'The list of segments and their changes that relate to this change request.',
          }),
          approvals: t.Optional(
            t.Array(ChangeRequestApprovalSchemaSchema, {
              description: 'A list of approvals that this change request has received.',
              deprecated: true,
            }),
          ),
          rejections: t.Optional(
            t.Array(ChangeRequestApprovalSchemaSchema, {
              description: 'A list of rejections that this change request has received. ',
              deprecated: true,
            }),
          ),
          comments: t.Optional(
            t.Array(ChangeRequestCommentSchemaSchema, {
              description: 'All comments that have been made on this change request.',
              deprecated: true,
            }),
          ),
          createdBy: t.Object(
            {
              username: t.Optional(t.Union([t.String({ example: 'Hunter' }), t.Null()])),
              imageUrl: t.Optional(
                t.Union([
                  t.String({ format: 'uri', description: "The URL of the user's profile image." }),
                  t.Null(),
                ]),
              ),
            },
            { description: 'The user who created this change request.' },
          ),
          createdAt: t.Date({
            example: '2023-07-31T13:33:02Z',
            description: 'When this change request was created.',
          }),
          state: t.UnionEnum(
            ['Draft', 'In review', 'Approved', 'Applied', 'Cancelled', 'Rejected'],
            { description: 'The current state of the change request.', default: undefined },
          ),
        },
        { additionalProperties: false },
      ),
      t.Object(
        {
          id: t.Number({ example: 3, description: "This change requests's ID." }),
          title: t.Optional(
            t.String({
              example: 'Increasing gradual rollout',
              description: "A title describing the change request's content.",
            }),
          ),
          environment: t.String({
            example: 'development',
            description: 'The environment in which the changes should be applied.',
          }),
          minApprovals: t.Optional(
            t.Number({
              example: 2,
              description:
                'The minimum number of approvals required before this change request can be applied.',
              deprecated: true,
            }),
          ),
          project: t.String({
            example: 'unleash-project',
            description: 'The project this change request belongs to.',
          }),
          features: t.Array(ChangeRequestFeatureSchemaSchema, {
            description:
              'The list of features and their changes that relate to this change request.',
          }),
          segments: t.Array(ChangeRequestSegmentChangeSchemaSchema, {
            description:
              'The list of segments and their changes that relate to this change request.',
          }),
          approvals: t.Optional(
            t.Array(ChangeRequestApprovalSchemaSchema, {
              description: 'A list of approvals that this change request has received.',
              deprecated: true,
            }),
          ),
          rejections: t.Optional(
            t.Array(ChangeRequestApprovalSchemaSchema, {
              description: 'A list of rejections that this change request has received. ',
              deprecated: true,
            }),
          ),
          comments: t.Optional(
            t.Array(ChangeRequestCommentSchemaSchema, {
              description: 'All comments that have been made on this change request.',
              deprecated: true,
            }),
          ),
          createdBy: t.Object(
            {
              username: t.Optional(t.Union([t.String({ example: 'Hunter' }), t.Null()])),
              imageUrl: t.Optional(
                t.Union([
                  t.String({ format: 'uri', description: "The URL of the user's profile image." }),
                  t.Null(),
                ]),
              ),
            },
            { description: 'The user who created this change request.' },
          ),
          createdAt: t.Date({
            example: '2023-07-31T13:33:02Z',
            description: 'When this change request was created.',
          }),
          state: t.Literal('Scheduled', {
            description: 'The current state of the change request.',
          }),
          schedule: ChangeRequestScheduleSchemaSchema,
        },
        { additionalProperties: false },
      ),
    ],
    { description: 'A simplified change request overview' },
  ),
  { description: 'A list of change requests' },
)

export const ChangeRequestUpdateTitleSchemaSchema = t.Object(
  {
    title: t.String({
      example: 'Increasing gradual rollout',
      description: 'The new title to use for this change request.',
    }),
  },
  {
    description:
      "Data used to update a [change request](https://docs.getunleash.io/concepts/change-requests)'s title.",
  },
)

export const ScheduledChangeRequestViewModelSchemaSchema = t.Object(
  {
    id: t.Number({ example: 1, description: 'The change request id' }),
    environment: t.String({
      example: 'production',
      description: 'The environment of the change request',
    }),
    title: t.Optional(
      t.String({ example: 'My awesome change', description: 'The change request title' }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A change request view model, used in the UI to identify change requests in conflict',
  },
)

export const ChangeRequestScheduledQueryParamsSchemaSchema = t.Object(
  {
    feature: t.Optional(
      t.Union(
        [
          t.Array(t.String(), { example: ['myFeature1', 'myFeature2'] }),
          t.String({ example: 'myFeature' }),
        ],
        { description: 'The name of one or more feature flags.' },
      ),
    ),
    strategyId: t.Optional(
      t.Union(
        [
          t.Array(t.String(), { example: ['976ecee6-7629-4d5d-96dd-859c2cb15b89'] }),
          t.String({ example: '976ecee6-7629-4d5d-96dd-859c2cb15b89' }),
        ],
        { description: 'One or more strategy IDs.' },
      ),
    ),
    variantForFlag: t.Optional(
      t.Union(
        [
          t.Array(t.String(), { example: ['MyFeature1', 'MyFeature2'] }),
          t.String({ example: 'MyFeature1' }),
        ],
        {
          description:
            "One or more features whose variants have been changed in a scheduled change request. This applies to flag-level variants. For changes to strategy variants, use the `strategyId` query parameter with the relevant strategy's ID.",
        },
      ),
    ),
  },
  {
    description:
      'Query parameters used to modify the list of scheduled change requests returned. For each parameter you add, the list will add any scheduled change requests matching that parameter.',
  },
)

export const ChangeRequestScheduledResultSchemaSchema = t.Array(
  ScheduledChangeRequestViewModelSchemaSchema,
  { description: 'A list of scheduled change request view models' },
)

export const UpdateEnvironmentSchemaSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        description: 'Updates the type of environment (i.e. development or production).',
      }),
    ),
    sortOrder: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Changes the sort order of this environment.',
      }),
    ),
    requiredApprovals: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          example: 3,
          description:
            'Experimental field. The number of approvals required before a change request can be applied in this environment.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Data used to update an [environment](https://docs.getunleash.io/concepts/environments).',
  },
)

export const UpdateProjectSchemaSchema = t.Object(
  {
    name: t.String({
      pattern: '^(?!\\s*$).+',
      example: 'my-renamed-project',
      description:
        'The new name of the project. The name must contain at least one non-whitespace character.',
    }),
    description: t.Optional(
      t.String({
        example: 'Anything related to the new UI',
        description: 'A new description for the project',
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['open', 'protected', 'private'], {
        example: 'open',
        description: 'A mode of the project affecting what actions are possible in this project',
        default: undefined,
      }),
    ),
    defaultStickiness: t.Optional(
      t.String({
        example: 'userId',
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
      }),
    ),
  },
  { description: 'Data used to update a [project](https://docs.getunleash.io/concepts/projects)' },
)

export const UpdateProjectEnterpriseSettingsSchemaSchema = t.Object(
  {
    mode: t.Optional(
      t.UnionEnum(['open', 'protected', 'private'], {
        example: 'open',
        description: 'A mode of the project affecting what actions are possible in this project',
        default: undefined,
      }),
    ),
    featureNaming: t.Optional(CreateFeatureNamingPatternSchemaSchema),
    linkTemplates: t.Optional(
      t.Array(ProjectLinkTemplateSchemaSchema, {
        description:
          'A list of link templates that can be automatically added to new feature flags.',
      }),
    ),
  },
  {
    description:
      'Data used to update a [project](https://docs.getunleash.io/concepts/projects) settings',
  },
)

export const ValidateProjectSchemaSchema = t.Object(
  { id: t.String({ example: 'new-project-id', description: 'The project ID to validate' }) },
  { description: 'Data used to validate a project ID' },
)

export const ProjectSettingsSchemaSchema = t.Object(
  {
    defaultStickiness: t.Union([
      t.UnionEnum(['default', 'sessionId', 'userId', 'random'], {
        description:
          'The [default stickiness for this project](https://docs.getunleash.io/concepts/stickiness#project-default-stickiness)',
        default: undefined,
      }),
      t.Null(),
    ]),
    mode: t.Union([
      t.UnionEnum(['open', 'protected'], {
        description:
          "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode).",
        default: undefined,
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, description: 'Project settings for a given project' },
)

export const ChangeRequestStateSchemaSchema = t.Union(
  [
    t.Object({
      state: t.UnionEnum(['Draft', 'In review', 'Approved', 'Applied', 'Cancelled', 'Rejected'], {
        description: 'The new desired state for the change request',
        default: undefined,
      }),
      comment: t.Optional(
        t.String({
          example: 'This is a comment for my change request',
          description:
            'Any comments accompanying the state changed. Used when sending a draft to review.',
        }),
      ),
    }),
    t.Object({
      state: t.Literal('Scheduled', {
        description: 'The new desired state for the change request',
      }),
      scheduledAt: t.Date({
        description: 'The time at which the change request should be applied.',
      }),
      comment: t.Optional(
        t.String({
          example: 'This is a comment for my change request',
          description:
            'Any comments accompanying the state changed. Used when sending a draft to review.',
        }),
      ),
    }),
  ],
  {
    description:
      'Data used to update the state of a [change request](https://docs.getunleash.io/concepts/change-requests).',
  },
)

export const ServiceAccountSchemaSchema = t.Object(
  {
    id: t.Number({ example: 54321, description: 'The service account id' }),
    isAPI: t.Optional(
      t.Boolean({
        example: false,
        description: 'Deprecated: for internal use only, should not be exposed through the API',
        deprecated: true,
      }),
    ),
    name: t.Optional(
      t.String({ example: 'My Service Account', description: 'The name of the service account' }),
    ),
    email: t.Optional(
      t.String({
        example: 'noemail@getunleash.io',
        description: "Deprecated: service accounts don't have emails associated with them",
        deprecated: true,
      }),
    ),
    username: t.Optional(
      t.String({ example: 'my-service-account', description: 'The service account username' }),
    ),
    imageUrl: t.Optional(
      t.String({
        example: 'https://example.com/my-service-account.png',
        description: 'The service account image url',
      }),
    ),
    inviteLink: t.Optional(
      t.String({
        example: 'https://example.com/invite-link',
        description: 'Deprecated: service accounts cannot be invited via an invitation link',
        deprecated: true,
      }),
    ),
    loginAttempts: t.Optional(
      t.Number({
        example: 0,
        description: 'Deprecated: service accounts cannot log in to Unleash',
        deprecated: true,
      }),
    ),
    emailSent: t.Optional(
      t.Boolean({ example: false, description: 'Deprecated: internal use only', deprecated: true }),
    ),
    rootRole: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The root role id associated with the service account',
      }),
    ),
    seenAt: t.Optional(
      t.Union([
        t.Date({
          example: null,
          description:
            "Deprecated. This property is always `null`. To find out when a service account was last seen, check its `tokens` list and refer to each token's `lastSeen` property instead.",
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(
      t.Date({
        example: '2021-01-01T00:00:00.000Z',
        description: 'The service account creation date',
      }),
    ),
    tokens: t.Optional(
      t.Array(PatSchemaSchema, {
        description: 'The list of tokens associated with the service account',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Represents a [service account](https://docs.getunleash.io/concepts/service-accounts). Service accounts are used to let systems interact with the Unleash API.',
  },
)

export const ServiceAccountsSchemaSchema = t.Object(
  {
    serviceAccounts: t.Array(ServiceAccountSchemaSchema, {
      description: 'A list of service accounts',
    }),
    rootRoles: t.Optional(
      t.Array(RoleSchemaSchema, {
        description:
          'A list of root roles that are referenced from service account objects in the `serviceAccounts` list',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Represents a list of service accounts, and includes a list of root roles they reference',
  },
)

export const CreateServiceAccountSchemaSchema = t.Object(
  {
    username: t.String({
      example: 'service-account-1',
      description: 'The username of the service account',
    }),
    name: t.String({
      example: 'Service Account 1',
      description: 'The name of the service account',
    }),
    rootRole: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The id of the root role for the service account',
    }),
  },
  { description: 'Describes the properties required to create a new service account' },
)

export const UpdateServiceAccountSchemaSchema = t.Object(
  {
    name: t.Optional(
      t.String({ example: 'Service Account 1', description: 'The name of the service account' }),
    ),
    rootRole: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The id of the root role for the service account',
      }),
    ),
  },
  { description: 'Describes the properties required to update a service account' },
)

export const NotificationsSchemaSchema = t.Array(
  t.Object(
    {
      id: t.Number({ example: 1, description: 'The id of this notification' }),
      message: t.String({
        example: 'Your change request got approved',
        description: 'The actual notification message',
      }),
      link: t.String({
        example: '/myunleash/projects/myproject/change-requests/46',
        description: 'The link to change request or feature flag the notification refers to',
      }),
      notificationType: t.UnionEnum(['change-request', 'toggle'], {
        description: 'The type of the notification used e.g. for the graphical hints',
        default: undefined,
      }),
      createdBy: t.Object(
        {
          username: t.Optional(
            t.Union([
              t.String({
                example: 'Jane Smith',
                description: 'The name of the user who triggered the notification',
              }),
              t.Null(),
            ]),
          ),
          imageUrl: t.Optional(
            t.Union([
              t.String({
                example:
                  'https://gravatar.com/avatar/758f27d1f066779a62a65665242b8780107df403509a62a9e8a5924df5469f68?s=42&d=retro&r=g',
                description: 'The avatar url of the user who triggered the notification',
              }),
              t.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
      createdAt: t.Date({
        example: '2022-12-02T13:17:12.445Z',
        description: 'The date and time when the notification was created',
      }),
      readAt: t.Union([
        t.Date({
          example: '2022-12-02T13:17:12.445Z',
          description:
            'The date and time when the notification was read or marked as read, otherwise `null`',
        }),
        t.Null(),
      ]),
    },
    { additionalProperties: false },
  ),
  { description: 'A list of [notifications](https://docs.getunleash.io/api/get-notifications)' },
)

export const MarkNotificationsAsReadSchemaSchema = t.Object(
  {
    notifications: t.Array(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 5,
        description: 'A notification ID',
      }),
      { description: 'A list of IDs belonging to the notifications you want to mark as read.' },
    ),
  },
  { description: 'Data used to mark notifications as being read' },
)

export const LoginEventSchemaSchema = t.Object(
  {
    id: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 13,
      description:
        "The event's ID. Event IDs are incrementing integers. In other words, a more recent event will always have a higher ID than an older event.",
    }),
    username: t.Optional(
      t.String({
        example: 'admin',
        description:
          'The username of the user that attempted to log in. Will return "Incorrectly configured provider" when attempting to log in using a misconfigured provider.',
      }),
    ),
    auth_type: t.Optional(
      t.String({ example: 'simple', description: 'The authentication type used to log in.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['login', 'logout'], {
        example: 'login',
        description: 'The type of event. `login` for sign-in attempts and `logout` for sign-outs.',
        default: undefined,
      }),
    ),
    created_at: t.Optional(
      t.Date({
        example: '2023-03-01T12:04:26.061Z',
        description: 'The date and time of when the login was attempted.',
      }),
    ),
    successful: t.Optional(
      t.Boolean({ example: true, description: 'Whether the login was successful or not.' }),
    ),
    ip: t.Optional(
      t.Union([
        t.String({
          example: '::ffff:127.0.0.1',
          description: 'The IP address of the client that attempted to log in.',
        }),
        t.Null(),
      ]),
    ),
    user_agent: t.Optional(
      t.Union([
        t.String({
          example:
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
          description:
            'The raw `User-Agent` header sent by the client, up to 512 chars. Opt-in; absent when not enabled or for clients that send no `User-Agent`.',
        }),
        t.Null(),
      ]),
    ),
    failure_reason: t.Optional(
      t.Union([
        t.String({
          example: 'No user found',
          description:
            'The reason for the login failure. This property is only present if the login was unsuccessful.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'A model representing a single login event.' },
)

export const LoginHistorySchemaSchema = t.Object(
  { events: t.Array(LoginEventSchemaSchema, { description: 'A list of login events' }) },
  { additionalProperties: false, description: 'A response model with a list of login events.' },
)

export const UserSessionSchemaSchema = t.Object(
  {
    id: t.String({
      example: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      description:
        'An opaque, non-reversible identifier for the session. Use this value to revoke the session; the underlying session id is never exposed.',
    }),
    userId: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 13,
          description: 'The id of the user the session belongs to.',
        }),
        t.Null(),
      ]),
    ),
    username: t.Optional(
      t.Union([
        t.String({ example: 'admin', description: 'The username or email of the user.' }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([
        t.String({ example: 'admin@example.com', description: 'The email of the user, if known.' }),
        t.Null(),
      ]),
    ),
    ip: t.Optional(
      t.Union([
        t.String({
          example: '::ffff:127.0.0.1',
          description:
            'The IP address the session was first seen from. May be null for sessions created before IP capture was enabled.',
        }),
        t.Null(),
      ]),
    ),
    browser: t.Optional(
      t.Union([
        t.String({
          example: 'Chrome',
          description:
            'The browser the session was started from, derived from the User-Agent. May be null when unknown or not captured.',
        }),
        t.Null(),
      ]),
    ),
    deviceType: t.Optional(
      t.Union([
        t.UnionEnum(['desktop', 'mobile', 'tablet'], {
          example: 'desktop',
          description:
            'The high-level device type the session was started from, derived from the User-Agent. May be null when unknown or not captured.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.Date({
      example: '2023-03-01T12:04:26.061Z',
      description: 'When the session was created.',
    }),
    expiredAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-03-03T12:04:26.061Z',
          description: 'When the session expires, if known.',
        }),
        t.Null(),
      ]),
    ),
    current: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether this is the session of the user making the request. Revoking it will log the caller out.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'A model representing a single active user session.',
  },
)

export const UserSessionsSchemaSchema = t.Object(
  { sessions: t.Array(UserSessionSchemaSchema, { description: 'A list of active user sessions' }) },
  {
    additionalProperties: false,
    description: 'A response model with a list of active user sessions.',
  },
)

export const UserAccessSchemaSchema = t.Object(
  {
    userId: t.Integer({
      maximum: 9007199254740991,
      example: 3,
      description: 'The identifier for the user',
    }),
    createdAt: t.Optional(
      t.Union([
        t.Date({ example: '2023-03-01T12:04:26.061Z', description: 'When the user was created' }),
        t.Null(),
      ]),
    ),
    userName: t.Optional(
      t.Union([t.String({ example: 'SomeUser', description: 'The name of the user' }), t.Null()]),
    ),
    lastSeen: t.Optional(
      t.Union([
        t.Date({
          example: '2023-03-01T12:04:26.061Z',
          description: 'The last time the user logged in',
        }),
        t.Null(),
      ]),
    ),
    accessibleProjects: t.Array(t.String(), {
      example: ['default', 'project2'],
      description: 'A list of project ids that this user has access to',
    }),
    groups: t.Array(t.String(), {
      example: ['group1', 'group2'],
      description: 'A list of group names that this user is a member of',
    }),
    rootRole: t.String({
      example: 'ADMIN',
      description: 'The name of the root role that this user has',
    }),
    userEmail: t.String({
      example: 'some-user@example.com',
      description: 'The email address of the user',
    }),
  },
  { additionalProperties: false, description: 'Describes a single set of access for a user' },
)

export const AccessOverviewSchemaSchema = t.Object(
  {
    overview: t.Optional(
      t.Array(UserAccessSchemaSchema, { description: 'A list of user access details' }),
    ),
  },
  {
    description: 'Data containing an overview of all the projects and groups users have access to',
  },
)

export const CreateBannerSchemaSchema = t.Object(
  {
    message: t.String({
      example: '**Reminder to everyone**: Maintenance is scheduled for *2337-12-27*.',
      description: 'The message to display to all users. Supports markdown.',
    }),
    enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the banner should be displayed currently. If not specified, defaults to true.',
      }),
    ),
    variant: t.Optional(
      t.String({
        example: 'info',
        description:
          'The variant of the banner. One of "info", "warning", "error", or "success". If not specified, defaults to "info".',
      }),
    ),
    sticky: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the banner should be sticky on the screen. If not specified, defaults to `false`.',
      }),
    ),
    icon: t.Optional(
      t.Union([
        t.String({
          example: 'build',
          description:
            'The icon to display on the banner. Can be one of https://fonts.google.com/icons. If not specified, this will be the default icon for the variant. If "none", no icon will be displayed.',
        }),
        t.Null(),
      ]),
    ),
    link: t.Optional(
      t.Union([
        t.String({
          example: 'dialog',
          description:
            'The link to display on the banner. Can either be an absolute or a relative link (e.g. absolute: "https://example.com" or relative: "/admin/service-accounts"). If "dialog", will display a dialog when clicked. If not specified, no link will be displayed.',
        }),
        t.Null(),
      ]),
    ),
    linkText: t.Optional(
      t.Union([
        t.String({
          example: 'Learn more',
          description:
            'The text to display on the link. If not specified, will be displayed as "More info".',
        }),
        t.Null(),
      ]),
    ),
    dialogTitle: t.Optional(
      t.Union([
        t.String({
          example: 'Learn more about it here',
          description:
            'The title to display on the dialog. If not specified, this will be the same as `linkText`.',
        }),
        t.Null(),
      ]),
    ),
    dialog: t.Optional(
      t.Union([
        t.String({
          example:
            '# Information\n\nMaintenance is **scheduled**.\n\n## More details\n\nThis is an example dialog that supports Markdown.',
          description:
            'The markdown to display on the dialog. If not specified, no dialog will be displayed.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Describes the properties required to create or update a banner.',
  },
)

export const BannerSchemaSchema = t.Object(
  {
    id: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 7,
      description:
        "The banner's ID. Banner IDs are incrementing integers. In other words, a more recently created banner will always have a higher ID than an older one.",
    }),
    message: t.String({
      example: '**Reminder to everyone**: Maintenance is scheduled for *2337-12-27*.',
      description: 'The message to display to all users. Supports markdown.',
    }),
    enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the banner should be displayed currently. If not specified, defaults to true.',
      }),
    ),
    variant: t.Optional(
      t.String({
        example: 'info',
        description:
          'The variant of the banner. One of "info", "warning", "error", or "success". If not specified, defaults to "info".',
      }),
    ),
    sticky: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the banner should be sticky on the screen. If not specified, defaults to `false`.',
      }),
    ),
    icon: t.Optional(
      t.Union([
        t.String({
          example: 'build',
          description:
            'The icon to display on the banner. Can be one of https://fonts.google.com/icons. If not specified, this will be the default icon for the variant. If "none", no icon will be displayed.',
        }),
        t.Null(),
      ]),
    ),
    link: t.Optional(
      t.Union([
        t.String({
          example: 'dialog',
          description:
            'The link to display on the banner. Can either be an absolute or a relative link (e.g. absolute: "https://example.com" or relative: "/admin/service-accounts"). If "dialog", will display a dialog when clicked. If not specified, no link will be displayed.',
        }),
        t.Null(),
      ]),
    ),
    linkText: t.Optional(
      t.Union([
        t.String({
          example: 'Learn more',
          description:
            'The text to display on the link. If not specified, will be displayed as "More info".',
        }),
        t.Null(),
      ]),
    ),
    dialogTitle: t.Optional(
      t.Union([
        t.String({
          example: 'Learn more about it here',
          description:
            'The title to display on the dialog. If not specified, this will be the same as `linkText`.',
        }),
        t.Null(),
      ]),
    ),
    dialog: t.Optional(
      t.Union([
        t.String({
          example:
            '# Information\n\nMaintenance is **scheduled**.\n\n## More details\n\nThis is an example dialog that supports Markdown.',
          description:
            'The markdown to display on the dialog. If not specified, no dialog will be displayed.',
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.Date({
      example: '2023-12-27T13:37:00+01:00',
      description: 'The date and time of when the banner was created.',
    }),
  },
  {
    additionalProperties: false,
    description: 'An object describing a banner to be displayed to all users.',
  },
)

export const BannersSchemaSchema = t.Object(
  { banners: t.Array(BannerSchemaSchema, { description: 'A list of banners.' }) },
  { additionalProperties: false, description: 'A response model with a list of banners.' },
)

export const CreateSignalEndpointSchemaSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the signal endpoint is currently enabled. If not specified, defaults to true.',
      }),
    ),
    name: t.String({
      example: 'cpu-over-90',
      description: 'The signal endpoint name. Must be URL-safe.',
    }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Notifies when CPU usage is over 90%.',
          description: 'A more detailed description of the signal endpoint and its intended use.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Describes the properties required to create or update a signal endpoint.' },
)

export const SignalEndpointTokenSchemaSchema = t.Object(
  {
    id: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 7,
      description:
        "The signal endpoint token's ID. Signal endpoint token IDs are incrementing integers. In other words, a more recently created signal endpoint token will always have a higher ID than an older one.",
    }),
    token: t.Optional(
      t.String({
        example: 'signal_xyzrandomstring',
        description:
          'The token used for authentication. It is automatically generated by Unleash when the token is created and that is the only time this property is returned.',
      }),
    ),
    name: t.String({
      example: 'My external app #1',
      description: 'The signal endpoint token name.',
    }),
    signalEndpointId: t.Integer({
      maximum: 9007199254740991,
      example: 1337,
      description: 'The signal endpoint ID that this token belongs to.',
    }),
    createdAt: t.Date({
      example: '2023-12-27T13:37:00+01:00',
      description: 'The date and time of when the signal endpoint token was created.',
    }),
    createdByUserId: t.Integer({
      maximum: 9007199254740991,
      example: 1337,
      description: 'The ID of the user that created this signal endpoint token.',
    }),
  },
  { additionalProperties: false, description: 'An object describing a signal endpoint token.' },
)

export const SignalEndpointSchemaSchema = t.Object(
  {
    id: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 7,
      description:
        "The signal endpoint's ID. Signal endpoint IDs are incrementing integers. In other words, a more recently created signal endpoint will always have a higher ID than an older one.",
    }),
    enabled: t.Boolean({
      example: true,
      description:
        'Whether the signal endpoint is currently enabled. If not specified, defaults to true.',
    }),
    name: t.String({
      example: 'cpu-over-90',
      description: 'The signal endpoint name. Must be URL-safe.',
    }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Notifies when CPU usage is over 90%.',
          description: 'A more detailed description of the signal endpoint and its intended use.',
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.Date({
      example: '2023-12-27T13:37:00+01:00',
      description: 'The date and time of when the signal endpoint was created.',
    }),
    createdByUserId: t.Integer({
      maximum: 9007199254740991,
      example: 1337,
      description: 'The ID of the user that created this signal endpoint.',
    }),
    url: t.Optional(
      t.String({
        example: 'https://app.unleash-hosted.com/my-instance/signal-endpoint/cpu-over-90',
        description:
          'The full URL that should be used to call the signal endpoint. This property is only returned for newly created or updated signal endpoints.',
      }),
    ),
    tokens: t.Optional(
      t.Array(SignalEndpointTokenSchemaSchema, {
        description: 'The list of tokens associated with the signal endpoint.',
      }),
    ),
  },
  { additionalProperties: false, description: 'An object describing a signal endpoint.' },
)

export const SignalEndpointsSchemaSchema = t.Object(
  {
    signalEndpoints: t.Array(SignalEndpointSchemaSchema, {
      description: 'A list of signal endpoints.',
    }),
  },
  { additionalProperties: false, description: 'A response model with a list of signal endpoints.' },
)

export const CreateSignalEndpointTokenSchemaSchema = t.Object(
  {
    name: t.String({
      example: 'My external app #1',
      description: 'The signal endpoint token name.',
    }),
  },
  { description: 'Describes the properties required to create or update a signal endpoint token.' },
)

export const SignalEndpointTokensSchemaSchema = t.Object(
  {
    signalEndpointTokens: t.Array(SignalEndpointTokenSchemaSchema, {
      description: 'A list of signal endpoint tokens.',
    }),
  },
  {
    additionalProperties: false,
    description: 'A response model with a list of signal endpoint tokens.',
  },
)

export const FeedbackSchemaSchema = t.Object(
  {
    id: t.Number({ example: 123, description: 'The unique identifier of the feedback.' }),
    createdAt: t.Date({
      example: '2022-12-12T12:13:24.218Z',
      description: 'The date and time when the feedback was provided.',
    }),
    category: t.String({ example: 'UI/UX', description: 'The category of the feedback.' }),
    userType: t.Union([
      t.String({ example: 'developer', description: 'The type of user providing the feedback.' }),
      t.Null(),
    ]),
    difficultyScore: t.Union([
      t.Number({
        example: 5,
        description: 'A score indicating the difficulty experienced by the user.',
      }),
      t.Null(),
    ]),
    positive: t.Union([
      t.String({
        example: 'Easy to navigate.',
        description: 'This field is for users to mention what they liked.',
      }),
      t.Null(),
    ]),
    areasForImprovement: t.Union([
      t.String({
        example: 'Slow response time.',
        description:
          'Details aspects of the service or product that could benefit from enhancements or modifications. Aids in pinpointing areas needing attention for improvement.',
      }),
      t.Null(),
    ]),
  },
  { additionalProperties: false, description: 'Schema representing feedback information.' },
)

export const FeedbackListSchemaSchema = t.Array(FeedbackSchemaSchema, {
  description: 'A list of feedback items.',
})

export const ProvideFeedbackSchemaSchema = t.Object(
  {
    category: t.String({ example: 'UI/UX', description: 'The category of the feedback.' }),
    userType: t.Optional(
      t.Union([
        t.String({ example: 'developer', description: 'The type of user providing the feedback.' }),
        t.Null(),
      ]),
    ),
    difficultyScore: t.Optional(
      t.Union([
        t.Number({
          example: 5,
          description: 'A score indicating the difficulty experienced by the user.',
        }),
        t.Null(),
      ]),
    ),
    positive: t.Optional(
      t.Union([
        t.String({
          example: 'Easy to navigate.',
          description: 'This field is for users to mention what they liked.',
        }),
        t.Null(),
      ]),
    ),
    areasForImprovement: t.Optional(
      t.Union([
        t.String({
          example: 'Slow response time.',
          description:
            'Details aspects of the service or product that could benefit from enhancements or modifications. Aids in pinpointing areas needing attention for improvement.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Schema representing the creation of feedback information.',
  },
)

export const LicenseUpdateSchemaSchema = t.Object(
  { token: t.String({ description: 'The actual license token.' }) },
  { additionalProperties: false, description: 'A model representing a set license token.' },
)

export const LicenseReadSchemaSchema = t.Object(
  {
    token: t.Optional(t.String({ description: 'The actual license token.' })),
    isValid: t.Boolean({ description: 'Whether the license is valid or not.' }),
    customer: t.Optional(
      t.String({
        description:
          'Name of the customer that owns the license. This is the name of the company that purchased the license.',
      }),
    ),
    type: t.Optional(t.String({ description: 'Type of license.' })),
    instanceName: t.Optional(
      t.String({ description: 'Name of the Unleash instance where this license is valid.' }),
    ),
    instanceId: t.Optional(
      t.String({ description: 'Identifier of the Unleash instance where this license is valid.' }),
    ),
    plan: t.Optional(t.String({ description: 'Name of plan that the license is for.' })),
    resources: t.Optional(
      t.Object(
        {
          seats: t.Optional(t.Number({ description: 'Number of seats in the license.' })),
          releaseTemplates: t.Optional(
            t.Number({ description: 'Number of release templates in the license.' }),
          ),
          edgeInstances: t.Optional(
            t.Number({ description: 'Number of Edge instances in the license.' }),
          ),
          readOnlyUsers: t.Optional(
            t.Number({ description: 'Number of read-only users in the license.' }),
          ),
        },
        { additionalProperties: false, description: 'The resources available in the license.' },
      ),
    ),
    expireAt: t.Optional(
      t.Date({ example: '2023-07-31T13:33:02Z', description: 'Date when the license expires.' }),
    ),
    issuedAt: t.Optional(
      t.Date({ example: '2023-07-31T13:33:02Z', description: 'Date when the license was issued.' }),
    ),
  },
  { additionalProperties: false, description: 'A model representing a license response.' },
)

export const LicenseCheckSchemaSchema = t.Object(
  {
    isValid: t.Boolean({
      description: 'Whether or not the current Unleash license is considered valid',
    }),
    message: t.Optional(
      t.String({
        example: 'Your license expired 3 days ago',
        description: 'Message describing the current state of the Unleash license',
      }),
    ),
    messageType: t.Optional(
      t.UnionEnum(['info', 'warning', 'error'], {
        example: 'info',
        description: 'Type of messages, whether it is an informative or a warning',
        default: undefined,
      }),
    ),
  },
  { additionalProperties: false, description: 'A model representing a license check response.' },
)

export const EdgeLicenseStateSchemaSchema = t.Object(
  {
    edgeLicenseState: t.UnionEnum(['Valid', 'Invalid', 'Expired'], {
      description: 'State of the current Enterprise Edge license',
      default: undefined,
    }),
  },
  {
    additionalProperties: false,
    description: 'A model representing the Edge license state response.',
  },
)

export const GithubRepositoriesSchemaSchema = t.Object(
  {
    repositories: t.Array(t.String(), {
      example: ['unleash', 'unleash-client-node'],
      description: 'Names of the repositories the GitHub App installation can access.',
    }),
  },
  {
    additionalProperties: false,
    description: 'The GitHub repositories the GitHub integration can access.',
  },
)

export const LicensedUserSchemaSchema = t.Object(
  {
    date: t.Date({
      example: '2024-10-01T00:00:00.000Z',
      description: 'The date associated with the licensed users count.',
    }),
    count: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 100,
      description: 'The count of licensed users on the given date.',
    }),
  },
  {
    additionalProperties: false,
    description: 'A schema representing a single licensed user data point.',
  },
)

export const LicensedUsersSchemaSchema = t.Object(
  {
    seatCount: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 25,
      description:
        'The total number of licensed seats currently available for this Unleash instance.',
    }),
    licensedUsers: t.Object(
      {
        history: t.Array(LicensedUserSchemaSchema, {
          description: 'A monthly history of licensed user counts.',
        }),
        current: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          example: 25,
          description: 'The current number of licenses in use.',
        }),
      },
      { description: 'An object containing historical and current licensed user data.' },
    ),
  },
  { additionalProperties: false, description: 'A response model representing user license data.' },
)

export const SignalSchemaSchema = t.Object(
  {
    id: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 7,
      description:
        "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
    }),
    payload: t.Optional(
      t.Object({}, { example: { cpu: 92, memory: 85 }, description: 'The payload of the signal.' }),
    ),
    createdAt: t.Date({
      example: '2023-12-27T13:37:00+01:00',
      description: 'The date and time of when the signal was created.',
    }),
    source: t.Literal('signal-endpoint', {
      example: 'signal-endpoint',
      description:
        'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
    }),
    sourceId: t.Integer({
      maximum: 9007199254740991,
      example: 1337,
      description:
        'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
    }),
    createdBySourceTokenId: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1337,
          description:
            'The ID of the source token that created this signal. Only present if the signal was created by a signal endpoint.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false, description: 'An object describing a signal.' },
)

export const SignalsSchemaSchema = t.Object(
  { signals: t.Array(SignalSchemaSchema, { description: 'A list of signals.' }) },
  { additionalProperties: false, description: 'A response model with a list of signals.' },
)

export const CreateActionSchemaSchema = t.Object(
  {
    action: t.String({
      example: 'disable-feature',
      description: 'The name of the action to execute',
    }),
    sortOrder: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: 'The order in which the action should be executed',
    }),
    executionParams: t.Optional(
      t.Object(
        {},
        {
          example: { featureName: 'my-feature' },
          description: 'A map of parameters to pass to the action',
          default: {},
        },
      ),
    ),
  },
  { additionalProperties: false, description: 'Represents a single action' },
)

export const CreateActionsSchemaSchema = t.Object(
  {
    name: t.String({ example: 'Disable new features', description: 'The name of the action set' }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Disables new features when error rate is above threshold',
          description: 'The description of the action set',
        }),
        t.Null(),
      ]),
    ),
    actorId: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 12,
      description: 'The id of the service account that will execute the action',
    }),
    enabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether this action set is enabled or not',
        default: true,
      }),
    ),
    actions: t.Array(CreateActionSchemaSchema, {
      description:
        'The list of actions to execute in sequential order when the action set is triggered',
    }),
    match: t.Object(
      {
        source: t.Literal('signal-endpoint', {
          example: 'signal-endpoint',
          description: 'Match the source of the signal',
        }),
        sourceId: t.Number({ example: 123, description: 'Match the source id of the signal' }),
        payload: t.Object(
          {},
          {
            example: { type: 'error-rate-above-threshold' },
            description: 'Match the payload of the signal',
          },
        ),
      },
      {
        additionalProperties: false,
        description: 'Defines a matching rule for the signal that will trigger the action set',
      },
    ),
  },
  {
    additionalProperties: false,
    description: 'An action set defines actions that Unleash performs when a signal is matched.',
  },
)

export const ActionSchemaSchema = t.Object(
  {
    id: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: 'The id of the action set',
    }),
    createdAt: t.Date({
      example: '2023-12-27T13:37:00+01:00',
      description: 'The date and time of when the action was created.',
    }),
    createdByUserId: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The id of user that created this action set',
    }),
    action: t.String({
      example: 'disable-feature',
      description: 'The name of the action to execute',
    }),
    sortOrder: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: 'The order in which the action should be executed',
    }),
    executionParams: t.Optional(
      t.Object(
        {},
        {
          example: { featureName: 'my-feature' },
          description: 'A map of parameters to pass to the action',
          default: {},
        },
      ),
    ),
  },
  { additionalProperties: false, description: 'Represents a single action response' },
)

export const ActionsSchemaSchema = t.Object(
  {
    id: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: 'The ID of the action set.',
    }),
    project: t.String({
      example: 'default',
      description: 'The project that this action set belongs to.',
    }),
    createdAt: t.Date({
      example: '2023-12-27T13:37:00+01:00',
      description: 'The date and time of when the action set was created.',
    }),
    createdByUserId: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The ID of the user that created this action set.',
    }),
    name: t.String({ example: 'Disable new features', description: 'The name of the action set' }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'Disables new features when error rate is above threshold',
          description: 'The description of the action set',
        }),
        t.Null(),
      ]),
    ),
    actorId: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 12,
      description: 'The id of the service account that will execute the action',
    }),
    enabled: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether this action set is enabled or not',
        default: true,
      }),
    ),
    actions: t.Array(ActionSchemaSchema, {
      description:
        'The list of actions to execute in sequential order when the action set is triggered.',
    }),
    match: t.Object(
      {
        source: t.Literal('signal-endpoint', {
          example: 'signal-endpoint',
          description: 'Match the source of the signal',
        }),
        sourceId: t.Number({ example: 123, description: 'Match the source id of the signal' }),
        payload: t.Object(
          {},
          {
            example: { type: 'error-rate-above-threshold' },
            description: 'Match the payload of the signal',
          },
        ),
      },
      {
        additionalProperties: false,
        description: 'Defines a matching rule for the signal that will trigger the action set',
      },
    ),
  },
  { additionalProperties: false, description: 'A response model with an identifiable action set.' },
)

export const ActionsListSchemaSchema = t.Object(
  { actions: t.Array(ActionsSchemaSchema, { description: 'A list of action sets.' }) },
  { additionalProperties: false, description: 'A response model with a list of action sets.' },
)

export const InstanceInsightsSchemaSchema = t.Object(
  {
    userTrends: t.Array(
      t.Object(
        {
          date: t.Date({
            example: '2024-01-12T23:59:59.999Z',
            description:
              'A UTC date when the stats were captured. Time is the very end of a given day.',
          }),
          total: t.Number({
            example: 100,
            description: 'The number of actual Unleash users on a particular day',
          }),
          active: t.Number({
            example: 98,
            description: 'The number of active Unleash users on a particular day',
          }),
          inactive: t.Number({
            example: 2,
            description: 'The number of inactive Unleash users on a particular day',
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'How number of users changed over time' },
    ),
    flagTrends: t.Array(
      t.Object(
        {
          date: t.Date({
            example: '2024-01-12T23:59:59.999Z',
            description:
              'A UTC date when the stats were captured. Time is the very end of a given day.',
          }),
          total: t.Number({
            example: 100,
            description: 'The number of all flags on a particular day',
          }),
          active: t.Number({
            example: 98,
            description: 'The number of active flags on a particular day',
          }),
          stale: t.Number({
            example: 0,
            description: 'The number of user marked stale flags on a particular day',
          }),
          potentiallyStale: t.Number({
            example: 2,
            description:
              'The number of time calculated potentially stale flags on a particular day',
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'How number of flags changed over time' },
    ),
    projectFlagTrends: t.Array(
      t.Object(
        {
          week: t.String({
            example: '2024-40',
            description: 'Year and week in a given year for which the stats were calculated',
          }),
          project: t.String({
            example: 'default',
            description: 'Project id of the project the flag trends belong to',
          }),
          health: t.Number({
            example: 50,
            description: 'Use `technicalDebt` instead.',
            deprecated: true,
          }),
          technicalDebt: t.Optional(
            t.Number({
              minimum: 0,
              maximum: 100,
              example: 20,
              description:
                "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt) on a scale from 0 to 100",
            }),
          ),
          timeToProduction: t.Optional(
            t.Number({
              example: 10,
              description:
                'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
            }),
          ),
          date: t.Date({
            example: '2024-01-12T23:59:59.999Z',
            description:
              'A UTC date when the stats were captured. Time is the very end of a given day.',
          }),
          total: t.Number({
            example: 100,
            description: 'The number of all flags on a particular day',
          }),
          active: t.Number({
            example: 98,
            description: 'The number of active flags on a particular day',
          }),
          stale: t.Number({
            example: 0,
            description: 'The number of user marked stale flags on a particular day',
          }),
          potentiallyStale: t.Number({
            example: 2,
            description:
              'The number of time calculated potentially stale flags on a particular day',
          }),
          users: t.Optional(
            t.Number({
              example: 30,
              description: 'The number of users who have access to the project',
            }),
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'How number of flags per project changed over time' },
    ),
    metricsSummaryTrends: t.Array(
      t.Object(
        {
          week: t.String({
            example: '2024-01',
            description:
              'Year and week in a given year for which the metrics summary was calculated',
          }),
          date: t.Date({
            example: '2024-01-12T23:59:59.999Z',
            description:
              'A UTC date when metrics summary was captured. Time is the very end of a given day.',
          }),
          project: t.String({
            example: 'default',
            description: 'Project id of the project the impressions summary belong to',
          }),
          totalRequests: t.Number({
            example: 50,
            description: 'Total number of times all project flags were requested ',
          }),
          totalYes: t.Number({
            example: 50,
            description:
              'Total number of times all project flags were exposed across all environments',
          }),
          totalNo: t.Number({
            example: 50,
            description:
              'Total number of times all project flags were not exposed across all environments',
          }),
          totalApps: t.Number({
            example: 50,
            description: 'Total number of applications the impression data belong to',
          }),
          totalFlags: t.Number({
            example: 50,
            description: 'Total number of flags the impression data belong to',
          }),
          totalEnvironments: t.Number({
            example: 50,
            description: 'Total number of environments the impression data belong to',
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'How metrics data per project changed over time' },
    ),
    environmentTypeTrends: t.Array(
      t.Object(
        {
          date: t.Date({
            example: '2024-01-12T23:59:59.999Z',
            description:
              'A UTC date when the stats were captured. Time is the very end of a given day.',
          }),
          week: t.String({
            example: '2024-01',
            description: 'Year and week in a given year for which the stats were calculated',
          }),
          environmentType: t.String({
            example: 'production',
            description: 'Environment type the data belongs too',
          }),
          totalUpdates: t.Number({
            example: 50,
            description:
              'Total number of times configuration has been updated in the environment type ',
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'How updates per environment type changed over time' },
    ),
    lifecycleTrends: t.Array(
      t.Object(
        {
          week: t.String({
            example: '2024-15',
            description: 'Year and week in a given year for which the stats were calculated',
          }),
          date: t.Date({
            example: '2024-04-12T23:59:59.999Z',
            description:
              'A UTC date when the stats were captured. Time is the very end of a given week.',
          }),
          newProductionFlags: t.Number({
            example: 5,
            description: 'Number of flags that entered production during this week',
          }),
          project: t.String({
            example: 'default',
            description: 'Project id that the flags belong to',
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'Weekly count of new flags entering production' },
    ),
    creationArchiveTrends: t.Array(
      t.Object(
        {
          week: t.String({
            example: '2024-15',
            description: 'Year and week in a given year for which the stats were calculated',
          }),
          date: t.Date({
            example: '2024-04-12T23:59:59.999Z',
            description:
              'A UTC date when the stats were captured. Time is the very end of a given week.',
          }),
          project: t.String({
            example: 'default',
            description: 'Project id that the flags belong to',
          }),
          createdFlags: t.Record(t.String(), t.Number({ minimum: 0 }), {
            example: { experiment: 5, release: 2, operational: 1 },
            description: 'Count of newly created flags by flag type',
          }),
          archivedFlags: t.Number({
            minimum: 0,
            example: 3,
            description: 'Total count of archived flags during this week',
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'Weekly count of created vs archived flags by project and flag type' },
    ),
  },
  {
    additionalProperties: false,
    description:
      "A summary of this Unleash instance's usage statistics, including user and flag counts, and trends over time.",
  },
)

export const LifecycleTrendsSchemaSchema = t.Object(
  {
    lifecycleTrends: t.Object(
      {
        develop: t.Object(
          {
            totalFlags: t.Number({ example: 35 }),
            medianDaysInCurrentStage: t.Number({ example: 28 }),
            medianDaysHistorically: t.Number({ example: 25 }),
            categories: t.Object(
              {
                experimental: t.Object(
                  {
                    flagsOlderThanWeek: t.Number({ example: 15 }),
                    newFlagsThisWeek: t.Number({ example: 13 }),
                  },
                  { additionalProperties: false },
                ),
                release: t.Object(
                  {
                    flagsOlderThanWeek: t.Number({ example: 13 }),
                    newFlagsThisWeek: t.Number({ example: 0 }),
                  },
                  { additionalProperties: false },
                ),
                permanent: t.Object(
                  {
                    flagsOlderThanWeek: t.Number({ example: 7 }),
                    newFlagsThisWeek: t.Number({ example: 0 }),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        production: t.Object(
          {
            totalFlags: t.Number({ example: 10 }),
            medianDaysInCurrentStage: t.Number({ example: 14 }),
            medianDaysHistorically: t.Number({ example: 12 }),
            categories: t.Object(
              {
                experimental: t.Object(
                  {
                    flagsOlderThanWeek: t.Number({ example: 2 }),
                    newFlagsThisWeek: t.Number({ example: 5 }),
                  },
                  { additionalProperties: false },
                ),
                release: t.Object(
                  {
                    flagsOlderThanWeek: t.Number({ example: 2 }),
                    newFlagsThisWeek: t.Number({ example: 1 }),
                  },
                  { additionalProperties: false },
                ),
                permanent: t.Object(
                  {
                    flagsOlderThanWeek: t.Number({ example: 3 }),
                    newFlagsThisWeek: t.Number({ example: 0 }),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        cleanup: t.Object(
          {
            totalFlags: t.Number({ example: 5 }),
            medianDaysInCurrentStage: t.Number({ example: 16 }),
            medianDaysHistorically: t.Number({ example: 18 }),
            categories: t.Object(
              {
                experimental: t.Object(
                  {
                    flagsOlderThanWeek: t.Number({ example: 0 }),
                    newFlagsThisWeek: t.Number({ example: 3 }),
                  },
                  { additionalProperties: false },
                ),
                release: t.Object(
                  {
                    flagsOlderThanWeek: t.Number({ example: 0 }),
                    newFlagsThisWeek: t.Number({ example: 1 }),
                  },
                  { additionalProperties: false },
                ),
                permanent: t.Object(
                  {
                    flagsOlderThanWeek: t.Number({ example: 1 }),
                    newFlagsThisWeek: t.Number({ example: 0 }),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
      },
      {
        additionalProperties: false,
        description: 'Aggregated view of feature flag lifecycle across environments',
      },
    ),
  },
  {
    additionalProperties: false,
    description: 'Aggregated view of feature flag lifecycle trends across environments',
  },
)

export const SignalEndpointSignalSchemaSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 7,
        description:
          "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
      }),
    ),
    payload: t.Optional(
      t.Object({}, { example: { cpu: 92, memory: 85 }, description: 'The payload of the signal.' }),
    ),
    createdAt: t.Date({
      example: '2023-12-27T13:37:00+01:00',
      description: 'The date and time of when the signal was created.',
    }),
    source: t.Literal('signal-endpoint', {
      example: 'signal-endpoint',
      description:
        'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
    }),
    sourceId: t.Integer({
      maximum: 9007199254740991,
      example: 1337,
      description:
        'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
    }),
    tokenName: t.Optional(
      t.Union([
        t.String({
          example: 'signal-endpoint-token',
          description: 'The name of the token used to register this signal.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'An object describing a signal originated from a signal endpoint.',
  },
)

export const SignalEndpointSignalsSchemaSchema = t.Object(
  {
    signalEndpointSignals: t.Array(SignalEndpointSignalSchemaSchema, {
      description: 'A list of signals originated from a signals endpoint.',
    }),
  },
  {
    additionalProperties: false,
    description: 'A response model with a list of signals originated from a signals endpoint.',
  },
)

export const ActionEventSchemaSchema = t.Object(
  {
    id: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: 'The id of the action set',
    }),
    createdAt: t.Date({
      example: '2023-12-27T13:37:00+01:00',
      description: 'The date and time of when the action was created.',
    }),
    createdByUserId: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The id of user that created this action set',
    }),
    action: t.String({
      example: 'disable-feature',
      description: 'The name of the action to execute',
    }),
    sortOrder: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description: 'The order in which the action should be executed',
    }),
    executionParams: t.Optional(
      t.Object(
        {},
        {
          example: { featureName: 'my-feature' },
          description: 'A map of parameters to pass to the action',
          default: {},
        },
      ),
    ),
    state: t.UnionEnum(['not started', 'started', 'success', 'failed'], {
      description:
        'The state of the action. Can be one of `not started`, `started`, `success`, or `failed`.',
      default: undefined,
    }),
    details: t.Optional(
      t.Union([t.String({ description: 'The details of the action event, if any.' }), t.Null()]),
    ),
  },
  { additionalProperties: false, description: 'An object describing an action event.' },
)

export const ActionSetEventSchemaSchema = t.Object(
  {
    id: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 7,
      description:
        "The action set event's ID. Action set event IDs are incrementing integers. In other words, a more recently created action set event will always have a higher ID than an older one.",
    }),
    actionSetId: t.Integer({
      maximum: 9007199254740991,
      example: 42,
      description: 'The ID of the action set that the action set event belongs to.',
    }),
    signalId: t.Integer({
      maximum: 9007199254740991,
      example: 1337,
      description: 'The ID of the signal that triggered this action set event.',
    }),
    createdAt: t.Date({
      example: '2023-12-27T13:37:00+01:00',
      description:
        'The date and time of when the action set event was created. In other words, the date and time of when the action set started executing.',
    }),
    state: t.UnionEnum(['started', 'success', 'failed'], {
      example: 'started',
      description:
        'The state of the action set event. Can be one of `started`, `success`, or `failed`.',
      default: undefined,
    }),
    signal: SignalSchemaSchema,
    actionSet: t.Object(
      {
        id: t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          example: 1,
          description: 'The ID of the action set.',
        }),
        project: t.String({
          example: 'default',
          description: 'The project that this action set belongs to.',
        }),
        createdAt: t.Date({
          example: '2023-12-27T13:37:00+01:00',
          description: 'The date and time of when the action set was created.',
        }),
        createdByUserId: t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'The ID of the user that created this action set.',
        }),
        name: t.String({
          example: 'Disable new features',
          description: 'The name of the action set',
        }),
        description: t.Optional(
          t.Union([
            t.String({
              example: 'Disables new features when error rate is above threshold',
              description: 'The description of the action set',
            }),
            t.Null(),
          ]),
        ),
        actorId: t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          example: 12,
          description: 'The id of the service account that will execute the action',
        }),
        enabled: t.Optional(
          t.Boolean({
            example: true,
            description: 'Whether this action set is enabled or not',
            default: true,
          }),
        ),
        actions: t.Array(ActionEventSchemaSchema, {
          description:
            'The list of actions executed in sequential order when the action set was triggered, decorated with the individual action states.',
        }),
        match: t.Object(
          {
            source: t.Literal('signal-endpoint', {
              example: 'signal-endpoint',
              description: 'Match the source of the signal',
            }),
            sourceId: t.Number({ example: 123, description: 'Match the source id of the signal' }),
            payload: t.Object(
              {},
              {
                example: { type: 'error-rate-above-threshold' },
                description: 'Match the payload of the signal',
              },
            ),
          },
          {
            additionalProperties: false,
            description: 'Defines a matching rule for the signal that will trigger the action set',
          },
        ),
      },
      {
        additionalProperties: false,
        description:
          'The action set this action set event belongs to, where the individual actions are decorated with the respective action states.',
      },
    ),
  },
  { additionalProperties: false, description: 'An object describing an action event.' },
)

export const ActionSetEventsSchemaSchema = t.Object(
  {
    actionSetEvents: t.Array(ActionSetEventSchemaSchema, {
      description: 'A list of action set events.',
    }),
  },
  {
    additionalProperties: false,
    description: 'A response model with a list of action set events.',
  },
)

export const ActionDefinitionParameterSchemaSchema = t.Object(
  {
    name: t.UnionEnum(['project', 'environment', 'featureName', 'tag'], {
      example: 'project',
      description: 'The name of the parameter.',
      default: undefined,
    }),
    label: t.String({ example: 'Param name', description: 'The label of the parameter.' }),
    type: t.UnionEnum(['select', 'hidden'], {
      example: 'select',
      description: 'The parameter type.',
      default: undefined,
    }),
    optional: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the parameter is optional.',
        default: true,
      }),
    ),
    options: t.Optional(
      t.Array(t.String({ example: 'default' }), {
        description: 'Lists of options to be used for the parameter.',
      }),
    ),
  },
  { additionalProperties: false, description: 'Defines a parameter for an action.' },
)

export const ActionDefinitionSchemaSchema = t.Object(
  {
    label: t.String({ example: 'Enable a feature', description: 'The label of the action.' }),
    description: t.String({
      example: 'Enable a feature flag in a specific environment.',
      description: 'A description for the action.',
    }),
    category: t.String({ example: 'Feature flags', description: 'The category of the action.' }),
    permissions: t.Array(t.String(), {
      example: ['UPDATE_FEATURE'],
      description: 'The permissions required to perform the action.',
    }),
    parameters: t.Array(ActionDefinitionParameterSchemaSchema, {
      description: 'The parameters required to perform the action.',
    }),
  },
  {
    additionalProperties: false,
    description: 'Configuration of a single action and its parameters.',
  },
)

export const ActionDefinitionsConfigSchemaSchema = t.Object(
  {
    TOGGLE_FEATURE_ON: t.Optional(ActionDefinitionSchemaSchema),
    TOGGLE_FEATURE_OFF: t.Optional(ActionDefinitionSchemaSchema),
    TOGGLE_FEATURES_ON_BY_TAG: t.Optional(ActionDefinitionSchemaSchema),
    TOGGLE_FEATURES_OFF_BY_TAG: t.Optional(ActionDefinitionSchemaSchema),
  },
  {
    additionalProperties: false,
    description: 'Configuration of different actions and their parameters.',
  },
)

export const ToggleFeatureActionSchemaSchema = t.Object(
  {
    project: t.String({ description: 'The project where the feature is located' }),
    environment: t.String({ description: 'The environment we want to target' }),
    featureName: t.String({ description: 'The name of the feature we want to target' }),
  },
  { description: 'Input data required for the action' },
)

export const ToggleFeaturesByTagActionSchemaSchema = t.Object(
  {
    project: t.String({
      example: 'default',
      description: 'The project where the feature is located',
    }),
    environment: t.String({
      example: 'development',
      description: 'The environment we want to target',
    }),
    tag: t.String({
      example: 'simple:tag',
      description: 'The tag we want to target, in the following format: `[TAG_TYPE]:[TAG_VALUE]`',
    }),
  },
  { description: 'Input data required for the action' },
)

export const TrafficUsageApiDataSchemaSchema = t.Object(
  {
    days: t.Array(
      t.Object({
        day: t.Date({
          example: '2023-04-19T00:00:00.000Z',
          description: 'The day of the period for which the usage is recorded',
        }),
        trafficTypes: t.Array(
          t.Object({
            group: t.String({ example: 'successful-requests', description: 'The traffic group' }),
            count: t.Number({ example: 100, description: 'The number of requests' }),
          }),
          { description: 'Contains the recorded data usage for each type of traffic group' },
        ),
      }),
      {
        description:
          'An array containing each day in the selected period that has data usage recorded',
      },
    ),
    apiPath: t.String({
      example: '/api/client/features',
      description: 'The path of the API that the recorded data usage is for',
    }),
  },
  {
    additionalProperties: false,
    description:
      'Contains the recorded data usage for each API path, segmented by day and type of traffic',
  },
)

export const TrafficUsageApiMonthlyDataSchemaSchema = t.Object(
  {
    months: t.Array(
      t.Object(
        {
          month: t.String({
            pattern: '^[0-9]{4}-[0-9]{2}$',
            example: '2023-04',
            description: 'The month this data usage is recorded for',
          }),
          trafficTypes: t.Array(
            t.Object(
              {
                group: t.String({
                  example: 'successful-requests',
                  description: 'The traffic group',
                }),
                count: t.Number({ example: 100, description: 'The number of requests' }),
              },
              { additionalProperties: false },
            ),
            { description: 'Contains the recorded data usage for each type of traffic group' },
          ),
        },
        { additionalProperties: false },
      ),
      {
        description:
          'An array containing each month in the selected range that has data usage recorded',
      },
    ),
    apiPath: t.String({
      example: '/api/client/features',
      description: 'The path of the API that the recorded data usage is for',
    }),
  },
  {
    additionalProperties: false,
    description:
      'Contains the recorded data usage for each API path, segmented by month and type of traffic',
  },
)

export const TrafficUsageDataSegmentedCombinedSchemaSchema = t.Object(
  {
    grouping: t.UnionEnum(['monthly', 'daily'], {
      example: 'monthly',
      description: 'Whether the data is aggregated by month or by day.',
      default: undefined,
    }),
    dateRange: t.Object(
      {
        from: t.Date({ example: '2023-04-01', description: 'The start of the dateRange' }),
        to: t.Date({ example: '2023-04-30', description: 'The end of the dateRange' }),
      },
      {
        additionalProperties: false,
        description:
          'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
      },
    ),
    apiData: t.Array(
      t.Object(
        {
          apiPath: t.String({ example: '/api/client', description: 'The API path' }),
          dataPoints: t.Array(
            t.Object(
              {
                period: t.String({
                  pattern: '^\\d{4}-\\d{2}(-\\d{2})?$',
                  example: '2023-04-01',
                  description:
                    'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
                }),
                trafficTypes: t.Array(
                  t.Object(
                    {
                      group: t.String({
                        example: 'successful-requests',
                        description: 'The type of traffic',
                      }),
                      count: t.Integer({
                        minimum: 0,
                        maximum: 9007199254740991,
                        example: 42,
                        description: 'The number of requests',
                      }),
                    },
                    { additionalProperties: false },
                  ),
                  { description: 'The recorded traffic types for the data point' },
                ),
              },
              { additionalProperties: false },
            ),
            { description: 'The recorded data points for the API path' },
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'Contains the recorded daily/monthly data usage for each API path' },
    ),
  },
  {
    additionalProperties: false,
    description:
      'Contains the recorded data usage for each API path, segmented by day/month and type of traffic',
  },
)

export const MeteredConnectionsSchemaSchema = t.Object(
  {
    grouping: t.UnionEnum(['monthly', 'daily'], {
      example: 'monthly',
      description: 'Whether the data is aggregated by month or by day.',
      default: undefined,
    }),
    dateRange: t.Object(
      {
        from: t.Date({ example: '2023-04-01', description: 'The start of the dateRange' }),
        to: t.Date({ example: '2023-04-30', description: 'The end of the dateRange' }),
      },
      {
        additionalProperties: false,
        description:
          'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
      },
    ),
    apiData: t.Array(
      t.Object(
        {
          meteredGroup: t.String({
            example: 'default',
            description:
              'The metered group representing charging unit in the organization using Unleash',
          }),
          dataPoints: t.Array(
            t.Object(
              {
                period: t.String({
                  pattern: '^\\d{4}-\\d{2}(-\\d{2})?$',
                  example: '2023-04-01',
                  description:
                    'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
                }),
                connections: t.Number({
                  minimum: 0,
                  example: 10.5,
                  description:
                    'Number of connections. 1 connection = 7200 backend SDK requests per day',
                }),
              },
              { additionalProperties: false },
            ),
            { description: 'The recorded data points for the metered group' },
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'Contains the recorded daily/monthly connections for each metered group' },
    ),
  },
  {
    additionalProperties: false,
    description: 'Contains the recorded metered groups connections segmented by day/month',
  },
)

export const MeteredRequestsSchemaSchema = t.Object(
  {
    grouping: t.UnionEnum(['monthly', 'daily'], {
      example: 'monthly',
      description: 'Whether the data is aggregated by month or by day.',
      default: undefined,
    }),
    dateRange: t.Object(
      {
        from: t.Date({ example: '2023-04-01', description: 'The start of the dateRange' }),
        to: t.Date({ example: '2023-04-30', description: 'The end of the dateRange' }),
      },
      {
        additionalProperties: false,
        description:
          'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
      },
    ),
    apiData: t.Array(
      t.Object(
        {
          meteredGroup: t.String({
            example: 'default',
            description:
              'The metered group representing charging unit in the organization using Unleash',
          }),
          dataPoints: t.Array(
            t.Object(
              {
                period: t.String({
                  pattern: '^\\d{4}-\\d{2}(-\\d{2})?$',
                  example: '2023-04-01',
                  description:
                    'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
                }),
                requests: t.Number({
                  minimum: 0,
                  example: 1200,
                  description: 'Number of requests',
                }),
              },
              { additionalProperties: false },
            ),
            { description: 'The recorded data points for the metered group' },
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'Contains the recorded daily/monthly requests for each metered group' },
    ),
  },
  {
    additionalProperties: false,
    description: 'Contains the recorded metered groups requests segmented by day/month',
  },
)

export const ScimSettingsSchemaSchema = t.Object(
  {
    enabled: t.Boolean({
      example: true,
      description: 'Whether SCIM provisioning is currently enabled.',
    }),
    hasToken: t.Boolean({
      example: true,
      description: 'Whether a SCIM provisioning API token is currently set.',
    }),
  },
  {
    additionalProperties: false,
    description: 'An object describing settings for SCIM provisioning.',
  },
)

export const SetScimSettingsSchemaSchema = t.Object(
  {
    enabled: t.Boolean({
      example: true,
      description: 'Whether SCIM provisioning is currently enabled.',
    }),
  },
  { description: 'An object describing settings for SCIM provisioning.' },
)

export const RemoteMcpSettingsSchemaSchema = t.Object(
  {
    enabled: t.Boolean({ description: 'Whether the remote MCP server is currently enabled.' }),
    feedbackOptIn: t.Optional(
      t.Boolean({
        description:
          'Experimental: Whether the instance has opted in to sharing remote MCP usage feedback with Unleash. If not set, it defaults to `true` (opted in).',
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'An object describing the remote MCP server settings.',
  },
)

export const UpsertPayloadSchemaSchemaSchema = t.Object(
  {
    schema: t.Record(t.String(), t.Unknown(), {
      example: { type: 'object', properties: { model: { type: 'string' } }, required: ['model'] },
      description: 'A JSON Schema document, draft 2020-12.',
    }),
  },
  { description: 'The schema that the variant payloads of a feature flag have to match.' },
)

export const ValidateVariantPayloadsSchemaSchema = t.Object(
  {
    payloads: t.Array(
      t.Object(
        {
          variantName: t.String({
            example: 'blue',
            description: 'The name of the variant the payload belongs to.',
          }),
          value: t.String({
            example: '{"model":"gpt-5"}',
            description: 'The json payload of the variant, as text.',
          }),
        },
        { additionalProperties: false },
      ),
      {
        maxItems: 100,
        description: 'The json variant payloads to validate, at most 100 per request.',
      },
    ),
  },
  {
    additionalProperties: false,
    description: 'The json variant payloads you are about to save to a feature flag.',
  },
)

export const VariantPayloadsValidationSchemaSchema = t.Object(
  {
    nonMatchingPayloads: t.Array(
      t.Object(
        {
          variantName: t.String({ example: 'blue' }),
          value: t.String({ example: '{"color":1}', description: 'The payload as it was sent.' }),
          error: t.String({
            example: 'data/color must be string',
            description:
              'Why the payload is not accepted: it is not valid JSON, or it does not match the schema.',
          }),
        },
        { additionalProperties: false },
      ),
      {
        description:
          'Every payload that is not accepted, with the reason. Empty when all payloads are accepted.',
      },
    ),
  },
  {
    additionalProperties: false,
    description:
      'The result of validating json variant payloads you are about to save against the payload schema of a feature flag.',
  },
)

export const PayloadSchemaValidationSchemaSchema = t.Object(
  {
    nonMatchingPayloads: t.Array(
      t.Object(
        {
          source: t.Object(
            {
              kind: t.UnionEnum(['strategy', 'changeRequest', 'releasePlan'], {
                default: undefined,
              }),
              id: t.String({
                example: '01JYJ7V6A6WJ2XM3Z7Q5S1K9RT',
                description:
                  'The strategy id, the change request id, or the milestone strategy id, depending on the kind.',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Where the payload is stored: a strategy of the flag, a pending change request, or a milestone strategy of a release plan on the flag.',
            },
          ),
          variantName: t.String({ example: 'blue' }),
          value: t.String({ example: '{"color":1}', description: 'The stored json payload.' }),
          error: t.String({
            example: 'data/color must be string',
            description: 'Why the payload does not match the schema.',
          }),
        },
        { additionalProperties: false },
      ),
      {
        description:
          'Every stored json variant payload that does not match the schema, with the reason and where the payload is stored. Empty when the schema can be saved.',
      },
    ),
  },
  {
    additionalProperties: false,
    description:
      'The result of validating a payload schema you are about to set against the stored json variant payloads of a feature flag.',
  },
)

export const InferredPayloadSchemaPropertySchemaSchema = t.Recursive((Self) =>
  t.Object(
    {
      type: t.Optional(
        t.Union(
          [
            t.UnionEnum(['boolean', 'integer', 'number', 'string', 'object', 'array'], {
              default: undefined,
            }),
            t.Array(
              t.UnionEnum(['boolean', 'integer', 'number', 'string', 'object', 'array', 'null'], {
                default: undefined,
              }),
              { minItems: 2, maxItems: 2 },
            ),
          ],
          {
            example: ['string', 'null'],
            description:
              'The JSON type of the value. A pair of a type and `null` when some payloads have `null` there.',
          },
        ),
      ),
      properties: t.Optional(
        t.Record(t.String(), Self, {
          description: 'The schemas of the properties of an object value, by property name.',
        }),
      ),
      required: t.Optional(
        t.Array(t.String(), {
          example: ['color'],
          description:
            'The properties of an object value that every stored payload has with a non-null value.',
        }),
      ),
      items: t.Optional(Self),
      format: t.Optional(
        t.UnionEnum(['date-time', 'uuid', 'email', 'uri'], {
          example: 'date-time',
          description:
            'The format of a string value. Present when every stored string value there has it.',
          default: undefined,
        }),
      ),
      enum: t.Optional(
        t.Array(t.Union([t.String(), t.Null()]), {
          example: ['eu', 'us'],
          description:
            'The values a string value is limited to. Present when the stored payloads repeat a few short values there. Includes `null` when the value is nullable.',
        }),
      ),
      default: t.Optional(
        t.Union([t.String(), t.Number(), t.Boolean()], {
          example: 'blue',
          description:
            'The value every stored payload has there. Present only on values the payload is required to have.',
        }),
      ),
    },
    {
      additionalProperties: false,
      description:
        'A JSON Schema, draft 2020-12, inferred for one value in the json variant payloads stored for a feature flag. Empty when the stored payloads hold values of different types there, so any value matches.',
    },
  ),
)

export const InferredPayloadSchemaSchemaSchema = t.Object(
  {
    schema: t.Object(
      {
        type: t.Optional(
          t.UnionEnum(['object', 'array'], {
            description:
              'The JSON type of the payloads. Absent when the flag has no stored json variant payloads, or some are objects and others are arrays, so any of them matches.',
            default: undefined,
          }),
        ),
        properties: t.Optional(
          t.Record(t.String(), InferredPayloadSchemaPropertySchemaSchema, {
            description:
              'The schemas of the properties of object payloads, by property name. Absent when the flag has no stored json object payloads.',
          }),
        ),
        required: t.Optional(
          t.Array(t.String(), {
            example: ['color'],
            description:
              'The properties that every stored object payload has with a non-null value. Absent when the flag has no stored json object payloads.',
          }),
        ),
        items: t.Optional(InferredPayloadSchemaPropertySchemaSchema),
        examples: t.Array(t.Union([t.Object({}), t.Array(t.Unknown())]), {
          example: [{ color: 'blue' }, { color: 'red' }],
          description: 'Every distinct stored json variant payload.',
        }),
      },
      {
        additionalProperties: false,
        example: {
          type: 'object',
          properties: {
            color: { type: 'string', enum: ['blue', 'red'] },
            size: { type: 'integer', default: 1 },
            note: { type: 'string' },
          },
          required: ['color', 'size'],
          examples: [
            { color: 'blue', size: 1 },
            { color: 'red', size: 1 },
            { color: 'blue', size: 1, note: 'x' },
          ],
        },
        description:
          'A JSON Schema document, draft 2020-12, that every stored json variant payload matches.',
      },
    ),
  },
  {
    additionalProperties: false,
    description:
      'A payload schema inferred from the json variant payloads stored for a feature flag.',
  },
)

export const ScimTokenSchemaSchema = t.Object(
  {
    token: t.String({
      example: 'xyzrandomstring',
      description:
        'The token used for SCIM API authentication. Can be revoked at a later stage by generating a new one.',
    }),
  },
  {
    additionalProperties: false,
    description: 'An object describing a SCIM provisioning API token.',
  },
)

export const ChangeRequestPlaygroundRequestSchemaSchema = t.Object(
  { context: SdkContextSchemaSchema },
  {
    description:
      'Data for the playground API to evaluate flags with change request applied in preview mode',
  },
)

export const SamlSettingsResponseSchemaSchema = t.Object(
  {
    enabled: t.Optional(
      t.Literal(true, {
        example: true,
        description: 'Whether to enable or disable SAML 2.0 for this instance',
      }),
    ),
    entityId: t.Optional(
      t.String({
        example: 'http://localhost:8080/auth/realms/master',
        description: 'The SAML 2.0 entity ID',
      }),
    ),
    signOnUrl: t.Optional(
      t.String({
        example: 'http://localhost:8080/auth/realms/master/protocol/saml',
        description: 'Which URL to use for Single Sign On',
      }),
    ),
    certificate: t.Optional(
      t.String({
        example:
          'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
        description: 'The X509 certificate used to validate requests',
      }),
    ),
    signOutUrl: t.Optional(
      t.String({
        example: 'http://localhost:8080/auth/realms/master/protocol/saml',
        description: 'Which URL to use for Single Sign Out',
      }),
    ),
    spCertificate: t.Optional(
      t.String({
        example:
          'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
        description: 'Signing certificate for sign out requests',
      }),
    ),
    autoCreate: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
      }),
    ),
    emailDomains: t.Optional(
      t.String({
        example: 'getunleash.io,unleash-hosted.com',
        description:
          'A comma separated list of email domains that Unleash will auto create user accounts for.',
      }),
    ),
    defaultRootRole: t.Optional(
      t.UnionEnum(['Viewer', 'Editor', 'Admin'], {
        example: 'Editor',
        description: 'Assign this root role to auto created users',
        default: undefined,
      }),
    ),
    defaultRootRoleId: t.Optional(
      t.Number({
        example: 2,
        description:
          'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
      }),
    ),
    enableGroupSyncing: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
      }),
    ),
    groupJsonPath: t.Optional(
      t.String({
        example: 'groups',
        description:
          'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
      }),
    ),
  },
  { description: 'Response for SAML settings' },
)

export const OidcSettingsResponseSchemaSchema = t.Object(
  {
    enabled: t.Optional(
      t.Literal(true, {
        example: true,
        description: 'Whether to enable or disable OpenID Connect for this instance',
      }),
    ),
    discoverUrl: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://myoidchost.azure.com/.well-known/openid-configuration',
        description:
          'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
      }),
    ),
    clientId: t.Optional(
      t.String({
        example: 'FB87266D-CDDB-4BCF-BB1F-8392FD0EDC1B',
        description: 'The OIDC client ID of this application.',
      }),
    ),
    secret: t.Optional(
      t.String({
        example: 'qjcVfeFjEfoYAF3AEsX2IMUWYuUzAbXO',
        description: 'Shared secret from OpenID server. Used to authenticate login requests',
      }),
    ),
    autoCreate: t.Optional(
      t.Boolean({ description: 'Auto create users based on email addresses from login tokens' }),
    ),
    enableSingleSignOut: t.Optional(
      t.Boolean({
        description:
          'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
      }),
    ),
    defaultRootRole: t.Optional(
      t.UnionEnum(['Viewer', 'Editor', 'Admin'], {
        description:
          '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
        default: undefined,
      }),
    ),
    defaultRootRoleId: t.Optional(
      t.Number({
        example: 2,
        description:
          'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
      }),
    ),
    emailDomains: t.Optional(
      t.String({
        example: 'getunleash.io,getunleash.ai',
        description:
          'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
      }),
    ),
    acrValues: t.Optional(
      t.String({
        example: 'urn:okta:loa:2fa:any phr',
        description:
          'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
      }),
    ),
    idTokenSigningAlgorithm: t.Optional(
      t.UnionEnum(['RS256', 'RS384', 'RS512'], {
        example: 'RS256',
        description:
          'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
        default: undefined,
      }),
    ),
    enableGroupSyncing: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
      }),
    ),
    groupJsonPath: t.Optional(
      t.String({
        example: 'groups',
        description:
          'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
      }),
    ),
    addGroupsScope: t.Optional(
      t.Boolean({
        example: false,
        description:
          "When enabled Unleash will also request the 'groups' scope as part of the login request.",
      }),
    ),
    enablePkce: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
      }),
    ),
    extraScopes: t.Optional(
      t.String({
        example: 'custom_scope1 custom_scope2',
        description:
          'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
      }),
    ),
  },
  { description: 'Response for OpenID Connect settings' },
)

export const SignalQuerySignalSchemaSchema = t.Object(
  {
    id: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 7,
      description:
        "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
    }),
    payload: t.Optional(
      t.Object({}, { example: { cpu: 92, memory: 85 }, description: 'The payload of the signal.' }),
    ),
    createdAt: t.Date({
      example: '2023-12-27T13:37:00+01:00',
      description: 'The date and time of when the signal was created.',
    }),
    source: t.Literal('signal-endpoint', {
      example: 'signal-endpoint',
      description:
        'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
    }),
    sourceId: t.Integer({
      maximum: 9007199254740991,
      example: 1337,
      description:
        'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
    }),
    tokenName: t.Optional(
      t.Union([
        t.String({
          example: 'signal-endpoint-token',
          description: 'The name of the token used to register this signal.',
        }),
        t.Null(),
      ]),
    ),
    sourceName: t.Optional(
      t.Union([
        t.String({
          example: 'cpu-over-90',
          description: 'The name of the source that registered this signal.',
        }),
        t.Null(),
      ]),
    ),
    sourceDescription: t.Optional(
      t.Union([
        t.String({
          example: 'Notifies when CPU usage is over 90%.',
          description: 'A more detailed description of the source that registered this signal.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'An object describing a signal enriched with source data.',
  },
)

export const SignalQueryResponseSchemaSchema = t.Object(
  {
    signals: t.Array(SignalQuerySignalSchemaSchema, { description: 'The list of signals' }),
    total: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 842,
      description: 'The total count of signals',
    }),
  },
  {
    additionalProperties: false,
    description: 'A list of signals that have been registered by the system',
  },
)

export const CreateReleasePlanMilestoneStrategySchemaSchema = t.Object(
  {
    sortOrder: t.Number({ example: 9999, description: 'The order of the strategy in the list' }),
    title: t.Optional(
      t.Union([
        t.String({
          example: 'Gradual Rollout 25-Prod',
          description: 'A descriptive title for the strategy',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.String({ example: 'flexibleRollout', description: 'The name of the strategy type' }),
    ),
    strategyName: t.Optional(
      t.String({
        example: 'flexibleRollout',
        description: 'The name of the strategy type',
        deprecated: true,
      }),
    ),
    parameters: t.Optional(ParametersSchemaSchema),
    constraints: t.Optional(
      t.Array(ConstraintSchemaSchema, {
        example: [
          {
            values: ['1', '2'],
            inverted: false,
            operator: 'IN',
            contextName: 'appName',
            caseInsensitive: false,
          },
        ],
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      }),
    ),
    variants: t.Optional(
      t.Array(CreateStrategyVariantSchemaSchema, { description: 'Strategy level variants' }),
    ),
    segments: t.Optional(
      t.Array(t.Number(), {
        example: [1, 2],
        description: 'Ids of segments to use for this strategy',
      }),
    ),
  },
  { description: 'Schema representing the creation of a release plan milestone strategy.' },
)

export const CreateReleasePlanMilestoneSchemaSchema = t.Object(
  {
    name: t.String({ example: 'My milestone', description: 'The name of the milestone.' }),
    sortOrder: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The order of the milestone in the release plan.',
    }),
    strategies: t.Optional(
      t.Array(CreateReleasePlanMilestoneStrategySchemaSchema, {
        description: 'A list of strategies that are attached to this milestone.',
      }),
    ),
    transitionCondition: t.Optional(
      t.Union(
        [
          t.Object(
            {
              type: t.Optional(
                t.Literal('time', {
                  example: 'time',
                  description:
                    'Discriminator for time-based transitions. Omitting it means time-based.',
                }),
              ),
              intervalMinutes: t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 30,
                description: 'The interval in minutes before transitioning',
              }),
            },
            {
              additionalProperties: false,
              description: 'Transition after a fixed amount of time from milestone start',
            },
          ),
          t.Object(
            {
              type: t.Literal('exposure', {
                example: 'exposure',
                description: 'Discriminator for exposure-based transitions',
              }),
              minimumExposures: t.Integer({
                minimum: 1,
                maximum: 9007199254740991,
                example: 1000,
                description:
                  'The total number of enabled evaluations of the feature required before transitioning',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Transition once the feature has been exposed (evaluated as enabled) enough times in total',
            },
          ),
        ],
        {
          description:
            'When set, release plans created from this template automatically progress from this milestone to the next one once the condition is met.',
        },
      ),
    ),
  },
  { description: 'Schema representing the creation of a release plan milestone.' },
)

export const CreateReleasePlanTemplateSchemaSchema = t.Object(
  {
    name: t.String({
      example: 'My release plan',
      description: 'The name of the release template.',
    }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'This is my release plan',
          description: 'A description of the release template.',
        }),
        t.Null(),
      ]),
    ),
    milestones: t.Optional(
      t.Array(CreateReleasePlanMilestoneSchemaSchema, {
        description: 'A list of the milestones in this release template.',
      }),
    ),
  },
  { description: 'Schema representing the creation of a release template.' },
)

export const UpdateReleasePlanTemplateSchemaSchema = t.Object(
  {
    name: t.String({
      example: 'My release plan',
      description: 'The name of the release template.',
    }),
    description: t.Optional(
      t.Union([
        t.String({
          example: 'This is my release plan',
          description: 'A description of the release template.',
        }),
        t.Null(),
      ]),
    ),
    milestones: t.Optional(
      t.Union([
        t.Array(CreateReleasePlanMilestoneSchemaSchema, {
          description: 'A list of the milestones in this release template.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Schema representing the update of a release template.' },
)

export const ReplaceReleasePlanMilestoneStrategySchemaSchema = t.Object(
  {
    name: t.Optional(
      t.String({ example: 'flexibleRollout', description: 'The name of the strategy type' }),
    ),
    title: t.Optional(
      t.Union([
        t.String({
          example: 'Gradual Rollout 25-Prod',
          description: 'A descriptive title for the strategy',
        }),
        t.Null(),
      ]),
    ),
    sortOrder: t.Number({ example: 9999, description: 'The order of the strategy in the list' }),
    constraints: t.Optional(
      t.Array(ConstraintSchemaSchema, {
        example: [
          {
            values: ['1', '2'],
            inverted: false,
            operator: 'IN',
            contextName: 'appName',
            caseInsensitive: false,
          },
        ],
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      }),
    ),
    variants: t.Optional(
      t.Array(CreateStrategyVariantSchemaSchema, { description: 'Strategy level variants' }),
    ),
    parameters: t.Optional(ParametersSchemaSchema),
    segments: t.Optional(
      t.Array(t.Number(), {
        example: [1, 2],
        description: 'Ids of segments to use for this strategy',
      }),
    ),
    strategyName: t.Optional(
      t.String({
        example: 'flexibleRollout',
        description: 'The name of the strategy type',
        deprecated: true,
      }),
    ),
  },
  {
    description:
      'A replacement strategy supplied when updating a milestone. The parent milestone supplies the milestoneId.',
  },
)

export const UpdateReleasePlanMilestoneSchemaSchema = t.Object(
  {
    name: t.Optional(
      t.String({ example: 'My milestone', description: 'The name of the milestone.' }),
    ),
    sortOrder: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The order of the milestone in the release plan.',
      }),
    ),
    releasePlanDefinitionId: t.String({
      example: '01JB9GGTGQYEQ9D40R17T3YVW2',
      description: 'The ID of the release plan/template that this milestone belongs to.',
    }),
    strategies: t.Optional(
      t.Array(ReplaceReleasePlanMilestoneStrategySchemaSchema, {
        description: 'A list of strategies that are attached to this milestone.',
      }),
    ),
  },
  { description: 'Schema representing the update of a release plan milestone.' },
)

export const UpdateReleasePlanMilestoneStrategySchemaSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '01JB9GGTGQYEQ9D40R17T3YVW3',
        description: "The milestone strategy's ID. Milestone strategy IDs are ulids.",
      }),
    ),
    milestoneId: t.String({
      example: '01JB9GGTGQYEQ9D40R17T3YVW1',
      description: 'The ID of the milestone that this strategy belongs to.',
    }),
    sortOrder: t.Number({ example: 9999, description: 'The order of the strategy in the list' }),
    title: t.Optional(
      t.Union([
        t.String({
          example: 'Gradual Rollout 25-Prod',
          description: 'A descriptive title for the strategy',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.String({ example: 'flexibleRollout', description: 'The name of the strategy type' }),
    ),
    strategyName: t.Optional(
      t.String({
        example: 'flexibleRollout',
        description: 'Deprecated alias for name. Use name instead.',
        deprecated: true,
      }),
    ),
    parameters: t.Optional(ParametersSchemaSchema),
    constraints: t.Optional(
      t.Array(ConstraintSchemaSchema, {
        example: [
          {
            values: ['1', '2'],
            inverted: false,
            operator: 'IN',
            contextName: 'appName',
            caseInsensitive: false,
          },
        ],
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      }),
    ),
    variants: t.Optional(
      t.Array(CreateStrategyVariantSchemaSchema, { description: 'Strategy level variants' }),
    ),
    segments: t.Optional(
      t.Array(t.Number(), {
        example: [1, 2],
        description: 'Ids of segments to use for this strategy',
      }),
    ),
  },
  { description: 'Schema representing the update of a release plan milestone.' },
)

export const EdgeEndpointTrafficSchemaSchema = t.Object(
  {
    requests200: t.Optional(t.Number({ minimum: 0, description: 'Number of 20x requests' })),
    requests304: t.Optional(t.Number({ minimum: 0, description: 'Number of 30x requests' })),
  },
  {
    additionalProperties: false,
    description: 'Represents traffic data for a single endpoint in Edge',
  },
)

export const EdgeProcessMetricsSchemaSchema = t.Object(
  {
    cpuUsage: t.Number({
      minimum: 0,
      example: 54.54,
      description: 'CPU usage, in seconds, since start of process.',
    }),
    memoryUsage: t.Number({
      minimum: 0,
      example: 34000432,
      description: 'Current process_resident_memory (in bytes) usage.',
    }),
  },
  { description: 'Represents Edge instance resource usage data.' },
)

export const EdgeLatencyMetricsSchemaSchema = t.Object(
  {
    avg: t.Number({ minimum: 0, description: 'Average time per request in milliseconds.' }),
    count: t.Number({ minimum: 0, description: 'Total number of requests made.' }),
    p99: t.Number({
      minimum: 0,
      example: 34.5,
      description: '99% of requests finished within this amount of milliseconds.',
    }),
  },
  { additionalProperties: false, description: 'Representing latency for an Edge operation.' },
)

export const EdgeInstanceTrafficSchemaSchema = t.Object(
  {
    get: t.Record(t.String(), EdgeLatencyMetricsSchemaSchema, {
      description: 'A map containing GET requests.',
    }),
    post: t.Record(t.String(), EdgeLatencyMetricsSchemaSchema, {
      description: 'A map containing POST requests.',
    }),
    accessDenied: t.Record(t.String(), EdgeLatencyMetricsSchemaSchema, {
      description: 'A map containing requests that were denied.',
    }),
    cachedResponses: t.Record(t.String(), EdgeLatencyMetricsSchemaSchema, {
      description: 'A map containing requests that had cached responses.',
    }),
  },
  {
    additionalProperties: false,
    description:
      'Represents requests to the Edge instance (/api/client/features, /api/frontend, etc.)',
  },
)

export const EdgeUpstreamLatencySchemaSchema = t.Object(
  {
    features: EdgeLatencyMetricsSchemaSchema,
    metrics: EdgeLatencyMetricsSchemaSchema,
    edge: EdgeLatencyMetricsSchemaSchema,
  },
  {
    additionalProperties: false,
    description:
      'Latencies for upstream actions from Edge (downloading/syncing new features, uploading metrics, uploading instance data)',
  },
)

export const EdgeRequestStatsSchemaSchema = t.Object(
  {
    '/api/client/features': t.Optional(EdgeEndpointTrafficSchemaSchema),
    '/api/frontend': t.Optional(EdgeEndpointTrafficSchemaSchema),
    '/api/proxy': t.Optional(EdgeEndpointTrafficSchemaSchema),
    '/api/client/metrics': t.Optional(EdgeEndpointTrafficSchemaSchema),
    '/api/client/metrics/bulk': t.Optional(EdgeEndpointTrafficSchemaSchema),
    '/api/client/metrics/edge': t.Optional(EdgeEndpointTrafficSchemaSchema),
  },
  { description: 'Represents Edge traffic data.' },
)

export const ConsumptionDataPointSchemaSchema = t.Object({
  interval: t.Array(t.Integer({ maximum: 9007199254740991 }), {
    minItems: 2,
    maxItems: 2,
    example: [0, 15000],
    description: 'Time interval in milliseconds [start, end].',
  }),
  requests: t.Number({ description: 'Number of requests in this interval' }),
})

export const MeteredGroupConsumptionSchemaSchema = t.Object({
  meteredGroup: t.String({ example: 'default', description: 'Name of the metered group' }),
  dataPoints: t.Array(ConsumptionDataPointSchemaSchema, {
    description: 'Array of consumption data points',
  }),
})

export const ConnectionConsumptionSchemaSchema = t.Object({
  features: t.Array(MeteredGroupConsumptionSchemaSchema, {
    description: 'Feature consumption data points',
  }),
  metrics: t.Array(MeteredGroupConsumptionSchemaSchema, {
    description: 'Metrics consumption data points',
  }),
})

export const RequestConsumptionSchemaSchema = t.Array(
  t.Object({
    meteredGroup: t.String({ example: 'default', description: 'Name of the metered group' }),
    requests: t.Number({
      example: 10000,
      description: 'Total number of requests for this metered group',
    }),
  }),
)

export const EdgeApiKeyRevisionIdSchemaSchema = t.Object(
  {
    environment: t.String({ description: 'The Unleash Environment this apiKey is synced for' }),
    projects: t.Array(t.String(), {
      description: 'The list of projects this key is valid for or * if valid for all projects',
    }),
    revisionId: t.Number({
      minimum: 0,
      description: "The revision id of Edge's last successful sync of this key",
    }),
    lastUpdated: t.Optional(
      t.Date({ description: 'The timestamp of the last successful sync of this key' }),
    ),
  },
  { description: 'Represents Edge sync state of api keys' },
)

export const EdgeInstanceDataSchemaSchema = t.Recursive((Self) =>
  t.Object(
    {
      identifier: t.String({
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description:
          'The ID of the Edge process, typically a ULID. Newly generated for each restart of the instance.',
      }),
      appName: t.String({
        example: 'unleash-edge-us-east-1',
        description:
          'The name of the application, configured by the user, typically persistent across restarts of Edge.',
      }),
      region: t.Optional(
        t.Union([
          t.String({
            example: 'us-east-1',
            description:
              'Which region the Edge instance is running in. Set to AWS_REGION by default (if present).',
          }),
          t.Null(),
        ]),
      ),
      edgeVersion: t.String({
        example: '19.6.3',
        description: 'Which version (semver) of Edge is the Edge instance running.',
      }),
      processMetrics: t.Optional(EdgeProcessMetricsSchemaSchema),
      started: t.Date({ description: 'RFC3339 timestamp for when the Edge instance was started.' }),
      traffic: EdgeInstanceTrafficSchemaSchema,
      latencyUpstream: EdgeUpstreamLatencySchemaSchema,
      enricherMetrics: t.Optional(
        t.Union([
          t.Object(
            {
              traffic: EdgeLatencyMetricsSchemaSchema,
              errors: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
              timeouts: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
            },
            {
              additionalProperties: false,
              description: 'Context enrichment request latency, errors, and timeouts.',
            },
          ),
          t.Null(),
        ]),
      ),
      connectedStreamingClients: t.Number({
        minimum: 0,
        description: 'How many streaming clients are connected to the Edge instance.',
      }),
      connectedEdges: t.Array(Self, {
        description: 'A list of Edge instances connected to the Edge instance.',
      }),
      requestsSinceLastReport: t.Optional(EdgeRequestStatsSchemaSchema),
      connectionConsumptionSinceLastReport: t.Optional(ConnectionConsumptionSchemaSchema),
      requestConsumptionSinceLastReport: t.Optional(RequestConsumptionSchemaSchema),
      hosting: t.Optional(
        t.UnionEnum(['hosted', 'self-hosted', 'enterprise-self-hosted'], {
          description:
            'A marker that tells Unleash whether this Edge instance is self-hosted, enterprise self-hosted, or hosted by Unleash.',
          default: undefined,
        }),
      ),
      apiKeyRevisionIds: t.Optional(
        t.Union([
          t.Array(EdgeApiKeyRevisionIdSchemaSchema, {
            description:
              'List of API keys (represented by their environment and projects) and revision ids to make it easier to track sync state of edge',
          }),
          t.Null(),
        ]),
      ),
    },
    { description: 'Represents Edge instance observability data.' },
  ),
)

export const CdnApiTokenSchemaSchema = t.Object(
  {
    tokenName: t.String({ example: 'token-64522', description: 'The name of the token.' }),
    project: t.Optional(
      t.String({
        example: 'project-851',
        description:
          'The project that the token should be valid for. Defaults to "*" meaning every project.',
      }),
    ),
    environment: t.String({
      example: 'development',
      description: 'The environment that the token should be valid for.',
    }),
    expiresAt: t.Optional(
      t.Union([
        t.Date({
          example: '2023-07-04T11:26:24+02:00',
          description: 'The time when this token should expire.',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'The data required to create an CDN API token.' },
)

export const CdnApiTokensSchemaSchema = t.Object(
  {
    tokens: t.Optional(t.Array(CdnApiTokenSchemaSchema, { description: 'List of tokens for CDN' })),
  },
  { description: 'List of CDN tokens.' },
)

export const ChangeRequestReviewerSchemaSchema = t.Object(
  {
    id: t.Number({ example: 23, description: 'Id of the user available to review' }),
    email: t.String({
      example: 'email@example.com',
      description: 'The email of the approving user',
    }),
    username: t.Optional(
      t.Union([
        t.String({ example: 'unleash-user', description: 'The username of the approving user' }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([
        t.String({ example: 'Reviewer Approver', description: 'The name of the approving user' }),
        t.Null(),
      ]),
    ),
    imageUrl: t.Optional(
      t.Union([
        t.String({ format: 'uri', description: "The URL where the user's image can be found." }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    description: 'Information about a user available to review a change request',
  },
)

export const ChangeRequestAvailableReviewersSchemaSchema = t.Object(
  { reviewers: t.Array(ChangeRequestReviewerSchemaSchema, { description: 'a list of reviewers' }) },
  {
    additionalProperties: false,
    description: 'A list of users available to review a change request.',
  },
)

export const AvailableImpactMetricsSchemaSchema = t.Object(
  {
    metrics: t.Array(
      t.Object(
        {
          name: t.String({ example: 'http_requests_total', description: 'The metric name.' }),
          help: t.String({
            example: 'Total number of HTTP requests.',
            description: 'The help text for the metric.',
          }),
          displayName: t.String({
            example: 'HTTP Requests Total',
            description: 'A human-readable display name.',
          }),
          source: t.UnionEnum(['internal', 'external'], {
            example: 'internal',
            description: 'Whether this metric comes from an internal or external source.',
            default: undefined,
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'The list of available impact metrics.' },
    ),
  },
  {
    additionalProperties: false,
    description: 'Response containing the available impact metrics and their metadata.',
  },
)

export const ImpactMetricsDataSchemaSchema = t.Object(
  {
    start: t.String({
      example: '1712745600',
      description: 'The start of the queried time range as a Unix epoch timestamp in seconds.',
    }),
    end: t.String({
      example: '1712832000',
      description: 'The end of the queried time range as a Unix epoch timestamp in seconds.',
    }),
    step: t.String({ example: '15m', description: 'The step interval between data points.' }),
    series: t.Array(
      t.Object(
        {
          metric: t.Record(t.String(), t.String(), {
            description: 'Label key-value pairs identifying this series.',
          }),
          data: t.Array(
            t.Array(
              t.Union([
                t.Number({ description: 'Unix timestamp in seconds.' }),
                t.String({ description: 'Metric value as a string.' }),
              ]),
              {
                minItems: 2,
                maxItems: 2,
                description:
                  'A [timestamp, value] tuple. The first element is a Unix timestamp (number), the second is the metric value (string).',
              },
            ),
            {
              description:
                'Array of [timestamp, value] data points. Timestamps are Unix epoch seconds; values are strings.',
            },
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'Array of time series results.' },
    ),
    labels: t.Record(t.String(), t.Array(t.String()), {
      description: 'Available label values for the queried metric, keyed by label name.',
    }),
    debug: t.Optional(
      t.Object(
        {
          query: t.Optional(t.String({ description: 'The PromQL query that was executed.' })),
          metricType: t.Optional(t.String({ description: 'The resolved metric type.' })),
          isTruncated: t.Optional(
            t.Boolean({ description: 'Whether the series data was truncated due to limits.' }),
          ),
        },
        {
          description:
            'Internal debug information. This field is not part of the public API and may be removed without notice.',
        },
      ),
    ),
  },
  {
    additionalProperties: false,
    description: 'Response containing time series data from a metrics source.',
  },
)

export const ImpactMetricsConfigSchemaSchema = t.Object(
  {
    id: t.String({
      example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
      description:
        'The unique ULID identifier for this impact metric configuration. Generated automatically if not provided.',
    }),
    metricName: t.String({
      example: 'unleash_counter_feature_toggle_usage_total',
      description:
        'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
    }),
    timeRange: t.UnionEnum(['hour', 'day', 'week', 'month'], {
      example: 'day',
      description: 'The time range for the metric data.',
      default: undefined,
    }),
    aggregationMode: t.UnionEnum(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50'], {
      example: 'rps',
      description: 'The aggregation mode for the metric data.',
      default: undefined,
    }),
    labelSelectors: t.Record(t.String(), t.Array(t.String()), {
      example: { environment: ['development'], project: ['default'] },
      description: 'The selected labels and their values for filtering the metric data.',
    }),
    source: t.Optional(
      t.UnionEnum(['internal', 'external'], {
        example: 'internal',
        description: 'The Prometheus data source for this metric. Defaults to internal.',
        default: undefined,
      }),
    ),
    displayName: t.String({
      example: 'feature_toggle_usage_total',
      description: 'The human readable display name of the impact metric',
    }),
    yAxisMin: t.UnionEnum(['auto', 'zero'], {
      example: 'auto',
      description: 'Whether the chart should begin at zero on the y-axis.',
      default: undefined,
    }),
    step: t.Optional(
      t.Union([
        t.UnionEnum(['1m', '15m', '3h', '1d'], {
          example: '15m',
          description:
            'The step interval for querying metrics data. This is automatically calculated from the timeRange and stored when the metric is created or updated.',
          default: undefined,
        }),
        t.Null(),
      ]),
    ),
    title: t.Optional(
      t.String({
        example: 'Feature Toggle Usage',
        description: 'Optional title for the impact metric chart.',
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['read', 'write'], {
        example: 'write',
        description:
          'The access mode for this impact metric configuration: "read" when referenced by a safeguard, "write" otherwise.',
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    description: 'Describes the configuration for a single impact metric chart.',
  },
)

export const ImpactMetricsConfigListSchemaSchema = t.Object(
  {
    configs: t.Array(ImpactMetricsConfigSchemaSchema, {
      description: 'The list of impact metrics configurations.',
    }),
  },
  {
    additionalProperties: false,
    description: 'A list of impact metrics configurations for a feature flag.',
  },
)

export const CreateImpactMetricsConfigSchemaSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '01ARZ3NDEKTSV4RRFFQ69G5FAV',
        description:
          'The unique ULID identifier for this impact metric configuration. Generated automatically if not provided.',
      }),
    ),
    metricName: t.String({
      example: 'unleash_counter_feature_toggle_usage_total',
      description:
        'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
    }),
    timeRange: t.UnionEnum(['hour', 'day', 'week', 'month'], {
      example: 'day',
      description: 'The time range for the metric data.',
      default: undefined,
    }),
    yAxisMin: t.UnionEnum(['auto', 'zero'], {
      example: 'auto',
      description: 'Whether the chart should begin at zero on the y-axis.',
      default: undefined,
    }),
    aggregationMode: t.UnionEnum(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50'], {
      example: 'rps',
      description: 'The aggregation mode for the metric data.',
      default: undefined,
    }),
    labelSelectors: t.Record(t.String(), t.Array(t.String()), {
      example: { environment: ['development'], project: ['default'] },
      description: 'The selected labels and their values for filtering the metric data.',
    }),
    title: t.Optional(
      t.String({
        example: 'Feature Toggle Usage',
        description: 'Optional title for the impact metric chart.',
      }),
    ),
    source: t.Optional(
      t.UnionEnum(['internal', 'external'], {
        example: 'internal',
        description: 'The Prometheus data source for this metric. Defaults to internal.',
        default: undefined,
      }),
    ),
  },
  { description: 'Describes the configuration for a single impact metric chart.' },
)

export const RegisterImpactMetricSchemaSchema = t.Object(
  {
    name: t.String({
      pattern: '^[a-zA-Z_:][a-zA-Z0-9_:]*$',
      maxLength: 200,
      example: 'checkout_completions',
      description:
        'The metric name. Must start with a letter or underscore and contain only alphanumerics, underscores or colons.',
    }),
    type: t.UnionEnum(['counter', 'gauge', 'histogram'], {
      example: 'counter',
      description: 'The type of metric to register.',
      default: undefined,
    }),
  },
  {
    additionalProperties: false,
    description: 'Describes a new impact metric to register with a zero initial value.',
  },
)

export const ExternalImpactMetricsSourceSchemaSchema = t.Object(
  {
    enabled: t.Boolean({
      example: true,
      description:
        'Whether the external impact-metrics source is active. When `true`, `url` must be a valid non-empty URL.',
    }),
    url: t.Optional(
      t.String({
        example: 'https://metrics.example.com',
        description:
          'Base URL of the external impact-metrics source. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests. Required (non-empty, valid URL) when `enabled` is true; an empty string is discarded when `enabled` is false.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: { enabled: true, url: 'https://metrics.example.com' },
    description:
      'Configuration for connecting to an external impact-metrics source (any Prometheus-compatible endpoint). A valid URL must be supplied whenever `enabled` is true, including when re-enabling after a previous disable.',
  },
)

export const SetExternalImpactMetricsSourceSchemaSchema = t.Object(
  {
    enabled: t.Boolean({
      example: true,
      description:
        'Whether the external impact-metrics source is active. When `true`, `url` must be a valid non-empty URL.',
    }),
    url: t.Optional(
      t.String({
        example: 'https://metrics.example.com',
        description:
          'Base URL of the external impact-metrics source. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests. Required (non-empty, valid URL) when `enabled` is true; an empty string is discarded when `enabled` is false.',
      }),
    ),
  },
  {
    additionalProperties: false,
    example: { enabled: true, url: 'https://metrics.example.com' },
    description:
      'Configuration for connecting to an external impact-metrics source (any Prometheus-compatible endpoint). A valid URL must be supplied whenever `enabled` is true, including when re-enabling after a previous disable.',
  },
)

export const ValidateExternalImpactMetricsSourceSchemaSchema = t.Object(
  {
    url: t.String({
      example: 'https://metrics.example.com',
      description:
        'Base URL of the external impact-metrics source to test. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests.',
    }),
  },
  {
    additionalProperties: false,
    example: { url: 'https://metrics.example.com' },
    description:
      'Request body for validating an external impact-metrics source URL. The URL is checked on the fly and is not persisted.',
  },
)

export const ValidateExternalImpactMetricsSourceResultSchemaSchema = t.Object(
  {
    metrics: t.Array(t.String(), {
      example: ['http_requests_total', 'process_cpu_seconds_total'],
      description:
        'List of metric names discovered at the supplied URL. Empty when the URL could not be validated.',
    }),
    error: t.Optional(
      t.String({
        example: 'External source returned HTTP 401',
        description:
          'Human-readable explanation of why the URL could not be validated. Omitted on success.',
      }),
    ),
  },
  {
    additionalProperties: false,
    description:
      'Result of validating an external impact-metrics source URL. The endpoint always returns 200; failures are reported in the `error` field while `metrics` is empty.',
  },
)

export const DetailedInvoicesLineSchemaSchema = t.Object(
  {
    description: t.String({
      example: '1 x Unleash PAYG Seat (at $75.00 / month)',
      description: 'Description of the line item',
    }),
    quantity: t.Number({ example: 1, description: 'Quantity of the item' }),
    totalAmount: t.Optional(
      t.Number({
        example: 7500,
        description: 'Total amount for this line item in minor currency units',
      }),
    ),
    currency: t.String({ example: 'usd', description: 'Currency code' }),
    lookupKey: t.String({
      example: 'auth_app_payg_seat',
      description: 'Lookup key identifying the product/pricing',
    }),
    startDate: t.Optional(
      t.Date({
        example: '2025-11-01T00:00:00.000Z',
        description: 'Optional start date for the metered period',
      }),
    ),
    endDate: t.Optional(
      t.Date({
        example: '2025-11-30T23:59:59.999Z',
        description: 'Optional end date for the metered period',
      }),
    ),
    limit: t.Optional(
      t.Number({ example: 5, description: 'Optional limit associated with the line item' }),
    ),
    consumption: t.Optional(
      t.Number({ example: 0, description: 'Optional consumption associated with the line item' }),
    ),
    unitPrice: t.Optional(t.Number({ example: 0.05, description: 'Unit price for the line item' })),
  },
  { additionalProperties: false },
)

export const DetailedInvoicesSchemaSchema = t.Object(
  {
    planPrice: t.Optional(t.Number({ example: 50, description: 'The plan price' })),
    planCurrency: t.Optional(
      t.String({ example: 'usd', description: 'The currency code for the plan price' }),
    ),
    invoices: t.Array(
      t.Object(
        {
          invoiceDate: t.Date({
            example: '2025-11-01T00:00:00.000Z',
            description: 'When the invoice was created',
          }),
          dueDate: t.Optional(
            t.Date({ example: '2025-11-13T00:00:00.000Z', description: 'When the invoice is due' }),
          ),
          periodStart: t.Optional(
            t.Date({
              example: '2025-11-01T00:00:00.000Z',
              description: 'Start of the billing period the invoice covers',
            }),
          ),
          periodEnd: t.Optional(
            t.Date({
              example: '2025-12-01T00:00:00.000Z',
              description: 'End of the billing period the invoice covers',
            }),
          ),
          status: t.String({
            example: 'upcoming',
            description: 'The current status of the invoice',
          }),
          totalAmount: t.Number({ example: 80, description: 'Total amount for the invoice' }),
          subtotal: t.Number({ example: 70, description: 'Subtotal amount for the invoice' }),
          currency: t.String({ example: 'usd', description: 'The currency code for the invoice' }),
          taxAmount: t.Number({ example: 10, description: 'Tax amount for the invoice' }),
          taxPercentage: t.Number({ example: 10, description: 'Tax percentage for the invoice' }),
          invoiceURL: t.Optional(
            t.String({
              format: 'uri',
              example: 'https://invoice.stripe.com/i/acct_.../test_...?',
              description: 'A URL pointing to where the invoice can be found.',
            }),
          ),
          invoicePDF: t.Optional(
            t.String({
              format: 'uri',
              example: 'https://pay.stripe.com/invoice/acct_.../test_.../pdf?s=ap',
              description: 'A link to a PDF-version of the invoice.',
            }),
          ),
          monthText: t.String({
            example: 'November 2025',
            description: 'Human-readable month label for the invoice period',
          }),
          mainLines: t.Array(DetailedInvoicesLineSchemaSchema, {
            description: 'Primary line items (packages, seats, etc.)',
          }),
          usageLines: t.Array(DetailedInvoicesLineSchemaSchema, {
            description: 'Usage line items (traffic, consumption usage, overages)',
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'List of invoices with their line items' },
    ),
  },
  { additionalProperties: false, description: 'Detailed invoices response with nested line items' },
)

export const MilestoneProgressionSchemaSchema = t.Object(
  {
    sourceMilestone: t.String({
      example: 'milestone-1',
      description: 'The ID of the source milestone',
    }),
    targetMilestone: t.String({
      example: 'milestone-2',
      description: 'The ID of the target milestone',
    }),
    transitionCondition: TransitionConditionSchemaSchema,
  },
  { additionalProperties: false, description: 'A milestone progression configuration' },
)

export const ChangeMilestoneProgressionSchemaSchema = t.Object(
  {
    targetMilestone: t.String({
      example: '11K7NXD655W7R89659K58RE07B',
      description: 'The ID of the target milestone',
    }),
    transitionCondition: TransitionConditionSchemaSchema,
  },
  { description: 'Request body to create or update a milestone progression' },
)

export const ApproveUserAccessRequestSchemaSchema = t.Object(
  {
    rootRole: t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'The ID of the root role to assign to the new user.',
    }),
  },
  {
    additionalProperties: false,
    description: 'The data required to approve a user access request.',
  },
)

export const UserAccessRequestSchemaSchema = t.Object(
  {
    id: t.String({
      example: '01JB9GGTGQYEQ9D40R17T3YVW1',
      description: 'The unique ULID identifier for this user access request.',
    }),
    email: t.String({
      example: 'rocky@planet-erid.com',
      description: 'The email address of the user requesting access.',
    }),
    requestedAt: t.Date({
      example: '2023-12-27T13:37:00+01:00',
      description: 'The date and time of when the user access was requested.',
    }),
    imageUrl: t.Optional(
      t.String({
        example: 'https://www.gravatar.com/avatar/abc123',
        description: 'The URL of the user profile image generated based on the email address.',
      }),
    ),
  },
  { additionalProperties: false, description: 'An object describing a user access request.' },
)

export const UserAccessRequestsSchemaSchema = t.Object(
  {
    userAccessRequests: t.Array(UserAccessRequestSchemaSchema, {
      description: 'A list of user access requests.',
    }),
  },
  {
    additionalProperties: false,
    description: 'A response model with a list of user access requests.',
  },
)

export const UserAccessLogEntrySchemaSchema = t.Object(
  {
    user: t.Object(
      {
        id: t.Integer({
          maximum: 9007199254740991,
          example: 123,
          description: 'The id of the user.',
        }),
        name: t.Optional(t.String({ example: 'John Doe', description: 'The name of the user.' })),
        username: t.Optional(
          t.String({ example: 'john', description: 'The username of the user.' }),
        ),
        email: t.Optional(
          t.String({ example: 'john.doe@example.com', description: 'The email of the user.' }),
        ),
        imageUrl: t.Optional(
          t.String({
            example: 'https://gravatar.com/avatar/21232f297a57a5a743894a0e4a801fc3',
            description:
              'The URL of the user profile image, derived from their email (a Gravatar).',
          }),
        ),
        rootRole: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description:
              'The id of the user root role — their current role for active users, or the role they held at removal for removed users. Resolve it against the `rootRoles` list on the response.',
          }),
        ),
      },
      {
        additionalProperties: false,
        description:
          'The user this entry describes. Mirrors the identity fields of an Unleash user so it can be rendered like any other user reference.',
      },
    ),
    status: t.UnionEnum(['added', 'removed'], {
      example: 'added',
      description: 'Whether the user is currently added to the instance, or has been removed.',
      default: undefined,
    }),
    createdAt: t.Optional(
      t.Date({
        example: '2023-12-31T23:59:59.999Z',
        description: 'When the user was added to the instance.',
      }),
    ),
    removedAt: t.Optional(
      t.Date({
        example: '2024-01-25T11:42:00.345Z',
        description:
          'When the user was removed from the instance. Omitted if the user is still active.',
      }),
    ),
    performedBy: t.Optional(
      t.Object(
        {
          id: t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'The id of the acting user.',
          }),
          name: t.Optional(
            t.String({ example: 'John Doe', description: 'The name of the acting user.' }),
          ),
          imageUrl: t.Optional(
            t.String({
              example: 'https://gravatar.com/avatar/21232f297a57a5a743894a0e4a801fc3',
              description: 'The profile image URL of the acting user.',
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            'The user who performed the most recent action on this user (the removal if removed, otherwise the creation). Omitted when the actor is unknown.',
        },
      ),
    ),
  },
  {
    additionalProperties: false,
    description:
      'A single user access log entry: when a user was added to and/or removed from the Unleash instance, the role they held, and who performed the action.',
  },
)

export const UserAccessLogSchemaSchema = t.Object(
  {
    items: t.Array(UserAccessLogEntrySchemaSchema, {
      description: 'The list of user access log entries.',
    }),
    total: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 0,
      description: 'The total number of user access log entries.',
    }),
  },
  {
    additionalProperties: false,
    description: 'A paginated list of user access log entries derived from the audit event stream.',
  },
)

export const SurveyAnswersSchemaSchema = t.Record(
  t.String(),
  t.Union([
    t.Number(),
    t.Array(t.String({ maxLength: 200 }), { maxItems: 20 }),
    t.String({ maxLength: 2000 }),
  ]),
  {
    maxProperties: 10,
    example: { satisfaction: 4, why: 'Fast', areas: ['Speed'] },
    description:
      'Answers keyed by question id of at most 255 characters. Free text is a string, a rating is a number and a multiple choice is a list of strings.',
  },
)

export const CreateSurveyResponseSchemaSchema = t.Object(
  {
    surveyVersion: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        'The version of the survey the answers were given to, so responses stay comparable when questions change.',
    }),
    environmentId: t.String({
      minLength: 1,
      maxLength: 100,
      example: 'production',
      description: 'The environment the survey was answered in.',
    }),
    respondentId: t.Optional(
      t.String({
        maxLength: 255,
        example: '8c4b2f1e',
        description: 'Identifies the respondent across responses.',
      }),
    ),
    answers: SurveyAnswersSchemaSchema,
  },
  { additionalProperties: false, description: 'A response to a survey.' },
)

export const SurveyQuestionSchemaSchema = t.Union(
  [
    t.Object(
      {
        id: t.String({
          example: 'ease',
          description: 'Identifies the question. Answers are keyed by it.',
        }),
        prompt: t.String({
          example: 'How easy was it?',
          description: 'The question shown to the respondent.',
        }),
        required: t.Boolean({
          example: true,
          description: 'Whether the respondent must answer the question.',
        }),
        type: t.Literal('free-text', { example: 'free-text' }),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        id: t.String({
          example: 'ease',
          description: 'Identifies the question. Answers are keyed by it.',
        }),
        prompt: t.String({
          example: 'How easy was it?',
          description: 'The question shown to the respondent.',
        }),
        required: t.Boolean({
          example: true,
          description: 'Whether the respondent must answer the question.',
        }),
        type: t.Literal('rating', { example: 'rating' }),
        scale: t.Integer({
          minimum: 2,
          maximum: 10,
          example: 5,
          description: 'The highest rating a respondent can give.',
        }),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        id: t.String({
          example: 'ease',
          description: 'Identifies the question. Answers are keyed by it.',
        }),
        prompt: t.String({
          example: 'How easy was it?',
          description: 'The question shown to the respondent.',
        }),
        required: t.Boolean({
          example: true,
          description: 'Whether the respondent must answer the question.',
        }),
        type: t.Literal('multi-choice', { example: 'multi-choice' }),
        options: t.Array(t.String({ minLength: 1 }), {
          minItems: 1,
          uniqueItems: true,
          example: ['Developer', 'PM', 'Other'],
          description: 'The options a respondent can choose from.',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    example: { id: 'ease', type: 'rating', prompt: 'How easy was it?', required: true, scale: 5 },
    description:
      'A question of a survey. Free text is answered with a string, a rating with a number from 1 to the scale and a multiple choice with a list of the options.',
  },
)

export const SurveyResponseSchemaSchema = t.Object(
  {
    id: t.String({ example: '01JA8Z3K2M4N5P6Q7R8S9T0V1W', description: 'The id of the response.' }),
    surveyVersion: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 1,
      description:
        'The version of the survey the answers were given to. Questions may have changed since.',
    }),
    respondentId: t.Union([
      t.String({
        example: '8c4b2f1e',
        description: 'Identifies the respondent across responses. Null for anonymous responses.',
      }),
      t.Null(),
    ]),
    answers: SurveyAnswersSchemaSchema,
    createdAt: t.Date({
      example: '2026-10-14T15:20:11.000Z',
      description: 'When the response was submitted.',
    }),
  },
  { additionalProperties: false, description: 'A submitted response to a survey.' },
)

export const SurveyResponsesPageSchemaSchema = t.Object(
  {
    total: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 120,
      description: 'The number of responses matching the filters, across all pages.',
    }),
    offset: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 0,
      description: 'The applied number of matching responses skipped.',
    }),
    limit: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      example: 50,
      description: 'The applied maximum number of responses returned.',
    }),
    responses: t.Array(SurveyResponseSchemaSchema, {
      description: 'The responses in this page, newest first.',
    }),
  },
  {
    additionalProperties: false,
    description: 'The requested page of the responses matching the filters.',
  },
)

export const SurveyResponsesSchemaSchema = t.Object(
  {
    surveyName: t.String({
      example: 'survey-flag-creation',
      description: 'The name of the flag that delivers the survey.',
    }),
    project: t.String({
      example: 'default',
      description: 'The project of the flag that delivers the survey.',
    }),
    archived: t.Boolean({
      example: false,
      description: 'Whether the flag that delivers the survey is archived.',
    }),
    survey: t.Union([
      t.Object(
        {
          title: t.Union([
            t.String({
              example: 'How was creating your flag?',
              description:
                'The title of the survey. Null when the survey definition does not set one.',
            }),
            t.Null(),
          ]),
          description: t.Union([
            t.String({
              example: 'Three quick questions.',
              description:
                'The description of the survey. Null when the survey definition does not set one.',
            }),
            t.Null(),
          ]),
          questions: t.Array(SurveyQuestionSchemaSchema, {
            description: 'The current questions of the survey.',
          }),
        },
        {
          additionalProperties: false,
          description:
            'The current definition of the survey, read from the variant payload of the flag. Null when no strategy variant holds a valid survey definition.',
        },
      ),
      t.Null(),
    ]),
    page: SurveyResponsesPageSchemaSchema,
  },
  {
    additionalProperties: false,
    description:
      'A survey with its current questions and its responses matching the filters, newest first.',
  },
)
