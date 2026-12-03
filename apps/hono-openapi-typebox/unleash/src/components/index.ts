import { Type, type Static } from 'typebox'

export const AddonCreateUpdateSchemaSchema = Type.Object(
  {
    provider: Type.String({
      description:
        'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
      examples: ['webhook'],
    }),
    description: Type.Optional(
      Type.String({
        description: 'A description of the addon.',
        examples: [
          'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
        ],
      }),
    ),
    enabled: Type.Boolean({ description: 'Whether the addon should be enabled or not.' }),
    parameters: Type.Record(Type.String(), Type.Any(), {
      description:
        'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
      examples: [{ url: 'http://localhost:4242/webhook' }],
    }),
    events: Type.Array(Type.String(), {
      description: 'The event types that will trigger this specific addon.',
      examples: [['feature-created', 'feature-updated']],
    }),
    projects: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
        examples: [['new-landing-project', 'signups-v2']],
      }),
    ),
    environments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
        examples: [['development', 'production']],
      }),
    ),
  },
  {
    ref: 'addonCreateUpdateSchema',
    description:
      'Data required to create or update an [Unleash addon](https://docs.getunleash.io/integrate) instance.',
  },
)

export type AddonCreateUpdateSchema = Static<typeof AddonCreateUpdateSchemaSchema>

export const AddonParameterSchemaSchema = Type.Object(
  {
    name: Type.String({
      description:
        'The name of the parameter as it is used in code. References to this parameter should use this value.',
      examples: ['emojiIcon'],
    }),
    displayName: Type.String({
      description: 'The name of the parameter as it is shown to the end user in the Admin UI.',
      examples: ['Emoji Icon'],
    }),
    type: Type.String({
      description:
        'The type of the parameter. Corresponds roughly to [HTML `input` field types](https://developer.mozilla.org/docs/Web/HTML/Element/Input#input_types). Multi-line input fields are indicated as `textfield` (equivalent to the HTML `textarea` tag). Collections of user-defined key-value pairs are indicated as `keyvaluepairs`.',
      examples: ['text'],
    }),
    description: Type.Optional(
      Type.String({
        description:
          'A description of the parameter. This should explain to the end user what the parameter is used for.',
        examples: [
          'The emoji_icon to use when posting messages to slack. Defaults to ":unleash:".',
        ],
      }),
    ),
    placeholder: Type.Optional(
      Type.String({
        description:
          'The default value for this parameter. This value is used if no other value is provided.',
        examples: [':unleash:'],
      }),
    ),
    required: Type.Boolean({
      description:
        'Whether this parameter is required or not. If a parameter is required, you must give it a value when you create the addon. If it is not required it can be left out. It may receive a default value in those cases. Parameters of type `keyvaluepairs` ignore this attribute.',
      examples: [false],
    }),
    sensitive: Type.Boolean({
      description:
        'Indicates whether this parameter is **sensitive** or not. Unleash will not return sensitive parameters to API requests. It will instead use a number of asterisks to indicate that a value is set, e.g. "******". The number of asterisks does not correlate to the parameter\'s value. Parameters of type `keyvaluepairs` ignore this attribute.',
      examples: [false],
    }),
  },
  {
    ref: 'addonParameterSchema',
    additionalProperties: false,
    description: 'An addon parameter definition.',
  },
)

export type AddonParameterSchema = Static<typeof AddonParameterSchemaSchema>

export const AddonSchemaSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, description: "The addon's unique identifier.", examples: [27] }),
    provider: Type.String({
      description: 'The addon provider, such as "webhook" or "slack".',
      examples: ['webhook'],
    }),
    description: Type.Union([
      Type.String({
        description: 'A description of the addon. `null` if no description exists.',
        examples: [
          'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
        ],
      }),
      Type.Null(),
    ]),
    enabled: Type.Boolean({ description: 'Whether the addon is enabled or not.' }),
    parameters: Type.Record(Type.String(), Type.Any(), {
      description:
        'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose.',
      examples: [{ url: 'http://localhost:4242/webhook' }],
    }),
    events: Type.Array(Type.String(), {
      description: 'The event types that trigger this specific addon.',
      examples: [['feature-created', 'feature-updated']],
    }),
    projects: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The projects that this addon listens to events from. An empty list means it listens to events from **all** projects.',
        examples: [['new-landing-project', 'signups-v2']],
      }),
    ),
    environments: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of environments that this addon listens to events from. An empty list means it listens to events from **all** environments.',
        examples: [['development', 'production']],
      }),
    ),
  },
  {
    ref: 'addonSchema',
    description:
      "An [addon](https://docs.getunleash.io/integrate) instance description. Contains data about what kind of provider it uses, whether it's enabled or not, what events it listens for, and more.",
  },
)

export type AddonSchema = Static<typeof AddonSchemaSchema>

export const TagTypeSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the tag type.', examples: ['color'] }),
    description: Type.Optional(
      Type.String({
        description: 'The description of the tag type.',
        examples: ['A tag type for describing the color of a tag.'],
      }),
    ),
    icon: Type.Optional(
      Type.Union([
        Type.String({ description: 'The icon of the tag type.', examples: ['not-really-used'] }),
        Type.Null(),
      ]),
    ),
    color: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^#[0-9A-Fa-f]{6}$',
          description: 'The hexadecimal color code for the tag type.',
          examples: ['#FFFFFF'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'tagTypeSchema', additionalProperties: false, description: 'A tag type.' },
)

export type TagTypeSchema = Static<typeof TagTypeSchemaSchema>

export const AddonTypeSchemaSchema = Type.Object(
  {
    name: Type.String({
      description:
        "The name of the addon type. When creating new addons, this goes in the payload's `type` field.",
      examples: ['my-app'],
    }),
    displayName: Type.String({
      description: "The addon type's name as it should be displayed in the admin UI.",
      examples: ['App for Unleash'],
    }),
    documentationUrl: Type.String({
      description: 'A URL to where you can find more information about using this addon type.',
      examples: ['https://docs.getunleash.io/integrate/'],
    }),
    description: Type.String({
      description: 'A description of the addon type.',
      examples: ['The Unleash App for X.'],
    }),
    howTo: Type.Optional(
      Type.String({
        description:
          'A long description of how to use this addon type. This will be displayed on the top of configuration page. Can contain markdown.',
        examples: [
          'This is **how you use** this addon type...\n  - Step 1\n  - Step 2\n  - Step 3',
        ],
      }),
    ),
    tagTypes: Type.Optional(
      Type.Array(TagTypeSchemaSchema, {
        description:
          'A list of [Unleash tag types](https://docs.getunleash.io/concepts/feature-flags#tags) that this addon uses. These tags will be added to the Unleash instance when an addon of this type is created.',
        examples: [
          [
            {
              name: 'addon-name',
              description: 'Addon tag used by the addon to specify the unleash config.',
              icon: 'S',
            },
          ],
        ],
      }),
    ),
    parameters: Type.Optional(
      Type.Array(AddonParameterSchemaSchema, {
        description:
          "The addon provider's parameters. Use these to configure an addon of this provider type. Items with `required: true` must be provided.",
        examples: [
          [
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
        ],
      }),
    ),
    events: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'All the [event types](https://docs.getunleash.io/concepts/events#event-types) that are available for this addon provider.',
        examples: [
          [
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
        ],
      }),
    ),
    installation: Type.Optional(
      Type.Object(
        {
          url: Type.String({
            description:
              'A URL to where the addon configuration should redirect to install addons of this type.',
            examples: ['https://app-for-install.getunleash.io/install'],
          }),
          title: Type.Optional(
            Type.String({
              description:
                'The title of the installation configuration. This will be displayed to the user when installing addons of this type.',
              examples: ['App for Unleash installation'],
            }),
          ),
          helpText: Type.Optional(
            Type.String({
              description:
                'The help text of the installation configuration. This will be displayed to the user when installing addons of this type.',
              examples: [
                'Clicking the Install button will send you to Addon to initiate the installation procedure for the Unleash App for App for your workspace',
              ],
            }),
          ),
        },
        {
          additionalProperties: false,
          description: 'The installation configuration for this addon type.',
        },
      ),
    ),
    serverInstallation: Type.Optional(
      Type.Object(
        {
          path: Type.String({
            description:
              "The path of the installation, relative to `/api/admin/integrations`. On a project's integrations page the button adds the project as a `project` query parameter.",
            examples: ['github/app-manifest'],
          }),
          title: Type.Optional(
            Type.String({
              description:
                'The title of the installation. This will be displayed to the user when installing addons of this type.',
              examples: ['Create a GitHub App'],
            }),
          ),
          helpText: Type.Optional(
            Type.String({
              description:
                'The help text of the installation. This will be displayed to the user when installing addons of this type.',
              examples: ['Fill in the organization below, then click Install & connect.'],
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
    fixedEvents: Type.Optional(
      Type.Boolean({
        description:
          "This is an experimental property. It may change or be removed as we work on it. Please don't depend on it yet. Whether every addon of this type listens to all of its `events`. Hides filter from the form.",
        examples: [true],
      }),
    ),
    environmentIndependent: Type.Optional(
      Type.Boolean({
        description:
          "This is an experimental property. It may change or be removed as we work on it. Please don't depend on it yet. Whether the events of this addon type are independent of environments, so that no environment filter is offered.",
        examples: [true],
      }),
    ),
    alerts: Type.Optional(
      Type.Array(
        Type.Object(
          {
            type: Type.Union(
              [
                Type.Literal('success'),
                Type.Literal('info'),
                Type.Literal('warning'),
                Type.Literal('error'),
              ],
              {
                description: 'The type of alert. This determines the color of the alert.',
                examples: ['info'],
              },
            ),
            text: Type.String({
              description: 'The text of the alert. This is what will be displayed to the user.',
              examples: ['Please ensure you have the Unleash App for X installed.'],
            }),
            link: Type.Optional(
              Type.Object(
                {
                  url: Type.String({
                    description: 'The URL of the link.',
                    examples: ['https://docs.getunleash.io/integrate/slack-app'],
                  }),
                  title: Type.Optional(
                    Type.Union([
                      Type.String({
                        description: 'The display title of the link.',
                        examples: ['Read these instructions to migrate to new Slack App smoothly.'],
                      }),
                      Type.Null(),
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
    deprecated: Type.Optional(
      Type.String({
        description:
          'This should be used to inform the user that this addon type is deprecated and should not be used. Deprecated addons will show a badge with this information on the UI.',
        examples: ['This integration is deprecated. Please try the new integration instead.'],
      }),
    ),
  },
  {
    ref: 'addonTypeSchema',
    additionalProperties: false,
    description:
      'An addon provider. Defines a specific addon type and what the end user must configure when creating a new addon of that type.',
  },
)

export type AddonTypeSchema = Static<typeof AddonTypeSchemaSchema>

export const AddonsSchemaSchema = Type.Object(
  {
    addons: Type.Array(AddonSchemaSchema, {
      description: 'All the addons that exist on this instance of Unleash.',
    }),
    providers: Type.Array(AddonTypeSchemaSchema, {
      description:
        'A list of  all available addon providers, along with their parameters and descriptions.',
      examples: [
        [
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
      ],
    }),
  },
  {
    ref: 'addonsSchema',
    description:
      'An object containing two things:\n1. A list of all [addons](https://docs.getunleash.io/integrate) defined on this Unleash instance\n2. A list of all addon providers defined on this instance',
  },
)

export type AddonsSchema = Static<typeof AddonsSchemaSchema>

export const AdminCountSchemaSchema = Type.Object(
  {
    password: Type.Number({ description: 'Total number of admins that have a password set.' }),
    noPassword: Type.Number({
      description:
        'Total number of admins that do not have a password set. May be SSO, but may also be users that did not set a password yet.',
    }),
    service: Type.Number({
      description: 'Total number of service accounts that have the admin root role.',
    }),
  },
  {
    ref: 'adminCountSchema',
    additionalProperties: false,
    description: 'Contains total admin counts for an Unleash instance.',
  },
)

export type AdminCountSchema = Static<typeof AdminCountSchemaSchema>

export const AdminFeaturesQuerySchemaSchema = Type.Object(
  {
    tag: Type.Optional(
      Type.Array(Type.String({ pattern: '\\w+:\\w+' }), {
        description: 'Used to filter by tags. For each entry, a TAGTYPE:TAGVALUE is expected',
        examples: [['simple:mytag']],
      }),
    ),
    namePrefix: Type.Optional(
      Type.String({
        description: 'A case-insensitive prefix filter for the names of feature flags',
        examples: ['demo.part1'],
      }),
    ),
  },
  {
    ref: 'adminFeaturesQuerySchema',
    additionalProperties: false,
    description: 'Query parameters used to modify the list of features returned.',
  },
)

export type AdminFeaturesQuerySchema = Static<typeof AdminFeaturesQuerySchemaSchema>

export const ConstraintSchemaSchema = Type.Object(
  {
    contextName: Type.String({
      description: 'The name of the context field that this constraint should apply to.',
      examples: ['appName'],
    }),
    operator: Type.Union(
      [
        Type.Literal('NOT_IN'),
        Type.Literal('IN'),
        Type.Literal('STR_ENDS_WITH'),
        Type.Literal('STR_STARTS_WITH'),
        Type.Literal('STR_CONTAINS'),
        Type.Literal('NUM_EQ'),
        Type.Literal('NUM_GT'),
        Type.Literal('NUM_GTE'),
        Type.Literal('NUM_LT'),
        Type.Literal('NUM_LTE'),
        Type.Literal('DATE_AFTER'),
        Type.Literal('DATE_BEFORE'),
        Type.Literal('SEMVER_EQ'),
        Type.Literal('SEMVER_GT'),
        Type.Literal('SEMVER_LT'),
        Type.Literal('SEMVER_GTE'),
        Type.Literal('SEMVER_LTE'),
        Type.Literal('REGEX'),
        Type.Literal('IN_CIDR'),
      ],
      {
        description:
          'The operator to use when evaluating this constraint. For more information about the various operators, refer to [the strategy constraint operator documentation](https://docs.getunleash.io/concepts/activation-strategies#constraint-operators).',
        examples: ['IN'],
      },
    ),
    caseInsensitive: Type.Optional(
      Type.Boolean({
        description:
          'Whether the operator should be case sensitive or not. Defaults to `false` (being case sensitive).',
        default: false,
      }),
    ),
    inverted: Type.Optional(
      Type.Boolean({
        description:
          'Whether the result should be negated or not. If `true`, will turn a `true` result into a `false` result and vice versa.',
        default: false,
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The context values that should be used for constraint evaluation. Use this property instead of `value` for properties that accept multiple values.',
        examples: [['my-app', 'my-other-app']],
      }),
    ),
    value: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'The context value that should be used for constraint evaluation. Use this property instead of `values` for properties that only accept single values.',
        examples: ['my-app'],
      }),
    ),
  },
  {
    ref: 'constraintSchema',
    additionalProperties: false,
    description:
      'A strategy constraint. For more information, refer to [the strategy constraint reference documentation](https://docs.getunleash.io/concepts/activation-strategies#constraints)',
  },
)

export type ConstraintSchema = Static<typeof ConstraintSchemaSchema>

export const AdminSegmentSchemaSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 0, description: 'The ID of this segment', examples: [2] }),
    name: Type.String({ description: 'The name of this segment', examples: ['ios-users'] }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The description for this segment',
          examples: ['IOS users segment'],
        }),
        Type.Null(),
      ]),
    ),
    constraints: Type.Array(ConstraintSchemaSchema, {
      description: 'The list of constraints that are used in this segment',
    }),
    usedInFeatures: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of feature flags that use this segment. The number also includes the any flags with pending change requests that would add this segment.',
          examples: [3],
        }),
        Type.Null(),
      ]),
    ),
    usedInProjects: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description:
            'The number of projects that use this segment. The number includes any projects with pending change requests that would add this segment.',
          examples: [2],
        }),
        Type.Null(),
      ]),
    ),
    project: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The project the segment belongs to. Only present if the segment is a project-specific segment.',
          examples: ['red-vista'],
        }),
        Type.Null(),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Union([
        Type.String({
          description: "The creator's email or username",
          examples: ['someone@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'When the segment was created',
      examples: ['2023-04-12T11:13:31.960Z'],
    }),
  },
  {
    ref: 'adminSegmentSchema',
    additionalProperties: false,
    description: 'A description of a [segment](https://docs.getunleash.io/concepts/segments)',
  },
)

export type AdminSegmentSchema = Static<typeof AdminSegmentSchemaSchema>

export const SdkFlatContextSchemaSchema = Type.Object(
  {
    appName: Type.String({
      minLength: 1,
      description: 'The name of the application.',
      examples: ['My cool application.'],
    }),
    currentTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
        examples: ['2022-07-05T12:56:41+02:00'],
      }),
    ),
    environment: Type.Optional(
      Type.String({ description: 'The environment the app is running in.', deprecated: true }),
    ),
    remoteAddress: Type.Optional(
      Type.String({ description: "The app's IP address", examples: ['192.168.1.1'] }),
    ),
    sessionId: Type.Optional(
      Type.String({
        description: 'An identifier for the current session',
        examples: ['b65e7b23-fec0-4814-a129-0e9861ef18fc'],
      }),
    ),
    userId: Type.Optional(
      Type.String({
        description: 'An identifier for the current user',
        examples: ['username@provider.com'],
      }),
    ),
  },
  { ref: 'sdkFlatContextSchema', description: 'The Unleash context with flattened properties' },
)

export type SdkFlatContextSchema = Static<typeof SdkFlatContextSchemaSchema>

export const OverrideSchemaSchema = Type.Object(
  {
    contextName: Type.String({
      description: 'The name of the context field used to determine overrides',
      examples: ['userId'],
    }),
    values: Type.Array(Type.String(), {
      description: 'Which values that should be overriden',
      examples: [['red', 'blue']],
    }),
  },
  {
    ref: 'overrideSchema',
    additionalProperties: false,
    description:
      'An override for deciding which variant should be assigned to a user based on the context name',
  },
)

export type OverrideSchema = Static<typeof OverrideSchemaSchema>

export const VariantSchemaSchema = Type.Object(
  {
    name: Type.String({
      description: 'The variants name. Is unique for this feature flag',
      examples: ['blue_group'],
    }),
    weight: Type.Number({
      minimum: 0,
      maximum: 1000,
      description:
        'The weight is the likelihood of any one user getting this variant. It is a number between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
    }),
    weightType: Type.Optional(
      Type.Union([Type.Literal('variable'), Type.Literal('fix')], {
        description:
          'Set to fix if this variant must have exactly the weight allocated to it. If the type is variable, the weight will adjust so that the total weight of all variants adds up to 1000',
        examples: ['variable'],
      }),
    ),
    stickiness: Type.Optional(
      Type.String({
        description:
          '[Stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) is how Unleash guarantees that the same user gets the same variant every time',
        examples: ['custom.context.field'],
      }),
    ),
    payload: Type.Optional(
      Type.Object(
        {
          type: Type.Union(
            [
              Type.Literal('json'),
              Type.Literal('csv'),
              Type.Literal('string'),
              Type.Literal('number'),
            ],
            {
              description:
                'The type of the value. Commonly used types are string, number, json and csv.',
            },
          ),
          value: Type.String({ description: 'The actual value of payload' }),
        },
        {
          additionalProperties: false,
          description: 'Extra data configured for this variant',
          examples: [{ type: 'json', value: '{"color": "red"}' }],
        },
      ),
    ),
    overrides: Type.Optional(
      Type.Array(OverrideSchemaSchema, {
        description:
          'Overrides assigning specific variants to specific users. The weighting system automatically assigns users to specific groups for you, but any overrides in this list will take precedence.',
      }),
    ),
  },
  {
    ref: 'variantSchema',
    additionalProperties: false,
    description:
      'A variant allows for further separation of users into segments. See [our excellent documentation](https://docs.getunleash.io/concepts/feature-flag-variants#what-are-variants) for a more detailed description',
  },
)

export type VariantSchema = Static<typeof VariantSchemaSchema>

export const PlaygroundConstraintSchemaSchema = Type.Object(
  {
    contextName: Type.String({
      description: 'The name of the context field that this constraint should apply to.',
      examples: ['appName'],
    }),
    operator: Type.Union(
      [
        Type.Literal('NOT_IN'),
        Type.Literal('IN'),
        Type.Literal('STR_ENDS_WITH'),
        Type.Literal('STR_STARTS_WITH'),
        Type.Literal('STR_CONTAINS'),
        Type.Literal('NUM_EQ'),
        Type.Literal('NUM_GT'),
        Type.Literal('NUM_GTE'),
        Type.Literal('NUM_LT'),
        Type.Literal('NUM_LTE'),
        Type.Literal('DATE_AFTER'),
        Type.Literal('DATE_BEFORE'),
        Type.Literal('SEMVER_EQ'),
        Type.Literal('SEMVER_GT'),
        Type.Literal('SEMVER_LT'),
        Type.Literal('SEMVER_GTE'),
        Type.Literal('SEMVER_LTE'),
        Type.Literal('REGEX'),
        Type.Literal('IN_CIDR'),
      ],
      {
        description:
          'The operator to use when evaluating this constraint. For more information about the various operators, refer to [the strategy constraint operator documentation](https://docs.getunleash.io/concepts/activation-strategies#constraint-operators).',
        examples: ['IN'],
      },
    ),
    caseInsensitive: Type.Optional(
      Type.Boolean({
        description:
          'Whether the operator should be case sensitive or not. Defaults to `false` (being case sensitive).',
        default: false,
      }),
    ),
    inverted: Type.Optional(
      Type.Boolean({
        description:
          'Whether the result should be negated or not. If `true`, will turn a `true` result into a `false` result and vice versa.',
        default: false,
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The context values that should be used for constraint evaluation. Use this property instead of `value` for properties that accept multiple values.',
        examples: [['my-app', 'my-other-app']],
      }),
    ),
    value: Type.Optional(
      Type.String({
        minLength: 1,
        description:
          'The context value that should be used for constraint evaluation. Use this property instead of `values` for properties that only accept single values.',
        examples: ['my-app'],
      }),
    ),
    result: Type.Boolean({ description: 'Whether this was evaluated as true or false.' }),
  },
  {
    ref: 'playgroundConstraintSchema',
    additionalProperties: false,
    description:
      'A strategy constraint. For more information, refer to [the strategy constraint reference documentation](https://docs.getunleash.io/concepts/activation-strategies#constraints)',
  },
)

export type PlaygroundConstraintSchema = Static<typeof PlaygroundConstraintSchemaSchema>

export const PlaygroundSegmentSchemaSchema = Type.Object(
  {
    id: Type.Integer({ description: "The segment's id." }),
    name: Type.String({ description: 'The name of the segment.', examples: ['segment A'] }),
    result: Type.Boolean({ description: 'Whether this was evaluated as true or false.' }),
    constraints: Type.Array(PlaygroundConstraintSchemaSchema, {
      description: 'The list of constraints in this segment.',
    }),
  },
  {
    ref: 'playgroundSegmentSchema',
    additionalProperties: false,
    description: 'The evaluated result of a segment as used by the Playground.',
  },
)

export type PlaygroundSegmentSchema = Static<typeof PlaygroundSegmentSchemaSchema>

export const ParametersSchemaSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'parametersSchema',
  description: 'A list of parameters for a strategy',
})

export type ParametersSchema = Static<typeof ParametersSchemaSchema>

export const PlaygroundStrategySchemaSchema = Type.Object(
  {
    name: Type.String({ description: "The strategy's name." }),
    title: Type.Optional(
      Type.String({
        description: "Description of the feature's purpose.",
        examples: ['Beta rollout'],
      }),
    ),
    id: Type.String({
      description: "The strategy's id.",
      examples: ['3AECCF7E-FF82-4174-8287-8EBE06079A50'],
    }),
    result: Type.Union(
      [
        Type.Object(
          {
            evaluationStatus: Type.Union(
              [Type.Literal('incomplete'), Type.Literal('unevaluated')],
              {
                description:
                  "Signals that this strategy could not be evaluated. This is most likely because you're using a custom strategy that Unleash doesn't know about. The `unevaluated` result is also returned if the strategy is disabled.",
              },
            ),
            enabled: Type.Union([Type.Literal(false), Type.Literal('unknown')], {
              description:
                "Whether this strategy resolves to `false` or if it might resolve to `true`. Because Unleash can't evaluate the strategy, it can't say for certain whether it will be `true`, but if you have failing constraints or segments, it _can_ determine that your strategy would be `false`.",
            }),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            evaluationStatus: Type.Literal('complete', {
              description: 'Signals that this strategy was evaluated successfully.',
            }),
            enabled: Type.Boolean({
              description: 'Whether this strategy evaluates to true or not.',
            }),
            variant: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    name: Type.String({
                      description:
                        "The variant's name. If there is no variant or if the toggle is disabled, this will be `disabled`",
                      examples: ['red-variant'],
                    }),
                    enabled: Type.Boolean({
                      description:
                        "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
                    }),
                    payload: Type.Optional(
                      Type.Object(
                        {
                          type: Type.Union(
                            [
                              Type.Literal('json'),
                              Type.Literal('csv'),
                              Type.Literal('string'),
                              Type.Literal('number'),
                            ],
                            { description: 'The format of the payload.' },
                          ),
                          value: Type.String({
                            description: 'The payload value stringified.',
                            examples: ['{"property": "value"}'],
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
                    description:
                      "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of the feature's defined variants.",
                    examples: [{ name: 'green', enabled: true }],
                  },
                ),
                Type.Null(),
              ]),
            ),
            variants: Type.Optional(
              Type.Array(VariantSchemaSchema, { description: 'The feature variants.' }),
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
    disabled: Type.Union([
      Type.Boolean({
        description: "The strategy's status. Disabled strategies are not evaluated",
        examples: [false],
      }),
      Type.Null(),
    ]),
    segments: Type.Array(PlaygroundSegmentSchemaSchema, {
      description: "The strategy's segments and their evaluation results.",
    }),
    constraints: Type.Array(PlaygroundConstraintSchemaSchema, {
      description: "The strategy's constraints and their evaluation results.",
    }),
    parameters: ParametersSchemaSchema,
    links: Type.Object(
      {
        edit: Type.String({
          examples: [
            '/projects/some-project/features/some-feature/strategies/edit?environmentId=some-env&strategyId= 3AECCF7E-FF82-4174-8287-8EBE06079A50',
          ],
        }),
      },
      { description: 'A set of links to actions you can perform on this strategy' },
    ),
  },
  {
    ref: 'playgroundStrategySchema',
    additionalProperties: false,
    description: 'An evaluated feature flag strategy as used by the Playground',
  },
)

export type PlaygroundStrategySchema = Static<typeof PlaygroundStrategySchemaSchema>

export const AdvancedPlaygroundEnvironmentFeatureSchemaSchema = Type.Object(
  {
    name: Type.String({ description: "The feature's name.", examples: ['my-feature'] }),
    environment: Type.String({
      description: "The feature's environment.",
      examples: ['development'],
    }),
    context: SdkFlatContextSchemaSchema,
    projectId: Type.String({
      description: 'The ID of the project that contains this feature.',
      examples: ['my-project'],
    }),
    strategies: Type.Object(
      {
        result: Type.Union([Type.Boolean(), Type.Literal('unknown')], {
          description:
            "The cumulative results of all the feature's strategies. Can be `true`,\n                                  `false`, or `unknown`.\n                                  This property will only be `unknown`\n                                  if one or more of the strategies can't be fully evaluated and the rest of the strategies\n                                  all resolve to `false`.",
        }),
        data: Type.Array(PlaygroundStrategySchemaSchema, {
          description: 'The strategies that apply to this feature.',
        }),
      },
      {
        additionalProperties: false,
        description: "Feature's applicable strategies and cumulative results of the strategies",
      },
    ),
    isEnabledInCurrentEnvironment: Type.Boolean({
      description:
        'Whether the feature is active and would be evaluated in the provided environment in a normal SDK context.',
    }),
    isEnabled: Type.Boolean({
      description:
        "Whether this feature is enabled or not in the current environment.\n                          If a feature can't be fully evaluated (that is, `strategies.result` is `unknown`),\n                          this will be `false` to align with how client SDKs treat unresolved feature states.",
      examples: [true],
    }),
    variant: Type.Union([
      Type.Object(
        {
          name: Type.String({
            description:
              "The variant's name. If there is no variant or if the flag is disabled, this will be `disabled`",
            examples: ['red-variant'],
          }),
          enabled: Type.Boolean({
            description:
              "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
          }),
          payload: Type.Optional(
            Type.Object(
              {
                type: Type.String({ description: 'The format of the payload.' }),
                value: Type.String({
                  description: 'The payload value stringified.',
                  examples: ['{"property": "value"}'],
                }),
              },
              {
                additionalProperties: false,
                description: 'An optional payload attached to the variant.',
              },
            ),
          ),
          feature_enabled: Type.Optional(
            Type.Boolean({
              description:
                'Whether the feature is enabled or not. If the feature is disabled, this property will be `false`',
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of the feature's defined variants.",
          examples: [{ name: 'green', enabled: true }],
        },
      ),
      Type.Null(),
    ]),
    variants: Type.Array(VariantSchemaSchema, { description: 'The feature variants.' }),
  },
  {
    ref: 'advancedPlaygroundEnvironmentFeatureSchema',
    additionalProperties: false,
    description: 'A simplified feature flag model intended for the Unleash playground.',
  },
)

export type AdvancedPlaygroundEnvironmentFeatureSchema = Static<
  typeof AdvancedPlaygroundEnvironmentFeatureSchemaSchema
>

export const AdvancedPlaygroundFeatureSchemaSchema = Type.Object(
  {
    name: Type.String({ description: "The feature's name.", examples: ['my-feature'] }),
    projectId: Type.String({
      description: 'The ID of the project that contains this feature.',
      examples: ['my-project'],
    }),
    environments: Type.Record(
      Type.String(),
      Type.Array(AdvancedPlaygroundEnvironmentFeatureSchemaSchema),
      { description: 'The lists of features that have been evaluated grouped by environment.' },
    ),
  },
  {
    ref: 'advancedPlaygroundFeatureSchema',
    additionalProperties: false,
    description: 'A simplified feature flag model intended for the Unleash playground.',
  },
)

export type AdvancedPlaygroundFeatureSchema = Static<typeof AdvancedPlaygroundFeatureSchemaSchema>

export const SdkContextSchemaSchema = Type.Object(
  {
    appName: Type.String({
      minLength: 1,
      description: 'The name of the application.',
      examples: ['My cool application.'],
    }),
    currentTime: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
        examples: ['2022-07-05T12:56:41+02:00'],
      }),
    ),
    environment: Type.Optional(
      Type.String({ description: 'The environment the app is running in.', deprecated: true }),
    ),
    properties: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Additional Unleash context properties',
        examples: [{ customContextField: 'this is one!', otherCustomField: '3' }],
      }),
    ),
    remoteAddress: Type.Optional(
      Type.String({ description: "The app's IP address", examples: ['192.168.1.1'] }),
    ),
    sessionId: Type.Optional(
      Type.String({
        description: 'An identifier for the current session',
        examples: ['b65e7b23-fec0-4814-a129-0e9861ef18fc'],
      }),
    ),
    userId: Type.Optional(
      Type.String({
        description: 'An identifier for the current user',
        examples: ['username@provider.com'],
      }),
    ),
  },
  { ref: 'sdkContextSchema', description: 'The Unleash context as modeled in client SDKs' },
)

export type SdkContextSchema = Static<typeof SdkContextSchemaSchema>

export const AdvancedPlaygroundRequestSchemaSchema = Type.Object(
  {
    environments: Type.Array(Type.String({ pattern: '^[a-zA-Z0-9~_.-]+$', minLength: 1 }), {
      minItems: 1,
      description: 'The environments to evaluate toggles in.',
      examples: [['development', 'production']],
    }),
    projects: Type.Optional(
      Type.Union(
        [
          Type.Array(Type.String(), {
            description: 'A list of projects to check for toggles in.',
            examples: [['my-project']],
          }),
          Type.Literal('*', { description: 'Check toggles in all projects.' }),
        ],
        { description: 'A list of projects to check for toggles in.' },
      ),
    ),
    context: SdkContextSchemaSchema,
  },
  {
    ref: 'advancedPlaygroundRequestSchema',
    description:
      'Data for the playground API to evaluate toggles in advanced mode with environment and context multi selection',
  },
)

export type AdvancedPlaygroundRequestSchema = Static<typeof AdvancedPlaygroundRequestSchemaSchema>

export const AdvancedPlaygroundResponseSchemaSchema = Type.Object(
  {
    input: AdvancedPlaygroundRequestSchemaSchema,
    features: Type.Array(AdvancedPlaygroundFeatureSchemaSchema, {
      description: 'The list of features that have been evaluated.',
    }),
    warnings: Type.Optional(
      Type.Object(
        {
          invalidContextProperties: Type.Optional(
            Type.Array(Type.String(), {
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
    ref: 'advancedPlaygroundResponseSchema',
    additionalProperties: false,
    description: 'The state of all features given the provided input.',
  },
)

export type AdvancedPlaygroundResponseSchema = Static<typeof AdvancedPlaygroundResponseSchemaSchema>

export const ApiTokenSchemaSchema = Type.Object(
  {
    appName: Type.Optional(
      Type.String({
        description:
          'The immutable appName of the explicitly associated Application, when configured.',
        examples: ['checkout-service'],
      }),
    ),
    secret: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The token used for authentication.',
          examples: ['project:environment.xyzrandomstring'],
        }),
        Type.Null(),
      ]),
    ),
    tokenName: Type.String({
      description: 'A unique name for this particular token',
      examples: ['some-user'],
    }),
    type: Type.Union(
      [
        Type.Literal('client'),
        Type.Literal('admin'),
        Type.Literal('frontend'),
        Type.Literal('backend'),
      ],
      { description: 'The type of API token', examples: ['client'] },
    ),
    environment: Type.Optional(
      Type.String({
        description: 'The environment the token has access to.',
        examples: ['development'],
        default: 'development',
      }),
    ),
    project: Type.Optional(
      Type.String({
        description: 'The project this token belongs to.',
        examples: ['developerexperience'],
      }),
    ),
    projects: Type.Array(Type.String(), {
      description:
        'The list of projects this token has access to. If the token has access to specific projects they will be listed here. If the token has access to all projects it will be represented as `[*]`',
      examples: [['developerexperience', 'enterprisegrowth']],
    }),
    expiresAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "The token's expiration date. NULL if the token doesn't have an expiration set.",
          examples: ['2023-04-19T08:15:14.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'When the token was created.',
      examples: ['2023-04-19T08:15:14.000Z'],
    }),
    seenAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When the token was last seen/used to authenticate with. NULL if the token has not yet been used for authentication.',
          examples: ['2023-04-19T08:15:14.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    alias: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Alias is no longer in active use and will often be NULL. It's kept around as a way of allowing old proxy tokens created with the old metadata format to keep working.",
          examples: ['randomid-or-some-alias'],
        }),
        Type.Null(),
      ]),
    ),
    secure: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'True if using the new api token format. This means copy token will no longer work',
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'apiTokenSchema',
    additionalProperties: false,
    description:
      'An overview of an [Unleash API token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys).',
  },
)

export type ApiTokenSchema = Static<typeof ApiTokenSchemaSchema>

export const ApiTokensSchemaSchema = Type.Object(
  { tokens: Type.Array(ApiTokenSchemaSchema, { description: 'A list of Unleash API tokens.' }) },
  {
    ref: 'apiTokensSchema',
    additionalProperties: false,
    description:
      'An object with [Unleash API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys)',
  },
)

export type ApiTokensSchema = Static<typeof ApiTokensSchemaSchema>

export const ApplicationCreatedSchemaSchema = Type.Object(
  {
    appName: Type.String({
      description: 'The name SDKs report and tokens link to.',
      examples: ['checkout-service'],
    }),
    description: Type.Union([
      Type.String({
        description: 'What the application does.',
        examples: ['Payment and basket service'],
      }),
      Type.Null(),
    ]),
    createdAt: Type.String({
      format: 'date-time',
      description: 'When the application was created.',
      examples: ['2026-11-20T09:12:00.000Z'],
    }),
  },
  {
    ref: 'applicationCreatedSchema',
    additionalProperties: false,
    description: 'An application that was created in Unleash.',
  },
)

export type ApplicationCreatedSchema = Static<typeof ApplicationCreatedSchemaSchema>

export const ApplicationEnvironmentInstancesSchemaSchema = Type.Object(
  {
    instances: Type.Array(
      Type.Object(
        {
          instanceId: Type.String({
            description:
              'A unique identifier identifying the instance of the application running the SDK. Often changes based on execution environment. For instance: two pods in Kubernetes will have two different instanceIds',
            examples: ['b77f3d13-5f48-4a7b-a3f4-a449b97ce43a'],
          }),
          sdkVersion: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
                examples: ['unleash-client-java:7.0.0'],
              }),
              Type.Null(),
            ]),
          ),
          clientIp: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'An IP address identifying the instance of the application running the SDK',
                examples: ['192.168.0.1'],
              }),
              Type.Null(),
            ]),
          ),
          lastSeen: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'The last time the application environment instance was seen',
              examples: ['2023-04-19T08:15:14.000Z'],
            }),
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'A list of instances' },
    ),
  },
  {
    ref: 'applicationEnvironmentInstancesSchema',
    additionalProperties: false,
    description:
      'Data about an application environment instances that are connected to Unleash via an SDK.',
  },
)

export type ApplicationEnvironmentInstancesSchema = Static<
  typeof ApplicationEnvironmentInstancesSchemaSchema
>

export const ApplicationEnvironmentIssuesSchemaSchema = Type.Object(
  {
    missingFeatures: Type.Array(Type.String(), {
      description: 'The list of features that are missing in Unleash',
      examples: [['feature1', 'feature2']],
    }),
    outdatedSdks: Type.Array(Type.String(), {
      description: 'The list of used SDKs that are outdated',
      examples: [['unleash-client-node:5.4.0', 'unleash-client-node:5.3.0']],
    }),
  },
  {
    ref: 'applicationEnvironmentIssuesSchema',
    additionalProperties: false,
    description: 'This list of issues that might be wrong with the application',
  },
)

export type ApplicationEnvironmentIssuesSchema = Static<
  typeof ApplicationEnvironmentIssuesSchemaSchema
>

export const ApplicationOverviewEnvironmentSchemaSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the application environment',
      examples: ['production'],
    }),
    instanceCount: Type.Number({
      description: 'The number of instances of the application environment',
      examples: [5],
    }),
    sdks: Type.Array(Type.String(), {
      description: 'SDKs used in the application environment',
      examples: [['unleash-client-node:5.4.0', 'unleash-client-node:5.3.0']],
    }),
    frontendSdks: Type.Array(Type.String(), {
      description: 'Frontend SDKs used in the application environment',
      examples: [['unleash-client-js:3.7.5']],
    }),
    backendSdks: Type.Array(Type.String(), {
      description: 'Backend SDKs used in the application environment',
      examples: [['unleash-client-node:5.4.0']],
    }),
    lastSeen: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'The last time the application environment was seen',
        examples: ['2023-04-19T08:15:14.000Z'],
      }),
      Type.Null(),
    ]),
    issues: ApplicationEnvironmentIssuesSchemaSchema,
  },
  {
    ref: 'applicationOverviewEnvironmentSchema',
    additionalProperties: false,
    description: 'Data about an application environment',
  },
)

export type ApplicationOverviewEnvironmentSchema = Static<
  typeof ApplicationOverviewEnvironmentSchemaSchema
>

export const ApplicationOverviewIssuesSchemaSchema = Type.Object(
  {
    missingStrategies: Type.Array(Type.String(), {
      description: 'The list of strategies that are missing from Unleash',
      examples: [['feature1', 'feature2']],
    }),
  },
  {
    ref: 'applicationOverviewIssuesSchema',
    additionalProperties: false,
    description: 'This list of issues that might be wrong with the application',
  },
)

export type ApplicationOverviewIssuesSchema = Static<typeof ApplicationOverviewIssuesSchemaSchema>

export const ApplicationOverviewSchemaSchema = Type.Object(
  {
    projects: Type.Array(Type.String(), {
      description: 'The list of projects the application has been using.',
      examples: [['default', 'payment']],
    }),
    featureCount: Type.Number({
      description: 'The number of features the application has been using.',
      examples: [5],
    }),
    environments: Type.Array(ApplicationOverviewEnvironmentSchemaSchema, {
      description: 'The list of environments the application has been using.',
    }),
    issues: ApplicationOverviewIssuesSchemaSchema,
  },
  {
    ref: 'applicationOverviewSchema',
    additionalProperties: false,
    description: "Data about an application that's connected to Unleash via an SDK.",
  },
)

export type ApplicationOverviewSchema = Static<typeof ApplicationOverviewSchemaSchema>

export const ApplicationUsageSchemaSchema = Type.Object(
  {
    project: Type.String({ description: 'Name of the project', examples: ['main-project'] }),
    environments: Type.Array(Type.String(), {
      description: 'Which environments have been accessed in this project.',
      examples: [['development', 'production']],
    }),
  },
  {
    ref: 'applicationUsageSchema',
    additionalProperties: false,
    description: 'Data about an project that have been used by applications.',
  },
)

export type ApplicationUsageSchema = Static<typeof ApplicationUsageSchemaSchema>

export const ApplicationSchemaSchema = Type.Object(
  {
    appName: Type.String({ description: 'Name of the application', examples: ['accounting'] }),
    sdkVersion: Type.Optional(
      Type.String({
        description:
          'Which SDK and version the application reporting uses. Typically represented as `<identifier>:<version>`',
        examples: ['unleash-client-java:8.0.0'],
      }),
    ),
    strategies: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Which [strategies](https://docs.getunleash.io/concepts#activation-strategies) the application has loaded. Useful when trying to figure out if your [custom strategy](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) has been loaded in the SDK',
        examples: [['standard', 'gradualRollout', 'mySpecialCustomStrategy']],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Extra information added about the application reporting the metrics. Only present if added via the Unleash Admin interface',
        examples: ['Application for reporting page visits'],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'A link to reference the application reporting the metrics. Could for instance be a GitHub link to the repository of the application',
        examples: ['https://github.com/Unleash/unleash-proxy-client-js'],
      }),
    ),
    color: Type.Optional(
      Type.String({
        description:
          "The CSS color that is used to color the application's entry in the application list",
        examples: ['red'],
      }),
    ),
    icon: Type.Optional(
      Type.String({
        description:
          "An URL to an icon file to be used for the applications's entry in the application list",
        examples: ['https://github.com/favicon.ico'],
      }),
    ),
    usage: Type.Optional(
      Type.Array(ApplicationUsageSchemaSchema, {
        description: 'The list of projects the application has been using.',
      }),
    ),
  },
  {
    ref: 'applicationSchema',
    additionalProperties: false,
    description: "Data about an application that's connected to Unleash via an SDK.",
  },
)

export type ApplicationSchema = Static<typeof ApplicationSchemaSchema>

export const ApplicationsSchemaSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'The total number of project applications.',
      examples: [50],
    }),
    applications: Type.Array(ApplicationSchemaSchema, {
      description: 'The list of applications that have connected to this Unleash instance.',
    }),
  },
  {
    ref: 'applicationsSchema',
    additionalProperties: false,
    description:
      'An object containing a list of applications that have connected to Unleash via an SDK.',
  },
)

export type ApplicationsSchema = Static<typeof ApplicationsSchemaSchema>

export const BatchFeaturesSchemaSchema = Type.Object(
  {
    features: Type.Array(Type.String(), {
      description: 'List of feature flag names',
      examples: [['my-feature-4', 'my-feature-5', 'my-feature-6']],
    }),
  },
  { ref: 'batchFeaturesSchema', description: 'A list of feature flag names for batch operations' },
)

export type BatchFeaturesSchema = Static<typeof BatchFeaturesSchemaSchema>

export const BatchStaleSchemaSchema = Type.Object(
  {
    features: Type.Array(
      Type.String({ description: 'A feature name', examples: ['my-feature-5'] }),
      {
        description: 'A list of features to mark as (not) stale',
        examples: [['my-feature-1', 'my-feature-2', 'my-feature-3']],
      },
    ),
    stale: Type.Boolean({
      description:
        'Whether the list of features should be marked as stale or not stale. If `true`, the features will be marked as stale. If `false`, the features will be marked as not stale.',
      examples: [true],
    }),
  },
  {
    ref: 'batchStaleSchema',
    description:
      'A list of features to operate on and whether they should be marked as stale or as not stale.',
  },
)

export type BatchStaleSchema = Static<typeof BatchStaleSchemaSchema>

export const DateSchemaSchema = Type.Union(
  [
    Type.String({
      format: 'date-time',
      description:
        'An [RFC-3339](https://www.rfc-editor.org/rfc/rfc3339.html)-compliant timestamp.',
      examples: ['2023-07-27T11:23:44Z'],
    }),
    Type.Integer({
      description: 'A [UNIX timestamp](https://en.wikipedia.org/wiki/Unix_time).',
      examples: [1690449593],
    }),
  ],
  {
    ref: 'dateSchema',
    description: 'A representation of a date. Either as a date-time string or as a UNIX timestamp.',
  },
)

export type DateSchema = Static<typeof DateSchemaSchema>

export const BulkRegistrationSchemaSchema = Type.Object(
  {
    connectVia: Type.Optional(
      Type.Array(Type.Object({ appName: Type.String(), instanceId: Type.String() }), {
        description:
          'A list of applications this app registration has been registered through. If connected directly to Unleash, this is an empty list. \n This can be used in later visualizations to tell how many levels of proxy or Edge instances our SDKs have connected through',
        examples: [[{ appName: 'unleash-edge', instanceId: 'edge-pod-bghzv5' }]],
      }),
    ),
    appName: Type.String({
      description: 'The name of the application that is evaluating toggles',
      examples: ['Ingress load balancer'],
    }),
    environment: Type.String({
      description: 'Which environment the application is running in',
      examples: ['development'],
    }),
    instanceId: Type.String({
      description:
        'A [(somewhat) unique identifier](https://docs.getunleash.io/sdks/node#advanced-usage) for the application',
      examples: ['application-name-dacb1234'],
    }),
    interval: Type.Optional(
      Type.Number({
        description: 'How often (in seconds) the application refreshes its features',
        examples: [10],
      }),
    ),
    started: Type.Optional(DateSchemaSchema),
    strategies: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Enabled [strategies](https://docs.getunleash.io/concepts/activation-strategies) in the application',
        examples: [['standard', 'gradualRollout']],
      }),
    ),
    projects: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of projects used in the application',
        examples: [['projectA', 'projectB']],
      }),
    ),
    sdkVersion: Type.Optional(
      Type.String({
        description: 'The version the sdk is running. Typically <client>:<version>',
        examples: ['unleash-client-java:8.0.0'],
      }),
    ),
    sdkType: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('frontend'), Type.Literal('backend')], {
          description: 'The sdk type',
          examples: ['backend'],
        }),
        Type.Null(),
      ]),
    ),
    sdkFlavor: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider), forwarded by Edge so adoption of the integration can be tracked alongside sdkVersion.',
        examples: ['unleash-openfeature-node-provider'],
      }),
    ),
    sdkFlavorVersion: Type.Optional(
      Type.String({
        maxLength: 32,
        description: 'The version of the integration identified by sdkFlavor.',
        examples: ['1.0.1'],
      }),
    ),
  },
  {
    ref: 'bulkRegistrationSchema',
    description:
      "An application registration. Defines the format POSTed by our backend SDKs when they're starting up",
  },
)

export type BulkRegistrationSchema = Static<typeof BulkRegistrationSchemaSchema>

export const ClientMetricsEnvSchemaSchema = Type.Object(
  {
    featureName: Type.String({
      description: 'Name of the feature checked by the SDK',
      examples: ['my.special.feature'],
    }),
    appName: Type.String({
      description: 'The name of the application the SDK is being used in',
      examples: ['accounting'],
    }),
    environment: Type.String({
      description: 'Which environment the SDK is being used in',
      examples: ['development'],
    }),
    timestamp: Type.Optional(DateSchemaSchema),
    yes: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'How many times the toggle evaluated to true',
        examples: [974],
      }),
    ),
    no: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'How many times the toggle evaluated to false',
        examples: [50],
      }),
    ),
    variants: Type.Optional(
      Type.Record(Type.String(), Type.Integer({ minimum: 0 }), {
        description: 'How many times each variant was returned',
        examples: [{ variantA: 15, variantB: 25, variantC: 5 }],
      }),
    ),
  },
  {
    ref: 'clientMetricsEnvSchema',
    description: 'Used for reporting feature evaluation results from SDKs',
  },
)

export type ClientMetricsEnvSchema = Static<typeof ClientMetricsEnvSchemaSchema>

export const ImpactMetricsSchemaSchema = Type.Union(
  [
    Type.Object({
      name: Type.String({ description: 'Name of the impact metric', examples: ['my-counter'] }),
      help: Type.String({
        description: 'Human-readable description of what the metric measures',
        examples: ['Counts the number of operations'],
      }),
      type: Type.Union([Type.Literal('counter'), Type.Literal('gauge')], {
        description: 'Type of the metric',
        examples: ['counter'],
      }),
      samples: Type.Array(
        Type.Object(
          {
            value: Type.Number({ description: 'The value of the metric sample', examples: [10] }),
            labels: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.String(), Type.Number()]), {
                description: 'Optional labels for the metric sample',
                examples: [{ application: 'my-app', environment: 'production' }],
              }),
            ),
          },
          { description: 'A sample of a numeric metric with a value and optional labels' },
        ),
        { description: 'Samples of the numeric metric' },
      ),
    }),
    Type.Object({
      name: Type.String({ description: 'Name of the impact metric', examples: ['my-histogram'] }),
      help: Type.String({
        description: 'Human-readable description of what the metric measures',
        examples: ['Measures request duration'],
      }),
      type: Type.Literal('histogram', {
        description: 'Type of the metric',
        examples: ['histogram'],
      }),
      samples: Type.Array(
        Type.Object(
          {
            count: Type.Number({ description: 'Total count of observations', examples: [100] }),
            sum: Type.Number({ description: 'Sum of all observed values', examples: [1500] }),
            buckets: Type.Array(
              Type.Object({
                le: Type.Union([Type.Number(), Type.Literal('+Inf')], {
                  description: 'Upper bound of the bucket',
                  examples: [0.5],
                }),
                count: Type.Number({
                  description: 'Count of observations in this bucket',
                  examples: [30],
                }),
              }),
              { description: 'Histogram buckets' },
            ),
            labels: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.String(), Type.Number()]), {
                description: 'Optional labels for the metric sample',
                examples: [{ application: 'my-app', environment: 'production' }],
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
  { ref: 'impactMetricsSchema', description: 'Used for reporting impact metrics from SDKs' },
)

export type ImpactMetricsSchema = Static<typeof ImpactMetricsSchemaSchema>

export const BulkMetricsSchemaSchema = Type.Object(
  {
    applications: Type.Array(BulkRegistrationSchemaSchema, {
      description: 'A list of applications registered by an Unleash SDK',
    }),
    metrics: Type.Array(ClientMetricsEnvSchemaSchema, {
      description:
        'a list of client usage metrics registered by downstream providers. (Typically Unleash Edge)',
    }),
    impactMetrics: Type.Optional(
      Type.Array(ImpactMetricsSchemaSchema, {
        description:
          'a list of custom impact metrics registered by downstream providers. (Typically Unleash Edge)',
      }),
    ),
    seenTokens: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of API tokens observed by downstream providers. (Typically Unleash Edge)',
      }),
    ),
  },
  {
    ref: 'bulkMetricsSchema',
    description:
      'A batch of metrics accumulated by Edge (or other compatible applications). Includes both application registrations as well usage metrics from clients',
  },
)

export type BulkMetricsSchema = Static<typeof BulkMetricsSchemaSchema>

export const BulkToggleFeaturesSchemaSchema = Type.Object(
  {
    features: Type.Array(Type.String({ description: 'The feature name we want to toggle' }), {
      description: 'The features that we want to bulk toggle',
      examples: [['feature-a', 'feature-b']],
    }),
  },
  {
    ref: 'bulkToggleFeaturesSchema',
    description: 'The feature list used for bulk toggle operations',
  },
)

export type BulkToggleFeaturesSchema = Static<typeof BulkToggleFeaturesSchemaSchema>

export const ChangePasswordSchemaSchema = Type.Object(
  {
    token: Type.String({
      description:
        'A reset token used to validate that the user is allowed to change the password.',
      examples: ['$2a$15$QzeW/y5/MEppCWVEkoX5euejobYOLSd4We21LQjjKlWH9l2I3wCke'],
    }),
    password: Type.String({
      description: 'The new password for the user',
      examples: ['correct horse battery staple'],
    }),
  },
  {
    ref: 'changePasswordSchema',
    additionalProperties: false,
    description: 'Change password as long as the token is a valid token',
  },
)

export type ChangePasswordSchema = Static<typeof ChangePasswordSchemaSchema>

export const ClientApplicationSchemaSchema = Type.Object(
  {
    appName: Type.String({
      minLength: 1,
      description:
        'An identifier for the app that uses the sdk, should be static across SDK restarts',
      examples: ['example-app'],
    }),
    instanceId: Type.Optional(
      Type.String({
        description:
          'A unique identifier identifying the instance of the application running the SDK. Often changes based on execution environment. For instance: two pods in Kubernetes will have two different instanceIds',
        examples: ['b77f3d13-5f48-4a7b-a3f4-a449b97ce43a'],
      }),
    ),
    sdkVersion: Type.Optional(
      Type.String({
        description:
          'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
        examples: ['unleash-client-java:7.0.0'],
      }),
    ),
    platformName: Type.Optional(
      Type.String({
        description:
          'The platform the application is running on. For languages that compile to binaries, this can be omitted',
        examples: ['.NET Core'],
      }),
    ),
    platformVersion: Type.Optional(
      Type.String({
        description:
          'The version of the platform the application is running on. Languages that compile to binaries, this is expected to be the compiler version used to assemble the binary.',
        examples: ['3.1'],
      }),
    ),
    yggdrasilVersion: Type.Optional(
      Type.String({
        description:
          'The semantic version of the Yggdrasil engine used by the client. If the client is using a native engine this can be omitted.',
        examples: ['1.0.0'],
      }),
    ),
    specVersion: Type.Optional(
      Type.String({
        description: 'The version of the Unleash client specification the client supports',
        examples: ['3.0.0'],
      }),
    ),
    sdkFlavor: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider). Sent so adoption of the integration can be tracked alongside sdkVersion.',
        examples: ['unleash-openfeature-node-provider'],
      }),
    ),
    sdkFlavorVersion: Type.Optional(
      Type.String({
        maxLength: 32,
        description:
          'The version of the integration identified by sdk flavor, that has been built on top of an Unleash SDK',
        examples: ['1.0.1'],
      }),
    ),
    interval: Type.Number({
      minimum: 0,
      description: 'How often (in seconds) does the client refresh its toggles',
      examples: [10],
    }),
    started: Type.Union([Type.String({ format: 'date-time' }), Type.Number()], {
      description: 'Either an RFC-3339 timestamp or a unix timestamp in seconds',
      examples: ['2023-06-13T16:35:00.000Z'],
    }),
    strategies: Type.Array(Type.String(), {
      description: 'Which strategies the SDKs runtime knows about',
      examples: [['default', 'gradualRollout', 'remoteAddress']],
    }),
  },
  {
    ref: 'clientApplicationSchema',
    description: 'A client application is an instance of one of our SDKs',
  },
)

export type ClientApplicationSchema = Static<typeof ClientApplicationSchemaSchema>

export const StrategyVariantSchemaSchema = Type.Object(
  {
    name: Type.String({
      description: 'The variant name. Must be unique for this feature flag',
      examples: ['blue_group'],
    }),
    weight: Type.Integer({
      minimum: 0,
      maximum: 1000,
      description:
        'The weight is the likelihood of any one user getting this variant. It is an integer between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
    }),
    weightType: Type.Union([Type.Literal('variable'), Type.Literal('fix')], {
      description:
        'Set to `fix` if this variant must have exactly the weight allocated to it. If the type is `variable`, the weight will adjust so that the total weight of all variants adds up to 1000. Refer to the [variant weight documentation](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight).',
      examples: ['fix'],
    }),
    stickiness: Type.String({
      description:
        'The [stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) to use for distribution of this variant. Stickiness is how Unleash guarantees that the same user gets the same variant every time',
      examples: ['custom.context.field'],
    }),
    payload: Type.Optional(
      Type.Object(
        {
          type: Type.Union(
            [
              Type.Literal('json'),
              Type.Literal('csv'),
              Type.Literal('string'),
              Type.Literal('number'),
            ],
            {
              description:
                'The type of the value. Commonly used types are string, number, json and csv.',
            },
          ),
          value: Type.String({ description: 'The actual value of payload' }),
        },
        {
          description: 'Extra data configured for this variant',
          examples: [{ type: 'json', value: '{"color": "red"}' }],
        },
      ),
    ),
  },
  {
    ref: 'strategyVariantSchema',
    additionalProperties: false,
    description:
      'Strategy variants allow you to attach any data to strategies instead of only returning `true`/`false`. Strategy variants take precedence over environment-level variants.',
  },
)

export type StrategyVariantSchema = Static<typeof StrategyVariantSchemaSchema>

export const FeatureStrategySchemaSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'A uuid for the feature strategy',
        examples: ['6b5157cb-343a-41e7-bfa3-7b4ec3044840'],
      }),
    ),
    name: Type.String({
      description: 'The name or type of strategy',
      examples: ['flexibleRollout'],
    }),
    title: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A descriptive title for the strategy',
          examples: ['Gradual Rollout 25-Prod'],
        }),
        Type.Null(),
      ]),
    ),
    disabled: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    featureName: Type.Optional(
      Type.String({
        description: 'The name or feature the strategy is attached to',
        examples: ['myAwesomeFeature'],
      }),
    ),
    sortOrder: Type.Optional(
      Type.Number({ description: 'The order of the strategy in the list', examples: [9999] }),
    ),
    segments: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'A list of segment ids attached to the strategy',
        examples: [[1, 2]],
      }),
    ),
    constraints: Type.Optional(
      Type.Array(ConstraintSchemaSchema, {
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      }),
    ),
    variants: Type.Optional(
      Type.Array(StrategyVariantSchemaSchema, { description: 'Strategy level variants' }),
    ),
    parameters: Type.Optional(ParametersSchemaSchema),
  },
  {
    ref: 'featureStrategySchema',
    additionalProperties: false,
    description: 'A single activation strategy configuration schema for a feature',
  },
)

export type FeatureStrategySchema = Static<typeof FeatureStrategySchemaSchema>

export const DependentFeatureSchemaSchema = Type.Object(
  {
    feature: Type.String({
      description: 'The name of the feature we depend on.',
      examples: ['parent_feature'],
    }),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the parent feature should be enabled. When `false` variants are ignored. `true` by default.',
        examples: [false],
      }),
    ),
    variants: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of variants the parent feature should resolve to. Leave empty when you only want to check the `enabled` status.',
        examples: [['variantA', 'variantB']],
      }),
    ),
  },
  {
    ref: 'dependentFeatureSchema',
    additionalProperties: false,
    description: 'Feature dependency on a parent feature in read model',
  },
)

export type DependentFeatureSchema = Static<typeof DependentFeatureSchemaSchema>

export const ClientFeatureSchemaSchema = Type.Object(
  {
    name: Type.String({
      description: 'The unique name of a feature flag. Is validated to be URL safe on creation',
      examples: ['new.payment.flow.stripe'],
    }),
    type: Type.Optional(
      Type.String({
        description:
          'What kind of feature flag is this. Refer to the documentation on [feature flag types](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types) for more information',
        examples: ['release'],
      }),
    ),
    enabled: Type.Boolean({
      description:
        'Whether the feature flag is enabled for the current API key or not. This is ANDed with the evaluation results of the strategies list, so if this is false, the evaluation result will always be false',
      examples: [true],
    }),
    impressionData: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Set to true if SDKs should trigger [impression events](https://docs.getunleash.io/concepts/impression-data) when this flag is evaluated',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    project: Type.Optional(
      Type.String({
        description: 'Which project this feature flag belongs to',
        examples: ['new.payment.flow'],
      }),
    ),
    strategies: Type.Optional(
      Type.Array(FeatureStrategySchemaSchema, {
        description:
          'Evaluation strategies for this flag. Each entry in this list will be evaluated and ORed together',
      }),
    ),
    variants: Type.Optional(
      Type.Union([
        Type.Array(VariantSchemaSchema, {
          description:
            '[Variants](https://docs.getunleash.io/concepts/feature-flag-variants#what-are-variants) configured for this flag',
        }),
        Type.Null(),
      ]),
    ),
    dependencies: Type.Optional(
      Type.Array(DependentFeatureSchemaSchema, {
        description: 'Feature dependencies for this flag',
      }),
    ),
  },
  {
    ref: 'clientFeatureSchema',
    additionalProperties: false,
    description: 'Feature flag configuration used by SDKs to evaluate state of a flag',
  },
)

export type ClientFeatureSchema = Static<typeof ClientFeatureSchemaSchema>

export const ClientSegmentSchemaSchema = Type.Object(
  {
    id: Type.Number({ description: "The segment's id." }),
    name: Type.Optional(
      Type.String({ description: 'The name of the segment.', examples: ['segment A'] }),
    ),
    constraints: Type.Array(ConstraintSchemaSchema, {
      description: 'List of constraints that determine which users are part of the segment',
    }),
  },
  {
    ref: 'clientSegmentSchema',
    additionalProperties: false,
    description: 'Represents a client API segment of users defined by a set of constraints.',
  },
)

export type ClientSegmentSchema = Static<typeof ClientSegmentSchemaSchema>

export const ClientFeaturesDeltaSchemaSchema = Type.Object(
  {
    events: Type.Array(
      Type.Union([
        Type.Object({
          eventId: Type.Number(),
          type: Type.Literal('feature-updated'),
          feature: ClientFeatureSchemaSchema,
        }),
        Type.Object({
          eventId: Type.Number(),
          type: Type.Literal('feature-removed'),
          featureName: Type.String(),
          project: Type.String(),
        }),
        Type.Object({
          eventId: Type.Number(),
          type: Type.Literal('segment-updated'),
          segment: ClientSegmentSchemaSchema,
        }),
        Type.Object({
          eventId: Type.Number(),
          type: Type.Literal('segment-removed'),
          segmentId: Type.Number(),
        }),
        Type.Object({
          eventId: Type.Number(),
          type: Type.Literal('hydration'),
          features: Type.Array(ClientFeatureSchemaSchema),
          segments: Type.Array(ClientSegmentSchemaSchema),
        }),
      ]),
      { description: 'A list of delta events.' },
    ),
  },
  {
    ref: 'clientFeaturesDeltaSchema',
    description: 'Schema for delta updates of feature configurations.',
  },
)

export type ClientFeaturesDeltaSchema = Static<typeof ClientFeaturesDeltaSchemaSchema>

export const ClientFeaturesQuerySchemaSchema = Type.Object(
  {
    tag: Type.Optional(
      Type.Array(Type.Array(Type.String()), {
        description: 'Features tagged with one of these tags are included',
        examples: [[['simple:payment', 'simple:stripejourney']]],
      }),
    ),
    project: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Features that are part of these projects are included in this response. This is now handled by API tokens and was marked as deprecated in v5',
        examples: [['new.payment.flow']],
        deprecated: true,
      }),
    ),
    namePrefix: Type.Optional(
      Type.String({
        description:
          'Features are filtered to only include features whose name starts with this prefix',
        examples: ['payment'],
      }),
    ),
    environment: Type.Optional(
      Type.String({
        description:
          'Strategies for the feature flag configured for this environment are included. This is now handled by API tokens and was marked as deprecated in v5',
        deprecated: true,
      }),
    ),
    inlineSegmentConstraints: Type.Optional(
      Type.Boolean({
        description:
          'Set to true if requesting client does not support Unleash-Client-Specification 4.2.2 or newer. Modern SDKs will have this set to false, since they will be able to merge constraints and segments themselves',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'clientFeaturesQuerySchema',
    additionalProperties: false,
    description: 'Query parameters active for a client features request',
  },
)

export type ClientFeaturesQuerySchema = Static<typeof ClientFeaturesQuerySchemaSchema>

export const ClientFeaturesSchemaSchema = Type.Object(
  {
    version: Type.Number({
      minimum: 0,
      description:
        'A version number for the format used in the response. Most Unleash instances now return version 2, which includes segments as a separate array',
      examples: [2],
    }),
    features: Type.Array(ClientFeatureSchemaSchema, {
      description: 'A list of feature flags with their configuration',
    }),
    segments: Type.Optional(
      Type.Array(ClientSegmentSchemaSchema, {
        description:
          'A list of [Segments](https://docs.getunleash.io/concepts/segments) configured for this Unleash instance',
      }),
    ),
    query: Type.Optional(ClientFeaturesQuerySchemaSchema),
  },
  {
    ref: 'clientFeaturesSchema',
    description: 'Configuration data for backend SDKs for evaluating feature flags.',
  },
)

export type ClientFeaturesSchema = Static<typeof ClientFeaturesSchemaSchema>

export const ClientMetricsSchemaSchema = Type.Object(
  {
    appName: Type.String({
      minLength: 1,
      description: 'The name of the application that is evaluating toggles',
      examples: ['insurance-selector'],
    }),
    instanceId: Type.Optional(
      Type.String({
        description:
          'A [(somewhat) unique identifier](https://docs.getunleash.io/sdks/node#advanced-usage) for the application',
        examples: ['application-name-dacb1234'],
      }),
    ),
    sdkVersion: Type.Optional(
      Type.String({
        description:
          'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
        examples: ['unleash-client-java:7.0.0'],
      }),
    ),
    platformName: Type.Optional(
      Type.String({
        description:
          'The platform the application is running on. For languages that compile to binaries, this can be omitted',
        examples: ['.NET Core'],
      }),
    ),
    platformVersion: Type.Optional(
      Type.String({
        description:
          'The version of the platform the application is running on. Languages that compile to binaries, this is expected to be the compiler version used to assemble the binary.',
        examples: ['3.1'],
      }),
    ),
    yggdrasilVersion: Type.Optional(
      Type.String({
        description:
          'The semantic version of the Yggdrasil engine used by the client. If the client is using a native engine this can be omitted.',
        examples: ['1.0.0'],
      }),
    ),
    specVersion: Type.Optional(
      Type.String({
        description: 'The version of the Unleash client specification the client supports',
        examples: ['3.0.0'],
      }),
    ),
    sdkFlavor: Type.Optional(
      Type.String({
        maxLength: 256,
        description:
          'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider). Sent so adoption of the integration can be tracked alongside sdkVersion.',
        examples: ['unleash-openfeature-node-provider'],
      }),
    ),
    sdkFlavorVersion: Type.Optional(
      Type.String({
        maxLength: 32,
        description:
          'The version of the integration identified by sdk flavor, that has been built on top of an Unleash SDK',
        examples: ['1.0.1'],
      }),
    ),
    bucket: Type.Optional(
      Type.Union([
        Type.Object(
          {
            start: DateSchemaSchema,
            stop: DateSchemaSchema,
            toggles: Type.Record(
              Type.String(),
              Type.Object({
                yes: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    description: 'How many times the toggle evaluated to true',
                    examples: [974],
                  }),
                ),
                no: Type.Optional(
                  Type.Integer({
                    minimum: 0,
                    description: 'How many times the toggle evaluated to false',
                    examples: [50],
                  }),
                ),
                variants: Type.Optional(
                  Type.Union([
                    Type.Record(Type.String(), Type.Integer({ minimum: 0 }), {
                      description:
                        'An object describing how many times each variant was returned. Variant names are used as properties, and the number of times they were exposed is the corresponding value (i.e. `{ [variantName]: number }`).',
                      examples: [{ variantA: 15, variantB: 25, variantC: 5 }],
                    }),
                    Type.Null(),
                  ]),
                ),
              }),
              {
                description: 'an object containing feature names with yes/no plus variant usage',
                examples: [
                  {
                    myCoolToggle: { yes: 25, no: 42, variants: { blue: 6, green: 15, red: 46 } },
                    myOtherToggle: { yes: 0, no: 100 },
                  },
                ],
              },
            ),
          },
          {
            description:
              'Holds all metrics gathered over a window of time. Typically 1 hour wide. May be omitted or null when the request only carries impact metrics.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'clientMetricsSchema',
    description: 'Client usage metrics, accumulated in buckets of hour by hour by default',
  },
)

export type ClientMetricsSchema = Static<typeof ClientMetricsSchemaSchema>

export const CloneFeatureSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the new feature', examples: ['new-feature'] }),
    replaceGroupId: Type.Optional(
      Type.Boolean({
        description:
          'Whether to use the new feature name as its group ID or not. Group ID is used for calculating [stickiness](https://docs.getunleash.io/concepts/stickiness#calculation). Defaults to true.',
        examples: [true],
      }),
    ),
  },
  { ref: 'cloneFeatureSchema', description: 'Copy of a feature with a new name' },
)

export type CloneFeatureSchema = Static<typeof CloneFeatureSchemaSchema>

export const LegalValueSchemaSchema = Type.Object(
  {
    value: Type.String({ description: 'The valid value', examples: ['#c154c1'] }),
    description: Type.Optional(
      Type.String({
        description: 'Describes this specific legal value',
        examples: ['Deep fuchsia'],
      }),
    ),
  },
  {
    ref: 'legalValueSchema',
    additionalProperties: false,
    description:
      'Describes a legal value. Typically used to limit possible values for contextFields or strategy properties',
  },
)

export type LegalValueSchema = Static<typeof LegalValueSchemaSchema>

export const ContextFieldSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the context field', examples: ['userId'] }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The description of the context field.',
          examples: ['Used to uniquely identify users'],
        }),
        Type.Null(),
      ]),
    ),
    stickiness: Type.Optional(
      Type.Boolean({
        description:
          'Does this context field support being used for [stickiness](https://docs.getunleash.io/concepts/stickiness) calculations',
        examples: [true],
      }),
    ),
    sortOrder: Type.Optional(
      Type.Integer({
        description:
          'Used when sorting a list of context fields. Is also used as a tiebreaker if a list of context fields is sorted alphabetically.',
        examples: [900],
      }),
    ),
    createdAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When this context field was created',
          examples: ['2023-06-29T10:19:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    usedInFeatures: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Number of projects where this context field is used in',
          examples: [3],
        }),
        Type.Null(),
      ]),
    ),
    usedInProjects: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'Number of projects where this context field is used in',
          examples: [2],
        }),
        Type.Null(),
      ]),
    ),
    legalValues: Type.Optional(
      Type.Array(LegalValueSchemaSchema, {
        description:
          'Allowed values for this context field schema. Can be used to narrow down accepted input',
      }),
    ),
    project: Type.Optional(
      Type.String({
        description: 'The project this context field belongs to (if it is project-specific)',
        examples: ['my-project'],
      }),
    ),
  },
  {
    ref: 'contextFieldSchema',
    additionalProperties: false,
    description:
      'A representation of a [context field](https://docs.getunleash.io/concepts/unleash-context).',
  },
)

export type ContextFieldSchema = Static<typeof ContextFieldSchemaSchema>

export const ContextFieldStrategiesSchemaSchema = Type.Object(
  {
    strategies: Type.Array(
      Type.Object({
        id: Type.String({
          description: 'The ID of the strategy.',
          examples: ['433ae8d9-dd69-4ad0-bc46-414aedbe9c55'],
        }),
        featureName: Type.String({
          description: 'The name of the feature that contains this strategy.',
          examples: ['best-feature'],
        }),
        projectId: Type.String({
          description: 'The ID of the project that contains this feature.',
        }),
        environment: Type.String({
          description: 'The ID of the environment where this strategy is in.',
        }),
        strategyName: Type.String({ description: 'The name of the strategy.' }),
      }),
      { description: 'List of strategies using the context field' },
    ),
  },
  {
    ref: 'contextFieldStrategiesSchema',
    description: 'A wrapper object containing all strategies that use a specific context field',
  },
)

export type ContextFieldStrategiesSchema = Static<typeof ContextFieldStrategiesSchemaSchema>

export const ContextFieldsSchemaSchema = Type.Array(ContextFieldSchemaSchema, {
  ref: 'contextFieldsSchema',
  description: 'A list of context fields',
})

export type ContextFieldsSchema = Static<typeof ContextFieldsSchemaSchema>

export const CreateApiTokenSchemaSchema = Type.Union(
  [
    Type.Object({
      expiresAt: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The time when this token should expire.',
          examples: ['2023-07-04T11:26:24+02:00'],
        }),
      ),
      type: Type.String({
        pattern:
          '^([Cc][Ll][Ii][Ee][Nn][Tt]|[Bb][Aa][Cc][Kk][Ee][Nn][Dd]|[Ff][Rr][Oo][Nn][Tt][Ee][Nn][Dd])$',
        description:
          'A client or frontend token. Must be one of the strings "client" (deprecated), "backend" (preferred over "client") or "frontend" (not case sensitive).',
        examples: ['frontend'],
      }),
      environment: Type.Optional(
        Type.String({
          description: 'The environment that the token should be valid for. Defaults to "default"',
          examples: ['development'],
        }),
      ),
      project: Type.Optional(
        Type.String({
          description:
            'The project that the token should be valid for. Defaults to "*" meaning every project. This property is mutually incompatible with the `projects` property. If you specify one, you cannot specify the other.',
          examples: ['project-851'],
        }),
      ),
      projects: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'A list of projects that the token should be valid for. This property is mutually incompatible with the `project` property. If you specify one, you cannot specify the other.',
          examples: [['project-851', 'project-852']],
        }),
      ),
      tokenName: Type.String({ description: 'The name of the token.', examples: ['token-64522'] }),
      appName: Type.Optional(Type.String({ minLength: 1, examples: ['checkout-service'] })),
    }),
  ],
  {
    ref: 'createApiTokenSchema',
    description:
      'The data required to create an [Unleash API token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys).',
  },
)

export type CreateApiTokenSchema = Static<typeof CreateApiTokenSchemaSchema>

export const CreateApplicationRequestSchemaSchema = Type.Object(
  {
    appName: Type.String({
      pattern: '^[A-Za-z0-9][A-Za-z0-9._~-]*$',
      maxLength: 255,
      description:
        'The name SDKs report and tokens link to. It can never change. Letters, digits, `.`, `_`, `~` and `-`, starting with a letter or digit.',
      examples: ['checkout-service'],
    }),
    description: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'What the application does.',
        examples: ['Payment and basket service'],
      }),
    ),
  },
  {
    ref: 'createApplicationRequestSchema',
    description: 'An application to create before any SDK reports it.',
  },
)

export type CreateApplicationRequestSchema = Static<typeof CreateApplicationRequestSchemaSchema>

export const CreateApplicationSchemaSchema = Type.Object(
  {
    strategies: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Which [strategies](https://docs.getunleash.io/concepts#activation-strategies) the application has loaded. Useful when trying to figure out if your [custom strategy](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) has been loaded in the SDK',
        examples: [['standard', 'gradualRollout', 'mySpecialCustomStrategy']],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'A link to reference the application reporting the metrics. Could for instance be a GitHub link to the repository of the application',
        examples: ['https://github.com/Unleash/unleash-proxy-client-js'],
      }),
    ),
    color: Type.Optional(
      Type.String({
        description:
          "Css color to be used to color the application's entry in the application list",
        examples: ['red'],
      }),
    ),
    icon: Type.Optional(
      Type.String({
        description:
          "An URL to an icon file to be used for the applications's entry in the application list",
        examples: ['https://github.com/favicon.ico'],
      }),
    ),
  },
  {
    ref: 'createApplicationSchema',
    description: 'Reported application information from Unleash SDKs',
  },
)

export type CreateApplicationSchema = Static<typeof CreateApplicationSchemaSchema>

export const CreateContextFieldSchemaSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A description of the context field',
        examples: ["The user's subscription tier"],
      }),
    ),
    stickiness: Type.Optional(
      Type.Boolean({
        description:
          '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
        examples: [false],
      }),
    ),
    sortOrder: Type.Optional(
      Type.Integer({
        description: 'How this context field should be sorted if no other sort order is selected',
        examples: [2],
      }),
    ),
    legalValues: Type.Optional(
      Type.Array(LegalValueSchemaSchema, {
        description: 'A list of allowed values for this context field',
        examples: [[{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }]],
      }),
    ),
    project: Type.Optional(
      Type.String({
        description: 'The project this context field belongs to (if it is project-specific)',
        examples: ['my-project'],
      }),
    ),
    name: Type.String({
      description: 'The name of the context field.',
      examples: ['subscriptionTier'],
    }),
  },
  {
    ref: 'createContextFieldSchema',
    description: 'Data used to create a context field configuration.',
  },
)

export type CreateContextFieldSchema = Static<typeof CreateContextFieldSchemaSchema>

export const CreateDependentFeatureSchemaSchema = Type.Object(
  {
    feature: Type.String({
      description: 'The name of the feature we depend on.',
      examples: ['parent_feature'],
    }),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the parent feature should be enabled. When `false` variants are ignored. `true` by default.',
        examples: [false],
      }),
    ),
    variants: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of variants the parent feature should resolve to. Leave empty when you only want to check the `enabled` status.',
        examples: [['variantA', 'variantB']],
      }),
    ),
  },
  {
    ref: 'createDependentFeatureSchema',
    description: 'Feature dependency on a parent feature in write model',
  },
)

export type CreateDependentFeatureSchema = Static<typeof CreateDependentFeatureSchemaSchema>

export const CreateFeatureNamingPatternSchemaSchema = Type.Object(
  {
    pattern: Type.Union([
      Type.String({
        description:
          'A JavaScript regular expression pattern, without the start and end delimiters. Optional flags are not allowed.',
        examples: ['^[A-Za-z]+\\.[A-Za-z]+\\.[A-Za-z0-9-]+$'],
      }),
      Type.Null(),
    ]),
    example: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An example of a feature name that matches the pattern. Must itself match the pattern supplied.',
          examples: ['dx.feature.1-135'],
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A description of the pattern in a human-readable format. Will be shown to users when they create a new feature flag.',
          examples: [
            '<project>.<featureName>.<ticket>\n\nThe flag name should contain the project name, the feature name, and the ticket number, each separated by a dot.',
          ],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'createFeatureNamingPatternSchema', description: 'Create a feature naming pattern' },
)

export type CreateFeatureNamingPatternSchema = Static<typeof CreateFeatureNamingPatternSchemaSchema>

export const TagSchemaSchema = Type.Object(
  {
    value: Type.String({
      minLength: 2,
      maxLength: 50,
      description: 'The value of the tag.',
      examples: ['a-tag-value'],
    }),
    type: Type.String({
      minLength: 2,
      maxLength: 50,
      description: 'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
      examples: ['simple'],
    }),
    color: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^#[0-9A-Fa-f]{6}$',
          description: 'The hexadecimal color code for the tag type.',
          examples: ['#FFFFFF'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'tagSchema',
    additionalProperties: false,
    description:
      'Representation of a [tag](https://docs.getunleash.io/concepts/feature-flags#tags)',
  },
)

export type TagSchema = Static<typeof TagSchemaSchema>

export const CreateFeatureSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'Unique feature name', examples: ['disable-comments'] }),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('experiment'),
          Type.Literal('kill-switch'),
          Type.Literal('release'),
          Type.Literal('operational'),
          Type.Literal('permission'),
          Type.Literal('sunset'),
        ],
        {
          description:
            "The feature flag's [type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types). One of experiment, kill-switch, release, operational, permission, or sunset",
          examples: ['release'],
        },
      ),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Detailed description of the feature',
          examples: ['Controls disabling of the comments section in case of an incident'],
        }),
        Type.Null(),
      ]),
    ),
    impressionData: Type.Optional(
      Type.Boolean({
        description:
          '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
        examples: [false],
      }),
    ),
    tags: Type.Optional(
      Type.Array(TagSchemaSchema, { description: 'Tags to add to the feature.' }),
    ),
  },
  { ref: 'createFeatureSchema', description: 'Data used to create a new feature flag.' },
)

export type CreateFeatureSchema = Static<typeof CreateFeatureSchemaSchema>

export const CreateStrategyVariantSchemaSchema = Type.Object(
  {
    name: Type.String({
      description: 'The variant name. Must be unique for this feature flag',
      examples: ['blue_group'],
    }),
    weight: Type.Integer({
      minimum: 0,
      maximum: 1000,
      description:
        'The weight is the likelihood of any one user getting this variant. It is an integer between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
    }),
    weightType: Type.Union([Type.Literal('variable'), Type.Literal('fix')], {
      description:
        'Set to `fix` if this variant must have exactly the weight allocated to it. If the type is `variable`, the weight will adjust so that the total weight of all variants adds up to 1000. Refer to the [variant weight documentation](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight).',
      examples: ['fix'],
    }),
    stickiness: Type.String({
      description:
        'The [stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) to use for distribution of this variant. Stickiness is how Unleash guarantees that the same user gets the same variant every time',
      examples: ['custom.context.field'],
    }),
    payload: Type.Optional(
      Type.Object(
        {
          type: Type.Union(
            [
              Type.Literal('json'),
              Type.Literal('csv'),
              Type.Literal('string'),
              Type.Literal('number'),
            ],
            {
              description:
                'The type of the value. Commonly used types are string, number, json and csv.',
            },
          ),
          value: Type.String({ description: 'The actual value of payload' }),
        },
        {
          description: 'Extra data configured for this variant',
          examples: [{ type: 'json', value: '{"color": "red"}' }],
        },
      ),
    ),
  },
  {
    ref: 'createStrategyVariantSchema',
    description:
      'Strategy variants allow you to attach any data to strategies instead of only returning `true`/`false`. Strategy variants take precedence over environment-level variants.',
  },
)

export type CreateStrategyVariantSchema = Static<typeof CreateStrategyVariantSchemaSchema>

export const CreateFeatureStrategySchemaSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the strategy type',
      examples: ['flexibleRollout'],
    }),
    title: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A descriptive title for the strategy',
          examples: ['Gradual Rollout 25-Prod'],
        }),
        Type.Null(),
      ]),
    ),
    disabled: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    sortOrder: Type.Optional(
      Type.Number({ description: 'The order of the strategy in the list', examples: [9999] }),
    ),
    constraints: Type.Optional(
      Type.Array(ConstraintSchemaSchema, {
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
        examples: [
          [
            {
              values: ['1', '2'],
              inverted: false,
              operator: 'IN',
              contextName: 'appName',
              caseInsensitive: false,
            },
          ],
        ],
      }),
    ),
    variants: Type.Optional(
      Type.Array(CreateStrategyVariantSchemaSchema, { description: 'Strategy level variants' }),
    ),
    parameters: Type.Optional(ParametersSchemaSchema),
    segments: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'Ids of segments to use for this strategy',
        examples: [[1, 2]],
      }),
    ),
  },
  {
    ref: 'createFeatureStrategySchema',
    description: 'Create a strategy configuration in a feature',
  },
)

export type CreateFeatureStrategySchema = Static<typeof CreateFeatureStrategySchemaSchema>

export const CreateGroupSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the group', examples: ['DX team'] }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A custom description of the group',
          examples: ['Current members of the DX squad'],
        }),
        Type.Null(),
      ]),
    ),
    mappingsSSO: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of SSO groups that should map to this Unleash group',
        examples: [['SSOGroup1', 'SSOGroup2']],
      }),
    ),
    rootRole: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    users: Type.Optional(
      Type.Array(
        Type.Object(
          {
            user: Type.Object(
              { id: Type.Integer({ minimum: 0, description: 'The user id', examples: [123] }) },
              { description: 'A minimal user object' },
            ),
          },
          { description: 'A minimal user object' },
        ),
        { description: 'A list of users belonging to this group' },
      ),
    ),
  },
  { ref: 'createGroupSchema', description: 'A detailed information about a user group' },
)

export type CreateGroupSchema = Static<typeof CreateGroupSchemaSchema>

export const CreateInvitedUserSchemaSchema = Type.Object(
  {
    username: Type.Optional(
      Type.String({
        description: "The user's username. Must be unique if provided.",
        examples: ['Hunter'],
      }),
    ),
    email: Type.String({
      description: "The invited user's email address",
      examples: ['hunter@example.com'],
    }),
    name: Type.String({ description: "The user's name", examples: ['Hunter Burgan'] }),
    password: Type.String({ description: "The user's password", examples: ['hunter2'] }),
  },
  {
    ref: 'createInvitedUserSchema',
    additionalProperties: false,
    description: 'Data used to create a user that has been invited to Unleash.',
  },
)

export type CreateInvitedUserSchema = Static<typeof CreateInvitedUserSchemaSchema>

export const CreatePatSchemaSchema = Type.Object(
  {
    description: Type.String({
      description: "The PAT's description.",
      examples: ['user:xyzrandomstring'],
    }),
    expiresAt: Type.String({
      format: 'date-time',
      description: "The PAT's expiration date.",
      examples: ['2023-04-19T08:15:14.000Z'],
    }),
  },
  {
    ref: 'createPatSchema',
    description:
      'Describes the properties required to create a [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PAT. PATs are automatically scoped to the authenticated user.',
  },
)

export type CreatePatSchema = Static<typeof CreatePatSchemaSchema>

export const CreateProjectApiTokenSchemaSchema = Type.Object(
  {
    type: Type.String({
      pattern:
        '^([Cc][Ll][Ii][Ee][Nn][Tt]|[Bb][Aa][Cc][Kk][Ee][Nn][Dd]|[Ff][Rr][Oo][Nn][Tt][Ee][Nn][Dd])$',
      description:
        'A client or frontend token. Must be one of the strings "client" (deprecated), "backend" (preferred over "client") or "frontend" (not case sensitive).',
      examples: ['frontend'],
    }),
    environment: Type.Optional(
      Type.String({
        description: 'The environment that the token should be valid for. Defaults to "default".',
        examples: ['development'],
        default: 'default',
      }),
    ),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the token should expire. The date should be in ISO 8601 format.',
        examples: ['2023-10-01T00:00:00Z'],
      }),
    ),
    tokenName: Type.String({
      description: 'A unique name for this particular token',
      examples: ['some-user'],
    }),
  },
  {
    ref: 'createProjectApiTokenSchema',
    description:
      'The schema for creating a project API token. This schema is used to create a new project API token.',
  },
)

export type CreateProjectApiTokenSchema = Static<typeof CreateProjectApiTokenSchemaSchema>

export const CreateStrategySchemaSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the strategy type. Must be unique.',
      examples: ['my-custom-strategy'],
    }),
    title: Type.Optional(
      Type.String({ description: 'The title of the strategy', examples: ['My awesome strategy'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'A description of the strategy type.',
        examples: ['Enable the feature for users who have not logged in before.'],
      }),
    ),
    editable: Type.Optional(
      Type.Boolean({
        description: 'Whether the strategy type is editable or not. Defaults to `true`.',
        examples: [false],
      }),
    ),
    deprecated: Type.Optional(
      Type.Boolean({
        description: 'Whether the strategy type is deprecated or not. Defaults to `false`.',
        examples: [true],
      }),
    ),
    parameters: Type.Array(
      Type.Object({
        name: Type.String({
          description: 'The name of the parameter',
          examples: ['Rollout percentage'],
        }),
        type: Type.Union(
          [
            Type.Literal('string'),
            Type.Literal('percentage'),
            Type.Literal('list'),
            Type.Literal('number'),
            Type.Literal('boolean'),
          ],
          {
            description:
              'The [type of the parameter](https://docs.getunleash.io/concepts/activation-strategies#parameters)',
            examples: ['percentage'],
          },
        ),
        description: Type.Optional(
          Type.String({
            description:
              'A description of this strategy parameter. Use this to indicate to the users what the parameter does.',
            examples: ['How many percent of users should see this feature?'],
          }),
        ),
        required: Type.Optional(
          Type.Boolean({
            description:
              'Whether this parameter must be configured when using the strategy. Defaults to `false`',
            examples: [false],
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
    ref: 'createStrategySchema',
    description:
      'The data required to create a strategy type. Refer to the docs on [custom strategy types](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) for more information.',
  },
)

export type CreateStrategySchema = Static<typeof CreateStrategySchemaSchema>

export const CreateTagSchemaSchema = Type.Object(
  {
    value: Type.String({
      pattern: '^\\s*\\S.{0,48}\\S\\s*$',
      description:
        'The value of the tag. The value must be between 2 and 50 characters long. Leading and trailing whitespace is ignored and will be trimmed before saving the tag value.',
      examples: ['a-tag-value'],
    }),
    type: Type.String({
      minLength: 2,
      maxLength: 50,
      description: 'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
      examples: ['simple'],
    }),
    color: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^#[0-9A-Fa-f]{6}$',
          description: 'The hexadecimal color code for the tag type.',
          examples: ['#FFFFFF'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'createTagSchema',
    additionalProperties: false,
    description:
      'Data used to create a new [tag](https://docs.getunleash.io/concepts/feature-flags#tags)',
  },
)

export type CreateTagSchema = Static<typeof CreateTagSchemaSchema>

export const CreateUserResponseSchemaSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The user id', examples: [123] }),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the user', examples: ['User'] }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.String({ description: 'Email of the user', examples: ['user@example.com'] }),
    ),
    username: Type.Optional(
      Type.Union([
        Type.String({ description: 'A unique username for the user', examples: ['hunter'] }),
        Type.Null(),
      ]),
    ),
    imageUrl: Type.Optional(
      Type.String({
        description: 'URL used for the user profile image',
        examples: ['https://example.com/242x200.png'],
      }),
    ),
    inviteLink: Type.Optional(
      Type.String({
        description:
          'If the user is actively inviting other users, this is the link that can be shared with other users',
        examples: ['http://localhost:4242/invite-link/some-secret'],
      }),
    ),
    loginAttempts: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'How many unsuccessful attempts at logging in has the user made',
        examples: [3],
      }),
    ),
    emailSent: Type.Optional(
      Type.Boolean({
        description: 'Is the welcome email sent to the user or not',
        examples: [false],
      }),
    ),
    rootRole: Type.Optional(
      Type.Union(
        [
          Type.Integer({ minimum: 0, examples: [1] }),
          Type.Union(
            [
              Type.Literal('Admin'),
              Type.Literal('Editor'),
              Type.Literal('Viewer'),
              Type.Literal('Owner'),
              Type.Literal('Member'),
              Type.Literal('Reader'),
            ],
            { examples: ['Admin'] },
          ),
        ],
        {
          description:
            'Which [root role](https://docs.getunleash.io/concepts/rbac#predefined-roles) this user is assigned. Usually a numeric role ID, but can be a string when returning newly created user with an explicit string role.',
        },
      ),
    ),
    seenAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The last time this user logged in',
          examples: ['2023-06-30T11:42:00.345Z'],
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The user was created at this time',
        examples: ['2023-06-30T11:41:00.123Z'],
      }),
    ),
    accountType: Type.Optional(
      Type.Union([Type.Literal('User'), Type.Literal('Service Account')], {
        description: 'A user is either an actual User or a Service Account',
        examples: ['User'],
      }),
    ),
    permissions: Type.Optional(Type.Array(Type.String(), { description: 'Deprecated' })),
    scimId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The SCIM ID of the user, only present if managed by SCIM',
          examples: ['01HTMEXAMPLESCIMID7SWWGHN6'],
        }),
        Type.Null(),
      ]),
    ),
    seatType: Type.Optional(
      Type.Union([
        Type.String({ description: 'The seat type of this user', examples: ['Regular'] }),
        Type.Null(),
      ]),
    ),
    companyRole: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The role of the user within the company.',
          examples: ['Developer'],
        }),
        Type.Null(),
      ]),
    ),
    productUpdatesEmailConsent: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether the user has consented to receive product update emails.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    activeSessions: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Count of active browser sessions for this user',
          examples: [2],
        }),
        Type.Null(),
      ]),
    ),
    deletedSessions: Type.Optional(
      Type.Number({
        description: 'Experimental. The number of deleted browser sessions after last login',
        examples: [1],
      }),
    ),
  },
  {
    ref: 'createUserResponseSchema',
    additionalProperties: false,
    description: 'An Unleash user after creation',
  },
)

export type CreateUserResponseSchema = Static<typeof CreateUserResponseSchemaSchema>

export const CreateUserSchemaSchema = Type.Object(
  {
    username: Type.Optional(
      Type.String({
        description: "The user's username. Must be provided if email is not provided.",
        examples: ['hunter'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: "The user's email address. Must be provided if username is not provided.",
        examples: ['user@example.com'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: "The user's name (not the user's username).",
        examples: ['Sam Seawright'],
      }),
    ),
    password: Type.Optional(
      Type.String({ description: 'Password for the user', examples: ['k!5As3HquUrQ'] }),
    ),
    rootRole: Type.Union(
      [
        Type.Integer({ minimum: 0, examples: [1] }),
        Type.Union(
          [
            Type.Literal('Admin'),
            Type.Literal('Editor'),
            Type.Literal('Viewer'),
            Type.Literal('Owner'),
            Type.Literal('Member'),
            Type.Literal('Reader'),
          ],
          { examples: ['Admin'] },
        ),
      ],
      {
        description:
          "The role to assign to the user. Can be either the role's ID or its unique name.",
      },
    ),
    sendEmail: Type.Optional(
      Type.Boolean({
        description:
          'Whether to send a welcome email with a login link to the user or not. Defaults to `true`.',
        examples: [false],
      }),
    ),
  },
  {
    ref: 'createUserSchema',
    additionalProperties: false,
    description:
      'The payload must contain at least one of the name and email properties, though which one is up to you. For the user to be able to log in to the system, the user must have an email.',
  },
)

export type CreateUserSchema = Static<typeof CreateUserSchemaSchema>

export const DependenciesExistSchemaSchema = Type.Boolean({
  ref: 'dependenciesExistSchema',
  description: '`true` when any dependencies exist, `false` when no dependencies exist.',
})

export type DependenciesExistSchema = Static<typeof DependenciesExistSchemaSchema>

export const DoraFeaturesSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of a feature flag' }),
    timeToProduction: Type.Number({
      description: 'The average number of days it takes a feature flag to get into production',
    }),
  },
  {
    ref: 'doraFeaturesSchema',
    additionalProperties: false,
    description: 'The representation of a dora time to production feature metric',
  },
)

export type DoraFeaturesSchema = Static<typeof DoraFeaturesSchemaSchema>

export const EdgeEnvironmentProjectsListSchemaSchema = Type.Object(
  {
    tokens: Type.Array(
      Type.Object(
        {
          environment: Type.String({
            description: 'The name of an existing environment',
            examples: ['development'],
          }),
          projects: Type.Array(Type.String({ examples: ['default'] }), {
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
  {
    ref: 'edgeEnvironmentProjectsListSchema',
    description: 'Schema to request api tokens for a list of environment -> projects tuples',
  },
)

export type EdgeEnvironmentProjectsListSchema = Static<
  typeof EdgeEnvironmentProjectsListSchemaSchema
>

export const EdgeTokenSchemaSchema = Type.Object(
  {
    projects: Type.Array(Type.String(), {
      description:
        'The list of projects this token has access to. If the token has access to specific projects they will be listed here. If the token has access to all projects it will be represented as [`*`]',
      examples: [['developerexperience', 'enterprisegrowth']],
    }),
    environment: Type.String({
      description: 'The environment this token as access to',
      examples: ['development'],
    }),
    type: Type.Union(
      [
        Type.Literal('client'),
        Type.Literal('admin'),
        Type.Literal('frontend'),
        Type.Literal('backend'),
      ],
      {
        description:
          "The [API token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys)'s **type**. Unleash supports three different types of API tokens ([ADMIN](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#admin-tokens), [CLIENT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#backend-tokens), [FRONTEND](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#frontend-tokens)). They all have varying access, so when validating a token it's important to know what kind you're dealing with",
        examples: ['client'],
      },
    ),
    token: Type.String({
      description:
        'The actual token value. [Unleash API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys) are comprised of three parts. <project(s)>:<environment>.randomcharacters',
      examples: ['*:development.5c806b5320c88cf27e81f3e9b97dab298a77d5879316e3c2d806206b'],
    }),
  },
  {
    ref: 'edgeTokenSchema',
    additionalProperties: false,
    description:
      'A representation of a client token, limiting access to [CLIENT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#backend-tokens) (used by serverside SDKs) or [FRONTEND](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#frontend-tokens) (used by proxy SDKs)',
  },
)

export type EdgeTokenSchema = Static<typeof EdgeTokenSchemaSchema>

export const EmailSchemaSchema = Type.Object(
  { email: Type.String({ description: 'The email address', examples: ['test@example.com'] }) },
  {
    ref: 'emailSchema',
    additionalProperties: false,
    description:
      'Represents the email of a user. Used to send email communication (reset password, welcome mail etc)',
  },
)

export type EmailSchema = Static<typeof EmailSchemaSchema>

export const EnvironmentProjectSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the environment', examples: ['development'] }),
    type: Type.String({
      description:
        'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types).',
      examples: ['production'],
    }),
    enabled: Type.Boolean({
      description: '`true` if the environment is enabled for the project, otherwise `false`',
      examples: [true],
    }),
    protected: Type.Boolean({
      description:
        '`true` if the environment is protected, otherwise `false`. A *protected* environment can not be deleted.',
      examples: [false],
    }),
    sortOrder: Type.Integer({
      description:
        'Priority of the environment in a list of environments, the lower the value, the higher up in the list the environment will appear',
      examples: [1],
    }),
    projectApiTokenCount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'The number of client and front-end API tokens that have access to this project',
        examples: [5],
      }),
    ),
    projectEnabledToggleCount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of features enabled in this environment for this project',
        examples: [7],
      }),
    ),
    defaultStrategy: Type.Optional(FeatureStrategySchemaSchema),
    visible: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the environment can be enabled for feature flags in the project',
        examples: [true],
      }),
    ),
    requiredApprovals: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'Experimental field. The number of approvals required before a change request can be applied in this environment.',
          examples: [3],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'environmentProjectSchema',
    additionalProperties: false,
    description: "Describes a project's configuration in a given environment.",
  },
)

export type EnvironmentProjectSchema = Static<typeof EnvironmentProjectSchemaSchema>

export const EnvironmentSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the environment', examples: ['my-dev-env'] }),
    type: Type.String({
      description:
        'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types).',
      examples: ['development'],
    }),
    enabled: Type.Boolean({
      description: '`true` if the environment is enabled for the project, otherwise `false`.',
      examples: [true],
    }),
    protected: Type.Boolean({
      description:
        '`true` if the environment is protected, otherwise `false`. A *protected* environment can not be deleted.',
      examples: [true],
    }),
    sortOrder: Type.Integer({
      description:
        'Priority of the environment in a list of environments, the lower the value, the higher up in the list the environment will appear. Needs to be an integer',
      examples: [3],
    }),
    projectCount: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'The number of projects with this environment',
          examples: [10],
        }),
        Type.Null(),
      ]),
    ),
    apiTokenCount: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'The number of API tokens for the project environment',
          examples: [6],
        }),
        Type.Null(),
      ]),
    ),
    enabledToggleCount: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          description: 'The number of enabled toggles for the project environment',
          examples: [10],
        }),
        Type.Null(),
      ]),
    ),
    requiredApprovals: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'Experimental field. The number of approvals required before a change request can be applied in this environment.',
          examples: [3],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'environmentSchema',
    additionalProperties: false,
    description: 'A definition of the project environment',
  },
)

export type EnvironmentSchema = Static<typeof EnvironmentSchemaSchema>

export const EnvironmentsProjectSchemaSchema = Type.Object(
  {
    version: Type.Integer({ description: 'Version of the environments schema', examples: [1] }),
    environments: Type.Array(EnvironmentProjectSchemaSchema, {
      description: 'List of environments',
    }),
  },
  {
    ref: 'environmentsProjectSchema',
    additionalProperties: false,
    description: 'Environments defined for a given project',
  },
)

export type EnvironmentsProjectSchema = Static<typeof EnvironmentsProjectSchemaSchema>

export const EnvironmentsSchemaSchema = Type.Object(
  {
    version: Type.Integer({ description: 'Version of the environments schema', examples: [1] }),
    environments: Type.Array(EnvironmentSchemaSchema, { description: 'List of environments' }),
  },
  {
    ref: 'environmentsSchema',
    additionalProperties: false,
    description: 'A versioned list of environments',
  },
)

export type EnvironmentsSchema = Static<typeof EnvironmentsSchemaSchema>

export const EventCreatorsSchemaSchema = Type.Array(
  Type.Object(
    {
      id: Type.Integer({ description: 'The user id.', examples: [50] }),
      name: Type.String({
        description:
          "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
        examples: ['User'],
      }),
    },
    { additionalProperties: false },
  ),
  { ref: 'eventCreatorsSchema', description: 'A list of event creators' },
)

export type EventCreatorsSchema = Static<typeof EventCreatorsSchemaSchema>

export const EventSchemaSchema = Type.Object(
  {
    id: Type.Integer({
      minimum: 1,
      description: 'The ID of the event. An increasing natural number.',
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The time the event happened as a RFC 3339-conformant timestamp.',
      examples: ['2023-07-05T12:56:00.000Z'],
    }),
    type: Type.Union(
      [
        Type.Literal('application-created'),
        Type.Literal('feature-created'),
        Type.Literal('feature-deleted'),
        Type.Literal('feature-updated'),
        Type.Literal('feature-metadata-updated'),
        Type.Literal('feature-variants-updated'),
        Type.Literal('feature-environment-variants-updated'),
        Type.Literal('feature-project-change'),
        Type.Literal('feature-archived'),
        Type.Literal('feature-revived'),
        Type.Literal('feature-import'),
        Type.Literal('feature-tagged'),
        Type.Literal('feature-tag-import'),
        Type.Literal('feature-strategy-update'),
        Type.Literal('feature-strategy-add'),
        Type.Literal('feature-strategy-remove'),
        Type.Literal('feature-type-updated'),
        Type.Literal('feature-completed'),
        Type.Literal('feature-uncompleted'),
        Type.Literal('feature-link-added'),
        Type.Literal('feature-link-removed'),
        Type.Literal('feature-link-updated'),
        Type.Literal('feature-payload-schema-updated'),
        Type.Literal('feature-payload-schema-deleted'),
        Type.Literal('strategy-order-changed'),
        Type.Literal('feature-untagged'),
        Type.Literal('feature-stale-on'),
        Type.Literal('feature-stale-off'),
        Type.Literal('drop-features'),
        Type.Literal('feature-environment-enabled'),
        Type.Literal('feature-environment-disabled'),
        Type.Literal('strategy-created'),
        Type.Literal('strategy-deleted'),
        Type.Literal('strategy-deprecated'),
        Type.Literal('strategy-reactivated'),
        Type.Literal('strategy-updated'),
        Type.Literal('strategy-import'),
        Type.Literal('drop-strategies'),
        Type.Literal('context-field-created'),
        Type.Literal('context-field-updated'),
        Type.Literal('context-field-deleted'),
        Type.Literal('project-access-added'),
        Type.Literal('project-access-user-roles-updated'),
        Type.Literal('project-access-group-roles-updated'),
        Type.Literal('project-access-user-roles-deleted'),
        Type.Literal('project-access-group-roles-deleted'),
        Type.Literal('project-access-updated'),
        Type.Literal('project-created'),
        Type.Literal('project-updated'),
        Type.Literal('project-deleted'),
        Type.Literal('project-archived'),
        Type.Literal('project-revived'),
        Type.Literal('project-import'),
        Type.Literal('project-user-added'),
        Type.Literal('project-user-removed'),
        Type.Literal('project-user-role-changed'),
        Type.Literal('project-group-added'),
        Type.Literal('role-created'),
        Type.Literal('role-updated'),
        Type.Literal('role-deleted'),
        Type.Literal('drop-projects'),
        Type.Literal('tag-created'),
        Type.Literal('tag-deleted'),
        Type.Literal('tag-updated'),
        Type.Literal('tag-import'),
        Type.Literal('drop-tags'),
        Type.Literal('tag-type-created'),
        Type.Literal('tag-type-deleted'),
        Type.Literal('tag-type-updated'),
        Type.Literal('tag-type-import'),
        Type.Literal('drop-tag-types'),
        Type.Literal('addon-config-created'),
        Type.Literal('addon-config-updated'),
        Type.Literal('addon-config-deleted'),
        Type.Literal('db-pool-update'),
        Type.Literal('user-created'),
        Type.Literal('user-updated'),
        Type.Literal('user-deleted'),
        Type.Literal('drop-environments'),
        Type.Literal('environment-import'),
        Type.Literal('environment-created'),
        Type.Literal('environment-updated'),
        Type.Literal('environment-deleted'),
        Type.Literal('segment-created'),
        Type.Literal('segment-updated'),
        Type.Literal('segment-deleted'),
        Type.Literal('group-created'),
        Type.Literal('group-updated'),
        Type.Literal('group-deleted'),
        Type.Literal('group-user-added'),
        Type.Literal('group-user-removed'),
        Type.Literal('setting-created'),
        Type.Literal('setting-updated'),
        Type.Literal('setting-deleted'),
        Type.Literal('client-metrics'),
        Type.Literal('client-register'),
        Type.Literal('pat-created'),
        Type.Literal('pat-deleted'),
        Type.Literal('service-account-token-created'),
        Type.Literal('service-account-token-deleted'),
        Type.Literal('public-signup-token-created'),
        Type.Literal('public-signup-token-user-added'),
        Type.Literal('public-signup-token-updated'),
        Type.Literal('change-request-created'),
        Type.Literal('change-request-discarded'),
        Type.Literal('change-added'),
        Type.Literal('change-discarded'),
        Type.Literal('change-edited'),
        Type.Literal('change-request-rejected'),
        Type.Literal('change-request-approved'),
        Type.Literal('change-request-approval-added'),
        Type.Literal('change-request-cancelled'),
        Type.Literal('change-request-sent-to-review'),
        Type.Literal('change-request-schedule-suspended'),
        Type.Literal('change-request-applied'),
        Type.Literal('change-request-scheduled'),
        Type.Literal('change-request-scheduled-application-success'),
        Type.Literal('change-request-scheduled-application-failure'),
        Type.Literal('change-request-configuration-updated'),
        Type.Literal('api-token-created'),
        Type.Literal('api-token-updated'),
        Type.Literal('api-token-deleted'),
        Type.Literal('feature-favorited'),
        Type.Literal('feature-unfavorited'),
        Type.Literal('project-favorited'),
        Type.Literal('project-unfavorited'),
        Type.Literal('features-exported'),
        Type.Literal('features-imported'),
        Type.Literal('service-account-created'),
        Type.Literal('service-account-deleted'),
        Type.Literal('service-account-updated'),
        Type.Literal('feature-potentially-stale-on'),
        Type.Literal('feature-dependency-added'),
        Type.Literal('feature-dependency-removed'),
        Type.Literal('feature-dependencies-removed'),
        Type.Literal('banner-created'),
        Type.Literal('banner-updated'),
        Type.Literal('banner-deleted'),
        Type.Literal('safeguard-changed'),
        Type.Literal('safeguard-deleted'),
        Type.Literal('safeguard-triggered'),
        Type.Literal('release-plan-progressions-resumed'),
        Type.Literal('release-plan-progressions-paused'),
        Type.Literal('project-environment-added'),
        Type.Literal('project-environment-removed'),
        Type.Literal('default-strategy-updated'),
        Type.Literal('segment-import'),
        Type.Literal('signal-endpoint-created'),
        Type.Literal('signal-endpoint-updated'),
        Type.Literal('signal-endpoint-deleted'),
        Type.Literal('signal-endpoint-token-created'),
        Type.Literal('signal-endpoint-token-updated'),
        Type.Literal('signal-endpoint-token-deleted'),
        Type.Literal('actions-created'),
        Type.Literal('actions-updated'),
        Type.Literal('actions-deleted'),
        Type.Literal('release-plan-template-created'),
        Type.Literal('release-plan-template-updated'),
        Type.Literal('release-plan-template-deleted'),
        Type.Literal('release-plan-template-archived'),
        Type.Literal('release-plan-added'),
        Type.Literal('release-plan-removed'),
        Type.Literal('release-plan-milestone-started'),
        Type.Literal('milestone-progression-created'),
        Type.Literal('milestone-progression-updated'),
        Type.Literal('milestone-progression-deleted'),
        Type.Literal('milestone-progression-changed'),
        Type.Literal('user-preference-updated'),
        Type.Literal('scim-users-deleted'),
        Type.Literal('scim-groups-deleted'),
        Type.Literal('cdn-token-created'),
        Type.Literal('change-request-requested-approvers-updated'),
        Type.Literal('impact-metric-created'),
        Type.Literal('impact-metric-updated'),
        Type.Literal('impact-metric-deleted'),
        Type.Literal('user-access-request-registered'),
        Type.Literal('user-access-request-approved'),
        Type.Literal('user-access-request-rejected'),
        Type.Literal('remote-mcp-server-settings-updated'),
      ],
      {
        description:
          'What [type](https://docs.getunleash.io/concepts/events#event-types) of event this is',
        examples: ['feature-created'],
      },
    ),
    createdBy: Type.String({ description: 'Which user created this event', examples: ['johndoe'] }),
    createdByUserId: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'The is of the user that created this event',
          examples: [1337],
        }),
        Type.Null(),
      ]),
    ),
    environment: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The feature flag environment the event relates to, if applicable.',
          examples: ['development'],
        }),
        Type.Null(),
      ]),
    ),
    project: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The project the event relates to, if applicable.',
          examples: ['default'],
        }),
        Type.Null(),
      ]),
    ),
    featureName: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name of the feature flag the event relates to, if applicable.',
          examples: ['my.first.feature'],
        }),
        Type.Null(),
      ]),
    ),
    data: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'Extra associated data related to the event, such as feature flag state, segment configuration, etc., if applicable.',
            examples: [
              {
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
            ],
          },
        ),
        Type.Null(),
      ]),
    ),
    preData: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description: "Data relating to the previous state of the event's subject.",
            examples: [
              {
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
            ],
          },
        ),
        Type.Null(),
      ]),
    ),
    tags: Type.Optional(
      Type.Union([
        Type.Array(TagSchemaSchema, {
          description: 'Any tags related to the event, if applicable.',
        }),
        Type.Null(),
      ]),
    ),
    label: Type.Optional(
      Type.Union([
        Type.String({ description: 'The concise, human-readable name of the event.' }),
        Type.Null(),
      ]),
    ),
    summary: Type.Optional(
      Type.Union([
        Type.String({ description: 'A markdown-formatted summary of the event.' }),
        Type.Null(),
      ]),
    ),
    ip: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The IP address of the user that created the event. Only available in Enterprise.',
          examples: ['192.168.1.1'],
        }),
        Type.Null(),
      ]),
    ),
    groupType: Type.Optional(
      Type.String({
        description: 'The type of transaction group this event belongs to, if applicable.',
        examples: ['change-request'],
      }),
    ),
    groupId: Type.Optional(
      Type.String({
        description:
          'The unique identifier for the transaction group this event belongs to, if applicable.',
        examples: ['01HQVX5K8P9EXAMPLE123456'],
      }),
    ),
  },
  {
    ref: 'eventSchema',
    additionalProperties: false,
    description: 'An event describing something happening in the system',
  },
)

export type EventSchema = Static<typeof EventSchemaSchema>

export const EventSearchResponseSchemaSchema = Type.Object(
  {
    events: Type.Array(EventSchemaSchema, { description: 'The list of events' }),
    total: Type.Integer({ minimum: 0, description: 'The total count of events', examples: [842] }),
  },
  {
    ref: 'eventSearchResponseSchema',
    additionalProperties: false,
    description: 'A list of events that have been registered by the system',
  },
)

export type EventSearchResponseSchema = Static<typeof EventSearchResponseSchemaSchema>

export const EventsSchemaSchema = Type.Object(
  {
    version: Type.Literal(1, {
      description:
        'The api version of this response. A natural increasing number. Only increases if format changes',
      examples: [1],
    }),
    events: Type.Array(EventSchemaSchema, { description: 'The list of events' }),
    totalEvents: Type.Optional(
      Type.Integer({ minimum: 0, description: 'The total count of events', examples: [842] }),
    ),
  },
  {
    ref: 'eventsSchema',
    additionalProperties: false,
    description: 'A list of events that has happened in the system',
  },
)

export type EventsSchema = Static<typeof EventsSchemaSchema>

export const ExportQuerySchemaSchema = Type.Union(
  [
    Type.Object({
      environment: Type.String({
        description: 'The environment to export from',
        examples: ['development'],
      }),
      downloadFile: Type.Optional(
        Type.Boolean({ description: 'Whether to return a downloadable file', examples: [true] }),
      ),
      features: Type.Array(Type.String({ minLength: 1 }), {
        description:
          'Selects features to export by name. If the list is empty all features are returned.',
        examples: [['MyAwesomeFeature']],
      }),
    }),
    Type.Object({
      environment: Type.String({
        description: 'The environment to export from',
        examples: ['development'],
      }),
      downloadFile: Type.Optional(
        Type.Boolean({ description: 'Whether to return a downloadable file', examples: [true] }),
      ),
      tag: Type.String({
        description: 'Selects features to export by tag.',
        examples: ['release'],
      }),
    }),
    Type.Object({
      environment: Type.String({
        description: 'The environment to export from',
        examples: ['development'],
      }),
      downloadFile: Type.Optional(
        Type.Boolean({ description: 'Whether to return a downloadable file', examples: [true] }),
      ),
      project: Type.String({
        description:
          'Selects project to export the features from. Used when no tags or features are provided.',
        examples: ['my-project'],
      }),
    }),
  ],
  {
    ref: 'exportQuerySchema',
    description: 'Available query parameters for  the deprecated export/import functionality.',
  },
)

export type ExportQuerySchema = Static<typeof ExportQuerySchemaSchema>

export const ReleasePlanMilestoneStrategySchemaSchema = Type.Object(
  {
    id: Type.String({
      description: "The milestone strategy's ID. Milestone strategy IDs are ulids.",
      examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
    }),
    milestoneId: Type.String({
      description: 'The ID of the milestone that this strategy belongs to.',
      examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
    }),
    sortOrder: Type.Number({
      description: 'The order of the strategy in the list',
      examples: [9999],
    }),
    title: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A descriptive title for the strategy',
          examples: ['Gradual Rollout 25-Prod'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({
      description: 'The name of the strategy type',
      examples: ['flexibleRollout'],
    }),
    strategyName: Type.String({
      description: 'The name of the strategy type',
      examples: ['flexibleRollout'],
      deprecated: true,
    }),
    parameters: Type.Optional(ParametersSchemaSchema),
    constraints: Type.Optional(
      Type.Array(ConstraintSchemaSchema, {
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
        examples: [
          [
            {
              values: ['1', '2'],
              inverted: false,
              operator: 'IN',
              contextName: 'appName',
              caseInsensitive: false,
            },
          ],
        ],
      }),
    ),
    variants: Type.Optional(
      Type.Array(CreateStrategyVariantSchemaSchema, { description: 'Strategy level variants' }),
    ),
    segments: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'Ids of segments to use for this strategy',
        examples: [[1, 2]],
      }),
    ),
    disabled: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'releasePlanMilestoneStrategySchema',
    additionalProperties: false,
    description: 'Schema representing the creation of a release plan milestone strategy.',
  },
)

export type ReleasePlanMilestoneStrategySchema = Static<
  typeof ReleasePlanMilestoneStrategySchemaSchema
>

export const ReleasePlanMilestoneSchemaSchema = Type.Object(
  {
    id: Type.String({
      description: "The milestone's ID. Milestone IDs are ulids.",
      examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
    }),
    name: Type.String({ description: 'The name of the milestone.', examples: ['My milestone'] }),
    sortOrder: Type.Integer({
      description: 'The order of the milestone in the release plan.',
      examples: [1],
    }),
    releasePlanDefinitionId: Type.String({
      description: 'The ID of the release plan/template that this milestone belongs to.',
      examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
    }),
    startedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time when the milestone was started.',
          examples: ['2024-01-01T00:00:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    transitionCondition: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'The condition configuration for the transition.' }),
        Type.Null(),
      ]),
    ),
    progressionExecutedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time when the milestone progression was executed.',
          examples: ['2024-01-01T00:00:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    pausedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time when the milestone was paused.',
          examples: ['2024-01-01T00:00:00.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    strategies: Type.Optional(
      Type.Array(ReleasePlanMilestoneStrategySchemaSchema, {
        description: 'A list of strategies that are attached to this milestone.',
      }),
    ),
  },
  {
    ref: 'releasePlanMilestoneSchema',
    additionalProperties: false,
    description: 'Schema representing the creation of a release plan milestone.',
  },
)

export type ReleasePlanMilestoneSchema = Static<typeof ReleasePlanMilestoneSchemaSchema>

export const SafeguardTriggerConditionSchemaSchema = Type.Object(
  {
    operator: Type.Union([Type.Literal('>'), Type.Literal('<')], {
      description: 'The comparison operator for the threshold check.',
      examples: ['>'],
    }),
    threshold: Type.Number({
      description: 'The threshold value to compare against.',
      examples: [100],
    }),
  },
  {
    ref: 'safeguardTriggerConditionSchema',
    additionalProperties: false,
    description: 'The condition that triggers the safeguard.',
  },
)

export type SafeguardTriggerConditionSchema = Static<typeof SafeguardTriggerConditionSchemaSchema>

export const ReleasePlanSafeguardSchemaSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique ULID identifier for this safeguard',
      examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
    }),
    action: Type.Object(
      {
        type: Type.String({
          description: 'The type of action to perform.',
          examples: ['pauseReleasePlanProgressions'],
        }),
        id: Type.String({
          description: 'The ID of the release plan this safeguard applies to.',
          examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
        }),
      },
      {
        additionalProperties: false,
        description: 'The action to take when the safeguard is triggered.',
      },
    ),
    triggerCondition: SafeguardTriggerConditionSchemaSchema,
    impactMetric: Type.Object(
      {
        id: Type.String({
          description: 'The unique identifier for this impact metric',
          examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
        }),
        metricName: Type.String({
          description:
            'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
          examples: ['unleash_counter_feature_toggle_usage_total'],
        }),
        timeRange: Type.Union(
          [Type.Literal('hour'), Type.Literal('day'), Type.Literal('week'), Type.Literal('month')],
          { description: 'The time range for the metric data.', examples: ['day'] },
        ),
        aggregationMode: Type.Union(
          [
            Type.Literal('rps'),
            Type.Literal('count'),
            Type.Literal('avg'),
            Type.Literal('sum'),
            Type.Literal('p95'),
            Type.Literal('p99'),
            Type.Literal('p50'),
          ],
          { description: 'The aggregation mode for the metric data.', examples: ['rps'] },
        ),
        labelSelectors: Type.Record(Type.String(), Type.Array(Type.String()), {
          description: 'The selected labels and their values for filtering the metric data.',
          examples: [{ environment: ['development'], project: ['default'] }],
        }),
        source: Type.Optional(
          Type.Union([Type.Literal('internal'), Type.Literal('external')], {
            description:
              'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
            examples: ['internal'],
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
    ref: 'releasePlanSafeguardSchema',
    additionalProperties: false,
    description: 'A safeguard configuration for a release plan.',
  },
)

export type ReleasePlanSafeguardSchema = Static<typeof ReleasePlanSafeguardSchemaSchema>

export const ReleasePlanSchemaSchema = Type.Object(
  {
    id: Type.String({
      description: "The release plan/template's ID. Release template IDs are ulids.",
      examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
    }),
    discriminator: Type.Literal('plan', {
      description: 'A field to distinguish between release plans and release templates.',
      examples: ['plan'],
    }),
    name: Type.String({
      description: 'The name of the release template.',
      examples: ['My release plan'],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A description of the release template.',
          examples: ['This is my release plan'],
        }),
        Type.Null(),
      ]),
    ),
    featureName: Type.String({
      description: 'The name of the feature that uses this release plan.',
      examples: ['my-feature'],
    }),
    environment: Type.String({
      description: 'The environment that this release plan is for.',
      examples: ['production'],
    }),
    createdByUserId: Type.Number({
      description: 'Release template: The ID of the user who created this template.',
      examples: [53],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time that the release template was created.',
      examples: ['2022-01-01T00:00:00Z'],
    }),
    activeMilestoneId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The ID of the currently active milestone in this release plan.',
          examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
        }),
        Type.Null(),
      ]),
    ),
    milestones: Type.Array(ReleasePlanMilestoneSchemaSchema, {
      description: 'A list of the milestones in this release template.',
    }),
    releasePlanTemplateId: Type.String({
      description: 'The ID of the release plan template that this release plan is based on.',
      examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
    }),
    safeguards: Type.Optional(
      Type.Array(ReleasePlanSafeguardSchemaSchema, {
        description: 'An array of safeguards configured for this release plan.',
      }),
    ),
  },
  {
    ref: 'releasePlanSchema',
    additionalProperties: false,
    description: 'Schema representing the creation of a release plan.',
  },
)

export type ReleasePlanSchema = Static<typeof ReleasePlanSchemaSchema>

export const FeatureEnvironmentSafeguardSchemaSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique ULID identifier for this safeguard',
      examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
    }),
    action: Type.Object(
      {
        type: Type.String({
          description: 'The type of action to perform.',
          examples: ['disableFeatureEnvironment'],
        }),
        featureName: Type.String({
          description: 'The feature flag name this safeguard applies to.',
        }),
        environment: Type.String({ description: 'The environment this safeguard applies to.' }),
        project: Type.String({ description: 'The project this safeguard applies to.' }),
      },
      {
        additionalProperties: false,
        description: 'Disable a feature in an environment when triggered.',
      },
    ),
    triggerCondition: SafeguardTriggerConditionSchemaSchema,
    impactMetric: Type.Object(
      {
        id: Type.String({
          description: 'The unique identifier for this impact metric',
          examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
        }),
        metricName: Type.String({
          description:
            'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
          examples: ['unleash_counter_feature_toggle_usage_total'],
        }),
        timeRange: Type.Union(
          [Type.Literal('hour'), Type.Literal('day'), Type.Literal('week'), Type.Literal('month')],
          { description: 'The time range for the metric data.', examples: ['day'] },
        ),
        aggregationMode: Type.Union(
          [
            Type.Literal('rps'),
            Type.Literal('count'),
            Type.Literal('avg'),
            Type.Literal('sum'),
            Type.Literal('p95'),
            Type.Literal('p99'),
            Type.Literal('p50'),
          ],
          { description: 'The aggregation mode for the metric data.', examples: ['rps'] },
        ),
        labelSelectors: Type.Record(Type.String(), Type.Array(Type.String()), {
          description: 'The selected labels and their values for filtering the metric data.',
          examples: [{ environment: ['development'], project: ['default'] }],
        }),
        source: Type.Optional(
          Type.Union([Type.Literal('internal'), Type.Literal('external')], {
            description:
              'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
            examples: ['internal'],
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
    ref: 'featureEnvironmentSafeguardSchema',
    additionalProperties: false,
    description: 'A safeguard configuration for a feature environment.',
  },
)

export type FeatureEnvironmentSafeguardSchema = Static<
  typeof FeatureEnvironmentSafeguardSchemaSchema
>

export const FeatureEnvironmentSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the environment', examples: ['my-dev-env'] }),
    featureName: Type.Optional(
      Type.String({ description: 'The name of the feature', examples: ['disable-comments'] }),
    ),
    environment: Type.Optional(
      Type.String({ description: 'The name of the environment', examples: ['development'] }),
    ),
    type: Type.Optional(
      Type.String({ description: 'The type of the environment', examples: ['development'] }),
    ),
    enabled: Type.Boolean({
      description: '`true` if the feature is enabled for the environment, otherwise `false`.',
      examples: [true],
    }),
    sortOrder: Type.Optional(
      Type.Number({
        description: 'The sort order of the feature environment in the feature environments list',
        examples: [3],
      }),
    ),
    variantCount: Type.Optional(Type.Number({ description: 'The number of defined variants' })),
    strategies: Type.Optional(
      Type.Array(FeatureStrategySchemaSchema, {
        description: 'A list of activation strategies for the feature environment',
      }),
    ),
    variants: Type.Optional(
      Type.Array(VariantSchemaSchema, {
        description: 'A list of variants for the feature environment',
      }),
    ),
    changeRequestIds: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'Experimental. A list of change request identifiers for actionable change requests that are not Cancelled, Rejected or Approved.',
      }),
    ),
    milestoneName: Type.Optional(
      Type.String({
        description: 'Experimental: The name of the currently active release plan milestone',
        examples: ['Phase One'],
      }),
    ),
    milestoneOrder: Type.Optional(
      Type.Number({
        description:
          'Experimental: The zero-indexed order of currently active milestone in the list of all release plan milestones',
        examples: [0],
      }),
    ),
    totalMilestones: Type.Optional(
      Type.Number({
        description:
          'Experimental: The total number of milestones in the feature environment release plan',
        examples: [0],
      }),
    ),
    lastSeenAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date when metrics where last collected for the feature environment',
          examples: ['2023-01-28T16:21:39.975Z'],
        }),
        Type.Null(),
      ]),
    ),
    hasStrategies: Type.Optional(
      Type.Boolean({ description: 'Whether the feature has any strategies defined.' }),
    ),
    hasEnabledStrategies: Type.Optional(
      Type.Boolean({ description: 'Whether the feature has any enabled strategies defined.' }),
    ),
    releasePlans: Type.Optional(
      Type.Array(ReleasePlanSchemaSchema, {
        description: 'Release plans for this feature environment',
      }),
    ),
    safeguards: Type.Optional(
      Type.Array(FeatureEnvironmentSafeguardSchemaSchema, {
        description: 'Safeguards for this feature environment',
      }),
    ),
    yes: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'How many times the feature evaluated to true (enabled)',
        examples: [974],
      }),
    ),
    no: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'How many times the feature evaluated to false (disabled)',
        examples: [50],
      }),
    ),
  },
  {
    ref: 'featureEnvironmentSchema',
    additionalProperties: false,
    description: 'A detailed description of the feature environment',
  },
)

export type FeatureEnvironmentSchema = Static<typeof FeatureEnvironmentSchemaSchema>

export const FeatureSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'Unique feature name', examples: ['disable-comments'] }),
    type: Type.Optional(
      Type.String({
        description:
          'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
        examples: ['kill-switch'],
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Detailed description of the feature',
          examples: ['Controls disabling of the comments section in case of an incident'],
        }),
        Type.Null(),
      ]),
    ),
    archived: Type.Optional(
      Type.Boolean({ description: '`true` if the feature is archived', examples: [true] }),
    ),
    project: Type.Optional(
      Type.String({
        description: 'Name of the project the feature belongs to',
        examples: ['dx-squad'],
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description: '`true` if the feature is enabled, otherwise `false`.',
        examples: [true],
      }),
    ),
    stale: Type.Optional(
      Type.Boolean({
        description:
          '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
        examples: [false],
      }),
    ),
    favorite: Type.Optional(
      Type.Boolean({
        description: '`true` if the feature was favorited, otherwise `false`.',
        examples: [true],
      }),
    ),
    impressionData: Type.Optional(
      Type.Boolean({
        description:
          '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
        examples: [false],
      }),
    ),
    createdAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date the feature was created',
          examples: ['2023-01-28T15:21:39.975Z'],
        }),
        Type.Null(),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Object(
        {
          id: Type.Integer({ description: 'The user id', examples: [123] }),
          name: Type.String({ description: 'Name of the user', examples: ['User'] }),
          imageUrl: Type.String({
            description: 'URL used for the user profile image',
            examples: ['https://example.com/242x200.png'],
          }),
        },
        { additionalProperties: false, description: 'User who created the feature flag' },
      ),
    ),
    archivedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date the feature was archived',
          examples: ['2023-01-29T15:21:39.975Z'],
        }),
        Type.Null(),
      ]),
    ),
    environments: Type.Optional(
      Type.Array(FeatureEnvironmentSchemaSchema, {
        description: 'The list of environments where the feature can be used',
      }),
    ),
    tags: Type.Optional(
      Type.Union([
        Type.Array(TagSchemaSchema, { description: 'The list of feature tags' }),
        Type.Null(),
      ]),
    ),
    children: Type.Optional(
      Type.Array(Type.String({ examples: ['some-feature'] }), {
        description:
          'The list of child feature names. This is an experimental field and may change.',
      }),
    ),
    lifecycle: Type.Optional(
      Type.Object(
        {
          stage: Type.Union(
            [
              Type.Literal('initial'),
              Type.Literal('pre-live'),
              Type.Literal('live'),
              Type.Literal('completed'),
              Type.Literal('archived'),
            ],
            { description: 'The name of the current lifecycle stage', examples: ['initial'] },
          ),
          status: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
                examples: ['kept'],
              }),
              Type.Null(),
            ]),
          ),
          enteredStageAt: Type.String({
            format: 'date-time',
            description: 'When the feature entered this stage',
            examples: ['2023-01-28T15:21:39.975Z'],
          }),
        },
        { additionalProperties: false, description: 'Current lifecycle stage of the feature' },
      ),
    ),
    dependencies: Type.Optional(
      Type.Array(
        Type.Object(
          {
            feature: Type.String({
              description: 'The name of the parent feature',
              examples: ['some-feature'],
            }),
            enabled: Type.Optional(
              Type.Boolean({
                description: 'Whether the parent feature is enabled or not',
                examples: [true],
              }),
            ),
            variants: Type.Optional(
              Type.Array(Type.String({ examples: ['some-feature-blue-variant'] }), {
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
    collaborators: Type.Optional(
      Type.Object(
        {
          users: Type.Array(
            Type.Object(
              {
                id: Type.Integer({ description: "The user's id", examples: [123] }),
                name: Type.String({
                  description:
                    "The user's name, username, or email (prioritized in that order). If none of those are present, this property will be set to the string `unknown`",
                  examples: ['User'],
                }),
                imageUrl: Type.String({
                  description: "The URL to the user's profile image",
                  examples: ['https://example.com/242x200.png'],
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
    links: Type.Optional(
      Type.Array(
        Type.Object(
          {
            id: Type.String({
              description: 'The id of the link',
              examples: ['01JTJNCJ5XVP2KPJFA03YRBZCA'],
            }),
            url: Type.String({
              description: 'The URL the feature is linked to',
              examples: ['https://github.com/search?q=cleanupReminder&type=code'],
            }),
            title: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The description of the link',
                  examples: ['Github cleanup'],
                }),
                Type.Null(),
              ]),
            ),
            feature: Type.Optional(
              Type.String({
                description: 'The name of the feature this link belongs to',
                examples: ['disable-comments'],
              }),
            ),
          },
          { additionalProperties: false },
        ),
        { description: 'The list of links. This is an experimental field and may change.' },
      ),
    ),
    payloadSchema: Type.Optional(
      Type.Any({
        description:
          'The JSON Schema document, draft 2020-12, that describes the variant payloads of the flag. Absent when the flag has none. Only present on Unleash Enterprise. This is an experimental field and may change.',
      }),
    ),
    lifetimeDays: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'The lifetime of this flag in days. If the value is `0`, the flag is expected to be permanent. Absent when the flag uses the lifetime of its feature type. This is an experimental field and may change.',
        examples: [40],
      }),
    ),
    expectedLifetimeEndsAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date the flag is expected to reach the end of its lifetime. `null` if the flag is permanent. This is an experimental field and may change.',
          examples: ['2026-11-16T14:34:12.123Z'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'featureSchema', additionalProperties: false, description: 'A feature flag definition' },
)

export type FeatureSchema = Static<typeof FeatureSchemaSchema>

export const FeatureTagSchemaSchema = Type.Object(
  {
    featureName: Type.String({
      description: 'The name of the feature this tag is applied to',
      examples: ['my-feature'],
    }),
    tagType: Type.Optional(
      Type.String({
        description:
          'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
        examples: ['simple'],
      }),
    ),
    tagValue: Type.String({ description: 'The value of the tag', examples: ['my-tag'] }),
    createdByUserId: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The id of the user who created this tag', examples: [1] }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'featureTagSchema',
    additionalProperties: false,
    description: 'Describes a tag applied to a feature',
  },
)

export type FeatureTagSchema = Static<typeof FeatureTagSchemaSchema>

export const FeatureDependenciesSchemaSchema = Type.Object(
  {
    feature: Type.String({
      description: 'The name of the child feature.',
      examples: ['child_feature'],
    }),
    dependencies: Type.Array(DependentFeatureSchemaSchema, {
      description: 'List of parent features for the child feature',
    }),
  },
  {
    ref: 'featureDependenciesSchema',
    additionalProperties: false,
    description: 'Feature dependency connection between a child feature and its dependencies',
  },
)

export type FeatureDependenciesSchema = Static<typeof FeatureDependenciesSchemaSchema>

export const LinkSchemaSchema = Type.Object(
  {
    url: Type.String({
      description: 'The URL the feature is linked to',
      examples: ['https://github.com/search?q=cleanupReminder&type=code'],
    }),
    title: Type.Optional(
      Type.Union([
        Type.String({ description: 'The description of the link', examples: ['Github cleanup'] }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'linkSchema', description: 'The link to any URL related to the feature' },
)

export type LinkSchema = Static<typeof LinkSchemaSchema>

export const FeatureLinksSchemaSchema = Type.Object(
  {
    feature: Type.String({
      description: 'The name of the child feature.',
      examples: ['child_feature'],
    }),
    links: Type.Array(LinkSchemaSchema, { description: 'List of feature links' }),
  },
  {
    ref: 'featureLinksSchema',
    additionalProperties: false,
    description: 'A list of links for a feature',
  },
)

export type FeatureLinksSchema = Static<typeof FeatureLinksSchemaSchema>

export const ExportResultSchemaSchema = Type.Object(
  {
    features: Type.Array(FeatureSchemaSchema, {
      description: 'All the exported features.',
      examples: [
        [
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
      ],
    }),
    featureStrategies: Type.Array(FeatureStrategySchemaSchema, {
      description:
        'All strategy instances that are used by the exported features in the `features` list.',
      examples: [
        [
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
      ],
    }),
    featureEnvironments: Type.Optional(
      Type.Array(FeatureEnvironmentSchemaSchema, {
        description:
          'Environment-specific configuration for all the features in the `features` list. Includes data such as whether the feature is enabled in the selected export environment, whether there are any variants assigned, etc.',
        examples: [
          [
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
        ],
      }),
    ),
    contextFields: Type.Optional(
      Type.Array(ContextFieldSchemaSchema, {
        description:
          'A list of all the context fields that are in use by any of the strategies in the `featureStrategies` list.',
        examples: [
          [
            {
              name: 'appName',
              description: 'Allows you to constrain on application name',
              stickiness: false,
              sortOrder: 2,
              legalValues: [],
            },
          ],
        ],
      }),
    ),
    featureTags: Type.Optional(
      Type.Array(FeatureTagSchemaSchema, {
        description:
          'A list of all the tags that have been applied to any of the features in the `features` list.',
        examples: [[{ featureName: 'my-feature', tagType: 'simple', tagValue: 'user-facing' }]],
      }),
    ),
    segments: Type.Optional(
      Type.Array(
        Type.Object({ id: Type.Number(), name: Type.String() }, { additionalProperties: false }),
        {
          description:
            'A list of all the segments that are used by the strategies in the `featureStrategies` list.',
          examples: [[{ id: 1, name: 'new-segment-name' }]],
        },
      ),
    ),
    tagTypes: Type.Array(TagTypeSchemaSchema, {
      description: 'A list of all of the tag types that are used in the `featureTags` list.',
      examples: [
        [{ name: 'simple', description: 'Used to simplify filtering of features', icon: '#' }],
      ],
    }),
    dependencies: Type.Optional(
      Type.Array(FeatureDependenciesSchemaSchema, {
        description: 'A list of all the dependencies for features in `features` list.',
      }),
    ),
    links: Type.Optional(
      Type.Array(FeatureLinksSchemaSchema, {
        description: 'A list of links for features in `features` list.',
      }),
    ),
  },
  {
    ref: 'exportResultSchema',
    additionalProperties: false,
    description:
      'The result of the export operation, providing you with the feature flag definitions, strategy definitions and the rest of the elements relevant to the features (tags, environments etc.)',
  },
)

export type ExportResultSchema = Static<typeof ExportResultSchemaSchema>

export const FeatureEnvironmentMetricsSchemaSchema = Type.Object(
  {
    featureName: Type.Optional(
      Type.String({ description: 'The name of the feature', examples: ['my.special.feature'] }),
    ),
    appName: Type.Optional(
      Type.String({
        description: 'The name of the application the SDK is being used in',
        examples: ['accounting'],
      }),
    ),
    environment: Type.String({
      description: 'Which environment the SDK is being used in',
      examples: ['development'],
    }),
    timestamp: DateSchemaSchema,
    yes: Type.Integer({
      minimum: 0,
      description: 'How many times the toggle evaluated to true',
      examples: [974],
    }),
    no: Type.Integer({
      minimum: 0,
      description: 'How many times the toggle evaluated to false',
      examples: [50],
    }),
    variants: Type.Optional(
      Type.Record(Type.String(), Type.Integer({ minimum: 0 }), {
        description: 'How many times each variant was returned',
        examples: [{ variantA: 15, variantB: 25, variantC: 5 }],
      }),
    ),
  },
  {
    ref: 'featureEnvironmentMetricsSchema',
    additionalProperties: false,
    description:
      'How many times `feautreName` was evaluated to `true` (yes) and `false` (no) for `appName` in `environmnet`',
  },
)

export type FeatureEnvironmentMetricsSchema = Static<typeof FeatureEnvironmentMetricsSchemaSchema>

export const FeatureEnvironmentTotalUsageSchemaSchema = Type.Object(
  {
    environment: Type.String({
      description: 'The environment the metrics were recorded in',
      examples: ['development'],
    }),
    yes: Type.Integer({
      minimum: 0,
      description: 'How many times the flag evaluated to true',
      examples: [974],
    }),
    no: Type.Integer({
      minimum: 0,
      description: 'How many times the flag evaluated to false',
      examples: [50],
    }),
  },
  {
    ref: 'featureEnvironmentTotalUsageSchema',
    additionalProperties: false,
    description:
      'How many times the feature flag was evaluated to `true` (yes) and `false` (no) in an environment, accumulated over the metrics retention period',
  },
)

export type FeatureEnvironmentTotalUsageSchema = Static<
  typeof FeatureEnvironmentTotalUsageSchemaSchema
>

export const FeatureEventsSchemaSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Literal(1, { description: 'An API versioning number', examples: [1] }),
    ),
    toggleName: Type.Optional(
      Type.String({
        description: 'The name of the feature flag these events relate to',
        examples: ['my.first.feature.flag'],
      }),
    ),
    events: Type.Array(EventSchemaSchema, { description: 'The list of events' }),
    totalEvents: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'How many events are there for this feature flag',
        examples: [13],
      }),
    ),
  },
  {
    ref: 'featureEventsSchema',
    additionalProperties: false,
    description: 'One or more events happening to a specific feature flag',
  },
)

export type FeatureEventsSchema = Static<typeof FeatureEventsSchemaSchema>

export const FeatureLifecycleCompletedSchemaSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('kept'), Type.Literal('discarded')], {
      description: 'The status of the feature after it has been marked as completed',
      examples: ['kept'],
    }),
    statusValue: Type.Optional(
      Type.String({
        description: 'The metadata value passed in together with status',
        examples: ['variant1'],
      }),
    ),
  },
  {
    ref: 'featureLifecycleCompletedSchema',
    additionalProperties: false,
    description: 'A feature that has been marked as completed',
  },
)

export type FeatureLifecycleCompletedSchema = Static<typeof FeatureLifecycleCompletedSchemaSchema>

export const FeatureLifecycleCountSchemaSchema = Type.Object(
  {
    initial: Type.Number({ description: 'Number of features in the initial stage', examples: [1] }),
    preLive: Type.Number({
      description: 'Number of features in the pre-live stage',
      examples: [1],
    }),
    live: Type.Number({ description: 'Number of features in the live stage', examples: [1] }),
    completed: Type.Number({
      description: 'Number of features in the completed stage',
      examples: [1],
    }),
    archived: Type.Number({
      description: 'Number of features in the archived stage',
      examples: [1],
    }),
  },
  {
    ref: 'featureLifecycleCountSchema',
    additionalProperties: false,
    description: 'A number features in each of the lifecycle stages',
  },
)

export type FeatureLifecycleCountSchema = Static<typeof FeatureLifecycleCountSchemaSchema>

export const FeatureLifecycleSchemaSchema = Type.Array(
  Type.Object(
    {
      stage: Type.Union(
        [
          Type.Literal('initial'),
          Type.Literal('pre-live'),
          Type.Literal('live'),
          Type.Literal('completed'),
          Type.Literal('archived'),
        ],
        {
          description: 'The name of the lifecycle stage that got recorded for a given feature',
          examples: ['initial'],
        },
      ),
      status: Type.Optional(
        Type.String({
          description:
            'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
          examples: ['kept'],
        }),
      ),
      enteredStageAt: Type.String({
        format: 'date-time',
        description: 'The date when the feature entered a given stage',
        examples: ['2023-01-28T16:21:39.975Z'],
      }),
    },
    { additionalProperties: false, description: 'The lifecycle stage of the feature' },
  ),
  { ref: 'featureLifecycleSchema', description: 'A list of lifecycle stages for a given feature' },
)

export type FeatureLifecycleSchema = Static<typeof FeatureLifecycleSchemaSchema>

export const FeatureMetricsSchemaSchema = Type.Object(
  {
    version: Type.Integer({ minimum: 1, description: 'The version of this schema' }),
    maturity: Type.String({
      description: 'The maturity level of this API (alpha, beta, stable, deprecated)',
      examples: ['stable'],
    }),
    data: Type.Array(FeatureEnvironmentMetricsSchemaSchema, {
      description: 'Metrics gathered per environment',
    }),
  },
  {
    ref: 'featureMetricsSchema',
    additionalProperties: false,
    description: 'A batch of feature metrics',
  },
)

export type FeatureMetricsSchema = Static<typeof FeatureMetricsSchemaSchema>

export const FeatureSearchEnvironmentSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the environment', examples: ['my-dev-env'] }),
    featureName: Type.Optional(
      Type.String({ description: 'The name of the feature', examples: ['disable-comments'] }),
    ),
    environment: Type.Optional(
      Type.String({ description: 'The name of the environment', examples: ['development'] }),
    ),
    type: Type.String({ description: 'The type of the environment', examples: ['development'] }),
    enabled: Type.Boolean({
      description: '`true` if the feature is enabled for the environment, otherwise `false`.',
      examples: [true],
    }),
    sortOrder: Type.Optional(
      Type.Number({
        description: 'The sort order of the feature environment in the feature environments list',
        examples: [3],
      }),
    ),
    variantCount: Type.Optional(Type.Number({ description: 'The number of defined variants' })),
    strategies: Type.Optional(
      Type.Array(FeatureStrategySchemaSchema, {
        description: 'A list of activation strategies for the feature environment',
      }),
    ),
    variants: Type.Optional(
      Type.Array(VariantSchemaSchema, {
        description: 'A list of variants for the feature environment',
      }),
    ),
    changeRequestIds: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'Experimental. A list of change request identifiers for actionable change requests that are not Cancelled, Rejected or Approved.',
      }),
    ),
    milestoneName: Type.Optional(
      Type.String({
        description: 'Experimental: The name of the currently active release plan milestone',
        examples: ['Phase One'],
      }),
    ),
    milestoneOrder: Type.Optional(
      Type.Number({
        description:
          'Experimental: The zero-indexed order of currently active milestone in the list of all release plan milestones',
        examples: [0],
      }),
    ),
    totalMilestones: Type.Optional(
      Type.Number({
        description:
          'Experimental: The total number of milestones in the feature environment release plan',
        examples: [0],
      }),
    ),
    lastSeenAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date when metrics where last collected for the feature environment',
          examples: ['2023-01-28T16:21:39.975Z'],
        }),
        Type.Null(),
      ]),
    ),
    hasStrategies: Type.Optional(
      Type.Boolean({ description: 'Whether the feature has any strategies defined.' }),
    ),
    hasEnabledStrategies: Type.Optional(
      Type.Boolean({ description: 'Whether the feature has any enabled strategies defined.' }),
    ),
    releasePlans: Type.Optional(
      Type.Array(ReleasePlanSchemaSchema, {
        description: 'Release plans for this feature environment',
      }),
    ),
    safeguards: Type.Optional(
      Type.Array(FeatureEnvironmentSafeguardSchemaSchema, {
        description: 'Safeguards for this feature environment',
      }),
    ),
    yes: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'How many times the toggle evaluated to true in last hour bucket',
        examples: [974],
      }),
    ),
    no: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'How many times the toggle evaluated to false in last hour bucket',
        examples: [50],
      }),
    ),
  },
  {
    ref: 'featureSearchEnvironmentSchema',
    additionalProperties: false,
    description: 'A detailed description of the feature environment',
  },
)

export type FeatureSearchEnvironmentSchema = Static<typeof FeatureSearchEnvironmentSchemaSchema>

export const FeatureSearchResponseSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'Unique feature name', examples: ['disable-comments'] }),
    type: Type.String({
      description:
        'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
      examples: ['kill-switch'],
    }),
    description: Type.Union([
      Type.String({
        description: 'Detailed description of the feature',
        examples: ['Controls disabling of the comments section in case of an incident'],
      }),
      Type.Null(),
    ]),
    dependencyType: Type.Union([
      Type.Union([Type.Literal('parent'), Type.Literal('child')], {
        description:
          "The type of dependency. 'parent' means that the feature is a parent feature, 'child' means that the feature is a child feature.",
        examples: ['parent'],
      }),
      Type.Null(),
    ]),
    project: Type.String({
      description: 'Name of the project the feature belongs to',
      examples: ['dx-squad'],
    }),
    stale: Type.Boolean({
      description:
        '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
      examples: [false],
    }),
    favorite: Type.Boolean({
      description: '`true` if the feature was favorited, otherwise `false`.',
      examples: [true],
    }),
    impressionData: Type.Boolean({
      description:
        '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
      examples: [false],
    }),
    createdAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'The date the feature was created',
        examples: ['2023-01-28T15:21:39.975Z'],
      }),
      Type.Null(),
    ]),
    archivedAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'The date the feature was archived',
        examples: ['2023-01-29T15:21:39.975Z'],
      }),
      Type.Null(),
    ]),
    environments: Type.Array(FeatureSearchEnvironmentSchemaSchema, {
      description: 'The list of environments where the feature can be used',
    }),
    segments: Type.Array(Type.String(), {
      description: 'The list of segments the feature is enabled for.',
      examples: [['pro-users', 'main-segment']],
    }),
    tags: Type.Optional(
      Type.Union([
        Type.Array(TagSchemaSchema, { description: 'The list of feature tags' }),
        Type.Null(),
      ]),
    ),
    lifecycle: Type.Optional(
      Type.Object(
        {
          stage: Type.Union(
            [
              Type.Literal('initial'),
              Type.Literal('pre-live'),
              Type.Literal('live'),
              Type.Literal('completed'),
              Type.Literal('archived'),
            ],
            { description: 'The name of the current lifecycle stage', examples: ['initial'] },
          ),
          status: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
                examples: ['kept'],
              }),
              Type.Null(),
            ]),
          ),
          enteredStageAt: Type.String({
            format: 'date-time',
            description: 'When the feature entered this stage',
            examples: ['2023-01-28T15:21:39.975Z'],
          }),
        },
        { additionalProperties: false, description: 'Current lifecycle stage of the feature' },
      ),
    ),
    createdBy: Type.Object(
      {
        id: Type.Integer({ description: 'The user id', examples: [123] }),
        name: Type.String({ description: 'Name of the user', examples: ['User'] }),
        imageUrl: Type.String({
          description: 'URL used for the user profile image',
          examples: ['https://example.com/242x200.png'],
        }),
      },
      { additionalProperties: false, description: 'User who created the feature flag' },
    ),
  },
  {
    ref: 'featureSearchResponseSchema',
    additionalProperties: false,
    description: 'A feature flag definition',
  },
)

export type FeatureSearchResponseSchema = Static<typeof FeatureSearchResponseSchemaSchema>

export const FeatureStrategySegmentSchemaSchema = Type.Object(
  {
    segmentId: Type.Integer({ description: 'The ID of the segment', examples: [2] }),
    featureStrategyId: Type.String({
      description: 'The ID of the strategy',
      examples: ['e2caa08f-30c4-4aa3-b955-54ca9e93dc13'],
    }),
  },
  {
    ref: 'featureStrategySegmentSchema',
    additionalProperties: false,
    description: 'An object containing a segment identifier and a strategy identifier.',
  },
)

export type FeatureStrategySegmentSchema = Static<typeof FeatureStrategySegmentSchemaSchema>

export const FeatureTypeCountSchemaSchema = Type.Object(
  {
    type: Type.String({
      description:
        'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
      examples: ['kill-switch'],
    }),
    count: Type.Number({ description: 'Number of feature flags of this type', examples: [1] }),
  },
  {
    ref: 'featureTypeCountSchema',
    additionalProperties: false,
    description: 'A count of feature flags of a specific type',
  },
)

export type FeatureTypeCountSchema = Static<typeof FeatureTypeCountSchemaSchema>

export const FeatureTypeSchemaSchema = Type.Object(
  {
    id: Type.String({
      description: 'The identifier of this feature flag type.',
      examples: ['kill-switch'],
    }),
    name: Type.String({
      description: 'The display name of this feature flag type.',
      examples: ['Kill switch'],
    }),
    description: Type.String({
      description: 'A description of what this feature flag type is intended to be used for.',
      examples: [
        'Kill switch feature flags are used to quickly turn on or off critical functionality in your system.',
      ],
    }),
    lifetimeDays: Type.Union([
      Type.Integer({
        minimum: 0,
        description:
          'How many days it takes before a feature flag of this type is flagged as [potentially stale](https://docs.getunleash.io/concepts/technical-debt#stale-and-potentially-stale-toggles) by Unleash. If this value is `null`, Unleash will never mark it as potentially stale.',
        examples: [40],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'featureTypeSchema',
    additionalProperties: false,
    description:
      'A [feature flag type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types).',
  },
)

export type FeatureTypeSchema = Static<typeof FeatureTypeSchemaSchema>

export const FeatureTypesSchemaSchema = Type.Object(
  {
    version: Type.Literal(1, {
      description:
        'The schema version used to describe the feature flag types listed in the `types` property.',
      examples: [1],
    }),
    types: Type.Array(FeatureTypeSchemaSchema, {
      description: 'The list of feature flag types.',
      examples: [
        [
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
      ],
    }),
  },
  {
    ref: 'featureTypesSchema',
    additionalProperties: false,
    description:
      'A list of [feature flag types](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types) and the schema version used to represent those feature types.',
  },
)

export type FeatureTypesSchema = Static<typeof FeatureTypesSchemaSchema>

export const FeatureUsageSchemaSchema = Type.Object(
  {
    version: Type.Integer({ minimum: 1, description: 'The version of this schema' }),
    maturity: Type.String({
      description: 'The maturity level of this API (alpha, beta, stable, deprecated)',
      examples: ['stable'],
    }),
    featureName: Type.String({
      description: 'The name of the feature',
      examples: ['my.special.feature'],
    }),
    lastHourUsage: Type.Array(FeatureEnvironmentMetricsSchemaSchema, {
      description:
        'Last hour statistics. Accumulated per feature per environment. Contains counts for evaluations to true (yes) and to false (no)',
    }),
    totalUsage: Type.Optional(
      Type.Array(FeatureEnvironmentTotalUsageSchemaSchema, {
        description:
          'Total usage per environment, accumulated over the metrics retention period and sorted by environment name.',
      }),
    ),
    seenApplications: Type.Array(Type.String(), {
      description: 'A list of applications seen using this feature',
      examples: [['accounting', 'billing', 'booking']],
    }),
  },
  {
    ref: 'featureUsageSchema',
    additionalProperties: false,
    description:
      'How many applications have seen this feature flag, as well as how this feature was evaluated the last hour',
  },
)

export type FeatureUsageSchema = Static<typeof FeatureUsageSchemaSchema>

export const FeatureVariantsSchemaSchema = Type.Object(
  {
    version: Type.Integer({
      description: 'The version of the feature variants schema.',
      examples: [1],
    }),
    variants: Type.Array(VariantSchemaSchema, {
      description: 'All variants defined for a specific feature flag.',
    }),
  },
  {
    ref: 'featureVariantsSchema',
    additionalProperties: false,
    description: 'A versioned collection of feature flag variants.',
  },
)

export type FeatureVariantsSchema = Static<typeof FeatureVariantsSchemaSchema>

export const FeedbackCreateSchemaSchema = Type.Object(
  {
    neverShow: Type.Optional(
      Type.Boolean({
        description:
          '`true` if the user has asked never to see this feedback questionnaire again. Defaults to `false`.',
        examples: [false],
      }),
    ),
    feedbackId: Type.String({
      description: 'The name of the feedback session',
      examples: ['pnps'],
    }),
  },
  { ref: 'feedbackCreateSchema', description: 'User feedback information to be created.' },
)

export type FeedbackCreateSchema = Static<typeof FeedbackCreateSchemaSchema>

export const FeedbackResponseSchemaSchema = Type.Object(
  {
    userId: Type.Optional(
      Type.Integer({ description: 'The ID of the user that gave the feedback.', examples: [2] }),
    ),
    neverShow: Type.Optional(
      Type.Boolean({
        description: '`true` if the user has asked never to see this feedback questionnaire again.',
        examples: [false],
      }),
    ),
    given: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When this feedback was given',
          examples: ['2023-07-06T08:29:21.282Z'],
        }),
        Type.Null(),
      ]),
    ),
    feedbackId: Type.Optional(
      Type.String({ description: 'The name of the feedback session', examples: ['pnps'] }),
    ),
  },
  {
    ref: 'feedbackResponseSchema',
    additionalProperties: false,
    description: 'User feedback information about a particular feedback item.',
  },
)

export type FeedbackResponseSchema = Static<typeof FeedbackResponseSchemaSchema>

export const FeedbackUpdateSchemaSchema = Type.Object(
  {
    userId: Type.Optional(
      Type.Integer({ description: 'The ID of the user that gave the feedback.', examples: [2] }),
    ),
    neverShow: Type.Optional(
      Type.Boolean({
        description: '`true` if the user has asked never to see this feedback questionnaire again.',
        examples: [false],
      }),
    ),
    given: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When this feedback was given',
          examples: ['2023-07-06T08:29:21.282Z'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'feedbackUpdateSchema', description: 'User feedback information to be updated.' },
)

export type FeedbackUpdateSchema = Static<typeof FeedbackUpdateSchemaSchema>

export const FlagCreatorsSchemaSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'The total number of flag creators matching the search and access filters.',
      examples: [50],
    }),
    flagCreators: Type.Array(
      Type.Object(
        {
          id: Type.Integer({ description: 'The user id.', examples: [50] }),
          name: Type.String({
            description:
              "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
            examples: ['User'],
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'The flag creators returned in the current page.' },
    ),
  },
  {
    ref: 'flagCreatorsSchema',
    description: 'A paginated list of users who have created flags across accessible projects.',
  },
)

export type FlagCreatorsSchema = Static<typeof FlagCreatorsSchemaSchema>

export const FrontendApiClientSchemaSchema = Type.Object(
  {
    appName: Type.String({ description: 'Name of the application using Unleash' }),
    instanceId: Type.Optional(
      Type.String({
        description: 'Instance id for this application (typically hostname, podId or similar)',
      }),
    ),
    sdkVersion: Type.Optional(
      Type.String({ description: 'Optional field that describes the sdk version (name:version)' }),
    ),
    environment: Type.Optional(
      Type.String({ description: 'deprecated', examples: ['development'], deprecated: true }),
    ),
    interval: Type.Number({
      description:
        'At which interval, in milliseconds, will this client be expected to send metrics',
    }),
    started: Type.Union([Type.String({ format: 'date-time' }), Type.Number()], {
      description: 'When this client started. Should be reported as ISO8601 time.',
    }),
    strategies: Type.Array(Type.String(), {
      description: 'List of strategies implemented by this application',
    }),
  },
  { ref: 'frontendApiClientSchema', description: 'Frontend SDK client registration information' },
)

export type FrontendApiClientSchema = Static<typeof FrontendApiClientSchemaSchema>

export const FrontendApiFeatureSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'Unique feature name.', examples: ['disable-comments'] }),
    enabled: Type.Boolean({ description: 'Always set to `true`.', examples: [true] }),
    impressionData: Type.Boolean({
      description:
        '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
      examples: [false],
    }),
    variant: Type.Optional(
      Type.Object(
        {
          name: Type.String({
            description: 'The variants name. Is unique for this feature flag',
            examples: ['blue_group'],
          }),
          enabled: Type.Boolean({
            description: 'Whether the variant is enabled or not.',
            examples: [true],
          }),
          payload: Type.Optional(
            Type.Object(
              {
                type: Type.Union(
                  [
                    Type.Literal('json'),
                    Type.Literal('csv'),
                    Type.Literal('string'),
                    Type.Literal('number'),
                  ],
                  { description: 'The format of the payload.' },
                ),
                value: Type.String({ description: 'The payload value stringified.' }),
              },
              {
                additionalProperties: false,
                description: 'Extra data configured for this variant',
                examples: [{ type: 'json', value: '{"color": "red"}' }],
              },
            ),
          ),
          feature_enabled: Type.Optional(
            Type.Boolean({
              description: 'Whether the feature is enabled or not.',
              examples: [true],
            }),
          ),
          featureEnabled: Type.Optional(
            Type.Boolean({
              description: 'Use `feature_enabled` instead.',
              examples: [true],
              deprecated: true,
            }),
          ),
        },
        { additionalProperties: false, description: 'Variant details' },
      ),
    ),
  },
  {
    ref: 'frontendApiFeatureSchema',
    additionalProperties: false,
    description: 'Frontend API feature',
  },
)

export type FrontendApiFeatureSchema = Static<typeof FrontendApiFeatureSchemaSchema>

export const FrontendApiFeaturesPostSchemaSchema = Type.Object(
  {
    context: Type.Optional(
      Type.Object(
        {
          appName: Type.Optional(
            Type.String({
              minLength: 1,
              description: 'The name of the application.',
              examples: ['My cool application.'],
            }),
          ),
          currentTime: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
              examples: ['2022-07-05T12:56:41+02:00'],
            }),
          ),
          environment: Type.Optional(
            Type.String({
              description: 'The environment the app is running in.',
              deprecated: true,
            }),
          ),
          properties: Type.Optional(
            Type.Record(Type.String(), Type.String(), {
              description: 'Additional Unleash context properties',
              examples: [{ customContextField: 'this is one!', otherCustomField: '3' }],
            }),
          ),
          remoteAddress: Type.Optional(
            Type.String({ description: "The app's IP address", examples: ['192.168.1.1'] }),
          ),
          sessionId: Type.Optional(
            Type.String({
              description: 'An identifier for the current session',
              examples: ['b65e7b23-fec0-4814-a129-0e9861ef18fc'],
            }),
          ),
          userId: Type.Optional(
            Type.String({
              description: 'An identifier for the current user',
              examples: ['username@provider.com'],
            }),
          ),
        },
        { description: 'The Unleash context.' },
      ),
    ),
  },
  {
    ref: 'frontendApiFeaturesPostSchema',
    description: 'The Unleash frontend API POST request body.',
  },
)

export type FrontendApiFeaturesPostSchema = Static<typeof FrontendApiFeaturesPostSchemaSchema>

export const FrontendApiFeaturesSchemaSchema = Type.Object(
  {
    toggles: Type.Array(FrontendApiFeatureSchemaSchema, {
      description: 'The actual features returned to the Frontend SDK',
    }),
  },
  {
    ref: 'frontendApiFeaturesSchema',
    additionalProperties: false,
    description: 'Frontend SDK features list',
  },
)

export type FrontendApiFeaturesSchema = Static<typeof FrontendApiFeaturesSchemaSchema>

export const GroupItemSchemaSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The group id', examples: [1] })),
    name: Type.String({ description: 'The name of the group', examples: ['DX team'] }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A custom description of the group',
          examples: ['Current members of the DX squad'],
        }),
        Type.Null(),
      ]),
    ),
    mappingsSSO: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of SSO groups that should map to this Unleash group',
        examples: [['SSOGroup1', 'SSOGroup2']],
      }),
    ),
    rootRole: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    scimId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The SCIM ID of the group, only present if managed by SCIM',
          examples: ['01HTMEXAMPLESCIMID7SWWGHN7'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'groupItemSchema',
    additionalProperties: false,
    description: 'A detailed information about a user group',
  },
)

export type GroupItemSchema = Static<typeof GroupItemSchemaSchema>

export const UserSchemaSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The user id', examples: [123] }),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the user', examples: ['User'] }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.String({ description: 'Email of the user', examples: ['user@example.com'] }),
    ),
    username: Type.Optional(
      Type.Union([
        Type.String({ description: 'A unique username for the user', examples: ['hunter'] }),
        Type.Null(),
      ]),
    ),
    imageUrl: Type.Optional(
      Type.String({
        description: 'URL used for the user profile image',
        examples: ['https://example.com/242x200.png'],
      }),
    ),
    inviteLink: Type.Optional(
      Type.String({
        description:
          'If the user is actively inviting other users, this is the link that can be shared with other users',
        examples: ['http://localhost:4242/invite-link/some-secret'],
      }),
    ),
    loginAttempts: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'How many unsuccessful attempts at logging in has the user made',
        examples: [3],
      }),
    ),
    emailSent: Type.Optional(
      Type.Boolean({
        description: 'Is the welcome email sent to the user or not',
        examples: [false],
      }),
    ),
    rootRole: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Which [root role](https://docs.getunleash.io/concepts/rbac#predefined-roles) this user is assigned',
        examples: [1],
      }),
    ),
    seenAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The last time this user logged in',
          examples: ['2023-06-30T11:42:00.345Z'],
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The user was created at this time',
        examples: ['2023-06-30T11:41:00.123Z'],
      }),
    ),
    accountType: Type.Optional(
      Type.Union([Type.Literal('User'), Type.Literal('Service Account')], {
        description: 'A user is either an actual User or a Service Account',
        examples: ['User'],
      }),
    ),
    permissions: Type.Optional(Type.Array(Type.String(), { description: 'Deprecated' })),
    scimId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The SCIM ID of the user, only present if managed by SCIM',
          examples: ['01HTMEXAMPLESCIMID7SWWGHN6'],
        }),
        Type.Null(),
      ]),
    ),
    seatType: Type.Optional(
      Type.Union([
        Type.String({ description: 'The seat type of this user', examples: ['Regular'] }),
        Type.Null(),
      ]),
    ),
    companyRole: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The role of the user within the company.',
          examples: ['Developer'],
        }),
        Type.Null(),
      ]),
    ),
    productUpdatesEmailConsent: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether the user has consented to receive product update emails.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    activeSessions: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Count of active browser sessions for this user',
          examples: [2],
        }),
        Type.Null(),
      ]),
    ),
    deletedSessions: Type.Optional(
      Type.Number({
        description: 'Experimental. The number of deleted browser sessions after last login',
        examples: [1],
      }),
    ),
  },
  { ref: 'userSchema', additionalProperties: false, description: 'An Unleash user' },
)

export type UserSchema = Static<typeof UserSchemaSchema>

export const GroupUserModelSchemaSchema = Type.Object(
  {
    joinedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date when the user joined the group',
        examples: ['2023-06-30T11:41:00.123Z'],
      }),
    ),
    createdBy: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The username of the user who added this user to this group',
          examples: ['admin'],
        }),
        Type.Null(),
      ]),
    ),
    user: UserSchemaSchema,
  },
  {
    ref: 'groupUserModelSchema',
    additionalProperties: false,
    description: 'Details for a single user belonging to a group',
  },
)

export type GroupUserModelSchema = Static<typeof GroupUserModelSchemaSchema>

export const GroupSchemaSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The group id', examples: [1] })),
    name: Type.String({ description: 'The name of the group', examples: ['DX team'] }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A custom description of the group',
          examples: ['Current members of the DX squad'],
        }),
        Type.Null(),
      ]),
    ),
    mappingsSSO: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of SSO groups that should map to this Unleash group',
        examples: [['SSOGroup1', 'SSOGroup2']],
      }),
    ),
    rootRole: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Union([
        Type.String({ description: 'A user who created this group', examples: ['admin'] }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When was this group created',
          examples: ['2023-06-30T11:41:00.123Z'],
        }),
        Type.Null(),
      ]),
    ),
    users: Type.Optional(
      Type.Array(GroupUserModelSchemaSchema, {
        description: 'A list of users belonging to this group',
      }),
    ),
    projects: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of projects where this group is used',
        examples: [['default', 'my-project']],
      }),
    ),
    userCount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of users that belong to this group',
        examples: [1],
      }),
    ),
    scimId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The SCIM ID of the group, only present if managed by SCIM',
          examples: ['01HTMEXAMPLESCIMID7SWWGHN7'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'groupSchema',
    additionalProperties: false,
    description: 'A detailed information about a user group',
  },
)

export type GroupSchema = Static<typeof GroupSchemaSchema>

export const GroupWriteResponseSchemaSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The group id', examples: [1] })),
    name: Type.String({ description: 'The name of the group', examples: ['DX team'] }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A custom description of the group',
          examples: ['Current members of the DX squad'],
        }),
        Type.Null(),
      ]),
    ),
    mappingsSSO: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of SSO groups that should map to this Unleash group',
        examples: [['SSOGroup1', 'SSOGroup2']],
      }),
    ),
    rootRole: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Union([
        Type.String({ description: 'A user who created this group', examples: ['admin'] }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When was this group created',
          examples: ['2023-06-30T11:41:00.123Z'],
        }),
        Type.Null(),
      ]),
    ),
    projects: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of projects where this group is used',
        examples: [['default', 'my-project']],
      }),
    ),
    userCount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of users that belong to this group',
        examples: [1],
      }),
    ),
    scimId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The SCIM ID of the group, only present if managed by SCIM',
          examples: ['01HTMEXAMPLESCIMID7SWWGHN7'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'groupWriteResponseSchema',
    additionalProperties: false,
    description:
      'A user group returned after create or update. User membership is intentionally omitted; fetch the group resource when membership details are needed.',
  },
)

export type GroupWriteResponseSchema = Static<typeof GroupWriteResponseSchemaSchema>

export const GroupsSchemaSchema = Type.Object(
  { groups: Type.Optional(Type.Array(GroupSchemaSchema, { description: 'A list of groups' })) },
  {
    ref: 'groupsSchema',
    additionalProperties: false,
    description: 'A list of [user groups](https://docs.getunleash.io/concepts/rbac#user-groups)',
  },
)

export type GroupsSchema = Static<typeof GroupsSchemaSchema>

export const HealthCheckSchemaSchema = Type.Object(
  {
    health: Type.Union([Type.Literal('GOOD'), Type.Literal('BAD')], {
      description:
        'The state this Unleash instance is in. GOOD if the server is up and running. It never returns BAD, if the server is unhealthy you will get an unsuccessful http response.',
      examples: ['GOOD'],
    }),
  },
  {
    ref: 'healthCheckSchema',
    additionalProperties: false,
    description:
      'Used by service orchestrators to decide whether this Unleash instance should be marked as healthy or unhealthy',
  },
)

export type HealthCheckSchema = Static<typeof HealthCheckSchemaSchema>

export const ProjectEnvironmentSchemaSchema = Type.Object(
  {
    environment: Type.String({
      description: 'The environment to add to the project',
      examples: ['development'],
    }),
    changeRequestsEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether change requests should be enabled or for this environment on the project or not',
        examples: [true],
      }),
    ),
    defaultStrategy: Type.Optional(CreateFeatureStrategySchemaSchema),
  },
  {
    ref: 'projectEnvironmentSchema',
    additionalProperties: false,
    description:
      'Add an environment to a project, optionally also sets if change requests are enabled for this environment on the project',
  },
)

export type ProjectEnvironmentSchema = Static<typeof ProjectEnvironmentSchemaSchema>

export const ProjectStatsSchemaSchema = Type.Object(
  {
    avgTimeToProdCurrentWindow: Type.Number({
      description:
        'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
      examples: [10],
    }),
    createdCurrentWindow: Type.Number({
      description: 'The number of feature flags created during the current window',
      examples: [15],
    }),
    createdPastWindow: Type.Number({
      description: 'The number of feature flags created during the previous window',
      examples: [15],
    }),
    archivedCurrentWindow: Type.Number({
      description: 'The number of feature flags that were archived during the current window',
      examples: [5],
    }),
    archivedPastWindow: Type.Number({
      description: 'The number of feature flags that were archived during the previous window',
      examples: [5],
    }),
    projectActivityCurrentWindow: Type.Number({
      description: 'The number of project events that occurred during the current window',
      examples: [100],
    }),
    projectActivityPastWindow: Type.Number({
      description: 'The number of project events that occurred during the previous window',
      examples: [100],
    }),
    projectMembersAddedCurrentWindow: Type.Number({
      description: 'The number of members that were added to the project during the current window',
      examples: [1],
    }),
  },
  {
    ref: 'projectStatsSchema',
    additionalProperties: false,
    description:
      'Statistics for a project, including the average time to production, number of features created, the project activity and more.\n\nStats are divided into current and previous **windows**.\n- The **current window** is the past 30 days.\n- The **previous window** is the 30 days **before** the current window (from 60 to 30 days ago)',
  },
)

export type ProjectStatsSchema = Static<typeof ProjectStatsSchemaSchema>

export const HealthOverviewSchemaSchema = Type.Object(
  {
    version: Type.Integer({ description: 'The project overview version.', examples: [1] }),
    name: Type.String({ description: "The project's name", examples: ['enterprisegrowth'] }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: "The project's description",
          examples: ['The project for all things enterprisegrowth'],
        }),
        Type.Null(),
      ]),
    ),
    defaultStickiness: Type.String({
      description:
        'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
      examples: ['userId'],
    }),
    mode: Type.Union([Type.Literal('open'), Type.Literal('protected'), Type.Literal('private')], {
      description:
        "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
      examples: ['open'],
    }),
    featureLimit: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'A limit on the number of features allowed in the project. Null if no limit.',
          examples: [100],
        }),
        Type.Null(),
      ]),
    ),
    members: Type.Integer({
      minimum: 0,
      description: 'The number of users/members in the project.',
      examples: [5],
    }),
    health: Type.Integer({
      description: 'Use `technicalDebt` instead.',
      examples: [95],
      deprecated: true,
    }),
    technicalDebt: Type.Number({
      minimum: 0,
      maximum: 100,
      description:
        "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
      examples: [25],
    }),
    environments: Type.Array(ProjectEnvironmentSchemaSchema, {
      description:
        'An array containing the names of all the environments configured for the project.',
    }),
    features: Type.Array(FeatureSchemaSchema, {
      description:
        'An array containing an overview of all the features of the project and their individual status',
    }),
    updatedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the project was last updated.',
          examples: ['2023-04-19T08:15:14.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the project was last updated.',
          examples: ['2023-04-19T08:15:14.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    favorite: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the project has been marked as a favorite by the current user requesting the project health overview.',
        examples: [true],
      }),
    ),
    stats: Type.Optional(ProjectStatsSchemaSchema),
    featureNaming: Type.Optional(CreateFeatureNamingPatternSchemaSchema),
  },
  {
    ref: 'healthOverviewSchema',
    additionalProperties: false,
    description:
      "An overview of a project's stats and its health as described in the documentation on [technical debt](https://docs.getunleash.io/concepts/technical-debt)",
  },
)

export type HealthOverviewSchema = Static<typeof HealthOverviewSchemaSchema>

export const HealthReportSchemaSchema = Type.Object(
  {
    version: Type.Integer({ description: 'The project overview version.', examples: [1] }),
    name: Type.String({ description: "The project's name", examples: ['enterprisegrowth'] }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: "The project's description",
          examples: ['The project for all things enterprisegrowth'],
        }),
        Type.Null(),
      ]),
    ),
    defaultStickiness: Type.String({
      description:
        'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
      examples: ['userId'],
    }),
    mode: Type.Union([Type.Literal('open'), Type.Literal('protected'), Type.Literal('private')], {
      description:
        "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
      examples: ['open'],
    }),
    featureLimit: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'A limit on the number of features allowed in the project. Null if no limit.',
          examples: [100],
        }),
        Type.Null(),
      ]),
    ),
    members: Type.Integer({
      minimum: 0,
      description: 'The number of users/members in the project.',
      examples: [5],
    }),
    health: Type.Integer({
      description: 'Use `technicalDebt` instead.',
      examples: [95],
      deprecated: true,
    }),
    technicalDebt: Type.Number({
      minimum: 0,
      maximum: 100,
      description:
        "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
      examples: [25],
    }),
    environments: Type.Array(ProjectEnvironmentSchemaSchema, {
      description:
        'An array containing the names of all the environments configured for the project.',
    }),
    features: Type.Array(FeatureSchemaSchema, {
      description:
        'An array containing an overview of all the features of the project and their individual status',
    }),
    updatedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the project was last updated.',
          examples: ['2023-04-19T08:15:14.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the project was last updated.',
          examples: ['2023-04-19T08:15:14.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    favorite: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the project has been marked as a favorite by the current user requesting the project health overview.',
        examples: [true],
      }),
    ),
    stats: Type.Optional(ProjectStatsSchemaSchema),
    featureNaming: Type.Optional(CreateFeatureNamingPatternSchemaSchema),
    potentiallyStaleCount: Type.Number({
      description: 'The number of potentially stale feature flags.',
      examples: [5],
    }),
    activeCount: Type.Number({ description: 'The number of active feature flags.', examples: [2] }),
    staleCount: Type.Number({ description: 'The number of stale feature flags.', examples: [10] }),
  },
  {
    ref: 'healthReportSchema',
    additionalProperties: false,
    description:
      'A report of the current health of the requested project, with datapoints like counters of currently active, stale, and potentially stale feature flags.',
  },
)

export type HealthReportSchema = Static<typeof HealthReportSchemaSchema>

export const IdSchemaSchema = Type.Object(
  { id: Type.String({ description: 'User email', examples: ['user@example.com'] }) },
  { ref: 'idSchema', additionalProperties: false, description: 'Email id used for password reset' },
)

export type IdSchema = Static<typeof IdSchemaSchema>

export const IdsSchemaSchema = Type.Object(
  {
    ids: Type.Array(Type.Number({ minimum: 0 }), {
      description: 'Ids, for instance userid',
      examples: [[12, 212]],
    }),
  },
  {
    ref: 'idsSchema',
    additionalProperties: false,
    description: 'Used for bulk deleting multiple ids',
  },
)

export type IdsSchema = Static<typeof IdsSchemaSchema>

export const ImportTogglesSchemaSchema = Type.Object(
  {
    project: Type.String({
      description: 'The exported [project](https://docs.getunleash.io/concepts/projects)',
      examples: ['My awesome project'],
    }),
    environment: Type.String({
      description: 'The exported [environment](https://docs.getunleash.io/concepts/environments)',
      examples: ['development'],
    }),
    data: ExportResultSchemaSchema,
  },
  {
    ref: 'importTogglesSchema',
    additionalProperties: false,
    description: 'The result of the export operation for a project and environment, used at import',
  },
)

export type ImportTogglesSchema = Static<typeof ImportTogglesSchemaSchema>

export const ImportTogglesValidateItemSchemaSchema = Type.Object(
  {
    message: Type.String({
      description: 'The validation error message',
      examples: [
        'You cannot import a feature that already exist in other projects. You already have the following features defined outside of project default:',
      ],
    }),
    affectedItems: Type.Array(Type.String(), {
      description: 'The items affected by this error message ',
      examples: [['some-feature-a', 'some-feature-b']],
    }),
  },
  {
    ref: 'importTogglesValidateItemSchema',
    additionalProperties: false,
    description: 'A description of an error or warning pertaining to a feature flag import job.',
  },
)

export type ImportTogglesValidateItemSchema = Static<typeof ImportTogglesValidateItemSchemaSchema>

export const ImportTogglesValidateSchemaSchema = Type.Object(
  {
    errors: Type.Array(ImportTogglesValidateItemSchemaSchema, {
      description:
        'A list of errors that prevent the provided data from being successfully imported.',
      examples: [
        [
          {
            message:
              'You cannot import a feature that already exist in other projects. You already have the following features defined outside of project default:',
            affectedItems: ['my-feature (in project project-854)'],
          },
        ],
      ],
    }),
    warnings: Type.Array(ImportTogglesValidateItemSchemaSchema, {
      description: 'A list of warnings related to the provided data.',
      examples: [
        [
          {
            message:
              'The following strategy types will be used in import. Please make sure the strategy type parameters are configured as in source environment:',
            affectedItems: ['custom-strategy-7'],
          },
        ],
      ],
    }),
    permissions: Type.Optional(
      Type.Array(ImportTogglesValidateItemSchemaSchema, {
        description:
          'Any additional permissions required to import the data. If the list is empty, you require no additional permissions beyond what your user already has.',
        examples: [[]],
      }),
    ),
  },
  {
    ref: 'importTogglesValidateSchema',
    additionalProperties: false,
    description:
      'An object containing [feature import](https://docs.getunleash.io/concepts/import-export) validation results.',
  },
)

export type ImportTogglesValidateSchema = Static<typeof ImportTogglesValidateSchemaSchema>

export const InactiveUserSchemaSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 0, description: 'The user id', examples: [123] }),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Name of the user', examples: ['Ned Ryerson'] }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.String({ description: 'Email of the user', examples: ['user@example.com'] }),
    ),
    username: Type.Optional(
      Type.Union([
        Type.String({ description: 'A unique username for the user', examples: ['nedryerson'] }),
        Type.Null(),
      ]),
    ),
    seenAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The last time this user logged in',
          examples: ['2024-01-25T11:42:00.345Z'],
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The user was created at this time',
        examples: ['2023-12-31T23:59:59.999Z'],
      }),
    ),
    patSeenAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: "The last time this user's PAT token (if any) was used",
          examples: ['2024-01-01T23:59:59.999Z'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'inactiveUserSchema',
    additionalProperties: false,
    description: 'A Unleash user that has been flagged as inactive',
  },
)

export type InactiveUserSchema = Static<typeof InactiveUserSchemaSchema>

export const InactiveUsersSchemaSchema = Type.Object(
  {
    version: Type.Integer({
      minimum: 1,
      description: 'The version of this schema. Used to keep track of compatibility',
      examples: [1],
    }),
    inactiveUsers: Type.Array(InactiveUserSchemaSchema, {
      description: 'The list of users that are flagged as inactive',
    }),
    totalInactiveUsers: Type.Integer({
      description: 'The total number of inactive users',
      examples: [10],
    }),
  },
  {
    ref: 'inactiveUsersSchema',
    additionalProperties: false,
    description: 'A list of users that has been flagged as inactive',
  },
)

export type InactiveUsersSchema = Static<typeof InactiveUsersSchemaSchema>

export const InstanceAdminStatsSchemaSchema = Type.Object(
  {
    instanceId: Type.String({
      description:
        'A unique identifier for this instance. Generated by the database migration scripts at first run. Typically a UUID.',
      examples: ['ed3861ae-78f9-4e8c-8e57-b57efc15f82b'],
    }),
    timestamp: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When these statistics were produced',
          examples: ['2023-06-12T12:25:06Z'],
        }),
        Type.Null(),
      ]),
    ),
    versionOSS: Type.Optional(
      Type.String({
        description: 'The version of Unleash OSS that is bundled in this instance',
        examples: ['5.1.7'],
      }),
    ),
    versionEnterprise: Type.Optional(
      Type.String({
        description: 'The version of Unleash Enterprise that is bundled in this instance',
        examples: ['5.1.7'],
      }),
    ),
    users: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of users this instance has',
        examples: [8],
      }),
    ),
    previousDayMetricsBucketsCount: Type.Optional(
      Type.Object(
        {
          enabledCount: Type.Optional(
            Type.Integer({
              minimum: 0,
              description:
                'The number of enabled/disabled metrics buckets recorded in the previous day',
              examples: [10],
            }),
          ),
          variantCount: Type.Optional(
            Type.Integer({
              minimum: 0,
              description: 'The number of variant metrics buckets recorded in the previous day',
              examples: [10],
            }),
          ),
        },
        {
          description:
            'The number client metrics buckets records recorded in the previous day. # features * # apps * # envs * # hours with metrics',
        },
      ),
    ),
    activeUsers: Type.Optional(
      Type.Object(
        {
          last7: Type.Optional(
            Type.Integer({
              minimum: 0,
              description: 'The number of active users in the last 7 days',
              examples: [5],
            }),
          ),
          last30: Type.Optional(
            Type.Integer({
              minimum: 0,
              description: 'The number of active users in the last 30 days',
              examples: [10],
            }),
          ),
          last60: Type.Optional(
            Type.Integer({
              minimum: 0,
              description: 'The number of active users in the last 60 days',
              examples: [12],
            }),
          ),
          last90: Type.Optional(
            Type.Integer({
              minimum: 0,
              description: 'The number of active users in the last 90 days',
              examples: [15],
            }),
          ),
        },
        { description: 'The number of active users in the last 7, 30 and 90 days' },
      ),
    ),
    licensedUsers: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'The number of users who had access to Unleash within the last 30 days, including those who may have been deleted during this period.',
        examples: [10],
      }),
    ),
    productionChanges: Type.Optional(
      Type.Object(
        {
          last30: Type.Optional(
            Type.Integer({
              minimum: 0,
              description: 'The number of changes in production in the last 30 days',
              examples: [10],
            }),
          ),
          last60: Type.Optional(
            Type.Integer({
              minimum: 0,
              description: 'The number of changes in production in the last 60 days',
              examples: [12],
            }),
          ),
          last90: Type.Optional(
            Type.Integer({
              minimum: 0,
              description: 'The number of changes in production in the last 90 days',
              examples: [15],
            }),
          ),
        },
        {
          description:
            'The number of changes to the production environment in the last 30, 60 and 90 days',
        },
      ),
    ),
    featureToggles: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of feature-toggles this instance has',
        examples: [47],
      }),
    ),
    projects: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of projects defined in this instance.',
        examples: [3],
      }),
    ),
    contextFields: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of context fields defined in this instance.',
        examples: [7],
      }),
    ),
    roles: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of roles defined in this instance',
        examples: [5],
      }),
    ),
    groups: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of groups defined in this instance',
        examples: [12],
      }),
    ),
    environments: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of environments defined in this instance',
        examples: [3],
      }),
    ),
    segments: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of segments defined in this instance',
        examples: [19],
      }),
    ),
    strategies: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of strategies defined in this instance',
        examples: [8],
      }),
    ),
    SAMLenabled: Type.Optional(
      Type.Boolean({
        description: 'Whether or not SAML authentication is enabled for this instance',
        examples: [false],
      }),
    ),
    OIDCenabled: Type.Optional(
      Type.Boolean({
        description: 'Whether or not OIDC authentication is enabled for this instance',
        examples: [true],
      }),
    ),
    clientApps: Type.Optional(
      Type.Array(
        Type.Object(
          {
            range: Type.Optional(
              Type.Union([Type.Literal('allTime'), Type.Literal('30d'), Type.Literal('7d')], {
                description: 'A description of a time range',
                examples: ['30d'],
              }),
            ),
            count: Type.Optional(
              Type.Integer({
                description:
                  'The number of client applications that have been observed in this period',
                examples: [1],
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
    featureExports: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of export operations on this instance',
        examples: [0],
      }),
    ),
    featureImports: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of import operations on this instance',
        examples: [0],
      }),
    ),
    apiTokens: Type.Optional(
      Type.Object(
        {
          admin: Type.Optional(
            Type.Integer({ minimum: 0, description: 'The number of admin tokens.', examples: [5] }),
          ),
          client: Type.Optional(
            Type.Integer({
              minimum: 0,
              description: 'The number of client tokens.',
              examples: [5],
            }),
          ),
          frontend: Type.Optional(
            Type.Integer({
              minimum: 0,
              description: 'The number of frontend tokens.',
              examples: [5],
            }),
          ),
        },
        { description: 'The number of API tokens in Unleash, split by type' },
      ),
    ),
    maxEnvironmentStrategies: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'The highest number of strategies used on a single feature flag in a single environment.',
        examples: [3],
      }),
    ),
    maxConstraints: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The highest number of constraints used on a single strategy.',
        examples: [4],
      }),
    ),
    maxConstraintValues: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The highest number of constraint values used on a single constraint.',
        examples: [17],
      }),
    ),
    releaseTemplates: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of release templates in this instance',
        examples: [2],
      }),
    ),
    releasePlans: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of release plans in this instance',
        examples: [1],
      }),
    ),
    edgeInstanceUsage: Type.Optional(
      Type.Record(Type.String(), Type.Number({ minimum: 0 }), {
        description:
          'The average number of edge instances, per month, in the last 12 months, rounded to 3 decimal places',
        examples: [{ '2025-09': 2.25, '2025-08': 1.75, '2024-10': 0.45 }],
      }),
    ),
    readOnlyUsers: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of ReadOnly users in this instance',
        examples: [1],
      }),
    ),
    sum: Type.Optional(
      Type.String({
        description:
          'A SHA-256 checksum of the instance statistics to be used to verify that the data in this object has not been tampered with',
        examples: ['b023323477abb1eb145bebf3cdb30a1c2063e3edc1f7ae474ed8ed6c80de9a3b'],
      }),
    ),
  },
  {
    ref: 'instanceAdminStatsSchema',
    additionalProperties: false,
    description:
      'Information about an instance and statistics about usage of various features of Unleash',
  },
)

export type InstanceAdminStatsSchema = Static<typeof InstanceAdminStatsSchemaSchema>

export const IntegrationEventSchemaSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-9]+$',
      description:
        "The integration event's ID. Integration event IDs are incrementing integers. In other words, a more recently created integration event will always have a higher ID than an older one. This ID is represented as a string since it is a BigInt.",
      examples: ['7'],
    }),
    integrationId: Type.Integer({
      description: 'The ID of the integration that the integration event belongs to.',
      examples: [42],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description:
        'The date and time of when the integration event was created. In other words, the date and time of when the integration handled the event.',
      examples: ['2023-12-27T13:37:00+01:00'],
    }),
    state: Type.Union(
      [Type.Literal('success'), Type.Literal('failed'), Type.Literal('successWithErrors')],
      {
        description:
          'The state of the integration event. Can be one of `success`, `failed` or `successWithErrors`.',
        examples: ['failed'],
      },
    ),
    stateDetails: Type.String({
      description: 'Details about the state of the integration event.',
      examples: ['Status code: 429 - Rate limit reached.'],
    }),
    event: EventSchemaSchema,
    details: Type.Object(
      {},
      {
        description:
          'Detailed information about the integration event. The contents vary depending on the type of integration and the specific details.',
        examples: [
          {
            message: '*user@yourcompany.com* created a new *slack-app* integration configuration',
            channels: ['engineering', 'unleash-updates'],
          },
        ],
      },
    ),
  },
  {
    ref: 'integrationEventSchema',
    additionalProperties: false,
    description: 'An object describing an integration event.',
  },
)

export type IntegrationEventSchema = Static<typeof IntegrationEventSchemaSchema>

export const IntegrationEventsSchemaSchema = Type.Object(
  {
    integrationEvents: Type.Array(IntegrationEventSchemaSchema, {
      description: 'A list of integration events.',
    }),
  },
  {
    ref: 'integrationEventsSchema',
    additionalProperties: false,
    description: 'A response model with a list of integration events.',
  },
)

export type IntegrationEventsSchema = Static<typeof IntegrationEventsSchemaSchema>

export const LoginSchemaSchema = Type.Object(
  {
    username: Type.String({ description: 'The username trying to log in', examples: ['user'] }),
    password: Type.String({
      description: 'The password of the user trying to log in',
      examples: ['hunter2'],
    }),
  },
  {
    ref: 'loginSchema',
    additionalProperties: false,
    description: 'A username/password login request',
  },
)

export type LoginSchema = Static<typeof LoginSchemaSchema>

export const MaintenanceSchemaSchema = Type.Object(
  {
    enabled: Type.Boolean({
      description: 'Whether maintenance mode is enabled or not.',
      examples: [true],
    }),
  },
  {
    ref: 'maintenanceSchema',
    additionalProperties: false,
    description: "The current state of Unleash's maintenance mode feature.",
  },
)

export type MaintenanceSchema = Static<typeof MaintenanceSchemaSchema>

export const PermissionSchemaSchema = Type.Object(
  {
    permission: Type.String({
      description:
        '[Project](https://docs.getunleash.io/concepts/rbac#project-level-permissions) or [environment](https://docs.getunleash.io/concepts/rbac#environment-level-permissions) permission name',
      examples: ['UPDATE_FEATURE_STRATEGY'],
    }),
    project: Type.Optional(
      Type.String({
        description: 'The project this permission applies to',
        examples: ['my-project'],
      }),
    ),
    environment: Type.Optional(
      Type.String({
        description: 'The environment this permission applies to',
        examples: ['development'],
      }),
    ),
  },
  {
    ref: 'permissionSchema',
    additionalProperties: false,
    description: 'Project and environment permissions',
  },
)

export type PermissionSchema = Static<typeof PermissionSchemaSchema>

export const MeSchemaSchema = Type.Object(
  {
    user: UserSchemaSchema,
    permissions: Type.Array(PermissionSchemaSchema, {
      description: 'User permissions for projects and environments',
    }),
    feedback: Type.Array(FeedbackResponseSchemaSchema, {
      description: 'User feedback information',
    }),
    splash: Type.Record(Type.String(), Type.Boolean(), {
      description: 'Splash screen configuration',
    }),
  },
  { ref: 'meSchema', additionalProperties: false, description: 'Detailed user information' },
)

export type MeSchema = Static<typeof MeSchemaSchema>

export const MetricQuerySchemaSchema = Type.Object(
  {
    metricName: Type.String({
      description:
        'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
      examples: ['unleash_counter_feature_toggle_usage_total'],
    }),
    timeRange: Type.Union(
      [Type.Literal('hour'), Type.Literal('day'), Type.Literal('week'), Type.Literal('month')],
      { description: 'The time range for the metric data.', examples: ['day'] },
    ),
    aggregationMode: Type.Union(
      [
        Type.Literal('rps'),
        Type.Literal('count'),
        Type.Literal('avg'),
        Type.Literal('sum'),
        Type.Literal('p95'),
        Type.Literal('p99'),
        Type.Literal('p50'),
      ],
      { description: 'The aggregation mode for the metric data.', examples: ['rps'] },
    ),
    labelSelectors: Type.Record(Type.String(), Type.Array(Type.String()), {
      description: 'The selected labels and their values for filtering the metric data.',
      examples: [{ environment: ['development'], project: ['default'] }],
    }),
    source: Type.Optional(
      Type.Union([Type.Literal('internal'), Type.Literal('external')], {
        description:
          'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
        examples: ['internal'],
      }),
    ),
  },
  {
    ref: 'metricQuerySchema',
    additionalProperties: false,
    description: 'Common metric query configuration for selecting and filtering metric data.',
  },
)

export type MetricQuerySchema = Static<typeof MetricQuerySchemaSchema>

export const NameSchemaSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the represented object.',
      examples: ['betaUser'],
    }),
  },
  { ref: 'nameSchema', additionalProperties: false, description: 'An object with a name' },
)

export type NameSchema = Static<typeof NameSchemaSchema>

export const OnboardingStatusSchemaSchema = Type.Union(
  [
    Type.Object(
      {
        status: Type.Union(
          [
            Type.Literal('onboarding-started'),
            Type.Literal('sdk-connected'),
            Type.Literal('onboarded'),
          ],
          { examples: ['onboarding-started'] },
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        status: Type.Literal('first-flag-created', { examples: ['first-flag-created'] }),
        feature: Type.String({
          description: 'The name of the feature flag',
          examples: ['my-feature-flag'],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'onboardingStatusSchema',
    description: 'The current onboarding status of a project.',
    examples: [{ status: 'first-flag-created', feature: 'my-feature-flag' }],
  },
)

export type OnboardingStatusSchema = Static<typeof OnboardingStatusSchemaSchema>

export const OutdatedSdksSchemaSchema = Type.Object(
  {
    sdks: Type.Array(
      Type.Object(
        {
          sdkVersion: Type.String({
            description:
              'An outdated SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
            examples: ['unleash-client-java:7.0.0'],
          }),
          applications: Type.Array(
            Type.String({ description: 'Name of the application', examples: ['accounting'] }),
            { description: 'A list of applications using the SDK version' },
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'A list of SDKs' },
    ),
  },
  {
    ref: 'outdatedSdksSchema',
    additionalProperties: false,
    description: 'Data about outdated SDKs that should be upgraded.',
  },
)

export type OutdatedSdksSchema = Static<typeof OutdatedSdksSchemaSchema>

export const ParentFeatureOptionsSchemaSchema = Type.Array(Type.String(), {
  ref: 'parentFeatureOptionsSchema',
  description:
    'A list of parent feature names available for a given child feature. Features that have their own parents are excluded.',
})

export type ParentFeatureOptionsSchema = Static<typeof ParentFeatureOptionsSchemaSchema>

export const ParentVariantOptionsSchemaSchema = Type.Array(Type.String(), {
  ref: 'parentVariantOptionsSchema',
  description:
    'A list of parent variant names available for a given parent feature. This list includes strategy variants and feature environment variants.',
})

export type ParentVariantOptionsSchema = Static<typeof ParentVariantOptionsSchemaSchema>

export const PasswordSchemaSchema = Type.Object(
  {
    password: Type.String({
      description: 'The new password to change or validate.',
      examples: ['k!5As3HquUrQ'],
    }),
    oldPassword: Type.Optional(
      Type.String({
        description:
          'The old password the user is changing. This field is for the non-admin users changing their own password.',
        examples: ['Oldk!5As3HquUrQ'],
      }),
    ),
    confirmPassword: Type.Optional(
      Type.String({
        description:
          'The confirmation of the new password. This field is for the non-admin users changing their own password.',
        examples: ['k!5As3HquUrQ'],
      }),
    ),
  },
  {
    ref: 'passwordSchema',
    additionalProperties: false,
    description: 'Fields used to create new password or update old password',
  },
)

export type PasswordSchema = Static<typeof PasswordSchemaSchema>

export const PatSchemaSchema = Type.Object(
  {
    id: Type.Integer({
      minimum: 1,
      description:
        "The PAT's ID. PAT IDs are incrementing integers. In other words, a more recently created PAT will always have a higher ID than an older one.",
      examples: [1],
    }),
    secret: Type.Optional(
      Type.String({
        description:
          'The token used for authentication. It is automatically generated by Unleash when the PAT is created and that is the only time this property is returned.',
        examples: ['user:xyzrandomstring'],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time of when the PAT was created.',
      examples: ['2023-04-19T08:15:14.000Z'],
    }),
    seenAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'When the PAT was last seen/used to authenticate with. `null` if it has not been used yet.',
          examples: ['2023-04-19T08:15:14.000Z'],
        }),
        Type.Null(),
      ]),
    ),
    userId: Type.Optional(
      Type.Integer({ description: 'The ID of the user this PAT belongs to.', examples: [1337] }),
    ),
    expiryWarning: Type.Optional(
      Type.Union([Type.Literal('expires-soon'), Type.Literal('expired')], {
        description:
          'A warning about the expiration of this PAT, absent when there is nothing to warn about. `expires-soon` means the PAT is past the middle of its lifetime and expires within one of the configured `tokenExpiryNotificationDays` lead times; `expired` means it is no longer usable.',
        examples: ['expires-soon'],
      }),
    ),
    description: Type.String({
      description: "The PAT's description.",
      examples: ['user:xyzrandomstring'],
    }),
    expiresAt: Type.String({
      format: 'date-time',
      description: "The PAT's expiration date.",
      examples: ['2023-04-19T08:15:14.000Z'],
    }),
  },
  {
    ref: 'patSchema',
    description:
      'Describes a [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PAT. PATs are automatically scoped to the authenticated user.',
  },
)

export type PatSchema = Static<typeof PatSchemaSchema>

export const PatchSchemaSchema = Type.Object(
  {
    path: Type.String({
      description: 'The path to the property to operate on',
      examples: ['/type'],
    }),
    op: Type.Union(
      [
        Type.Literal('add'),
        Type.Literal('remove'),
        Type.Literal('replace'),
        Type.Literal('copy'),
        Type.Literal('move'),
        Type.Literal('test'),
      ],
      { description: 'The kind of operation to perform', examples: ['replace'] },
    ),
    from: Type.Optional(
      Type.String({
        description: 'The target to move or copy from, if performing one of those operations',
        examples: ['/type'],
      }),
    ),
    value: Type.Optional(
      Type.Any({
        description: 'The value to add or replace, if performing one of those operations',
        examples: ['kill-switch'],
      }),
    ),
  },
  {
    ref: 'patchSchema',
    description: 'A [JSON patch](https://www.rfc-editor.org/rfc/rfc6902) operation description',
  },
)

export type PatchSchema = Static<typeof PatchSchemaSchema>

export const PatchesSchemaSchema = Type.Array(PatchSchemaSchema, {
  ref: 'patchesSchema',
  description: 'A list of patches',
})

export type PatchesSchema = Static<typeof PatchesSchemaSchema>

export const PatsSchemaSchema = Type.Object(
  { pats: Type.Optional(Type.Array(PatSchemaSchema, { description: 'A collection of PATs.' })) },
  {
    ref: 'patsSchema',
    description:
      'Contains a collection of [personal access tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PATs. PATs are automatically scoped to the authenticated user.',
  },
)

export type PatsSchema = Static<typeof PatsSchemaSchema>

export const PersonalDashboardProjectDetailsSchemaSchema = Type.Object(
  {
    insights: Type.Object(
      {
        avgHealthCurrentWindow: Type.Union([
          Type.Integer({
            minimum: 0,
            description: "The project's average health score over the last 4 weeks",
            examples: [80],
          }),
          Type.Null(),
        ]),
        avgHealthPastWindow: Type.Union([
          Type.Integer({
            minimum: 0,
            description: "The project's average health score over the previous 4-week window",
            examples: [70],
          }),
          Type.Null(),
        ]),
        totalFlags: Type.Integer({
          minimum: 0,
          description: 'The current number of non-archived flags',
          examples: [100],
        }),
        activeFlags: Type.Integer({
          minimum: 0,
          description: 'The number of active flags that are not stale or potentially stale',
          examples: [98],
        }),
        staleFlags: Type.Integer({
          minimum: 0,
          description: 'The current number of flags that have been manually marked as stale',
          examples: [0],
        }),
        potentiallyStaleFlags: Type.Integer({
          minimum: 0,
          description: 'The number of potentially stale flags as calculated by Unleash',
          examples: [2],
        }),
        health: Type.Integer({
          minimum: 0,
          description: 'Use `technicalDebt` instead.',
          examples: [80],
          deprecated: true,
        }),
        technicalDebt: Type.Integer({
          minimum: 0,
          maximum: 100,
          description:
            "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
          examples: [25],
        }),
      },
      {
        additionalProperties: false,
        description:
          'Insights for the project, including flag data and project health information.',
      },
    ),
    onboardingStatus: OnboardingStatusSchemaSchema,
    latestEvents: Type.Array(
      Type.Object(
        {
          id: Type.Integer({ minimum: 1, description: 'The ID of the event.' }),
          summary: Type.Union([
            Type.String({
              description: '**[Experimental]** A markdown-formatted summary of the event.',
            }),
            Type.Null(),
          ]),
          createdBy: Type.String({
            description: 'Which user created this event',
            examples: ['johndoe'],
          }),
          createdByImageUrl: Type.String({
            description: 'URL used for the user profile image of the event author',
            examples: ['https://example.com/242x200.png'],
          }),
          createdAt: Type.String({
            format: 'date-time',
            description: 'When the event was recorded',
            examples: ['2021-09-01T12:00:00Z'],
          }),
        },
        { additionalProperties: false, description: 'An event summary' },
      ),
      { description: 'The latest events for the project.' },
    ),
    owners: Type.Union(
      [
        Type.Array(
          Type.Union([
            Type.Object({
              ownerType: Type.Literal('user'),
              name: Type.String({ examples: ['User Name'] }),
              imageUrl: Type.Optional(
                Type.Union([
                  Type.String({ examples: ['https://example.com/image.jpg'] }),
                  Type.Null(),
                ]),
              ),
              email: Type.Optional(
                Type.Union([Type.String({ examples: ['user@example.com'] }), Type.Null()]),
              ),
            }),
            Type.Object({
              ownerType: Type.Literal('group'),
              name: Type.String({ examples: ['Group Name'] }),
            }),
          ]),
          { minItems: 1 },
        ),
        Type.Array(Type.Object({ ownerType: Type.Literal('system') }), {
          minItems: 1,
          maxItems: 1,
        }),
      ],
      {
        description:
          'The users and/or groups that have the "owner" role in this project. If no such users or groups exist, the list will contain the "system" owner instead.',
      },
    ),
    roles: Type.Array(
      Type.Object(
        {
          name: Type.String({ description: 'The name of the role', examples: ['Owner'] }),
          id: Type.Integer({ description: 'The id of the role', examples: [4] }),
          type: Type.Union([Type.Literal('custom'), Type.Literal('project')], {
            description: 'The type of the role',
            examples: ['project'],
          }),
        },
        { additionalProperties: false, description: 'An Unleash role.' },
      ),
      { description: 'The list of roles that the user has in this project.' },
    ),
  },
  {
    ref: 'personalDashboardProjectDetailsSchema',
    additionalProperties: false,
    description: 'Project details in personal dashboard',
  },
)

export type PersonalDashboardProjectDetailsSchema = Static<
  typeof PersonalDashboardProjectDetailsSchemaSchema
>

export const PersonalDashboardSchemaSchema = Type.Object(
  {
    admins: Type.Array(
      Type.Object({
        id: Type.Integer({ description: 'The user ID.', examples: [1] }),
        name: Type.Optional(
          Type.String({ description: "The user's name.", examples: ['Ash Ketchum'] }),
        ),
        username: Type.Optional(
          Type.String({ description: "The user's username.", examples: ['pokémaster13'] }),
        ),
        imageUrl: Type.Optional(Type.String({ examples: ['https://example.com/peek-at-you.jpg'] })),
        email: Type.Optional(Type.String({ examples: ['user@example.com'] })),
      }),
      { description: 'Users with the admin role in Unleash.' },
    ),
    projectOwners: Type.Array(
      Type.Object({
        ownerType: Type.Literal('user', {
          description: 'The type of the owner; will always be `user`.',
        }),
        name: Type.String({
          description:
            "The name displayed for the user. Can be the user's name, username, or email, depending on what they have provided.",
          examples: ['User Name'],
        }),
        imageUrl: Type.Optional(
          Type.Union([
            Type.String({
              description: "The URL of the user's profile image.",
              examples: ['https://example.com/image.jpg'],
            }),
            Type.Null(),
          ]),
        ),
        email: Type.Optional(
          Type.Union([
            Type.String({
              description: "The user's email address.",
              examples: ['user@example.com'],
            }),
            Type.Null(),
          ]),
        ),
      }),
      {
        description:
          'Users with the project owner role in Unleash. Only contains owners of projects that are visible to the user.',
      },
    ),
    projects: Type.Array(
      Type.Object(
        {
          id: Type.String({ description: 'The id of the project', examples: ['my-project-id'] }),
          name: Type.String({ description: 'The name of the project', examples: ['My Project'] }),
          health: Type.Integer({
            minimum: 0,
            description: 'Use `technicalDebt` instead.',
            examples: [50],
            deprecated: true,
          }),
          technicalDebt: Type.Integer({
            minimum: 0,
            maximum: 100,
            description:
              "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
            examples: [25],
          }),
          memberCount: Type.Integer({
            minimum: 0,
            description: 'The number of members this project has',
            examples: [4],
          }),
          featureCount: Type.Integer({
            minimum: 0,
            description: 'The number of features this project has',
            examples: [10],
          }),
        },
        { additionalProperties: false },
      ),
      {
        description:
          'A list of projects that a user participates in with any role e.g. member or owner or any custom role',
      },
    ),
    flags: Type.Array(
      Type.Object(
        {
          name: Type.String({ description: 'The name of the flag', examples: ['my-flag'] }),
          project: Type.String({
            description: 'The id of the feature project',
            examples: ['my-project-id'],
          }),
          type: Type.String({ description: 'The type of the feature flag', examples: ['release'] }),
        },
        { additionalProperties: false },
      ),
      { description: 'A list of flags a user created or favorited' },
    ),
  },
  {
    ref: 'personalDashboardSchema',
    additionalProperties: false,
    description: 'Project and flags relevant to the user',
  },
)

export type PersonalDashboardSchema = Static<typeof PersonalDashboardSchemaSchema>

export const PlaygroundFeatureRequestSchemaSchema = Type.Object(
  {
    environment: Type.String({
      description: 'The environment to evaluate the feature flag in.',
      examples: ['development'],
    }),
    context: SdkContextSchemaSchema,
  },
  {
    ref: 'playgroundFeatureRequestSchema',
    description: 'Data for the playground API to evaluate a single feature flag',
  },
)

export type PlaygroundFeatureRequestSchema = Static<typeof PlaygroundFeatureRequestSchemaSchema>

export const PlaygroundFeatureSchemaSchema = Type.Object(
  {
    name: Type.String({ description: "The feature's name.", examples: ['my-feature'] }),
    projectId: Type.String({
      description: 'The ID of the project that contains this feature.',
      examples: ['my-project'],
    }),
    strategies: Type.Object(
      {
        result: Type.Union([Type.Boolean(), Type.Literal('unknown')], {
          description:
            "The cumulative results of all the feature's strategies. Can be `true`,\n                                  `false`, or `unknown`.\n                                  This property will only be `unknown`\n                                  if one or more of the strategies can't be fully evaluated and the rest of the strategies\n                                  all resolve to `false`.",
        }),
        data: Type.Array(PlaygroundStrategySchemaSchema, {
          description: 'The strategies that apply to this feature.',
        }),
      },
      {
        additionalProperties: false,
        description: "The feature's applicable strategies and cumulative results of the strategies",
      },
    ),
    hasUnsatisfiedDependency: Type.Optional(
      Type.Boolean({
        description: 'Whether the feature has a parent dependency that is not satisfied',
      }),
    ),
    isEnabledInCurrentEnvironment: Type.Boolean({
      description:
        'Whether the feature is active and would be evaluated in the provided environment in a normal SDK context.',
    }),
    isEnabled: Type.Boolean({
      description:
        "Whether this feature is enabled or not in the current environment.\n                          If a feature can't be fully evaluated (that is, `strategies.result` is `unknown`),\n                          this will be `false` to align with how client SDKs treat unresolved feature states.",
      examples: [true],
    }),
    variant: Type.Union([
      Type.Object(
        {
          name: Type.String({
            description:
              "The variant's name. If there is no variant or if the flag is disabled, this will be `disabled`",
            examples: ['red-variant'],
          }),
          enabled: Type.Boolean({
            description:
              "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
          }),
          payload: Type.Optional(
            Type.Object(
              {
                type: Type.String({ description: 'The format of the payload.' }),
                value: Type.String({
                  description: 'The payload value stringified.',
                  examples: ['{"property": "value"}'],
                }),
              },
              {
                additionalProperties: false,
                description: 'An optional payload attached to the variant.',
              },
            ),
          ),
          feature_enabled: Type.Optional(
            Type.Boolean({ description: 'Use `featureEnabled` instead.', examples: [true] }),
          ),
          featureEnabled: Type.Optional(
            Type.Boolean({
              description: 'Whether the feature is enabled or not.',
              examples: [true],
              deprecated: true,
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of thefeature's defined variants.",
          examples: [{ name: 'green', enabled: true }],
        },
      ),
      Type.Null(),
    ]),
    variants: Type.Array(VariantSchemaSchema, { description: 'The feature variants.' }),
  },
  {
    ref: 'playgroundFeatureSchema',
    additionalProperties: false,
    description: 'A simplified feature flag model intended for the Unleash playground.',
  },
)

export type PlaygroundFeatureSchema = Static<typeof PlaygroundFeatureSchemaSchema>

export const PlaygroundFeatureResponseSchemaSchema = Type.Object(
  { input: PlaygroundFeatureRequestSchemaSchema, feature: PlaygroundFeatureSchemaSchema },
  {
    ref: 'playgroundFeatureResponseSchema',
    additionalProperties: false,
    description: 'The state of a single feature given the provided input.',
  },
)

export type PlaygroundFeatureResponseSchema = Static<typeof PlaygroundFeatureResponseSchemaSchema>

export const PlaygroundRequestSchemaSchema = Type.Object(
  {
    environment: Type.String({
      description: 'The environment to evaluate feature flags in.',
      examples: ['development'],
    }),
    projects: Type.Optional(
      Type.Union(
        [
          Type.Array(Type.String(), {
            description: 'A list of projects to check for feature flags in.',
            examples: [['my-project']],
          }),
          Type.Literal('*', { description: 'Check feature flags in all projects.' }),
        ],
        { description: 'A list of projects to check for feature flags in.' },
      ),
    ),
    context: SdkContextSchemaSchema,
  },
  {
    ref: 'playgroundRequestSchema',
    description: 'Data for the playground API to evaluate feature flags',
  },
)

export type PlaygroundRequestSchema = Static<typeof PlaygroundRequestSchemaSchema>

export const PlaygroundResponseSchemaSchema = Type.Object(
  {
    input: PlaygroundRequestSchemaSchema,
    features: Type.Array(PlaygroundFeatureSchemaSchema, {
      description: 'The list of features that have been evaluated.',
    }),
  },
  {
    ref: 'playgroundResponseSchema',
    additionalProperties: false,
    description: 'The state of all features given the provided input.',
  },
)

export type PlaygroundResponseSchema = Static<typeof PlaygroundResponseSchemaSchema>

export const RoleSchemaSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 0, description: 'The role id', examples: [9] }),
    type: Type.String({
      description:
        'A role can either be a global root role (applies to all projects) or a project role',
      examples: ['root'],
    }),
    name: Type.String({ description: 'The name of the role', examples: ['Editor'] }),
    description: Type.Optional(
      Type.String({
        description: "A more detailed description of the role and what use it's intended for",
        examples: [
          'Users with the editor role have access to most features in Unleash but can not manage users and roles in the global scope. Editors will be added as project owners when creating projects and get superuser rights within the context of these projects. Users with the editor role will also get access to most permissions on the default project by default.',
        ],
      }),
    ),
    project: Type.Optional(
      Type.Union([
        Type.String({ description: 'What project the role belongs to', examples: ['default'] }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'roleSchema',
    additionalProperties: false,
    description:
      'A role holds permissions to allow Unleash to decide what actions a role holder is allowed to perform',
  },
)

export type RoleSchema = Static<typeof RoleSchemaSchema>

export const ProfileSchemaSchema = Type.Object(
  {
    rootRole: RoleSchemaSchema,
    projects: Type.Array(Type.String(), {
      description: 'Which projects this user is a member of',
      examples: [['my-projectA', 'my-projectB']],
    }),
    groups: Type.Array(GroupItemSchemaSchema, {
      description: 'Experimental: Which groups this user is a member of',
      examples: [[]],
    }),
    subscriptions: Type.Array(Type.String(), {
      description: 'Which email subscriptions this user is subscribed to',
      examples: [['productivity-report']],
    }),
    features: Type.Array(FeatureSchemaSchema, {
      description: 'Deprecated, always returns empty array',
      examples: [[]],
    }),
    canChangePassword: Type.Boolean({
      description: 'Whether the current user has a local password that can be changed.',
      examples: [true],
    }),
  },
  { ref: 'profileSchema', additionalProperties: false, description: 'User profile overview' },
)

export type ProfileSchema = Static<typeof ProfileSchemaSchema>

export const ProjectActivitySchemaSchema = Type.Array(
  Type.Object(
    {
      date: Type.String({ description: 'Activity date', examples: ['2022-12-14'] }),
      count: Type.Integer({ minimum: 0, description: 'Activity count' }),
    },
    { additionalProperties: false },
  ),
  {
    ref: 'projectActivitySchema',
    description:
      'An array of project activity information. Each item contains a date and the total number of activities for that date.',
  },
)

export type ProjectActivitySchema = Static<typeof ProjectActivitySchemaSchema>

export const ProjectApplicationSdkSchemaSchema = Type.Object(
  {
    name: Type.String({
      description: 'Name of the SDK package that the application is using.',
      examples: ['unleash-client-node'],
    }),
    versions: Type.Array(Type.String(), {
      description: 'The versions of the SDK that the application is using.',
      examples: [['4.1.1']],
    }),
  },
  {
    ref: 'projectApplicationSdkSchema',
    additionalProperties: false,
    description: 'A project application instance SDK.',
  },
)

export type ProjectApplicationSdkSchema = Static<typeof ProjectApplicationSdkSchemaSchema>

export const ProjectApplicationSchemaSchema = Type.Object(
  {
    name: Type.String({
      description:
        'Name of the application that is using the SDK. This is the same as the appName in the SDK configuration.',
    }),
    environments: Type.Array(Type.String(), {
      description:
        'The environments that the application is using. This is the same as the environment in the SDK configuration.',
      examples: [['development', 'production']],
    }),
    instances: Type.Array(Type.String(), {
      description: 'The instances of the application that are using the SDK.',
      examples: [['prod-b4ca', 'prod-ac8a']],
    }),
    sdks: Type.Array(ProjectApplicationSdkSchemaSchema, {
      description: 'The SDKs that the application is using.',
    }),
  },
  {
    ref: 'projectApplicationSchema',
    additionalProperties: false,
    description: 'A project application instance.',
  },
)

export type ProjectApplicationSchema = Static<typeof ProjectApplicationSchemaSchema>

export const ProjectApplicationsSchemaSchema = Type.Object(
  {
    total: Type.Integer({
      description: 'The total number of project applications.',
      examples: [50],
    }),
    applications: Type.Array(ProjectApplicationSchemaSchema, {
      description: 'All applications defined for a specific project.',
    }),
  },
  { ref: 'projectApplicationsSchema', description: 'A list of project applications' },
)

export type ProjectApplicationsSchema = Static<typeof ProjectApplicationsSchemaSchema>

export const ProjectDoraMetricsSchemaSchema = Type.Object(
  {
    projectAverage: Type.Optional(
      Type.Number({
        description:
          'The average time it takes a feature flag to be enabled in production. The measurement unit is days.',
      }),
    ),
    features: Type.Array(DoraFeaturesSchemaSchema, {
      description:
        'An array of objects containing feature flag name and timeToProduction values. The measurement unit of timeToProduction is days.',
    }),
  },
  {
    ref: 'projectDoraMetricsSchema',
    additionalProperties: false,
    description: 'A projects dora metrics',
  },
)

export type ProjectDoraMetricsSchema = Static<typeof ProjectDoraMetricsSchemaSchema>

export const ProjectFeatureEnvironmentSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the environment', examples: ['my-dev-env'] }),
    type: Type.String({ description: 'The type of the environment', examples: ['development'] }),
    enabled: Type.Boolean({
      description: '`true` if the feature is enabled for the environment, otherwise `false`.',
      examples: [true],
    }),
    sortOrder: Type.Number({
      description: 'The sort order of the feature environment in the feature environments list',
      examples: [3],
    }),
    variantCount: Type.Number({ description: 'The number of defined variants' }),
    lastSeenAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'The date when metrics where last collected for the feature environment',
        examples: ['2023-01-28T16:21:39.975Z'],
      }),
      Type.Null(),
    ]),
    hasStrategies: Type.Optional(
      Type.Boolean({ description: 'Whether the feature has any strategies defined.' }),
    ),
    hasEnabledStrategies: Type.Optional(
      Type.Boolean({ description: 'Whether the feature has any enabled strategies defined.' }),
    ),
  },
  {
    ref: 'projectFeatureEnvironmentSchema',
    additionalProperties: false,
    description: 'A detailed description of the feature environment',
  },
)

export type ProjectFeatureEnvironmentSchema = Static<typeof ProjectFeatureEnvironmentSchemaSchema>

export const ProjectFeatureSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'Unique feature name', examples: ['disable-comments'] }),
    type: Type.String({
      description:
        'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
      examples: ['kill-switch'],
    }),
    description: Type.Union([
      Type.String({
        description: 'Detailed description of the feature',
        examples: ['Controls disabling of the comments section in case of an incident'],
      }),
      Type.Null(),
    ]),
    stale: Type.Boolean({
      description:
        '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
      examples: [false],
    }),
    favorite: Type.Boolean({
      description: '`true` if the feature was favorited, otherwise `false`.',
      examples: [true],
    }),
    impressionData: Type.Boolean({
      description:
        '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
      examples: [false],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date the feature was created',
      examples: ['2023-01-28T15:21:39.975Z'],
    }),
    environments: Type.Array(ProjectFeatureEnvironmentSchemaSchema, {
      description: 'The list of environments where the feature can be used',
    }),
    tags: Type.Optional(
      Type.Union([
        Type.Array(TagSchemaSchema, { description: 'The list of feature tags' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'projectFeatureSchema',
    additionalProperties: false,
    description: 'A project feature flag definition',
  },
)

export type ProjectFeatureSchema = Static<typeof ProjectFeatureSchemaSchema>

export const ProjectFeaturesSchemaSchema = Type.Object(
  {
    version: Type.Integer({ description: "The version of the feature's schema" }),
    features: Type.Array(ProjectFeatureSchemaSchema, { description: 'A list of features' }),
  },
  {
    ref: 'projectFeaturesSchema',
    additionalProperties: false,
    description: 'A list of features in a project',
    deprecated: true,
  },
)

export type ProjectFeaturesSchema = Static<typeof ProjectFeaturesSchemaSchema>

export const ProjectFlagCreatorsSchemaSchema = Type.Array(
  Type.Object(
    {
      id: Type.Integer({ description: 'The user id.', examples: [50] }),
      name: Type.String({
        description:
          "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
        examples: ['User'],
      }),
    },
    { additionalProperties: false },
  ),
  { ref: 'projectFlagCreatorsSchema', description: 'A list of project flag creators' },
)

export type ProjectFlagCreatorsSchema = Static<typeof ProjectFlagCreatorsSchemaSchema>

export const ProjectInsightsSchemaSchema = Type.Object(
  {
    stats: ProjectStatsSchemaSchema,
    health: Type.Object(
      {
        rating: Type.Integer({
          description:
            "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
          examples: [95],
        }),
        activeCount: Type.Number({
          description: 'The number of active feature flags.',
          examples: [12],
        }),
        potentiallyStaleCount: Type.Number({
          description: 'The number of potentially stale feature flags.',
          examples: [5],
        }),
        staleCount: Type.Number({
          description: 'The number of stale feature flags.',
          examples: [10],
        }),
      },
      {
        description: 'Use `technicalDebt` instead. Summary of the project health',
        deprecated: true,
      },
    ),
    technicalDebt: Type.Object(
      {
        rating: Type.Integer({
          minimum: 0,
          maximum: 100,
          description:
            "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
          examples: [25],
        }),
        activeCount: Type.Number({
          description: 'The number of active feature flags.',
          examples: [12],
        }),
        potentiallyStaleCount: Type.Number({
          description: 'The number of potentially stale feature flags.',
          examples: [5],
        }),
        staleCount: Type.Number({
          description: 'The number of stale feature flags.',
          examples: [10],
        }),
      },
      { description: 'Summary of the projects technical debt' },
    ),
    leadTime: ProjectDoraMetricsSchemaSchema,
    featureTypeCounts: Type.Array(FeatureTypeCountSchemaSchema, {
      description: 'The number of features of each type',
    }),
    members: Type.Object(
      {
        currentMembers: Type.Number({
          description: 'The number of total project members',
          examples: [10],
        }),
        change: Type.Number({
          description: 'The change in the number of project members compared to the previous month',
          examples: [10],
        }),
      },
      { description: 'Active/inactive users summary' },
    ),
  },
  {
    ref: 'projectInsightsSchema',
    additionalProperties: false,
    description:
      'A high-level overview of a project insights. It contains information such as project statistics, overall health, types of flags, members overview, change requests overview.',
  },
)

export type ProjectInsightsSchema = Static<typeof ProjectInsightsSchemaSchema>

export const ProjectLinkTemplateSchemaSchema = Type.Object(
  {
    title: Type.Optional(
      Type.Union([
        Type.String({ description: 'The title of the link.', examples: ['Code search'] }),
        Type.Null(),
      ]),
    ),
    urlTemplate: Type.String({
      description:
        'The URL to use as a template. Can contain {{project}} or {{feature}} as placeholders.',
      examples: ['https://github.com/search?type=code&q=repo%3AUnleash%2F{{project}}+{{feature}}'],
    }),
  },
  {
    ref: 'projectLinkTemplateSchema',
    additionalProperties: false,
    description: 'A template for a link that can be automatically added to new feature flags.',
  },
)

export type ProjectLinkTemplateSchema = Static<typeof ProjectLinkTemplateSchemaSchema>

export const ProjectOverviewSchemaSchema = Type.Object(
  {
    stats: Type.Optional(ProjectStatsSchemaSchema),
    version: Type.Integer({
      description: 'The schema version used to describe the project overview',
      examples: [1],
    }),
    name: Type.String({ description: 'The name of this project', examples: ['dx-squad'] }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Additional information about the project',
          examples: ['DX squad feature release'],
        }),
        Type.Null(),
      ]),
    ),
    defaultStickiness: Type.Optional(
      Type.String({
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        examples: ['userId'],
      }),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('open'), Type.Literal('protected'), Type.Literal('private')], {
        description:
          "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
        examples: ['open'],
      }),
    ),
    featureLimit: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'A limit on the number of features allowed in the project. Null if no limit.',
          examples: [100],
        }),
        Type.Null(),
      ]),
    ),
    featureNaming: Type.Optional(CreateFeatureNamingPatternSchemaSchema),
    linkTemplates: Type.Optional(
      Type.Array(ProjectLinkTemplateSchemaSchema, {
        description:
          'A list of templates for links that will be automatically added to new feature flags.',
      }),
    ),
    members: Type.Optional(
      Type.Number({ description: 'The number of members this project has', examples: [4] }),
    ),
    health: Type.Optional(
      Type.Number({
        description: 'Use `technicalDebt` instead.',
        examples: [50],
        deprecated: true,
      }),
    ),
    technicalDebt: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description:
          "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
        examples: [25],
      }),
    ),
    environments: Type.Optional(
      Type.Array(ProjectEnvironmentSchemaSchema, {
        description: 'The environments that are enabled for this project',
        examples: [
          [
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
        ],
      }),
    ),
    featureTypeCounts: Type.Optional(
      Type.Array(FeatureTypeCountSchemaSchema, {
        description: 'The number of features of each type that are in this project',
      }),
    ),
    updatedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the project was last updated.',
          examples: ['2023-02-10T08:36:35.262Z'],
        }),
        Type.Null(),
      ]),
    ),
    archivedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the project was archived.',
          examples: ['2023-02-10T08:36:35.262Z'],
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the project was created.',
          examples: ['2023-02-10T08:36:35.262Z'],
        }),
        Type.Null(),
      ]),
    ),
    favorite: Type.Optional(
      Type.Boolean({
        description: '`true` if the project was favorited, otherwise `false`.',
        examples: [true],
      }),
    ),
    onboardingStatus: OnboardingStatusSchemaSchema,
  },
  {
    ref: 'projectOverviewSchema',
    additionalProperties: false,
    description:
      'A high-level overview of a project. It contains information such as project statistics, the name of the project, what members and what features it contains, etc.',
  },
)

export type ProjectOverviewSchema = Static<typeof ProjectOverviewSchemaSchema>

export const ProjectSchemaSchema = Type.Object(
  {
    id: Type.String({ description: 'The id of this project', examples: ['dx-squad'] }),
    name: Type.String({ description: 'The name of this project', examples: ['DX-Squad'] }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Additional information about the project',
          examples: ['DX squad feature release'],
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    health: Type.Optional(
      Type.Number({
        description: "An indicator of the project's health on a scale from 0 to 100",
        examples: [50],
        deprecated: true,
      }),
    ),
    technicalDebt: Type.Optional(
      Type.Number({
        minimum: 0,
        maximum: 100,
        description:
          "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
        examples: [25],
        deprecated: true,
      }),
    ),
    featureCount: Type.Optional(
      Type.Number({ description: 'The number of features this project has', examples: [10] }),
    ),
    staleFeatureCount: Type.Optional(
      Type.Number({
        description: 'The number of stale features this project has',
        examples: [10],
        deprecated: true,
      }),
    ),
    potentiallyStaleFeatureCount: Type.Optional(
      Type.Number({
        description: 'The number of potentially stale features this project has',
        examples: [10],
        deprecated: true,
      }),
    ),
    memberCount: Type.Optional(
      Type.Number({ description: 'The number of members this project has', examples: [4] }),
    ),
    cleanupCount: Type.Optional(
      Type.Number({
        description:
          'The number of features in this project that have completed their lifecycle and are ready for cleanup',
        examples: [3],
      }),
    ),
    onboardingStatus: Type.Optional(OnboardingStatusSchemaSchema),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this project was created.',
        examples: ['2023-07-27T12:12:28Z'],
      }),
    ),
    updatedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When this project was last updated.',
          examples: ['2023-07-28T12:12:28Z'],
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    lastUpdatedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When this project was last updated.',
          examples: ['2023-07-28T12:12:28Z'],
        }),
        Type.Null(),
      ]),
    ),
    archivedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When this project was archived.',
          examples: ['2023-07-28T12:12:28Z'],
        }),
        Type.Null(),
      ]),
    ),
    favorite: Type.Optional(
      Type.Boolean({
        description: '`true` if the project was favorited, otherwise `false`.',
        examples: [true],
      }),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('open'), Type.Literal('protected'), Type.Literal('private')], {
        description:
          "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
        examples: ['open'],
      }),
    ),
    defaultStickiness: Type.Optional(
      Type.String({
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        examples: ['userId'],
        deprecated: true,
      }),
    ),
    avgTimeToProduction: Type.Optional(
      Type.Number({
        description:
          'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
        examples: [10],
        deprecated: true,
      }),
    ),
    lastReportedFlagUsage: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Across all flags in your project this is the last time usage metrics where reported from connected applications.',
          examples: ['2023-07-28T12:12:28Z'],
        }),
        Type.Null(),
      ]),
    ),
    owners: Type.Optional(
      Type.Union(
        [
          Type.Array(
            Type.Union([
              Type.Object({
                ownerType: Type.Literal('user'),
                name: Type.String({ examples: ['User Name'] }),
                imageUrl: Type.Optional(
                  Type.Union([
                    Type.String({ examples: ['https://example.com/image.jpg'] }),
                    Type.Null(),
                  ]),
                ),
                email: Type.Optional(
                  Type.Union([Type.String({ examples: ['user@example.com'] }), Type.Null()]),
                ),
              }),
              Type.Object({
                ownerType: Type.Literal('group'),
                name: Type.String({ examples: ['Group Name'] }),
              }),
            ]),
            { minItems: 1 },
          ),
          Type.Array(Type.Object({ ownerType: Type.Literal('system') }), {
            minItems: 1,
            maxItems: 1,
          }),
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
    ref: 'projectSchema',
    additionalProperties: false,
    description: 'A definition of the project used for projects listing purposes',
  },
)

export type ProjectSchema = Static<typeof ProjectSchemaSchema>

export const ProjectStatusSchemaSchema = Type.Object(
  {
    activityCountByDate: ProjectActivitySchemaSchema,
    health: Type.Object(
      {
        current: Type.Integer({
          minimum: 0,
          description:
            "The project's current health score, based on the ratio of healthy flags to stale and potentially stale flags.",
          examples: [100],
        }),
      },
      { additionalProperties: false, description: "Information about the project's health rating" },
    ),
    technicalDebt: Type.Object(
      {
        current: Type.Integer({
          minimum: 0,
          maximum: 100,
          description:
            "The project's current health score, based on the ratio of healthy flags to stale and potentially stale flags.",
          examples: [100],
        }),
      },
      { additionalProperties: false, description: "Information about the project's health rating" },
    ),
    resources: Type.Object(
      {
        apiTokens: Type.Integer({
          minimum: 0,
          description: 'The number of API tokens created specifically for this project.',
        }),
        members: Type.Integer({
          minimum: 0,
          description:
            'The number of users who have been granted roles in this project. Does not include users who have access via groups.',
        }),
        segments: Type.Integer({
          minimum: 0,
          description: 'The number of segments that are scoped to this project.',
        }),
      },
      { additionalProperties: false, description: 'Key resources within the project' },
    ),
    staleFlags: Type.Object(
      {
        total: Type.Integer({
          minimum: 0,
          description:
            'The total number of flags in this project that are stale or potentially stale.',
        }),
      },
      {
        additionalProperties: false,
        description: 'Information on stale and potentially stale flags in this project.',
      },
    ),
    lifecycleSummary: Type.Object(
      {
        initial: Type.Object(
          {
            averageDays: Type.Union([
              Type.Number({
                description:
                  "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
                examples: [5],
              }),
              Type.Null(),
            ]),
            currentFlags: Type.Integer({
              description: 'The number of feature flags currently in a stage in this project.',
              examples: [10],
            }),
          },
          {
            additionalProperties: false,
            description: 'Statistics on feature flags in a given stage in this project.',
          },
        ),
        preLive: Type.Object(
          {
            averageDays: Type.Union([
              Type.Number({
                description:
                  "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
                examples: [5],
              }),
              Type.Null(),
            ]),
            currentFlags: Type.Integer({
              description: 'The number of feature flags currently in a stage in this project.',
              examples: [10],
            }),
          },
          {
            additionalProperties: false,
            description: 'Statistics on feature flags in a given stage in this project.',
          },
        ),
        live: Type.Object(
          {
            averageDays: Type.Union([
              Type.Number({
                description:
                  "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
                examples: [5],
              }),
              Type.Null(),
            ]),
            currentFlags: Type.Integer({
              description: 'The number of feature flags currently in a stage in this project.',
              examples: [10],
            }),
          },
          {
            additionalProperties: false,
            description: 'Statistics on feature flags in a given stage in this project.',
          },
        ),
        completed: Type.Object(
          {
            averageDays: Type.Union([
              Type.Number({
                description:
                  "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
                examples: [5],
              }),
              Type.Null(),
            ]),
            currentFlags: Type.Integer({
              description: 'The number of feature flags currently in a stage in this project.',
              examples: [10],
            }),
          },
          {
            additionalProperties: false,
            description: 'Statistics on feature flags in a given stage in this project.',
          },
        ),
        archived: Type.Object(
          {
            currentFlags: Type.Integer({
              description:
                'The number of archived feature flags in this project. If a flag is deleted permanently, it will no longer be counted as part of this statistic.',
              examples: [10],
            }),
            last30Days: Type.Integer({
              description:
                'The number of flags in this project that have been changed over the last 30 days.',
              examples: [5],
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
    ref: 'projectStatusSchema',
    additionalProperties: false,
    description:
      'Schema representing the overall status of a project, including an array of activity records. Each record in the activity array contains a date and a count, providing a snapshot of the project’s activity level over time.',
  },
)

export type ProjectStatusSchema = Static<typeof ProjectStatusSchemaSchema>

export const ProjectsSchemaSchema = Type.Object(
  {
    version: Type.Integer({
      description: 'The schema version used to represent the project data.',
      examples: [1],
    }),
    projects: Type.Array(ProjectSchemaSchema, {
      description: 'A list of projects in the Unleash instance',
    }),
  },
  {
    ref: 'projectsSchema',
    additionalProperties: false,
    description: 'An overview of all the projects in the Unleash instance',
  },
)

export type ProjectsSchema = Static<typeof ProjectsSchemaSchema>

export const PublicSignupTokenCreateSchemaSchema = Type.Object(
  {
    name: Type.String({ description: "The token's name." }),
    expiresAt: Type.String({ format: 'date-time', description: "The token's expiration date." }),
  },
  {
    ref: 'publicSignupTokenCreateSchema',
    additionalProperties: false,
    description:
      'Used for creating a [public invite link](https://docs.getunleash.io/concepts/public-signup#public-sign-up-tokens)',
  },
)

export type PublicSignupTokenCreateSchema = Static<typeof PublicSignupTokenCreateSchemaSchema>

export const PublicSignupTokenSchemaSchema = Type.Object(
  {
    secret: Type.String({
      description:
        'The actual value of the token. This is the part that is used by Unleash to create an invite link',
      examples: ['a3c84b25409ea8ca1782ef17f94a42fc'],
    }),
    url: Type.Union([
      Type.String({
        description:
          'The public signup link for the token. Users who follow this link will be taken to a signup page where they can create an Unleash user.',
        examples: [
          'https://sandbox.getunleash.io/enterprise/new-user?invite=a3c84b25409ea8ca1782ef17f94a42fc',
        ],
      }),
      Type.Null(),
    ]),
    name: Type.String({
      description: "The token's name. Only for displaying in the UI",
      examples: ['Invite public viewers'],
    }),
    enabled: Type.Boolean({
      description:
        'Whether the token is active. This property will always be `false` for a token that has expired.',
      examples: [true],
    }),
    expiresAt: Type.String({
      format: 'date-time',
      description: 'The time when the token will expire.',
      examples: ['2023-04-12T11:13:31.960Z'],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'When the token was created.',
      examples: ['2023-04-12T11:13:31.960Z'],
    }),
    createdBy: Type.Union([
      Type.String({
        description: "The creator's email or username",
        examples: ['someone@example.com'],
      }),
      Type.Null(),
    ]),
    users: Type.Optional(
      Type.Union([
        Type.Array(UserSchemaSchema, {
          description: 'Array of users that have signed up using the token.',
        }),
        Type.Null(),
      ]),
    ),
    role: RoleSchemaSchema,
  },
  {
    ref: 'publicSignupTokenSchema',
    additionalProperties: false,
    description:
      'Used for transporting a [public invite link](https://docs.getunleash.io/concepts/public-signup#public-sign-up-tokens)',
  },
)

export type PublicSignupTokenSchema = Static<typeof PublicSignupTokenSchemaSchema>

export const PublicSignupTokenUpdateSchemaSchema = Type.Object(
  {
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "The token's expiration date.",
        examples: ['2023-04-11T15:46:56Z'],
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether the token is active or not.', examples: [true] }),
    ),
  },
  {
    ref: 'publicSignupTokenUpdateSchema',
    additionalProperties: false,
    description:
      "Used by Unleash for updating a token's expiration date or, when deleting the invite link, it's status",
  },
)

export type PublicSignupTokenUpdateSchema = Static<typeof PublicSignupTokenUpdateSchemaSchema>

export const PublicSignupTokensSchemaSchema = Type.Object(
  {
    tokens: Type.Array(PublicSignupTokenSchemaSchema, {
      description: 'An array of all the public signup tokens',
      examples: [
        [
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
      ],
    }),
  },
  {
    ref: 'publicSignupTokensSchema',
    additionalProperties: false,
    description: 'A wrapper object containing all the public signup tokens',
  },
)

export type PublicSignupTokensSchema = Static<typeof PublicSignupTokensSchemaSchema>

export const PushVariantsSchemaSchema = Type.Object(
  {
    variants: Type.Optional(
      Type.Array(VariantSchemaSchema, {
        description: 'The variants to write to the provided environments',
      }),
    ),
    environments: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The enviromnents to write the provided variants to',
      }),
    ),
  },
  {
    ref: 'pushVariantsSchema',
    description: 'Data used when copying variants into a new environment.',
  },
)

export type PushVariantsSchema = Static<typeof PushVariantsSchemaSchema>

export const ReadyCheckSchemaSchema = Type.Object(
  {
    health: Type.Literal('GOOD', {
      description:
        'The readiness state this Unleash instance is in. GOOD if the server is up and running. If the server is unhealthy you will get an unsuccessful http response.',
      examples: ['GOOD'],
    }),
  },
  {
    ref: 'readyCheckSchema',
    additionalProperties: false,
    description:
      'Used by service orchestrators to decide whether this Unleash instance should be considered ready to serve requests.',
  },
)

export type ReadyCheckSchema = Static<typeof ReadyCheckSchemaSchema>

export const RecordUiErrorSchemaSchema = Type.Object(
  {
    errorMessage: Type.String({ description: 'The error message' }),
    errorStack: Type.Optional(Type.String({ description: 'The stack trace of the error' })),
  },
  { ref: 'recordUiErrorSchema', description: 'An object representing an error from the UI' },
)

export type RecordUiErrorSchema = Static<typeof RecordUiErrorSchemaSchema>

export const ReleasePlanTemplateIdSchemaSchema = Type.Object(
  {
    templateId: Type.String({
      description: "The release plan template's ID. Release template IDs are ulids.",
      examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
    }),
  },
  {
    ref: 'releasePlanTemplateIdSchema',
    additionalProperties: false,
    description:
      'Schema for creating a release plan for a feature flag environment by copying and applying the configuration from a release plan template.',
  },
)

export type ReleasePlanTemplateIdSchema = Static<typeof ReleasePlanTemplateIdSchemaSchema>

export const ReleasePlanTemplateSchemaSchema = Type.Object(
  {
    id: Type.String({
      description: "The release plan/template's ID. Release template IDs are ulids.",
      examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
    }),
    discriminator: Type.Literal('template', {
      description: 'A field to distinguish between release plans and release templates.',
      examples: ['template'],
    }),
    name: Type.String({
      description: 'The name of the release template.',
      examples: ['My release plan'],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A description of the release template.',
          examples: ['This is my release plan'],
        }),
        Type.Null(),
      ]),
    ),
    project: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The project this release template belongs to. `null` for global release templates available in all projects.',
          examples: ['my-project'],
        }),
        Type.Null(),
      ]),
    ),
    createdByUserId: Type.Number({
      description: 'Release template: The ID of the user who created this template.',
      examples: [53],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time that the release template was created.',
      examples: ['2022-01-01T00:00:00Z'],
    }),
    milestones: Type.Optional(
      Type.Array(ReleasePlanMilestoneSchemaSchema, {
        description: 'A list of the milestones in this release template.',
      }),
    ),
    archivedAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time that the release template was archived.',
          examples: ['2022-01-01T00:00:00Z'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'releasePlanTemplateSchema',
    additionalProperties: false,
    description: 'Schema representing the creation of a release template.',
  },
)

export type ReleasePlanTemplateSchema = Static<typeof ReleasePlanTemplateSchemaSchema>

export const ReleasePlanTemplatesSchemaSchema = Type.Array(ReleasePlanTemplateSchemaSchema, {
  ref: 'releasePlanTemplatesSchema',
  description: 'A collection of release plan templates',
})

export type ReleasePlanTemplatesSchema = Static<typeof ReleasePlanTemplatesSchemaSchema>

export const ReleasePlansSchemaSchema = Type.Array(ReleasePlanSchemaSchema, {
  ref: 'releasePlansSchema',
  description: 'A collection of release plans',
})

export type ReleasePlansSchema = Static<typeof ReleasePlansSchemaSchema>

export const RenameTagSchemaSchema = Type.Object(
  {
    value: Type.String({
      pattern: '^\\s*\\S.{0,48}\\S\\s*$',
      description:
        'The new value of the tag. The value must be between 2 and 50 characters long. If the value already exists for the same tag type, the two tags are merged. Leading and trailing whitespace is ignored and will be trimmed before saving the tag value.',
      examples: ['a-new-tag-value'],
    }),
  },
  {
    ref: 'renameTagSchema',
    additionalProperties: false,
    description:
      'The new value for an existing [tag](https://docs.getunleash.io/concepts/feature-flags#tags)',
  },
)

export type RenameTagSchema = Static<typeof RenameTagSchemaSchema>

export const RequestsPerSecondSchemaSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union([Type.Literal('success'), Type.Literal('failure')], {
        description: 'Whether the query against prometheus succeeded or failed',
        examples: ['success'],
      }),
    ),
    data: Type.Optional(
      Type.Object(
        {
          resultType: Type.Optional(
            Type.Union(
              [
                Type.Literal('matrix'),
                Type.Literal('vector'),
                Type.Literal('scalar'),
                Type.Literal('string'),
              ],
              { description: 'Prometheus compatible result type.', examples: ['vector'] },
            ),
          ),
          result: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  metric: Type.Optional(
                    Type.Object(
                      {
                        appName: Type.Optional(
                          Type.String({
                            description: 'Name of the application this metric relates to',
                            examples: ['mySdk'],
                          }),
                        ),
                        endpoint: Type.Optional(
                          Type.String({
                            description: 'Which endpoint has been accessed',
                            examples: ['/api/frontend'],
                          }),
                        ),
                      },
                      { description: 'A key value set representing the metric' },
                    ),
                  ),
                  values: Type.Optional(
                    Type.Array(
                      Type.Array(
                        Type.Union([
                          Type.String({ description: 'An identifier for the line in the graph' }),
                          Type.Number({
                            description: 'The number of requests at this point in time',
                          }),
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
  {
    ref: 'requestsPerSecondSchema',
    description: 'Statistics for usage of Unleash, formatted so it can easily be used in a graph',
  },
)

export type RequestsPerSecondSchema = Static<typeof RequestsPerSecondSchemaSchema>

export const RequestsPerSecondSegmentedSchemaSchema = Type.Object(
  {
    clientMetrics: Type.Optional(RequestsPerSecondSchemaSchema),
    adminMetrics: Type.Optional(RequestsPerSecondSchemaSchema),
  },
  {
    ref: 'requestsPerSecondSegmentedSchema',
    description: 'Get usage metrics separated by client and admin paths',
  },
)

export type RequestsPerSecondSegmentedSchema = Static<typeof RequestsPerSecondSegmentedSchemaSchema>

export const ResetPasswordSchemaSchema = Type.Object(
  {
    resetPasswordUrl: Type.String({
      format: 'uri',
      description: 'A URL pointing to a location where the user can reset their password',
      examples: ['https://unleash.reset.com'],
    }),
  },
  {
    ref: 'resetPasswordSchema',
    additionalProperties: false,
    description: 'Data used to provide users a way to reset their passwords.',
  },
)

export type ResetPasswordSchema = Static<typeof ResetPasswordSchemaSchema>

export const ResourceLimitsSchemaSchema = Type.Object(
  {
    segmentValues: Type.Integer({
      description: 'The maximum number of values per segment allowed.',
      examples: [10],
    }),
    strategySegments: Type.Integer({
      description: 'The maximum number of strategy segments allowed.',
      examples: [10],
    }),
    actionSetActions: Type.Integer({
      description: 'The maximum number of actions per action set allowed.',
      examples: [10],
    }),
    actionSetsPerProject: Type.Integer({
      description: 'The maximum number of action set definitions per project allowed.',
      examples: [10],
    }),
    actionSetFilters: Type.Integer({
      description: 'The maximum number of filters per action set allowed.',
      examples: [10],
    }),
    actionSetFilterValues: Type.Integer({
      description: 'The maximum number of filter values inside an action set allowed.',
      examples: [10],
    }),
    signalEndpoints: Type.Integer({
      description: 'The maximum number of signal endpoints allowed.',
      examples: [10],
    }),
    signalTokensPerEndpoint: Type.Integer({
      description: 'The maximum number of signal tokens per endpoint allowed.',
      examples: [10],
    }),
    featureEnvironmentStrategies: Type.Integer({
      description: 'The maximum number of feature environment strategies allowed.',
      examples: [30],
    }),
    constraintValues: Type.Integer({
      description: 'The maximum number of values for a single constraint.',
      examples: [250],
    }),
    constraints: Type.Integer({
      description: 'The maximum number of constraints in a single strategy.',
      examples: [30],
    }),
    environments: Type.Integer({
      minimum: 1,
      description: 'The maximum number of environments allowed.',
      examples: [50],
    }),
    apiTokens: Type.Integer({
      minimum: 0,
      description:
        'The maximum number of SDK and admin API tokens you can have at the same time. This limit applies only to backend and frontend SDK tokens and to admin tokens. Personal access tokens are not subject to this limit. The limit applies to the total number of tokens across all projects in your organization.',
      examples: [2000],
    }),
    projects: Type.Integer({
      minimum: 1,
      description: 'The maximum number of projects allowed.',
      examples: [500],
    }),
    segments: Type.Integer({
      description: 'The maximum number of segments allowed.',
      examples: [300],
    }),
    featureFlags: Type.Integer({
      minimum: 1,
      description:
        'The maximum number of feature flags you can have at the same time. Archived flags do not count towards this limit.',
      examples: [5000],
    }),
    releaseTemplates: Type.Integer({
      description: 'The maximum number of release templates allowed.',
      examples: [5],
    }),
    readOnlyUsers: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The maximum number of read-only users allowed.',
        examples: [50],
      }),
    ),
  },
  {
    ref: 'resourceLimitsSchema',
    additionalProperties: false,
    description: 'A map of resource names and their limits.',
  },
)

export type ResourceLimitsSchema = Static<typeof ResourceLimitsSchemaSchema>

export const RolesSchemaSchema = Type.Object(
  {
    version: Type.Integer({
      minimum: 1,
      description: 'The version of the role schema used',
      examples: [1],
    }),
    roles: Type.Array(RoleSchemaSchema, { description: 'A list of roles' }),
  },
  { ref: 'rolesSchema', additionalProperties: false, description: 'A list of roles' },
)

export type RolesSchema = Static<typeof RolesSchemaSchema>

export const SearchFeaturesSchemaSchema = Type.Object(
  {
    features: Type.Array(FeatureSearchResponseSchemaSchema, {
      description: 'The full list of features in this project matching search and filter criteria.',
    }),
    total: Type.Optional(
      Type.Number({
        description: 'Total count of the features matching search and filter criteria',
        examples: [10],
      }),
    ),
  },
  {
    ref: 'searchFeaturesSchema',
    additionalProperties: false,
    description: 'A list of features matching search and filter criteria.',
  },
)

export type SearchFeaturesSchema = Static<typeof SearchFeaturesSchemaSchema>

export const SegmentSchemaSchema = Type.Object(
  {
    id: Type.Number({ description: "The segment's id." }),
    name: Type.Optional(
      Type.String({ description: 'The name of the segment.', examples: ['segment A'] }),
    ),
    constraints: Type.Array(ConstraintSchemaSchema, {
      description: 'List of constraints that determine which users are part of the segment',
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The description of the segment.',
          examples: ['Segment A description'],
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time the segment was created as a RFC 3339-conformant timestamp.',
        examples: ['2023-07-05T12:56:00.000Z'],
      }),
    ),
    createdBy: Type.Optional(
      Type.String({ description: 'Which user created this segment', examples: ['johndoe'] }),
    ),
    project: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The project the segment relates to, if applicable.',
          examples: ['default'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'segmentSchema',
    additionalProperties: false,
    description: 'Represents a segment of users defined by a set of constraints.',
  },
)

export type SegmentSchema = Static<typeof SegmentSchemaSchema>

export const SegmentStrategiesSchemaSchema = Type.Object(
  {
    strategies: Type.Array(
      Type.Object({
        id: Type.String({
          description: 'The ID of the strategy',
          examples: ['e465c813-cffb-4232-b184-82b1d6fe9d3d'],
        }),
        featureName: Type.String({
          description: 'The name of the feature flag that this strategy belongs to.',
          examples: ['new-signup-flow'],
        }),
        projectId: Type.String({
          description: 'The ID of the project that the strategy belongs to.',
          examples: ['red-vista'],
        }),
        environment: Type.String({
          description: 'The ID of the environment that the strategy belongs to.',
          examples: ['development'],
        }),
        strategyName: Type.String({
          description: "The name of the strategy's type.",
          examples: ['flexibleRollout'],
        }),
      }),
      { description: 'The list of strategies' },
    ),
    changeRequestStrategies: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              description:
                "The ID of the strategy. Not present on new strategies that haven't been added to the feature flag yet.",
              examples: ['e465c813-cffb-4232-b184-82b1d6fe9d3d'],
            }),
          ),
          featureName: Type.String({
            description: 'The name of the feature flag that this strategy belongs to.',
            examples: ['new-signup-flow'],
          }),
          projectId: Type.String({
            description: 'The ID of the project that the strategy belongs to.',
            examples: ['red-vista'],
          }),
          environment: Type.String({
            description: 'The ID of the environment that the strategy belongs to.',
            examples: ['development'],
          }),
          strategyName: Type.String({
            description: "The name of the strategy's type.",
            examples: ['flexibleRollout'],
          }),
        }),
        { description: 'A list of strategies that use this segment in active change requests.' },
      ),
    ),
  },
  {
    ref: 'segmentStrategiesSchema',
    additionalProperties: false,
    description: 'A collection of strategies belonging to a specified segment.',
  },
)

export type SegmentStrategiesSchema = Static<typeof SegmentStrategiesSchemaSchema>

export const SegmentsSchemaSchema = Type.Object(
  {
    segments: Type.Optional(
      Type.Array(AdminSegmentSchemaSchema, { description: 'A list of segments' }),
    ),
  },
  {
    ref: 'segmentsSchema',
    description:
      'Data containing a list of [segments](https://docs.getunleash.io/concepts/segments)',
  },
)

export type SegmentsSchema = Static<typeof SegmentsSchemaSchema>

export const SessionKeepAliveSchemaSchema = Type.Object(
  {
    expiresInMs: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Milliseconds until the session ends, whichever of the idle window and the maximum age runs out first. Reporting activity moves the idle one; nothing moves the maximum age, which is counted down whether or not an idle window is configured.',
        examples: [900000],
      }),
    ),
  },
  {
    ref: 'sessionKeepAliveSchema',
    additionalProperties: false,
    description:
      'What is left of the calling session, as a duration rather than a point in time, so that a wrong clock on the caller cannot matter.',
  },
)

export type SessionKeepAliveSchema = Static<typeof SessionKeepAliveSchemaSchema>

export const SetCorsSchemaSchema = Type.Object(
  {
    frontendApiOrigins: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of origins that the front-end API should accept requests from.',
        examples: [['*']],
      }),
    ),
  },
  { ref: 'setCorsSchema', additionalProperties: false, description: 'Unleash CORS configuration.' },
)

export type SetCorsSchema = Static<typeof SetCorsSchemaSchema>

export const SetStrategySortOrderSchemaSchema = Type.Array(
  Type.Object(
    {
      id: Type.String({
        description: 'The ID of the strategy',
        examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
      }),
      sortOrder: Type.Number({ description: 'The new sort order of the strategy', examples: [1] }),
    },
    { additionalProperties: false, description: 'A strategy with its new sort order' },
  ),
  {
    ref: 'setStrategySortOrderSchema',
    description: 'An array of strategies with their new sort order',
  },
)

export type SetStrategySortOrderSchema = Static<typeof SetStrategySortOrderSchemaSchema>

export const SignupDataSchemaSchema = Type.Object(
  {
    shouldSetPassword: Type.Optional(
      Type.Boolean({
        description: 'Whether the user should set a password as part of the signup process.',
        examples: [false],
      }),
    ),
    name: Type.Optional(Type.String({ description: "The user's name.", examples: ['Mark Scout'] })),
    companyRole: Type.Optional(
      Type.String({
        description: 'The role of the user within the company.',
        examples: ['Developer'],
      }),
    ),
    companyName: Type.Optional(
      Type.String({ description: 'The name of the company.', examples: ['Lumon Industries'] }),
    ),
    companyIsNA: Type.Optional(
      Type.Boolean({
        description: 'Whether the company is based in North America.',
        examples: [true],
      }),
    ),
    productUpdatesEmailConsent: Type.Optional(
      Type.Boolean({
        description: 'Whether the user has consented to receive product update emails.',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'signupDataSchema',
    additionalProperties: false,
    description: 'An object describing the user and company signup data.',
  },
)

export type SignupDataSchema = Static<typeof SignupDataSchemaSchema>

export const SortOrderSchemaSchema = Type.Record(
  Type.String(),
  Type.Integer({
    description: 'Sort order for the object whose ID is the key used for this property.',
    examples: [6],
  }),
  {
    ref: 'sortOrderSchema',
    description: 'A map of object IDs and their corresponding sort orders.',
  },
)

export type SortOrderSchema = Static<typeof SortOrderSchemaSchema>

export const SplashRequestSchemaSchema = Type.Object(
  {
    userId: Type.Integer({
      description: 'The ID of the user that was shown the splash screen.',
      examples: [1],
    }),
    splashId: Type.String({
      description: 'The ID of the splash screen that was shown.',
      examples: ['new-splash-screen'],
    }),
  },
  {
    ref: 'splashRequestSchema',
    description: 'Data related to a user having seen a splash screen.',
  },
)

export type SplashRequestSchema = Static<typeof SplashRequestSchemaSchema>

export const SplashResponseSchemaSchema = Type.Object(
  {
    userId: Type.Integer({
      description: 'The ID of the user that was shown the splash screen.',
      examples: [1],
    }),
    splashId: Type.String({
      description: 'The ID of the splash screen that was shown.',
      examples: ['new-splash-screen'],
    }),
    seen: Type.Boolean({
      description: 'Indicates whether the user has seen the splash screen or not.',
      examples: [true],
    }),
  },
  {
    ref: 'splashResponseSchema',
    additionalProperties: false,
    description: 'Data related to a user having seen a splash screen.',
  },
)

export type SplashResponseSchema = Static<typeof SplashResponseSchemaSchema>

export const StrategySchemaSchema = Type.Object(
  {
    title: Type.Optional(
      Type.Union([
        Type.String({
          description: 'An optional title for the strategy',
          examples: ['GradualRollout - Prod25'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({
      description: 'The name (type) of the strategy',
      examples: ['flexibleRollout'],
    }),
    displayName: Type.Union([
      Type.String({
        description: 'A human friendly name for the strategy',
        examples: ['Gradual Rollout'],
      }),
      Type.Null(),
    ]),
    description: Type.Union([
      Type.String({
        description: 'A short description of the strategy',
        examples: ['Gradual rollout to logged in users'],
      }),
      Type.Null(),
    ]),
    editable: Type.Boolean({
      description:
        'Whether the strategy can be edited or not. Strategies bundled with Unleash cannot be edited.',
      examples: [true],
    }),
    deprecated: Type.Boolean({ description: '', examples: [true] }),
    parameters: Type.Array(
      Type.Object(
        {
          name: Type.Optional(Type.String({ examples: ['percentage'] })),
          type: Type.Optional(Type.String({ examples: ['percentage'] })),
          description: Type.Optional(
            Type.String({ examples: ['Gradual rollout to logged in users'] }),
          ),
          required: Type.Optional(Type.Boolean({ examples: [true] })),
        },
        { additionalProperties: false },
      ),
      { description: 'A list of relevant parameters for each strategy' },
    ),
  },
  {
    ref: 'strategySchema',
    additionalProperties: false,
    description:
      'The [activation strategy](https://docs.getunleash.io/concepts/activation-strategies) schema',
  },
)

export type StrategySchema = Static<typeof StrategySchemaSchema>

export const StrategiesSchemaSchema = Type.Object(
  {
    version: Type.Literal(1, { description: 'Version of the strategies schema', examples: [1] }),
    strategies: Type.Array(StrategySchemaSchema, { description: 'List of strategies' }),
  },
  { ref: 'strategiesSchema', additionalProperties: false, description: 'List of strategies' },
)

export type StrategiesSchema = Static<typeof StrategiesSchemaSchema>

export const SubmitSignupDataSchemaSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: "The user's name.", examples: ['Mark Scout'] })),
    companyRole: Type.Optional(
      Type.String({
        description: 'The role of the user within the company.',
        examples: ['Developer'],
      }),
    ),
    companyName: Type.Optional(
      Type.String({ description: 'The name of the company.', examples: ['Lumon Industries'] }),
    ),
    companyIsNA: Type.Optional(
      Type.Boolean({
        description: 'Whether the company is based in North America.',
        examples: [true],
      }),
    ),
    productUpdatesEmailConsent: Type.Optional(
      Type.Boolean({
        description: 'Whether the user has consented to receive product update emails.',
        examples: [true],
      }),
    ),
    hearAboutUs: Type.Optional(
      Type.String({
        description: 'How the user heard about Unleash.',
        examples: ['Search Engine (Google, Bing, etc.)'],
      }),
    ),
    password: Type.Optional(
      Type.String({ description: "The user's new password.", examples: ['k!5As3HquUrQ'] }),
    ),
  },
  {
    ref: 'submitSignupDataSchema',
    additionalProperties: false,
    description: 'An object describing the user and company signup data submission.',
  },
)

export type SubmitSignupDataSchema = Static<typeof SubmitSignupDataSchemaSchema>

export const TagTypeWithUsageSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the tag type.', examples: ['color'] }),
    description: Type.Optional(
      Type.String({
        description: 'The description of the tag type.',
        examples: ['A tag type for describing the color of a tag.'],
      }),
    ),
    icon: Type.Optional(
      Type.Union([
        Type.String({ description: 'The icon of the tag type.', examples: ['not-really-used'] }),
        Type.Null(),
      ]),
    ),
    color: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^#[0-9A-Fa-f]{6}$',
          description: 'The hexadecimal color code for the tag type.',
          examples: ['#FFFFFF'],
        }),
        Type.Null(),
      ]),
    ),
    valueCount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The number of values of this tag type.',
        examples: [12],
      }),
    ),
    usedInProjects: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'The number of projects with at least one flag, active or archived, tagged with this tag type.',
        examples: [4],
      }),
    ),
  },
  {
    ref: 'tagTypeWithUsageSchema',
    additionalProperties: false,
    description: 'A tag type with how widely it is used.',
  },
)

export type TagTypeWithUsageSchema = Static<typeof TagTypeWithUsageSchemaSchema>

export const TagTypesSchemaSchema = Type.Object(
  {
    version: Type.Integer({
      description: 'The version of the schema used to model the tag types.',
      examples: [1],
    }),
    tagTypes: Type.Array(TagTypeWithUsageSchemaSchema, { description: 'The list of tag types.' }),
  },
  {
    ref: 'tagTypesSchema',
    additionalProperties: false,
    description:
      'A list of tag types with a version number representing the schema used to model the tag types.',
  },
)

export type TagTypesSchema = Static<typeof TagTypesSchemaSchema>

export const TagValuesUsageSchemaSchema = Type.Object(
  {
    limit: Type.Integer({
      minimum: 1,
      description: 'The maximum number of values in this page.',
      examples: [50],
    }),
    offset: Type.Integer({
      minimum: 0,
      description: 'The number of values skipped before this page.',
      examples: [0],
    }),
    total: Type.Integer({
      minimum: 0,
      description: 'The number of values of this tag type.',
      examples: [12],
    }),
    tagValues: Type.Array(
      Type.Object(
        {
          value: Type.String({ description: 'The tag value.', examples: ['payments'] }),
          usedInActiveFeatures: Type.Integer({
            minimum: 0,
            description:
              'The number of active flags with this tag, in projects the user can access.',
            examples: [3],
          }),
          usedInArchivedFeatures: Type.Integer({
            minimum: 0,
            description:
              'The number of archived flags with this tag, in projects the user can access.',
            examples: [1],
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'The tag values in this page, sorted by value.' },
    ),
  },
  {
    ref: 'tagValuesUsageSchema',
    additionalProperties: false,
    description: 'A page of the values of a tag type, with how many flags use each value.',
  },
)

export type TagValuesUsageSchema = Static<typeof TagValuesUsageSchemaSchema>

export const TagWithVersionSchemaSchema = Type.Object(
  {
    version: Type.Integer({
      description: 'The version of the schema used to model the tag.',
      examples: [1],
    }),
    tag: TagSchemaSchema,
  },
  {
    ref: 'tagWithVersionSchema',
    additionalProperties: false,
    description: 'A tag with a version number representing the schema used to model the tag.',
  },
)

export type TagWithVersionSchema = Static<typeof TagWithVersionSchemaSchema>

export const UpdateTagsSchemaSchema = Type.Object(
  {
    addedTags: Type.Array(TagSchemaSchema, { description: 'Tags to add to the feature.' }),
    removedTags: Type.Array(TagSchemaSchema, { description: 'Tags to remove from the feature.' }),
  },
  {
    ref: 'updateTagsSchema',
    additionalProperties: false,
    description:
      "Represents a set of changes to a feature's tags, such as adding or removing tags.",
    examples: [
      {
        addedTags: [{ value: 'tag-to-add', type: 'simple' }],
        removedTags: [{ value: 'tag-to-remove', type: 'simple' }],
      },
    ],
  },
)

export type UpdateTagsSchema = Static<typeof UpdateTagsSchemaSchema>

export const TagsBulkAddSchemaSchema = Type.Object(
  {
    features: Type.Array(Type.String({ minLength: 1 }), {
      description: 'The list of features that will be affected by the tag changes.',
    }),
    tags: UpdateTagsSchemaSchema,
  },
  {
    ref: 'tagsBulkAddSchema',
    additionalProperties: false,
    description: 'Represents tag changes to be applied to a list of features.',
  },
)

export type TagsBulkAddSchema = Static<typeof TagsBulkAddSchemaSchema>

export const TagsSchemaSchema = Type.Object(
  {
    version: Type.Integer({ description: 'The version of the schema used to model the tags.' }),
    tags: Type.Array(TagSchemaSchema, { description: 'A list of tags.' }),
  },
  {
    ref: 'tagsSchema',
    additionalProperties: false,
    description: 'A list of tags with a version number',
  },
)

export type TagsSchema = Static<typeof TagsSchemaSchema>

export const TelemetrySettingsSchemaSchema = Type.Object(
  {
    versionInfoCollectionEnabled: Type.Boolean({
      description: 'Whether collection of version info is enabled/active.',
      examples: [true],
    }),
    featureInfoCollectionEnabled: Type.Boolean({
      description: 'Whether collection of feature usage metrics is enabled/active.',
      examples: [true],
    }),
  },
  {
    ref: 'telemetrySettingsSchema',
    additionalProperties: false,
    description:
      'Contains information about which settings are configured for version info collection and feature usage collection.',
  },
)

export type TelemetrySettingsSchema = Static<typeof TelemetrySettingsSchemaSchema>

export const ToggleMaintenanceSchemaSchema = Type.Object(
  {
    enabled: Type.Boolean({
      description:
        '`true` if you want to activate maintenance mode, `false` if you want to deactivate it.',
      examples: [true],
    }),
  },
  {
    ref: 'toggleMaintenanceSchema',
    description: 'Data used when to activate or deactivate maintenance mode for Unleash.',
  },
)

export type ToggleMaintenanceSchema = Static<typeof ToggleMaintenanceSchemaSchema>

export const TokenStringListSchemaSchema = Type.Object(
  {
    tokens: Type.Array(Type.String(), {
      description: 'Tokens that we want to get access information about',
      examples: [['aproject:development.randomstring', '[]:production.randomstring']],
    }),
  },
  {
    ref: 'tokenStringListSchema',
    description: 'A list of unleash tokens to validate against known tokens',
  },
)

export type TokenStringListSchema = Static<typeof TokenStringListSchemaSchema>

export const TokenUserSchemaSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The user id', examples: [7] }),
    name: Type.Optional(
      Type.String({ description: 'The name of the user', examples: ['Test McTest'] }),
    ),
    email: Type.String({ description: 'The email of the user', examples: ['test@example.com'] }),
    token: Type.String({
      description: 'A token uniquely identifying a user',
      examples: ['user:xyzrandomstring'],
    }),
    createdBy: Type.Union([
      Type.String({
        description: 'A username or email identifying which user created this token',
        examples: ['admin@example.com'],
      }),
      Type.Null(),
    ]),
    role: RoleSchemaSchema,
  },
  {
    ref: 'tokenUserSchema',
    additionalProperties: false,
    description: 'A user identified by a token',
  },
)

export type TokenUserSchema = Static<typeof TokenUserSchemaSchema>

export const TransitionConditionSchemaSchema = Type.Union(
  [
    Type.Object(
      {
        type: Type.Optional(
          Type.Literal('time', {
            description: 'Discriminator for time-based transitions. Omitting it means time-based.',
            examples: ['time'],
          }),
        ),
        intervalMinutes: Type.Integer({
          minimum: 1,
          description: 'The interval in minutes before transitioning',
          examples: [30],
        }),
      },
      {
        additionalProperties: false,
        description: 'Transition after a fixed amount of time from milestone start',
      },
    ),
    Type.Object(
      {
        type: Type.Literal('exposure', {
          description: 'Discriminator for exposure-based transitions',
          examples: ['exposure'],
        }),
        minimumExposures: Type.Integer({
          minimum: 1,
          description:
            'The total number of enabled evaluations of the feature required before transitioning',
          examples: [1000],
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
    ref: 'transitionConditionSchema',
    description: 'A transition condition for milestone progression',
    examples: [{ type: 'time', intervalMinutes: 30 }],
  },
)

export type TransitionConditionSchema = Static<typeof TransitionConditionSchemaSchema>

export const VariantFlagSchemaSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name of the variant. Will always be disabled if `enabled` is false.',
        examples: ['blue'],
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether the variant is enabled or not.', examples: [true] }),
    ),
    payload: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('string'),
                Type.Literal('json'),
                Type.Literal('csv'),
                Type.Literal('number'),
              ],
              { description: 'The type of data contained.', examples: ['json'] },
            ),
          ),
          value: Type.Optional(
            Type.String({
              description: 'The actual associated data',
              examples: ['{ "starter": "squirtle" }'],
            }),
          ),
        },
        {
          additionalProperties: false,
          description: 'Additional data associated with this variant.',
        },
      ),
    ),
    feature_enabled: Type.Optional(
      Type.Boolean({ description: 'Whether the feature is enabled or not.', examples: [true] }),
    ),
    featureEnabled: Type.Optional(
      Type.Boolean({
        description: 'Use `feature_enabled` instead.',
        examples: [true],
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'variantFlagSchema',
    additionalProperties: false,
    description: 'A representation of an evaluated Unleash feature variant.',
  },
)

export type VariantFlagSchema = Static<typeof VariantFlagSchemaSchema>

export const VersionSchemaSchema = Type.Object(
  {
    current: Type.Object(
      {
        oss: Type.Optional(
          Type.String({
            description:
              'The OSS version used when building this Unleash instance, represented as a git revision belonging to the [main Unleash git repo](https://github.com/Unleash/unleash/)',
            examples: ['5.3.0-main'],
          }),
        ),
        enterprise: Type.Optional(
          Type.String({
            description:
              'The Enterpris version of Unleash used to build this instance, represented as a git revision belonging to the [Unleash Enterprise](https://github.com/ivarconr/unleash-enterprise) repository. Will be an empty string if no enterprise version was used,',
            examples: ['5.3.0-main+2105.45ed03c9'],
          }),
        ),
      },
      { additionalProperties: false, description: 'The current version of Unleash.' },
    ),
    latest: Type.Object(
      {
        oss: Type.Optional(
          Type.String({
            description: 'The latest available OSS version of Unleash',
            examples: ['5.1.5'],
          }),
        ),
        enterprise: Type.Optional(
          Type.String({
            description: 'The latest available Enterprise version of Unleash',
            examples: ['5.1.5'],
          }),
        ),
      },
      {
        additionalProperties: false,
        description:
          'Information about the latest available Unleash releases. Will be an empty object if no data is available.',
      },
    ),
    isLatest: Type.Boolean({
      description:
        'Whether the Unleash server is running the latest release (`true`) or if there are updates available (`false`)',
      examples: [true],
    }),
    instanceId: Type.Optional(
      Type.String({
        description: 'The instance identifier of the Unleash instance',
        examples: ['0d652a82-43db-4144-8e02-864b0b030710'],
      }),
    ),
    buildDate: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The date and time of when this Unleash instance version was built',
          examples: ['2023-06-30T11:41:00.123Z'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'versionSchema',
    additionalProperties: false,
    description: 'Detailed information about an Unleash version',
  },
)

export type VersionSchema = Static<typeof VersionSchemaSchema>

export const UiConfigSchemaSchema = Type.Object(
  {
    slogan: Type.Optional(
      Type.String({
        description: 'The slogan to display in the UI footer.',
        examples: ['The enterprise-ready feature flag service.'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of this Unleash instance. Used to build the text in the footer.',
        examples: ['Unleash enterprise'],
      }),
    ),
    version: Type.String({
      description: 'The current version of Unleash',
      examples: ['5.3.0-main'],
    }),
    environment: Type.Optional(
      Type.String({
        description: 'What kind of Unleash instance it is: Enterprise, Pro, or Open source',
        examples: ['Enterprise'],
      }),
    ),
    billing: Type.Optional(
      Type.Union([Type.Literal('subscription'), Type.Literal('pay-as-you-go')], {
        description: 'The billing model in use for this Unleash instance.',
        examples: ['subscription'],
      }),
    ),
    edgeUrl: Type.Optional(
      Type.String({
        description: 'The URL of the Unleash Edge instance.',
        examples: ['https://yourcompany.edge.getunleash.io'],
      }),
    ),
    unleashUrl: Type.String({
      description: 'The URL of the Unleash instance.',
      examples: ['https://unleash.mycompany.com/enterprise'],
    }),
    logRocketAppId: Type.Optional(
      Type.String({
        description:
          'The LogRocket app ID used to initialize session replay in the admin UI. Only used when the `logRocketEnabled` flag is on.',
        examples: ['1knhci/unleash-sandbox'],
      }),
    ),
    hubspotPortalId: Type.Optional(
      Type.String({
        description:
          'The HubSpot portal ID. Currently used to load the customer support chat widget when the `hubspotChatEnabled` flag is on and the instance is a PAYG trial; may be reused by future HubSpot integrations.',
        examples: ['1234567'],
      }),
    ),
    baseUriPath: Type.String({
      description: 'The base URI path at which this Unleash instance is listening.',
      examples: ['/enterprise'],
    }),
    feedbackUriPath: Type.Optional(
      Type.String({
        description: 'The URI path at which the feedback endpoint is listening.',
        examples: ['/feedback'],
      }),
    ),
    sessionKeepAliveIntervalSeconds: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'How often the admin UI should report that the user is still active, in seconds. `0` means it should not: either the instance has no idle timeout or the feature is off.',
        examples: [60],
      }),
    ),
    disablePasswordAuth: Type.Optional(
      Type.Boolean({
        description: 'Whether password authentication should be disabled or not.',
        examples: [false],
      }),
    ),
    emailEnabled: Type.Optional(
      Type.Boolean({
        description: 'Whether this instance can send out emails or not.',
        examples: [true],
      }),
    ),
    maintenanceMode: Type.Optional(
      Type.Boolean({
        description: 'Whether maintenance mode is currently active or not.',
        examples: [false],
      }),
    ),
    resourceLimits: Type.Optional(ResourceLimitsSchemaSchema),
    prometheusAPIAvailable: Type.Optional(
      Type.Boolean({ description: 'Whether a Prometheus API is available.', examples: [true] }),
    ),
    impactMetrics: Type.Optional(
      Type.Union(
        [
          Type.Literal('disabled'),
          Type.Literal('unconfigured'),
          Type.Literal('external'),
          Type.Literal('internal'),
          Type.Literal('full'),
        ],
        {
          description:
            'Impact metrics availability for this instance. `disabled` when the killswitch is on; `unconfigured` when no source is set up yet; `internal`/`external`/`full` depending on which data sources are available.',
          examples: ['internal'],
        },
      ),
    ),
    frontendApiOrigins: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of origins that the front-end API should accept requests from.',
        examples: [['*']],
      }),
    ),
    flags: Type.Optional(
      Type.Record(Type.String(), Type.Union([Type.Boolean(), VariantFlagSchemaSchema]), {
        description:
          'Additional (largely experimental) features that are enabled in this Unleash instance.',
        examples: [
          { messageBanner: { name: 'disabled', enabled: false }, featuresExportImport: true },
        ],
      }),
    ),
    links: Type.Optional(
      Type.Array(Type.Object({}), {
        description: 'Relevant links to use in the UI.',
        examples: [
          [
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
        ],
      }),
    ),
    authenticationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('open-source'),
          Type.Literal('demo'),
          Type.Literal('enterprise'),
          Type.Literal('hosted'),
          Type.Literal('custom'),
          Type.Literal('none'),
        ],
        {
          description: 'The type of authentication enabled for this Unleash instance',
          examples: ['enterprise'],
        },
      ),
    ),
    versionInfo: VersionSchemaSchema,
    oidcConfiguredThroughEnv: Type.Optional(
      Type.Boolean({
        description: 'Whether the OIDC configuration is set through environment variables or not.',
        examples: [false],
      }),
    ),
    samlConfiguredThroughEnv: Type.Optional(
      Type.Boolean({
        description: 'Whether the SAML configuration is set through environment variables or not.',
        examples: [false],
      }),
    ),
    maxSessionsCount: Type.Optional(
      Type.Number({
        description: 'The maximum number of sessions that a user has.',
        examples: [10],
      }),
    ),
    unleashContext: Type.Optional(
      Type.Object(
        {},
        { description: 'The context object used to configure the Unleash instance.' },
      ),
    ),
    storiesPageEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the internal `/_stories` component gallery route is enabled. Controlled by the `ENABLE_STORIES_PAGE` environment variable.',
        examples: [false],
      }),
    ),
  },
  {
    ref: 'uiConfigSchema',
    additionalProperties: false,
    description: 'A collection of properties used to configure the Unleash Admin UI.',
  },
)

export type UiConfigSchema = Static<typeof UiConfigSchemaSchema>

export const UnknownFlagSchemaSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the unknown flag.',
      examples: ['my-unknown-flag'],
    }),
    lastSeenAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the unknown flag was last reported.',
      examples: ['2023-10-01T12:00:00Z'],
    }),
    lastEventAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the last event for the unknown flag name occurred, if any.',
          examples: ['2023-10-01T12:00:00Z'],
        }),
        Type.Null(),
      ]),
    ),
    reports: Type.Optional(
      Type.Array(
        Type.Object(
          {
            appName: Type.String({
              description: 'The name of the application that reported the unknown flag.',
              examples: ['my-app'],
            }),
            environments: Type.Array(
              Type.Object(
                {
                  environment: Type.String({
                    description: 'The environment in which the unknown flag was reported.',
                    examples: ['production'],
                  }),
                  seenAt: Type.String({
                    format: 'date-time',
                    description:
                      'The date and time when the unknown flag was last seen in this environment.',
                    examples: ['2023-10-01T12:00:00Z'],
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
  { ref: 'unknownFlagSchema', additionalProperties: false, description: 'An unknown flag report' },
)

export type UnknownFlagSchema = Static<typeof UnknownFlagSchemaSchema>

export const UnknownFlagsResponseSchemaSchema = Type.Object(
  {
    unknownFlags: Type.Array(UnknownFlagSchemaSchema, {
      description: 'The list of recently reported unknown flags.',
    }),
  },
  {
    ref: 'unknownFlagsResponseSchema',
    additionalProperties: false,
    description: 'A list of unknown flag reports',
  },
)

export type UnknownFlagsResponseSchema = Static<typeof UnknownFlagsResponseSchemaSchema>

export const UpdateApiTokenSchemaSchema = Type.Object(
  {
    expiresAt: Type.String({
      format: 'date-time',
      description: 'The new time when this token should expire.',
      examples: ['2023-09-04T11:26:24+02:00'],
    }),
  },
  {
    ref: 'updateApiTokenSchema',
    description: 'An object with fields to updated for a given API token.',
  },
)

export type UpdateApiTokenSchema = Static<typeof UpdateApiTokenSchemaSchema>

export const UpdateContextFieldSchemaSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A description of the context field',
        examples: ["The user's subscription tier"],
      }),
    ),
    stickiness: Type.Optional(
      Type.Boolean({
        description:
          '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
        examples: [false],
      }),
    ),
    sortOrder: Type.Optional(
      Type.Integer({
        description: 'How this context field should be sorted if no other sort order is selected',
        examples: [2],
      }),
    ),
    legalValues: Type.Optional(
      Type.Array(LegalValueSchemaSchema, {
        description: 'A list of allowed values for this context field',
        examples: [[{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }]],
      }),
    ),
    project: Type.Optional(
      Type.String({
        description: 'The project this context field belongs to (if it is project-specific)',
        examples: ['my-project'],
      }),
    ),
  },
  {
    ref: 'updateContextFieldSchema',
    description: 'Data to update an existing context field configuration.',
  },
)

export type UpdateContextFieldSchema = Static<typeof UpdateContextFieldSchemaSchema>

export const UpdateFeatureSchemaSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Detailed description of the feature',
        examples: ['Controls disabling of the comments section in case of an incident'],
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('experiment'),
          Type.Literal('kill-switch'),
          Type.Literal('release'),
          Type.Literal('operational'),
          Type.Literal('permission'),
          Type.Literal('sunset'),
        ],
        {
          description:
            'Type of the flag e.g. experiment, kill-switch, release, operational, permission, sunset',
          examples: ['kill-switch'],
        },
      ),
    ),
    stale: Type.Optional(
      Type.Boolean({ description: '`true` if the feature is archived', examples: [true] }),
    ),
    archived: Type.Optional(
      Type.Boolean({
        description:
          'If `true` the feature flag will be moved to the [archive](https://docs.getunleash.io/concepts/feature-flags#archive-a-feature-flag) with a property `archivedAt` set to current time',
        examples: [true],
      }),
    ),
    impressionData: Type.Optional(
      Type.Boolean({
        description: '`true` if the impression data collection is enabled for the feature',
        examples: [false],
      }),
    ),
  },
  { ref: 'updateFeatureSchema', description: 'Data used for updating a feature flag' },
)

export type UpdateFeatureSchema = Static<typeof UpdateFeatureSchemaSchema>

export const UpdateFeatureStrategySchemaSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          "The name of the strategy type. This property is deprecated and the ability to change a strategy's type will be removed in a future release.",
        deprecated: true,
      }),
    ),
    sortOrder: Type.Optional(
      Type.Number({
        description: 'The order of the strategy in the list in feature environment configuration',
      }),
    ),
    constraints: Type.Optional(
      Type.Array(ConstraintSchemaSchema, {
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      }),
    ),
    title: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A descriptive title for the strategy',
          examples: ['Gradual Rollout 25-Prod'],
        }),
        Type.Null(),
      ]),
    ),
    disabled: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'A toggle to disable the strategy. defaults to true. Disabled strategies are not evaluated or returned to the SDKs',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    variants: Type.Optional(
      Type.Array(StrategyVariantSchemaSchema, { description: 'Strategy level variants' }),
    ),
    segments: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'A list of segment ids attached to the strategy',
        examples: [[1, 2]],
      }),
    ),
    parameters: Type.Optional(ParametersSchemaSchema),
  },
  {
    ref: 'updateFeatureStrategySchema',
    description: 'Update a strategy configuration in a feature',
  },
)

export type UpdateFeatureStrategySchema = Static<typeof UpdateFeatureStrategySchemaSchema>

export const UpdateFeatureStrategySegmentsSchemaSchema = Type.Object(
  {
    projectId: Type.String({
      description: 'The ID of the project that the strategy belongs to.',
      examples: ['red-vista'],
    }),
    strategyId: Type.String({
      description: 'The ID of the strategy to update segments for.',
      examples: ['15d1e20b-6310-4e17-a0c2-9fb84de3053a'],
    }),
    environmentId: Type.String({
      description: 'The ID of the strategy environment.',
      examples: ['development'],
    }),
    segmentIds: Type.Array(Type.Integer({ minimum: 0 }), {
      description:
        'The new list of segments (IDs) to use for this strategy. Any segments not in this list will be removed from the strategy.',
      examples: [[1, 5, 6]],
    }),
  },
  {
    ref: 'updateFeatureStrategySegmentsSchema',
    description: 'Data required to update segments for a strategy.',
  },
)

export type UpdateFeatureStrategySegmentsSchema = Static<
  typeof UpdateFeatureStrategySegmentsSchemaSchema
>

export const UpdateFeatureTypeLifetimeSchemaSchema = Type.Object(
  {
    lifetimeDays: Type.Union([
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'The new lifetime (in days) that you want to assign to the feature flag type. If the value is `null` or `0`, then the feature flags of that type will never be marked as potentially stale. Otherwise, they will be considered potentially stale after the number of days indicated by this property.',
        examples: [7],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'updateFeatureTypeLifetimeSchema',
    description:
      'Data used when updating the lifetime of a [feature flag type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types).',
  },
)

export type UpdateFeatureTypeLifetimeSchema = Static<typeof UpdateFeatureTypeLifetimeSchemaSchema>

export const UpdateStrategySchemaSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A description of the strategy type.',
        examples: ['Enable the feature for users who have not logged in before.'],
      }),
    ),
    parameters: Type.Array(
      Type.Object({
        name: Type.String({
          description: 'The name of the parameter',
          examples: ['Rollout percentage'],
        }),
        type: Type.Union(
          [
            Type.Literal('string'),
            Type.Literal('percentage'),
            Type.Literal('list'),
            Type.Literal('number'),
            Type.Literal('boolean'),
          ],
          {
            description:
              'The [type of the parameter](https://docs.getunleash.io/concepts/activation-strategies#parameters)',
            examples: ['percentage'],
          },
        ),
        description: Type.Optional(
          Type.String({
            description:
              'A description of this strategy parameter. Use this to indicate to the users what the parameter does.',
            examples: ['How many percent of users should see this feature?'],
          }),
        ),
        required: Type.Optional(
          Type.Boolean({
            description:
              'Whether this parameter must be configured when using the strategy. Defaults to `false`',
            examples: [false],
          }),
        ),
      }),
      {
        description:
          'The parameter list lets you pass arguments to your custom activation strategy. These will be made available to your custom strategy implementation.',
      },
    ),
  },
  { ref: 'updateStrategySchema', description: 'The data required to update a strategy type.' },
)

export type UpdateStrategySchema = Static<typeof UpdateStrategySchemaSchema>

export const UpdateTagTypeSchemaSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description of the tag type.',
        examples: ['A tag type for describing the color of a tag.'],
      }),
    ),
    icon: Type.Optional(
      Type.String({ description: 'The icon of the tag type.', examples: ['not-really-used'] }),
    ),
    color: Type.Optional(
      Type.String({
        pattern: '^#[0-9A-Fa-f]{6}$',
        description: 'The hexadecimal color code for the tag type.',
        examples: ['#FFFFFF'],
      }),
    ),
  },
  { ref: 'updateTagTypeSchema', description: 'The request body for updating a tag type.' },
)

export type UpdateTagTypeSchema = Static<typeof UpdateTagTypeSchemaSchema>

export const UpdateUserSchemaSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description: "The user's email address. Must be provided if username is not provided.",
        examples: ['user@example.com'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: "The user's name (not the user's username).",
        examples: ['Sam Seawright'],
      }),
    ),
    rootRole: Type.Optional(
      Type.Union(
        [
          Type.Integer({ minimum: 0, examples: [1] }),
          Type.Union(
            [
              Type.Literal('Admin'),
              Type.Literal('Editor'),
              Type.Literal('Viewer'),
              Type.Literal('Owner'),
              Type.Literal('Member'),
              Type.Literal('Reader'),
            ],
            { examples: ['Admin'] },
          ),
        ],
        {
          description:
            "The role to assign to the user. Can be either the role's ID or its unique name.",
        },
      ),
    ),
  },
  { ref: 'updateUserSchema', description: 'All fields that can be directly changed for the user' },
)

export type UpdateUserSchema = Static<typeof UpdateUserSchemaSchema>

export const UpsertSegmentSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the segment', examples: ['beta-users'] }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A description of what the segment is for',
          examples: ['Users willing to help us test and build new features.'],
        }),
        Type.Null(),
      ]),
    ),
    project: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The project the segment belongs to if any.',
          examples: ['red-vista'],
        }),
        Type.Null(),
      ]),
    ),
    constraints: Type.Array(ConstraintSchemaSchema, {
      description: 'The list of constraints that make up this segment',
    }),
  },
  { ref: 'upsertSegmentSchema', description: 'Data used to create or update a segment' },
)

export type UpsertSegmentSchema = Static<typeof UpsertSegmentSchemaSchema>

export const UserAccessOverviewSchemaSchema = Type.Object(
  {
    overview: Type.Object(
      {
        root: Type.Array(
          Type.Object(
            {
              id: Type.Integer({ description: 'The ID of the permission', examples: [1] }),
              name: Type.String({
                description: 'The name of the permission',
                examples: ['CREATE_FEATURE_STRATEGY'],
              }),
              displayName: Type.String({
                description: 'The display name of the permission',
                examples: ['Create activation strategies'],
              }),
              type: Type.String({
                description: 'The type of the permission',
                examples: ['environment'],
              }),
              environment: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'The environment that the permission applies to',
                    examples: ['dev'],
                  }),
                  Type.Null(),
                ]),
              ),
              hasPermission: Type.Boolean({
                description: 'Whether the user has this permission',
                examples: [true],
              }),
            },
            { additionalProperties: false },
          ),
          { description: 'The list of root permissions' },
        ),
        groups: Type.Array(GroupItemSchemaSchema, {
          description: 'Experimental: The list of groups the user is in',
        }),
        project: Type.Array(
          Type.Object(
            {
              id: Type.Integer({ description: 'The ID of the permission', examples: [1] }),
              name: Type.String({
                description: 'The name of the permission',
                examples: ['CREATE_FEATURE_STRATEGY'],
              }),
              displayName: Type.String({
                description: 'The display name of the permission',
                examples: ['Create activation strategies'],
              }),
              type: Type.String({
                description: 'The type of the permission',
                examples: ['environment'],
              }),
              environment: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'The environment that the permission applies to',
                    examples: ['dev'],
                  }),
                  Type.Null(),
                ]),
              ),
              hasPermission: Type.Boolean({
                description: 'Whether the user has this permission',
                examples: [true],
              }),
            },
            { additionalProperties: false },
          ),
          { description: 'The list of project permissions' },
        ),
        environment: Type.Array(
          Type.Object(
            {
              id: Type.Integer({ description: 'The ID of the permission', examples: [1] }),
              name: Type.String({
                description: 'The name of the permission',
                examples: ['CREATE_FEATURE_STRATEGY'],
              }),
              displayName: Type.String({
                description: 'The display name of the permission',
                examples: ['Create activation strategies'],
              }),
              type: Type.String({
                description: 'The type of the permission',
                examples: ['environment'],
              }),
              environment: Type.Optional(
                Type.Union([
                  Type.String({
                    description: 'The environment that the permission applies to',
                    examples: ['dev'],
                  }),
                  Type.Null(),
                ]),
              ),
              hasPermission: Type.Boolean({
                description: 'Whether the user has this permission',
                examples: [true],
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
    projectRoles: Type.Array(
      Type.Object(
        {
          id: Type.Integer({ minimum: 0, description: 'The role id', examples: [9] }),
          type: Type.String({
            description:
              'A role can either be a global root role (applies to all projects) or a project role',
            examples: ['root'],
          }),
          name: Type.String({ description: 'The name of the role', examples: ['Editor'] }),
          description: Type.Optional(
            Type.String({
              description: "A more detailed description of the role and what use it's intended for",
              examples: [
                'Users with the editor role have access to most features in Unleash but can not manage users and roles in the global scope. Editors will be added as project owners when creating projects and get superuser rights within the context of these projects. Users with the editor role will also get access to most permissions on the default project by default.',
              ],
            }),
          ),
          project: Type.Optional(
            Type.Union([
              Type.String({
                description: 'What project the role belongs to',
                examples: ['default'],
              }),
              Type.Null(),
            ]),
          ),
          permissions: Type.Array(
            Type.Object(
              {
                id: Type.Integer({ description: 'The ID of the permission', examples: [1] }),
                name: Type.String({
                  description: 'The name of the permission',
                  examples: ['CREATE_FEATURE_STRATEGY'],
                }),
                displayName: Type.String({
                  description: 'The display name of the permission',
                  examples: ['Create activation strategies'],
                }),
                type: Type.String({
                  description: 'The type of the permission',
                  examples: ['environment'],
                }),
                environment: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'The environment that the permission applies to',
                      examples: ['dev'],
                    }),
                    Type.Null(),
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
    ref: 'userAccessOverviewSchema',
    additionalProperties: false,
    description: 'Describes the access overview (list of permissions and metadata) for a user.',
  },
)

export type UserAccessOverviewSchema = Static<typeof UserAccessOverviewSchemaSchema>

export const UserRecentFlagSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'Unique feature name', examples: ['disable-comments'] }),
    type: Type.String({
      description:
        'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
      examples: ['kill-switch'],
    }),
    description: Type.Union([
      Type.String({
        description: 'Detailed description of the feature',
        examples: ['Controls disabling of the comments section in case of an incident'],
      }),
      Type.Null(),
    ]),
    dependencyType: Type.Union([
      Type.Union([Type.Literal('parent'), Type.Literal('child')], {
        description:
          "The type of dependency. 'parent' means that the feature is a parent feature, 'child' means that the feature is a child feature.",
        examples: ['parent'],
      }),
      Type.Null(),
    ]),
    project: Type.String({
      description: 'Name of the project the feature belongs to',
      examples: ['dx-squad'],
    }),
    stale: Type.Boolean({
      description:
        '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
      examples: [false],
    }),
    favorite: Type.Boolean({
      description: '`true` if the feature was favorited, otherwise `false`.',
      examples: [true],
    }),
    impressionData: Type.Boolean({
      description:
        '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
      examples: [false],
    }),
    createdAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'The date the feature was created',
        examples: ['2023-01-28T15:21:39.975Z'],
      }),
      Type.Null(),
    ]),
    archivedAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'The date the feature was archived',
        examples: ['2023-01-29T15:21:39.975Z'],
      }),
      Type.Null(),
    ]),
    environments: Type.Array(FeatureSearchEnvironmentSchemaSchema, {
      description: 'The list of environments where the feature can be used',
    }),
    segments: Type.Array(Type.String(), {
      description: 'The list of segments the feature is enabled for.',
      examples: [['pro-users', 'main-segment']],
    }),
    tags: Type.Optional(
      Type.Union([
        Type.Array(TagSchemaSchema, { description: 'The list of feature tags' }),
        Type.Null(),
      ]),
    ),
    lifecycle: Type.Optional(
      Type.Object(
        {
          stage: Type.Union(
            [
              Type.Literal('initial'),
              Type.Literal('pre-live'),
              Type.Literal('live'),
              Type.Literal('completed'),
              Type.Literal('archived'),
            ],
            { description: 'The name of the current lifecycle stage', examples: ['initial'] },
          ),
          status: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
                examples: ['kept'],
              }),
              Type.Null(),
            ]),
          ),
          enteredStageAt: Type.String({
            format: 'date-time',
            description: 'When the feature entered this stage',
            examples: ['2023-01-28T15:21:39.975Z'],
          }),
        },
        { additionalProperties: false, description: 'Current lifecycle stage of the feature' },
      ),
    ),
    createdBy: Type.Object(
      {
        id: Type.Integer({ description: 'The user id', examples: [123] }),
        name: Type.String({ description: 'Name of the user', examples: ['User'] }),
        imageUrl: Type.String({
          description: 'URL used for the user profile image',
          examples: ['https://example.com/242x200.png'],
        }),
      },
      { additionalProperties: false, description: 'User who created the feature flag' },
    ),
    userLastUpdatedAt: Type.String({
      format: 'date-time',
      description: 'When the current user created or last changed this flag.',
      examples: ['2026-11-09T12:00:00.000Z'],
    }),
  },
  {
    ref: 'userRecentFlagSchema',
    additionalProperties: false,
    description: 'A flag the current user recently worked on.',
  },
)

export type UserRecentFlagSchema = Static<typeof UserRecentFlagSchemaSchema>

export const UserRecentFlagsSchemaSchema = Type.Object(
  {
    flags: Type.Array(UserRecentFlagSchemaSchema, {
      description: 'The page of flags the current user most recently worked on.',
    }),
    limit: Type.Integer({
      minimum: 1,
      description: 'The maximum number of flags returned in this page.',
      examples: [100],
    }),
    offset: Type.Integer({
      minimum: 0,
      description: 'The number of flags skipped before this page.',
      examples: [0],
    }),
  },
  {
    ref: 'userRecentFlagsSchema',
    additionalProperties: false,
    description: 'Flags the current user interacted with, most recent first.',
  },
)

export type UserRecentFlagsSchema = Static<typeof UserRecentFlagsSchemaSchema>

export const UserSettingSchemaSchema = Type.Object(
  {
    value: Type.Any({
      description: 'Any JSON value. `null` marks the setting as removed.',
      examples: ['dark'],
    }),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the setting expires. Left out when it never expires.',
        examples: ['2026-12-01T12:00:00.000Z'],
      }),
    ),
  },
  {
    ref: 'userSettingSchema',
    additionalProperties: false,
    description: 'One setting of the current user.',
  },
)

export type UserSettingSchema = Static<typeof UserSettingSchemaSchema>

export const UserSettingsSchemaSchema = Type.Object(
  {
    settings: Type.Record(Type.String(), UserSettingSchemaSchema, {
      description: 'Settings by key. Keys are free-form and chosen by the client.',
      examples: [
        {
          'unleash-theme': { value: 'dark' },
          'feedback-module-survey-grace:v1': { value: true, expiresAt: '2026-12-01T12:00:00.000Z' },
        },
      ],
    }),
  },
  {
    ref: 'userSettingsSchema',
    additionalProperties: false,
    description: 'Settings of the current user, such as UI preferences.',
  },
)

export type UserSettingsSchema = Static<typeof UserSettingsSchemaSchema>

export const UsersGroupsBaseSchemaSchema = Type.Object(
  {
    groups: Type.Optional(
      Type.Array(GroupSchemaSchema, {
        description: 'A list of user groups and their configuration.',
        examples: [[{ id: 1, name: 'unleash-e2e-7095756699593281', userCount: 1, rootRole: null }]],
      }),
    ),
    users: Type.Optional(
      Type.Array(UserSchemaSchema, {
        description: 'A list of users.',
        examples: [
          [
            {
              id: 4,
              name: 'unleash-e2e-user2-7095756699593281',
              email: 'unleash-e2e-user2-7095756699593281@test.com',
              accountType: 'User',
            },
            { id: 1, username: 'admin', accountType: 'User' },
          ],
        ],
      }),
    ),
  },
  {
    ref: 'usersGroupsBaseSchema',
    additionalProperties: false,
    description: 'An overview of user groups and users.',
  },
)

export type UsersGroupsBaseSchema = Static<typeof UsersGroupsBaseSchemaSchema>

export const UsersSchemaSchema = Type.Object(
  {
    users: Type.Array(UserSchemaSchema, {
      description: 'A list of users in the Unleash instance.',
    }),
    rootRoles: Type.Optional(
      Type.Array(RoleSchemaSchema, {
        description:
          'A list of [root roles](https://docs.getunleash.io/concepts/rbac#predefined-roles) in the Unleash instance.',
      }),
    ),
  },
  { ref: 'usersSchema', additionalProperties: false, description: 'Users and root roles' },
)

export type UsersSchema = Static<typeof UsersSchemaSchema>

export const UsersSearchSchemaSchema = Type.Array(UserSchemaSchema, {
  ref: 'usersSearchSchema',
  description: 'A list of users',
})

export type UsersSearchSchema = Static<typeof UsersSearchSchemaSchema>

export const ValidateArchiveFeaturesSchemaSchema = Type.Object(
  {
    parentsWithChildFeatures: Type.Array(Type.String(), {
      description:
        'List of parent features that would orphan child features that are not part of the archive operation',
      examples: [['my-feature-4', 'my-feature-5', 'my-feature-6']],
    }),
    hasDeletedDependencies: Type.Boolean({
      description: 'Whether any dependencies will be deleted as part of archive',
      examples: [true],
    }),
  },
  {
    ref: 'validateArchiveFeaturesSchema',
    additionalProperties: false,
    description: 'Validation details for features archive operation',
  },
)

export type ValidateArchiveFeaturesSchema = Static<typeof ValidateArchiveFeaturesSchemaSchema>

export const ValidateFeatureSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'The feature name to validate.', examples: ['my-feature-3'] }),
    projectId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The id of the project that the feature flag will belong to. If the target project has a feature naming pattern defined, the name will be validated against that pattern.',
          examples: ['project-y'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'validateFeatureSchema', description: "Data used to validate a feature flag's name." },
)

export type ValidateFeatureSchema = Static<typeof ValidateFeatureSchemaSchema>

export const ValidatePasswordSchemaSchema = Type.Object(
  { password: Type.String({ description: 'The password to validate', examples: ['hunter2'] }) },
  {
    ref: 'validatePasswordSchema',
    additionalProperties: false,
    description:
      'Used to validate passwords obeying [Unleash password guidelines](https://docs.getunleash.io/using-unleash/deploy/configuring-unleash#securing-unleash)',
  },
)

export type ValidatePasswordSchema = Static<typeof ValidatePasswordSchemaSchema>

export const ValidateTagTypeSchemaSchema = Type.Object(
  {
    valid: Type.Boolean({ description: 'Whether or not the tag type is valid.', examples: [true] }),
    tagType: TagTypeSchemaSchema,
  },
  { ref: 'validateTagTypeSchema', description: 'The result of validating a tag type.' },
)

export type ValidateTagTypeSchema = Static<typeof ValidateTagTypeSchemaSchema>

export const ValidatedEdgeTokensSchemaSchema = Type.Object(
  {
    tokens: Type.Array(EdgeTokenSchemaSchema, {
      description:
        'The list of Unleash token objects. Each object contains the token itself and some additional metadata.',
    }),
  },
  {
    ref: 'validatedEdgeTokensSchema',
    additionalProperties: false,
    description: 'A object containing a list of valid Unleash tokens.',
  },
)

export type ValidatedEdgeTokensSchema = Static<typeof ValidatedEdgeTokensSchemaSchema>

export const VariantsSchemaSchema = Type.Array(VariantSchemaSchema, {
  ref: 'variantsSchema',
  description: 'A list of variants',
})

export type VariantsSchema = Static<typeof VariantsSchemaSchema>

export const ActionableChangeRequestsSchemaSchema = Type.Object(
  {
    total: Type.Integer({
      minimum: 0,
      description: 'The number of actionable change requests in the project.',
    }),
  },
  {
    ref: 'actionableChangeRequestsSchema',
    description: 'Data related to actionable change requests in a project.',
  },
)

export type ActionableChangeRequestsSchema = Static<typeof ActionableChangeRequestsSchemaSchema>

export const AdminPermissionSchemaSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this permission', examples: [3] }),
    name: Type.String({ description: 'The name of this permission', examples: ['UPDATE_FEATURE'] }),
    displayName: Type.String({
      description: 'The name to display in listings of permissions',
      examples: ['Update feature flags'],
    }),
    type: Type.String({
      description:
        'What level this permission applies to. Either root, project or the name of the environment it applies to',
      examples: ['project'],
    }),
    environment: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Which environment this permission applies to',
          examples: ['development'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'adminPermissionSchema',
    additionalProperties: false,
    description: 'Describes a single permission',
  },
)

export type AdminPermissionSchema = Static<typeof AdminPermissionSchemaSchema>

export const AdminPermissionsSchemaSchema = Type.Object(
  {
    permissions: Type.Object(
      {
        root: Type.Optional(
          Type.Array(AdminPermissionSchemaSchema, {
            description:
              'Permissions available at the root level, i.e. not connected to any specific project or environment',
          }),
        ),
        project: Type.Array(AdminPermissionSchemaSchema, {
          description: 'Permissions available at the project level',
        }),
        environments: Type.Array(
          Type.Object(
            {
              name: Type.String({
                description: 'The name of the environment',
                examples: ['development'],
              }),
              permissions: Type.Array(AdminPermissionSchemaSchema, {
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
    version: Type.Union([Type.Literal(1), Type.Literal(2)], {
      description:
        'The api version of this response. A natural increasing number. Only increases if format changes',
      examples: [1],
    }),
  },
  {
    ref: 'adminPermissionsSchema',
    additionalProperties: false,
    description: 'What kind of permissions are available',
  },
)

export type AdminPermissionsSchema = Static<typeof AdminPermissionsSchemaSchema>

export const ChangeProjectSchemaSchema = Type.Object(
  {
    newProjectId: Type.String({
      description: 'The project to move the feature flag to.',
      examples: ['newProject'],
    }),
  },
  { ref: 'changeProjectSchema', description: 'Data required to move a feature flag to a project.' },
)

export type ChangeProjectSchema = Static<typeof ChangeProjectSchemaSchema>

export const CloneEnvironmentSchemaSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the new cloned environment, this cannot be changed later',
      examples: ['development'],
    }),
    type: Type.String({
      description: 'Updates the type of environment (i.e. development or production).',
      examples: ['development'],
    }),
    projects: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of projects that should be included in the cloned environment.',
      }),
    ),
    clonePermissions: Type.Optional(
      Type.Boolean({
        description:
          'Copies the RBAC permissions from the source environment if true. Defaults to true',
      }),
    ),
  },
  { ref: 'cloneEnvironmentSchema', description: 'Data used to clone an environment.' },
)

export type CloneEnvironmentSchema = Static<typeof CloneEnvironmentSchemaSchema>

export const CreateEnvironmentSchemaSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^[a-zA-Z0-9~_.-]+$',
      description:
        'The name of the environment. Must be a URL-friendly string according to [RFC 3968, section 2.3](https://www.rfc-editor.org/rfc/rfc3986#section-2.3)',
    }),
    type: Type.String({
      minLength: 1,
      description:
        'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types) you would like to create. Unleash officially recognizes the following values:\n- `development`\n- `test`\n- `preproduction`\n- `production`\n\nIf you pass a string that is not one of the recognized values, Unleash will accept it, but it will carry no special semantics.',
    }),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Newly created environments are enabled by default. Set this property to `false` to create the environment in a disabled state.',
      }),
    ),
    sortOrder: Type.Optional(
      Type.Integer({
        description:
          'Defines where in the list of environments to place this environment. The list uses an ascending sort, so lower numbers are shown first. You can change this value later.',
      }),
    ),
    requiredApprovals: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'Experimental field. The number of approvals required before a change request can be applied in this environment.',
          examples: [3],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'createEnvironmentSchema',
    description:
      'Data required to create a new [environment](https://docs.getunleash.io/concepts/environments)',
  },
)

export type CreateEnvironmentSchema = Static<typeof CreateEnvironmentSchemaSchema>

export const CreateProjectSchemaSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '[A-Za-z0-9_~.-]*',
        description:
          "The project's identifier. If this property is not present or is an empty string, Unleash will generate the project id automatically. This property is deprecated.",
        examples: ['pet-shop'],
        deprecated: true,
      }),
    ),
    name: Type.String({
      pattern: '^(?!\\s*$).+',
      description:
        "The project's name. The name must contain at least one non-whitespace character.",
      examples: ['Pet shop'],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: "The project's description.",
          examples: ['This project contains features related to the new pet shop.'],
        }),
        Type.Null(),
      ]),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('open'), Type.Literal('protected'), Type.Literal('private')], {
        description: 'A mode of the project affecting what actions are possible in this project',
        examples: ['open'],
        default: 'open',
      }),
    ),
    defaultStickiness: Type.Optional(
      Type.String({
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        examples: ['userId'],
        default: 'default',
      }),
    ),
    environments: Type.Optional(
      Type.Array(Type.String({ examples: ['production'] }), {
        description:
          'A list of environments that should be enabled for this project. If this property is missing, Unleash will default to enabling all non-deprecated environments for the project. An empty list will result in no environment enabled for the project.',
        examples: [['production', 'development']],
      }),
    ),
    changeRequestEnvironments: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.String({
            description: 'The name of the environment to configure change requests for.',
            examples: ['production'],
          }),
          requiredApprovals: Type.Optional(
            Type.Integer({
              description:
                'The number of approvals required for a change request to be fully approved and ready to applied in this environment. If no value is provided, it will be set to the default number, which is 1. Values will be clamped to between 1 and 10 inclusive.',
              examples: [3],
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
    ref: 'createProjectSchema',
    description:
      'Data used to create a new [project](https://docs.getunleash.io/concepts/projects).',
  },
)

export type CreateProjectSchema = Static<typeof CreateProjectSchemaSchema>

export const CreateRoleWithPermissionsSchemaSchema = Type.Union(
  [
    Type.Object({
      name: Type.String({
        description: 'The name of the custom role',
        examples: ['external-contributors'],
      }),
      description: Type.Optional(
        Type.String({
          description:
            "A more detailed description of the custom role and what use it's intended for",
          examples: [
            'Users with external-contributors role have limited access to most features in Unleash',
          ],
        }),
      ),
      type: Type.Optional(
        Type.Union([Type.Literal('root-custom'), Type.Literal('custom')], {
          description:
            '[Custom root roles](https://docs.getunleash.io/concepts/rbac#custom-root-roles) (type=root-custom) are root roles with a custom set of permissions. [Custom project roles](https://docs.getunleash.io/concepts/rbac#custom-project-roles) (type=custom) contain a specific set of permissions for project resources.',
          examples: ['root-custom'],
        }),
      ),
      permissions: Type.Optional(
        Type.Array(
          Type.Object({
            name: Type.String({
              description: 'The name of the permission',
              examples: ['CREATE_PROJECT'],
            }),
            environment: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The environments of the permission if the permission is environment specific',
                  examples: ['development'],
                }),
                Type.Null(),
              ]),
            ),
          }),
          { description: 'A list of permissions assigned to this role' },
        ),
      ),
    }),
    Type.Object({
      name: Type.String({
        description: 'The name of the custom role',
        examples: ['external-contributors'],
      }),
      description: Type.Optional(
        Type.String({
          description:
            "A more detailed description of the custom role and what use it's intended for",
          examples: [
            'Users with external-contributors role have limited access to most features in Unleash',
          ],
        }),
      ),
      type: Type.Optional(
        Type.Literal('custom', {
          description:
            '[Custom project roles](https://docs.getunleash.io/concepts/rbac#custom-project-roles) contain a specific set of permissions for project resources.',
          examples: ['custom'],
        }),
      ),
      permissions: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Number({ description: 'The id of the permission', examples: [2] }),
            name: Type.Optional(
              Type.String({
                description: 'The name of the permission',
                examples: ['CREATE_PROJECT'],
              }),
            ),
            environment: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The environments of the permission if the permission is environment specific',
                  examples: ['development'],
                }),
                Type.Null(),
              ]),
            ),
          }),
          { description: 'A list of permissions assigned to this role' },
        ),
      ),
    }),
  ],
  {
    ref: 'createRoleWithPermissionsSchema',
    description:
      'A write model for the custom role and permissions to allow Unleash to decide what actions a role holder is allowed to perform',
  },
)

export type CreateRoleWithPermissionsSchema = Static<typeof CreateRoleWithPermissionsSchemaSchema>

export const InvoicesSchemaSchema = Type.Array(
  Type.Object(
    {
      amountFormatted: Type.String({
        description: 'A formatted representation of the amount due.',
        examples: ['€ 123.00'],
      }),
      paid: Type.Boolean({
        description: '`true` if the invoice has been paid, `false` if it has not.',
        examples: [true],
      }),
      status: Type.String({
        description: 'The current status of the invoice',
        examples: ['pending'],
      }),
      dueDate: Type.Optional(
        Type.String({ description: 'When the invoice is due', examples: ['2018-11-13'] }),
      ),
      invoiceURL: Type.String({
        format: 'uri',
        description: 'A URL pointing to where the invoice can be found.',
        examples: ['https://invoice.url'],
      }),
      invoicePDF: Type.String({
        format: 'uri',
        description: 'A link to a PDF-version of the invoice.',
        examples: ['https://invoice.url/pdf'],
      }),
    },
    { additionalProperties: false, description: 'Data describing an invoice' },
  ),
  { ref: 'invoicesSchema', description: 'A list of invoices' },
)

export type InvoicesSchema = Static<typeof InvoicesSchemaSchema>

export const OidcSettingsSchemaSchema = Type.Union(
  [
    Type.Object({
      enabled: Type.Literal(true, {
        description: 'Whether to enable or disable OpenID Connect for this instance',
        examples: [true],
      }),
      discoverUrl: Type.Optional(
        Type.String({
          format: 'uri',
          description:
            'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
          examples: ['https://myoidchost.azure.com/.well-known/openid-configuration'],
        }),
      ),
      clientId: Type.String({
        description: 'The OIDC client ID of this application.',
        examples: ['FB87266D-CDDB-4BCF-BB1F-8392FD0EDC1B'],
      }),
      secret: Type.String({
        description: 'Shared secret from OpenID server. Used to authenticate login requests',
        examples: ['qjcVfeFjEfoYAF3AEsX2IMUWYuUzAbXO'],
      }),
      autoCreate: Type.Optional(
        Type.Boolean({
          description: 'Auto create users based on email addresses from login tokens',
        }),
      ),
      enableSingleSignOut: Type.Optional(
        Type.Boolean({
          description:
            'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
        }),
      ),
      defaultRootRole: Type.Optional(
        Type.Union([Type.Literal('Viewer'), Type.Literal('Editor'), Type.Literal('Admin')], {
          description:
            '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
        }),
      ),
      defaultRootRoleId: Type.Optional(
        Type.Number({
          description:
            'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
          examples: [2],
        }),
      ),
      emailDomains: Type.Optional(
        Type.String({
          description:
            'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
          examples: ['getunleash.io,getunleash.ai'],
        }),
      ),
      acrValues: Type.Optional(
        Type.String({
          description:
            'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
          examples: ['urn:okta:loa:2fa:any phr'],
        }),
      ),
      idTokenSigningAlgorithm: Type.Optional(
        Type.Union([Type.Literal('RS256'), Type.Literal('RS384'), Type.Literal('RS512')], {
          description:
            'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
          examples: ['RS256'],
        }),
      ),
      enableGroupSyncing: Type.Optional(
        Type.Boolean({
          description:
            'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
          examples: [false],
        }),
      ),
      groupJsonPath: Type.Optional(
        Type.String({
          description:
            'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
          examples: ['groups'],
        }),
      ),
      addGroupsScope: Type.Optional(
        Type.Boolean({
          description:
            "When enabled Unleash will also request the 'groups' scope as part of the login request.",
          examples: [false],
        }),
      ),
      enablePkce: Type.Optional(
        Type.Boolean({
          description:
            'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
          examples: [false],
        }),
      ),
      extraScopes: Type.Optional(
        Type.String({
          description:
            'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
          examples: ['custom_scope1 custom_scope2'],
        }),
      ),
    }),
    Type.Object({
      enabled: Type.Optional(
        Type.Literal(false, {
          description: 'Whether to enable or disable OpenID Connect for this instance',
          examples: [false],
        }),
      ),
      discoverUrl: Type.Optional(
        Type.String({
          format: 'uri',
          description:
            'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
          examples: ['https://myoidchost.azure.com/.well-known/openid-configuration'],
        }),
      ),
      clientId: Type.Optional(
        Type.String({
          description: 'The OIDC client ID of this application.',
          examples: ['FB87266D-CDDB-4BCF-BB1F-8392FD0EDC1B'],
        }),
      ),
      secret: Type.Optional(
        Type.String({
          description: 'Shared secret from OpenID server. Used to authenticate login requests',
          examples: ['qjcVfeFjEfoYAF3AEsX2IMUWYuUzAbXO'],
        }),
      ),
      autoCreate: Type.Optional(
        Type.Boolean({
          description: 'Auto create users based on email addresses from login tokens',
        }),
      ),
      enableSingleSignOut: Type.Optional(
        Type.Boolean({
          description:
            'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
        }),
      ),
      defaultRootRole: Type.Optional(
        Type.Union([Type.Literal('Viewer'), Type.Literal('Editor'), Type.Literal('Admin')], {
          description:
            '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
        }),
      ),
      defaultRootRoleId: Type.Optional(
        Type.Number({
          description:
            'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
          examples: [2],
        }),
      ),
      emailDomains: Type.Optional(
        Type.String({
          description:
            'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
          examples: ['getunleash.io,getunleash.ai'],
        }),
      ),
      acrValues: Type.Optional(
        Type.String({
          description:
            'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
          examples: ['urn:okta:loa:2fa:any phr'],
        }),
      ),
      idTokenSigningAlgorithm: Type.Optional(
        Type.Union([Type.Literal('RS256'), Type.Literal('RS384'), Type.Literal('RS512')], {
          description:
            'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
          examples: ['RS256'],
        }),
      ),
      enableGroupSyncing: Type.Optional(
        Type.Boolean({
          description:
            'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
          examples: [false],
        }),
      ),
      groupJsonPath: Type.Optional(
        Type.String({
          description:
            'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
          examples: ['groups'],
        }),
      ),
      addGroupsScope: Type.Optional(
        Type.Boolean({
          description:
            "When enabled Unleash will also request the 'groups' scope as part of the login request.",
          examples: [false],
        }),
      ),
      enablePkce: Type.Optional(
        Type.Boolean({
          description:
            'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
          examples: [false],
        }),
      ),
      extraScopes: Type.Optional(
        Type.String({
          description:
            'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
          examples: ['custom_scope1 custom_scope2'],
        }),
      ),
    }),
  ],
  {
    ref: 'oidcSettingsSchema',
    description: 'Settings for configuring OpenID Connect as a login provider for Unleash',
  },
)

export type OidcSettingsSchema = Static<typeof OidcSettingsSchemaSchema>

export const PasswordAuthSchemaSchema = Type.Object(
  {
    disabled: Type.Optional(
      Type.Boolean({
        description: 'Is username/password authentication disabled',
        examples: [false],
      }),
    ),
  },
  {
    ref: 'passwordAuthSchema',
    description: 'Does the server allow username/password authentication',
  },
)

export type PasswordAuthSchema = Static<typeof PasswordAuthSchemaSchema>

export const UserWithProjectRoleSchemaSchema = Type.Object(
  {
    isAPI: Type.Optional(
      Type.Boolean({
        description:
          'Whether this user is authenticated through Unleash tokens or logged in with a session',
        examples: [false],
        deprecated: true,
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the user', examples: ['Hunter Burgan'] }),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({ description: "The user's email address", examples: ['hunter@hunter.com'] }),
        Type.Null(),
      ]),
    ),
    id: Type.Integer({
      minimum: 0,
      description: "The user's ID in the Unleash system",
      examples: [1],
    }),
    imageUrl: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', description: "A URL pointing to the user's image." }),
        Type.Null(),
      ]),
    ),
    addedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this user was added to the project',
        examples: ['2023-08-01T14:35:16Z'],
      }),
    ),
    roleId: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The ID of the role this user has in the given project',
        examples: [5],
      }),
    ),
    roles: Type.Optional(
      Type.Array(Type.Integer({ minimum: 0, examples: [5] }), {
        description: 'A list of roles this user has in the given project',
      }),
    ),
  },
  {
    ref: 'userWithProjectRoleSchema',
    description: 'Data about a user including their project role',
  },
)

export type UserWithProjectRoleSchema = Static<typeof UserWithProjectRoleSchemaSchema>

export const ProjectUsersSchemaSchema = Type.Object(
  {
    users: Type.Array(UserWithProjectRoleSchemaSchema, {
      description: 'A list of users with access to this project and their role within it.',
    }),
    roles: Type.Array(RoleSchemaSchema, {
      description: 'A list of roles that are available for this project',
    }),
  },
  {
    ref: 'projectUsersSchema',
    additionalProperties: false,
    description: 'An overview of users and available roles within a project.',
    deprecated: true,
  },
)

export type ProjectUsersSchema = Static<typeof ProjectUsersSchemaSchema>

export const ProjectAccessConfigurationSchemaSchema = Type.Object(
  {
    roles: Type.Array(
      Type.Object({
        id: Type.Optional(
          Type.Integer({ minimum: 1, description: 'The id of the role.', examples: [1] }),
        ),
        groups: Type.Optional(
          Type.Array(Type.Integer(), {
            description: 'A list of group ids that will be assigned this role',
            examples: [[1, 2, 3]],
          }),
        ),
        users: Type.Optional(
          Type.Array(Type.Integer(), {
            description: 'A list of user ids that will be assigned this role',
            examples: [[1, 2, 3]],
          }),
        ),
      }),
      { description: 'A list of roles that are available within this project.' },
    ),
  },
  {
    ref: 'projectAccessConfigurationSchema',
    additionalProperties: false,
    description:
      'An object describing roles for a project and what users and groups are part of that role.',
  },
)

export type ProjectAccessConfigurationSchema = Static<typeof ProjectAccessConfigurationSchemaSchema>

export const GroupWithProjectRoleSchemaSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the group', examples: ['DX team'] }),
    ),
    id: Type.Integer({
      minimum: 0,
      description: "The group's ID in the Unleash system",
      examples: [1],
    }),
    addedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this group was added to the project',
        examples: ['2023-08-01T14:35:16Z'],
      }),
    ),
    roleId: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'The ID of the role this group has in the given project',
        examples: [5],
      }),
    ),
    roles: Type.Optional(
      Type.Array(Type.Integer({ minimum: 0, examples: [5] }), {
        description: 'A list of roles this user has in the given project',
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A custom description of the group',
          examples: ['Current members of the DX squad'],
        }),
        Type.Null(),
      ]),
    ),
    mappingsSSO: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of SSO groups that should map to this Unleash group',
        examples: [['SSOGroup1', 'SSOGroup2']],
      }),
    ),
    rootRole: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    createdBy: Type.Optional(
      Type.Union([
        Type.String({ description: 'A user who created this group', examples: ['admin'] }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When was this group created',
          examples: ['2023-06-30T11:41:00.123Z'],
        }),
        Type.Null(),
      ]),
    ),
    users: Type.Optional(
      Type.Array(GroupUserModelSchemaSchema, {
        description: 'A list of users belonging to this group',
      }),
    ),
    scimId: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The SCIM ID of the group, only present if managed by SCIM',
          examples: ['01HTMEXAMPLESCIMID7SWWGHN7'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'groupWithProjectRoleSchema',
    additionalProperties: false,
    description: 'Data about a group including their project role',
  },
)

export type GroupWithProjectRoleSchema = Static<typeof GroupWithProjectRoleSchemaSchema>

export const ProjectAccessSchemaSchema = Type.Object(
  {
    groups: Type.Array(GroupWithProjectRoleSchemaSchema, {
      description: 'A list of groups that have access to this project',
    }),
    users: Type.Array(UserWithProjectRoleSchemaSchema, {
      description: 'A list of users and their roles within this project',
    }),
    roles: Type.Array(RoleSchemaSchema, {
      description: 'A list of roles that are available within this project.',
    }),
  },
  {
    ref: 'projectAccessSchema',
    additionalProperties: false,
    description: 'An object describing access permissions for a given project.',
  },
)

export type ProjectAccessSchema = Static<typeof ProjectAccessSchemaSchema>

export const ProjectAddAccessSchemaSchema = Type.Object(
  {
    roles: Type.Array(Type.Integer({ minimum: 0, description: 'A role ID', examples: [5] }), {
      description: 'A list of role IDs',
    }),
    groups: Type.Array(Type.Integer({ minimum: 0, description: 'A group ID', examples: [5] }), {
      description: 'A list of group IDs',
    }),
    users: Type.Array(Type.Integer({ minimum: 0, description: 'A user ID', examples: [5] }), {
      description: 'A list of user IDs',
    }),
  },
  {
    ref: 'projectAddAccessSchema',
    description:
      'An object containing a collection of roles, a collection of groups and a collection of users.',
  },
)

export type ProjectAddAccessSchema = Static<typeof ProjectAddAccessSchemaSchema>

export const ProjectCreatedSchemaSchema = Type.Object(
  {
    id: Type.String({
      pattern: '[A-Za-z0-9_~.-]+',
      description: "The project's identifier.",
      examples: ['pet-shop'],
    }),
    name: Type.String({ minLength: 1, description: "The project's name.", examples: ['Pet shop'] }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: "The project's description.",
          examples: ['This project contains features related to the new pet shop.'],
        }),
        Type.Null(),
      ]),
    ),
    featureLimit: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'A limit on the number of features allowed in the project. `null` if no limit.',
          examples: [100],
        }),
        Type.Null(),
      ]),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('open'), Type.Literal('protected'), Type.Literal('private')], {
        description: 'A mode of the project affecting what actions are possible in this project',
        examples: ['open'],
      }),
    ),
    defaultStickiness: Type.Optional(
      Type.String({
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        examples: ['userId'],
      }),
    ),
    environments: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The environments enabled for the project.',
        examples: [['production', 'staging']],
      }),
    ),
    changeRequestEnvironments: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.String({
            description:
              'The name of the environment this change request configuration applies to.',
            examples: ['production'],
          }),
          requiredApprovals: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'The number of approvals required for a change request to be fully approved and ready to applied in this environment. If no value is provided, it will be set to the default number, which is 1. The value must be greater than or equal to 1.',
              examples: [3],
              default: 1,
            }),
          ),
        }),
        { description: 'The list of environments that have change requests enabled.' },
      ),
    ),
  },
  {
    ref: 'projectCreatedSchema',
    additionalProperties: false,
    description: 'Details about the newly created project.',
  },
)

export type ProjectCreatedSchema = Static<typeof ProjectCreatedSchemaSchema>

export const ProjectRoleSchemaSchema = Type.Object(
  {
    project: Type.String({
      description: 'The id of the project user and group count are counted for.',
      examples: ['project-a'],
    }),
    role: Type.Optional(
      Type.Integer({
        description: 'Id of the role the user and group count are counted for.',
        examples: [3],
      }),
    ),
    userCount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Number of users mapped to this project.',
        examples: [1],
      }),
    ),
    serviceAccountCount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Number of service accounts mapped to this project.',
        examples: [1],
      }),
    ),
    groupCount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description: 'Number of groups mapped to this project.',
        examples: [1],
      }),
    ),
  },
  {
    ref: 'projectRoleSchema',
    additionalProperties: false,
    description:
      'An overview of how many users and groups are mapped to the specified project with the specified role.',
  },
)

export type ProjectRoleSchema = Static<typeof ProjectRoleSchemaSchema>

export const ProjectRoleUsageSchemaSchema = Type.Object(
  {
    projects: Type.Optional(
      Type.Array(ProjectRoleSchemaSchema, {
        description:
          'A collection of projects with counts of users and groups mapped to them with specified roles.',
      }),
    ),
  },
  {
    ref: 'projectRoleUsageSchema',
    additionalProperties: false,
    description:
      'A collection of projects with counts of users and groups mapped to them with specified roles.',
  },
)

export type ProjectRoleUsageSchema = Static<typeof ProjectRoleUsageSchemaSchema>

export const RoleWithPermissionsSchemaSchema = Type.Object(
  {
    id: Type.Number({ description: 'The role id', examples: [9] }),
    type: Type.String({
      description:
        'A role can either be a global `root` role, or a `project` role or a `custom` project role or a custom global `root-custom` role',
      examples: ['root'],
    }),
    name: Type.String({ description: 'The name of the role', examples: ['Editor'] }),
    description: Type.Optional(
      Type.String({
        description: "A more detailed description of the role and what use it's intended for",
        examples: [
          'Users with the editor role have access to most features in Unleash but can not manage users and roles in the global scope. Editors will be added as project owners when creating projects and get superuser rights within the context of these projects. Users with the editor role will also get access to most permissions on the default project by default.',
        ],
      }),
    ),
    permissions: Type.Array(AdminPermissionSchemaSchema, {
      description: 'A list of permissions assigned to this role',
    }),
  },
  {
    ref: 'roleWithPermissionsSchema',
    additionalProperties: false,
    description:
      'A read model for the role and permissions to allow Unleash to decide what actions a role holder is allowed to perform',
  },
)

export type RoleWithPermissionsSchema = Static<typeof RoleWithPermissionsSchemaSchema>

export const RoleWithVersionSchemaSchema = Type.Object(
  {
    version: Type.Integer({ minimum: 1, description: 'The version of this schema', examples: [1] }),
    roles: RoleSchemaSchema,
  },
  {
    ref: 'roleWithVersionSchema',
    additionalProperties: false,
    description: 'A single user role received after creation or update of a role',
  },
)

export type RoleWithVersionSchema = Static<typeof RoleWithVersionSchemaSchema>

export const RolesWithVersionSchemaSchema = Type.Object(
  {
    version: Type.Integer({ minimum: 1, description: 'The version of this schema', examples: [1] }),
    roles: Type.Array(RoleSchemaSchema, { description: 'A list of roles' }),
  },
  {
    ref: 'rolesWithVersionSchema',
    additionalProperties: false,
    description: 'A collection of user roles',
  },
)

export type RolesWithVersionSchema = Static<typeof RolesWithVersionSchemaSchema>

export const SamlSettingsSchemaSchema = Type.Union(
  [
    Type.Object({
      enabled: Type.Optional(
        Type.Literal(true, {
          description: 'Whether to enable or disable SAML 2.0 for this instance',
          examples: [true],
        }),
      ),
      entityId: Type.String({
        description: 'The SAML 2.0 entity ID',
        examples: ['http://localhost:8080/auth/realms/master'],
      }),
      signOnUrl: Type.String({
        description: 'Which URL to use for Single Sign On',
        examples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
      }),
      certificate: Type.String({
        description: 'The X509 certificate used to validate requests',
        examples: [
          'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
        ],
      }),
      signOutUrl: Type.Optional(
        Type.String({
          description: 'Which URL to use for Single Sign Out',
          examples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
        }),
      ),
      spCertificate: Type.Optional(
        Type.String({
          description: 'Signing certificate for sign out requests',
          examples: [
            'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
          ],
        }),
      ),
      autoCreate: Type.Optional(
        Type.Boolean({
          description:
            'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
          examples: [true],
        }),
      ),
      emailDomains: Type.Optional(
        Type.String({
          description:
            'A comma separated list of email domains that Unleash will auto create user accounts for.',
          examples: ['getunleash.io,unleash-hosted.com'],
        }),
      ),
      defaultRootRole: Type.Optional(
        Type.Union([Type.Literal('Viewer'), Type.Literal('Editor'), Type.Literal('Admin')], {
          description: 'Assign this root role to auto created users',
          examples: ['Editor'],
        }),
      ),
      defaultRootRoleId: Type.Optional(
        Type.Number({
          description:
            'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
          examples: [2],
        }),
      ),
      enableGroupSyncing: Type.Optional(
        Type.Boolean({
          description:
            'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
          examples: [false],
        }),
      ),
      groupJsonPath: Type.Optional(
        Type.String({
          description:
            'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
          examples: ['groups'],
        }),
      ),
    }),
    Type.Object({
      enabled: Type.Optional(
        Type.Literal(false, {
          description: 'Whether to enable or disable SAML 2.0 for this instance',
          examples: [false],
        }),
      ),
      entityId: Type.Optional(
        Type.String({
          description: 'The SAML 2.0 entity ID',
          examples: ['http://localhost:8080/auth/realms/master'],
        }),
      ),
      signOnUrl: Type.Optional(
        Type.String({
          description: 'Which URL to use for Single Sign On',
          examples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
        }),
      ),
      certificate: Type.Optional(
        Type.String({
          description: 'The X509 certificate used to validate requests',
          examples: [
            'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
          ],
        }),
      ),
      signOutUrl: Type.Optional(
        Type.String({
          description: 'Which URL to use for Single Sign Out',
          examples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
        }),
      ),
      spCertificate: Type.Optional(
        Type.String({
          description: 'Signing certificate for sign out requests',
          examples: [
            'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
          ],
        }),
      ),
      autoCreate: Type.Optional(
        Type.Boolean({
          description:
            'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
          examples: [true],
        }),
      ),
      emailDomains: Type.Optional(
        Type.String({
          description:
            'A comma separated list of email domains that Unleash will auto create user accounts for.',
          examples: ['getunleash.io,unleash-hosted.com'],
        }),
      ),
      defaultRootRole: Type.Optional(
        Type.Union([Type.Literal('Viewer'), Type.Literal('Editor'), Type.Literal('Admin')], {
          description: 'Assign this root role to auto created users',
          examples: ['Editor'],
        }),
      ),
      defaultRootRoleId: Type.Optional(
        Type.Number({
          description:
            'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
          examples: [2],
        }),
      ),
      enableGroupSyncing: Type.Optional(
        Type.Boolean({
          description:
            'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
          examples: [false],
        }),
      ),
      groupJsonPath: Type.Optional(
        Type.String({
          description:
            'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
          examples: ['groups'],
        }),
      ),
    }),
  ],
  { ref: 'samlSettingsSchema', description: 'Settings used to authenticate via SAML' },
)

export type SamlSettingsSchema = Static<typeof SamlSettingsSchemaSchema>

export const UpdateMilestoneStrategySchemaSchema = Type.Object(
  {
    sortOrder: Type.Optional(
      Type.Number({
        description: 'The order of the strategy in the list in feature environment configuration',
      }),
    ),
    constraints: Type.Optional(
      Type.Array(ConstraintSchemaSchema, {
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      }),
    ),
    title: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A descriptive title for the strategy',
          examples: ['Gradual Rollout 25-Prod'],
        }),
        Type.Null(),
      ]),
    ),
    disabled: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'A toggle to disable the strategy. defaults to true. Disabled strategies are not evaluated or returned to the SDKs',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    variants: Type.Optional(
      Type.Array(StrategyVariantSchemaSchema, { description: 'Strategy level variants' }),
    ),
    segments: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'A list of segment ids attached to the strategy',
        examples: [[1, 2]],
      }),
    ),
    parameters: Type.Optional(ParametersSchemaSchema),
  },
  {
    ref: 'updateMilestoneStrategySchema',
    description: 'Update a milestone strategy configuration for a feature flag',
  },
)

export type UpdateMilestoneStrategySchema = Static<typeof UpdateMilestoneStrategySchemaSchema>

export const CreateSafeguardSchemaSchema = Type.Object(
  {
    impactMetric: Type.Object(
      {
        metricName: Type.String({
          description:
            'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
          examples: ['unleash_counter_feature_toggle_usage_total'],
        }),
        timeRange: Type.Union(
          [Type.Literal('hour'), Type.Literal('day'), Type.Literal('week'), Type.Literal('month')],
          { description: 'The time range for the metric data.', examples: ['day'] },
        ),
        aggregationMode: Type.Union(
          [
            Type.Literal('rps'),
            Type.Literal('count'),
            Type.Literal('avg'),
            Type.Literal('sum'),
            Type.Literal('p95'),
            Type.Literal('p99'),
            Type.Literal('p50'),
          ],
          { description: 'The aggregation mode for the metric data.', examples: ['rps'] },
        ),
        labelSelectors: Type.Record(Type.String(), Type.Array(Type.String()), {
          description: 'The selected labels and their values for filtering the metric data.',
          examples: [{ environment: ['development'], project: ['default'] }],
        }),
        source: Type.Optional(
          Type.Union([Type.Literal('internal'), Type.Literal('external')], {
            description:
              'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
            examples: ['internal'],
          }),
        ),
      },
      { description: 'Metric configuration that should be evaluated for the safeguard.' },
    ),
    triggerCondition: SafeguardTriggerConditionSchemaSchema,
  },
  {
    ref: 'createSafeguardSchema',
    additionalProperties: false,
    description: 'Request body to create a safeguard with metric-based alert condition.',
  },
)

export type CreateSafeguardSchema = Static<typeof CreateSafeguardSchemaSchema>

export const ChangeRequestCreateSchemaSchema = Type.Union(
  [
    Type.Object({
      action: Type.Literal('updateSegment', { description: 'The name of this action.' }),
      payload: UpsertSegmentSchemaSchema,
    }),
    Type.Object({
      action: Type.Literal('deleteSegment', { description: 'The name of this action.' }),
      payload: Type.Object(
        { id: Type.Integer({ description: 'The ID of the segment to delete.', examples: [1] }) },
        { description: 'Required data to delete a segment.' },
      ),
    }),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('updateEnabled', { description: 'The name of this action.' }),
        payload: Type.Object({
          enabled: Type.Boolean({ description: 'The new state of the feature.', examples: [true] }),
          shouldActivateDisabledStrategies: Type.Optional(
            Type.Boolean({
              description:
                'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
              examples: [true],
            }),
          ),
        }),
      },
      { description: 'Update the enabled state for a feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('addStrategy', { description: 'The name of this action.' }),
        payload: CreateFeatureStrategySchemaSchema,
      },
      { description: 'Add a strategy to the feature' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('updateMilestoneStrategy', {
          description: 'The name of this action.',
        }),
        payload: UpdateMilestoneStrategySchemaSchema,
      },
      { description: 'Update a milestone strategy belonging to this feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('updateStrategy', { description: 'The name of this action.' }),
        payload: UpdateFeatureStrategySchemaSchema,
      },
      { description: 'Update a strategy belonging to this feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteStrategy', { description: 'The name of this action.' }),
        payload: Type.Object({
          id: Type.String({
            description: 'The ID of the strategy to update.',
            examples: ['0103487d-8788-4cda-af59-0a68642dbc5a'],
          }),
        }),
      },
      { description: 'Delete a strategy from this feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('archiveFeature', { description: 'The name of this action.' }),
      },
      { description: 'Archive a feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('patchVariant', { description: 'The name of this action.' }),
        payload: Type.Object({ variants: Type.Array(VariantSchemaSchema) }),
      },
      { description: 'Update variants for this feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('reorderStrategy', { description: 'The name of this action.' }),
        payload: SetStrategySortOrderSchemaSchema,
      },
      { description: 'Reorder strategies for this feature' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('addDependency', { description: 'The name of this action.' }),
        payload: CreateDependentFeatureSchemaSchema,
      },
      { description: 'Add a parent feature dependency.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteDependency', { description: 'The name of this action.' }),
      },
      { description: 'Remove a parent feature dependency or all dependencies if no payload.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('addReleasePlan', { description: 'The name of this action.' }),
        payload: ReleasePlanTemplateIdSchemaSchema,
      },
      { description: 'Add a release plan to this feature environment.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('startMilestone', { description: 'The name of this action.' }),
        payload: Type.Object(
          {
            milestoneId: Type.String({
              description: 'The ID of the milestone to start. This ID is an ulid',
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
            planId: Type.String({
              description: 'The ID of the release plan. This ID is an ulid',
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
          },
          { description: 'The ID of the release plan and which of its milestones to start.' },
        ),
      },
      { description: 'Start milestone of feature environment release plan.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteReleasePlan', { description: 'The name of this action.' }),
        payload: Type.Object(
          {
            planId: Type.String({
              description: 'The Id of the release plan. This id is an ulid',
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
          },
          { description: 'The Id of the release plan to remove.' },
        ),
      },
      { description: 'Remove a release plan from feature environment.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('changeMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          sourceMilestone: Type.String({
            description: 'The ID of the source milestone',
            examples: ['01K7NXD655W7R89659K58RE07A'],
          }),
          targetMilestone: Type.String({
            description: 'The ID of the target milestone',
            examples: ['11K7NXD655W7R89659K58RE07B'],
          }),
          transitionCondition: TransitionConditionSchemaSchema,
        }),
      },
      { description: 'Create or update milestone progression from one milestone to another.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          sourceMilestone: Type.String({
            description: 'The ID of the source milestone with progression to delete.',
            examples: ['01K7NXD655W7R89659K58RE07A'],
          }),
        }),
      },
      { description: 'Delete milestone progression.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('resumeMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          planId: Type.String({
            description: "The release plan's unique identifier (ULID format)",
            examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
          }),
        }),
      },
      { description: 'Resume paused milestone progressions for a release plan.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('changeReleasePlanSafeguard', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          planId: Type.String({
            description: 'The ID of the release plan. This ID is an ulid',
            examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
          }),
          safeguard: CreateSafeguardSchemaSchema,
        }),
      },
      { description: 'Create or update a safeguard for a release plan.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteReleasePlanSafeguard', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          planId: Type.String({
            description: 'The ID of the release plan. This ID is an ulid',
            examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
          }),
          safeguardId: Type.String({
            description: 'The ID of the safeguard to delete.',
            examples: ['01K7NXD655W7R89659K58RE07A'],
          }),
        }),
      },
      { description: 'Delete a safeguard from a release plan.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('changeFeatureEnvSafeguard', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({ safeguard: CreateSafeguardSchemaSchema }),
      },
      { description: 'Create or update a safeguard for a feature environment.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteFeatureEnvSafeguard', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          safeguardId: Type.String({
            description: 'The ID of the safeguard to delete.',
            examples: ['01K7NXD655W7R89659K58RE07A'],
          }),
        }),
      },
      { description: 'Delete a safeguard from a feature environment.' },
    ),
  ],
  {
    ref: 'changeRequestCreateSchema',
    description:
      'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single feature or segment change.',
  },
)

export type ChangeRequestCreateSchema = Static<typeof ChangeRequestCreateSchemaSchema>

export const ChangeRequestOneOrManyCreateSchemaSchema = Type.Union(
  [
    Type.Object({
      action: Type.Literal('updateSegment', { description: 'The name of this action.' }),
      payload: UpsertSegmentSchemaSchema,
    }),
    Type.Object({
      action: Type.Literal('deleteSegment', { description: 'The name of this action.' }),
      payload: Type.Object(
        { id: Type.Integer({ description: 'The ID of the segment to delete.', examples: [1] }) },
        { description: 'Required data to delete a segment.' },
      ),
    }),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('updateEnabled', { description: 'The name of this action.' }),
        payload: Type.Object({
          enabled: Type.Boolean({ description: 'The new state of the feature.', examples: [true] }),
          shouldActivateDisabledStrategies: Type.Optional(
            Type.Boolean({
              description:
                'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
              examples: [true],
            }),
          ),
        }),
      },
      { description: 'Update the enabled state for a feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('addStrategy', { description: 'The name of this action.' }),
        payload: CreateFeatureStrategySchemaSchema,
      },
      { description: 'Add a strategy to the feature' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('updateMilestoneStrategy', {
          description: 'The name of this action.',
        }),
        payload: UpdateMilestoneStrategySchemaSchema,
      },
      { description: 'Update a milestone strategy belonging to this feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('updateStrategy', { description: 'The name of this action.' }),
        payload: UpdateFeatureStrategySchemaSchema,
      },
      { description: 'Update a strategy belonging to this feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteStrategy', { description: 'The name of this action.' }),
        payload: Type.Object({
          id: Type.String({
            description: 'The ID of the strategy to update.',
            examples: ['0103487d-8788-4cda-af59-0a68642dbc5a'],
          }),
        }),
      },
      { description: 'Delete a strategy from this feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('archiveFeature', { description: 'The name of this action.' }),
      },
      { description: 'Archive a feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('patchVariant', { description: 'The name of this action.' }),
        payload: Type.Object({ variants: Type.Array(VariantSchemaSchema) }),
      },
      { description: 'Update variants for this feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('reorderStrategy', { description: 'The name of this action.' }),
        payload: SetStrategySortOrderSchemaSchema,
      },
      { description: 'Reorder strategies for this feature' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('addDependency', { description: 'The name of this action.' }),
        payload: CreateDependentFeatureSchemaSchema,
      },
      { description: 'Add a parent feature dependency.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteDependency', { description: 'The name of this action.' }),
      },
      { description: 'Remove a parent feature dependency or all dependencies if no payload.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('addReleasePlan', { description: 'The name of this action.' }),
        payload: ReleasePlanTemplateIdSchemaSchema,
      },
      { description: 'Add a release plan to this feature environment.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('startMilestone', { description: 'The name of this action.' }),
        payload: Type.Object(
          {
            milestoneId: Type.String({
              description: 'The ID of the milestone to start. This ID is an ulid',
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
            planId: Type.String({
              description: 'The ID of the release plan. This ID is an ulid',
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
          },
          { description: 'The ID of the release plan and which of its milestones to start.' },
        ),
      },
      { description: 'Start milestone of feature environment release plan.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteReleasePlan', { description: 'The name of this action.' }),
        payload: Type.Object(
          {
            planId: Type.String({
              description: 'The Id of the release plan. This id is an ulid',
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
          },
          { description: 'The Id of the release plan to remove.' },
        ),
      },
      { description: 'Remove a release plan from feature environment.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('changeMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          sourceMilestone: Type.String({
            description: 'The ID of the source milestone',
            examples: ['01K7NXD655W7R89659K58RE07A'],
          }),
          targetMilestone: Type.String({
            description: 'The ID of the target milestone',
            examples: ['11K7NXD655W7R89659K58RE07B'],
          }),
          transitionCondition: TransitionConditionSchemaSchema,
        }),
      },
      { description: 'Create or update milestone progression from one milestone to another.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          sourceMilestone: Type.String({
            description: 'The ID of the source milestone with progression to delete.',
            examples: ['01K7NXD655W7R89659K58RE07A'],
          }),
        }),
      },
      { description: 'Delete milestone progression.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('resumeMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          planId: Type.String({
            description: "The release plan's unique identifier (ULID format)",
            examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
          }),
        }),
      },
      { description: 'Resume paused milestone progressions for a release plan.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('changeReleasePlanSafeguard', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          planId: Type.String({
            description: 'The ID of the release plan. This ID is an ulid',
            examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
          }),
          safeguard: CreateSafeguardSchemaSchema,
        }),
      },
      { description: 'Create or update a safeguard for a release plan.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteReleasePlanSafeguard', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          planId: Type.String({
            description: 'The ID of the release plan. This ID is an ulid',
            examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
          }),
          safeguardId: Type.String({
            description: 'The ID of the safeguard to delete.',
            examples: ['01K7NXD655W7R89659K58RE07A'],
          }),
        }),
      },
      { description: 'Delete a safeguard from a release plan.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('changeFeatureEnvSafeguard', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({ safeguard: CreateSafeguardSchemaSchema }),
      },
      { description: 'Create or update a safeguard for a feature environment.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteFeatureEnvSafeguard', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          safeguardId: Type.String({
            description: 'The ID of the safeguard to delete.',
            examples: ['01K7NXD655W7R89659K58RE07A'],
          }),
        }),
      },
      { description: 'Delete a safeguard from a feature environment.' },
    ),
    Type.Array(ChangeRequestCreateSchemaSchema),
  ],
  {
    ref: 'changeRequestOneOrManyCreateSchema',
    description: 'Either a single change or a list of changes to create a change request from.',
  },
)

export type ChangeRequestOneOrManyCreateSchema = Static<
  typeof ChangeRequestOneOrManyCreateSchemaSchema
>

export const ChangeRequestChangeSchemaSchema = Type.Object(
  {
    id: Type.Number({ description: 'The ID of this change.', examples: [33] }),
    action: Type.String({
      description: 'The kind of action that the change contains information about.',
      examples: ['updateStrategy'],
    }),
    conflict: Type.Optional(
      Type.String({
        description:
          'A description of the conflict caused by this change. Only present if there are any conflicts.',
        examples: ['Strategy has been deleted'],
      }),
    ),
    payload: Type.Optional(
      Type.Union(
        [
          Type.String(),
          Type.Boolean(),
          Type.Object({}),
          Type.Number(),
          SetStrategySortOrderSchemaSchema,
        ],
        { description: 'The data required to perform this action.' },
      ),
    ),
    createdBy: Type.Optional(
      Type.Object(
        {
          username: Type.Optional(
            Type.Union([Type.String({ description: "The user's username." }), Type.Null()]),
          ),
          imageUrl: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uri',
                description: "The URL where the user's image can be found.",
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'The user who created this change.' },
      ),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this change was suggested',
        examples: ['2023-07-31T13:22:03+02:00'],
      }),
    ),
    scheduleConflicts: Type.Optional(
      Type.Object(
        {
          changeRequests: Type.Array(
            Type.Object({
              id: Type.Number({ description: 'The ID of the change request.' }),
              title: Type.Optional(
                Type.String({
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
    ref: 'changeRequestChangeSchema',
    additionalProperties: false,
    description:
      'A change request change, containing info about the type of change and the specific changes.',
  },
)

export type ChangeRequestChangeSchema = Static<typeof ChangeRequestChangeSchemaSchema>

export const ChangeRequestDefaultChangeSchemaSchema = Type.Object(
  {
    action: Type.String({ description: 'The kind of action this is.', examples: ['addStrategy'] }),
    payload: Type.Object(
      {},
      {
        description: 'The necessary data to perform this change.',
        examples: [
          {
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
        ],
      },
    ),
  },
  {
    ref: 'changeRequestDefaultChangeSchema',
    additionalProperties: false,
    description:
      'A description of a default change that will be applied with the change request to prevent invalid states.\n\nDefault changes are changes that are applied in addition to explicit user-specified changes when a change request is applied. Any default changes are applied in the background and are not a real part of the change request.',
  },
)

export type ChangeRequestDefaultChangeSchema = Static<typeof ChangeRequestDefaultChangeSchemaSchema>

export const ChangeRequestFeatureSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the feature', examples: ['my-feature'] }),
    conflict: Type.Optional(
      Type.String({
        description:
          'A string describing the conflicts related to this change. Only present if there are any conflicts on the feature level.',
        examples: ['Feature has been archived'],
      }),
    ),
    changes: Type.Array(ChangeRequestChangeSchemaSchema, {
      description:
        'List of changes inside change request. This list may be empty when listing all change requests for a project.',
    }),
    defaultChange: Type.Optional(ChangeRequestDefaultChangeSchemaSchema),
  },
  {
    ref: 'changeRequestFeatureSchema',
    additionalProperties: false,
    description: 'A feature and all its suggested changes.',
  },
)

export type ChangeRequestFeatureSchema = Static<typeof ChangeRequestFeatureSchemaSchema>

export const ChangeRequestCreateFeatureSchemaSchema = Type.Union(
  [
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('updateEnabled', { description: 'The name of this action.' }),
        payload: Type.Object({
          enabled: Type.Boolean({ description: 'The new state of the feature.', examples: [true] }),
          shouldActivateDisabledStrategies: Type.Optional(
            Type.Boolean({
              description:
                'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
              examples: [true],
            }),
          ),
        }),
      },
      { description: 'Update the enabled state for a feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('addStrategy', { description: 'The name of this action.' }),
        payload: CreateFeatureStrategySchemaSchema,
      },
      { description: 'Add a strategy to the feature' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('updateMilestoneStrategy', {
          description: 'The name of this action.',
        }),
        payload: UpdateMilestoneStrategySchemaSchema,
      },
      { description: 'Update a milestone strategy belonging to this feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('updateStrategy', { description: 'The name of this action.' }),
        payload: UpdateFeatureStrategySchemaSchema,
      },
      { description: 'Update a strategy belonging to this feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteStrategy', { description: 'The name of this action.' }),
        payload: Type.Object({
          id: Type.String({
            description: 'The ID of the strategy to update.',
            examples: ['0103487d-8788-4cda-af59-0a68642dbc5a'],
          }),
        }),
      },
      { description: 'Delete a strategy from this feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('archiveFeature', { description: 'The name of this action.' }),
      },
      { description: 'Archive a feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('patchVariant', { description: 'The name of this action.' }),
        payload: Type.Object({ variants: Type.Array(VariantSchemaSchema) }),
      },
      { description: 'Update variants for this feature.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('reorderStrategy', { description: 'The name of this action.' }),
        payload: SetStrategySortOrderSchemaSchema,
      },
      { description: 'Reorder strategies for this feature' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('addDependency', { description: 'The name of this action.' }),
        payload: CreateDependentFeatureSchemaSchema,
      },
      { description: 'Add a parent feature dependency.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteDependency', { description: 'The name of this action.' }),
      },
      { description: 'Remove a parent feature dependency or all dependencies if no payload.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('addReleasePlan', { description: 'The name of this action.' }),
        payload: ReleasePlanTemplateIdSchemaSchema,
      },
      { description: 'Add a release plan to this feature environment.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('startMilestone', { description: 'The name of this action.' }),
        payload: Type.Object(
          {
            milestoneId: Type.String({
              description: 'The ID of the milestone to start. This ID is an ulid',
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
            planId: Type.String({
              description: 'The ID of the release plan. This ID is an ulid',
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
          },
          { description: 'The ID of the release plan and which of its milestones to start.' },
        ),
      },
      { description: 'Start milestone of feature environment release plan.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteReleasePlan', { description: 'The name of this action.' }),
        payload: Type.Object(
          {
            planId: Type.String({
              description: 'The Id of the release plan. This id is an ulid',
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
          },
          { description: 'The Id of the release plan to remove.' },
        ),
      },
      { description: 'Remove a release plan from feature environment.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('changeMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          sourceMilestone: Type.String({
            description: 'The ID of the source milestone',
            examples: ['01K7NXD655W7R89659K58RE07A'],
          }),
          targetMilestone: Type.String({
            description: 'The ID of the target milestone',
            examples: ['11K7NXD655W7R89659K58RE07B'],
          }),
          transitionCondition: TransitionConditionSchemaSchema,
        }),
      },
      { description: 'Create or update milestone progression from one milestone to another.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          sourceMilestone: Type.String({
            description: 'The ID of the source milestone with progression to delete.',
            examples: ['01K7NXD655W7R89659K58RE07A'],
          }),
        }),
      },
      { description: 'Delete milestone progression.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('resumeMilestoneProgression', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          planId: Type.String({
            description: "The release plan's unique identifier (ULID format)",
            examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
          }),
        }),
      },
      { description: 'Resume paused milestone progressions for a release plan.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('changeReleasePlanSafeguard', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          planId: Type.String({
            description: 'The ID of the release plan. This ID is an ulid',
            examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
          }),
          safeguard: CreateSafeguardSchemaSchema,
        }),
      },
      { description: 'Create or update a safeguard for a release plan.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteReleasePlanSafeguard', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          planId: Type.String({
            description: 'The ID of the release plan. This ID is an ulid',
            examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
          }),
          safeguardId: Type.String({
            description: 'The ID of the safeguard to delete.',
            examples: ['01K7NXD655W7R89659K58RE07A'],
          }),
        }),
      },
      { description: 'Delete a safeguard from a release plan.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('changeFeatureEnvSafeguard', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({ safeguard: CreateSafeguardSchemaSchema }),
      },
      { description: 'Create or update a safeguard for a feature environment.' },
    ),
    Type.Object(
      {
        feature: Type.String({
          description: 'The name of the feature that this change applies to.',
          examples: ['my-best-feature'],
        }),
        action: Type.Literal('deleteFeatureEnvSafeguard', {
          description: 'The name of this action.',
        }),
        payload: Type.Object({
          safeguardId: Type.String({
            description: 'The ID of the safeguard to delete.',
            examples: ['01K7NXD655W7R89659K58RE07A'],
          }),
        }),
      },
      { description: 'Delete a safeguard from a feature environment.' },
    ),
  ],
  {
    ref: 'changeRequestCreateFeatureSchema',
    description:
      'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single feature change.',
  },
)

export type ChangeRequestCreateFeatureSchema = Static<typeof ChangeRequestCreateFeatureSchemaSchema>

export const ChangeRequestCreateSegmentSchemaSchema = Type.Union(
  [
    Type.Object({
      action: Type.Literal('updateSegment', { description: 'The name of this action.' }),
      payload: UpsertSegmentSchemaSchema,
    }),
    Type.Object({
      action: Type.Literal('deleteSegment', { description: 'The name of this action.' }),
      payload: Type.Object(
        { id: Type.Integer({ description: 'The ID of the segment to delete.', examples: [1] }) },
        { description: 'Required data to delete a segment.' },
      ),
    }),
  ],
  {
    ref: 'changeRequestCreateSegmentSchema',
    description:
      'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single segment change.',
  },
)

export type ChangeRequestCreateSegmentSchema = Static<typeof ChangeRequestCreateSegmentSchemaSchema>

export const ChangeRequestApprovalSchemaSchema = Type.Object(
  {
    createdBy: Type.Object(
      {
        id: Type.Optional(
          Type.Number({
            description: 'The ID of the user who gave this approval.',
            examples: [33],
          }),
        ),
        username: Type.Optional(
          Type.String({
            description: "The approving user's username.",
            examples: ['unleash-user'],
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            format: 'uri',
            description: "The URL where the user's image can be found.",
          }),
        ),
      },
      { description: 'Information about the user who gave this approval.' },
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'When the approval was given.',
      examples: ['2022-12-12T12:13:24.218Z'],
    }),
  },
  {
    ref: 'changeRequestApprovalSchema',
    additionalProperties: false,
    description:
      'Information about a [change request](https://docs.getunleash.io/concepts/change-requests) approval.',
  },
)

export type ChangeRequestApprovalSchema = Static<typeof ChangeRequestApprovalSchemaSchema>

export const ChangeRequestEnvironmentConfigSchemaSchema = Type.Object(
  {
    environment: Type.String({
      description: 'The environment that this configuration applies to.',
      examples: ['my-dev-environment'],
    }),
    type: Type.String({
      description:
        'The [type of the environment](https://docs.getunleash.io/concepts/environments#environment-types) listed in `environment`.',
      examples: ['development'],
    }),
    changeRequestEnabled: Type.Boolean({
      description: '`true` if this environment has change requests enabled, otherwise `false`.',
      examples: [true],
    }),
    requiredApprovals: Type.Union([
      Type.Number({
        description:
          'The number of approvals that are required for a change request to be fully approved and ready to be applied in this environment.',
        examples: [2],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'changeRequestEnvironmentConfigSchema',
    additionalProperties: false,
    description:
      'The [change request](https://docs.getunleash.io/concepts/change-requests) configuration for a specific environment.',
  },
)

export type ChangeRequestEnvironmentConfigSchema = Static<
  typeof ChangeRequestEnvironmentConfigSchemaSchema
>

export const ChangeRequestConfigSchemaSchema = Type.Array(
  ChangeRequestEnvironmentConfigSchemaSchema,
  {
    ref: 'changeRequestConfigSchema',
    description:
      'A list of environment-specific [change request](https://docs.getunleash.io/concepts/change-requests) configurations.',
  },
)

export type ChangeRequestConfigSchema = Static<typeof ChangeRequestConfigSchemaSchema>

export const ChangeRequestAddCommentSchemaSchema = Type.Object(
  {
    text: Type.String({
      description: 'The content of the comment.',
      examples: ['This is a comment'],
    }),
  },
  {
    ref: 'changeRequestAddCommentSchema',
    additionalProperties: false,
    description:
      'Data used to add a comment to a [change request](https://docs.getunleash.io/concepts/change-requests).',
  },
)

export type ChangeRequestAddCommentSchema = Static<typeof ChangeRequestAddCommentSchemaSchema>

export const ChangeRequestCommentSchemaSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Number({ description: "The comment's ID. Unique per change request.", examples: [33] }),
    ),
    text: Type.String({
      description: 'The content of the comment.',
      examples: ['This is a comment'],
    }),
    createdBy: Type.Object(
      {
        username: Type.Optional(
          Type.Union([
            Type.String({ description: "The user's username.", examples: ['unleash-user'] }),
            Type.Null(),
          ]),
        ),
        imageUrl: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uri',
              description: "The URL where the user's image can be found.",
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'Information about the user who posted the comment' },
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'When the comment was made.',
      examples: ['2022-12-12T12:13:24.218Z'],
    }),
  },
  {
    ref: 'changeRequestCommentSchema',
    additionalProperties: false,
    description:
      'A comment belonging to a [change request](https://docs.getunleash.io/concepts/change-requests).',
  },
)

export type ChangeRequestCommentSchema = Static<typeof ChangeRequestCommentSchemaSchema>

export const UpdateChangeRequestEnvironmentConfigSchemaSchema = Type.Object(
  {
    changeRequestsEnabled: Type.Boolean({
      description: '`true` if change requests should be enabled, otherwise `false`.',
    }),
    requiredApprovals: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'The number of approvals required before a change request can be applied in this environment.',
        examples: [3],
      }),
    ),
  },
  {
    ref: 'updateChangeRequestEnvironmentConfigSchema',
    description: 'Data used to update change request in an environment',
  },
)

export type UpdateChangeRequestEnvironmentConfigSchema = Static<
  typeof UpdateChangeRequestEnvironmentConfigSchemaSchema
>

export const ChangeRequestSegmentChangeSchemaSchema = Type.Object(
  {
    id: Type.Number({ description: 'The ID of this change.', examples: [33] }),
    action: Type.String({
      description: 'The kind of action that the change contains information about.',
      examples: ['updateStrategy'],
    }),
    conflict: Type.Optional(
      Type.String({
        description:
          'A description of the conflict caused by this change. Only present if there are any conflicts.',
        examples: ['Strategy has been deleted'],
      }),
    ),
    payload: Type.Union(
      [
        Type.String(),
        Type.Boolean(),
        Type.Object({}),
        Type.Number(),
        SetStrategySortOrderSchemaSchema,
      ],
      { description: 'The data required to perform this action.' },
    ),
    createdBy: Type.Optional(
      Type.Object(
        {
          username: Type.Optional(
            Type.Union([Type.String({ description: "The user's username." }), Type.Null()]),
          ),
          imageUrl: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uri',
                description: "The URL where the user's image can be found.",
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'The user who created this change.' },
      ),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this change was suggested',
        examples: ['2023-07-31T13:22:03+02:00'],
      }),
    ),
    scheduleConflicts: Type.Optional(
      Type.Object(
        {
          changeRequests: Type.Array(
            Type.Object({
              id: Type.Number({ description: 'The ID of the change request.' }),
              title: Type.Optional(
                Type.String({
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
    name: Type.String({ description: 'The current name of the segment', examples: ['beta-users'] }),
  },
  {
    ref: 'changeRequestSegmentChangeSchema',
    additionalProperties: false,
    description:
      'A change request segment change, containing info about the type of segment change and the specific changes.',
  },
)

export type ChangeRequestSegmentChangeSchema = Static<typeof ChangeRequestSegmentChangeSchemaSchema>

export const ChangeRequestSetApproversSchemaSchema = Type.Object(
  {
    reviewers: Type.Array(
      Type.Number({ description: 'The ids of users to request approval from.', examples: [1] }),
      {
        description:
          'An array of user ids to request approval from. This will replace the current approvers.',
      },
    ),
  },
  {
    ref: 'changeRequestSetApproversSchema',
    description:
      "Data used to update a [change request](https://docs.getunleash.io/concepts/change-requests)'s requested approvers.",
  },
)

export type ChangeRequestSetApproversSchema = Static<typeof ChangeRequestSetApproversSchemaSchema>

export const ChangeRequestScheduleSchemaSchema = Type.Union(
  [
    Type.Object(
      {
        scheduledAt: Type.String({
          format: 'date-time',
          description: 'When this change request will be applied.',
          examples: ['2023-07-31T13:33:02Z'],
        }),
        status: Type.Literal('pending', {
          description: 'The status of the schedule.',
          examples: ['pending'],
        }),
      },
      { additionalProperties: false, description: 'A pending schedule for a change request.' },
    ),
    Type.Object(
      {
        scheduledAt: Type.String({
          format: 'date-time',
          description: 'When Unleash last attempted to apply this change request.',
          examples: ['2023-07-31T13:33:02Z'],
        }),
        status: Type.Literal('failed', {
          description: 'The status of the schedule.',
          examples: ['failed'],
        }),
        reason: Type.String({
          description: 'The reason the scheduled failed to apply.',
          examples: ['conflicts'],
        }),
        failureReason: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The reason the scheduled failed to apply. Deprecated in favor of the `reason` property.',
              examples: ['conflicts'],
              deprecated: true,
            }),
            Type.Null(),
          ]),
        ),
      },
      { additionalProperties: false, description: 'A failed schedule for a change request.' },
    ),
    Type.Object(
      {
        scheduledAt: Type.String({
          format: 'date-time',
          description:
            'When Unleash would have attempted to apply this change request if the schedule was not suspended.',
          examples: ['2023-07-31T13:33:02Z'],
        }),
        status: Type.Literal('suspended', {
          description: 'The status of the schedule.',
          examples: ['suspended'],
        }),
        reason: Type.String({
          description: 'Why the schedule was suspended.',
          examples: [
            'The user who scheduled this change request (user id: 123) has been deleted from this Unleash instance.',
          ],
        }),
      },
      { additionalProperties: false, description: 'A suspended schedule for a change request.' },
    ),
  ],
  {
    ref: 'changeRequestScheduleSchema',
    description:
      "A schedule for a change request's application. The schedule can either be pending, failed, or suspended. The schedule will always contain the state of the schedule and the last scheduled time, but other data varies between the different states.",
  },
)

export type ChangeRequestScheduleSchema = Static<typeof ChangeRequestScheduleSchemaSchema>

export const ChangeRequestSchemaSchema = Type.Union(
  [
    Type.Object(
      {
        id: Type.Number({ description: "This change requests's ID.", examples: [3] }),
        title: Type.Optional(
          Type.String({
            description: "A title describing the change request's content.",
            examples: ['Increasing gradual rollout'],
          }),
        ),
        environment: Type.String({
          description: 'The environment in which the changes should be applied.',
          examples: ['development'],
        }),
        minApprovals: Type.Number({
          description:
            'The minimum number of approvals required before this change request can be applied.',
          examples: [2],
        }),
        project: Type.String({
          description: 'The project this change request belongs to.',
          examples: ['unleash-project'],
        }),
        features: Type.Array(ChangeRequestFeatureSchemaSchema, {
          description: 'The list of features and their changes that relate to this change request.',
        }),
        segments: Type.Array(ChangeRequestSegmentChangeSchemaSchema, {
          description: 'The list of segments and their changes that relate to this change request.',
        }),
        approvals: Type.Optional(
          Type.Array(ChangeRequestApprovalSchemaSchema, {
            description: 'A list of approvals that this change request has received.',
          }),
        ),
        rejections: Type.Optional(
          Type.Array(ChangeRequestApprovalSchemaSchema, {
            description: 'A list of rejections that this change request has received. ',
          }),
        ),
        comments: Type.Optional(
          Type.Array(ChangeRequestCommentSchemaSchema, {
            description: 'All comments that have been made on this change request.',
          }),
        ),
        createdBy: Type.Object(
          {
            username: Type.Optional(
              Type.Union([Type.String({ examples: ['Hunter'] }), Type.Null()]),
            ),
            imageUrl: Type.Optional(
              Type.Union([
                Type.String({ format: 'uri', description: "The URL of the user's profile image." }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'The user who created this change request.' },
        ),
        createdAt: Type.String({
          format: 'date-time',
          description: 'When this change request was created.',
          examples: ['2023-07-31T13:33:02Z'],
        }),
        stateTimestamps: Type.Record(
          Type.String(),
          Type.String({ format: 'date-time', examples: ['2023-08-01T10:15:30Z'] }),
          {
            description:
              'A mapping of each state this change request has entered to the most recent time when it entered that state. If a change request has entered the same state multiple times, only the most recent timestamp will be included.',
            examples: [
              {
                Draft: '2023-07-31T13:33:02Z',
                'In review': '2023-08-01T10:15:30Z',
                Approved: '2023-08-02T09:01:00Z',
              },
            ],
          },
        ),
        state: Type.Union(
          [
            Type.Literal('Draft'),
            Type.Literal('In review'),
            Type.Literal('Approved'),
            Type.Literal('Applied'),
            Type.Literal('Cancelled'),
            Type.Literal('Rejected'),
          ],
          { description: 'The current state of the change request.' },
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        id: Type.Number({ description: "This change requests's ID.", examples: [3] }),
        title: Type.Optional(
          Type.String({
            description: "A title describing the change request's content.",
            examples: ['Increasing gradual rollout'],
          }),
        ),
        environment: Type.String({
          description: 'The environment in which the changes should be applied.',
          examples: ['development'],
        }),
        minApprovals: Type.Number({
          description:
            'The minimum number of approvals required before this change request can be applied.',
          examples: [2],
        }),
        project: Type.String({
          description: 'The project this change request belongs to.',
          examples: ['unleash-project'],
        }),
        features: Type.Array(ChangeRequestFeatureSchemaSchema, {
          description: 'The list of features and their changes that relate to this change request.',
        }),
        segments: Type.Array(ChangeRequestSegmentChangeSchemaSchema, {
          description: 'The list of segments and their changes that relate to this change request.',
        }),
        approvals: Type.Optional(
          Type.Array(ChangeRequestApprovalSchemaSchema, {
            description: 'A list of approvals that this change request has received.',
          }),
        ),
        rejections: Type.Optional(
          Type.Array(ChangeRequestApprovalSchemaSchema, {
            description: 'A list of rejections that this change request has received. ',
          }),
        ),
        comments: Type.Optional(
          Type.Array(ChangeRequestCommentSchemaSchema, {
            description: 'All comments that have been made on this change request.',
          }),
        ),
        createdBy: Type.Object(
          {
            username: Type.Optional(
              Type.Union([Type.String({ examples: ['Hunter'] }), Type.Null()]),
            ),
            imageUrl: Type.Optional(
              Type.Union([
                Type.String({ format: 'uri', description: "The URL of the user's profile image." }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'The user who created this change request.' },
        ),
        createdAt: Type.String({
          format: 'date-time',
          description: 'When this change request was created.',
          examples: ['2023-07-31T13:33:02Z'],
        }),
        stateTimestamps: Type.Record(
          Type.String(),
          Type.String({ format: 'date-time', examples: ['2023-08-01T10:15:30Z'] }),
          {
            description:
              'A mapping of each state this change request has entered to the most recent time when it entered that state. If a change request has entered the same state multiple times, only the most recent timestamp will be included.',
            examples: [
              {
                Draft: '2023-07-31T13:33:02Z',
                'In review': '2023-08-01T10:15:30Z',
                Approved: '2023-08-02T09:01:00Z',
              },
            ],
          },
        ),
        state: Type.Literal('Scheduled', {
          description: 'The current state of the change request.',
        }),
        schedule: ChangeRequestScheduleSchemaSchema,
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'changeRequestSchema',
    description: 'A [change request](https://docs.getunleash.io/concepts/change-requests)',
  },
)

export type ChangeRequestSchema = Static<typeof ChangeRequestSchemaSchema>

export const ChangeRequestSearchItemSchemaSchema = Type.Union(
  [
    Type.Object(
      {
        id: Type.Number({
          description: 'Unique identifier for the change request.',
          examples: [1368],
        }),
        title: Type.Optional(
          Type.String({
            description:
              'Title of the change request. Only present if a custom title is set for this change request.',
            examples: ['Increase rollout to 65%'],
          }),
        ),
        environment: Type.String({
          description: 'Environment where the change request applies.',
          examples: ['production'],
        }),
        project: Type.String({
          description: 'Project ID where the change request belongs.',
          examples: ['dx'],
        }),
        createdBy: Type.Object(
          {
            id: Type.Number({ description: 'Unique identifier of the user.', examples: [42] }),
            username: Type.Optional(
              Type.String({ description: 'Username of the user.', examples: ['Tymek Czech'] }),
            ),
            imageUrl: Type.Optional(
              Type.String({
                format: 'uri',
                description: 'Avatar image URL for the user.',
                examples: [
                  'https://gravatar.com/avatar/8f5a1ce5f210eb56f8d9a2ba1a5940c224c916d5e91159d4036fb46cc6d059dd?s=42&d=retro&r=g',
                ],
              }),
            ),
          },
          { additionalProperties: false, description: 'User who created the change request.' },
        ),
        createdAt: Type.String({
          format: 'date-time',
          description: 'Date and time when the change request was created.',
          examples: ['2025-04-30T13:04:48.482Z'],
        }),
        features: Type.Array(Type.String(), {
          description: 'List of feature names affected by this change request.',
          examples: [['feature-a', 'feature-b']],
        }),
        segments: Type.Array(Type.String(), {
          description: 'List of segment names affected by this change request.',
          examples: [['segment-a', 'segment-b']],
        }),
        state: Type.Union(
          [
            Type.Literal('Draft'),
            Type.Literal('Approved'),
            Type.Literal('In review'),
            Type.Literal('Applied'),
            Type.Literal('Rejected'),
            Type.Literal('Cancelled'),
          ],
          { description: 'The current state of the change request.', examples: ['Applied'] },
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        id: Type.Number({
          description: 'Unique identifier for the change request.',
          examples: [1368],
        }),
        title: Type.Optional(
          Type.String({
            description:
              'Title of the change request. Only present if a custom title is set for this change request.',
            examples: ['Increase rollout to 65%'],
          }),
        ),
        environment: Type.String({
          description: 'Environment where the change request applies.',
          examples: ['production'],
        }),
        project: Type.String({
          description: 'Project ID where the change request belongs.',
          examples: ['dx'],
        }),
        createdBy: Type.Object(
          {
            id: Type.Number({ description: 'Unique identifier of the user.', examples: [42] }),
            username: Type.Optional(
              Type.String({ description: 'Username of the user.', examples: ['Tymek Czech'] }),
            ),
            imageUrl: Type.Optional(
              Type.String({
                format: 'uri',
                description: 'Avatar image URL for the user.',
                examples: [
                  'https://gravatar.com/avatar/8f5a1ce5f210eb56f8d9a2ba1a5940c224c916d5e91159d4036fb46cc6d059dd?s=42&d=retro&r=g',
                ],
              }),
            ),
          },
          { additionalProperties: false, description: 'User who created the change request.' },
        ),
        createdAt: Type.String({
          format: 'date-time',
          description: 'Date and time when the change request was created.',
          examples: ['2025-04-30T13:04:48.482Z'],
        }),
        features: Type.Array(Type.String(), {
          description: 'List of feature names affected by this change request.',
          examples: [['feature-a', 'feature-b']],
        }),
        segments: Type.Array(Type.String(), {
          description: 'List of segment names affected by this change request.',
          examples: [['segment-a', 'segment-b']],
        }),
        state: Type.Literal('Scheduled', {
          description: 'The current state of the change request.',
          examples: ['Scheduled'],
        }),
        schedule: ChangeRequestScheduleSchemaSchema,
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'changeRequestSearchItemSchema',
    description: 'A single change request item in search results.',
  },
)

export type ChangeRequestSearchItemSchema = Static<typeof ChangeRequestSearchItemSchemaSchema>

export const ChangeRequestSearchResponseSchemaSchema = Type.Object(
  {
    changeRequests: Type.Array(ChangeRequestSearchItemSchemaSchema, {
      description: 'List of change requests matching the search criteria.',
    }),
    total: Type.Number({
      description: 'Total number of change requests matching the search criteria.',
      examples: [42],
    }),
  },
  {
    ref: 'changeRequestSearchResponseSchema',
    additionalProperties: false,
    description: 'Response containing a list of change requests and total count.',
  },
)

export type ChangeRequestSearchResponseSchema = Static<
  typeof ChangeRequestSearchResponseSchemaSchema
>

export const ChangeRequestsCountSchemaSchema = Type.Object(
  {
    total: Type.Number({
      description: 'The number of total change requests in this project',
      examples: [10],
    }),
    applied: Type.Number({ description: 'The number of applied change requests', examples: [5] }),
    rejected: Type.Number({ description: 'The number of rejected change requests', examples: [2] }),
    reviewRequired: Type.Number({
      description: 'The number of change requests awaiting the review',
      examples: [2],
    }),
    approved: Type.Number({ description: 'The number of approved change requests', examples: [1] }),
    scheduled: Type.Number({
      description: 'The number of scheduled change requests',
      examples: [1],
    }),
  },
  {
    ref: 'changeRequestsCountSchema',
    additionalProperties: false,
    description:
      'Count of change requests in different stages of the [process](https://docs.getunleash.io/concepts/change-requests#change-request-flow).',
  },
)

export type ChangeRequestsCountSchema = Static<typeof ChangeRequestsCountSchemaSchema>

export const ChangeRequestsSchemaSchema = Type.Array(
  Type.Union(
    [
      Type.Object(
        {
          id: Type.Number({ description: "This change requests's ID.", examples: [3] }),
          title: Type.Optional(
            Type.String({
              description: "A title describing the change request's content.",
              examples: ['Increasing gradual rollout'],
            }),
          ),
          environment: Type.String({
            description: 'The environment in which the changes should be applied.',
            examples: ['development'],
          }),
          minApprovals: Type.Optional(
            Type.Number({
              description:
                'The minimum number of approvals required before this change request can be applied.',
              examples: [2],
              deprecated: true,
            }),
          ),
          project: Type.String({
            description: 'The project this change request belongs to.',
            examples: ['unleash-project'],
          }),
          features: Type.Array(ChangeRequestFeatureSchemaSchema, {
            description:
              'The list of features and their changes that relate to this change request.',
          }),
          segments: Type.Array(ChangeRequestSegmentChangeSchemaSchema, {
            description:
              'The list of segments and their changes that relate to this change request.',
          }),
          approvals: Type.Optional(
            Type.Array(ChangeRequestApprovalSchemaSchema, {
              description: 'A list of approvals that this change request has received.',
              deprecated: true,
            }),
          ),
          rejections: Type.Optional(
            Type.Array(ChangeRequestApprovalSchemaSchema, {
              description: 'A list of rejections that this change request has received. ',
              deprecated: true,
            }),
          ),
          comments: Type.Optional(
            Type.Array(ChangeRequestCommentSchemaSchema, {
              description: 'All comments that have been made on this change request.',
              deprecated: true,
            }),
          ),
          createdBy: Type.Object(
            {
              username: Type.Optional(
                Type.Union([Type.String({ examples: ['Hunter'] }), Type.Null()]),
              ),
              imageUrl: Type.Optional(
                Type.Union([
                  Type.String({
                    format: 'uri',
                    description: "The URL of the user's profile image.",
                  }),
                  Type.Null(),
                ]),
              ),
            },
            { description: 'The user who created this change request.' },
          ),
          createdAt: Type.String({
            format: 'date-time',
            description: 'When this change request was created.',
            examples: ['2023-07-31T13:33:02Z'],
          }),
          state: Type.Union(
            [
              Type.Literal('Draft'),
              Type.Literal('In review'),
              Type.Literal('Approved'),
              Type.Literal('Applied'),
              Type.Literal('Cancelled'),
              Type.Literal('Rejected'),
            ],
            { description: 'The current state of the change request.' },
          ),
        },
        { additionalProperties: false },
      ),
      Type.Object(
        {
          id: Type.Number({ description: "This change requests's ID.", examples: [3] }),
          title: Type.Optional(
            Type.String({
              description: "A title describing the change request's content.",
              examples: ['Increasing gradual rollout'],
            }),
          ),
          environment: Type.String({
            description: 'The environment in which the changes should be applied.',
            examples: ['development'],
          }),
          minApprovals: Type.Optional(
            Type.Number({
              description:
                'The minimum number of approvals required before this change request can be applied.',
              examples: [2],
              deprecated: true,
            }),
          ),
          project: Type.String({
            description: 'The project this change request belongs to.',
            examples: ['unleash-project'],
          }),
          features: Type.Array(ChangeRequestFeatureSchemaSchema, {
            description:
              'The list of features and their changes that relate to this change request.',
          }),
          segments: Type.Array(ChangeRequestSegmentChangeSchemaSchema, {
            description:
              'The list of segments and their changes that relate to this change request.',
          }),
          approvals: Type.Optional(
            Type.Array(ChangeRequestApprovalSchemaSchema, {
              description: 'A list of approvals that this change request has received.',
              deprecated: true,
            }),
          ),
          rejections: Type.Optional(
            Type.Array(ChangeRequestApprovalSchemaSchema, {
              description: 'A list of rejections that this change request has received. ',
              deprecated: true,
            }),
          ),
          comments: Type.Optional(
            Type.Array(ChangeRequestCommentSchemaSchema, {
              description: 'All comments that have been made on this change request.',
              deprecated: true,
            }),
          ),
          createdBy: Type.Object(
            {
              username: Type.Optional(
                Type.Union([Type.String({ examples: ['Hunter'] }), Type.Null()]),
              ),
              imageUrl: Type.Optional(
                Type.Union([
                  Type.String({
                    format: 'uri',
                    description: "The URL of the user's profile image.",
                  }),
                  Type.Null(),
                ]),
              ),
            },
            { description: 'The user who created this change request.' },
          ),
          createdAt: Type.String({
            format: 'date-time',
            description: 'When this change request was created.',
            examples: ['2023-07-31T13:33:02Z'],
          }),
          state: Type.Literal('Scheduled', {
            description: 'The current state of the change request.',
          }),
          schedule: ChangeRequestScheduleSchemaSchema,
        },
        { additionalProperties: false },
      ),
    ],
    { description: 'A simplified change request overview' },
  ),
  { ref: 'changeRequestsSchema', description: 'A list of change requests' },
)

export type ChangeRequestsSchema = Static<typeof ChangeRequestsSchemaSchema>

export const ChangeRequestUpdateTitleSchemaSchema = Type.Object(
  {
    title: Type.String({
      description: 'The new title to use for this change request.',
      examples: ['Increasing gradual rollout'],
    }),
  },
  {
    ref: 'changeRequestUpdateTitleSchema',
    description:
      "Data used to update a [change request](https://docs.getunleash.io/concepts/change-requests)'s title.",
  },
)

export type ChangeRequestUpdateTitleSchema = Static<typeof ChangeRequestUpdateTitleSchemaSchema>

export const ScheduledChangeRequestViewModelSchemaSchema = Type.Object(
  {
    id: Type.Number({ description: 'The change request id', examples: [1] }),
    environment: Type.String({
      description: 'The environment of the change request',
      examples: ['production'],
    }),
    title: Type.Optional(
      Type.String({ description: 'The change request title', examples: ['My awesome change'] }),
    ),
  },
  {
    ref: 'scheduledChangeRequestViewModelSchema',
    additionalProperties: false,
    description:
      'A change request view model, used in the UI to identify change requests in conflict',
  },
)

export type ScheduledChangeRequestViewModelSchema = Static<
  typeof ScheduledChangeRequestViewModelSchemaSchema
>

export const ChangeRequestScheduledQueryParamsSchemaSchema = Type.Object(
  {
    feature: Type.Optional(
      Type.Union(
        [
          Type.Array(Type.String(), { examples: [['myFeature1', 'myFeature2']] }),
          Type.String({ examples: ['myFeature'] }),
        ],
        { description: 'The name of one or more feature flags.' },
      ),
    ),
    strategyId: Type.Optional(
      Type.Union(
        [
          Type.Array(Type.String(), { examples: [['976ecee6-7629-4d5d-96dd-859c2cb15b89']] }),
          Type.String({ examples: ['976ecee6-7629-4d5d-96dd-859c2cb15b89'] }),
        ],
        { description: 'One or more strategy IDs.' },
      ),
    ),
    variantForFlag: Type.Optional(
      Type.Union(
        [
          Type.Array(Type.String(), { examples: [['MyFeature1', 'MyFeature2']] }),
          Type.String({ examples: ['MyFeature1'] }),
        ],
        {
          description:
            "One or more features whose variants have been changed in a scheduled change request. This applies to flag-level variants. For changes to strategy variants, use the `strategyId` query parameter with the relevant strategy's ID.",
        },
      ),
    ),
  },
  {
    ref: 'changeRequestScheduledQueryParamsSchema',
    description:
      'Query parameters used to modify the list of scheduled change requests returned. For each parameter you add, the list will add any scheduled change requests matching that parameter.',
  },
)

export type ChangeRequestScheduledQueryParamsSchema = Static<
  typeof ChangeRequestScheduledQueryParamsSchemaSchema
>

export const ChangeRequestScheduledResultSchemaSchema = Type.Array(
  ScheduledChangeRequestViewModelSchemaSchema,
  {
    ref: 'changeRequestScheduledResultSchema',
    description: 'A list of scheduled change request view models',
  },
)

export type ChangeRequestScheduledResultSchema = Static<
  typeof ChangeRequestScheduledResultSchemaSchema
>

export const UpdateEnvironmentSchemaSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description: 'Updates the type of environment (i.e. development or production).',
      }),
    ),
    sortOrder: Type.Optional(
      Type.Integer({ description: 'Changes the sort order of this environment.' }),
    ),
    requiredApprovals: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          description:
            'Experimental field. The number of approvals required before a change request can be applied in this environment.',
          examples: [3],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'updateEnvironmentSchema',
    description:
      'Data used to update an [environment](https://docs.getunleash.io/concepts/environments).',
  },
)

export type UpdateEnvironmentSchema = Static<typeof UpdateEnvironmentSchemaSchema>

export const UpdateProjectSchemaSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^(?!\\s*$).+',
      description:
        'The new name of the project. The name must contain at least one non-whitespace character.',
      examples: ['my-renamed-project'],
    }),
    description: Type.Optional(
      Type.String({
        description: 'A new description for the project',
        examples: ['Anything related to the new UI'],
      }),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('open'), Type.Literal('protected'), Type.Literal('private')], {
        description: 'A mode of the project affecting what actions are possible in this project',
        examples: ['open'],
      }),
    ),
    defaultStickiness: Type.Optional(
      Type.String({
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        examples: ['userId'],
      }),
    ),
  },
  {
    ref: 'updateProjectSchema',
    description: 'Data used to update a [project](https://docs.getunleash.io/concepts/projects)',
  },
)

export type UpdateProjectSchema = Static<typeof UpdateProjectSchemaSchema>

export const UpdateProjectEnterpriseSettingsSchemaSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Union([Type.Literal('open'), Type.Literal('protected'), Type.Literal('private')], {
        description: 'A mode of the project affecting what actions are possible in this project',
        examples: ['open'],
      }),
    ),
    featureNaming: Type.Optional(CreateFeatureNamingPatternSchemaSchema),
    linkTemplates: Type.Optional(
      Type.Array(ProjectLinkTemplateSchemaSchema, {
        description:
          'A list of link templates that can be automatically added to new feature flags.',
      }),
    ),
  },
  {
    ref: 'updateProjectEnterpriseSettingsSchema',
    description:
      'Data used to update a [project](https://docs.getunleash.io/concepts/projects) settings',
  },
)

export type UpdateProjectEnterpriseSettingsSchema = Static<
  typeof UpdateProjectEnterpriseSettingsSchemaSchema
>

export const ValidateProjectSchemaSchema = Type.Object(
  { id: Type.String({ description: 'The project ID to validate', examples: ['new-project-id'] }) },
  { ref: 'validateProjectSchema', description: 'Data used to validate a project ID' },
)

export type ValidateProjectSchema = Static<typeof ValidateProjectSchemaSchema>

export const ProjectSettingsSchemaSchema = Type.Object(
  {
    defaultStickiness: Type.Union([
      Type.Union(
        [
          Type.Literal('default'),
          Type.Literal('sessionId'),
          Type.Literal('userId'),
          Type.Literal('random'),
        ],
        {
          description:
            'The [default stickiness for this project](https://docs.getunleash.io/concepts/stickiness#project-default-stickiness)',
        },
      ),
      Type.Null(),
    ]),
    mode: Type.Union([
      Type.Union([Type.Literal('open'), Type.Literal('protected')], {
        description:
          "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode).",
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'projectSettingsSchema',
    additionalProperties: false,
    description: 'Project settings for a given project',
  },
)

export type ProjectSettingsSchema = Static<typeof ProjectSettingsSchemaSchema>

export const ChangeRequestStateSchemaSchema = Type.Union(
  [
    Type.Object({
      state: Type.Union(
        [
          Type.Literal('Draft'),
          Type.Literal('In review'),
          Type.Literal('Approved'),
          Type.Literal('Applied'),
          Type.Literal('Cancelled'),
          Type.Literal('Rejected'),
        ],
        { description: 'The new desired state for the change request' },
      ),
      comment: Type.Optional(
        Type.String({
          description:
            'Any comments accompanying the state changed. Used when sending a draft to review.',
          examples: ['This is a comment for my change request'],
        }),
      ),
    }),
    Type.Object({
      state: Type.Literal('Scheduled', {
        description: 'The new desired state for the change request',
      }),
      scheduledAt: Type.String({
        format: 'date-time',
        description: 'The time at which the change request should be applied.',
      }),
      comment: Type.Optional(
        Type.String({
          description:
            'Any comments accompanying the state changed. Used when sending a draft to review.',
          examples: ['This is a comment for my change request'],
        }),
      ),
    }),
  ],
  {
    ref: 'changeRequestStateSchema',
    description:
      'Data used to update the state of a [change request](https://docs.getunleash.io/concepts/change-requests).',
  },
)

export type ChangeRequestStateSchema = Static<typeof ChangeRequestStateSchemaSchema>

export const ServiceAccountSchemaSchema = Type.Object(
  {
    id: Type.Number({ description: 'The service account id', examples: [54321] }),
    isAPI: Type.Optional(
      Type.Boolean({
        description: 'Deprecated: for internal use only, should not be exposed through the API',
        examples: [false],
        deprecated: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The name of the service account',
        examples: ['My Service Account'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description: "Deprecated: service accounts don't have emails associated with them",
        examples: ['noemail@getunleash.io'],
        deprecated: true,
      }),
    ),
    username: Type.Optional(
      Type.String({
        description: 'The service account username',
        examples: ['my-service-account'],
      }),
    ),
    imageUrl: Type.Optional(
      Type.String({
        description: 'The service account image url',
        examples: ['https://example.com/my-service-account.png'],
      }),
    ),
    inviteLink: Type.Optional(
      Type.String({
        description: 'Deprecated: service accounts cannot be invited via an invitation link',
        examples: ['https://example.com/invite-link'],
        deprecated: true,
      }),
    ),
    loginAttempts: Type.Optional(
      Type.Number({
        description: 'Deprecated: service accounts cannot log in to Unleash',
        examples: [0],
        deprecated: true,
      }),
    ),
    emailSent: Type.Optional(
      Type.Boolean({
        description: 'Deprecated: internal use only',
        examples: [false],
        deprecated: true,
      }),
    ),
    rootRole: Type.Optional(
      Type.Integer({
        description: 'The root role id associated with the service account',
        examples: [1],
      }),
    ),
    seenAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "Deprecated. This property is always `null`. To find out when a service account was last seen, check its `tokens` list and refer to each token's `lastSeen` property instead.",
          examples: [null],
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The service account creation date',
        examples: ['2021-01-01T00:00:00.000Z'],
      }),
    ),
    tokens: Type.Optional(
      Type.Array(PatSchemaSchema, {
        description: 'The list of tokens associated with the service account',
      }),
    ),
  },
  {
    ref: 'serviceAccountSchema',
    additionalProperties: false,
    description:
      'Represents a [service account](https://docs.getunleash.io/concepts/service-accounts). Service accounts are used to let systems interact with the Unleash API.',
  },
)

export type ServiceAccountSchema = Static<typeof ServiceAccountSchemaSchema>

export const ServiceAccountsSchemaSchema = Type.Object(
  {
    serviceAccounts: Type.Array(ServiceAccountSchemaSchema, {
      description: 'A list of service accounts',
    }),
    rootRoles: Type.Optional(
      Type.Array(RoleSchemaSchema, {
        description:
          'A list of root roles that are referenced from service account objects in the `serviceAccounts` list',
      }),
    ),
  },
  {
    ref: 'serviceAccountsSchema',
    additionalProperties: false,
    description:
      'Represents a list of service accounts, and includes a list of root roles they reference',
  },
)

export type ServiceAccountsSchema = Static<typeof ServiceAccountsSchemaSchema>

export const CreateServiceAccountSchemaSchema = Type.Object(
  {
    username: Type.String({
      description: 'The username of the service account',
      examples: ['service-account-1'],
    }),
    name: Type.String({
      description: 'The name of the service account',
      examples: ['Service Account 1'],
    }),
    rootRole: Type.Integer({
      description: 'The id of the root role for the service account',
      examples: [1],
    }),
  },
  {
    ref: 'createServiceAccountSchema',
    description: 'Describes the properties required to create a new service account',
  },
)

export type CreateServiceAccountSchema = Static<typeof CreateServiceAccountSchemaSchema>

export const UpdateServiceAccountSchemaSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'The name of the service account',
        examples: ['Service Account 1'],
      }),
    ),
    rootRole: Type.Optional(
      Type.Integer({
        description: 'The id of the root role for the service account',
        examples: [1],
      }),
    ),
  },
  {
    ref: 'updateServiceAccountSchema',
    description: 'Describes the properties required to update a service account',
  },
)

export type UpdateServiceAccountSchema = Static<typeof UpdateServiceAccountSchemaSchema>

export const NotificationsSchemaSchema = Type.Array(
  Type.Object(
    {
      id: Type.Number({ description: 'The id of this notification', examples: [1] }),
      message: Type.String({
        description: 'The actual notification message',
        examples: ['Your change request got approved'],
      }),
      link: Type.String({
        description: 'The link to change request or feature flag the notification refers to',
        examples: ['/myunleash/projects/myproject/change-requests/46'],
      }),
      notificationType: Type.Union([Type.Literal('change-request'), Type.Literal('toggle')], {
        description: 'The type of the notification used e.g. for the graphical hints',
      }),
      createdBy: Type.Object(
        {
          username: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The name of the user who triggered the notification',
                examples: ['Jane Smith'],
              }),
              Type.Null(),
            ]),
          ),
          imageUrl: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The avatar url of the user who triggered the notification',
                examples: [
                  'https://gravatar.com/avatar/758f27d1f066779a62a65665242b8780107df403509a62a9e8a5924df5469f68?s=42&d=retro&r=g',
                ],
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
      createdAt: Type.String({
        format: 'date-time',
        description: 'The date and time when the notification was created',
        examples: ['2022-12-02T13:17:12.445Z'],
      }),
      readAt: Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the notification was read or marked as read, otherwise `null`',
          examples: ['2022-12-02T13:17:12.445Z'],
        }),
        Type.Null(),
      ]),
    },
    { additionalProperties: false },
  ),
  {
    ref: 'notificationsSchema',
    description: 'A list of [notifications](https://docs.getunleash.io/api/get-notifications)',
  },
)

export type NotificationsSchema = Static<typeof NotificationsSchemaSchema>

export const MarkNotificationsAsReadSchemaSchema = Type.Object(
  {
    notifications: Type.Array(
      Type.Integer({ minimum: 0, description: 'A notification ID', examples: [5] }),
      { description: 'A list of IDs belonging to the notifications you want to mark as read.' },
    ),
  },
  {
    ref: 'markNotificationsAsReadSchema',
    description: 'Data used to mark notifications as being read',
  },
)

export type MarkNotificationsAsReadSchema = Static<typeof MarkNotificationsAsReadSchemaSchema>

export const LoginEventSchemaSchema = Type.Object(
  {
    id: Type.Integer({
      minimum: 1,
      description:
        "The event's ID. Event IDs are incrementing integers. In other words, a more recent event will always have a higher ID than an older event.",
      examples: [13],
    }),
    username: Type.Optional(
      Type.String({
        description:
          'The username of the user that attempted to log in. Will return "Incorrectly configured provider" when attempting to log in using a misconfigured provider.',
        examples: ['admin'],
      }),
    ),
    auth_type: Type.Optional(
      Type.String({ description: 'The authentication type used to log in.', examples: ['simple'] }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('login'), Type.Literal('logout')], {
        description: 'The type of event. `login` for sign-in attempts and `logout` for sign-outs.',
        examples: ['login'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time of when the login was attempted.',
        examples: ['2023-03-01T12:04:26.061Z'],
      }),
    ),
    successful: Type.Optional(
      Type.Boolean({ description: 'Whether the login was successful or not.', examples: [true] }),
    ),
    ip: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The IP address of the client that attempted to log in.',
          examples: ['::ffff:127.0.0.1'],
        }),
        Type.Null(),
      ]),
    ),
    user_agent: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The raw `User-Agent` header sent by the client, up to 512 chars. Opt-in; absent when not enabled or for clients that send no `User-Agent`.',
          examples: [
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
          ],
        }),
        Type.Null(),
      ]),
    ),
    failure_reason: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The reason for the login failure. This property is only present if the login was unsuccessful.',
          examples: ['No user found'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'loginEventSchema',
    additionalProperties: false,
    description: 'A model representing a single login event.',
  },
)

export type LoginEventSchema = Static<typeof LoginEventSchemaSchema>

export const LoginHistorySchemaSchema = Type.Object(
  { events: Type.Array(LoginEventSchemaSchema, { description: 'A list of login events' }) },
  {
    ref: 'loginHistorySchema',
    additionalProperties: false,
    description: 'A response model with a list of login events.',
  },
)

export type LoginHistorySchema = Static<typeof LoginHistorySchemaSchema>

export const UserSessionSchemaSchema = Type.Object(
  {
    id: Type.String({
      description:
        'An opaque, non-reversible identifier for the session. Use this value to revoke the session; the underlying session id is never exposed.',
      examples: ['e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'],
    }),
    userId: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The id of the user the session belongs to.', examples: [13] }),
        Type.Null(),
      ]),
    ),
    username: Type.Optional(
      Type.Union([
        Type.String({ description: 'The username or email of the user.', examples: ['admin'] }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The email of the user, if known.',
          examples: ['admin@example.com'],
        }),
        Type.Null(),
      ]),
    ),
    ip: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The IP address the session was first seen from. May be null for sessions created before IP capture was enabled.',
          examples: ['::ffff:127.0.0.1'],
        }),
        Type.Null(),
      ]),
    ),
    browser: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The browser the session was started from, derived from the User-Agent. May be null when unknown or not captured.',
          examples: ['Chrome'],
        }),
        Type.Null(),
      ]),
    ),
    deviceType: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('desktop'), Type.Literal('mobile'), Type.Literal('tablet')], {
          description:
            'The high-level device type the session was started from, derived from the User-Agent. May be null when unknown or not captured.',
          examples: ['desktop'],
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'When the session was created.',
      examples: ['2023-03-01T12:04:26.061Z'],
    }),
    expiredAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the session expires, if known.',
          examples: ['2023-03-03T12:04:26.061Z'],
        }),
        Type.Null(),
      ]),
    ),
    current: Type.Optional(
      Type.Boolean({
        description:
          'Whether this is the session of the user making the request. Revoking it will log the caller out.',
        examples: [false],
      }),
    ),
  },
  {
    ref: 'userSessionSchema',
    additionalProperties: false,
    description: 'A model representing a single active user session.',
  },
)

export type UserSessionSchema = Static<typeof UserSessionSchemaSchema>

export const UserSessionsSchemaSchema = Type.Object(
  {
    sessions: Type.Array(UserSessionSchemaSchema, {
      description: 'A list of active user sessions',
    }),
  },
  {
    ref: 'userSessionsSchema',
    additionalProperties: false,
    description: 'A response model with a list of active user sessions.',
  },
)

export type UserSessionsSchema = Static<typeof UserSessionsSchemaSchema>

export const UserAccessSchemaSchema = Type.Object(
  {
    userId: Type.Integer({ description: 'The identifier for the user', examples: [3] }),
    createdAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'When the user was created',
          examples: ['2023-03-01T12:04:26.061Z'],
        }),
        Type.Null(),
      ]),
    ),
    userName: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the user', examples: ['SomeUser'] }),
        Type.Null(),
      ]),
    ),
    lastSeen: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The last time the user logged in',
          examples: ['2023-03-01T12:04:26.061Z'],
        }),
        Type.Null(),
      ]),
    ),
    accessibleProjects: Type.Array(Type.String(), {
      description: 'A list of project ids that this user has access to',
      examples: [['default', 'project2']],
    }),
    groups: Type.Array(Type.String(), {
      description: 'A list of group names that this user is a member of',
      examples: [['group1', 'group2']],
    }),
    rootRole: Type.String({
      description: 'The name of the root role that this user has',
      examples: ['ADMIN'],
    }),
    userEmail: Type.String({
      description: 'The email address of the user',
      examples: ['some-user@example.com'],
    }),
  },
  {
    ref: 'userAccessSchema',
    additionalProperties: false,
    description: 'Describes a single set of access for a user',
  },
)

export type UserAccessSchema = Static<typeof UserAccessSchemaSchema>

export const AccessOverviewSchemaSchema = Type.Object(
  {
    overview: Type.Optional(
      Type.Array(UserAccessSchemaSchema, { description: 'A list of user access details' }),
    ),
  },
  {
    ref: 'accessOverviewSchema',
    description: 'Data containing an overview of all the projects and groups users have access to',
  },
)

export type AccessOverviewSchema = Static<typeof AccessOverviewSchemaSchema>

export const CreateBannerSchemaSchema = Type.Object(
  {
    message: Type.String({
      description: 'The message to display to all users. Supports markdown.',
      examples: ['**Reminder to everyone**: Maintenance is scheduled for *2337-12-27*.'],
    }),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the banner should be displayed currently. If not specified, defaults to true.',
        examples: [true],
      }),
    ),
    variant: Type.Optional(
      Type.String({
        description:
          'The variant of the banner. One of "info", "warning", "error", or "success". If not specified, defaults to "info".',
        examples: ['info'],
      }),
    ),
    sticky: Type.Optional(
      Type.Boolean({
        description:
          'Whether the banner should be sticky on the screen. If not specified, defaults to `false`.',
        examples: [true],
      }),
    ),
    icon: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The icon to display on the banner. Can be one of https://fonts.google.com/icons. If not specified, this will be the default icon for the variant. If "none", no icon will be displayed.',
          examples: ['build'],
        }),
        Type.Null(),
      ]),
    ),
    link: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The link to display on the banner. Can either be an absolute or a relative link (e.g. absolute: "https://example.com" or relative: "/admin/service-accounts"). If "dialog", will display a dialog when clicked. If not specified, no link will be displayed.',
          examples: ['dialog'],
        }),
        Type.Null(),
      ]),
    ),
    linkText: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The text to display on the link. If not specified, will be displayed as "More info".',
          examples: ['Learn more'],
        }),
        Type.Null(),
      ]),
    ),
    dialogTitle: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The title to display on the dialog. If not specified, this will be the same as `linkText`.',
          examples: ['Learn more about it here'],
        }),
        Type.Null(),
      ]),
    ),
    dialog: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The markdown to display on the dialog. If not specified, no dialog will be displayed.',
          examples: [
            '# Information\n\nMaintenance is **scheduled**.\n\n## More details\n\nThis is an example dialog that supports Markdown.',
          ],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'createBannerSchema',
    additionalProperties: false,
    description: 'Describes the properties required to create or update a banner.',
  },
)

export type CreateBannerSchema = Static<typeof CreateBannerSchemaSchema>

export const BannerSchemaSchema = Type.Object(
  {
    id: Type.Integer({
      minimum: 1,
      description:
        "The banner's ID. Banner IDs are incrementing integers. In other words, a more recently created banner will always have a higher ID than an older one.",
      examples: [7],
    }),
    message: Type.String({
      description: 'The message to display to all users. Supports markdown.',
      examples: ['**Reminder to everyone**: Maintenance is scheduled for *2337-12-27*.'],
    }),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the banner should be displayed currently. If not specified, defaults to true.',
        examples: [true],
      }),
    ),
    variant: Type.Optional(
      Type.String({
        description:
          'The variant of the banner. One of "info", "warning", "error", or "success". If not specified, defaults to "info".',
        examples: ['info'],
      }),
    ),
    sticky: Type.Optional(
      Type.Boolean({
        description:
          'Whether the banner should be sticky on the screen. If not specified, defaults to `false`.',
        examples: [true],
      }),
    ),
    icon: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The icon to display on the banner. Can be one of https://fonts.google.com/icons. If not specified, this will be the default icon for the variant. If "none", no icon will be displayed.',
          examples: ['build'],
        }),
        Type.Null(),
      ]),
    ),
    link: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The link to display on the banner. Can either be an absolute or a relative link (e.g. absolute: "https://example.com" or relative: "/admin/service-accounts"). If "dialog", will display a dialog when clicked. If not specified, no link will be displayed.',
          examples: ['dialog'],
        }),
        Type.Null(),
      ]),
    ),
    linkText: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The text to display on the link. If not specified, will be displayed as "More info".',
          examples: ['Learn more'],
        }),
        Type.Null(),
      ]),
    ),
    dialogTitle: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The title to display on the dialog. If not specified, this will be the same as `linkText`.',
          examples: ['Learn more about it here'],
        }),
        Type.Null(),
      ]),
    ),
    dialog: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The markdown to display on the dialog. If not specified, no dialog will be displayed.',
          examples: [
            '# Information\n\nMaintenance is **scheduled**.\n\n## More details\n\nThis is an example dialog that supports Markdown.',
          ],
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time of when the banner was created.',
      examples: ['2023-12-27T13:37:00+01:00'],
    }),
  },
  {
    ref: 'bannerSchema',
    additionalProperties: false,
    description: 'An object describing a banner to be displayed to all users.',
  },
)

export type BannerSchema = Static<typeof BannerSchemaSchema>

export const BannersSchemaSchema = Type.Object(
  { banners: Type.Array(BannerSchemaSchema, { description: 'A list of banners.' }) },
  {
    ref: 'bannersSchema',
    additionalProperties: false,
    description: 'A response model with a list of banners.',
  },
)

export type BannersSchema = Static<typeof BannersSchemaSchema>

export const CreateSignalEndpointSchemaSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether the signal endpoint is currently enabled. If not specified, defaults to true.',
        examples: [true],
      }),
    ),
    name: Type.String({
      description: 'The signal endpoint name. Must be URL-safe.',
      examples: ['cpu-over-90'],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A more detailed description of the signal endpoint and its intended use.',
          examples: ['Notifies when CPU usage is over 90%.'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'createSignalEndpointSchema',
    description: 'Describes the properties required to create or update a signal endpoint.',
  },
)

export type CreateSignalEndpointSchema = Static<typeof CreateSignalEndpointSchemaSchema>

export const SignalEndpointTokenSchemaSchema = Type.Object(
  {
    id: Type.Integer({
      minimum: 1,
      description:
        "The signal endpoint token's ID. Signal endpoint token IDs are incrementing integers. In other words, a more recently created signal endpoint token will always have a higher ID than an older one.",
      examples: [7],
    }),
    token: Type.Optional(
      Type.String({
        description:
          'The token used for authentication. It is automatically generated by Unleash when the token is created and that is the only time this property is returned.',
        examples: ['signal_xyzrandomstring'],
      }),
    ),
    name: Type.String({
      description: 'The signal endpoint token name.',
      examples: ['My external app #1'],
    }),
    signalEndpointId: Type.Integer({
      description: 'The signal endpoint ID that this token belongs to.',
      examples: [1337],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time of when the signal endpoint token was created.',
      examples: ['2023-12-27T13:37:00+01:00'],
    }),
    createdByUserId: Type.Integer({
      description: 'The ID of the user that created this signal endpoint token.',
      examples: [1337],
    }),
  },
  {
    ref: 'signalEndpointTokenSchema',
    additionalProperties: false,
    description: 'An object describing a signal endpoint token.',
  },
)

export type SignalEndpointTokenSchema = Static<typeof SignalEndpointTokenSchemaSchema>

export const SignalEndpointSchemaSchema = Type.Object(
  {
    id: Type.Integer({
      minimum: 1,
      description:
        "The signal endpoint's ID. Signal endpoint IDs are incrementing integers. In other words, a more recently created signal endpoint will always have a higher ID than an older one.",
      examples: [7],
    }),
    enabled: Type.Boolean({
      description:
        'Whether the signal endpoint is currently enabled. If not specified, defaults to true.',
      examples: [true],
    }),
    name: Type.String({
      description: 'The signal endpoint name. Must be URL-safe.',
      examples: ['cpu-over-90'],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A more detailed description of the signal endpoint and its intended use.',
          examples: ['Notifies when CPU usage is over 90%.'],
        }),
        Type.Null(),
      ]),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time of when the signal endpoint was created.',
      examples: ['2023-12-27T13:37:00+01:00'],
    }),
    createdByUserId: Type.Integer({
      description: 'The ID of the user that created this signal endpoint.',
      examples: [1337],
    }),
    url: Type.Optional(
      Type.String({
        description:
          'The full URL that should be used to call the signal endpoint. This property is only returned for newly created or updated signal endpoints.',
        examples: ['https://app.unleash-hosted.com/my-instance/signal-endpoint/cpu-over-90'],
      }),
    ),
    tokens: Type.Optional(
      Type.Array(SignalEndpointTokenSchemaSchema, {
        description: 'The list of tokens associated with the signal endpoint.',
      }),
    ),
  },
  {
    ref: 'signalEndpointSchema',
    additionalProperties: false,
    description: 'An object describing a signal endpoint.',
  },
)

export type SignalEndpointSchema = Static<typeof SignalEndpointSchemaSchema>

export const SignalEndpointsSchemaSchema = Type.Object(
  {
    signalEndpoints: Type.Array(SignalEndpointSchemaSchema, {
      description: 'A list of signal endpoints.',
    }),
  },
  {
    ref: 'signalEndpointsSchema',
    additionalProperties: false,
    description: 'A response model with a list of signal endpoints.',
  },
)

export type SignalEndpointsSchema = Static<typeof SignalEndpointsSchemaSchema>

export const CreateSignalEndpointTokenSchemaSchema = Type.Object(
  {
    name: Type.String({
      description: 'The signal endpoint token name.',
      examples: ['My external app #1'],
    }),
  },
  {
    ref: 'createSignalEndpointTokenSchema',
    description: 'Describes the properties required to create or update a signal endpoint token.',
  },
)

export type CreateSignalEndpointTokenSchema = Static<typeof CreateSignalEndpointTokenSchemaSchema>

export const SignalEndpointTokensSchemaSchema = Type.Object(
  {
    signalEndpointTokens: Type.Array(SignalEndpointTokenSchemaSchema, {
      description: 'A list of signal endpoint tokens.',
    }),
  },
  {
    ref: 'signalEndpointTokensSchema',
    additionalProperties: false,
    description: 'A response model with a list of signal endpoint tokens.',
  },
)

export type SignalEndpointTokensSchema = Static<typeof SignalEndpointTokensSchemaSchema>

export const FeedbackSchemaSchema = Type.Object(
  {
    id: Type.Number({ description: 'The unique identifier of the feedback.', examples: [123] }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the feedback was provided.',
      examples: ['2022-12-12T12:13:24.218Z'],
    }),
    category: Type.String({ description: 'The category of the feedback.', examples: ['UI/UX'] }),
    userType: Type.Union([
      Type.String({
        description: 'The type of user providing the feedback.',
        examples: ['developer'],
      }),
      Type.Null(),
    ]),
    difficultyScore: Type.Union([
      Type.Number({
        description: 'A score indicating the difficulty experienced by the user.',
        examples: [5],
      }),
      Type.Null(),
    ]),
    positive: Type.Union([
      Type.String({
        description: 'This field is for users to mention what they liked.',
        examples: ['Easy to navigate.'],
      }),
      Type.Null(),
    ]),
    areasForImprovement: Type.Union([
      Type.String({
        description:
          'Details aspects of the service or product that could benefit from enhancements or modifications. Aids in pinpointing areas needing attention for improvement.',
        examples: ['Slow response time.'],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'feedbackSchema',
    additionalProperties: false,
    description: 'Schema representing feedback information.',
  },
)

export type FeedbackSchema = Static<typeof FeedbackSchemaSchema>

export const FeedbackListSchemaSchema = Type.Array(FeedbackSchemaSchema, {
  ref: 'feedbackListSchema',
  description: 'A list of feedback items.',
})

export type FeedbackListSchema = Static<typeof FeedbackListSchemaSchema>

export const ProvideFeedbackSchemaSchema = Type.Object(
  {
    category: Type.String({ description: 'The category of the feedback.', examples: ['UI/UX'] }),
    userType: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The type of user providing the feedback.',
          examples: ['developer'],
        }),
        Type.Null(),
      ]),
    ),
    difficultyScore: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'A score indicating the difficulty experienced by the user.',
          examples: [5],
        }),
        Type.Null(),
      ]),
    ),
    positive: Type.Optional(
      Type.Union([
        Type.String({
          description: 'This field is for users to mention what they liked.',
          examples: ['Easy to navigate.'],
        }),
        Type.Null(),
      ]),
    ),
    areasForImprovement: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Details aspects of the service or product that could benefit from enhancements or modifications. Aids in pinpointing areas needing attention for improvement.',
          examples: ['Slow response time.'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'provideFeedbackSchema',
    additionalProperties: false,
    description: 'Schema representing the creation of feedback information.',
  },
)

export type ProvideFeedbackSchema = Static<typeof ProvideFeedbackSchemaSchema>

export const LicenseUpdateSchemaSchema = Type.Object(
  { token: Type.String({ description: 'The actual license token.' }) },
  {
    ref: 'licenseUpdateSchema',
    additionalProperties: false,
    description: 'A model representing a set license token.',
  },
)

export type LicenseUpdateSchema = Static<typeof LicenseUpdateSchemaSchema>

export const LicenseReadSchemaSchema = Type.Object(
  {
    token: Type.Optional(Type.String({ description: 'The actual license token.' })),
    isValid: Type.Boolean({ description: 'Whether the license is valid or not.' }),
    customer: Type.Optional(
      Type.String({
        description:
          'Name of the customer that owns the license. This is the name of the company that purchased the license.',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'Type of license.' })),
    instanceName: Type.Optional(
      Type.String({ description: 'Name of the Unleash instance where this license is valid.' }),
    ),
    instanceId: Type.Optional(
      Type.String({
        description: 'Identifier of the Unleash instance where this license is valid.',
      }),
    ),
    plan: Type.Optional(Type.String({ description: 'Name of plan that the license is for.' })),
    resources: Type.Optional(
      Type.Object(
        {
          seats: Type.Optional(Type.Number({ description: 'Number of seats in the license.' })),
          releaseTemplates: Type.Optional(
            Type.Number({ description: 'Number of release templates in the license.' }),
          ),
          edgeInstances: Type.Optional(
            Type.Number({ description: 'Number of Edge instances in the license.' }),
          ),
          readOnlyUsers: Type.Optional(
            Type.Number({ description: 'Number of read-only users in the license.' }),
          ),
        },
        { additionalProperties: false, description: 'The resources available in the license.' },
      ),
    ),
    expireAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date when the license expires.',
        examples: ['2023-07-31T13:33:02Z'],
      }),
    ),
    issuedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date when the license was issued.',
        examples: ['2023-07-31T13:33:02Z'],
      }),
    ),
  },
  {
    ref: 'licenseReadSchema',
    additionalProperties: false,
    description: 'A model representing a license response.',
  },
)

export type LicenseReadSchema = Static<typeof LicenseReadSchemaSchema>

export const LicenseCheckSchemaSchema = Type.Object(
  {
    isValid: Type.Boolean({
      description: 'Whether or not the current Unleash license is considered valid',
    }),
    message: Type.Optional(
      Type.String({
        description: 'Message describing the current state of the Unleash license',
        examples: ['Your license expired 3 days ago'],
      }),
    ),
    messageType: Type.Optional(
      Type.Union([Type.Literal('info'), Type.Literal('warning'), Type.Literal('error')], {
        description: 'Type of messages, whether it is an informative or a warning',
        examples: ['info'],
      }),
    ),
  },
  {
    ref: 'licenseCheckSchema',
    additionalProperties: false,
    description: 'A model representing a license check response.',
  },
)

export type LicenseCheckSchema = Static<typeof LicenseCheckSchemaSchema>

export const EdgeLicenseStateSchemaSchema = Type.Object(
  {
    edgeLicenseState: Type.Union(
      [Type.Literal('Valid'), Type.Literal('Invalid'), Type.Literal('Expired')],
      { description: 'State of the current Enterprise Edge license' },
    ),
  },
  {
    ref: 'edgeLicenseStateSchema',
    additionalProperties: false,
    description: 'A model representing the Edge license state response.',
  },
)

export type EdgeLicenseStateSchema = Static<typeof EdgeLicenseStateSchemaSchema>

export const GithubRepositoriesSchemaSchema = Type.Object(
  {
    repositories: Type.Array(Type.String(), {
      description: 'Names of the repositories the GitHub App installation can access.',
      examples: [['unleash', 'unleash-client-node']],
    }),
  },
  {
    ref: 'githubRepositoriesSchema',
    additionalProperties: false,
    description: 'The GitHub repositories the GitHub integration can access.',
  },
)

export type GithubRepositoriesSchema = Static<typeof GithubRepositoriesSchemaSchema>

export const LicensedUserSchemaSchema = Type.Object(
  {
    date: Type.String({
      format: 'date-time',
      description: 'The date associated with the licensed users count.',
      examples: ['2024-10-01T00:00:00.000Z'],
    }),
    count: Type.Integer({
      minimum: 0,
      description: 'The count of licensed users on the given date.',
      examples: [100],
    }),
  },
  {
    ref: 'licensedUserSchema',
    additionalProperties: false,
    description: 'A schema representing a single licensed user data point.',
  },
)

export type LicensedUserSchema = Static<typeof LicensedUserSchemaSchema>

export const LicensedUsersSchemaSchema = Type.Object(
  {
    seatCount: Type.Integer({
      minimum: 0,
      description:
        'The total number of licensed seats currently available for this Unleash instance.',
      examples: [25],
    }),
    licensedUsers: Type.Object(
      {
        history: Type.Array(LicensedUserSchemaSchema, {
          description: 'A monthly history of licensed user counts.',
        }),
        current: Type.Integer({
          minimum: 0,
          description: 'The current number of licenses in use.',
          examples: [25],
        }),
      },
      { description: 'An object containing historical and current licensed user data.' },
    ),
  },
  {
    ref: 'licensedUsersSchema',
    additionalProperties: false,
    description: 'A response model representing user license data.',
  },
)

export type LicensedUsersSchema = Static<typeof LicensedUsersSchemaSchema>

export const SignalSchemaSchema = Type.Object(
  {
    id: Type.Integer({
      minimum: 1,
      description:
        "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
      examples: [7],
    }),
    payload: Type.Optional(
      Type.Object(
        {},
        { description: 'The payload of the signal.', examples: [{ cpu: 92, memory: 85 }] },
      ),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time of when the signal was created.',
      examples: ['2023-12-27T13:37:00+01:00'],
    }),
    source: Type.Literal('signal-endpoint', {
      description:
        'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
      examples: ['signal-endpoint'],
    }),
    sourceId: Type.Integer({
      description:
        'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
      examples: [1337],
    }),
    createdBySourceTokenId: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The ID of the source token that created this signal. Only present if the signal was created by a signal endpoint.',
          examples: [1337],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'signalSchema',
    additionalProperties: false,
    description: 'An object describing a signal.',
  },
)

export type SignalSchema = Static<typeof SignalSchemaSchema>

export const SignalsSchemaSchema = Type.Object(
  { signals: Type.Array(SignalSchemaSchema, { description: 'A list of signals.' }) },
  {
    ref: 'signalsSchema',
    additionalProperties: false,
    description: 'A response model with a list of signals.',
  },
)

export type SignalsSchema = Static<typeof SignalsSchemaSchema>

export const CreateActionSchemaSchema = Type.Object(
  {
    action: Type.String({
      description: 'The name of the action to execute',
      examples: ['disable-feature'],
    }),
    sortOrder: Type.Integer({
      minimum: 1,
      description: 'The order in which the action should be executed',
      examples: [1],
    }),
    executionParams: Type.Optional(
      Type.Any({
        description: 'A map of parameters to pass to the action',
        examples: [{ featureName: 'my-feature' }],
        default: {},
      }),
    ),
  },
  {
    ref: 'createActionSchema',
    additionalProperties: false,
    description: 'Represents a single action',
  },
)

export type CreateActionSchema = Static<typeof CreateActionSchemaSchema>

export const CreateActionsSchemaSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the action set',
      examples: ['Disable new features'],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The description of the action set',
          examples: ['Disables new features when error rate is above threshold'],
        }),
        Type.Null(),
      ]),
    ),
    actorId: Type.Integer({
      minimum: 1,
      description: 'The id of the service account that will execute the action',
      examples: [12],
    }),
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether this action set is enabled or not',
        examples: [true],
        default: true,
      }),
    ),
    actions: Type.Array(CreateActionSchemaSchema, {
      description:
        'The list of actions to execute in sequential order when the action set is triggered',
    }),
    match: Type.Object(
      {
        source: Type.Literal('signal-endpoint', {
          description: 'Match the source of the signal',
          examples: ['signal-endpoint'],
        }),
        sourceId: Type.Number({
          description: 'Match the source id of the signal',
          examples: [123],
        }),
        payload: Type.Any({
          description: 'Match the payload of the signal',
          examples: [{ type: 'error-rate-above-threshold' }],
        }),
      },
      {
        additionalProperties: false,
        description: 'Defines a matching rule for the signal that will trigger the action set',
      },
    ),
  },
  {
    ref: 'createActionsSchema',
    additionalProperties: false,
    description: 'An action set defines actions that Unleash performs when a signal is matched.',
  },
)

export type CreateActionsSchema = Static<typeof CreateActionsSchemaSchema>

export const ActionSchemaSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, description: 'The id of the action set', examples: [1] }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time of when the action was created.',
      examples: ['2023-12-27T13:37:00+01:00'],
    }),
    createdByUserId: Type.Integer({
      description: 'The id of user that created this action set',
      examples: [1],
    }),
    action: Type.String({
      description: 'The name of the action to execute',
      examples: ['disable-feature'],
    }),
    sortOrder: Type.Integer({
      minimum: 1,
      description: 'The order in which the action should be executed',
      examples: [1],
    }),
    executionParams: Type.Optional(
      Type.Any({
        description: 'A map of parameters to pass to the action',
        examples: [{ featureName: 'my-feature' }],
        default: {},
      }),
    ),
  },
  {
    ref: 'actionSchema',
    additionalProperties: false,
    description: 'Represents a single action response',
  },
)

export type ActionSchema = Static<typeof ActionSchemaSchema>

export const ActionsSchemaSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, description: 'The ID of the action set.', examples: [1] }),
    project: Type.String({
      description: 'The project that this action set belongs to.',
      examples: ['default'],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time of when the action set was created.',
      examples: ['2023-12-27T13:37:00+01:00'],
    }),
    createdByUserId: Type.Integer({
      description: 'The ID of the user that created this action set.',
      examples: [1],
    }),
    name: Type.String({
      description: 'The name of the action set',
      examples: ['Disable new features'],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The description of the action set',
          examples: ['Disables new features when error rate is above threshold'],
        }),
        Type.Null(),
      ]),
    ),
    actorId: Type.Integer({
      minimum: 1,
      description: 'The id of the service account that will execute the action',
      examples: [12],
    }),
    enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether this action set is enabled or not',
        examples: [true],
        default: true,
      }),
    ),
    actions: Type.Array(ActionSchemaSchema, {
      description:
        'The list of actions to execute in sequential order when the action set is triggered.',
    }),
    match: Type.Object(
      {
        source: Type.Literal('signal-endpoint', {
          description: 'Match the source of the signal',
          examples: ['signal-endpoint'],
        }),
        sourceId: Type.Number({
          description: 'Match the source id of the signal',
          examples: [123],
        }),
        payload: Type.Any({
          description: 'Match the payload of the signal',
          examples: [{ type: 'error-rate-above-threshold' }],
        }),
      },
      {
        additionalProperties: false,
        description: 'Defines a matching rule for the signal that will trigger the action set',
      },
    ),
  },
  {
    ref: 'actionsSchema',
    additionalProperties: false,
    description: 'A response model with an identifiable action set.',
  },
)

export type ActionsSchema = Static<typeof ActionsSchemaSchema>

export const ActionsListSchemaSchema = Type.Object(
  { actions: Type.Array(ActionsSchemaSchema, { description: 'A list of action sets.' }) },
  {
    ref: 'actionsListSchema',
    additionalProperties: false,
    description: 'A response model with a list of action sets.',
  },
)

export type ActionsListSchema = Static<typeof ActionsListSchemaSchema>

export const InstanceInsightsSchemaSchema = Type.Object(
  {
    userTrends: Type.Array(
      Type.Object(
        {
          date: Type.String({
            format: 'date-time',
            description:
              'A UTC date when the stats were captured. Time is the very end of a given day.',
            examples: ['2024-01-12T23:59:59.999Z'],
          }),
          total: Type.Number({
            description: 'The number of actual Unleash users on a particular day',
            examples: [100],
          }),
          active: Type.Number({
            description: 'The number of active Unleash users on a particular day',
            examples: [98],
          }),
          inactive: Type.Number({
            description: 'The number of inactive Unleash users on a particular day',
            examples: [2],
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'How number of users changed over time' },
    ),
    flagTrends: Type.Array(
      Type.Object(
        {
          date: Type.String({
            format: 'date-time',
            description:
              'A UTC date when the stats were captured. Time is the very end of a given day.',
            examples: ['2024-01-12T23:59:59.999Z'],
          }),
          total: Type.Number({
            description: 'The number of all flags on a particular day',
            examples: [100],
          }),
          active: Type.Number({
            description: 'The number of active flags on a particular day',
            examples: [98],
          }),
          stale: Type.Number({
            description: 'The number of user marked stale flags on a particular day',
            examples: [0],
          }),
          potentiallyStale: Type.Number({
            description:
              'The number of time calculated potentially stale flags on a particular day',
            examples: [2],
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'How number of flags changed over time' },
    ),
    projectFlagTrends: Type.Array(
      Type.Object(
        {
          week: Type.String({
            description: 'Year and week in a given year for which the stats were calculated',
            examples: ['2024-40'],
          }),
          project: Type.String({
            description: 'Project id of the project the flag trends belong to',
            examples: ['default'],
          }),
          health: Type.Number({
            description: 'Use `technicalDebt` instead.',
            examples: [50],
            deprecated: true,
          }),
          technicalDebt: Type.Optional(
            Type.Number({
              minimum: 0,
              maximum: 100,
              description:
                "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt) on a scale from 0 to 100",
              examples: [20],
            }),
          ),
          timeToProduction: Type.Optional(
            Type.Number({
              description:
                'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
              examples: [10],
            }),
          ),
          date: Type.String({
            format: 'date-time',
            description:
              'A UTC date when the stats were captured. Time is the very end of a given day.',
            examples: ['2024-01-12T23:59:59.999Z'],
          }),
          total: Type.Number({
            description: 'The number of all flags on a particular day',
            examples: [100],
          }),
          active: Type.Number({
            description: 'The number of active flags on a particular day',
            examples: [98],
          }),
          stale: Type.Number({
            description: 'The number of user marked stale flags on a particular day',
            examples: [0],
          }),
          potentiallyStale: Type.Number({
            description:
              'The number of time calculated potentially stale flags on a particular day',
            examples: [2],
          }),
          users: Type.Optional(
            Type.Number({
              description: 'The number of users who have access to the project',
              examples: [30],
            }),
          ),
        },
        { additionalProperties: false },
      ),
      { description: 'How number of flags per project changed over time' },
    ),
    metricsSummaryTrends: Type.Array(
      Type.Object(
        {
          week: Type.String({
            description:
              'Year and week in a given year for which the metrics summary was calculated',
            examples: ['2024-01'],
          }),
          date: Type.String({
            format: 'date-time',
            description:
              'A UTC date when metrics summary was captured. Time is the very end of a given day.',
            examples: ['2024-01-12T23:59:59.999Z'],
          }),
          project: Type.String({
            description: 'Project id of the project the impressions summary belong to',
            examples: ['default'],
          }),
          totalRequests: Type.Number({
            description: 'Total number of times all project flags were requested ',
            examples: [50],
          }),
          totalYes: Type.Number({
            description:
              'Total number of times all project flags were exposed across all environments',
            examples: [50],
          }),
          totalNo: Type.Number({
            description:
              'Total number of times all project flags were not exposed across all environments',
            examples: [50],
          }),
          totalApps: Type.Number({
            description: 'Total number of applications the impression data belong to',
            examples: [50],
          }),
          totalFlags: Type.Number({
            description: 'Total number of flags the impression data belong to',
            examples: [50],
          }),
          totalEnvironments: Type.Number({
            description: 'Total number of environments the impression data belong to',
            examples: [50],
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'How metrics data per project changed over time' },
    ),
    environmentTypeTrends: Type.Array(
      Type.Object(
        {
          date: Type.String({
            format: 'date-time',
            description:
              'A UTC date when the stats were captured. Time is the very end of a given day.',
            examples: ['2024-01-12T23:59:59.999Z'],
          }),
          week: Type.String({
            description: 'Year and week in a given year for which the stats were calculated',
            examples: ['2024-01'],
          }),
          environmentType: Type.String({
            description: 'Environment type the data belongs too',
            examples: ['production'],
          }),
          totalUpdates: Type.Number({
            description:
              'Total number of times configuration has been updated in the environment type ',
            examples: [50],
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'How updates per environment type changed over time' },
    ),
    lifecycleTrends: Type.Array(
      Type.Object(
        {
          week: Type.String({
            description: 'Year and week in a given year for which the stats were calculated',
            examples: ['2024-15'],
          }),
          date: Type.String({
            format: 'date-time',
            description:
              'A UTC date when the stats were captured. Time is the very end of a given week.',
            examples: ['2024-04-12T23:59:59.999Z'],
          }),
          newProductionFlags: Type.Number({
            description: 'Number of flags that entered production during this week',
            examples: [5],
          }),
          project: Type.String({
            description: 'Project id that the flags belong to',
            examples: ['default'],
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'Weekly count of new flags entering production' },
    ),
    creationArchiveTrends: Type.Array(
      Type.Object(
        {
          week: Type.String({
            description: 'Year and week in a given year for which the stats were calculated',
            examples: ['2024-15'],
          }),
          date: Type.String({
            format: 'date-time',
            description:
              'A UTC date when the stats were captured. Time is the very end of a given week.',
            examples: ['2024-04-12T23:59:59.999Z'],
          }),
          project: Type.String({
            description: 'Project id that the flags belong to',
            examples: ['default'],
          }),
          createdFlags: Type.Record(Type.String(), Type.Number({ minimum: 0 }), {
            description: 'Count of newly created flags by flag type',
            examples: [{ experiment: 5, release: 2, operational: 1 }],
          }),
          archivedFlags: Type.Number({
            minimum: 0,
            description: 'Total count of archived flags during this week',
            examples: [3],
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'Weekly count of created vs archived flags by project and flag type' },
    ),
  },
  {
    ref: 'instanceInsightsSchema',
    additionalProperties: false,
    description:
      "A summary of this Unleash instance's usage statistics, including user and flag counts, and trends over time.",
  },
)

export type InstanceInsightsSchema = Static<typeof InstanceInsightsSchemaSchema>

export const LifecycleTrendsSchemaSchema = Type.Object(
  {
    lifecycleTrends: Type.Object(
      {
        develop: Type.Object(
          {
            totalFlags: Type.Number({ examples: [35] }),
            medianDaysInCurrentStage: Type.Number({ examples: [28] }),
            medianDaysHistorically: Type.Number({ examples: [25] }),
            categories: Type.Object(
              {
                experimental: Type.Object(
                  {
                    flagsOlderThanWeek: Type.Number({ examples: [15] }),
                    newFlagsThisWeek: Type.Number({ examples: [13] }),
                  },
                  { additionalProperties: false },
                ),
                release: Type.Object(
                  {
                    flagsOlderThanWeek: Type.Number({ examples: [13] }),
                    newFlagsThisWeek: Type.Number({ examples: [0] }),
                  },
                  { additionalProperties: false },
                ),
                permanent: Type.Object(
                  {
                    flagsOlderThanWeek: Type.Number({ examples: [7] }),
                    newFlagsThisWeek: Type.Number({ examples: [0] }),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        production: Type.Object(
          {
            totalFlags: Type.Number({ examples: [10] }),
            medianDaysInCurrentStage: Type.Number({ examples: [14] }),
            medianDaysHistorically: Type.Number({ examples: [12] }),
            categories: Type.Object(
              {
                experimental: Type.Object(
                  {
                    flagsOlderThanWeek: Type.Number({ examples: [2] }),
                    newFlagsThisWeek: Type.Number({ examples: [5] }),
                  },
                  { additionalProperties: false },
                ),
                release: Type.Object(
                  {
                    flagsOlderThanWeek: Type.Number({ examples: [2] }),
                    newFlagsThisWeek: Type.Number({ examples: [1] }),
                  },
                  { additionalProperties: false },
                ),
                permanent: Type.Object(
                  {
                    flagsOlderThanWeek: Type.Number({ examples: [3] }),
                    newFlagsThisWeek: Type.Number({ examples: [0] }),
                  },
                  { additionalProperties: false },
                ),
              },
              { additionalProperties: false },
            ),
          },
          { additionalProperties: false },
        ),
        cleanup: Type.Object(
          {
            totalFlags: Type.Number({ examples: [5] }),
            medianDaysInCurrentStage: Type.Number({ examples: [16] }),
            medianDaysHistorically: Type.Number({ examples: [18] }),
            categories: Type.Object(
              {
                experimental: Type.Object(
                  {
                    flagsOlderThanWeek: Type.Number({ examples: [0] }),
                    newFlagsThisWeek: Type.Number({ examples: [3] }),
                  },
                  { additionalProperties: false },
                ),
                release: Type.Object(
                  {
                    flagsOlderThanWeek: Type.Number({ examples: [0] }),
                    newFlagsThisWeek: Type.Number({ examples: [1] }),
                  },
                  { additionalProperties: false },
                ),
                permanent: Type.Object(
                  {
                    flagsOlderThanWeek: Type.Number({ examples: [1] }),
                    newFlagsThisWeek: Type.Number({ examples: [0] }),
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
    ref: 'lifecycleTrendsSchema',
    additionalProperties: false,
    description: 'Aggregated view of feature flag lifecycle trends across environments',
  },
)

export type LifecycleTrendsSchema = Static<typeof LifecycleTrendsSchemaSchema>

export const SignalEndpointSignalSchemaSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
        examples: [7],
      }),
    ),
    payload: Type.Optional(
      Type.Object(
        {},
        { description: 'The payload of the signal.', examples: [{ cpu: 92, memory: 85 }] },
      ),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time of when the signal was created.',
      examples: ['2023-12-27T13:37:00+01:00'],
    }),
    source: Type.Literal('signal-endpoint', {
      description:
        'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
      examples: ['signal-endpoint'],
    }),
    sourceId: Type.Integer({
      description:
        'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
      examples: [1337],
    }),
    tokenName: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name of the token used to register this signal.',
          examples: ['signal-endpoint-token'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'signalEndpointSignalSchema',
    additionalProperties: false,
    description: 'An object describing a signal originated from a signal endpoint.',
  },
)

export type SignalEndpointSignalSchema = Static<typeof SignalEndpointSignalSchemaSchema>

export const SignalEndpointSignalsSchemaSchema = Type.Object(
  {
    signalEndpointSignals: Type.Array(SignalEndpointSignalSchemaSchema, {
      description: 'A list of signals originated from a signals endpoint.',
    }),
  },
  {
    ref: 'signalEndpointSignalsSchema',
    additionalProperties: false,
    description: 'A response model with a list of signals originated from a signals endpoint.',
  },
)

export type SignalEndpointSignalsSchema = Static<typeof SignalEndpointSignalsSchemaSchema>

export const ActionEventSchemaSchema = Type.Object(
  {
    id: Type.Integer({ minimum: 1, description: 'The id of the action set', examples: [1] }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time of when the action was created.',
      examples: ['2023-12-27T13:37:00+01:00'],
    }),
    createdByUserId: Type.Integer({
      description: 'The id of user that created this action set',
      examples: [1],
    }),
    action: Type.String({
      description: 'The name of the action to execute',
      examples: ['disable-feature'],
    }),
    sortOrder: Type.Integer({
      minimum: 1,
      description: 'The order in which the action should be executed',
      examples: [1],
    }),
    executionParams: Type.Optional(
      Type.Any({
        description: 'A map of parameters to pass to the action',
        examples: [{ featureName: 'my-feature' }],
        default: {},
      }),
    ),
    state: Type.Union(
      [
        Type.Literal('not started'),
        Type.Literal('started'),
        Type.Literal('success'),
        Type.Literal('failed'),
      ],
      {
        description:
          'The state of the action. Can be one of `not started`, `started`, `success`, or `failed`.',
      },
    ),
    details: Type.Optional(
      Type.Union([
        Type.String({ description: 'The details of the action event, if any.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'actionEventSchema',
    additionalProperties: false,
    description: 'An object describing an action event.',
  },
)

export type ActionEventSchema = Static<typeof ActionEventSchemaSchema>

export const ActionSetEventSchemaSchema = Type.Object(
  {
    id: Type.Integer({
      minimum: 1,
      description:
        "The action set event's ID. Action set event IDs are incrementing integers. In other words, a more recently created action set event will always have a higher ID than an older one.",
      examples: [7],
    }),
    actionSetId: Type.Integer({
      description: 'The ID of the action set that the action set event belongs to.',
      examples: [42],
    }),
    signalId: Type.Integer({
      description: 'The ID of the signal that triggered this action set event.',
      examples: [1337],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description:
        'The date and time of when the action set event was created. In other words, the date and time of when the action set started executing.',
      examples: ['2023-12-27T13:37:00+01:00'],
    }),
    state: Type.Union([Type.Literal('started'), Type.Literal('success'), Type.Literal('failed')], {
      description:
        'The state of the action set event. Can be one of `started`, `success`, or `failed`.',
      examples: ['started'],
    }),
    signal: SignalSchemaSchema,
    actionSet: Type.Object(
      {
        id: Type.Integer({ minimum: 1, description: 'The ID of the action set.', examples: [1] }),
        project: Type.String({
          description: 'The project that this action set belongs to.',
          examples: ['default'],
        }),
        createdAt: Type.String({
          format: 'date-time',
          description: 'The date and time of when the action set was created.',
          examples: ['2023-12-27T13:37:00+01:00'],
        }),
        createdByUserId: Type.Integer({
          description: 'The ID of the user that created this action set.',
          examples: [1],
        }),
        name: Type.String({
          description: 'The name of the action set',
          examples: ['Disable new features'],
        }),
        description: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The description of the action set',
              examples: ['Disables new features when error rate is above threshold'],
            }),
            Type.Null(),
          ]),
        ),
        actorId: Type.Integer({
          minimum: 1,
          description: 'The id of the service account that will execute the action',
          examples: [12],
        }),
        enabled: Type.Optional(
          Type.Boolean({
            description: 'Whether this action set is enabled or not',
            examples: [true],
            default: true,
          }),
        ),
        actions: Type.Array(ActionEventSchemaSchema, {
          description:
            'The list of actions executed in sequential order when the action set was triggered, decorated with the individual action states.',
        }),
        match: Type.Object(
          {
            source: Type.Literal('signal-endpoint', {
              description: 'Match the source of the signal',
              examples: ['signal-endpoint'],
            }),
            sourceId: Type.Number({
              description: 'Match the source id of the signal',
              examples: [123],
            }),
            payload: Type.Any({
              description: 'Match the payload of the signal',
              examples: [{ type: 'error-rate-above-threshold' }],
            }),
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
  {
    ref: 'actionSetEventSchema',
    additionalProperties: false,
    description: 'An object describing an action event.',
  },
)

export type ActionSetEventSchema = Static<typeof ActionSetEventSchemaSchema>

export const ActionSetEventsSchemaSchema = Type.Object(
  {
    actionSetEvents: Type.Array(ActionSetEventSchemaSchema, {
      description: 'A list of action set events.',
    }),
  },
  {
    ref: 'actionSetEventsSchema',
    additionalProperties: false,
    description: 'A response model with a list of action set events.',
  },
)

export type ActionSetEventsSchema = Static<typeof ActionSetEventsSchemaSchema>

export const ActionDefinitionParameterSchemaSchema = Type.Object(
  {
    name: Type.Union(
      [
        Type.Literal('project'),
        Type.Literal('environment'),
        Type.Literal('featureName'),
        Type.Literal('tag'),
      ],
      { description: 'The name of the parameter.', examples: ['project'] },
    ),
    label: Type.String({ description: 'The label of the parameter.', examples: ['Param name'] }),
    type: Type.Union([Type.Literal('select'), Type.Literal('hidden')], {
      description: 'The parameter type.',
      examples: ['select'],
    }),
    optional: Type.Optional(
      Type.Boolean({
        description: 'Whether the parameter is optional.',
        examples: [true],
        default: true,
      }),
    ),
    options: Type.Optional(
      Type.Array(Type.String({ examples: ['default'] }), {
        description: 'Lists of options to be used for the parameter.',
      }),
    ),
  },
  {
    ref: 'actionDefinitionParameterSchema',
    additionalProperties: false,
    description: 'Defines a parameter for an action.',
  },
)

export type ActionDefinitionParameterSchema = Static<typeof ActionDefinitionParameterSchemaSchema>

export const ActionDefinitionSchemaSchema = Type.Object(
  {
    label: Type.String({ description: 'The label of the action.', examples: ['Enable a feature'] }),
    description: Type.String({
      description: 'A description for the action.',
      examples: ['Enable a feature flag in a specific environment.'],
    }),
    category: Type.String({
      description: 'The category of the action.',
      examples: ['Feature flags'],
    }),
    permissions: Type.Array(Type.String(), {
      description: 'The permissions required to perform the action.',
      examples: [['UPDATE_FEATURE']],
    }),
    parameters: Type.Array(ActionDefinitionParameterSchemaSchema, {
      description: 'The parameters required to perform the action.',
    }),
  },
  {
    ref: 'actionDefinitionSchema',
    additionalProperties: false,
    description: 'Configuration of a single action and its parameters.',
  },
)

export type ActionDefinitionSchema = Static<typeof ActionDefinitionSchemaSchema>

export const ActionDefinitionsConfigSchemaSchema = Type.Object(
  {
    TOGGLE_FEATURE_ON: Type.Optional(ActionDefinitionSchemaSchema),
    TOGGLE_FEATURE_OFF: Type.Optional(ActionDefinitionSchemaSchema),
    TOGGLE_FEATURES_ON_BY_TAG: Type.Optional(ActionDefinitionSchemaSchema),
    TOGGLE_FEATURES_OFF_BY_TAG: Type.Optional(ActionDefinitionSchemaSchema),
  },
  {
    ref: 'actionDefinitionsConfigSchema',
    additionalProperties: false,
    description: 'Configuration of different actions and their parameters.',
  },
)

export type ActionDefinitionsConfigSchema = Static<typeof ActionDefinitionsConfigSchemaSchema>

export const ToggleFeatureActionSchemaSchema = Type.Object(
  {
    project: Type.String({ description: 'The project where the feature is located' }),
    environment: Type.String({ description: 'The environment we want to target' }),
    featureName: Type.String({ description: 'The name of the feature we want to target' }),
  },
  { ref: 'toggleFeatureActionSchema', description: 'Input data required for the action' },
)

export type ToggleFeatureActionSchema = Static<typeof ToggleFeatureActionSchemaSchema>

export const ToggleFeaturesByTagActionSchemaSchema = Type.Object(
  {
    project: Type.String({
      description: 'The project where the feature is located',
      examples: ['default'],
    }),
    environment: Type.String({
      description: 'The environment we want to target',
      examples: ['development'],
    }),
    tag: Type.String({
      description: 'The tag we want to target, in the following format: `[TAG_TYPE]:[TAG_VALUE]`',
      examples: ['simple:tag'],
    }),
  },
  { ref: 'toggleFeaturesByTagActionSchema', description: 'Input data required for the action' },
)

export type ToggleFeaturesByTagActionSchema = Static<typeof ToggleFeaturesByTagActionSchemaSchema>

export const TrafficUsageApiDataSchemaSchema = Type.Object(
  {
    days: Type.Array(
      Type.Object({
        day: Type.String({
          format: 'date-time',
          description: 'The day of the period for which the usage is recorded',
          examples: ['2023-04-19T00:00:00.000Z'],
        }),
        trafficTypes: Type.Array(
          Type.Object({
            group: Type.String({
              description: 'The traffic group',
              examples: ['successful-requests'],
            }),
            count: Type.Number({ description: 'The number of requests', examples: [100] }),
          }),
          { description: 'Contains the recorded data usage for each type of traffic group' },
        ),
      }),
      {
        description:
          'An array containing each day in the selected period that has data usage recorded',
      },
    ),
    apiPath: Type.String({
      description: 'The path of the API that the recorded data usage is for',
      examples: ['/api/client/features'],
    }),
  },
  {
    ref: 'trafficUsageApiDataSchema',
    additionalProperties: false,
    description:
      'Contains the recorded data usage for each API path, segmented by day and type of traffic',
  },
)

export type TrafficUsageApiDataSchema = Static<typeof TrafficUsageApiDataSchemaSchema>

export const TrafficUsageApiMonthlyDataSchemaSchema = Type.Object(
  {
    months: Type.Array(
      Type.Object(
        {
          month: Type.String({
            pattern: '^[0-9]{4}-[0-9]{2}$',
            description: 'The month this data usage is recorded for',
            examples: ['2023-04'],
          }),
          trafficTypes: Type.Array(
            Type.Object(
              {
                group: Type.String({
                  description: 'The traffic group',
                  examples: ['successful-requests'],
                }),
                count: Type.Number({ description: 'The number of requests', examples: [100] }),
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
    apiPath: Type.String({
      description: 'The path of the API that the recorded data usage is for',
      examples: ['/api/client/features'],
    }),
  },
  {
    ref: 'trafficUsageApiMonthlyDataSchema',
    additionalProperties: false,
    description:
      'Contains the recorded data usage for each API path, segmented by month and type of traffic',
  },
)

export type TrafficUsageApiMonthlyDataSchema = Static<typeof TrafficUsageApiMonthlyDataSchemaSchema>

export const TrafficUsageDataSegmentedCombinedSchemaSchema = Type.Object(
  {
    grouping: Type.Union([Type.Literal('monthly'), Type.Literal('daily')], {
      description: 'Whether the data is aggregated by month or by day.',
      examples: ['monthly'],
    }),
    dateRange: Type.Object(
      {
        from: Type.String({
          format: 'date',
          description: 'The start of the dateRange',
          examples: ['2023-04-01'],
        }),
        to: Type.String({
          format: 'date',
          description: 'The end of the dateRange',
          examples: ['2023-04-30'],
        }),
      },
      {
        additionalProperties: false,
        description:
          'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
      },
    ),
    apiData: Type.Array(
      Type.Object(
        {
          apiPath: Type.String({ description: 'The API path', examples: ['/api/client'] }),
          dataPoints: Type.Array(
            Type.Object(
              {
                period: Type.String({
                  pattern: '^\\d{4}-\\d{2}(-\\d{2})?$',
                  description:
                    'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
                  examples: ['2023-04-01'],
                }),
                trafficTypes: Type.Array(
                  Type.Object(
                    {
                      group: Type.String({
                        description: 'The type of traffic',
                        examples: ['successful-requests'],
                      }),
                      count: Type.Integer({
                        minimum: 0,
                        description: 'The number of requests',
                        examples: [42],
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
    ref: 'trafficUsageDataSegmentedCombinedSchema',
    additionalProperties: false,
    description:
      'Contains the recorded data usage for each API path, segmented by day/month and type of traffic',
  },
)

export type TrafficUsageDataSegmentedCombinedSchema = Static<
  typeof TrafficUsageDataSegmentedCombinedSchemaSchema
>

export const MeteredConnectionsSchemaSchema = Type.Object(
  {
    grouping: Type.Union([Type.Literal('monthly'), Type.Literal('daily')], {
      description: 'Whether the data is aggregated by month or by day.',
      examples: ['monthly'],
    }),
    dateRange: Type.Object(
      {
        from: Type.String({
          format: 'date',
          description: 'The start of the dateRange',
          examples: ['2023-04-01'],
        }),
        to: Type.String({
          format: 'date',
          description: 'The end of the dateRange',
          examples: ['2023-04-30'],
        }),
      },
      {
        additionalProperties: false,
        description:
          'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
      },
    ),
    apiData: Type.Array(
      Type.Object(
        {
          meteredGroup: Type.String({
            description:
              'The metered group representing charging unit in the organization using Unleash',
            examples: ['default'],
          }),
          dataPoints: Type.Array(
            Type.Object(
              {
                period: Type.String({
                  pattern: '^\\d{4}-\\d{2}(-\\d{2})?$',
                  description:
                    'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
                  examples: ['2023-04-01'],
                }),
                connections: Type.Number({
                  minimum: 0,
                  description:
                    'Number of connections. 1 connection = 7200 backend SDK requests per day',
                  examples: [10.5],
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
    ref: 'meteredConnectionsSchema',
    additionalProperties: false,
    description: 'Contains the recorded metered groups connections segmented by day/month',
  },
)

export type MeteredConnectionsSchema = Static<typeof MeteredConnectionsSchemaSchema>

export const MeteredRequestsSchemaSchema = Type.Object(
  {
    grouping: Type.Union([Type.Literal('monthly'), Type.Literal('daily')], {
      description: 'Whether the data is aggregated by month or by day.',
      examples: ['monthly'],
    }),
    dateRange: Type.Object(
      {
        from: Type.String({
          format: 'date',
          description: 'The start of the dateRange',
          examples: ['2023-04-01'],
        }),
        to: Type.String({
          format: 'date',
          description: 'The end of the dateRange',
          examples: ['2023-04-30'],
        }),
      },
      {
        additionalProperties: false,
        description:
          'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
      },
    ),
    apiData: Type.Array(
      Type.Object(
        {
          meteredGroup: Type.String({
            description:
              'The metered group representing charging unit in the organization using Unleash',
            examples: ['default'],
          }),
          dataPoints: Type.Array(
            Type.Object(
              {
                period: Type.String({
                  pattern: '^\\d{4}-\\d{2}(-\\d{2})?$',
                  description:
                    'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
                  examples: ['2023-04-01'],
                }),
                requests: Type.Number({
                  minimum: 0,
                  description: 'Number of requests',
                  examples: [1200],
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
    ref: 'meteredRequestsSchema',
    additionalProperties: false,
    description: 'Contains the recorded metered groups requests segmented by day/month',
  },
)

export type MeteredRequestsSchema = Static<typeof MeteredRequestsSchemaSchema>

export const ScimSettingsSchemaSchema = Type.Object(
  {
    enabled: Type.Boolean({
      description: 'Whether SCIM provisioning is currently enabled.',
      examples: [true],
    }),
    hasToken: Type.Boolean({
      description: 'Whether a SCIM provisioning API token is currently set.',
      examples: [true],
    }),
  },
  {
    ref: 'scimSettingsSchema',
    additionalProperties: false,
    description: 'An object describing settings for SCIM provisioning.',
  },
)

export type ScimSettingsSchema = Static<typeof ScimSettingsSchemaSchema>

export const SetScimSettingsSchemaSchema = Type.Object(
  {
    enabled: Type.Boolean({
      description: 'Whether SCIM provisioning is currently enabled.',
      examples: [true],
    }),
  },
  {
    ref: 'setScimSettingsSchema',
    description: 'An object describing settings for SCIM provisioning.',
  },
)

export type SetScimSettingsSchema = Static<typeof SetScimSettingsSchemaSchema>

export const RemoteMcpSettingsSchemaSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether the remote MCP server is currently enabled.' }),
    feedbackOptIn: Type.Optional(
      Type.Boolean({
        description:
          'Experimental: Whether the instance has opted in to sharing remote MCP usage feedback with Unleash. If not set, it defaults to `true` (opted in).',
      }),
    ),
  },
  {
    ref: 'remoteMcpSettingsSchema',
    additionalProperties: false,
    description: 'An object describing the remote MCP server settings.',
  },
)

export type RemoteMcpSettingsSchema = Static<typeof RemoteMcpSettingsSchemaSchema>

export const UpsertPayloadSchemaSchemaSchema = Type.Object(
  {
    schema: Type.Record(Type.String(), Type.Any(), {
      description: 'A JSON Schema document, draft 2020-12.',
      examples: [
        { type: 'object', properties: { model: { type: 'string' } }, required: ['model'] },
      ],
    }),
  },
  {
    ref: 'upsertPayloadSchemaSchema',
    description: 'The schema that the variant payloads of a feature flag have to match.',
  },
)

export type UpsertPayloadSchemaSchema = Static<typeof UpsertPayloadSchemaSchemaSchema>

export const ValidateVariantPayloadsSchemaSchema = Type.Object(
  {
    payloads: Type.Array(
      Type.Object(
        {
          variantName: Type.String({
            description: 'The name of the variant the payload belongs to.',
            examples: ['blue'],
          }),
          value: Type.String({
            description: 'The json payload of the variant, as text.',
            examples: ['{"model":"gpt-5"}'],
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
    ref: 'validateVariantPayloadsSchema',
    additionalProperties: false,
    description: 'The json variant payloads you are about to save to a feature flag.',
  },
)

export type ValidateVariantPayloadsSchema = Static<typeof ValidateVariantPayloadsSchemaSchema>

export const VariantPayloadsValidationSchemaSchema = Type.Object(
  {
    nonMatchingPayloads: Type.Array(
      Type.Object(
        {
          variantName: Type.String({ examples: ['blue'] }),
          value: Type.String({
            description: 'The payload as it was sent.',
            examples: ['{"color":1}'],
          }),
          error: Type.String({
            description:
              'Why the payload is not accepted: it is not valid JSON, or it does not match the schema.',
            examples: ['data/color must be string'],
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
    ref: 'variantPayloadsValidationSchema',
    additionalProperties: false,
    description:
      'The result of validating json variant payloads you are about to save against the payload schema of a feature flag.',
  },
)

export type VariantPayloadsValidationSchema = Static<typeof VariantPayloadsValidationSchemaSchema>

export const PayloadSchemaValidationSchemaSchema = Type.Object(
  {
    nonMatchingPayloads: Type.Array(
      Type.Object(
        {
          source: Type.Object(
            {
              kind: Type.Union([
                Type.Literal('strategy'),
                Type.Literal('changeRequest'),
                Type.Literal('releasePlan'),
              ]),
              id: Type.String({
                description:
                  'The strategy id, the change request id, or the milestone strategy id, depending on the kind.',
                examples: ['01JYJ7V6A6WJ2XM3Z7Q5S1K9RT'],
              }),
            },
            {
              additionalProperties: false,
              description:
                'Where the payload is stored: a strategy of the flag, a pending change request, or a milestone strategy of a release plan on the flag.',
            },
          ),
          variantName: Type.String({ examples: ['blue'] }),
          value: Type.String({
            description: 'The stored json payload.',
            examples: ['{"color":1}'],
          }),
          error: Type.String({
            description: 'Why the payload does not match the schema.',
            examples: ['data/color must be string'],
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
    ref: 'payloadSchemaValidationSchema',
    additionalProperties: false,
    description:
      'The result of validating a payload schema you are about to set against the stored json variant payloads of a feature flag.',
  },
)

export type PayloadSchemaValidationSchema = Static<typeof PayloadSchemaValidationSchemaSchema>

export const InferredPayloadSchemaPropertySchemaSchema = Type.Cyclic(
  {
    InferredPayloadSchemaPropertySchemaSchema: Type.Object(
      {
        type: Type.Optional(
          Type.Union(
            [
              Type.Union([
                Type.Literal('boolean'),
                Type.Literal('integer'),
                Type.Literal('number'),
                Type.Literal('string'),
                Type.Literal('object'),
                Type.Literal('array'),
              ]),
              Type.Array(
                Type.Union([
                  Type.Literal('boolean'),
                  Type.Literal('integer'),
                  Type.Literal('number'),
                  Type.Literal('string'),
                  Type.Literal('object'),
                  Type.Literal('array'),
                  Type.Literal('null'),
                ]),
                { minItems: 2, maxItems: 2 },
              ),
            ],
            {
              description:
                'The JSON type of the value. A pair of a type and `null` when some payloads have `null` there.',
              examples: [['string', 'null']],
            },
          ),
        ),
        properties: Type.Optional(
          Type.Record(Type.String(), Type.Ref('InferredPayloadSchemaPropertySchemaSchema'), {
            description: 'The schemas of the properties of an object value, by property name.',
          }),
        ),
        required: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The properties of an object value that every stored payload has with a non-null value.',
            examples: [['color']],
          }),
        ),
        items: Type.Optional(
          Type.Ref('InferredPayloadSchemaPropertySchemaSchema', {
            description: 'The schema of the items of an array value.',
          }),
        ),
        format: Type.Optional(
          Type.Union(
            [
              Type.Literal('date-time'),
              Type.Literal('uuid'),
              Type.Literal('email'),
              Type.Literal('uri'),
            ],
            {
              description:
                'The format of a string value. Present when every stored string value there has it.',
              examples: ['date-time'],
            },
          ),
        ),
        enum: Type.Optional(
          Type.Array(Type.Union([Type.String(), Type.Null()]), {
            description:
              'The values a string value is limited to. Present when the stored payloads repeat a few short values there. Includes `null` when the value is nullable.',
            examples: [['eu', 'us']],
          }),
        ),
        default: Type.Optional(
          Type.Union([Type.String(), Type.Number(), Type.Boolean()], {
            description:
              'The value every stored payload has there. Present only on values the payload is required to have.',
            examples: ['blue'],
          }),
        ),
      },
      {
        additionalProperties: false,
        description:
          'A JSON Schema, draft 2020-12, inferred for one value in the json variant payloads stored for a feature flag. Empty when the stored payloads hold values of different types there, so any value matches.',
      },
    ),
  },
  'InferredPayloadSchemaPropertySchemaSchema',
  { ref: 'inferredPayloadSchemaPropertySchema' },
)

export type InferredPayloadSchemaPropertySchema = Static<
  typeof InferredPayloadSchemaPropertySchemaSchema
>

export const InferredPayloadSchemaSchemaSchema = Type.Object(
  {
    schema: Type.Object(
      {
        type: Type.Optional(
          Type.Union([Type.Literal('object'), Type.Literal('array')], {
            description:
              'The JSON type of the payloads. Absent when the flag has no stored json variant payloads, or some are objects and others are arrays, so any of them matches.',
          }),
        ),
        properties: Type.Optional(
          Type.Record(Type.String(), InferredPayloadSchemaPropertySchemaSchema, {
            description:
              'The schemas of the properties of object payloads, by property name. Absent when the flag has no stored json object payloads.',
          }),
        ),
        required: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The properties that every stored object payload has with a non-null value. Absent when the flag has no stored json object payloads.',
            examples: [['color']],
          }),
        ),
        items: Type.Optional(InferredPayloadSchemaPropertySchemaSchema),
        examples: Type.Array(Type.Union([Type.Any(), Type.Array(Type.Any())]), {
          description: 'Every distinct stored json variant payload.',
          examples: [[{ color: 'blue' }, { color: 'red' }]],
        }),
      },
      {
        additionalProperties: false,
        description:
          'A JSON Schema document, draft 2020-12, that every stored json variant payload matches.',
        examples: [
          {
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
        ],
      },
    ),
  },
  {
    ref: 'inferredPayloadSchemaSchema',
    additionalProperties: false,
    description:
      'A payload schema inferred from the json variant payloads stored for a feature flag.',
  },
)

export type InferredPayloadSchemaSchema = Static<typeof InferredPayloadSchemaSchemaSchema>

export const ScimTokenSchemaSchema = Type.Object(
  {
    token: Type.String({
      description:
        'The token used for SCIM API authentication. Can be revoked at a later stage by generating a new one.',
      examples: ['xyzrandomstring'],
    }),
  },
  {
    ref: 'scimTokenSchema',
    additionalProperties: false,
    description: 'An object describing a SCIM provisioning API token.',
  },
)

export type ScimTokenSchema = Static<typeof ScimTokenSchemaSchema>

export const ChangeRequestPlaygroundRequestSchemaSchema = Type.Object(
  { context: SdkContextSchemaSchema },
  {
    ref: 'changeRequestPlaygroundRequestSchema',
    description:
      'Data for the playground API to evaluate flags with change request applied in preview mode',
  },
)

export type ChangeRequestPlaygroundRequestSchema = Static<
  typeof ChangeRequestPlaygroundRequestSchemaSchema
>

export const SamlSettingsResponseSchemaSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Literal(true, {
        description: 'Whether to enable or disable SAML 2.0 for this instance',
        examples: [true],
      }),
    ),
    entityId: Type.Optional(
      Type.String({
        description: 'The SAML 2.0 entity ID',
        examples: ['http://localhost:8080/auth/realms/master'],
      }),
    ),
    signOnUrl: Type.Optional(
      Type.String({
        description: 'Which URL to use for Single Sign On',
        examples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
      }),
    ),
    certificate: Type.Optional(
      Type.String({
        description: 'The X509 certificate used to validate requests',
        examples: [
          'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
        ],
      }),
    ),
    signOutUrl: Type.Optional(
      Type.String({
        description: 'Which URL to use for Single Sign Out',
        examples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
      }),
    ),
    spCertificate: Type.Optional(
      Type.String({
        description: 'Signing certificate for sign out requests',
        examples: [
          'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
        ],
      }),
    ),
    autoCreate: Type.Optional(
      Type.Boolean({
        description:
          'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
        examples: [true],
      }),
    ),
    emailDomains: Type.Optional(
      Type.String({
        description:
          'A comma separated list of email domains that Unleash will auto create user accounts for.',
        examples: ['getunleash.io,unleash-hosted.com'],
      }),
    ),
    defaultRootRole: Type.Optional(
      Type.Union([Type.Literal('Viewer'), Type.Literal('Editor'), Type.Literal('Admin')], {
        description: 'Assign this root role to auto created users',
        examples: ['Editor'],
      }),
    ),
    defaultRootRoleId: Type.Optional(
      Type.Number({
        description:
          'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
        examples: [2],
      }),
    ),
    enableGroupSyncing: Type.Optional(
      Type.Boolean({
        description:
          'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
        examples: [false],
      }),
    ),
    groupJsonPath: Type.Optional(
      Type.String({
        description:
          'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
        examples: ['groups'],
      }),
    ),
  },
  { ref: 'samlSettingsResponseSchema', description: 'Response for SAML settings' },
)

export type SamlSettingsResponseSchema = Static<typeof SamlSettingsResponseSchemaSchema>

export const OidcSettingsResponseSchemaSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Literal(true, {
        description: 'Whether to enable or disable OpenID Connect for this instance',
        examples: [true],
      }),
    ),
    discoverUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
        examples: ['https://myoidchost.azure.com/.well-known/openid-configuration'],
      }),
    ),
    clientId: Type.Optional(
      Type.String({
        description: 'The OIDC client ID of this application.',
        examples: ['FB87266D-CDDB-4BCF-BB1F-8392FD0EDC1B'],
      }),
    ),
    secret: Type.Optional(
      Type.String({
        description: 'Shared secret from OpenID server. Used to authenticate login requests',
        examples: ['qjcVfeFjEfoYAF3AEsX2IMUWYuUzAbXO'],
      }),
    ),
    autoCreate: Type.Optional(
      Type.Boolean({ description: 'Auto create users based on email addresses from login tokens' }),
    ),
    enableSingleSignOut: Type.Optional(
      Type.Boolean({
        description:
          'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
      }),
    ),
    defaultRootRole: Type.Optional(
      Type.Union([Type.Literal('Viewer'), Type.Literal('Editor'), Type.Literal('Admin')], {
        description:
          '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
      }),
    ),
    defaultRootRoleId: Type.Optional(
      Type.Number({
        description:
          'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
        examples: [2],
      }),
    ),
    emailDomains: Type.Optional(
      Type.String({
        description:
          'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
        examples: ['getunleash.io,getunleash.ai'],
      }),
    ),
    acrValues: Type.Optional(
      Type.String({
        description:
          'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
        examples: ['urn:okta:loa:2fa:any phr'],
      }),
    ),
    idTokenSigningAlgorithm: Type.Optional(
      Type.Union([Type.Literal('RS256'), Type.Literal('RS384'), Type.Literal('RS512')], {
        description:
          'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
        examples: ['RS256'],
      }),
    ),
    enableGroupSyncing: Type.Optional(
      Type.Boolean({
        description:
          'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
        examples: [false],
      }),
    ),
    groupJsonPath: Type.Optional(
      Type.String({
        description:
          'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
        examples: ['groups'],
      }),
    ),
    addGroupsScope: Type.Optional(
      Type.Boolean({
        description:
          "When enabled Unleash will also request the 'groups' scope as part of the login request.",
        examples: [false],
      }),
    ),
    enablePkce: Type.Optional(
      Type.Boolean({
        description:
          'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
        examples: [false],
      }),
    ),
    extraScopes: Type.Optional(
      Type.String({
        description:
          'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
        examples: ['custom_scope1 custom_scope2'],
      }),
    ),
  },
  { ref: 'oidcSettingsResponseSchema', description: 'Response for OpenID Connect settings' },
)

export type OidcSettingsResponseSchema = Static<typeof OidcSettingsResponseSchemaSchema>

export const SignalQuerySignalSchemaSchema = Type.Object(
  {
    id: Type.Integer({
      minimum: 1,
      description:
        "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
      examples: [7],
    }),
    payload: Type.Optional(
      Type.Object(
        {},
        { description: 'The payload of the signal.', examples: [{ cpu: 92, memory: 85 }] },
      ),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time of when the signal was created.',
      examples: ['2023-12-27T13:37:00+01:00'],
    }),
    source: Type.Literal('signal-endpoint', {
      description:
        'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
      examples: ['signal-endpoint'],
    }),
    sourceId: Type.Integer({
      description:
        'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
      examples: [1337],
    }),
    tokenName: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name of the token used to register this signal.',
          examples: ['signal-endpoint-token'],
        }),
        Type.Null(),
      ]),
    ),
    sourceName: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name of the source that registered this signal.',
          examples: ['cpu-over-90'],
        }),
        Type.Null(),
      ]),
    ),
    sourceDescription: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A more detailed description of the source that registered this signal.',
          examples: ['Notifies when CPU usage is over 90%.'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'signalQuerySignalSchema',
    additionalProperties: false,
    description: 'An object describing a signal enriched with source data.',
  },
)

export type SignalQuerySignalSchema = Static<typeof SignalQuerySignalSchemaSchema>

export const SignalQueryResponseSchemaSchema = Type.Object(
  {
    signals: Type.Array(SignalQuerySignalSchemaSchema, { description: 'The list of signals' }),
    total: Type.Integer({ minimum: 0, description: 'The total count of signals', examples: [842] }),
  },
  {
    ref: 'signalQueryResponseSchema',
    additionalProperties: false,
    description: 'A list of signals that have been registered by the system',
  },
)

export type SignalQueryResponseSchema = Static<typeof SignalQueryResponseSchemaSchema>

export const CreateReleasePlanMilestoneStrategySchemaSchema = Type.Object(
  {
    sortOrder: Type.Number({
      description: 'The order of the strategy in the list',
      examples: [9999],
    }),
    title: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A descriptive title for the strategy',
          examples: ['Gradual Rollout 25-Prod'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the strategy type', examples: ['flexibleRollout'] }),
    ),
    strategyName: Type.Optional(
      Type.String({
        description: 'The name of the strategy type',
        examples: ['flexibleRollout'],
        deprecated: true,
      }),
    ),
    parameters: Type.Optional(ParametersSchemaSchema),
    constraints: Type.Optional(
      Type.Array(ConstraintSchemaSchema, {
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
        examples: [
          [
            {
              values: ['1', '2'],
              inverted: false,
              operator: 'IN',
              contextName: 'appName',
              caseInsensitive: false,
            },
          ],
        ],
      }),
    ),
    variants: Type.Optional(
      Type.Array(CreateStrategyVariantSchemaSchema, { description: 'Strategy level variants' }),
    ),
    segments: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'Ids of segments to use for this strategy',
        examples: [[1, 2]],
      }),
    ),
  },
  {
    ref: 'createReleasePlanMilestoneStrategySchema',
    description: 'Schema representing the creation of a release plan milestone strategy.',
  },
)

export type CreateReleasePlanMilestoneStrategySchema = Static<
  typeof CreateReleasePlanMilestoneStrategySchemaSchema
>

export const CreateReleasePlanMilestoneSchemaSchema = Type.Object(
  {
    name: Type.String({ description: 'The name of the milestone.', examples: ['My milestone'] }),
    sortOrder: Type.Integer({
      description: 'The order of the milestone in the release plan.',
      examples: [1],
    }),
    strategies: Type.Optional(
      Type.Array(CreateReleasePlanMilestoneStrategySchemaSchema, {
        description: 'A list of strategies that are attached to this milestone.',
      }),
    ),
    transitionCondition: Type.Optional(
      Type.Union(
        [
          Type.Object(
            {
              type: Type.Optional(
                Type.Literal('time', {
                  description:
                    'Discriminator for time-based transitions. Omitting it means time-based.',
                  examples: ['time'],
                }),
              ),
              intervalMinutes: Type.Integer({
                minimum: 1,
                description: 'The interval in minutes before transitioning',
                examples: [30],
              }),
            },
            {
              additionalProperties: false,
              description: 'Transition after a fixed amount of time from milestone start',
            },
          ),
          Type.Object(
            {
              type: Type.Literal('exposure', {
                description: 'Discriminator for exposure-based transitions',
                examples: ['exposure'],
              }),
              minimumExposures: Type.Integer({
                minimum: 1,
                description:
                  'The total number of enabled evaluations of the feature required before transitioning',
                examples: [1000],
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
  {
    ref: 'createReleasePlanMilestoneSchema',
    description: 'Schema representing the creation of a release plan milestone.',
  },
)

export type CreateReleasePlanMilestoneSchema = Static<typeof CreateReleasePlanMilestoneSchemaSchema>

export const CreateReleasePlanTemplateSchemaSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the release template.',
      examples: ['My release plan'],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A description of the release template.',
          examples: ['This is my release plan'],
        }),
        Type.Null(),
      ]),
    ),
    milestones: Type.Optional(
      Type.Array(CreateReleasePlanMilestoneSchemaSchema, {
        description: 'A list of the milestones in this release template.',
      }),
    ),
  },
  {
    ref: 'createReleasePlanTemplateSchema',
    description: 'Schema representing the creation of a release template.',
  },
)

export type CreateReleasePlanTemplateSchema = Static<typeof CreateReleasePlanTemplateSchemaSchema>

export const UpdateReleasePlanTemplateSchemaSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the release template.',
      examples: ['My release plan'],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A description of the release template.',
          examples: ['This is my release plan'],
        }),
        Type.Null(),
      ]),
    ),
    milestones: Type.Optional(
      Type.Union([
        Type.Array(CreateReleasePlanMilestoneSchemaSchema, {
          description: 'A list of the milestones in this release template.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'updateReleasePlanTemplateSchema',
    description: 'Schema representing the update of a release template.',
  },
)

export type UpdateReleasePlanTemplateSchema = Static<typeof UpdateReleasePlanTemplateSchemaSchema>

export const ReplaceReleasePlanMilestoneStrategySchemaSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the strategy type', examples: ['flexibleRollout'] }),
    ),
    title: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A descriptive title for the strategy',
          examples: ['Gradual Rollout 25-Prod'],
        }),
        Type.Null(),
      ]),
    ),
    sortOrder: Type.Number({
      description: 'The order of the strategy in the list',
      examples: [9999],
    }),
    constraints: Type.Optional(
      Type.Array(ConstraintSchemaSchema, {
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
        examples: [
          [
            {
              values: ['1', '2'],
              inverted: false,
              operator: 'IN',
              contextName: 'appName',
              caseInsensitive: false,
            },
          ],
        ],
      }),
    ),
    variants: Type.Optional(
      Type.Array(CreateStrategyVariantSchemaSchema, { description: 'Strategy level variants' }),
    ),
    parameters: Type.Optional(ParametersSchemaSchema),
    segments: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'Ids of segments to use for this strategy',
        examples: [[1, 2]],
      }),
    ),
    strategyName: Type.Optional(
      Type.String({
        description: 'The name of the strategy type',
        examples: ['flexibleRollout'],
        deprecated: true,
      }),
    ),
  },
  {
    ref: 'replaceReleasePlanMilestoneStrategySchema',
    description:
      'A replacement strategy supplied when updating a milestone. The parent milestone supplies the milestoneId.',
  },
)

export type ReplaceReleasePlanMilestoneStrategySchema = Static<
  typeof ReplaceReleasePlanMilestoneStrategySchemaSchema
>

export const UpdateReleasePlanMilestoneSchemaSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the milestone.', examples: ['My milestone'] }),
    ),
    sortOrder: Type.Optional(
      Type.Integer({
        description: 'The order of the milestone in the release plan.',
        examples: [1],
      }),
    ),
    releasePlanDefinitionId: Type.String({
      description: 'The ID of the release plan/template that this milestone belongs to.',
      examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
    }),
    strategies: Type.Optional(
      Type.Array(ReplaceReleasePlanMilestoneStrategySchemaSchema, {
        description: 'A list of strategies that are attached to this milestone.',
      }),
    ),
  },
  {
    ref: 'updateReleasePlanMilestoneSchema',
    description: 'Schema representing the update of a release plan milestone.',
  },
)

export type UpdateReleasePlanMilestoneSchema = Static<typeof UpdateReleasePlanMilestoneSchemaSchema>

export const UpdateReleasePlanMilestoneStrategySchemaSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: "The milestone strategy's ID. Milestone strategy IDs are ulids.",
        examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
    ),
    milestoneId: Type.String({
      description: 'The ID of the milestone that this strategy belongs to.',
      examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
    }),
    sortOrder: Type.Number({
      description: 'The order of the strategy in the list',
      examples: [9999],
    }),
    title: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A descriptive title for the strategy',
          examples: ['Gradual Rollout 25-Prod'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the strategy type', examples: ['flexibleRollout'] }),
    ),
    strategyName: Type.Optional(
      Type.String({
        description: 'Deprecated alias for name. Use name instead.',
        examples: ['flexibleRollout'],
        deprecated: true,
      }),
    ),
    parameters: Type.Optional(ParametersSchemaSchema),
    constraints: Type.Optional(
      Type.Array(ConstraintSchemaSchema, {
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
        examples: [
          [
            {
              values: ['1', '2'],
              inverted: false,
              operator: 'IN',
              contextName: 'appName',
              caseInsensitive: false,
            },
          ],
        ],
      }),
    ),
    variants: Type.Optional(
      Type.Array(CreateStrategyVariantSchemaSchema, { description: 'Strategy level variants' }),
    ),
    segments: Type.Optional(
      Type.Array(Type.Number(), {
        description: 'Ids of segments to use for this strategy',
        examples: [[1, 2]],
      }),
    ),
  },
  {
    ref: 'updateReleasePlanMilestoneStrategySchema',
    description: 'Schema representing the update of a release plan milestone.',
  },
)

export type UpdateReleasePlanMilestoneStrategySchema = Static<
  typeof UpdateReleasePlanMilestoneStrategySchemaSchema
>

export const EdgeEndpointTrafficSchemaSchema = Type.Object(
  {
    requests200: Type.Optional(Type.Number({ minimum: 0, description: 'Number of 20x requests' })),
    requests304: Type.Optional(Type.Number({ minimum: 0, description: 'Number of 30x requests' })),
  },
  {
    ref: 'edgeEndpointTrafficSchema',
    additionalProperties: false,
    description: 'Represents traffic data for a single endpoint in Edge',
  },
)

export type EdgeEndpointTrafficSchema = Static<typeof EdgeEndpointTrafficSchemaSchema>

export const EdgeProcessMetricsSchemaSchema = Type.Object(
  {
    cpuUsage: Type.Number({
      minimum: 0,
      description: 'CPU usage, in seconds, since start of process.',
      examples: [54.54],
    }),
    memoryUsage: Type.Number({
      minimum: 0,
      description: 'Current process_resident_memory (in bytes) usage.',
      examples: [34000432],
    }),
  },
  { ref: 'edgeProcessMetricsSchema', description: 'Represents Edge instance resource usage data.' },
)

export type EdgeProcessMetricsSchema = Static<typeof EdgeProcessMetricsSchemaSchema>

export const EdgeLatencyMetricsSchemaSchema = Type.Object(
  {
    avg: Type.Number({ minimum: 0, description: 'Average time per request in milliseconds.' }),
    count: Type.Number({ minimum: 0, description: 'Total number of requests made.' }),
    p99: Type.Number({
      minimum: 0,
      description: '99% of requests finished within this amount of milliseconds.',
      examples: [34.5],
    }),
  },
  {
    ref: 'edgeLatencyMetricsSchema',
    additionalProperties: false,
    description: 'Representing latency for an Edge operation.',
  },
)

export type EdgeLatencyMetricsSchema = Static<typeof EdgeLatencyMetricsSchemaSchema>

export const EdgeInstanceTrafficSchemaSchema = Type.Object(
  {
    get: Type.Record(Type.String(), Type.Union([EdgeLatencyMetricsSchemaSchema, Type.Null()]), {
      description: 'A map containing GET requests.',
    }),
    post: Type.Record(Type.String(), Type.Union([EdgeLatencyMetricsSchemaSchema, Type.Null()]), {
      description: 'A map containing POST requests.',
    }),
    accessDenied: Type.Record(
      Type.String(),
      Type.Union([EdgeLatencyMetricsSchemaSchema, Type.Null()]),
      { description: 'A map containing requests that were denied.' },
    ),
    cachedResponses: Type.Record(
      Type.String(),
      Type.Union([EdgeLatencyMetricsSchemaSchema, Type.Null()]),
      { description: 'A map containing requests that had cached responses.' },
    ),
  },
  {
    ref: 'edgeInstanceTrafficSchema',
    additionalProperties: false,
    description:
      'Represents requests to the Edge instance (/api/client/features, /api/frontend, etc.)',
  },
)

export type EdgeInstanceTrafficSchema = Static<typeof EdgeInstanceTrafficSchemaSchema>

export const EdgeUpstreamLatencySchemaSchema = Type.Object(
  {
    features: EdgeLatencyMetricsSchemaSchema,
    metrics: EdgeLatencyMetricsSchemaSchema,
    edge: EdgeLatencyMetricsSchemaSchema,
  },
  {
    ref: 'edgeUpstreamLatencySchema',
    additionalProperties: false,
    description:
      'Latencies for upstream actions from Edge (downloading/syncing new features, uploading metrics, uploading instance data)',
  },
)

export type EdgeUpstreamLatencySchema = Static<typeof EdgeUpstreamLatencySchemaSchema>

export const EdgeRequestStatsSchemaSchema = Type.Object(
  {
    '/api/client/features': Type.Optional(EdgeEndpointTrafficSchemaSchema),
    '/api/frontend': Type.Optional(EdgeEndpointTrafficSchemaSchema),
    '/api/proxy': Type.Optional(EdgeEndpointTrafficSchemaSchema),
    '/api/client/metrics': Type.Optional(EdgeEndpointTrafficSchemaSchema),
    '/api/client/metrics/bulk': Type.Optional(EdgeEndpointTrafficSchemaSchema),
    '/api/client/metrics/edge': Type.Optional(EdgeEndpointTrafficSchemaSchema),
  },
  { ref: 'edgeRequestStatsSchema', description: 'Represents Edge traffic data.' },
)

export type EdgeRequestStatsSchema = Static<typeof EdgeRequestStatsSchemaSchema>

export const ConsumptionDataPointSchemaSchema = Type.Object(
  {
    interval: Type.Array(Type.Integer(), {
      minItems: 2,
      maxItems: 2,
      description: 'Time interval in milliseconds [start, end].',
      examples: [[0, 15000]],
    }),
    requests: Type.Number({ description: 'Number of requests in this interval' }),
  },
  { ref: 'consumptionDataPointSchema' },
)

export type ConsumptionDataPointSchema = Static<typeof ConsumptionDataPointSchemaSchema>

export const MeteredGroupConsumptionSchemaSchema = Type.Object(
  {
    meteredGroup: Type.String({ description: 'Name of the metered group', examples: ['default'] }),
    dataPoints: Type.Array(ConsumptionDataPointSchemaSchema, {
      description: 'Array of consumption data points',
    }),
  },
  { ref: 'meteredGroupConsumptionSchema' },
)

export type MeteredGroupConsumptionSchema = Static<typeof MeteredGroupConsumptionSchemaSchema>

export const ConnectionConsumptionSchemaSchema = Type.Object(
  {
    features: Type.Array(MeteredGroupConsumptionSchemaSchema, {
      description: 'Feature consumption data points',
    }),
    metrics: Type.Array(MeteredGroupConsumptionSchemaSchema, {
      description: 'Metrics consumption data points',
    }),
  },
  { ref: 'connectionConsumptionSchema' },
)

export type ConnectionConsumptionSchema = Static<typeof ConnectionConsumptionSchemaSchema>

export const RequestConsumptionSchemaSchema = Type.Array(
  Type.Object({
    meteredGroup: Type.String({ description: 'Name of the metered group', examples: ['default'] }),
    requests: Type.Number({
      description: 'Total number of requests for this metered group',
      examples: [10000],
    }),
  }),
  { ref: 'requestConsumptionSchema' },
)

export type RequestConsumptionSchema = Static<typeof RequestConsumptionSchemaSchema>

export const EdgeApiKeyRevisionIdSchemaSchema = Type.Object(
  {
    environment: Type.String({ description: 'The Unleash Environment this apiKey is synced for' }),
    projects: Type.Array(Type.String(), {
      description: 'The list of projects this key is valid for or * if valid for all projects',
    }),
    revisionId: Type.Number({
      minimum: 0,
      description: "The revision id of Edge's last successful sync of this key",
    }),
    lastUpdated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp of the last successful sync of this key',
      }),
    ),
  },
  { ref: 'edgeApiKeyRevisionIdSchema', description: 'Represents Edge sync state of api keys' },
)

export type EdgeApiKeyRevisionIdSchema = Static<typeof EdgeApiKeyRevisionIdSchemaSchema>

export const EdgeInstanceDataSchemaSchema = Type.Cyclic(
  {
    EdgeInstanceDataSchemaSchema: Type.Object(
      {
        identifier: Type.String({
          description:
            'The ID of the Edge process, typically a ULID. Newly generated for each restart of the instance.',
          examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
        }),
        appName: Type.String({
          description:
            'The name of the application, configured by the user, typically persistent across restarts of Edge.',
          examples: ['unleash-edge-us-east-1'],
        }),
        region: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Which region the Edge instance is running in. Set to AWS_REGION by default (if present).',
              examples: ['us-east-1'],
            }),
            Type.Null(),
          ]),
        ),
        edgeVersion: Type.String({
          description: 'Which version (semver) of Edge is the Edge instance running.',
          examples: ['19.6.3'],
        }),
        processMetrics: Type.Optional(Type.Union([EdgeProcessMetricsSchemaSchema, Type.Null()])),
        started: Type.String({
          format: 'date-time',
          description: 'RFC3339 timestamp for when the Edge instance was started.',
        }),
        traffic: EdgeInstanceTrafficSchemaSchema,
        latencyUpstream: EdgeUpstreamLatencySchemaSchema,
        enricherMetrics: Type.Optional(
          Type.Union([
            Type.Object(
              {
                traffic: EdgeLatencyMetricsSchemaSchema,
                errors: Type.Integer({ minimum: 0 }),
                timeouts: Type.Integer({ minimum: 0 }),
              },
              {
                additionalProperties: false,
                description: 'Context enrichment request latency, errors, and timeouts.',
              },
            ),
            Type.Null(),
          ]),
        ),
        connectedStreamingClients: Type.Number({
          minimum: 0,
          description: 'How many streaming clients are connected to the Edge instance.',
        }),
        connectedEdges: Type.Array(Type.Ref('EdgeInstanceDataSchemaSchema'), {
          description: 'A list of Edge instances connected to the Edge instance.',
        }),
        requestsSinceLastReport: Type.Optional(EdgeRequestStatsSchemaSchema),
        connectionConsumptionSinceLastReport: Type.Optional(ConnectionConsumptionSchemaSchema),
        requestConsumptionSinceLastReport: Type.Optional(RequestConsumptionSchemaSchema),
        hosting: Type.Optional(
          Type.Union(
            [
              Type.Literal('hosted'),
              Type.Literal('self-hosted'),
              Type.Literal('enterprise-self-hosted'),
            ],
            {
              description:
                'A marker that tells Unleash whether this Edge instance is self-hosted, enterprise self-hosted, or hosted by Unleash.',
            },
          ),
        ),
        apiKeyRevisionIds: Type.Optional(
          Type.Union([
            Type.Array(EdgeApiKeyRevisionIdSchemaSchema, {
              description:
                'List of API keys (represented by their environment and projects) and revision ids to make it easier to track sync state of edge',
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'Represents Edge instance observability data.' },
    ),
  },
  'EdgeInstanceDataSchemaSchema',
  { ref: 'edgeInstanceDataSchema' },
)

export type EdgeInstanceDataSchema = Static<typeof EdgeInstanceDataSchemaSchema>

export const CdnApiTokenSchemaSchema = Type.Object(
  {
    tokenName: Type.String({ description: 'The name of the token.', examples: ['token-64522'] }),
    project: Type.Optional(
      Type.String({
        description:
          'The project that the token should be valid for. Defaults to "*" meaning every project.',
        examples: ['project-851'],
      }),
    ),
    environment: Type.String({
      description: 'The environment that the token should be valid for.',
      examples: ['development'],
    }),
    expiresAt: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The time when this token should expire.',
          examples: ['2023-07-04T11:26:24+02:00'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'cdnApiTokenSchema', description: 'The data required to create an CDN API token.' },
)

export type CdnApiTokenSchema = Static<typeof CdnApiTokenSchemaSchema>

export const CdnApiTokensSchemaSchema = Type.Object(
  {
    tokens: Type.Optional(
      Type.Array(CdnApiTokenSchemaSchema, { description: 'List of tokens for CDN' }),
    ),
  },
  { ref: 'cdnApiTokensSchema', description: 'List of CDN tokens.' },
)

export type CdnApiTokensSchema = Static<typeof CdnApiTokensSchemaSchema>

export const ChangeRequestReviewerSchemaSchema = Type.Object(
  {
    id: Type.Number({ description: 'Id of the user available to review', examples: [23] }),
    email: Type.String({
      description: 'The email of the approving user',
      examples: ['email@example.com'],
    }),
    username: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The username of the approving user',
          examples: ['unleash-user'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The name of the approving user',
          examples: ['Reviewer Approver'],
        }),
        Type.Null(),
      ]),
    ),
    imageUrl: Type.Optional(
      Type.Union([
        Type.String({ format: 'uri', description: "The URL where the user's image can be found." }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'changeRequestReviewerSchema',
    additionalProperties: false,
    description: 'Information about a user available to review a change request',
  },
)

export type ChangeRequestReviewerSchema = Static<typeof ChangeRequestReviewerSchemaSchema>

export const ChangeRequestAvailableReviewersSchemaSchema = Type.Object(
  {
    reviewers: Type.Array(ChangeRequestReviewerSchemaSchema, {
      description: 'a list of reviewers',
    }),
  },
  {
    ref: 'changeRequestAvailableReviewersSchema',
    additionalProperties: false,
    description: 'A list of users available to review a change request.',
  },
)

export type ChangeRequestAvailableReviewersSchema = Static<
  typeof ChangeRequestAvailableReviewersSchemaSchema
>

export const AvailableImpactMetricsSchemaSchema = Type.Object(
  {
    metrics: Type.Array(
      Type.Object(
        {
          name: Type.String({ description: 'The metric name.', examples: ['http_requests_total'] }),
          help: Type.String({
            description: 'The help text for the metric.',
            examples: ['Total number of HTTP requests.'],
          }),
          displayName: Type.String({
            description: 'A human-readable display name.',
            examples: ['HTTP Requests Total'],
          }),
          source: Type.Union([Type.Literal('internal'), Type.Literal('external')], {
            description: 'Whether this metric comes from an internal or external source.',
            examples: ['internal'],
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'The list of available impact metrics.' },
    ),
  },
  {
    ref: 'availableImpactMetricsSchema',
    additionalProperties: false,
    description: 'Response containing the available impact metrics and their metadata.',
  },
)

export type AvailableImpactMetricsSchema = Static<typeof AvailableImpactMetricsSchemaSchema>

export const ImpactMetricsDataSchemaSchema = Type.Object(
  {
    start: Type.String({
      description: 'The start of the queried time range as a Unix epoch timestamp in seconds.',
      examples: ['1712745600'],
    }),
    end: Type.String({
      description: 'The end of the queried time range as a Unix epoch timestamp in seconds.',
      examples: ['1712832000'],
    }),
    step: Type.String({ description: 'The step interval between data points.', examples: ['15m'] }),
    series: Type.Array(
      Type.Object(
        {
          metric: Type.Record(Type.String(), Type.String(), {
            description: 'Label key-value pairs identifying this series.',
          }),
          data: Type.Array(
            Type.Array(
              Type.Union([
                Type.Number({ description: 'Unix timestamp in seconds.' }),
                Type.String({ description: 'Metric value as a string.' }),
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
    labels: Type.Record(Type.String(), Type.Array(Type.String()), {
      description: 'Available label values for the queried metric, keyed by label name.',
    }),
    debug: Type.Optional(
      Type.Object(
        {
          query: Type.Optional(Type.String({ description: 'The PromQL query that was executed.' })),
          metricType: Type.Optional(Type.String({ description: 'The resolved metric type.' })),
          isTruncated: Type.Optional(
            Type.Boolean({ description: 'Whether the series data was truncated due to limits.' }),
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
    ref: 'impactMetricsDataSchema',
    additionalProperties: false,
    description: 'Response containing time series data from a metrics source.',
  },
)

export type ImpactMetricsDataSchema = Static<typeof ImpactMetricsDataSchemaSchema>

export const ImpactMetricsConfigSchemaSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The unique ULID identifier for this impact metric configuration. Generated automatically if not provided.',
      examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
    metricName: Type.String({
      description:
        'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
      examples: ['unleash_counter_feature_toggle_usage_total'],
    }),
    timeRange: Type.Union(
      [Type.Literal('hour'), Type.Literal('day'), Type.Literal('week'), Type.Literal('month')],
      { description: 'The time range for the metric data.', examples: ['day'] },
    ),
    aggregationMode: Type.Union(
      [
        Type.Literal('rps'),
        Type.Literal('count'),
        Type.Literal('avg'),
        Type.Literal('sum'),
        Type.Literal('p95'),
        Type.Literal('p99'),
        Type.Literal('p50'),
      ],
      { description: 'The aggregation mode for the metric data.', examples: ['rps'] },
    ),
    labelSelectors: Type.Record(Type.String(), Type.Array(Type.String()), {
      description: 'The selected labels and their values for filtering the metric data.',
      examples: [{ environment: ['development'], project: ['default'] }],
    }),
    source: Type.Optional(
      Type.Union([Type.Literal('internal'), Type.Literal('external')], {
        description: 'The Prometheus data source for this metric. Defaults to internal.',
        examples: ['internal'],
      }),
    ),
    displayName: Type.String({
      description: 'The human readable display name of the impact metric',
      examples: ['feature_toggle_usage_total'],
    }),
    yAxisMin: Type.Union([Type.Literal('auto'), Type.Literal('zero')], {
      description: 'Whether the chart should begin at zero on the y-axis.',
      examples: ['auto'],
    }),
    step: Type.Optional(
      Type.Union([
        Type.Union(
          [Type.Literal('1m'), Type.Literal('15m'), Type.Literal('3h'), Type.Literal('1d')],
          {
            description:
              'The step interval for querying metrics data. This is automatically calculated from the timeRange and stored when the metric is created or updated.',
            examples: ['15m'],
          },
        ),
        Type.Null(),
      ]),
    ),
    title: Type.Optional(
      Type.String({
        description: 'Optional title for the impact metric chart.',
        examples: ['Feature Toggle Usage'],
      }),
    ),
    mode: Type.Optional(
      Type.Union([Type.Literal('read'), Type.Literal('write')], {
        description:
          'The access mode for this impact metric configuration: "read" when referenced by a safeguard, "write" otherwise.',
        examples: ['write'],
      }),
    ),
  },
  {
    ref: 'impactMetricsConfigSchema',
    additionalProperties: false,
    description: 'Describes the configuration for a single impact metric chart.',
  },
)

export type ImpactMetricsConfigSchema = Static<typeof ImpactMetricsConfigSchemaSchema>

export const ImpactMetricsConfigListSchemaSchema = Type.Object(
  {
    configs: Type.Array(ImpactMetricsConfigSchemaSchema, {
      description: 'The list of impact metrics configurations.',
    }),
  },
  {
    ref: 'impactMetricsConfigListSchema',
    additionalProperties: false,
    description: 'A list of impact metrics configurations for a feature flag.',
  },
)

export type ImpactMetricsConfigListSchema = Static<typeof ImpactMetricsConfigListSchemaSchema>

export const CreateImpactMetricsConfigSchemaSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'The unique ULID identifier for this impact metric configuration. Generated automatically if not provided.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
    ),
    metricName: Type.String({
      description:
        'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
      examples: ['unleash_counter_feature_toggle_usage_total'],
    }),
    timeRange: Type.Union(
      [Type.Literal('hour'), Type.Literal('day'), Type.Literal('week'), Type.Literal('month')],
      { description: 'The time range for the metric data.', examples: ['day'] },
    ),
    yAxisMin: Type.Union([Type.Literal('auto'), Type.Literal('zero')], {
      description: 'Whether the chart should begin at zero on the y-axis.',
      examples: ['auto'],
    }),
    aggregationMode: Type.Union(
      [
        Type.Literal('rps'),
        Type.Literal('count'),
        Type.Literal('avg'),
        Type.Literal('sum'),
        Type.Literal('p95'),
        Type.Literal('p99'),
        Type.Literal('p50'),
      ],
      { description: 'The aggregation mode for the metric data.', examples: ['rps'] },
    ),
    labelSelectors: Type.Record(Type.String(), Type.Array(Type.String()), {
      description: 'The selected labels and their values for filtering the metric data.',
      examples: [{ environment: ['development'], project: ['default'] }],
    }),
    title: Type.Optional(
      Type.String({
        description: 'Optional title for the impact metric chart.',
        examples: ['Feature Toggle Usage'],
      }),
    ),
    source: Type.Optional(
      Type.Union([Type.Literal('internal'), Type.Literal('external')], {
        description: 'The Prometheus data source for this metric. Defaults to internal.',
        examples: ['internal'],
      }),
    ),
  },
  {
    ref: 'createImpactMetricsConfigSchema',
    description: 'Describes the configuration for a single impact metric chart.',
  },
)

export type CreateImpactMetricsConfigSchema = Static<typeof CreateImpactMetricsConfigSchemaSchema>

export const RegisterImpactMetricSchemaSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^[a-zA-Z_:][a-zA-Z0-9_:]*$',
      maxLength: 200,
      description:
        'The metric name. Must start with a letter or underscore and contain only alphanumerics, underscores or colons.',
      examples: ['checkout_completions'],
    }),
    type: Type.Union([Type.Literal('counter'), Type.Literal('gauge'), Type.Literal('histogram')], {
      description: 'The type of metric to register.',
      examples: ['counter'],
    }),
  },
  {
    ref: 'registerImpactMetricSchema',
    additionalProperties: false,
    description: 'Describes a new impact metric to register with a zero initial value.',
  },
)

export type RegisterImpactMetricSchema = Static<typeof RegisterImpactMetricSchemaSchema>

export const ExternalImpactMetricsSourceSchemaSchema = Type.Object(
  {
    enabled: Type.Boolean({
      description:
        'Whether the external impact-metrics source is active. When `true`, `url` must be a valid non-empty URL.',
      examples: [true],
    }),
    url: Type.Optional(
      Type.String({
        description:
          'Base URL of the external impact-metrics source. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests. Required (non-empty, valid URL) when `enabled` is true; an empty string is discarded when `enabled` is false.',
        examples: ['https://metrics.example.com'],
      }),
    ),
  },
  {
    ref: 'externalImpactMetricsSourceSchema',
    additionalProperties: false,
    description:
      'Configuration for connecting to an external impact-metrics source (any Prometheus-compatible endpoint). A valid URL must be supplied whenever `enabled` is true, including when re-enabling after a previous disable.',
    examples: [{ enabled: true, url: 'https://metrics.example.com' }],
  },
)

export type ExternalImpactMetricsSourceSchema = Static<
  typeof ExternalImpactMetricsSourceSchemaSchema
>

export const SetExternalImpactMetricsSourceSchemaSchema = Type.Object(
  {
    enabled: Type.Boolean({
      description:
        'Whether the external impact-metrics source is active. When `true`, `url` must be a valid non-empty URL.',
      examples: [true],
    }),
    url: Type.Optional(
      Type.String({
        description:
          'Base URL of the external impact-metrics source. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests. Required (non-empty, valid URL) when `enabled` is true; an empty string is discarded when `enabled` is false.',
        examples: ['https://metrics.example.com'],
      }),
    ),
  },
  {
    ref: 'setExternalImpactMetricsSourceSchema',
    additionalProperties: false,
    description:
      'Configuration for connecting to an external impact-metrics source (any Prometheus-compatible endpoint). A valid URL must be supplied whenever `enabled` is true, including when re-enabling after a previous disable.',
    examples: [{ enabled: true, url: 'https://metrics.example.com' }],
  },
)

export type SetExternalImpactMetricsSourceSchema = Static<
  typeof SetExternalImpactMetricsSourceSchemaSchema
>

export const ValidateExternalImpactMetricsSourceSchemaSchema = Type.Object(
  {
    url: Type.String({
      description:
        'Base URL of the external impact-metrics source to test. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests.',
      examples: ['https://metrics.example.com'],
    }),
  },
  {
    ref: 'validateExternalImpactMetricsSourceSchema',
    additionalProperties: false,
    description:
      'Request body for validating an external impact-metrics source URL. The URL is checked on the fly and is not persisted.',
    examples: [{ url: 'https://metrics.example.com' }],
  },
)

export type ValidateExternalImpactMetricsSourceSchema = Static<
  typeof ValidateExternalImpactMetricsSourceSchemaSchema
>

export const ValidateExternalImpactMetricsSourceResultSchemaSchema = Type.Object(
  {
    metrics: Type.Array(Type.String(), {
      description:
        'List of metric names discovered at the supplied URL. Empty when the URL could not be validated.',
      examples: [['http_requests_total', 'process_cpu_seconds_total']],
    }),
    error: Type.Optional(
      Type.String({
        description:
          'Human-readable explanation of why the URL could not be validated. Omitted on success.',
        examples: ['External source returned HTTP 401'],
      }),
    ),
  },
  {
    ref: 'validateExternalImpactMetricsSourceResultSchema',
    additionalProperties: false,
    description:
      'Result of validating an external impact-metrics source URL. The endpoint always returns 200; failures are reported in the `error` field while `metrics` is empty.',
  },
)

export type ValidateExternalImpactMetricsSourceResultSchema = Static<
  typeof ValidateExternalImpactMetricsSourceResultSchemaSchema
>

export const DetailedInvoicesLineSchemaSchema = Type.Object(
  {
    description: Type.String({
      description: 'Description of the line item',
      examples: ['1 x Unleash PAYG Seat (at $75.00 / month)'],
    }),
    quantity: Type.Number({ description: 'Quantity of the item', examples: [1] }),
    totalAmount: Type.Optional(
      Type.Number({
        description: 'Total amount for this line item in minor currency units',
        examples: [7500],
      }),
    ),
    currency: Type.String({ description: 'Currency code', examples: ['usd'] }),
    lookupKey: Type.String({
      description: 'Lookup key identifying the product/pricing',
      examples: ['auth_app_payg_seat'],
    }),
    startDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Optional start date for the metered period',
        examples: ['2025-11-01T00:00:00.000Z'],
      }),
    ),
    endDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Optional end date for the metered period',
        examples: ['2025-11-30T23:59:59.999Z'],
      }),
    ),
    limit: Type.Optional(
      Type.Number({ description: 'Optional limit associated with the line item', examples: [5] }),
    ),
    consumption: Type.Optional(
      Type.Number({
        description: 'Optional consumption associated with the line item',
        examples: [0],
      }),
    ),
    unitPrice: Type.Optional(
      Type.Number({ description: 'Unit price for the line item', examples: [0.05] }),
    ),
  },
  { ref: 'detailedInvoicesLineSchema', additionalProperties: false },
)

export type DetailedInvoicesLineSchema = Static<typeof DetailedInvoicesLineSchemaSchema>

export const DetailedInvoicesSchemaSchema = Type.Object(
  {
    planPrice: Type.Optional(Type.Number({ description: 'The plan price', examples: [50] })),
    planCurrency: Type.Optional(
      Type.String({ description: 'The currency code for the plan price', examples: ['usd'] }),
    ),
    invoices: Type.Array(
      Type.Object(
        {
          invoiceDate: Type.String({
            format: 'date-time',
            description: 'When the invoice was created',
            examples: ['2025-11-01T00:00:00.000Z'],
          }),
          dueDate: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'When the invoice is due',
              examples: ['2025-11-13T00:00:00.000Z'],
            }),
          ),
          periodStart: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Start of the billing period the invoice covers',
              examples: ['2025-11-01T00:00:00.000Z'],
            }),
          ),
          periodEnd: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'End of the billing period the invoice covers',
              examples: ['2025-12-01T00:00:00.000Z'],
            }),
          ),
          status: Type.String({
            description: 'The current status of the invoice',
            examples: ['upcoming'],
          }),
          totalAmount: Type.Number({ description: 'Total amount for the invoice', examples: [80] }),
          subtotal: Type.Number({ description: 'Subtotal amount for the invoice', examples: [70] }),
          currency: Type.String({
            description: 'The currency code for the invoice',
            examples: ['usd'],
          }),
          taxAmount: Type.Number({ description: 'Tax amount for the invoice', examples: [10] }),
          taxPercentage: Type.Number({
            description: 'Tax percentage for the invoice',
            examples: [10],
          }),
          invoiceURL: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'A URL pointing to where the invoice can be found.',
              examples: ['https://invoice.stripe.com/i/acct_.../test_...?'],
            }),
          ),
          invoicePDF: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'A link to a PDF-version of the invoice.',
              examples: ['https://pay.stripe.com/invoice/acct_.../test_.../pdf?s=ap'],
            }),
          ),
          monthText: Type.String({
            description: 'Human-readable month label for the invoice period',
            examples: ['November 2025'],
          }),
          mainLines: Type.Array(DetailedInvoicesLineSchemaSchema, {
            description: 'Primary line items (packages, seats, etc.)',
          }),
          usageLines: Type.Array(DetailedInvoicesLineSchemaSchema, {
            description: 'Usage line items (traffic, consumption usage, overages)',
          }),
        },
        { additionalProperties: false },
      ),
      { description: 'List of invoices with their line items' },
    ),
  },
  {
    ref: 'detailedInvoicesSchema',
    additionalProperties: false,
    description: 'Detailed invoices response with nested line items',
  },
)

export type DetailedInvoicesSchema = Static<typeof DetailedInvoicesSchemaSchema>

export const MilestoneProgressionSchemaSchema = Type.Object(
  {
    sourceMilestone: Type.String({
      description: 'The ID of the source milestone',
      examples: ['milestone-1'],
    }),
    targetMilestone: Type.String({
      description: 'The ID of the target milestone',
      examples: ['milestone-2'],
    }),
    transitionCondition: TransitionConditionSchemaSchema,
  },
  {
    ref: 'milestoneProgressionSchema',
    additionalProperties: false,
    description: 'A milestone progression configuration',
  },
)

export type MilestoneProgressionSchema = Static<typeof MilestoneProgressionSchemaSchema>

export const ChangeMilestoneProgressionSchemaSchema = Type.Object(
  {
    targetMilestone: Type.String({
      description: 'The ID of the target milestone',
      examples: ['11K7NXD655W7R89659K58RE07B'],
    }),
    transitionCondition: TransitionConditionSchemaSchema,
  },
  {
    ref: 'changeMilestoneProgressionSchema',
    description: 'Request body to create or update a milestone progression',
  },
)

export type ChangeMilestoneProgressionSchema = Static<typeof ChangeMilestoneProgressionSchemaSchema>

export const ApproveUserAccessRequestSchemaSchema = Type.Object(
  {
    rootRole: Type.Integer({
      description: 'The ID of the root role to assign to the new user.',
      examples: [2],
    }),
  },
  {
    ref: 'approveUserAccessRequestSchema',
    additionalProperties: false,
    description: 'The data required to approve a user access request.',
  },
)

export type ApproveUserAccessRequestSchema = Static<typeof ApproveUserAccessRequestSchemaSchema>

export const UserAccessRequestSchemaSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique ULID identifier for this user access request.',
      examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
    }),
    email: Type.String({
      description: 'The email address of the user requesting access.',
      examples: ['rocky@planet-erid.com'],
    }),
    requestedAt: Type.String({
      format: 'date-time',
      description: 'The date and time of when the user access was requested.',
      examples: ['2023-12-27T13:37:00+01:00'],
    }),
    imageUrl: Type.Optional(
      Type.String({
        description: 'The URL of the user profile image generated based on the email address.',
        examples: ['https://www.gravatar.com/avatar/abc123'],
      }),
    ),
  },
  {
    ref: 'userAccessRequestSchema',
    additionalProperties: false,
    description: 'An object describing a user access request.',
  },
)

export type UserAccessRequestSchema = Static<typeof UserAccessRequestSchemaSchema>

export const UserAccessRequestsSchemaSchema = Type.Object(
  {
    userAccessRequests: Type.Array(UserAccessRequestSchemaSchema, {
      description: 'A list of user access requests.',
    }),
  },
  {
    ref: 'userAccessRequestsSchema',
    additionalProperties: false,
    description: 'A response model with a list of user access requests.',
  },
)

export type UserAccessRequestsSchema = Static<typeof UserAccessRequestsSchemaSchema>

export const UserAccessLogEntrySchemaSchema = Type.Object(
  {
    user: Type.Object(
      {
        id: Type.Integer({ description: 'The id of the user.', examples: [123] }),
        name: Type.Optional(
          Type.String({ description: 'The name of the user.', examples: ['John Doe'] }),
        ),
        username: Type.Optional(
          Type.String({ description: 'The username of the user.', examples: ['john'] }),
        ),
        email: Type.Optional(
          Type.String({
            description: 'The email of the user.',
            examples: ['john.doe@example.com'],
          }),
        ),
        imageUrl: Type.Optional(
          Type.String({
            description:
              'The URL of the user profile image, derived from their email (a Gravatar).',
            examples: ['https://gravatar.com/avatar/21232f297a57a5a743894a0e4a801fc3'],
          }),
        ),
        rootRole: Type.Optional(
          Type.Integer({
            description:
              'The id of the user root role — their current role for active users, or the role they held at removal for removed users. Resolve it against the `rootRoles` list on the response.',
            examples: [1],
          }),
        ),
      },
      {
        additionalProperties: false,
        description:
          'The user this entry describes. Mirrors the identity fields of an Unleash user so it can be rendered like any other user reference.',
      },
    ),
    status: Type.Union([Type.Literal('added'), Type.Literal('removed')], {
      description: 'Whether the user is currently added to the instance, or has been removed.',
      examples: ['added'],
    }),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the user was added to the instance.',
        examples: ['2023-12-31T23:59:59.999Z'],
      }),
    ),
    removedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the user was removed from the instance. Omitted if the user is still active.',
        examples: ['2024-01-25T11:42:00.345Z'],
      }),
    ),
    performedBy: Type.Optional(
      Type.Object(
        {
          id: Type.Integer({ description: 'The id of the acting user.', examples: [1] }),
          name: Type.Optional(
            Type.String({ description: 'The name of the acting user.', examples: ['John Doe'] }),
          ),
          imageUrl: Type.Optional(
            Type.String({
              description: 'The profile image URL of the acting user.',
              examples: ['https://gravatar.com/avatar/21232f297a57a5a743894a0e4a801fc3'],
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
    ref: 'userAccessLogEntrySchema',
    additionalProperties: false,
    description:
      'A single user access log entry: when a user was added to and/or removed from the Unleash instance, the role they held, and who performed the action.',
  },
)

export type UserAccessLogEntrySchema = Static<typeof UserAccessLogEntrySchemaSchema>

export const UserAccessLogSchemaSchema = Type.Object(
  {
    items: Type.Array(UserAccessLogEntrySchemaSchema, {
      description: 'The list of user access log entries.',
    }),
    total: Type.Integer({
      minimum: 0,
      description: 'The total number of user access log entries.',
      examples: [0],
    }),
  },
  {
    ref: 'userAccessLogSchema',
    additionalProperties: false,
    description: 'A paginated list of user access log entries derived from the audit event stream.',
  },
)

export type UserAccessLogSchema = Static<typeof UserAccessLogSchemaSchema>

export const SurveyAnswersSchemaSchema = Type.Record(
  Type.String(),
  Type.Union([
    Type.Number(),
    Type.Array(Type.String({ maxLength: 200 }), { maxItems: 20 }),
    Type.String({ maxLength: 2000 }),
  ]),
  {
    ref: 'surveyAnswersSchema',
    maxProperties: 10,
    description:
      'Answers keyed by question id of at most 255 characters. Free text is a string, a rating is a number and a multiple choice is a list of strings.',
    examples: [{ satisfaction: 4, why: 'Fast', areas: ['Speed'] }],
  },
)

export type SurveyAnswersSchema = Static<typeof SurveyAnswersSchemaSchema>

export const CreateSurveyResponseSchemaSchema = Type.Object(
  {
    surveyVersion: Type.Integer({
      minimum: 1,
      description:
        'The version of the survey the answers were given to, so responses stay comparable when questions change.',
      examples: [1],
    }),
    environmentId: Type.String({
      minLength: 1,
      maxLength: 100,
      description: 'The environment the survey was answered in.',
      examples: ['production'],
    }),
    respondentId: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'Identifies the respondent across responses.',
        examples: ['8c4b2f1e'],
      }),
    ),
    answers: SurveyAnswersSchemaSchema,
  },
  {
    ref: 'createSurveyResponseSchema',
    additionalProperties: false,
    description: 'A response to a survey.',
  },
)

export type CreateSurveyResponseSchema = Static<typeof CreateSurveyResponseSchemaSchema>

export const SurveyQuestionSchemaSchema = Type.Union(
  [
    Type.Object(
      {
        id: Type.String({
          description: 'Identifies the question. Answers are keyed by it.',
          examples: ['ease'],
        }),
        prompt: Type.String({
          description: 'The question shown to the respondent.',
          examples: ['How easy was it?'],
        }),
        required: Type.Boolean({
          description: 'Whether the respondent must answer the question.',
          examples: [true],
        }),
        type: Type.Literal('free-text', { examples: ['free-text'] }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        id: Type.String({
          description: 'Identifies the question. Answers are keyed by it.',
          examples: ['ease'],
        }),
        prompt: Type.String({
          description: 'The question shown to the respondent.',
          examples: ['How easy was it?'],
        }),
        required: Type.Boolean({
          description: 'Whether the respondent must answer the question.',
          examples: [true],
        }),
        type: Type.Literal('rating', { examples: ['rating'] }),
        scale: Type.Integer({
          minimum: 2,
          maximum: 10,
          description: 'The highest rating a respondent can give.',
          examples: [5],
        }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        id: Type.String({
          description: 'Identifies the question. Answers are keyed by it.',
          examples: ['ease'],
        }),
        prompt: Type.String({
          description: 'The question shown to the respondent.',
          examples: ['How easy was it?'],
        }),
        required: Type.Boolean({
          description: 'Whether the respondent must answer the question.',
          examples: [true],
        }),
        type: Type.Literal('multi-choice', { examples: ['multi-choice'] }),
        options: Type.Array(Type.String({ minLength: 1 }), {
          minItems: 1,
          uniqueItems: true,
          description: 'The options a respondent can choose from.',
          examples: [['Developer', 'PM', 'Other']],
        }),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'surveyQuestionSchema',
    description:
      'A question of a survey. Free text is answered with a string, a rating with a number from 1 to the scale and a multiple choice with a list of the options.',
    examples: [
      { id: 'ease', type: 'rating', prompt: 'How easy was it?', required: true, scale: 5 },
    ],
  },
)

export type SurveyQuestionSchema = Static<typeof SurveyQuestionSchemaSchema>

export const SurveyResponseSchemaSchema = Type.Object(
  {
    id: Type.String({
      description: 'The id of the response.',
      examples: ['01JA8Z3K2M4N5P6Q7R8S9T0V1W'],
    }),
    surveyVersion: Type.Integer({
      minimum: 1,
      description:
        'The version of the survey the answers were given to. Questions may have changed since.',
      examples: [1],
    }),
    respondentId: Type.Union([
      Type.String({
        description: 'Identifies the respondent across responses. Null for anonymous responses.',
        examples: ['8c4b2f1e'],
      }),
      Type.Null(),
    ]),
    answers: SurveyAnswersSchemaSchema,
    createdAt: Type.String({
      format: 'date-time',
      description: 'When the response was submitted.',
      examples: ['2026-10-14T15:20:11.000Z'],
    }),
  },
  {
    ref: 'surveyResponseSchema',
    additionalProperties: false,
    description: 'A submitted response to a survey.',
  },
)

export type SurveyResponseSchema = Static<typeof SurveyResponseSchemaSchema>

export const SurveyResponsesPageSchemaSchema = Type.Object(
  {
    total: Type.Integer({
      minimum: 0,
      description: 'The number of responses matching the filters, across all pages.',
      examples: [120],
    }),
    offset: Type.Integer({
      minimum: 0,
      description: 'The applied number of matching responses skipped.',
      examples: [0],
    }),
    limit: Type.Integer({
      minimum: 1,
      description: 'The applied maximum number of responses returned.',
      examples: [50],
    }),
    responses: Type.Array(SurveyResponseSchemaSchema, {
      description: 'The responses in this page, newest first.',
    }),
  },
  {
    ref: 'surveyResponsesPageSchema',
    additionalProperties: false,
    description: 'The requested page of the responses matching the filters.',
  },
)

export type SurveyResponsesPageSchema = Static<typeof SurveyResponsesPageSchemaSchema>

export const SurveyResponsesSchemaSchema = Type.Object(
  {
    surveyName: Type.String({
      description: 'The name of the flag that delivers the survey.',
      examples: ['survey-flag-creation'],
    }),
    project: Type.String({
      description: 'The project of the flag that delivers the survey.',
      examples: ['default'],
    }),
    archived: Type.Boolean({
      description: 'Whether the flag that delivers the survey is archived.',
      examples: [false],
    }),
    survey: Type.Union([
      Type.Object(
        {
          title: Type.Union([
            Type.String({
              description:
                'The title of the survey. Null when the survey definition does not set one.',
              examples: ['How was creating your flag?'],
            }),
            Type.Null(),
          ]),
          description: Type.Union([
            Type.String({
              description:
                'The description of the survey. Null when the survey definition does not set one.',
              examples: ['Three quick questions.'],
            }),
            Type.Null(),
          ]),
          questions: Type.Array(SurveyQuestionSchemaSchema, {
            description: 'The current questions of the survey.',
          }),
        },
        {
          additionalProperties: false,
          description:
            'The current definition of the survey, read from the variant payload of the flag. Null when no strategy variant holds a valid survey definition.',
        },
      ),
      Type.Null(),
    ]),
    page: SurveyResponsesPageSchemaSchema,
  },
  {
    ref: 'surveyResponsesSchema',
    additionalProperties: false,
    description:
      'A survey with its current questions and its responses matching the filters, newest first.',
  },
)

export type SurveyResponsesSchema = Static<typeof SurveyResponsesSchemaSchema>

export const ApiKeySecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
  description: 'API key needed to access this API',
}
export const BearerTokenSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'API key needed to access this API, in Bearer token format',
}
