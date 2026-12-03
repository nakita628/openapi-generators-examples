import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AddonCreateUpdateSchemaSchema = Schema.Struct({
  provider: Schema.String.annotate({
    description:
      'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
    jsonSchemaExamples: ['webhook'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the addon.',
      jsonSchemaExamples: [
        'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
      ],
    }),
  ),
  enabled: Schema.Boolean.annotate({ description: 'Whether the addon should be enabled or not.' }),
  parameters: Schema.Record(Schema.String, Schema.Unknown).annotate({
    description:
      'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
    jsonSchemaExamples: [{ url: 'http://localhost:4242/webhook' }],
  }),
  events: Schema.Array(Schema.String).annotate({
    description: 'The event types that will trigger this specific addon.',
    jsonSchemaExamples: [['feature-created', 'feature-updated']],
  }),
  projects: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
      jsonSchemaExamples: [['new-landing-project', 'signups-v2']],
    }),
  ),
  environments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
      jsonSchemaExamples: [['development', 'production']],
    }),
  ),
}).annotate({
  description:
    'Data required to create or update an [Unleash addon](https://docs.getunleash.io/integrate) instance.',
})

export type AddonCreateUpdateSchema = Schema.Schema.Type<typeof AddonCreateUpdateSchemaSchema>

export const AddonParameterSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description:
        'The name of the parameter as it is used in code. References to this parameter should use this value.',
      jsonSchemaExamples: ['emojiIcon'],
    }),
    displayName: Schema.String.annotate({
      description: 'The name of the parameter as it is shown to the end user in the Admin UI.',
      jsonSchemaExamples: ['Emoji Icon'],
    }),
    type: Schema.String.annotate({
      description:
        'The type of the parameter. Corresponds roughly to [HTML `input` field types](https://developer.mozilla.org/docs/Web/HTML/Element/Input#input_types). Multi-line input fields are indicated as `textfield` (equivalent to the HTML `textarea` tag). Collections of user-defined key-value pairs are indicated as `keyvaluepairs`.',
      jsonSchemaExamples: ['text'],
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A description of the parameter. This should explain to the end user what the parameter is used for.',
        jsonSchemaExamples: [
          'The emoji_icon to use when posting messages to slack. Defaults to ":unleash:".',
        ],
      }),
    ),
    placeholder: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The default value for this parameter. This value is used if no other value is provided.',
        jsonSchemaExamples: [':unleash:'],
      }),
    ),
    required: Schema.Boolean.annotate({
      description:
        'Whether this parameter is required or not. If a parameter is required, you must give it a value when you create the addon. If it is not required it can be left out. It may receive a default value in those cases. Parameters of type `keyvaluepairs` ignore this attribute.',
      jsonSchemaExamples: [false],
    }),
    sensitive: Schema.Boolean.annotate({
      description:
        'Indicates whether this parameter is **sensitive** or not. Unleash will not return sensitive parameters to API requests. It will instead use a number of asterisks to indicate that a value is set, e.g. "******". The number of asterisks does not correlate to the parameter\'s value. Parameters of type `keyvaluepairs` ignore this attribute.',
      jsonSchemaExamples: [false],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'displayName',
          'type',
          'description',
          'placeholder',
          'required',
          'sensitive',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An addon parameter definition.' })

export type AddonParameterSchema = Schema.Schema.Type<typeof AddonParameterSchemaSchema>

export const AddonSchemaSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: "The addon's unique identifier.",
    jsonSchemaExamples: [27],
  }),
  provider: Schema.String.annotate({
    description: 'The addon provider, such as "webhook" or "slack".',
    jsonSchemaExamples: ['webhook'],
  }),
  description: Schema.NullOr(Schema.String).annotate({
    description: 'A description of the addon. `null` if no description exists.',
    jsonSchemaExamples: [
      'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
    ],
  }),
  enabled: Schema.Boolean.annotate({ description: 'Whether the addon is enabled or not.' }),
  parameters: Schema.Record(Schema.String, Schema.Unknown).annotate({
    description:
      'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose.',
    jsonSchemaExamples: [{ url: 'http://localhost:4242/webhook' }],
  }),
  events: Schema.Array(Schema.String).annotate({
    description: 'The event types that trigger this specific addon.',
    jsonSchemaExamples: [['feature-created', 'feature-updated']],
  }),
  projects: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The projects that this addon listens to events from. An empty list means it listens to events from **all** projects.',
      jsonSchemaExamples: [['new-landing-project', 'signups-v2']],
    }),
  ),
  environments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of environments that this addon listens to events from. An empty list means it listens to events from **all** environments.',
      jsonSchemaExamples: [['development', 'production']],
    }),
  ),
}).annotate({
  description:
    "An [addon](https://docs.getunleash.io/integrate) instance description. Contains data about what kind of provider it uses, whether it's enabled or not, what events it listens for, and more.",
})

export type AddonSchema = Schema.Schema.Type<typeof AddonSchemaSchema>

export const TagTypeSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of the tag type.',
      jsonSchemaExamples: ['color'],
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the tag type.',
        jsonSchemaExamples: ['A tag type for describing the color of a tag.'],
      }),
    ),
    icon: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The icon of the tag type.',
        jsonSchemaExamples: ['not-really-used'],
      }),
    ),
    color: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/))).annotate({
        description: 'The hexadecimal color code for the tag type.',
        jsonSchemaExamples: ['#FFFFFF'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'description', 'icon', 'color'].includes(key)),
    ),
  )
  .annotate({ description: 'A tag type.' })

export type TagTypeSchema = Schema.Schema.Type<typeof TagTypeSchemaSchema>

export const AddonTypeSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description:
        "The name of the addon type. When creating new addons, this goes in the payload's `type` field.",
      jsonSchemaExamples: ['my-app'],
    }),
    displayName: Schema.String.annotate({
      description: "The addon type's name as it should be displayed in the admin UI.",
      jsonSchemaExamples: ['App for Unleash'],
    }),
    documentationUrl: Schema.String.annotate({
      description: 'A URL to where you can find more information about using this addon type.',
      jsonSchemaExamples: ['https://docs.getunleash.io/integrate/'],
    }),
    description: Schema.String.annotate({
      description: 'A description of the addon type.',
      jsonSchemaExamples: ['The Unleash App for X.'],
    }),
    howTo: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A long description of how to use this addon type. This will be displayed on the top of configuration page. Can contain markdown.',
        jsonSchemaExamples: [
          'This is **how you use** this addon type...\n  - Step 1\n  - Step 2\n  - Step 3',
        ],
      }),
    ),
    tagTypes: Schema.optionalKey(
      Schema.Array(TagTypeSchemaSchema).annotate({
        description:
          'A list of [Unleash tag types](https://docs.getunleash.io/concepts/feature-flags#tags) that this addon uses. These tags will be added to the Unleash instance when an addon of this type is created.',
        jsonSchemaExamples: [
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
    parameters: Schema.optionalKey(
      Schema.Array(AddonParameterSchemaSchema).annotate({
        description:
          "The addon provider's parameters. Use these to configure an addon of this provider type. Items with `required: true` must be provided.",
        jsonSchemaExamples: [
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
    events: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'All the [event types](https://docs.getunleash.io/concepts/events#event-types) that are available for this addon provider.',
        jsonSchemaExamples: [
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
    installation: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          url: Schema.String.annotate({
            description:
              'A URL to where the addon configuration should redirect to install addons of this type.',
            jsonSchemaExamples: ['https://app-for-install.getunleash.io/install'],
          }),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The title of the installation configuration. This will be displayed to the user when installing addons of this type.',
              jsonSchemaExamples: ['App for Unleash installation'],
            }),
          ),
          helpText: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The help text of the installation configuration. This will be displayed to the user when installing addons of this type.',
              jsonSchemaExamples: [
                'Clicking the Install button will send you to Addon to initiate the installation procedure for the Unleash App for App for your workspace',
              ],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['url', 'title', 'helpText'].includes(key)),
          ),
        )
        .annotate({ description: 'The installation configuration for this addon type.' }),
    ),
    serverInstallation: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          path: Schema.String.annotate({
            description:
              "The path of the installation, relative to `/api/admin/integrations`. On a project's integrations page the button adds the project as a `project` query parameter.",
            jsonSchemaExamples: ['github/app-manifest'],
          }),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The title of the installation. This will be displayed to the user when installing addons of this type.',
              jsonSchemaExamples: ['Create a GitHub App'],
            }),
          ),
          helpText: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The help text of the installation. This will be displayed to the user when installing addons of this type.',
              jsonSchemaExamples: ['Fill in the organization below, then click Install & connect.'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['path', 'title', 'helpText'].includes(key)),
          ),
        )
        .annotate({
          description:
            "This is an experimental property. It may change or be removed as we work on it. Please don't depend on it yet. An installation that Unleash handles itself: the install button opens `path` in the same tab, with the non-sensitive parameters filled in the form as `parameters[name]` query parameters.",
        }),
    ),
    fixedEvents: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "This is an experimental property. It may change or be removed as we work on it. Please don't depend on it yet. Whether every addon of this type listens to all of its `events`. Hides filter from the form.",
        jsonSchemaExamples: [true],
      }),
    ),
    environmentIndependent: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "This is an experimental property. It may change or be removed as we work on it. Please don't depend on it yet. Whether the events of this addon type are independent of environments, so that no environment filter is offered.",
        jsonSchemaExamples: [true],
      }),
    ),
    alerts: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            type: Schema.Literals(['success', 'info', 'warning', 'error']).annotate({
              description: 'The type of alert. This determines the color of the alert.',
              jsonSchemaExamples: ['info'],
            }),
            text: Schema.String.annotate({
              description: 'The text of the alert. This is what will be displayed to the user.',
              jsonSchemaExamples: ['Please ensure you have the Unleash App for X installed.'],
            }),
            link: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  url: Schema.String.annotate({
                    description: 'The URL of the link.',
                    jsonSchemaExamples: ['https://docs.getunleash.io/integrate/slack-app'],
                  }),
                  title: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The display title of the link.',
                      jsonSchemaExamples: [
                        'Read these instructions to migrate to new Slack App smoothly.',
                      ],
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['url', 'title'].includes(key)),
                  ),
                )
                .annotate({
                  description: 'An optional link to display at the end of the alert text.',
                }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['type', 'text', 'link'].includes(key)),
          ),
        ),
      ).annotate({
        description: 'A list of alerts to display to the user when installing addons of this type.',
      }),
    ),
    deprecated: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'This should be used to inform the user that this addon type is deprecated and should not be used. Deprecated addons will show a badge with this information on the UI.',
        jsonSchemaExamples: [
          'This integration is deprecated. Please try the new integration instead.',
        ],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'displayName',
          'documentationUrl',
          'description',
          'howTo',
          'tagTypes',
          'parameters',
          'events',
          'installation',
          'serverInstallation',
          'fixedEvents',
          'environmentIndependent',
          'alerts',
          'deprecated',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'An addon provider. Defines a specific addon type and what the end user must configure when creating a new addon of that type.',
  })

export type AddonTypeSchema = Schema.Schema.Type<typeof AddonTypeSchemaSchema>

export const AddonsSchemaSchema = Schema.Struct({
  addons: Schema.Array(AddonSchemaSchema).annotate({
    description: 'All the addons that exist on this instance of Unleash.',
  }),
  providers: Schema.Array(AddonTypeSchemaSchema).annotate({
    description:
      'A list of  all available addon providers, along with their parameters and descriptions.',
    jsonSchemaExamples: [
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
}).annotate({
  description:
    'An object containing two things:\n1. A list of all [addons](https://docs.getunleash.io/integrate) defined on this Unleash instance\n2. A list of all addon providers defined on this instance',
})

export type AddonsSchema = Schema.Schema.Type<typeof AddonsSchemaSchema>

export const AdminCountSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    password: Schema.Number.annotate({
      description: 'Total number of admins that have a password set.',
    }),
    noPassword: Schema.Number.annotate({
      description:
        'Total number of admins that do not have a password set. May be SSO, but may also be users that did not set a password yet.',
    }),
    service: Schema.Number.annotate({
      description: 'Total number of service accounts that have the admin root role.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['password', 'noPassword', 'service'].includes(key)),
    ),
  )
  .annotate({ description: 'Contains total admin counts for an Unleash instance.' })

export type AdminCountSchema = Schema.Schema.Type<typeof AdminCountSchemaSchema>

export const AdminFeaturesQuerySchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    tag: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/\w+:\w+/))).annotate({
        description: 'Used to filter by tags. For each entry, a TAGTYPE:TAGVALUE is expected',
        jsonSchemaExamples: [['simple:mytag']],
      }),
    ),
    namePrefix: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A case-insensitive prefix filter for the names of feature flags',
        jsonSchemaExamples: ['demo.part1'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['tag', 'namePrefix'].includes(key)),
    ),
  )
  .annotate({ description: 'Query parameters used to modify the list of features returned.' })

export type AdminFeaturesQuerySchema = Schema.Schema.Type<typeof AdminFeaturesQuerySchemaSchema>

export const ConstraintSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    contextName: Schema.String.annotate({
      description: 'The name of the context field that this constraint should apply to.',
      jsonSchemaExamples: ['appName'],
    }),
    operator: Schema.Literals([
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
    ]).annotate({
      description:
        'The operator to use when evaluating this constraint. For more information about the various operators, refer to [the strategy constraint operator documentation](https://docs.getunleash.io/concepts/activation-strategies#constraint-operators).',
      jsonSchemaExamples: ['IN'],
    }),
    caseInsensitive: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Whether the operator should be case sensitive or not. Defaults to `false` (being case sensitive).',
    }),
    inverted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Whether the result should be negated or not. If `true`, will turn a `true` result into a `false` result and vice versa.',
    }),
    values: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The context values that should be used for constraint evaluation. Use this property instead of `value` for properties that accept multiple values.',
        jsonSchemaExamples: [['my-app', 'my-other-app']],
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          'The context value that should be used for constraint evaluation. Use this property instead of `values` for properties that only accept single values.',
        jsonSchemaExamples: ['my-app'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['contextName', 'operator', 'caseInsensitive', 'inverted', 'values', 'value'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A strategy constraint. For more information, refer to [the strategy constraint reference documentation](https://docs.getunleash.io/concepts/activation-strategies#constraints)',
  })

export type ConstraintSchema = Schema.Schema.Type<typeof ConstraintSchemaSchema>

export const AdminSegmentSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The ID of this segment',
      jsonSchemaExamples: [2],
    }),
    name: Schema.String.annotate({
      description: 'The name of this segment',
      jsonSchemaExamples: ['ios-users'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The description for this segment',
        jsonSchemaExamples: ['IOS users segment'],
      }),
    ),
    constraints: Schema.Array(ConstraintSchemaSchema).annotate({
      description: 'The list of constraints that are used in this segment',
    }),
    usedInFeatures: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        {
          description:
            'The number of feature flags that use this segment. The number also includes the any flags with pending change requests that would add this segment.',
          jsonSchemaExamples: [3],
        },
      ),
    ),
    usedInProjects: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        {
          description:
            'The number of projects that use this segment. The number includes any projects with pending change requests that would add this segment.',
          jsonSchemaExamples: [2],
        },
      ),
    ),
    project: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The project the segment belongs to. Only present if the segment is a project-specific segment.',
        jsonSchemaExamples: ['red-vista'],
      }),
    ),
    createdBy: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The creator's email or username",
        jsonSchemaExamples: ['someone@example.com'],
      }),
    ),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the segment was created',
      jsonSchemaExamples: ['2023-04-12T11:13:31.960Z'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'description',
          'constraints',
          'usedInFeatures',
          'usedInProjects',
          'project',
          'createdBy',
          'createdAt',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'A description of a [segment](https://docs.getunleash.io/concepts/segments)',
  })

export type AdminSegmentSchema = Schema.Schema.Type<typeof AdminSegmentSchemaSchema>

export const SdkFlatContextSchemaSchema = Schema.Struct({
  appName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The name of the application.',
    jsonSchemaExamples: ['My cool application.'],
  }),
  currentTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
      jsonSchemaExamples: ['2022-07-05T12:56:41+02:00'],
    }),
  ),
  environment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The environment the app is running in.',
      jsonSchemaDeprecated: true,
    }),
  ),
  remoteAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The app's IP address",
      jsonSchemaExamples: ['192.168.1.1'],
    }),
  ),
  sessionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An identifier for the current session',
      jsonSchemaExamples: ['b65e7b23-fec0-4814-a129-0e9861ef18fc'],
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An identifier for the current user',
      jsonSchemaExamples: ['username@provider.com'],
    }),
  ),
}).annotate({ description: 'The Unleash context with flattened properties' })

export type SdkFlatContextSchema = Schema.Schema.Type<typeof SdkFlatContextSchemaSchema>

export const OverrideSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    contextName: Schema.String.annotate({
      description: 'The name of the context field used to determine overrides',
      jsonSchemaExamples: ['userId'],
    }),
    values: Schema.Array(Schema.String).annotate({
      description: 'Which values that should be overriden',
      jsonSchemaExamples: [['red', 'blue']],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['contextName', 'values'].includes(key)),
    ),
  )
  .annotate({
    description:
      'An override for deciding which variant should be assigned to a user based on the context name',
  })

export type OverrideSchema = Schema.Schema.Type<typeof OverrideSchemaSchema>

export const VariantSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The variants name. Is unique for this feature flag',
      jsonSchemaExamples: ['blue_group'],
    }),
    weight: Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    ).annotate({
      description:
        'The weight is the likelihood of any one user getting this variant. It is a number between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
    }),
    weightType: Schema.optionalKey(
      Schema.Literals(['variable', 'fix']).annotate({
        description:
          'Set to fix if this variant must have exactly the weight allocated to it. If the type is variable, the weight will adjust so that the total weight of all variants adds up to 1000',
        jsonSchemaExamples: ['variable'],
      }),
    ),
    stickiness: Schema.optionalKey(
      Schema.String.annotate({
        description:
          '[Stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) is how Unleash guarantees that the same user gets the same variant every time',
        jsonSchemaExamples: ['custom.context.field'],
      }),
    ),
    payload: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          type: Schema.Literals(['json', 'csv', 'string', 'number']).annotate({
            description:
              'The type of the value. Commonly used types are string, number, json and csv.',
          }),
          value: Schema.String.annotate({ description: 'The actual value of payload' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['type', 'value'].includes(key)),
          ),
        )
        .annotate({
          description: 'Extra data configured for this variant',
          jsonSchemaExamples: [{ type: 'json', value: '{"color": "red"}' }],
        }),
    ),
    overrides: Schema.optionalKey(
      Schema.Array(OverrideSchemaSchema).annotate({
        description:
          'Overrides assigning specific variants to specific users. The weighting system automatically assigns users to specific groups for you, but any overrides in this list will take precedence.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'weight', 'weightType', 'stickiness', 'payload', 'overrides'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A variant allows for further separation of users into segments. See [our excellent documentation](https://docs.getunleash.io/concepts/feature-flag-variants#what-are-variants) for a more detailed description',
  })

export type VariantSchema = Schema.Schema.Type<typeof VariantSchemaSchema>

export const PlaygroundConstraintSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    contextName: Schema.String.annotate({
      description: 'The name of the context field that this constraint should apply to.',
      jsonSchemaExamples: ['appName'],
    }),
    operator: Schema.Literals([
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
    ]).annotate({
      description:
        'The operator to use when evaluating this constraint. For more information about the various operators, refer to [the strategy constraint operator documentation](https://docs.getunleash.io/concepts/activation-strategies#constraint-operators).',
      jsonSchemaExamples: ['IN'],
    }),
    caseInsensitive: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Whether the operator should be case sensitive or not. Defaults to `false` (being case sensitive).',
    }),
    inverted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Whether the result should be negated or not. If `true`, will turn a `true` result into a `false` result and vice versa.',
    }),
    values: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The context values that should be used for constraint evaluation. Use this property instead of `value` for properties that accept multiple values.',
        jsonSchemaExamples: [['my-app', 'my-other-app']],
      }),
    ),
    value: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description:
          'The context value that should be used for constraint evaluation. Use this property instead of `values` for properties that only accept single values.',
        jsonSchemaExamples: ['my-app'],
      }),
    ),
    result: Schema.Boolean.annotate({
      description: 'Whether this was evaluated as true or false.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'contextName',
          'operator',
          'caseInsensitive',
          'inverted',
          'values',
          'value',
          'result',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A strategy constraint. For more information, refer to [the strategy constraint reference documentation](https://docs.getunleash.io/concepts/activation-strategies#constraints)',
  })

export type PlaygroundConstraintSchema = Schema.Schema.Type<typeof PlaygroundConstraintSchemaSchema>

export const PlaygroundSegmentSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt()).annotate({ description: "The segment's id." }),
    name: Schema.String.annotate({
      description: 'The name of the segment.',
      jsonSchemaExamples: ['segment A'],
    }),
    result: Schema.Boolean.annotate({
      description: 'Whether this was evaluated as true or false.',
    }),
    constraints: Schema.Array(PlaygroundConstraintSchemaSchema).annotate({
      description: 'The list of constraints in this segment.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'result', 'constraints'].includes(key)),
    ),
  )
  .annotate({ description: 'The evaluated result of a segment as used by the Playground.' })

export type PlaygroundSegmentSchema = Schema.Schema.Type<typeof PlaygroundSegmentSchemaSchema>

export const ParametersSchemaSchema = Schema.Record(Schema.String, Schema.String).annotate({
  description: 'A list of parameters for a strategy',
})

export type ParametersSchema = Schema.Schema.Type<typeof ParametersSchemaSchema>

export const PlaygroundStrategySchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({ description: "The strategy's name." }),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: "Description of the feature's purpose.",
        jsonSchemaExamples: ['Beta rollout'],
      }),
    ),
    id: Schema.String.annotate({
      description: "The strategy's id.",
      jsonSchemaExamples: ['3AECCF7E-FF82-4174-8287-8EBE06079A50'],
    }),
    result: Schema.Union([
      Schema.StructWithRest(
        Schema.Struct({
          evaluationStatus: Schema.Literals(['incomplete', 'unevaluated']).annotate({
            description:
              "Signals that this strategy could not be evaluated. This is most likely because you're using a custom strategy that Unleash doesn't know about. The `unevaluated` result is also returned if the strategy is disabled.",
          }),
          enabled: Schema.Union([Schema.Literal(false), Schema.Literal('unknown')]).annotate({
            description:
              "Whether this strategy resolves to `false` or if it might resolve to `true`. Because Unleash can't evaluate the strategy, it can't say for certain whether it will be `true`, but if you have failing constraints or segments, it _can_ determine that your strategy would be `false`.",
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['evaluationStatus', 'enabled'].includes(key)),
        ),
      ),
      Schema.StructWithRest(
        Schema.Struct({
          evaluationStatus: Schema.Literal('complete').annotate({
            description: 'Signals that this strategy was evaluated successfully.',
          }),
          enabled: Schema.Boolean.annotate({
            description: 'Whether this strategy evaluates to true or not.',
          }),
          variant: Schema.optionalKey(
            Schema.NullOr(
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.String.annotate({
                    description:
                      "The variant's name. If there is no variant or if the toggle is disabled, this will be `disabled`",
                    jsonSchemaExamples: ['red-variant'],
                  }),
                  enabled: Schema.Boolean.annotate({
                    description:
                      "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
                  }),
                  payload: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        type: Schema.Literals(['json', 'csv', 'string', 'number']).annotate({
                          description: 'The format of the payload.',
                        }),
                        value: Schema.String.annotate({
                          description: 'The payload value stringified.',
                          jsonSchemaExamples: ['{"property": "value"}'],
                        }),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['type', 'value'].includes(key)),
                        ),
                      )
                      .annotate({ description: 'An optional payload attached to the variant.' }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['name', 'enabled', 'payload'].includes(key)),
                ),
              ),
            ).annotate({
              description:
                "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of the feature's defined variants.",
              jsonSchemaExamples: [{ name: 'green', enabled: true }],
            }),
          ),
          variants: Schema.optionalKey(
            Schema.Array(VariantSchemaSchema).annotate({ description: 'The feature variants.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['evaluationStatus', 'enabled', 'variant', 'variants'].includes(key),
          ),
        ),
      ),
    ]).annotate({
      description:
        "The strategy's evaluation result. If the strategy is a custom strategy that Unleash can't evaluate, `evaluationStatus` will be `unknown`. Otherwise, it will be `true` or `false`",
    }),
    disabled: Schema.NullOr(Schema.Boolean).annotate({
      description: "The strategy's status. Disabled strategies are not evaluated",
      jsonSchemaExamples: [false],
    }),
    segments: Schema.Array(PlaygroundSegmentSchemaSchema).annotate({
      description: "The strategy's segments and their evaluation results.",
    }),
    constraints: Schema.Array(PlaygroundConstraintSchemaSchema).annotate({
      description: "The strategy's constraints and their evaluation results.",
    }),
    parameters: ParametersSchemaSchema.annotate({
      description: "The strategy's constraints and their evaluation results.",
      jsonSchemaExamples: [{ myParam1: 'param value' }],
    }),
    links: Schema.Struct({
      edit: Schema.String.annotate({
        jsonSchemaExamples: [
          '/projects/some-project/features/some-feature/strategies/edit?environmentId=some-env&strategyId= 3AECCF7E-FF82-4174-8287-8EBE06079A50',
        ],
      }),
    }).annotate({ description: 'A set of links to actions you can perform on this strategy' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'title',
          'id',
          'result',
          'disabled',
          'segments',
          'constraints',
          'parameters',
          'links',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An evaluated feature flag strategy as used by the Playground' })

export type PlaygroundStrategySchema = Schema.Schema.Type<typeof PlaygroundStrategySchemaSchema>

export const AdvancedPlaygroundEnvironmentFeatureSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: "The feature's name.",
      jsonSchemaExamples: ['my-feature'],
    }),
    environment: Schema.String.annotate({
      description: "The feature's environment.",
      jsonSchemaExamples: ['development'],
    }),
    context: SdkFlatContextSchemaSchema.annotate({
      description: 'The context to use when evaluating flags',
    }),
    projectId: Schema.String.annotate({
      description: 'The ID of the project that contains this feature.',
      jsonSchemaExamples: ['my-project'],
    }),
    strategies: Schema.StructWithRest(
      Schema.Struct({
        result: Schema.Union([Schema.Boolean, Schema.Literal('unknown')]).annotate({
          description:
            "The cumulative results of all the feature's strategies. Can be `true`,\n                                  `false`, or `unknown`.\n                                  This property will only be `unknown`\n                                  if one or more of the strategies can't be fully evaluated and the rest of the strategies\n                                  all resolve to `false`.",
        }),
        data: Schema.Array(PlaygroundStrategySchemaSchema).annotate({
          description: 'The strategies that apply to this feature.',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['result', 'data'].includes(key)),
        ),
      )
      .annotate({
        description: "Feature's applicable strategies and cumulative results of the strategies",
      }),
    isEnabledInCurrentEnvironment: Schema.Boolean.annotate({
      description:
        'Whether the feature is active and would be evaluated in the provided environment in a normal SDK context.',
    }),
    isEnabled: Schema.Boolean.annotate({
      description:
        "Whether this feature is enabled or not in the current environment.\n                          If a feature can't be fully evaluated (that is, `strategies.result` is `unknown`),\n                          this will be `false` to align with how client SDKs treat unresolved feature states.",
      jsonSchemaExamples: [true],
    }),
    variant: Schema.NullOr(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              "The variant's name. If there is no variant or if the flag is disabled, this will be `disabled`",
            jsonSchemaExamples: ['red-variant'],
          }),
          enabled: Schema.Boolean.annotate({
            description:
              "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
          }),
          payload: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                type: Schema.String.annotate({ description: 'The format of the payload.' }),
                value: Schema.String.annotate({
                  description: 'The payload value stringified.',
                  jsonSchemaExamples: ['{"property": "value"}'],
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['type', 'value'].includes(key)),
                ),
              )
              .annotate({ description: 'An optional payload attached to the variant.' }),
          ),
          feature_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the feature is enabled or not. If the feature is disabled, this property will be `false`',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['name', 'enabled', 'payload', 'feature_enabled'].includes(key),
          ),
        ),
      ),
    ).annotate({
      description:
        "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of the feature's defined variants.",
      jsonSchemaExamples: [{ name: 'green', enabled: true }],
    }),
    variants: Schema.Array(VariantSchemaSchema).annotate({ description: 'The feature variants.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'environment',
          'context',
          'projectId',
          'strategies',
          'isEnabledInCurrentEnvironment',
          'isEnabled',
          'variant',
          'variants',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A simplified feature flag model intended for the Unleash playground.' })

export type AdvancedPlaygroundEnvironmentFeatureSchema = Schema.Schema.Type<
  typeof AdvancedPlaygroundEnvironmentFeatureSchemaSchema
>

export const AdvancedPlaygroundFeatureSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: "The feature's name.",
      jsonSchemaExamples: ['my-feature'],
    }),
    projectId: Schema.String.annotate({
      description: 'The ID of the project that contains this feature.',
      jsonSchemaExamples: ['my-project'],
    }),
    environments: Schema.Record(
      Schema.String,
      Schema.Array(AdvancedPlaygroundEnvironmentFeatureSchemaSchema),
    ).annotate({
      description: 'The lists of features that have been evaluated grouped by environment.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'projectId', 'environments'].includes(key)),
    ),
  )
  .annotate({ description: 'A simplified feature flag model intended for the Unleash playground.' })

export type AdvancedPlaygroundFeatureSchema = Schema.Schema.Type<
  typeof AdvancedPlaygroundFeatureSchemaSchema
>

export const SdkContextSchemaSchema = Schema.Struct({
  appName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The name of the application.',
    jsonSchemaExamples: ['My cool application.'],
  }),
  currentTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
      jsonSchemaExamples: ['2022-07-05T12:56:41+02:00'],
    }),
  ),
  environment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The environment the app is running in.',
      jsonSchemaDeprecated: true,
    }),
  ),
  properties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Additional Unleash context properties',
      jsonSchemaExamples: [{ customContextField: 'this is one!', otherCustomField: '3' }],
    }),
  ),
  remoteAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: "The app's IP address",
      jsonSchemaExamples: ['192.168.1.1'],
    }),
  ),
  sessionId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An identifier for the current session',
      jsonSchemaExamples: ['b65e7b23-fec0-4814-a129-0e9861ef18fc'],
    }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An identifier for the current user',
      jsonSchemaExamples: ['username@provider.com'],
    }),
  ),
}).annotate({ description: 'The Unleash context as modeled in client SDKs' })

export type SdkContextSchema = Schema.Schema.Type<typeof SdkContextSchemaSchema>

export const AdvancedPlaygroundRequestSchemaSchema = Schema.Struct({
  environments: Schema.Array(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9~_.-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  )
    .check(Schema.isMinLength(1))
    .annotate({
      description: 'The environments to evaluate toggles in.',
      jsonSchemaExamples: [['development', 'production']],
    }),
  projects: Schema.optionalKey(
    Schema.Union([
      Schema.Array(Schema.String).annotate({
        description: 'A list of projects to check for toggles in.',
        jsonSchemaExamples: [['my-project']],
      }),
      Schema.Literal('*').annotate({ description: 'Check toggles in all projects.' }),
    ]).annotate({ description: 'A list of projects to check for toggles in.' }),
  ),
  context: SdkContextSchemaSchema,
}).annotate({
  description:
    'Data for the playground API to evaluate toggles in advanced mode with environment and context multi selection',
})

export type AdvancedPlaygroundRequestSchema = Schema.Schema.Type<
  typeof AdvancedPlaygroundRequestSchemaSchema
>

export const AdvancedPlaygroundResponseSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    input: AdvancedPlaygroundRequestSchemaSchema.annotate({
      description: 'The given input used to evaluate the features.',
    }),
    features: Schema.Array(AdvancedPlaygroundFeatureSchemaSchema).annotate({
      description: 'The list of features that have been evaluated.',
    }),
    warnings: Schema.optionalKey(
      Schema.Struct({
        invalidContextProperties: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'A list of top-level context properties that were provided as input that are not valid due to being the wrong type.',
          }),
        ),
      }).annotate({ description: 'Warnings that occurred during evaluation.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['input', 'features', 'warnings'].includes(key)),
    ),
  )
  .annotate({ description: 'The state of all features given the provided input.' })

export type AdvancedPlaygroundResponseSchema = Schema.Schema.Type<
  typeof AdvancedPlaygroundResponseSchemaSchema
>

export const ApiTokenSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    appName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The immutable appName of the explicitly associated Application, when configured.',
        jsonSchemaExamples: ['checkout-service'],
      }),
    ),
    secret: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The token used for authentication.',
        jsonSchemaExamples: ['project:environment.xyzrandomstring'],
      }),
    ),
    tokenName: Schema.String.annotate({
      description: 'A unique name for this particular token',
      jsonSchemaExamples: ['some-user'],
    }),
    type: Schema.Literals(['client', 'admin', 'frontend', 'backend']).annotate({
      description: 'The type of API token',
      jsonSchemaExamples: ['client'],
    }),
    environment: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('development')),
    ).annotate({
      description: 'The environment the token has access to.',
      jsonSchemaExamples: ['development'],
    }),
    project: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The project this token belongs to.',
        jsonSchemaExamples: ['developerexperience'],
      }),
    ),
    projects: Schema.Array(Schema.String).annotate({
      description:
        'The list of projects this token has access to. If the token has access to specific projects they will be listed here. If the token has access to all projects it will be represented as `[*]`',
      jsonSchemaExamples: [['developerexperience', 'enterprisegrowth']],
    }),
    expiresAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          "The token's expiration date. NULL if the token doesn't have an expiration set.",
        jsonSchemaExamples: ['2023-04-19T08:15:14.000Z'],
      }),
    ),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the token was created.',
      jsonSchemaExamples: ['2023-04-19T08:15:14.000Z'],
    }),
    seenAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'When the token was last seen/used to authenticate with. NULL if the token has not yet been used for authentication.',
        jsonSchemaExamples: ['2023-04-19T08:15:14.000Z'],
      }),
    ),
    alias: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          "Alias is no longer in active use and will often be NULL. It's kept around as a way of allowing old proxy tokens created with the old metadata format to keep working.",
        jsonSchemaExamples: ['randomid-or-some-alias'],
      }),
    ),
    secure: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'True if using the new api token format. This means copy token will no longer work',
        jsonSchemaExamples: [true],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'appName',
          'secret',
          'tokenName',
          'type',
          'environment',
          'project',
          'projects',
          'expiresAt',
          'createdAt',
          'seenAt',
          'alias',
          'secure',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'An overview of an [Unleash API token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys).',
  })

export type ApiTokenSchema = Schema.Schema.Type<typeof ApiTokenSchemaSchema>

export const ApiTokensSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    tokens: Schema.Array(ApiTokenSchemaSchema).annotate({
      description: 'A list of Unleash API tokens.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['tokens'].includes(key))))
  .annotate({
    description:
      'An object with [Unleash API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys)',
  })

export type ApiTokensSchema = Schema.Schema.Type<typeof ApiTokensSchemaSchema>

export const ApplicationCreatedSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    appName: Schema.String.annotate({
      description: 'The name SDKs report and tokens link to.',
      jsonSchemaExamples: ['checkout-service'],
    }),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'What the application does.',
      jsonSchemaExamples: ['Payment and basket service'],
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the application was created.',
      jsonSchemaExamples: ['2026-11-20T09:12:00.000Z'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['appName', 'description', 'createdAt'].includes(key)),
    ),
  )
  .annotate({ description: 'An application that was created in Unleash.' })

export type ApplicationCreatedSchema = Schema.Schema.Type<typeof ApplicationCreatedSchemaSchema>

export const ApplicationEnvironmentInstancesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    instances: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          instanceId: Schema.String.annotate({
            description:
              'A unique identifier identifying the instance of the application running the SDK. Often changes based on execution environment. For instance: two pods in Kubernetes will have two different instanceIds',
            jsonSchemaExamples: ['b77f3d13-5f48-4a7b-a3f4-a449b97ce43a'],
          }),
          sdkVersion: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
              jsonSchemaExamples: ['unleash-client-java:7.0.0'],
            }),
          ),
          clientIp: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'An IP address identifying the instance of the application running the SDK',
              jsonSchemaExamples: ['192.168.0.1'],
            }),
          ),
          lastSeen: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The last time the application environment instance was seen',
              jsonSchemaExamples: ['2023-04-19T08:15:14.000Z'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['instanceId', 'sdkVersion', 'clientIp', 'lastSeen'].includes(key),
          ),
        ),
      ),
    ).annotate({ description: 'A list of instances' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['instances'].includes(key))),
  )
  .annotate({
    description:
      'Data about an application environment instances that are connected to Unleash via an SDK.',
  })

export type ApplicationEnvironmentInstancesSchema = Schema.Schema.Type<
  typeof ApplicationEnvironmentInstancesSchemaSchema
>

export const ApplicationEnvironmentIssuesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    missingFeatures: Schema.Array(Schema.String).annotate({
      description: 'The list of features that are missing in Unleash',
      jsonSchemaExamples: [['feature1', 'feature2']],
    }),
    outdatedSdks: Schema.Array(Schema.String).annotate({
      description: 'The list of used SDKs that are outdated',
      jsonSchemaExamples: [['unleash-client-node:5.4.0', 'unleash-client-node:5.3.0']],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['missingFeatures', 'outdatedSdks'].includes(key)),
    ),
  )
  .annotate({ description: 'This list of issues that might be wrong with the application' })

export type ApplicationEnvironmentIssuesSchema = Schema.Schema.Type<
  typeof ApplicationEnvironmentIssuesSchemaSchema
>

export const ApplicationOverviewEnvironmentSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'Name of the application environment',
      jsonSchemaExamples: ['production'],
    }),
    instanceCount: Schema.Number.annotate({
      description: 'The number of instances of the application environment',
      jsonSchemaExamples: [5],
    }),
    sdks: Schema.Array(Schema.String).annotate({
      description: 'SDKs used in the application environment',
      jsonSchemaExamples: [['unleash-client-node:5.4.0', 'unleash-client-node:5.3.0']],
    }),
    frontendSdks: Schema.Array(Schema.String).annotate({
      description: 'Frontend SDKs used in the application environment',
      jsonSchemaExamples: [['unleash-client-js:3.7.5']],
    }),
    backendSdks: Schema.Array(Schema.String).annotate({
      description: 'Backend SDKs used in the application environment',
      jsonSchemaExamples: [['unleash-client-node:5.4.0']],
    }),
    lastSeen: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The last time the application environment was seen',
      jsonSchemaExamples: ['2023-04-19T08:15:14.000Z'],
    }),
    issues: ApplicationEnvironmentIssuesSchemaSchema.annotate({
      description: 'This list of issues that might be wrong with the application',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'instanceCount',
          'sdks',
          'frontendSdks',
          'backendSdks',
          'lastSeen',
          'issues',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Data about an application environment' })

export type ApplicationOverviewEnvironmentSchema = Schema.Schema.Type<
  typeof ApplicationOverviewEnvironmentSchemaSchema
>

export const ApplicationOverviewIssuesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    missingStrategies: Schema.Array(Schema.String).annotate({
      description: 'The list of strategies that are missing from Unleash',
      jsonSchemaExamples: [['feature1', 'feature2']],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['missingStrategies'].includes(key)),
    ),
  )
  .annotate({ description: 'This list of issues that might be wrong with the application' })

export type ApplicationOverviewIssuesSchema = Schema.Schema.Type<
  typeof ApplicationOverviewIssuesSchemaSchema
>

export const ApplicationOverviewSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    projects: Schema.Array(Schema.String).annotate({
      description: 'The list of projects the application has been using.',
      jsonSchemaExamples: [['default', 'payment']],
    }),
    featureCount: Schema.Number.annotate({
      description: 'The number of features the application has been using.',
      jsonSchemaExamples: [5],
    }),
    environments: Schema.Array(ApplicationOverviewEnvironmentSchemaSchema).annotate({
      description: 'The list of environments the application has been using.',
    }),
    issues: ApplicationOverviewIssuesSchemaSchema.annotate({
      description: 'This list of issues that might be wrong with the application',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['projects', 'featureCount', 'environments', 'issues'].includes(key),
      ),
    ),
  )
  .annotate({ description: "Data about an application that's connected to Unleash via an SDK." })

export type ApplicationOverviewSchema = Schema.Schema.Type<typeof ApplicationOverviewSchemaSchema>

export const ApplicationUsageSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    project: Schema.String.annotate({
      description: 'Name of the project',
      jsonSchemaExamples: ['main-project'],
    }),
    environments: Schema.Array(Schema.String).annotate({
      description: 'Which environments have been accessed in this project.',
      jsonSchemaExamples: [['development', 'production']],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['project', 'environments'].includes(key)),
    ),
  )
  .annotate({ description: 'Data about an project that have been used by applications.' })

export type ApplicationUsageSchema = Schema.Schema.Type<typeof ApplicationUsageSchemaSchema>

export const ApplicationSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    appName: Schema.String.annotate({
      description: 'Name of the application',
      jsonSchemaExamples: ['accounting'],
    }),
    sdkVersion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Which SDK and version the application reporting uses. Typically represented as `<identifier>:<version>`',
        jsonSchemaExamples: ['unleash-client-java:8.0.0'],
      }),
    ),
    strategies: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Which [strategies](https://docs.getunleash.io/concepts#activation-strategies) the application has loaded. Useful when trying to figure out if your [custom strategy](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) has been loaded in the SDK',
        jsonSchemaExamples: [['standard', 'gradualRollout', 'mySpecialCustomStrategy']],
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Extra information added about the application reporting the metrics. Only present if added via the Unleash Admin interface',
        jsonSchemaExamples: ['Application for reporting page visits'],
      }),
    ),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A link to reference the application reporting the metrics. Could for instance be a GitHub link to the repository of the application',
        jsonSchemaExamples: ['https://github.com/Unleash/unleash-proxy-client-js'],
      }),
    ),
    color: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The CSS color that is used to color the application's entry in the application list",
        jsonSchemaExamples: ['red'],
      }),
    ),
    icon: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "An URL to an icon file to be used for the applications's entry in the application list",
        jsonSchemaExamples: ['https://github.com/favicon.ico'],
      }),
    ),
    usage: Schema.optionalKey(
      Schema.Array(ApplicationUsageSchemaSchema).annotate({
        description: 'The list of projects the application has been using.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'appName',
          'sdkVersion',
          'strategies',
          'description',
          'url',
          'color',
          'icon',
          'usage',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: "Data about an application that's connected to Unleash via an SDK." })

export type ApplicationSchema = Schema.Schema.Type<typeof ApplicationSchemaSchema>

export const ApplicationsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    total: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of project applications.',
      jsonSchemaExamples: [50],
    }),
    applications: Schema.Array(ApplicationSchemaSchema).annotate({
      description: 'The list of applications that have connected to this Unleash instance.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['total', 'applications'].includes(key)),
    ),
  )
  .annotate({
    description:
      'An object containing a list of applications that have connected to Unleash via an SDK.',
  })

export type ApplicationsSchema = Schema.Schema.Type<typeof ApplicationsSchemaSchema>

export const BatchFeaturesSchemaSchema = Schema.Struct({
  features: Schema.Array(Schema.String).annotate({
    description: 'List of feature flag names',
    jsonSchemaExamples: [['my-feature-4', 'my-feature-5', 'my-feature-6']],
  }),
}).annotate({ description: 'A list of feature flag names for batch operations' })

export type BatchFeaturesSchema = Schema.Schema.Type<typeof BatchFeaturesSchemaSchema>

export const BatchStaleSchemaSchema = Schema.Struct({
  features: Schema.Array(
    Schema.String.annotate({ description: 'A feature name', jsonSchemaExamples: ['my-feature-5'] }),
  ).annotate({
    description: 'A list of features to mark as (not) stale',
    jsonSchemaExamples: [['my-feature-1', 'my-feature-2', 'my-feature-3']],
  }),
  stale: Schema.Boolean.annotate({
    description:
      'Whether the list of features should be marked as stale or not stale. If `true`, the features will be marked as stale. If `false`, the features will be marked as not stale.',
    jsonSchemaExamples: [true],
  }),
}).annotate({
  description:
    'A list of features to operate on and whether they should be marked as stale or as not stale.',
})

export type BatchStaleSchema = Schema.Schema.Type<typeof BatchStaleSchemaSchema>

export const DateSchemaSchema = Schema.Union([
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'An [RFC-3339](https://www.rfc-editor.org/rfc/rfc3339.html)-compliant timestamp.',
    jsonSchemaExamples: ['2023-07-27T11:23:44Z'],
  }),
  Schema.Number.check(Schema.isInt()).annotate({
    description: 'A [UNIX timestamp](https://en.wikipedia.org/wiki/Unix_time).',
    jsonSchemaExamples: [1690449593],
  }),
]).annotate({
  description: 'A representation of a date. Either as a date-time string or as a UNIX timestamp.',
})

export type DateSchema = Schema.Schema.Type<typeof DateSchemaSchema>

export const BulkRegistrationSchemaSchema = Schema.Struct({
  connectVia: Schema.optionalKey(
    Schema.Array(Schema.Struct({ appName: Schema.String, instanceId: Schema.String })).annotate({
      description:
        'A list of applications this app registration has been registered through. If connected directly to Unleash, this is an empty list. \n This can be used in later visualizations to tell how many levels of proxy or Edge instances our SDKs have connected through',
      jsonSchemaExamples: [[{ appName: 'unleash-edge', instanceId: 'edge-pod-bghzv5' }]],
    }),
  ),
  appName: Schema.String.annotate({
    description: 'The name of the application that is evaluating toggles',
    jsonSchemaExamples: ['Ingress load balancer'],
  }),
  environment: Schema.String.annotate({
    description: 'Which environment the application is running in',
    jsonSchemaExamples: ['development'],
  }),
  instanceId: Schema.String.annotate({
    description:
      'A [(somewhat) unique identifier](https://docs.getunleash.io/sdks/node#advanced-usage) for the application',
    jsonSchemaExamples: ['application-name-dacb1234'],
  }),
  interval: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'How often (in seconds) the application refreshes its features',
      jsonSchemaExamples: [10],
    }),
  ),
  started: Schema.optionalKey(
    DateSchemaSchema.annotate({
      description: 'The application started at',
      jsonSchemaExamples: ['1952-03-11T12:00:00.000Z'],
    }),
  ),
  strategies: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Enabled [strategies](https://docs.getunleash.io/concepts/activation-strategies) in the application',
      jsonSchemaExamples: [['standard', 'gradualRollout']],
    }),
  ),
  projects: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of projects used in the application',
      jsonSchemaExamples: [['projectA', 'projectB']],
    }),
  ),
  sdkVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version the sdk is running. Typically <client>:<version>',
      jsonSchemaExamples: ['unleash-client-java:8.0.0'],
    }),
  ),
  sdkType: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['frontend', 'backend'])).annotate({
      description: 'The sdk type',
      jsonSchemaExamples: ['backend'],
    }),
  ),
  sdkFlavor: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider), forwarded by Edge so adoption of the integration can be tracked alongside sdkVersion.',
      jsonSchemaExamples: ['unleash-openfeature-node-provider'],
    }),
  ),
  sdkFlavorVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description: 'The version of the integration identified by sdkFlavor.',
      jsonSchemaExamples: ['1.0.1'],
    }),
  ),
}).annotate({
  description:
    "An application registration. Defines the format POSTed by our backend SDKs when they're starting up",
})

export type BulkRegistrationSchema = Schema.Schema.Type<typeof BulkRegistrationSchemaSchema>

export const ClientMetricsEnvSchemaSchema = Schema.Struct({
  featureName: Schema.String.annotate({
    description: 'Name of the feature checked by the SDK',
    jsonSchemaExamples: ['my.special.feature'],
  }),
  appName: Schema.String.annotate({
    description: 'The name of the application the SDK is being used in',
    jsonSchemaExamples: ['accounting'],
  }),
  environment: Schema.String.annotate({
    description: 'Which environment the SDK is being used in',
    jsonSchemaExamples: ['development'],
  }),
  timestamp: Schema.optionalKey(
    DateSchemaSchema.annotate({
      description:
        'The start of the time window these metrics are valid for. The window is 1 hour wide',
      jsonSchemaExamples: ['1926-05-08T12:00:00.000Z'],
    }),
  ),
  yes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'How many times the toggle evaluated to true',
      jsonSchemaExamples: [974],
    }),
  ),
  no: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'How many times the toggle evaluated to false',
      jsonSchemaExamples: [50],
    }),
  ),
  variants: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    ).annotate({
      description: 'How many times each variant was returned',
      jsonSchemaExamples: [{ variantA: 15, variantB: 25, variantC: 5 }],
    }),
  ),
}).annotate({ description: 'Used for reporting feature evaluation results from SDKs' })

export type ClientMetricsEnvSchema = Schema.Schema.Type<typeof ClientMetricsEnvSchemaSchema>

export const ImpactMetricsSchemaSchema = Schema.Union([
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'Name of the impact metric',
      jsonSchemaExamples: ['my-counter'],
    }),
    help: Schema.String.annotate({
      description: 'Human-readable description of what the metric measures',
      jsonSchemaExamples: ['Counts the number of operations'],
    }),
    type: Schema.Literals(['counter', 'gauge']).annotate({
      description: 'Type of the metric',
      jsonSchemaExamples: ['counter'],
    }),
    samples: Schema.Array(
      Schema.Struct({
        value: Schema.Number.annotate({
          description: 'The value of the metric sample',
          jsonSchemaExamples: [10],
        }),
        labels: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.Union([Schema.String, Schema.Number])).annotate({
            description: 'Optional labels for the metric sample',
            jsonSchemaExamples: [{ application: 'my-app', environment: 'production' }],
          }),
        ),
      }).annotate({ description: 'A sample of a numeric metric with a value and optional labels' }),
    ).annotate({ description: 'Samples of the numeric metric' }),
  }),
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'Name of the impact metric',
      jsonSchemaExamples: ['my-histogram'],
    }),
    help: Schema.String.annotate({
      description: 'Human-readable description of what the metric measures',
      jsonSchemaExamples: ['Measures request duration'],
    }),
    type: Schema.Literal('histogram').annotate({
      description: 'Type of the metric',
      jsonSchemaExamples: ['histogram'],
    }),
    samples: Schema.Array(
      Schema.Struct({
        count: Schema.Number.annotate({
          description: 'Total count of observations',
          jsonSchemaExamples: [100],
        }),
        sum: Schema.Number.annotate({
          description: 'Sum of all observed values',
          jsonSchemaExamples: [1500],
        }),
        buckets: Schema.Array(
          Schema.Struct({
            le: Schema.Union([Schema.Number, Schema.Literal('+Inf')]).annotate({
              description: 'Upper bound of the bucket',
              jsonSchemaExamples: [0.5],
            }),
            count: Schema.Number.annotate({
              description: 'Count of observations in this bucket',
              jsonSchemaExamples: [30],
            }),
          }),
        ).annotate({ description: 'Histogram buckets' }),
        labels: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.Union([Schema.String, Schema.Number])).annotate({
            description: 'Optional labels for the metric sample',
            jsonSchemaExamples: [{ application: 'my-app', environment: 'production' }],
          }),
        ),
      }).annotate({
        description: 'A sample of a histogram metric with count, sum, buckets and optional labels',
      }),
    ).annotate({ description: 'Samples of the histogram metric' }),
  }),
]).annotate({ description: 'Used for reporting impact metrics from SDKs' })

export type ImpactMetricsSchema = Schema.Schema.Type<typeof ImpactMetricsSchemaSchema>

export const BulkMetricsSchemaSchema = Schema.Struct({
  applications: Schema.Array(BulkRegistrationSchemaSchema).annotate({
    description: 'A list of applications registered by an Unleash SDK',
  }),
  metrics: Schema.Array(ClientMetricsEnvSchemaSchema).annotate({
    description:
      'a list of client usage metrics registered by downstream providers. (Typically Unleash Edge)',
  }),
  impactMetrics: Schema.optionalKey(
    Schema.Array(ImpactMetricsSchemaSchema).annotate({
      description:
        'a list of custom impact metrics registered by downstream providers. (Typically Unleash Edge)',
    }),
  ),
  seenTokens: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'A list of API tokens observed by downstream providers. (Typically Unleash Edge)',
    }),
  ),
}).annotate({
  description:
    'A batch of metrics accumulated by Edge (or other compatible applications). Includes both application registrations as well usage metrics from clients',
})

export type BulkMetricsSchema = Schema.Schema.Type<typeof BulkMetricsSchemaSchema>

export const BulkToggleFeaturesSchemaSchema = Schema.Struct({
  features: Schema.Array(
    Schema.String.annotate({ description: 'The feature name we want to toggle' }),
  ).annotate({
    description: 'The features that we want to bulk toggle',
    jsonSchemaExamples: [['feature-a', 'feature-b']],
  }),
}).annotate({ description: 'The feature list used for bulk toggle operations' })

export type BulkToggleFeaturesSchema = Schema.Schema.Type<typeof BulkToggleFeaturesSchemaSchema>

export const ChangePasswordSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    token: Schema.String.annotate({
      description:
        'A reset token used to validate that the user is allowed to change the password.',
      jsonSchemaExamples: ['$2a$15$QzeW/y5/MEppCWVEkoX5euejobYOLSd4We21LQjjKlWH9l2I3wCke'],
    }),
    password: Schema.String.annotate({
      description: 'The new password for the user',
      jsonSchemaExamples: ['correct horse battery staple'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['token', 'password'].includes(key)),
    ),
  )
  .annotate({ description: 'Change password as long as the token is a valid token' })

export type ChangePasswordSchema = Schema.Schema.Type<typeof ChangePasswordSchemaSchema>

export const ClientApplicationSchemaSchema = Schema.Struct({
  appName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'An identifier for the app that uses the sdk, should be static across SDK restarts',
    jsonSchemaExamples: ['example-app'],
  }),
  instanceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A unique identifier identifying the instance of the application running the SDK. Often changes based on execution environment. For instance: two pods in Kubernetes will have two different instanceIds',
      jsonSchemaExamples: ['b77f3d13-5f48-4a7b-a3f4-a449b97ce43a'],
    }),
  ),
  sdkVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
      jsonSchemaExamples: ['unleash-client-java:7.0.0'],
    }),
  ),
  platformName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The platform the application is running on. For languages that compile to binaries, this can be omitted',
      jsonSchemaExamples: ['.NET Core'],
    }),
  ),
  platformVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the platform the application is running on. Languages that compile to binaries, this is expected to be the compiler version used to assemble the binary.',
      jsonSchemaExamples: ['3.1'],
    }),
  ),
  yggdrasilVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The semantic version of the Yggdrasil engine used by the client. If the client is using a native engine this can be omitted.',
      jsonSchemaExamples: ['1.0.0'],
    }),
  ),
  specVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the Unleash client specification the client supports',
      jsonSchemaExamples: ['3.0.0'],
    }),
  ),
  sdkFlavor: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider). Sent so adoption of the integration can be tracked alongside sdkVersion.',
      jsonSchemaExamples: ['unleash-openfeature-node-provider'],
    }),
  ),
  sdkFlavorVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'The version of the integration identified by sdk flavor, that has been built on top of an Unleash SDK',
      jsonSchemaExamples: ['1.0.1'],
    }),
  ),
  interval: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'How often (in seconds) does the client refresh its toggles',
    jsonSchemaExamples: [10],
  }),
  started: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Number,
  ]).annotate({
    description: 'Either an RFC-3339 timestamp or a unix timestamp in seconds',
    jsonSchemaExamples: ['2023-06-13T16:35:00.000Z'],
  }),
  strategies: Schema.Array(Schema.String).annotate({
    description: 'Which strategies the SDKs runtime knows about',
    jsonSchemaExamples: [['default', 'gradualRollout', 'remoteAddress']],
  }),
}).annotate({ description: 'A client application is an instance of one of our SDKs' })

export type ClientApplicationSchema = Schema.Schema.Type<typeof ClientApplicationSchemaSchema>

export const StrategyVariantSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The variant name. Must be unique for this feature flag',
      jsonSchemaExamples: ['blue_group'],
    }),
    weight: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    ).annotate({
      description:
        'The weight is the likelihood of any one user getting this variant. It is an integer between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
    }),
    weightType: Schema.Literals(['variable', 'fix']).annotate({
      description:
        'Set to `fix` if this variant must have exactly the weight allocated to it. If the type is `variable`, the weight will adjust so that the total weight of all variants adds up to 1000. Refer to the [variant weight documentation](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight).',
      jsonSchemaExamples: ['fix'],
    }),
    stickiness: Schema.String.annotate({
      description:
        'The [stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) to use for distribution of this variant. Stickiness is how Unleash guarantees that the same user gets the same variant every time',
      jsonSchemaExamples: ['custom.context.field'],
    }),
    payload: Schema.optionalKey(
      Schema.Struct({
        type: Schema.Literals(['json', 'csv', 'string', 'number']).annotate({
          description:
            'The type of the value. Commonly used types are string, number, json and csv.',
        }),
        value: Schema.String.annotate({ description: 'The actual value of payload' }),
      }).annotate({
        description: 'Extra data configured for this variant',
        jsonSchemaExamples: [{ type: 'json', value: '{"color": "red"}' }],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'weight', 'weightType', 'stickiness', 'payload'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Strategy variants allow you to attach any data to strategies instead of only returning `true`/`false`. Strategy variants take precedence over environment-level variants.',
  })

export type StrategyVariantSchema = Schema.Schema.Type<typeof StrategyVariantSchemaSchema>

export const FeatureStrategySchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A uuid for the feature strategy',
        jsonSchemaExamples: ['6b5157cb-343a-41e7-bfa3-7b4ec3044840'],
      }),
    ),
    name: Schema.String.annotate({
      description: 'The name or type of strategy',
      jsonSchemaExamples: ['flexibleRollout'],
    }),
    title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A descriptive title for the strategy',
        jsonSchemaExamples: ['Gradual Rollout 25-Prod'],
      }),
    ),
    disabled: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
        jsonSchemaExamples: [false],
      }),
    ),
    featureName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name or feature the strategy is attached to',
        jsonSchemaExamples: ['myAwesomeFeature'],
      }),
    ),
    sortOrder: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The order of the strategy in the list',
        jsonSchemaExamples: [9999],
      }),
    ),
    segments: Schema.optionalKey(
      Schema.Array(Schema.Number).annotate({
        description: 'A list of segment ids attached to the strategy',
        jsonSchemaExamples: [[1, 2]],
      }),
    ),
    constraints: Schema.optionalKey(
      Schema.Array(ConstraintSchemaSchema).annotate({
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      }),
    ),
    variants: Schema.optionalKey(
      Schema.Array(StrategyVariantSchemaSchema).annotate({
        description: 'Strategy level variants',
      }),
    ),
    parameters: Schema.optionalKey(ParametersSchemaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'title',
          'disabled',
          'featureName',
          'sortOrder',
          'segments',
          'constraints',
          'variants',
          'parameters',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A single activation strategy configuration schema for a feature' })

export type FeatureStrategySchema = Schema.Schema.Type<typeof FeatureStrategySchemaSchema>

export const DependentFeatureSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature we depend on.',
      jsonSchemaExamples: ['parent_feature'],
    }),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the parent feature should be enabled. When `false` variants are ignored. `true` by default.',
        jsonSchemaExamples: [false],
      }),
    ),
    variants: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The list of variants the parent feature should resolve to. Leave empty when you only want to check the `enabled` status.',
        jsonSchemaExamples: [['variantA', 'variantB']],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['feature', 'enabled', 'variants'].includes(key)),
    ),
  )
  .annotate({ description: 'Feature dependency on a parent feature in read model' })

export type DependentFeatureSchema = Schema.Schema.Type<typeof DependentFeatureSchemaSchema>

export const ClientFeatureSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The unique name of a feature flag. Is validated to be URL safe on creation',
      jsonSchemaExamples: ['new.payment.flow.stripe'],
    }),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'What kind of feature flag is this. Refer to the documentation on [feature flag types](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types) for more information',
        jsonSchemaExamples: ['release'],
      }),
    ),
    enabled: Schema.Boolean.annotate({
      description:
        'Whether the feature flag is enabled for the current API key or not. This is ANDed with the evaluation results of the strategies list, so if this is false, the evaluation result will always be false',
      jsonSchemaExamples: [true],
    }),
    impressionData: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'Set to true if SDKs should trigger [impression events](https://docs.getunleash.io/concepts/impression-data) when this flag is evaluated',
        jsonSchemaExamples: [false],
      }),
    ),
    project: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Which project this feature flag belongs to',
        jsonSchemaExamples: ['new.payment.flow'],
      }),
    ),
    strategies: Schema.optionalKey(
      Schema.Array(FeatureStrategySchemaSchema).annotate({
        description:
          'Evaluation strategies for this flag. Each entry in this list will be evaluated and ORed together',
      }),
    ),
    variants: Schema.optionalKey(
      Schema.NullOr(Schema.Array(VariantSchemaSchema)).annotate({
        description:
          '[Variants](https://docs.getunleash.io/concepts/feature-flag-variants#what-are-variants) configured for this flag',
      }),
    ),
    dependencies: Schema.optionalKey(
      Schema.Array(DependentFeatureSchemaSchema).annotate({
        description: 'Feature dependencies for this flag',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'type',
          'enabled',
          'impressionData',
          'project',
          'strategies',
          'variants',
          'dependencies',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Feature flag configuration used by SDKs to evaluate state of a flag' })

export type ClientFeatureSchema = Schema.Schema.Type<typeof ClientFeatureSchemaSchema>

export const ClientSegmentSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.annotate({ description: "The segment's id." }),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the segment.',
        jsonSchemaExamples: ['segment A'],
      }),
    ),
    constraints: Schema.Array(ConstraintSchemaSchema).annotate({
      description: 'List of constraints that determine which users are part of the segment',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'constraints'].includes(key)),
    ),
  )
  .annotate({
    description: 'Represents a client API segment of users defined by a set of constraints.',
  })

export type ClientSegmentSchema = Schema.Schema.Type<typeof ClientSegmentSchemaSchema>

export const ClientFeaturesDeltaSchemaSchema = Schema.Struct({
  events: Schema.Array(
    Schema.Union([
      Schema.Struct({
        eventId: Schema.Number,
        type: Schema.Literal('feature-updated'),
        feature: ClientFeatureSchemaSchema,
      }),
      Schema.Struct({
        eventId: Schema.Number,
        type: Schema.Literal('feature-removed'),
        featureName: Schema.String,
        project: Schema.String,
      }),
      Schema.Struct({
        eventId: Schema.Number,
        type: Schema.Literal('segment-updated'),
        segment: ClientSegmentSchemaSchema,
      }),
      Schema.Struct({
        eventId: Schema.Number,
        type: Schema.Literal('segment-removed'),
        segmentId: Schema.Number,
      }),
      Schema.Struct({
        eventId: Schema.Number,
        type: Schema.Literal('hydration'),
        features: Schema.Array(ClientFeatureSchemaSchema),
        segments: Schema.Array(ClientSegmentSchemaSchema),
      }),
    ]),
  ).annotate({ description: 'A list of delta events.' }),
}).annotate({ description: 'Schema for delta updates of feature configurations.' })

export type ClientFeaturesDeltaSchema = Schema.Schema.Type<typeof ClientFeaturesDeltaSchemaSchema>

export const ClientFeaturesQuerySchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    tag: Schema.optionalKey(
      Schema.Array(Schema.Array(Schema.String)).annotate({
        description: 'Features tagged with one of these tags are included',
        jsonSchemaExamples: [[['simple:payment', 'simple:stripejourney']]],
      }),
    ),
    project: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Features that are part of these projects are included in this response. This is now handled by API tokens and was marked as deprecated in v5',
        jsonSchemaExamples: [['new.payment.flow']],
        jsonSchemaDeprecated: true,
      }),
    ),
    namePrefix: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Features are filtered to only include features whose name starts with this prefix',
        jsonSchemaExamples: ['payment'],
      }),
    ),
    environment: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Strategies for the feature flag configured for this environment are included. This is now handled by API tokens and was marked as deprecated in v5',
        jsonSchemaDeprecated: true,
      }),
    ),
    inlineSegmentConstraints: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Set to true if requesting client does not support Unleash-Client-Specification 4.2.2 or newer. Modern SDKs will have this set to false, since they will be able to merge constraints and segments themselves',
        jsonSchemaExamples: [true],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['tag', 'project', 'namePrefix', 'environment', 'inlineSegmentConstraints'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Query parameters active for a client features request' })

export type ClientFeaturesQuerySchema = Schema.Schema.Type<typeof ClientFeaturesQuerySchemaSchema>

export const ClientFeaturesSchemaSchema = Schema.Struct({
  version: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description:
      'A version number for the format used in the response. Most Unleash instances now return version 2, which includes segments as a separate array',
    jsonSchemaExamples: [2],
  }),
  features: Schema.Array(ClientFeatureSchemaSchema).annotate({
    description: 'A list of feature flags with their configuration',
  }),
  segments: Schema.optionalKey(
    Schema.Array(ClientSegmentSchemaSchema).annotate({
      description:
        'A list of [Segments](https://docs.getunleash.io/concepts/segments) configured for this Unleash instance',
    }),
  ),
  query: Schema.optionalKey(
    ClientFeaturesQuerySchemaSchema.annotate({
      description:
        'A summary of filters and parameters sent to the endpoint. Used by the server to build the features and segments response',
    }),
  ),
}).annotate({ description: 'Configuration data for backend SDKs for evaluating feature flags.' })

export type ClientFeaturesSchema = Schema.Schema.Type<typeof ClientFeaturesSchemaSchema>

export const ClientMetricsSchemaSchema = Schema.Struct({
  appName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'The name of the application that is evaluating toggles',
    jsonSchemaExamples: ['insurance-selector'],
  }),
  instanceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A [(somewhat) unique identifier](https://docs.getunleash.io/sdks/node#advanced-usage) for the application',
      jsonSchemaExamples: ['application-name-dacb1234'],
    }),
  ),
  sdkVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
      jsonSchemaExamples: ['unleash-client-java:7.0.0'],
    }),
  ),
  platformName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The platform the application is running on. For languages that compile to binaries, this can be omitted',
      jsonSchemaExamples: ['.NET Core'],
    }),
  ),
  platformVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the platform the application is running on. Languages that compile to binaries, this is expected to be the compiler version used to assemble the binary.',
      jsonSchemaExamples: ['3.1'],
    }),
  ),
  yggdrasilVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The semantic version of the Yggdrasil engine used by the client. If the client is using a native engine this can be omitted.',
      jsonSchemaExamples: ['1.0.0'],
    }),
  ),
  specVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the Unleash client specification the client supports',
      jsonSchemaExamples: ['3.0.0'],
    }),
  ),
  sdkFlavor: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider). Sent so adoption of the integration can be tracked alongside sdkVersion.',
      jsonSchemaExamples: ['unleash-openfeature-node-provider'],
    }),
  ),
  sdkFlavorVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'The version of the integration identified by sdk flavor, that has been built on top of an Unleash SDK',
      jsonSchemaExamples: ['1.0.1'],
    }),
  ),
  bucket: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        start: DateSchemaSchema.annotate({
          description:
            'The start of the time window these metrics are valid for. The window is usually 1 hour wide',
          jsonSchemaExamples: ['1926-05-08T12:00:00.000Z'],
        }),
        stop: DateSchemaSchema.annotate({
          description:
            'The end of the time window these metrics are valid for. The window is 1 hour wide',
          jsonSchemaExamples: ['1926-05-08T13:00:00.000Z'],
        }),
        toggles: Schema.Record(
          Schema.String,
          Schema.Struct({
            yes: Schema.optionalKey(
              Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'How many times the toggle evaluated to true',
                jsonSchemaExamples: [974],
              }),
            ),
            no: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'How many times the toggle evaluated to false',
                jsonSchemaExamples: [50],
              }),
            ),
            variants: Schema.optionalKey(
              Schema.NullOr(
                Schema.Record(
                  Schema.String,
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ).annotate({
                description:
                  'An object describing how many times each variant was returned. Variant names are used as properties, and the number of times they were exposed is the corresponding value (i.e. `{ [variantName]: number }`).',
                jsonSchemaExamples: [{ variantA: 15, variantB: 25, variantC: 5 }],
              }),
            ),
          }),
        ).annotate({
          description: 'an object containing feature names with yes/no plus variant usage',
          jsonSchemaExamples: [
            {
              myCoolToggle: { yes: 25, no: 42, variants: { blue: 6, green: 15, red: 46 } },
              myOtherToggle: { yes: 0, no: 100 },
            },
          ],
        }),
      }),
    ).annotate({
      description:
        'Holds all metrics gathered over a window of time. Typically 1 hour wide. May be omitted or null when the request only carries impact metrics.',
    }),
  ),
}).annotate({
  description: 'Client usage metrics, accumulated in buckets of hour by hour by default',
})

export type ClientMetricsSchema = Schema.Schema.Type<typeof ClientMetricsSchemaSchema>

export const CloneFeatureSchemaSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the new feature',
    jsonSchemaExamples: ['new-feature'],
  }),
  replaceGroupId: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to use the new feature name as its group ID or not. Group ID is used for calculating [stickiness](https://docs.getunleash.io/concepts/stickiness#calculation). Defaults to true.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ description: 'Copy of a feature with a new name' })

export type CloneFeatureSchema = Schema.Schema.Type<typeof CloneFeatureSchemaSchema>

export const LegalValueSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.String.annotate({
      description: 'The valid value',
      jsonSchemaExamples: ['#c154c1'],
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Describes this specific legal value',
        jsonSchemaExamples: ['Deep fuchsia'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'description'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Describes a legal value. Typically used to limit possible values for contextFields or strategy properties',
  })

export type LegalValueSchema = Schema.Schema.Type<typeof LegalValueSchemaSchema>

export const ContextFieldSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of the context field',
      jsonSchemaExamples: ['userId'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The description of the context field.',
        jsonSchemaExamples: ['Used to uniquely identify users'],
      }),
    ),
    stickiness: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Does this context field support being used for [stickiness](https://docs.getunleash.io/concepts/stickiness) calculations',
        jsonSchemaExamples: [true],
      }),
    ),
    sortOrder: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Used when sorting a list of context fields. Is also used as a tiebreaker if a list of context fields is sorted alphabetically.',
        jsonSchemaExamples: [900],
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When this context field was created',
        jsonSchemaExamples: ['2023-06-29T10:19:00.000Z'],
      }),
    ),
    usedInFeatures: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        {
          description: 'Number of projects where this context field is used in',
          jsonSchemaExamples: [3],
        },
      ),
    ),
    usedInProjects: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        {
          description: 'Number of projects where this context field is used in',
          jsonSchemaExamples: [2],
        },
      ),
    ),
    legalValues: Schema.optionalKey(
      Schema.Array(LegalValueSchemaSchema).annotate({
        description:
          'Allowed values for this context field schema. Can be used to narrow down accepted input',
      }),
    ),
    project: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The project this context field belongs to (if it is project-specific)',
        jsonSchemaExamples: ['my-project'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'description',
          'stickiness',
          'sortOrder',
          'createdAt',
          'usedInFeatures',
          'usedInProjects',
          'legalValues',
          'project',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A representation of a [context field](https://docs.getunleash.io/concepts/unleash-context).',
  })

export type ContextFieldSchema = Schema.Schema.Type<typeof ContextFieldSchemaSchema>

export const ContextFieldStrategiesSchemaSchema = Schema.Struct({
  strategies: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The ID of the strategy.',
        jsonSchemaExamples: ['433ae8d9-dd69-4ad0-bc46-414aedbe9c55'],
      }),
      featureName: Schema.String.annotate({
        description: 'The name of the feature that contains this strategy.',
        jsonSchemaExamples: ['best-feature'],
      }),
      projectId: Schema.String.annotate({
        description: 'The ID of the project that contains this feature.',
      }),
      environment: Schema.String.annotate({
        description: 'The ID of the environment where this strategy is in.',
      }),
      strategyName: Schema.String.annotate({ description: 'The name of the strategy.' }),
    }),
  ).annotate({ description: 'List of strategies using the context field' }),
}).annotate({
  description: 'A wrapper object containing all strategies that use a specific context field',
})

export type ContextFieldStrategiesSchema = Schema.Schema.Type<
  typeof ContextFieldStrategiesSchemaSchema
>

export const ContextFieldsSchemaSchema = Schema.Array(ContextFieldSchemaSchema).annotate({
  description: 'A list of context fields',
})

export type ContextFieldsSchema = Schema.Schema.Type<typeof ContextFieldsSchemaSchema>

export const CreateApiTokenSchemaSchema = Schema.Union([
  Schema.Struct({
    expiresAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time when this token should expire.',
        jsonSchemaExamples: ['2023-07-04T11:26:24+02:00'],
      }),
    ),
    type: Schema.String.check(
      Schema.isPattern(
        /^([Cc][Ll][Ii][Ee][Nn][Tt]|[Bb][Aa][Cc][Kk][Ee][Nn][Dd]|[Ff][Rr][Oo][Nn][Tt][Ee][Nn][Dd])$/,
      ),
    ).annotate({
      description:
        'A client or frontend token. Must be one of the strings "client" (deprecated), "backend" (preferred over "client") or "frontend" (not case sensitive).',
      jsonSchemaExamples: ['frontend'],
    }),
    environment: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The environment that the token should be valid for. Defaults to "default"',
        jsonSchemaExamples: ['development'],
      }),
    ),
    project: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The project that the token should be valid for. Defaults to "*" meaning every project. This property is mutually incompatible with the `projects` property. If you specify one, you cannot specify the other.',
        jsonSchemaExamples: ['project-851'],
      }),
    ),
    projects: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'A list of projects that the token should be valid for. This property is mutually incompatible with the `project` property. If you specify one, you cannot specify the other.',
        jsonSchemaExamples: [['project-851', 'project-852']],
      }),
    ),
    tokenName: Schema.String.annotate({
      description: 'The name of the token.',
      jsonSchemaExamples: ['token-64522'],
    }),
    appName: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['checkout-service'] }),
    ),
  }),
]).annotate({
  description:
    'The data required to create an [Unleash API token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys).',
})

export type CreateApiTokenSchema = Schema.Schema.Type<typeof CreateApiTokenSchemaSchema>

export const CreateApplicationRequestSchemaSchema = Schema.Struct({
  appName: Schema.String.check(
    Schema.isPattern(/^[A-Za-z0-9][A-Za-z0-9._~-]*$/),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description:
      'The name SDKs report and tokens link to. It can never change. Letters, digits, `.`, `_`, `~` and `-`, starting with a letter or digit.',
    jsonSchemaExamples: ['checkout-service'],
  }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'What the application does.',
      jsonSchemaExamples: ['Payment and basket service'],
    }),
  ),
}).annotate({ description: 'An application to create before any SDK reports it.' })

export type CreateApplicationRequestSchema = Schema.Schema.Type<
  typeof CreateApplicationRequestSchemaSchema
>

export const CreateApplicationSchemaSchema = Schema.Struct({
  strategies: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Which [strategies](https://docs.getunleash.io/concepts#activation-strategies) the application has loaded. Useful when trying to figure out if your [custom strategy](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) has been loaded in the SDK',
      jsonSchemaExamples: [['standard', 'gradualRollout', 'mySpecialCustomStrategy']],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A link to reference the application reporting the metrics. Could for instance be a GitHub link to the repository of the application',
      jsonSchemaExamples: ['https://github.com/Unleash/unleash-proxy-client-js'],
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description: "Css color to be used to color the application's entry in the application list",
      jsonSchemaExamples: ['red'],
    }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An URL to an icon file to be used for the applications's entry in the application list",
      jsonSchemaExamples: ['https://github.com/favicon.ico'],
    }),
  ),
}).annotate({ description: 'Reported application information from Unleash SDKs' })

export type CreateApplicationSchema = Schema.Schema.Type<typeof CreateApplicationSchemaSchema>

export const CreateContextFieldSchemaSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the context field',
      jsonSchemaExamples: ["The user's subscription tier"],
    }),
  ),
  stickiness: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
      jsonSchemaExamples: [false],
    }),
  ),
  sortOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'How this context field should be sorted if no other sort order is selected',
      jsonSchemaExamples: [2],
    }),
  ),
  legalValues: Schema.optionalKey(
    Schema.Array(LegalValueSchemaSchema).annotate({
      description: 'A list of allowed values for this context field',
      jsonSchemaExamples: [[{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }]],
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The project this context field belongs to (if it is project-specific)',
      jsonSchemaExamples: ['my-project'],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The name of the context field.',
    jsonSchemaExamples: ['subscriptionTier'],
  }),
}).annotate({ description: 'Data used to create a context field configuration.' })

export type CreateContextFieldSchema = Schema.Schema.Type<typeof CreateContextFieldSchemaSchema>

export const CreateDependentFeatureSchemaSchema = Schema.Struct({
  feature: Schema.String.annotate({
    description: 'The name of the feature we depend on.',
    jsonSchemaExamples: ['parent_feature'],
  }),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the parent feature should be enabled. When `false` variants are ignored. `true` by default.',
      jsonSchemaExamples: [false],
    }),
  ),
  variants: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of variants the parent feature should resolve to. Leave empty when you only want to check the `enabled` status.',
      jsonSchemaExamples: [['variantA', 'variantB']],
    }),
  ),
}).annotate({ description: 'Feature dependency on a parent feature in write model' })

export type CreateDependentFeatureSchema = Schema.Schema.Type<
  typeof CreateDependentFeatureSchemaSchema
>

export const CreateFeatureNamingPatternSchemaSchema = Schema.Struct({
  pattern: Schema.NullOr(Schema.String).annotate({
    description:
      'A JavaScript regular expression pattern, without the start and end delimiters. Optional flags are not allowed.',
    jsonSchemaExamples: ['^[A-Za-z]+\\.[A-Za-z]+\\.[A-Za-z0-9-]+$'],
  }),
  example: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An example of a feature name that matches the pattern. Must itself match the pattern supplied.',
      jsonSchemaExamples: ['dx.feature.1-135'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A description of the pattern in a human-readable format. Will be shown to users when they create a new feature flag.',
      jsonSchemaExamples: [
        '<project>.<featureName>.<ticket>\n\nThe flag name should contain the project name, the feature name, and the ticket number, each separated by a dot.',
      ],
    }),
  ),
}).annotate({ description: 'Create a feature naming pattern' })

export type CreateFeatureNamingPatternSchema = Schema.Schema.Type<
  typeof CreateFeatureNamingPatternSchemaSchema
>

export const TagSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'The value of the tag.', jsonSchemaExamples: ['a-tag-value'] }),
    type: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
      jsonSchemaExamples: ['simple'],
    }),
    color: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/))).annotate({
        description: 'The hexadecimal color code for the tag type.',
        jsonSchemaExamples: ['#FFFFFF'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'type', 'color'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Representation of a [tag](https://docs.getunleash.io/concepts/feature-flags#tags)',
  })

export type TagSchema = Schema.Schema.Type<typeof TagSchemaSchema>

export const CreateFeatureSchemaSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Unique feature name',
    jsonSchemaExamples: ['disable-comments'],
  }),
  type: Schema.optionalKey(
    Schema.Literals([
      'experiment',
      'kill-switch',
      'release',
      'operational',
      'permission',
      'sunset',
    ]).annotate({
      description:
        "The feature flag's [type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types). One of experiment, kill-switch, release, operational, permission, or sunset",
      jsonSchemaExamples: ['release'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Detailed description of the feature',
      jsonSchemaExamples: ['Controls disabling of the comments section in case of an incident'],
    }),
  ),
  impressionData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
      jsonSchemaExamples: [false],
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(TagSchemaSchema).annotate({ description: 'Tags to add to the feature.' }),
  ),
}).annotate({ description: 'Data used to create a new feature flag.' })

export type CreateFeatureSchema = Schema.Schema.Type<typeof CreateFeatureSchemaSchema>

export const CreateStrategyVariantSchemaSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The variant name. Must be unique for this feature flag',
    jsonSchemaExamples: ['blue_group'],
  }),
  weight: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1000),
  ).annotate({
    description:
      'The weight is the likelihood of any one user getting this variant. It is an integer between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
  }),
  weightType: Schema.Literals(['variable', 'fix']).annotate({
    description:
      'Set to `fix` if this variant must have exactly the weight allocated to it. If the type is `variable`, the weight will adjust so that the total weight of all variants adds up to 1000. Refer to the [variant weight documentation](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight).',
    jsonSchemaExamples: ['fix'],
  }),
  stickiness: Schema.String.annotate({
    description:
      'The [stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) to use for distribution of this variant. Stickiness is how Unleash guarantees that the same user gets the same variant every time',
    jsonSchemaExamples: ['custom.context.field'],
  }),
  payload: Schema.optionalKey(
    Schema.Struct({
      type: Schema.Literals(['json', 'csv', 'string', 'number']).annotate({
        description: 'The type of the value. Commonly used types are string, number, json and csv.',
      }),
      value: Schema.String.annotate({ description: 'The actual value of payload' }),
    }).annotate({
      description: 'Extra data configured for this variant',
      jsonSchemaExamples: [{ type: 'json', value: '{"color": "red"}' }],
    }),
  ),
}).annotate({
  description:
    'Strategy variants allow you to attach any data to strategies instead of only returning `true`/`false`. Strategy variants take precedence over environment-level variants.',
})

export type CreateStrategyVariantSchema = Schema.Schema.Type<
  typeof CreateStrategyVariantSchemaSchema
>

export const CreateFeatureStrategySchemaSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the strategy type',
    jsonSchemaExamples: ['flexibleRollout'],
  }),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A descriptive title for the strategy',
      jsonSchemaExamples: ['Gradual Rollout 25-Prod'],
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
      jsonSchemaExamples: [false],
    }),
  ),
  sortOrder: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The order of the strategy in the list',
      jsonSchemaExamples: [9999],
    }),
  ),
  constraints: Schema.optionalKey(
    Schema.Array(ConstraintSchemaSchema).annotate({
      description:
        'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      jsonSchemaExamples: [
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
  variants: Schema.optionalKey(
    Schema.Array(CreateStrategyVariantSchemaSchema).annotate({
      description: 'Strategy level variants',
    }),
  ),
  parameters: Schema.optionalKey(
    ParametersSchemaSchema.annotate({
      description: 'An object containing the parameters for the strategy',
      jsonSchemaExamples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'Ids of segments to use for this strategy',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
}).annotate({ description: 'Create a strategy configuration in a feature' })

export type CreateFeatureStrategySchema = Schema.Schema.Type<
  typeof CreateFeatureStrategySchemaSchema
>

export const CreateGroupSchemaSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the group',
    jsonSchemaExamples: ['DX team'],
  }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A custom description of the group',
      jsonSchemaExamples: ['Current members of the DX squad'],
    }),
  ),
  mappingsSSO: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of SSO groups that should map to this Unleash group',
      jsonSchemaExamples: [['SSOGroup1', 'SSOGroup2']],
    }),
  ),
  rootRole: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description:
        'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
      jsonSchemaExamples: [1],
    }),
  ),
  users: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        user: Schema.Struct({
          id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The user id',
            jsonSchemaExamples: [123],
          }),
        }).annotate({ description: 'A minimal user object' }),
      }).annotate({ description: 'A minimal user object' }),
    ).annotate({ description: 'A list of users belonging to this group' }),
  ),
}).annotate({ description: 'A detailed information about a user group' })

export type CreateGroupSchema = Schema.Schema.Type<typeof CreateGroupSchemaSchema>

export const CreateInvitedUserSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    username: Schema.optionalKey(
      Schema.String.annotate({
        description: "The user's username. Must be unique if provided.",
        jsonSchemaExamples: ['Hunter'],
      }),
    ),
    email: Schema.String.annotate({
      description: "The invited user's email address",
      jsonSchemaExamples: ['hunter@example.com'],
    }),
    name: Schema.String.annotate({
      description: "The user's name",
      jsonSchemaExamples: ['Hunter Burgan'],
    }),
    password: Schema.String.annotate({
      description: "The user's password",
      jsonSchemaExamples: ['hunter2'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['username', 'email', 'name', 'password'].includes(key)),
    ),
  )
  .annotate({ description: 'Data used to create a user that has been invited to Unleash.' })

export type CreateInvitedUserSchema = Schema.Schema.Type<typeof CreateInvitedUserSchemaSchema>

export const CreatePatSchemaSchema = Schema.Struct({
  description: Schema.String.annotate({
    description: "The PAT's description.",
    jsonSchemaExamples: ['user:xyzrandomstring'],
  }),
  expiresAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: "The PAT's expiration date.",
    jsonSchemaExamples: ['2023-04-19T08:15:14.000Z'],
  }),
}).annotate({
  description:
    'Describes the properties required to create a [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PAT. PATs are automatically scoped to the authenticated user.',
})

export type CreatePatSchema = Schema.Schema.Type<typeof CreatePatSchemaSchema>

export const CreateProjectApiTokenSchemaSchema = Schema.Struct({
  type: Schema.String.check(
    Schema.isPattern(
      /^([Cc][Ll][Ii][Ee][Nn][Tt]|[Bb][Aa][Cc][Kk][Ee][Nn][Dd]|[Ff][Rr][Oo][Nn][Tt][Ee][Nn][Dd])$/,
    ),
  ).annotate({
    description:
      'A client or frontend token. Must be one of the strings "client" (deprecated), "backend" (preferred over "client") or "frontend" (not case sensitive).',
    jsonSchemaExamples: ['frontend'],
  }),
  environment: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('default'))).annotate({
    description: 'The environment that the token should be valid for. Defaults to "default".',
    jsonSchemaExamples: ['development'],
  }),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the token should expire. The date should be in ISO 8601 format.',
      jsonSchemaExamples: ['2023-10-01T00:00:00Z'],
    }),
  ),
  tokenName: Schema.String.annotate({
    description: 'A unique name for this particular token',
    jsonSchemaExamples: ['some-user'],
  }),
}).annotate({
  description:
    'The schema for creating a project API token. This schema is used to create a new project API token.',
})

export type CreateProjectApiTokenSchema = Schema.Schema.Type<
  typeof CreateProjectApiTokenSchemaSchema
>

export const CreateStrategySchemaSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the strategy type. Must be unique.',
    jsonSchemaExamples: ['my-custom-strategy'],
  }),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the strategy',
      jsonSchemaExamples: ['My awesome strategy'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the strategy type.',
      jsonSchemaExamples: ['Enable the feature for users who have not logged in before.'],
    }),
  ),
  editable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the strategy type is editable or not. Defaults to `true`.',
      jsonSchemaExamples: [false],
    }),
  ),
  deprecated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the strategy type is deprecated or not. Defaults to `false`.',
      jsonSchemaExamples: [true],
    }),
  ),
  parameters: Schema.Array(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'The name of the parameter',
        jsonSchemaExamples: ['Rollout percentage'],
      }),
      type: Schema.Literals(['string', 'percentage', 'list', 'number', 'boolean']).annotate({
        description:
          'The [type of the parameter](https://docs.getunleash.io/concepts/activation-strategies#parameters)',
        jsonSchemaExamples: ['percentage'],
      }),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A description of this strategy parameter. Use this to indicate to the users what the parameter does.',
          jsonSchemaExamples: ['How many percent of users should see this feature?'],
        }),
      ),
      required: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether this parameter must be configured when using the strategy. Defaults to `false`',
          jsonSchemaExamples: [false],
        }),
      ),
    }),
  ).annotate({
    description:
      'The parameter list lets you pass arguments to your custom activation strategy. These will be made available to your custom strategy implementation.',
  }),
}).annotate({
  description:
    'The data required to create a strategy type. Refer to the docs on [custom strategy types](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) for more information.',
})

export type CreateStrategySchema = Schema.Schema.Type<typeof CreateStrategySchemaSchema>

export const CreateTagSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.String.check(Schema.isPattern(/^\s*\S.{0,48}\S\s*$/)).annotate({
      description:
        'The value of the tag. The value must be between 2 and 50 characters long. Leading and trailing whitespace is ignored and will be trimmed before saving the tag value.',
      jsonSchemaExamples: ['a-tag-value'],
    }),
    type: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
      jsonSchemaExamples: ['simple'],
    }),
    color: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/))).annotate({
        description: 'The hexadecimal color code for the tag type.',
        jsonSchemaExamples: ['#FFFFFF'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'type', 'color'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Data used to create a new [tag](https://docs.getunleash.io/concepts/feature-flags#tags)',
  })

export type CreateTagSchema = Schema.Schema.Type<typeof CreateTagSchemaSchema>

export const CreateUserResponseSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The user id',
      jsonSchemaExamples: [123],
    }),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Name of the user',
        jsonSchemaExamples: ['User'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Email of the user',
        jsonSchemaExamples: ['user@example.com'],
      }),
    ),
    username: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A unique username for the user',
        jsonSchemaExamples: ['hunter'],
      }),
    ),
    imageUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'URL used for the user profile image',
        jsonSchemaExamples: ['https://example.com/242x200.png'],
      }),
    ),
    inviteLink: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If the user is actively inviting other users, this is the link that can be shared with other users',
        jsonSchemaExamples: ['http://localhost:4242/invite-link/some-secret'],
      }),
    ),
    loginAttempts: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'How many unsuccessful attempts at logging in has the user made',
        jsonSchemaExamples: [3],
      }),
    ),
    emailSent: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Is the welcome email sent to the user or not',
        jsonSchemaExamples: [false],
      }),
    ),
    rootRole: Schema.optionalKey(
      Schema.Union([
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          jsonSchemaExamples: [1],
        }),
        Schema.Literals(['Admin', 'Editor', 'Viewer', 'Owner', 'Member', 'Reader']).annotate({
          jsonSchemaExamples: ['Admin'],
        }),
      ]).annotate({
        description:
          'Which [root role](https://docs.getunleash.io/concepts/rbac#predefined-roles) this user is assigned. Usually a numeric role ID, but can be a string when returning newly created user with an explicit string role.',
      }),
    ),
    seenAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The last time this user logged in',
        jsonSchemaExamples: ['2023-06-30T11:42:00.345Z'],
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The user was created at this time',
        jsonSchemaExamples: ['2023-06-30T11:41:00.123Z'],
      }),
    ),
    accountType: Schema.optionalKey(
      Schema.Literals(['User', 'Service Account']).annotate({
        description: 'A user is either an actual User or a Service Account',
        jsonSchemaExamples: ['User'],
      }),
    ),
    permissions: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Deprecated' }),
    ),
    scimId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The SCIM ID of the user, only present if managed by SCIM',
        jsonSchemaExamples: ['01HTMEXAMPLESCIMID7SWWGHN6'],
      }),
    ),
    seatType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The seat type of this user',
        jsonSchemaExamples: ['Regular'],
      }),
    ),
    companyRole: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The role of the user within the company.',
        jsonSchemaExamples: ['Developer'],
      }),
    ),
    productUpdatesEmailConsent: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Whether the user has consented to receive product update emails.',
        jsonSchemaExamples: [false],
      }),
    ),
    activeSessions: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Count of active browser sessions for this user',
        jsonSchemaExamples: [2],
      }),
    ),
    deletedSessions: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Experimental. The number of deleted browser sessions after last login',
        jsonSchemaExamples: [1],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'email',
          'username',
          'imageUrl',
          'inviteLink',
          'loginAttempts',
          'emailSent',
          'rootRole',
          'seenAt',
          'createdAt',
          'accountType',
          'permissions',
          'scimId',
          'seatType',
          'companyRole',
          'productUpdatesEmailConsent',
          'activeSessions',
          'deletedSessions',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An Unleash user after creation' })

export type CreateUserResponseSchema = Schema.Schema.Type<typeof CreateUserResponseSchemaSchema>

export const CreateUserSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    username: Schema.optionalKey(
      Schema.String.annotate({
        description: "The user's username. Must be provided if email is not provided.",
        jsonSchemaExamples: ['hunter'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: "The user's email address. Must be provided if username is not provided.",
        jsonSchemaExamples: ['user@example.com'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The user's name (not the user's username).",
        jsonSchemaExamples: ['Sam Seawright'],
      }),
    ),
    password: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Password for the user',
        jsonSchemaExamples: ['k!5As3HquUrQ'],
      }),
    ),
    rootRole: Schema.Union([
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        jsonSchemaExamples: [1],
      }),
      Schema.Literals(['Admin', 'Editor', 'Viewer', 'Owner', 'Member', 'Reader']).annotate({
        jsonSchemaExamples: ['Admin'],
      }),
    ]).annotate({
      description:
        "The role to assign to the user. Can be either the role's ID or its unique name.",
    }),
    sendEmail: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether to send a welcome email with a login link to the user or not. Defaults to `true`.',
        jsonSchemaExamples: [false],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['username', 'email', 'name', 'password', 'rootRole', 'sendEmail'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The payload must contain at least one of the name and email properties, though which one is up to you. For the user to be able to log in to the system, the user must have an email.',
  })

export type CreateUserSchema = Schema.Schema.Type<typeof CreateUserSchemaSchema>

export const DependenciesExistSchemaSchema = Schema.Boolean.annotate({
  description: '`true` when any dependencies exist, `false` when no dependencies exist.',
})

export type DependenciesExistSchema = Schema.Schema.Type<typeof DependenciesExistSchemaSchema>

export const DoraFeaturesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({ description: 'The name of a feature flag' }),
    timeToProduction: Schema.Number.annotate({
      description: 'The average number of days it takes a feature flag to get into production',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'timeToProduction'].includes(key)),
    ),
  )
  .annotate({ description: 'The representation of a dora time to production feature metric' })

export type DoraFeaturesSchema = Schema.Schema.Type<typeof DoraFeaturesSchemaSchema>

export const EdgeEnvironmentProjectsListSchemaSchema = Schema.Struct({
  tokens: Schema.Array(
    Schema.StructWithRest(
      Schema.Struct({
        environment: Schema.String.annotate({
          description: 'The name of an existing environment',
          jsonSchemaExamples: ['development'],
        }),
        projects: Schema.Array(
          Schema.String.annotate({ jsonSchemaExamples: ['default'] }),
        ).annotate({
          description: "The list of projects Edge wants access to, or '*' for a wildcard token",
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['environment', 'projects'].includes(key)),
        ),
      )
      .annotate({ description: 'A list of requested environment -> projects tuples.' }),
  ).annotate({ description: 'A list of requested api tokens.' }),
}).annotate({
  description: 'Schema to request api tokens for a list of environment -> projects tuples',
})

export type EdgeEnvironmentProjectsListSchema = Schema.Schema.Type<
  typeof EdgeEnvironmentProjectsListSchemaSchema
>

export const EdgeTokenSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    projects: Schema.Array(Schema.String).annotate({
      description:
        'The list of projects this token has access to. If the token has access to specific projects they will be listed here. If the token has access to all projects it will be represented as [`*`]',
      jsonSchemaExamples: [['developerexperience', 'enterprisegrowth']],
    }),
    environment: Schema.String.annotate({
      description: 'The environment this token as access to',
      jsonSchemaExamples: ['development'],
    }),
    type: Schema.Literals(['client', 'admin', 'frontend', 'backend']).annotate({
      description:
        "The [API token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys)'s **type**. Unleash supports three different types of API tokens ([ADMIN](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#admin-tokens), [CLIENT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#backend-tokens), [FRONTEND](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#frontend-tokens)). They all have varying access, so when validating a token it's important to know what kind you're dealing with",
      jsonSchemaExamples: ['client'],
    }),
    token: Schema.String.annotate({
      description:
        'The actual token value. [Unleash API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys) are comprised of three parts. <project(s)>:<environment>.randomcharacters',
      jsonSchemaExamples: [
        '*:development.5c806b5320c88cf27e81f3e9b97dab298a77d5879316e3c2d806206b',
      ],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['projects', 'environment', 'type', 'token'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A representation of a client token, limiting access to [CLIENT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#backend-tokens) (used by serverside SDKs) or [FRONTEND](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#frontend-tokens) (used by proxy SDKs)',
  })

export type EdgeTokenSchema = Schema.Schema.Type<typeof EdgeTokenSchemaSchema>

export const EmailSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.annotate({
      description: 'The email address',
      jsonSchemaExamples: ['test@example.com'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['email'].includes(key))))
  .annotate({
    description:
      'Represents the email of a user. Used to send email communication (reset password, welcome mail etc)',
  })

export type EmailSchema = Schema.Schema.Type<typeof EmailSchemaSchema>

export const EnvironmentProjectSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of the environment',
      jsonSchemaExamples: ['development'],
    }),
    type: Schema.String.annotate({
      description:
        'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types).',
      jsonSchemaExamples: ['production'],
    }),
    enabled: Schema.Boolean.annotate({
      description: '`true` if the environment is enabled for the project, otherwise `false`',
      jsonSchemaExamples: [true],
    }),
    protected: Schema.Boolean.annotate({
      description:
        '`true` if the environment is protected, otherwise `false`. A *protected* environment can not be deleted.',
      jsonSchemaExamples: [false],
    }),
    sortOrder: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Priority of the environment in a list of environments, the lower the value, the higher up in the list the environment will appear',
      jsonSchemaExamples: [1],
    }),
    projectApiTokenCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'The number of client and front-end API tokens that have access to this project',
        jsonSchemaExamples: [5],
      }),
    ),
    projectEnabledToggleCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of features enabled in this environment for this project',
        jsonSchemaExamples: [7],
      }),
    ),
    defaultStrategy: Schema.optionalKey(
      FeatureStrategySchemaSchema.annotate({
        description:
          'The strategy configuration to add when enabling a feature environment by default',
      }),
    ),
    visible: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the environment can be enabled for feature flags in the project',
        jsonSchemaExamples: [true],
      }),
    ),
    requiredApprovals: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate(
        {
          description:
            'Experimental field. The number of approvals required before a change request can be applied in this environment.',
          jsonSchemaExamples: [3],
        },
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'type',
          'enabled',
          'protected',
          'sortOrder',
          'projectApiTokenCount',
          'projectEnabledToggleCount',
          'defaultStrategy',
          'visible',
          'requiredApprovals',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: "Describes a project's configuration in a given environment." })

export type EnvironmentProjectSchema = Schema.Schema.Type<typeof EnvironmentProjectSchemaSchema>

export const EnvironmentSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of the environment',
      jsonSchemaExamples: ['my-dev-env'],
    }),
    type: Schema.String.annotate({
      description:
        'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types).',
      jsonSchemaExamples: ['development'],
    }),
    enabled: Schema.Boolean.annotate({
      description: '`true` if the environment is enabled for the project, otherwise `false`.',
      jsonSchemaExamples: [true],
    }),
    protected: Schema.Boolean.annotate({
      description:
        '`true` if the environment is protected, otherwise `false`. A *protected* environment can not be deleted.',
      jsonSchemaExamples: [true],
    }),
    sortOrder: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Priority of the environment in a list of environments, the lower the value, the higher up in the list the environment will appear. Needs to be an integer',
      jsonSchemaExamples: [3],
    }),
    projectCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        { description: 'The number of projects with this environment', jsonSchemaExamples: [10] },
      ),
    ),
    apiTokenCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        {
          description: 'The number of API tokens for the project environment',
          jsonSchemaExamples: [6],
        },
      ),
    ),
    enabledToggleCount: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        {
          description: 'The number of enabled toggles for the project environment',
          jsonSchemaExamples: [10],
        },
      ),
    ),
    requiredApprovals: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate(
        {
          description:
            'Experimental field. The number of approvals required before a change request can be applied in this environment.',
          jsonSchemaExamples: [3],
        },
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'type',
          'enabled',
          'protected',
          'sortOrder',
          'projectCount',
          'apiTokenCount',
          'enabledToggleCount',
          'requiredApprovals',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A definition of the project environment' })

export type EnvironmentSchema = Schema.Schema.Type<typeof EnvironmentSchemaSchema>

export const EnvironmentsProjectSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Version of the environments schema',
      jsonSchemaExamples: [1],
    }),
    environments: Schema.Array(EnvironmentProjectSchemaSchema).annotate({
      description: 'List of environments',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['version', 'environments'].includes(key)),
    ),
  )
  .annotate({ description: 'Environments defined for a given project' })

export type EnvironmentsProjectSchema = Schema.Schema.Type<typeof EnvironmentsProjectSchemaSchema>

export const EnvironmentsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Version of the environments schema',
      jsonSchemaExamples: [1],
    }),
    environments: Schema.Array(EnvironmentSchemaSchema).annotate({
      description: 'List of environments',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['version', 'environments'].includes(key)),
    ),
  )
  .annotate({ description: 'A versioned list of environments' })

export type EnvironmentsSchema = Schema.Schema.Type<typeof EnvironmentsSchemaSchema>

export const EventCreatorsSchemaSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The user id.',
        jsonSchemaExamples: [50],
      }),
      name: Schema.String.annotate({
        description:
          "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
        jsonSchemaExamples: ['User'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  ),
).annotate({ description: 'A list of event creators' })

export type EventCreatorsSchema = Schema.Schema.Type<typeof EventCreatorsSchemaSchema>

export const EventSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The ID of the event. An increasing natural number.',
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time the event happened as a RFC 3339-conformant timestamp.',
      jsonSchemaExamples: ['2023-07-05T12:56:00.000Z'],
    }),
    type: Schema.Literals([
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
    ]).annotate({
      description:
        'What [type](https://docs.getunleash.io/concepts/events#event-types) of event this is',
      jsonSchemaExamples: ['feature-created'],
    }),
    createdBy: Schema.String.annotate({
      description: 'Which user created this event',
      jsonSchemaExamples: ['johndoe'],
    }),
    createdByUserId: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'The is of the user that created this event',
        jsonSchemaExamples: [1337],
      }),
    ),
    environment: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The feature flag environment the event relates to, if applicable.',
        jsonSchemaExamples: ['development'],
      }),
    ),
    project: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The project the event relates to, if applicable.',
        jsonSchemaExamples: ['default'],
      }),
    ),
    featureName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of the feature flag the event relates to, if applicable.',
        jsonSchemaExamples: ['my.first.feature'],
      }),
    ),
    data: Schema.optionalKey(
      Schema.NullOr(Schema.Struct({})).annotate({
        description:
          'Extra associated data related to the event, such as feature flag state, segment configuration, etc., if applicable.',
        jsonSchemaExamples: [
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
      }),
    ),
    preData: Schema.optionalKey(
      Schema.NullOr(Schema.Struct({})).annotate({
        description: "Data relating to the previous state of the event's subject.",
        jsonSchemaExamples: [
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
      }),
    ),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TagSchemaSchema)).annotate({
        description: 'Any tags related to the event, if applicable.',
      }),
    ),
    label: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The concise, human-readable name of the event.',
      }),
    ),
    summary: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A markdown-formatted summary of the event.',
      }),
    ),
    ip: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The IP address of the user that created the event. Only available in Enterprise.',
        jsonSchemaExamples: ['192.168.1.1'],
      }),
    ),
    groupType: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type of transaction group this event belongs to, if applicable.',
        jsonSchemaExamples: ['change-request'],
      }),
    ),
    groupId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier for the transaction group this event belongs to, if applicable.',
        jsonSchemaExamples: ['01HQVX5K8P9EXAMPLE123456'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'createdAt',
          'type',
          'createdBy',
          'createdByUserId',
          'environment',
          'project',
          'featureName',
          'data',
          'preData',
          'tags',
          'label',
          'summary',
          'ip',
          'groupType',
          'groupId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An event describing something happening in the system' })

export type EventSchema = Schema.Schema.Type<typeof EventSchemaSchema>

export const EventSearchResponseSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    events: Schema.Array(EventSchemaSchema).annotate({ description: 'The list of events' }),
    total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The total count of events',
      jsonSchemaExamples: [842],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['events', 'total'].includes(key)),
    ),
  )
  .annotate({ description: 'A list of events that have been registered by the system' })

export type EventSearchResponseSchema = Schema.Schema.Type<typeof EventSearchResponseSchemaSchema>

export const EventsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Literal(1).annotate({
      description:
        'The api version of this response. A natural increasing number. Only increases if format changes',
      jsonSchemaExamples: [1],
    }),
    events: Schema.Array(EventSchemaSchema).annotate({ description: 'The list of events' }),
    totalEvents: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The total count of events',
        jsonSchemaExamples: [842],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['version', 'events', 'totalEvents'].includes(key)),
    ),
  )
  .annotate({ description: 'A list of events that has happened in the system' })

export type EventsSchema = Schema.Schema.Type<typeof EventsSchemaSchema>

export const ExportQuerySchemaSchema = Schema.Union([
  Schema.Struct({
    environment: Schema.String.annotate({
      description: 'The environment to export from',
      jsonSchemaExamples: ['development'],
    }),
    downloadFile: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether to return a downloadable file',
        jsonSchemaExamples: [true],
      }),
    ),
    features: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ).annotate({
      description:
        'Selects features to export by name. If the list is empty all features are returned.',
      jsonSchemaExamples: [['MyAwesomeFeature']],
    }),
  }),
  Schema.Struct({
    environment: Schema.String.annotate({
      description: 'The environment to export from',
      jsonSchemaExamples: ['development'],
    }),
    downloadFile: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether to return a downloadable file',
        jsonSchemaExamples: [true],
      }),
    ),
    tag: Schema.String.annotate({
      description: 'Selects features to export by tag.',
      jsonSchemaExamples: ['release'],
    }),
  }),
  Schema.Struct({
    environment: Schema.String.annotate({
      description: 'The environment to export from',
      jsonSchemaExamples: ['development'],
    }),
    downloadFile: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether to return a downloadable file',
        jsonSchemaExamples: [true],
      }),
    ),
    project: Schema.String.annotate({
      description:
        'Selects project to export the features from. Used when no tags or features are provided.',
      jsonSchemaExamples: ['my-project'],
    }),
  }),
]).annotate({
  description: 'Available query parameters for  the deprecated export/import functionality.',
})

export type ExportQuerySchema = Schema.Schema.Type<typeof ExportQuerySchemaSchema>

export const ReleasePlanMilestoneStrategySchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: "The milestone strategy's ID. Milestone strategy IDs are ulids.",
      jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
    }),
    milestoneId: Schema.String.annotate({
      description: 'The ID of the milestone that this strategy belongs to.',
      jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
    }),
    sortOrder: Schema.Number.annotate({
      description: 'The order of the strategy in the list',
      jsonSchemaExamples: [9999],
    }),
    title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A descriptive title for the strategy',
        jsonSchemaExamples: ['Gradual Rollout 25-Prod'],
      }),
    ),
    name: Schema.String.annotate({
      description: 'The name of the strategy type',
      jsonSchemaExamples: ['flexibleRollout'],
    }),
    strategyName: Schema.String.annotate({
      description: 'The name of the strategy type',
      jsonSchemaExamples: ['flexibleRollout'],
      jsonSchemaDeprecated: true,
    }),
    parameters: Schema.optionalKey(
      ParametersSchemaSchema.annotate({
        description: 'An object containing the parameters for the strategy',
        jsonSchemaExamples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
      }),
    ),
    constraints: Schema.optionalKey(
      Schema.Array(ConstraintSchemaSchema).annotate({
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
        jsonSchemaExamples: [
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
    variants: Schema.optionalKey(
      Schema.Array(CreateStrategyVariantSchemaSchema).annotate({
        description: 'Strategy level variants',
      }),
    ),
    segments: Schema.optionalKey(
      Schema.Array(Schema.Number).annotate({
        description: 'Ids of segments to use for this strategy',
        jsonSchemaExamples: [[1, 2]],
      }),
    ),
    disabled: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description:
          'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
        jsonSchemaExamples: [false],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'milestoneId',
          'sortOrder',
          'title',
          'name',
          'strategyName',
          'parameters',
          'constraints',
          'variants',
          'segments',
          'disabled',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Schema representing the creation of a release plan milestone strategy.',
  })

export type ReleasePlanMilestoneStrategySchema = Schema.Schema.Type<
  typeof ReleasePlanMilestoneStrategySchemaSchema
>

export const ReleasePlanMilestoneSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: "The milestone's ID. Milestone IDs are ulids.",
      jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
    }),
    name: Schema.String.annotate({
      description: 'The name of the milestone.',
      jsonSchemaExamples: ['My milestone'],
    }),
    sortOrder: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The order of the milestone in the release plan.',
      jsonSchemaExamples: [1],
    }),
    releasePlanDefinitionId: Schema.String.annotate({
      description: 'The ID of the release plan/template that this milestone belongs to.',
      jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
    }),
    startedAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date and time when the milestone was started.',
        jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    transitionCondition: Schema.optionalKey(
      Schema.NullOr(Schema.Struct({})).annotate({
        description: 'The condition configuration for the transition.',
      }),
    ),
    progressionExecutedAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date and time when the milestone progression was executed.',
        jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    pausedAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date and time when the milestone was paused.',
        jsonSchemaExamples: ['2024-01-01T00:00:00.000Z'],
      }),
    ),
    strategies: Schema.optionalKey(
      Schema.Array(ReleasePlanMilestoneStrategySchemaSchema).annotate({
        description: 'A list of strategies that are attached to this milestone.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'sortOrder',
          'releasePlanDefinitionId',
          'startedAt',
          'transitionCondition',
          'progressionExecutedAt',
          'pausedAt',
          'strategies',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Schema representing the creation of a release plan milestone.' })

export type ReleasePlanMilestoneSchema = Schema.Schema.Type<typeof ReleasePlanMilestoneSchemaSchema>

export const SafeguardTriggerConditionSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    operator: Schema.Literals(['>', '<']).annotate({
      description: 'The comparison operator for the threshold check.',
      jsonSchemaExamples: ['>'],
    }),
    threshold: Schema.Number.annotate({
      description: 'The threshold value to compare against.',
      jsonSchemaExamples: [100],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['operator', 'threshold'].includes(key)),
    ),
  )
  .annotate({ description: 'The condition that triggers the safeguard.' })

export type SafeguardTriggerConditionSchema = Schema.Schema.Type<
  typeof SafeguardTriggerConditionSchemaSchema
>

export const ReleasePlanSafeguardSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'The unique ULID identifier for this safeguard',
      jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
    }),
    action: Schema.StructWithRest(
      Schema.Struct({
        type: Schema.String.annotate({
          description: 'The type of action to perform.',
          jsonSchemaExamples: ['pauseReleasePlanProgressions'],
        }),
        id: Schema.String.annotate({
          description: 'The ID of the release plan this safeguard applies to.',
          jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['type', 'id'].includes(key)),
        ),
      )
      .annotate({ description: 'The action to take when the safeguard is triggered.' }),
    triggerCondition: SafeguardTriggerConditionSchemaSchema.annotate({
      description: 'The condition that triggers the safeguard.',
    }),
    impactMetric: Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String.annotate({
          description: 'The unique identifier for this impact metric',
          jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
        }),
        metricName: Schema.String.annotate({
          description:
            'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
          jsonSchemaExamples: ['unleash_counter_feature_toggle_usage_total'],
        }),
        timeRange: Schema.Literals(['hour', 'day', 'week', 'month']).annotate({
          description: 'The time range for the metric data.',
          jsonSchemaExamples: ['day'],
        }),
        aggregationMode: Schema.Literals([
          'rps',
          'count',
          'avg',
          'sum',
          'p95',
          'p99',
          'p50',
        ]).annotate({
          description: 'The aggregation mode for the metric data.',
          jsonSchemaExamples: ['rps'],
        }),
        labelSelectors: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
          description: 'The selected labels and their values for filtering the metric data.',
          jsonSchemaExamples: [{ environment: ['development'], project: ['default'] }],
        }),
        source: Schema.optionalKey(
          Schema.Literals(['internal', 'external']).annotate({
            description:
              'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
            jsonSchemaExamples: ['internal'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'id',
              'metricName',
              'timeRange',
              'aggregationMode',
              'labelSelectors',
              'source',
            ].includes(key),
          ),
        ),
      )
      .annotate({
        description: 'The metric configuration used to evaluate the safeguard condition.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'action', 'triggerCondition', 'impactMetric'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A safeguard configuration for a release plan.' })

export type ReleasePlanSafeguardSchema = Schema.Schema.Type<typeof ReleasePlanSafeguardSchemaSchema>

export const ReleasePlanSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: "The release plan/template's ID. Release template IDs are ulids.",
      jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
    }),
    discriminator: Schema.Literal('plan').annotate({
      description: 'A field to distinguish between release plans and release templates.',
      jsonSchemaExamples: ['plan'],
    }),
    name: Schema.String.annotate({
      description: 'The name of the release template.',
      jsonSchemaExamples: ['My release plan'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A description of the release template.',
        jsonSchemaExamples: ['This is my release plan'],
      }),
    ),
    featureName: Schema.String.annotate({
      description: 'The name of the feature that uses this release plan.',
      jsonSchemaExamples: ['my-feature'],
    }),
    environment: Schema.String.annotate({
      description: 'The environment that this release plan is for.',
      jsonSchemaExamples: ['production'],
    }),
    createdByUserId: Schema.Number.annotate({
      description: 'Release template: The ID of the user who created this template.',
      jsonSchemaExamples: [53],
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time that the release template was created.',
      jsonSchemaExamples: ['2022-01-01T00:00:00Z'],
    }),
    activeMilestoneId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The ID of the currently active milestone in this release plan.',
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
      }),
    ),
    milestones: Schema.Array(ReleasePlanMilestoneSchemaSchema).annotate({
      description: 'A list of the milestones in this release template.',
    }),
    releasePlanTemplateId: Schema.String.annotate({
      description: 'The ID of the release plan template that this release plan is based on.',
      jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
    }),
    safeguards: Schema.optionalKey(
      Schema.Array(ReleasePlanSafeguardSchemaSchema).annotate({
        description: 'An array of safeguards configured for this release plan.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'discriminator',
          'name',
          'description',
          'featureName',
          'environment',
          'createdByUserId',
          'createdAt',
          'activeMilestoneId',
          'milestones',
          'releasePlanTemplateId',
          'safeguards',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Schema representing the creation of a release plan.' })

export type ReleasePlanSchema = Schema.Schema.Type<typeof ReleasePlanSchemaSchema>

export const FeatureEnvironmentSafeguardSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'The unique ULID identifier for this safeguard',
      jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
    }),
    action: Schema.StructWithRest(
      Schema.Struct({
        type: Schema.String.annotate({
          description: 'The type of action to perform.',
          jsonSchemaExamples: ['disableFeatureEnvironment'],
        }),
        featureName: Schema.String.annotate({
          description: 'The feature flag name this safeguard applies to.',
        }),
        environment: Schema.String.annotate({
          description: 'The environment this safeguard applies to.',
        }),
        project: Schema.String.annotate({ description: 'The project this safeguard applies to.' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['type', 'featureName', 'environment', 'project'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Disable a feature in an environment when triggered.' }),
    triggerCondition: SafeguardTriggerConditionSchemaSchema.annotate({
      description: 'The condition that triggers the safeguard.',
    }),
    impactMetric: Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String.annotate({
          description: 'The unique identifier for this impact metric',
          jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
        }),
        metricName: Schema.String.annotate({
          description:
            'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
          jsonSchemaExamples: ['unleash_counter_feature_toggle_usage_total'],
        }),
        timeRange: Schema.Literals(['hour', 'day', 'week', 'month']).annotate({
          description: 'The time range for the metric data.',
          jsonSchemaExamples: ['day'],
        }),
        aggregationMode: Schema.Literals([
          'rps',
          'count',
          'avg',
          'sum',
          'p95',
          'p99',
          'p50',
        ]).annotate({
          description: 'The aggregation mode for the metric data.',
          jsonSchemaExamples: ['rps'],
        }),
        labelSelectors: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
          description: 'The selected labels and their values for filtering the metric data.',
          jsonSchemaExamples: [{ environment: ['development'], project: ['default'] }],
        }),
        source: Schema.optionalKey(
          Schema.Literals(['internal', 'external']).annotate({
            description:
              'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
            jsonSchemaExamples: ['internal'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'id',
              'metricName',
              'timeRange',
              'aggregationMode',
              'labelSelectors',
              'source',
            ].includes(key),
          ),
        ),
      )
      .annotate({
        description: 'The metric configuration used to evaluate the safeguard condition.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'action', 'triggerCondition', 'impactMetric'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A safeguard configuration for a feature environment.' })

export type FeatureEnvironmentSafeguardSchema = Schema.Schema.Type<
  typeof FeatureEnvironmentSafeguardSchemaSchema
>

export const FeatureEnvironmentSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of the environment',
      jsonSchemaExamples: ['my-dev-env'],
    }),
    featureName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the feature',
        jsonSchemaExamples: ['disable-comments'],
      }),
    ),
    environment: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the environment',
        jsonSchemaExamples: ['development'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The type of the environment',
        jsonSchemaExamples: ['development'],
      }),
    ),
    enabled: Schema.Boolean.annotate({
      description: '`true` if the feature is enabled for the environment, otherwise `false`.',
      jsonSchemaExamples: [true],
    }),
    sortOrder: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The sort order of the feature environment in the feature environments list',
        jsonSchemaExamples: [3],
      }),
    ),
    variantCount: Schema.optionalKey(
      Schema.Number.annotate({ description: 'The number of defined variants' }),
    ),
    strategies: Schema.optionalKey(
      Schema.Array(FeatureStrategySchemaSchema).annotate({
        description: 'A list of activation strategies for the feature environment',
      }),
    ),
    variants: Schema.optionalKey(
      Schema.Array(VariantSchemaSchema).annotate({
        description: 'A list of variants for the feature environment',
      }),
    ),
    changeRequestIds: Schema.optionalKey(
      Schema.Array(Schema.Number).annotate({
        description:
          'Experimental. A list of change request identifiers for actionable change requests that are not Cancelled, Rejected or Approved.',
      }),
    ),
    milestoneName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Experimental: The name of the currently active release plan milestone',
        jsonSchemaExamples: ['Phase One'],
      }),
    ),
    milestoneOrder: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Experimental: The zero-indexed order of currently active milestone in the list of all release plan milestones',
        jsonSchemaExamples: [0],
      }),
    ),
    totalMilestones: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Experimental: The total number of milestones in the feature environment release plan',
        jsonSchemaExamples: [0],
      }),
    ),
    lastSeenAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date when metrics where last collected for the feature environment',
        jsonSchemaExamples: ['2023-01-28T16:21:39.975Z'],
      }),
    ),
    hasStrategies: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the feature has any strategies defined.' }),
    ),
    hasEnabledStrategies: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the feature has any enabled strategies defined.',
      }),
    ),
    releasePlans: Schema.optionalKey(
      Schema.Array(ReleasePlanSchemaSchema).annotate({
        description: 'Release plans for this feature environment',
      }),
    ),
    safeguards: Schema.optionalKey(
      Schema.Array(FeatureEnvironmentSafeguardSchemaSchema).annotate({
        description: 'Safeguards for this feature environment',
      }),
    ),
    yes: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'How many times the feature evaluated to true (enabled)',
        jsonSchemaExamples: [974],
      }),
    ),
    no: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'How many times the feature evaluated to false (disabled)',
        jsonSchemaExamples: [50],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'featureName',
          'environment',
          'type',
          'enabled',
          'sortOrder',
          'variantCount',
          'strategies',
          'variants',
          'changeRequestIds',
          'milestoneName',
          'milestoneOrder',
          'totalMilestones',
          'lastSeenAt',
          'hasStrategies',
          'hasEnabledStrategies',
          'releasePlans',
          'safeguards',
          'yes',
          'no',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A detailed description of the feature environment' })

export type FeatureEnvironmentSchema = Schema.Schema.Type<typeof FeatureEnvironmentSchemaSchema>

export const FeatureSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'Unique feature name',
      jsonSchemaExamples: ['disable-comments'],
    }),
    type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
        jsonSchemaExamples: ['kill-switch'],
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Detailed description of the feature',
        jsonSchemaExamples: ['Controls disabling of the comments section in case of an incident'],
      }),
    ),
    archived: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '`true` if the feature is archived',
        jsonSchemaExamples: [true],
      }),
    ),
    project: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the project the feature belongs to',
        jsonSchemaExamples: ['dx-squad'],
      }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '`true` if the feature is enabled, otherwise `false`.',
        jsonSchemaExamples: [true],
      }),
    ),
    stale: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
        jsonSchemaExamples: [false],
      }),
    ),
    favorite: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '`true` if the feature was favorited, otherwise `false`.',
        jsonSchemaExamples: [true],
      }),
    ),
    impressionData: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
        jsonSchemaExamples: [false],
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date the feature was created',
        jsonSchemaExamples: ['2023-01-28T15:21:39.975Z'],
      }),
    ),
    createdBy: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The user id',
            jsonSchemaExamples: [123],
          }),
          name: Schema.String.annotate({
            description: 'Name of the user',
            jsonSchemaExamples: ['User'],
          }),
          imageUrl: Schema.String.annotate({
            description: 'URL used for the user profile image',
            jsonSchemaExamples: ['https://example.com/242x200.png'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'name', 'imageUrl'].includes(key)),
          ),
        )
        .annotate({ description: 'User who created the feature flag' }),
    ),
    archivedAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date the feature was archived',
        jsonSchemaExamples: ['2023-01-29T15:21:39.975Z'],
      }),
    ),
    environments: Schema.optionalKey(
      Schema.Array(FeatureEnvironmentSchemaSchema).annotate({
        description: 'The list of environments where the feature can be used',
      }),
    ),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TagSchemaSchema)).annotate({
        description: 'The list of feature tags',
      }),
    ),
    children: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['some-feature'] })).annotate({
        description:
          'The list of child feature names. This is an experimental field and may change.',
      }),
    ),
    lifecycle: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          stage: Schema.Literals(['initial', 'pre-live', 'live', 'completed', 'archived']).annotate(
            {
              description: 'The name of the current lifecycle stage',
              jsonSchemaExamples: ['initial'],
            },
          ),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
              jsonSchemaExamples: ['kept'],
            }),
          ),
          enteredStageAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'When the feature entered this stage',
            jsonSchemaExamples: ['2023-01-28T15:21:39.975Z'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['stage', 'status', 'enteredStageAt'].includes(key)),
          ),
        )
        .annotate({ description: 'Current lifecycle stage of the feature' }),
    ),
    dependencies: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            feature: Schema.String.annotate({
              description: 'The name of the parent feature',
              jsonSchemaExamples: ['some-feature'],
            }),
            enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether the parent feature is enabled or not',
                jsonSchemaExamples: [true],
              }),
            ),
            variants: Schema.optionalKey(
              Schema.Array(
                Schema.String.annotate({ jsonSchemaExamples: ['some-feature-blue-variant'] }),
              ).annotate({
                description:
                  'The list of variants the parent feature should resolve to. Only valid when feature is enabled.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['feature', 'enabled', 'variants'].includes(key)),
          ),
        ),
      ).annotate({
        description:
          'The list of parent dependencies. This is an experimental field and may change.',
      }),
    ),
    collaborators: Schema.optionalKey(
      Schema.Struct({
        users: Schema.Array(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()).annotate({
              description: "The user's id",
              jsonSchemaExamples: [123],
            }),
            name: Schema.String.annotate({
              description:
                "The user's name, username, or email (prioritized in that order). If none of those are present, this property will be set to the string `unknown`",
              jsonSchemaExamples: ['User'],
            }),
            imageUrl: Schema.String.annotate({
              description: "The URL to the user's profile image",
              jsonSchemaExamples: ['https://example.com/242x200.png'],
            }),
          }).annotate({ description: 'A simple representation of a user.' }),
        ).annotate({
          description:
            'Users who have made any changes to this feature flags. The list is sorted in reverse chronological order (most recent changes first)',
        }),
      }).annotate({
        description: 'Information related to users who have made changes to this feature flage.',
      }),
    ),
    links: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String.annotate({
              description: 'The id of the link',
              jsonSchemaExamples: ['01JTJNCJ5XVP2KPJFA03YRBZCA'],
            }),
            url: Schema.String.annotate({
              description: 'The URL the feature is linked to',
              jsonSchemaExamples: ['https://github.com/search?q=cleanupReminder&type=code'],
            }),
            title: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The description of the link',
                jsonSchemaExamples: ['Github cleanup'],
              }),
            ),
            feature: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the feature this link belongs to',
                jsonSchemaExamples: ['disable-comments'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'url', 'title', 'feature'].includes(key)),
          ),
        ),
      ).annotate({
        description: 'The list of links. This is an experimental field and may change.',
      }),
    ),
    payloadSchema: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'The JSON Schema document, draft 2020-12, that describes the variant payloads of the flag. Absent when the flag has none. Only present on Unleash Enterprise. This is an experimental field and may change.',
      }),
    ),
    lifetimeDays: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'The lifetime of this flag in days. If the value is `0`, the flag is expected to be permanent. Absent when the flag uses the lifetime of its feature type. This is an experimental field and may change.',
        jsonSchemaExamples: [40],
      }),
    ),
    expectedLifetimeEndsAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The date the flag is expected to reach the end of its lifetime. `null` if the flag is permanent. This is an experimental field and may change.',
        jsonSchemaExamples: ['2026-11-16T14:34:12.123Z'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'type',
          'description',
          'archived',
          'project',
          'enabled',
          'stale',
          'favorite',
          'impressionData',
          'createdAt',
          'createdBy',
          'archivedAt',
          'environments',
          'tags',
          'children',
          'lifecycle',
          'dependencies',
          'collaborators',
          'links',
          'payloadSchema',
          'lifetimeDays',
          'expectedLifetimeEndsAt',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A feature flag definition' })

export type FeatureSchema = Schema.Schema.Type<typeof FeatureSchemaSchema>

export const FeatureTagSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    featureName: Schema.String.annotate({
      description: 'The name of the feature this tag is applied to',
      jsonSchemaExamples: ['my-feature'],
    }),
    tagType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
        jsonSchemaExamples: ['simple'],
      }),
    ),
    tagValue: Schema.String.annotate({
      description: 'The value of the tag',
      jsonSchemaExamples: ['my-tag'],
    }),
    createdByUserId: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'The id of the user who created this tag',
        jsonSchemaExamples: [1],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['featureName', 'tagType', 'tagValue', 'createdByUserId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Describes a tag applied to a feature' })

export type FeatureTagSchema = Schema.Schema.Type<typeof FeatureTagSchemaSchema>

export const FeatureDependenciesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the child feature.',
      jsonSchemaExamples: ['child_feature'],
    }),
    dependencies: Schema.Array(DependentFeatureSchemaSchema).annotate({
      description: 'List of parent features for the child feature',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['feature', 'dependencies'].includes(key)),
    ),
  )
  .annotate({
    description: 'Feature dependency connection between a child feature and its dependencies',
  })

export type FeatureDependenciesSchema = Schema.Schema.Type<typeof FeatureDependenciesSchemaSchema>

export const LinkSchemaSchema = Schema.Struct({
  url: Schema.String.annotate({
    description: 'The URL the feature is linked to',
    jsonSchemaExamples: ['https://github.com/search?q=cleanupReminder&type=code'],
  }),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The description of the link',
      jsonSchemaExamples: ['Github cleanup'],
    }),
  ),
}).annotate({ description: 'The link to any URL related to the feature' })

export type LinkSchema = Schema.Schema.Type<typeof LinkSchemaSchema>

export const FeatureLinksSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the child feature.',
      jsonSchemaExamples: ['child_feature'],
    }),
    links: Schema.Array(LinkSchemaSchema).annotate({ description: 'List of feature links' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['feature', 'links'].includes(key)),
    ),
  )
  .annotate({ description: 'A list of links for a feature' })

export type FeatureLinksSchema = Schema.Schema.Type<typeof FeatureLinksSchemaSchema>

export const ExportResultSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    features: Schema.Array(FeatureSchemaSchema).annotate({
      description: 'All the exported features.',
      jsonSchemaExamples: [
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
    featureStrategies: Schema.Array(FeatureStrategySchemaSchema).annotate({
      description:
        'All strategy instances that are used by the exported features in the `features` list.',
      jsonSchemaExamples: [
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
    featureEnvironments: Schema.optionalKey(
      Schema.Array(FeatureEnvironmentSchemaSchema).annotate({
        description:
          'Environment-specific configuration for all the features in the `features` list. Includes data such as whether the feature is enabled in the selected export environment, whether there are any variants assigned, etc.',
        jsonSchemaExamples: [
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
    contextFields: Schema.optionalKey(
      Schema.Array(ContextFieldSchemaSchema).annotate({
        description:
          'A list of all the context fields that are in use by any of the strategies in the `featureStrategies` list.',
        jsonSchemaExamples: [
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
    featureTags: Schema.optionalKey(
      Schema.Array(FeatureTagSchemaSchema).annotate({
        description:
          'A list of all the tags that have been applied to any of the features in the `features` list.',
        jsonSchemaExamples: [
          [{ featureName: 'my-feature', tagType: 'simple', tagValue: 'user-facing' }],
        ],
      }),
    ),
    segments: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(Schema.Struct({ id: Schema.Number, name: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'name'].includes(key)),
          ),
        ),
      ).annotate({
        description:
          'A list of all the segments that are used by the strategies in the `featureStrategies` list.',
        jsonSchemaExamples: [[{ id: 1, name: 'new-segment-name' }]],
      }),
    ),
    tagTypes: Schema.Array(TagTypeSchemaSchema).annotate({
      description: 'A list of all of the tag types that are used in the `featureTags` list.',
      jsonSchemaExamples: [
        [{ name: 'simple', description: 'Used to simplify filtering of features', icon: '#' }],
      ],
    }),
    dependencies: Schema.optionalKey(
      Schema.Array(FeatureDependenciesSchemaSchema).annotate({
        description: 'A list of all the dependencies for features in `features` list.',
      }),
    ),
    links: Schema.optionalKey(
      Schema.Array(FeatureLinksSchemaSchema).annotate({
        description: 'A list of links for features in `features` list.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'features',
          'featureStrategies',
          'featureEnvironments',
          'contextFields',
          'featureTags',
          'segments',
          'tagTypes',
          'dependencies',
          'links',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The result of the export operation, providing you with the feature flag definitions, strategy definitions and the rest of the elements relevant to the features (tags, environments etc.)',
  })

export type ExportResultSchema = Schema.Schema.Type<typeof ExportResultSchemaSchema>

export const FeatureEnvironmentMetricsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    featureName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the feature',
        jsonSchemaExamples: ['my.special.feature'],
      }),
    ),
    appName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the application the SDK is being used in',
        jsonSchemaExamples: ['accounting'],
      }),
    ),
    environment: Schema.String.annotate({
      description: 'Which environment the SDK is being used in',
      jsonSchemaExamples: ['development'],
    }),
    timestamp: DateSchemaSchema.annotate({
      description:
        'The start of the time window these metrics are valid for. The window is usually 1 hour wide',
      jsonSchemaExamples: ['1926-05-08T12:00:00.000Z'],
    }),
    yes: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'How many times the toggle evaluated to true',
      jsonSchemaExamples: [974],
    }),
    no: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'How many times the toggle evaluated to false',
      jsonSchemaExamples: [50],
    }),
    variants: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ).annotate({
        description: 'How many times each variant was returned',
        jsonSchemaExamples: [{ variantA: 15, variantB: 25, variantC: 5 }],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['featureName', 'appName', 'environment', 'timestamp', 'yes', 'no', 'variants'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({
    description:
      'How many times `feautreName` was evaluated to `true` (yes) and `false` (no) for `appName` in `environmnet`',
  })

export type FeatureEnvironmentMetricsSchema = Schema.Schema.Type<
  typeof FeatureEnvironmentMetricsSchemaSchema
>

export const FeatureEnvironmentTotalUsageSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    environment: Schema.String.annotate({
      description: 'The environment the metrics were recorded in',
      jsonSchemaExamples: ['development'],
    }),
    yes: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'How many times the flag evaluated to true',
      jsonSchemaExamples: [974],
    }),
    no: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'How many times the flag evaluated to false',
      jsonSchemaExamples: [50],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['environment', 'yes', 'no'].includes(key)),
    ),
  )
  .annotate({
    description:
      'How many times the feature flag was evaluated to `true` (yes) and `false` (no) in an environment, accumulated over the metrics retention period',
  })

export type FeatureEnvironmentTotalUsageSchema = Schema.Schema.Type<
  typeof FeatureEnvironmentTotalUsageSchemaSchema
>

export const FeatureEventsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.optionalKey(
      Schema.Literal(1).annotate({
        description: 'An API versioning number',
        jsonSchemaExamples: [1],
      }),
    ),
    toggleName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the feature flag these events relate to',
        jsonSchemaExamples: ['my.first.feature.flag'],
      }),
    ),
    events: Schema.Array(EventSchemaSchema).annotate({ description: 'The list of events' }),
    totalEvents: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'How many events are there for this feature flag',
        jsonSchemaExamples: [13],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['version', 'toggleName', 'events', 'totalEvents'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'One or more events happening to a specific feature flag' })

export type FeatureEventsSchema = Schema.Schema.Type<typeof FeatureEventsSchemaSchema>

export const FeatureLifecycleCompletedSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.Literals(['kept', 'discarded']).annotate({
      description: 'The status of the feature after it has been marked as completed',
      jsonSchemaExamples: ['kept'],
    }),
    statusValue: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The metadata value passed in together with status',
        jsonSchemaExamples: ['variant1'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'statusValue'].includes(key)),
    ),
  )
  .annotate({ description: 'A feature that has been marked as completed' })

export type FeatureLifecycleCompletedSchema = Schema.Schema.Type<
  typeof FeatureLifecycleCompletedSchemaSchema
>

export const FeatureLifecycleCountSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    initial: Schema.Number.annotate({
      description: 'Number of features in the initial stage',
      jsonSchemaExamples: [1],
    }),
    preLive: Schema.Number.annotate({
      description: 'Number of features in the pre-live stage',
      jsonSchemaExamples: [1],
    }),
    live: Schema.Number.annotate({
      description: 'Number of features in the live stage',
      jsonSchemaExamples: [1],
    }),
    completed: Schema.Number.annotate({
      description: 'Number of features in the completed stage',
      jsonSchemaExamples: [1],
    }),
    archived: Schema.Number.annotate({
      description: 'Number of features in the archived stage',
      jsonSchemaExamples: [1],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['initial', 'preLive', 'live', 'completed', 'archived'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A number features in each of the lifecycle stages' })

export type FeatureLifecycleCountSchema = Schema.Schema.Type<
  typeof FeatureLifecycleCountSchemaSchema
>

export const FeatureLifecycleSchemaSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      stage: Schema.Literals(['initial', 'pre-live', 'live', 'completed', 'archived']).annotate({
        description: 'The name of the lifecycle stage that got recorded for a given feature',
        jsonSchemaExamples: ['initial'],
      }),
      status: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
          jsonSchemaExamples: ['kept'],
        }),
      ),
      enteredStageAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date when the feature entered a given stage',
        jsonSchemaExamples: ['2023-01-28T16:21:39.975Z'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['stage', 'status', 'enteredStageAt'].includes(key)),
      ),
    )
    .annotate({ description: 'The lifecycle stage of the feature' }),
).annotate({ description: 'A list of lifecycle stages for a given feature' })

export type FeatureLifecycleSchema = Schema.Schema.Type<typeof FeatureLifecycleSchemaSchema>

export const FeatureMetricsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The version of this schema',
    }),
    maturity: Schema.String.annotate({
      description: 'The maturity level of this API (alpha, beta, stable, deprecated)',
      jsonSchemaExamples: ['stable'],
    }),
    data: Schema.Array(FeatureEnvironmentMetricsSchemaSchema).annotate({
      description: 'Metrics gathered per environment',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['version', 'maturity', 'data'].includes(key)),
    ),
  )
  .annotate({ description: 'A batch of feature metrics' })

export type FeatureMetricsSchema = Schema.Schema.Type<typeof FeatureMetricsSchemaSchema>

export const FeatureSearchEnvironmentSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of the environment',
      jsonSchemaExamples: ['my-dev-env'],
    }),
    featureName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the feature',
        jsonSchemaExamples: ['disable-comments'],
      }),
    ),
    environment: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the environment',
        jsonSchemaExamples: ['development'],
      }),
    ),
    type: Schema.String.annotate({
      description: 'The type of the environment',
      jsonSchemaExamples: ['development'],
    }),
    enabled: Schema.Boolean.annotate({
      description: '`true` if the feature is enabled for the environment, otherwise `false`.',
      jsonSchemaExamples: [true],
    }),
    sortOrder: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The sort order of the feature environment in the feature environments list',
        jsonSchemaExamples: [3],
      }),
    ),
    variantCount: Schema.optionalKey(
      Schema.Number.annotate({ description: 'The number of defined variants' }),
    ),
    strategies: Schema.optionalKey(
      Schema.Array(FeatureStrategySchemaSchema).annotate({
        description: 'A list of activation strategies for the feature environment',
      }),
    ),
    variants: Schema.optionalKey(
      Schema.Array(VariantSchemaSchema).annotate({
        description: 'A list of variants for the feature environment',
      }),
    ),
    changeRequestIds: Schema.optionalKey(
      Schema.Array(Schema.Number).annotate({
        description:
          'Experimental. A list of change request identifiers for actionable change requests that are not Cancelled, Rejected or Approved.',
      }),
    ),
    milestoneName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Experimental: The name of the currently active release plan milestone',
        jsonSchemaExamples: ['Phase One'],
      }),
    ),
    milestoneOrder: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Experimental: The zero-indexed order of currently active milestone in the list of all release plan milestones',
        jsonSchemaExamples: [0],
      }),
    ),
    totalMilestones: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Experimental: The total number of milestones in the feature environment release plan',
        jsonSchemaExamples: [0],
      }),
    ),
    lastSeenAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date when metrics where last collected for the feature environment',
        jsonSchemaExamples: ['2023-01-28T16:21:39.975Z'],
      }),
    ),
    hasStrategies: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the feature has any strategies defined.' }),
    ),
    hasEnabledStrategies: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the feature has any enabled strategies defined.',
      }),
    ),
    releasePlans: Schema.optionalKey(
      Schema.Array(ReleasePlanSchemaSchema).annotate({
        description: 'Release plans for this feature environment',
      }),
    ),
    safeguards: Schema.optionalKey(
      Schema.Array(FeatureEnvironmentSafeguardSchemaSchema).annotate({
        description: 'Safeguards for this feature environment',
      }),
    ),
    yes: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'How many times the toggle evaluated to true in last hour bucket',
        jsonSchemaExamples: [974],
      }),
    ),
    no: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'How many times the toggle evaluated to false in last hour bucket',
        jsonSchemaExamples: [50],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'featureName',
          'environment',
          'type',
          'enabled',
          'sortOrder',
          'variantCount',
          'strategies',
          'variants',
          'changeRequestIds',
          'milestoneName',
          'milestoneOrder',
          'totalMilestones',
          'lastSeenAt',
          'hasStrategies',
          'hasEnabledStrategies',
          'releasePlans',
          'safeguards',
          'yes',
          'no',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A detailed description of the feature environment' })

export type FeatureSearchEnvironmentSchema = Schema.Schema.Type<
  typeof FeatureSearchEnvironmentSchemaSchema
>

export const FeatureSearchResponseSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'Unique feature name',
      jsonSchemaExamples: ['disable-comments'],
    }),
    type: Schema.String.annotate({
      description:
        'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
      jsonSchemaExamples: ['kill-switch'],
    }),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'Detailed description of the feature',
      jsonSchemaExamples: ['Controls disabling of the comments section in case of an incident'],
    }),
    dependencyType: Schema.NullOr(Schema.Literals(['parent', 'child'])).annotate({
      description:
        "The type of dependency. 'parent' means that the feature is a parent feature, 'child' means that the feature is a child feature.",
      jsonSchemaExamples: ['parent'],
    }),
    project: Schema.String.annotate({
      description: 'Name of the project the feature belongs to',
      jsonSchemaExamples: ['dx-squad'],
    }),
    stale: Schema.Boolean.annotate({
      description:
        '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
      jsonSchemaExamples: [false],
    }),
    favorite: Schema.Boolean.annotate({
      description: '`true` if the feature was favorited, otherwise `false`.',
      jsonSchemaExamples: [true],
    }),
    impressionData: Schema.Boolean.annotate({
      description:
        '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
      jsonSchemaExamples: [false],
    }),
    createdAt: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date the feature was created',
      jsonSchemaExamples: ['2023-01-28T15:21:39.975Z'],
    }),
    archivedAt: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date the feature was archived',
      jsonSchemaExamples: ['2023-01-29T15:21:39.975Z'],
    }),
    environments: Schema.Array(FeatureSearchEnvironmentSchemaSchema).annotate({
      description: 'The list of environments where the feature can be used',
    }),
    segments: Schema.Array(Schema.String).annotate({
      description: 'The list of segments the feature is enabled for.',
      jsonSchemaExamples: [['pro-users', 'main-segment']],
    }),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TagSchemaSchema)).annotate({
        description: 'The list of feature tags',
      }),
    ),
    lifecycle: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          stage: Schema.Literals(['initial', 'pre-live', 'live', 'completed', 'archived']).annotate(
            {
              description: 'The name of the current lifecycle stage',
              jsonSchemaExamples: ['initial'],
            },
          ),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
              jsonSchemaExamples: ['kept'],
            }),
          ),
          enteredStageAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'When the feature entered this stage',
            jsonSchemaExamples: ['2023-01-28T15:21:39.975Z'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['stage', 'status', 'enteredStageAt'].includes(key)),
          ),
        )
        .annotate({ description: 'Current lifecycle stage of the feature' }),
    ),
    createdBy: Schema.StructWithRest(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The user id',
          jsonSchemaExamples: [123],
        }),
        name: Schema.String.annotate({
          description: 'Name of the user',
          jsonSchemaExamples: ['User'],
        }),
        imageUrl: Schema.String.annotate({
          description: 'URL used for the user profile image',
          jsonSchemaExamples: ['https://example.com/242x200.png'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['id', 'name', 'imageUrl'].includes(key)),
        ),
      )
      .annotate({ description: 'User who created the feature flag' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'type',
          'description',
          'dependencyType',
          'project',
          'stale',
          'favorite',
          'impressionData',
          'createdAt',
          'archivedAt',
          'environments',
          'segments',
          'tags',
          'lifecycle',
          'createdBy',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A feature flag definition' })

export type FeatureSearchResponseSchema = Schema.Schema.Type<
  typeof FeatureSearchResponseSchemaSchema
>

export const FeatureStrategySegmentSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    segmentId: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the segment',
      jsonSchemaExamples: [2],
    }),
    featureStrategyId: Schema.String.annotate({
      description: 'The ID of the strategy',
      jsonSchemaExamples: ['e2caa08f-30c4-4aa3-b955-54ca9e93dc13'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['segmentId', 'featureStrategyId'].includes(key)),
    ),
  )
  .annotate({ description: 'An object containing a segment identifier and a strategy identifier.' })

export type FeatureStrategySegmentSchema = Schema.Schema.Type<
  typeof FeatureStrategySegmentSchemaSchema
>

export const FeatureTypeCountSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.String.annotate({
      description:
        'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
      jsonSchemaExamples: ['kill-switch'],
    }),
    count: Schema.Number.annotate({
      description: 'Number of feature flags of this type',
      jsonSchemaExamples: [1],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'count'].includes(key)),
    ),
  )
  .annotate({ description: 'A count of feature flags of a specific type' })

export type FeatureTypeCountSchema = Schema.Schema.Type<typeof FeatureTypeCountSchemaSchema>

export const FeatureTypeSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'The identifier of this feature flag type.',
      jsonSchemaExamples: ['kill-switch'],
    }),
    name: Schema.String.annotate({
      description: 'The display name of this feature flag type.',
      jsonSchemaExamples: ['Kill switch'],
    }),
    description: Schema.String.annotate({
      description: 'A description of what this feature flag type is intended to be used for.',
      jsonSchemaExamples: [
        'Kill switch feature flags are used to quickly turn on or off critical functionality in your system.',
      ],
    }),
    lifetimeDays: Schema.NullOr(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    ).annotate({
      description:
        'How many days it takes before a feature flag of this type is flagged as [potentially stale](https://docs.getunleash.io/concepts/technical-debt#stale-and-potentially-stale-toggles) by Unleash. If this value is `null`, Unleash will never mark it as potentially stale.',
      jsonSchemaExamples: [40],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'description', 'lifetimeDays'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A [feature flag type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types).',
  })

export type FeatureTypeSchema = Schema.Schema.Type<typeof FeatureTypeSchemaSchema>

export const FeatureTypesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Literal(1).annotate({
      description:
        'The schema version used to describe the feature flag types listed in the `types` property.',
      jsonSchemaExamples: [1],
    }),
    types: Schema.Array(FeatureTypeSchemaSchema).annotate({
      description: 'The list of feature flag types.',
      jsonSchemaExamples: [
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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['version', 'types'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A list of [feature flag types](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types) and the schema version used to represent those feature types.',
  })

export type FeatureTypesSchema = Schema.Schema.Type<typeof FeatureTypesSchemaSchema>

export const FeatureUsageSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The version of this schema',
    }),
    maturity: Schema.String.annotate({
      description: 'The maturity level of this API (alpha, beta, stable, deprecated)',
      jsonSchemaExamples: ['stable'],
    }),
    featureName: Schema.String.annotate({
      description: 'The name of the feature',
      jsonSchemaExamples: ['my.special.feature'],
    }),
    lastHourUsage: Schema.Array(FeatureEnvironmentMetricsSchemaSchema).annotate({
      description:
        'Last hour statistics. Accumulated per feature per environment. Contains counts for evaluations to true (yes) and to false (no)',
    }),
    totalUsage: Schema.optionalKey(
      Schema.Array(FeatureEnvironmentTotalUsageSchemaSchema).annotate({
        description:
          'Total usage per environment, accumulated over the metrics retention period and sorted by environment name.',
      }),
    ),
    seenApplications: Schema.Array(Schema.String).annotate({
      description: 'A list of applications seen using this feature',
      jsonSchemaExamples: [['accounting', 'billing', 'booking']],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'version',
          'maturity',
          'featureName',
          'lastHourUsage',
          'totalUsage',
          'seenApplications',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'How many applications have seen this feature flag, as well as how this feature was evaluated the last hour',
  })

export type FeatureUsageSchema = Schema.Schema.Type<typeof FeatureUsageSchemaSchema>

export const FeatureVariantsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The version of the feature variants schema.',
      jsonSchemaExamples: [1],
    }),
    variants: Schema.Array(VariantSchemaSchema).annotate({
      description: 'All variants defined for a specific feature flag.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['version', 'variants'].includes(key)),
    ),
  )
  .annotate({ description: 'A versioned collection of feature flag variants.' })

export type FeatureVariantsSchema = Schema.Schema.Type<typeof FeatureVariantsSchemaSchema>

export const FeedbackCreateSchemaSchema = Schema.Struct({
  neverShow: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '`true` if the user has asked never to see this feedback questionnaire again. Defaults to `false`.',
      jsonSchemaExamples: [false],
    }),
  ),
  feedbackId: Schema.String.annotate({
    description: 'The name of the feedback session',
    jsonSchemaExamples: ['pnps'],
  }),
}).annotate({ description: 'User feedback information to be created.' })

export type FeedbackCreateSchema = Schema.Schema.Type<typeof FeedbackCreateSchemaSchema>

export const FeedbackResponseSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    userId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The ID of the user that gave the feedback.',
        jsonSchemaExamples: [2],
      }),
    ),
    neverShow: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '`true` if the user has asked never to see this feedback questionnaire again.',
        jsonSchemaExamples: [false],
      }),
    ),
    given: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When this feedback was given',
        jsonSchemaExamples: ['2023-07-06T08:29:21.282Z'],
      }),
    ),
    feedbackId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the feedback session',
        jsonSchemaExamples: ['pnps'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['userId', 'neverShow', 'given', 'feedbackId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'User feedback information about a particular feedback item.' })

export type FeedbackResponseSchema = Schema.Schema.Type<typeof FeedbackResponseSchemaSchema>

export const FeedbackUpdateSchemaSchema = Schema.Struct({
  userId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the user that gave the feedback.',
      jsonSchemaExamples: [2],
    }),
  ),
  neverShow: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true` if the user has asked never to see this feedback questionnaire again.',
      jsonSchemaExamples: [false],
    }),
  ),
  given: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'When this feedback was given',
      jsonSchemaExamples: ['2023-07-06T08:29:21.282Z'],
    }),
  ),
}).annotate({ description: 'User feedback information to be updated.' })

export type FeedbackUpdateSchema = Schema.Schema.Type<typeof FeedbackUpdateSchemaSchema>

export const FlagCreatorsSchemaSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of flag creators matching the search and access filters.',
    jsonSchemaExamples: [50],
  }),
  flagCreators: Schema.Array(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The user id.',
          jsonSchemaExamples: [50],
        }),
        name: Schema.String.annotate({
          description:
            "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
          jsonSchemaExamples: ['User'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
    ),
  ).annotate({ description: 'The flag creators returned in the current page.' }),
}).annotate({
  description: 'A paginated list of users who have created flags across accessible projects.',
})

export type FlagCreatorsSchema = Schema.Schema.Type<typeof FlagCreatorsSchemaSchema>

export const FrontendApiClientSchemaSchema = Schema.Struct({
  appName: Schema.String.annotate({ description: 'Name of the application using Unleash' }),
  instanceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Instance id for this application (typically hostname, podId or similar)',
    }),
  ),
  sdkVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional field that describes the sdk version (name:version)',
    }),
  ),
  environment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'deprecated',
      jsonSchemaExamples: ['development'],
      jsonSchemaDeprecated: true,
    }),
  ),
  interval: Schema.Number.annotate({
    description: 'At which interval, in milliseconds, will this client be expected to send metrics',
  }),
  started: Schema.Union([
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    Schema.Number,
  ]).annotate({ description: 'When this client started. Should be reported as ISO8601 time.' }),
  strategies: Schema.Array(Schema.String).annotate({
    description: 'List of strategies implemented by this application',
  }),
}).annotate({ description: 'Frontend SDK client registration information' })

export type FrontendApiClientSchema = Schema.Schema.Type<typeof FrontendApiClientSchemaSchema>

export const FrontendApiFeatureSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'Unique feature name.',
      jsonSchemaExamples: ['disable-comments'],
    }),
    enabled: Schema.Boolean.annotate({
      description: 'Always set to `true`.',
      jsonSchemaExamples: [true],
    }),
    impressionData: Schema.Boolean.annotate({
      description:
        '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
      jsonSchemaExamples: [false],
    }),
    variant: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The variants name. Is unique for this feature flag',
            jsonSchemaExamples: ['blue_group'],
          }),
          enabled: Schema.Boolean.annotate({
            description: 'Whether the variant is enabled or not.',
            jsonSchemaExamples: [true],
          }),
          payload: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                type: Schema.Literals(['json', 'csv', 'string', 'number']).annotate({
                  description: 'The format of the payload.',
                }),
                value: Schema.String.annotate({ description: 'The payload value stringified.' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['type', 'value'].includes(key)),
                ),
              )
              .annotate({
                description: 'Extra data configured for this variant',
                jsonSchemaExamples: [{ type: 'json', value: '{"color": "red"}' }],
              }),
          ),
          feature_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the feature is enabled or not.',
              jsonSchemaExamples: [true],
            }),
          ),
          featureEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Use `feature_enabled` instead.',
              jsonSchemaExamples: [true],
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['name', 'enabled', 'payload', 'feature_enabled', 'featureEnabled'].includes(key),
            ),
          ),
        )
        .annotate({ description: 'Variant details' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'enabled', 'impressionData', 'variant'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Frontend API feature' })

export type FrontendApiFeatureSchema = Schema.Schema.Type<typeof FrontendApiFeatureSchemaSchema>

export const FrontendApiFeaturesPostSchemaSchema = Schema.Struct({
  context: Schema.optionalKey(
    Schema.Struct({
      appName: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description: 'The name of the application.',
          jsonSchemaExamples: ['My cool application.'],
        }),
      ),
      currentTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
          jsonSchemaExamples: ['2022-07-05T12:56:41+02:00'],
        }),
      ),
      environment: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The environment the app is running in.',
          jsonSchemaDeprecated: true,
        }),
      ),
      properties: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description: 'Additional Unleash context properties',
          jsonSchemaExamples: [{ customContextField: 'this is one!', otherCustomField: '3' }],
        }),
      ),
      remoteAddress: Schema.optionalKey(
        Schema.String.annotate({
          description: "The app's IP address",
          jsonSchemaExamples: ['192.168.1.1'],
        }),
      ),
      sessionId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An identifier for the current session',
          jsonSchemaExamples: ['b65e7b23-fec0-4814-a129-0e9861ef18fc'],
        }),
      ),
      userId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'An identifier for the current user',
          jsonSchemaExamples: ['username@provider.com'],
        }),
      ),
    }).annotate({ description: 'The Unleash context.' }),
  ),
}).annotate({ description: 'The Unleash frontend API POST request body.' })

export type FrontendApiFeaturesPostSchema = Schema.Schema.Type<
  typeof FrontendApiFeaturesPostSchemaSchema
>

export const FrontendApiFeaturesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    toggles: Schema.Array(FrontendApiFeatureSchemaSchema).annotate({
      description: 'The actual features returned to the Frontend SDK',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['toggles'].includes(key))))
  .annotate({ description: 'Frontend SDK features list' })

export type FrontendApiFeaturesSchema = Schema.Schema.Type<typeof FrontendApiFeaturesSchemaSchema>

export const GroupItemSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The group id',
        jsonSchemaExamples: [1],
      }),
    ),
    name: Schema.String.annotate({
      description: 'The name of the group',
      jsonSchemaExamples: ['DX team'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A custom description of the group',
        jsonSchemaExamples: ['Current members of the DX squad'],
      }),
    ),
    mappingsSSO: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'A list of SSO groups that should map to this Unleash group',
        jsonSchemaExamples: [['SSOGroup1', 'SSOGroup2']],
      }),
    ),
    rootRole: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
        jsonSchemaExamples: [1],
      }),
    ),
    scimId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The SCIM ID of the group, only present if managed by SCIM',
        jsonSchemaExamples: ['01HTMEXAMPLESCIMID7SWWGHN7'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'description', 'mappingsSSO', 'rootRole', 'scimId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A detailed information about a user group' })

export type GroupItemSchema = Schema.Schema.Type<typeof GroupItemSchemaSchema>

export const UserSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The user id',
      jsonSchemaExamples: [123],
    }),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Name of the user',
        jsonSchemaExamples: ['User'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Email of the user',
        jsonSchemaExamples: ['user@example.com'],
      }),
    ),
    username: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A unique username for the user',
        jsonSchemaExamples: ['hunter'],
      }),
    ),
    imageUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'URL used for the user profile image',
        jsonSchemaExamples: ['https://example.com/242x200.png'],
      }),
    ),
    inviteLink: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'If the user is actively inviting other users, this is the link that can be shared with other users',
        jsonSchemaExamples: ['http://localhost:4242/invite-link/some-secret'],
      }),
    ),
    loginAttempts: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'How many unsuccessful attempts at logging in has the user made',
        jsonSchemaExamples: [3],
      }),
    ),
    emailSent: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Is the welcome email sent to the user or not',
        jsonSchemaExamples: [false],
      }),
    ),
    rootRole: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Which [root role](https://docs.getunleash.io/concepts/rbac#predefined-roles) this user is assigned',
        jsonSchemaExamples: [1],
      }),
    ),
    seenAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The last time this user logged in',
        jsonSchemaExamples: ['2023-06-30T11:42:00.345Z'],
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The user was created at this time',
        jsonSchemaExamples: ['2023-06-30T11:41:00.123Z'],
      }),
    ),
    accountType: Schema.optionalKey(
      Schema.Literals(['User', 'Service Account']).annotate({
        description: 'A user is either an actual User or a Service Account',
        jsonSchemaExamples: ['User'],
      }),
    ),
    permissions: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Deprecated' }),
    ),
    scimId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The SCIM ID of the user, only present if managed by SCIM',
        jsonSchemaExamples: ['01HTMEXAMPLESCIMID7SWWGHN6'],
      }),
    ),
    seatType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The seat type of this user',
        jsonSchemaExamples: ['Regular'],
      }),
    ),
    companyRole: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The role of the user within the company.',
        jsonSchemaExamples: ['Developer'],
      }),
    ),
    productUpdatesEmailConsent: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'Whether the user has consented to receive product update emails.',
        jsonSchemaExamples: [false],
      }),
    ),
    activeSessions: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Count of active browser sessions for this user',
        jsonSchemaExamples: [2],
      }),
    ),
    deletedSessions: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Experimental. The number of deleted browser sessions after last login',
        jsonSchemaExamples: [1],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'email',
          'username',
          'imageUrl',
          'inviteLink',
          'loginAttempts',
          'emailSent',
          'rootRole',
          'seenAt',
          'createdAt',
          'accountType',
          'permissions',
          'scimId',
          'seatType',
          'companyRole',
          'productUpdatesEmailConsent',
          'activeSessions',
          'deletedSessions',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An Unleash user' })

export type UserSchema = Schema.Schema.Type<typeof UserSchemaSchema>

export const GroupUserModelSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    joinedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date when the user joined the group',
        jsonSchemaExamples: ['2023-06-30T11:41:00.123Z'],
      }),
    ),
    createdBy: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The username of the user who added this user to this group',
        jsonSchemaExamples: ['admin'],
      }),
    ),
    user: UserSchemaSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['joinedAt', 'createdBy', 'user'].includes(key)),
    ),
  )
  .annotate({ description: 'Details for a single user belonging to a group' })

export type GroupUserModelSchema = Schema.Schema.Type<typeof GroupUserModelSchemaSchema>

export const GroupSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The group id',
        jsonSchemaExamples: [1],
      }),
    ),
    name: Schema.String.annotate({
      description: 'The name of the group',
      jsonSchemaExamples: ['DX team'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A custom description of the group',
        jsonSchemaExamples: ['Current members of the DX squad'],
      }),
    ),
    mappingsSSO: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'A list of SSO groups that should map to this Unleash group',
        jsonSchemaExamples: [['SSOGroup1', 'SSOGroup2']],
      }),
    ),
    rootRole: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
        jsonSchemaExamples: [1],
      }),
    ),
    createdBy: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A user who created this group',
        jsonSchemaExamples: ['admin'],
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When was this group created',
        jsonSchemaExamples: ['2023-06-30T11:41:00.123Z'],
      }),
    ),
    users: Schema.optionalKey(
      Schema.Array(GroupUserModelSchemaSchema).annotate({
        description: 'A list of users belonging to this group',
      }),
    ),
    projects: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'A list of projects where this group is used',
        jsonSchemaExamples: [['default', 'my-project']],
      }),
    ),
    userCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of users that belong to this group',
        jsonSchemaExamples: [1],
      }),
    ),
    scimId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The SCIM ID of the group, only present if managed by SCIM',
        jsonSchemaExamples: ['01HTMEXAMPLESCIMID7SWWGHN7'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'description',
          'mappingsSSO',
          'rootRole',
          'createdBy',
          'createdAt',
          'users',
          'projects',
          'userCount',
          'scimId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A detailed information about a user group' })

export type GroupSchema = Schema.Schema.Type<typeof GroupSchemaSchema>

export const GroupWriteResponseSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The group id',
        jsonSchemaExamples: [1],
      }),
    ),
    name: Schema.String.annotate({
      description: 'The name of the group',
      jsonSchemaExamples: ['DX team'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A custom description of the group',
        jsonSchemaExamples: ['Current members of the DX squad'],
      }),
    ),
    mappingsSSO: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'A list of SSO groups that should map to this Unleash group',
        jsonSchemaExamples: [['SSOGroup1', 'SSOGroup2']],
      }),
    ),
    rootRole: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
        jsonSchemaExamples: [1],
      }),
    ),
    createdBy: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A user who created this group',
        jsonSchemaExamples: ['admin'],
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When was this group created',
        jsonSchemaExamples: ['2023-06-30T11:41:00.123Z'],
      }),
    ),
    projects: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'A list of projects where this group is used',
        jsonSchemaExamples: [['default', 'my-project']],
      }),
    ),
    userCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of users that belong to this group',
        jsonSchemaExamples: [1],
      }),
    ),
    scimId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The SCIM ID of the group, only present if managed by SCIM',
        jsonSchemaExamples: ['01HTMEXAMPLESCIMID7SWWGHN7'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'description',
          'mappingsSSO',
          'rootRole',
          'createdBy',
          'createdAt',
          'projects',
          'userCount',
          'scimId',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A user group returned after create or update. User membership is intentionally omitted; fetch the group resource when membership details are needed.',
  })

export type GroupWriteResponseSchema = Schema.Schema.Type<typeof GroupWriteResponseSchemaSchema>

export const GroupsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    groups: Schema.optionalKey(
      Schema.Array(GroupSchemaSchema).annotate({ description: 'A list of groups' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['groups'].includes(key))))
  .annotate({
    description: 'A list of [user groups](https://docs.getunleash.io/concepts/rbac#user-groups)',
  })

export type GroupsSchema = Schema.Schema.Type<typeof GroupsSchemaSchema>

export const HealthCheckSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    health: Schema.Literals(['GOOD', 'BAD']).annotate({
      description:
        'The state this Unleash instance is in. GOOD if the server is up and running. It never returns BAD, if the server is unhealthy you will get an unsuccessful http response.',
      jsonSchemaExamples: ['GOOD'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['health'].includes(key))))
  .annotate({
    description:
      'Used by service orchestrators to decide whether this Unleash instance should be marked as healthy or unhealthy',
  })

export type HealthCheckSchema = Schema.Schema.Type<typeof HealthCheckSchemaSchema>

export const ProjectEnvironmentSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    environment: Schema.String.annotate({
      description: 'The environment to add to the project',
      jsonSchemaExamples: ['development'],
    }),
    changeRequestsEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether change requests should be enabled or for this environment on the project or not',
        jsonSchemaExamples: [true],
      }),
    ),
    defaultStrategy: Schema.optionalKey(
      CreateFeatureStrategySchemaSchema.annotate({
        description: 'A default strategy to create for this environment on the project.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['environment', 'changeRequestsEnabled', 'defaultStrategy'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Add an environment to a project, optionally also sets if change requests are enabled for this environment on the project',
  })

export type ProjectEnvironmentSchema = Schema.Schema.Type<typeof ProjectEnvironmentSchemaSchema>

export const ProjectStatsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    avgTimeToProdCurrentWindow: Schema.Number.annotate({
      description:
        'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
      jsonSchemaExamples: [10],
    }),
    createdCurrentWindow: Schema.Number.annotate({
      description: 'The number of feature flags created during the current window',
      jsonSchemaExamples: [15],
    }),
    createdPastWindow: Schema.Number.annotate({
      description: 'The number of feature flags created during the previous window',
      jsonSchemaExamples: [15],
    }),
    archivedCurrentWindow: Schema.Number.annotate({
      description: 'The number of feature flags that were archived during the current window',
      jsonSchemaExamples: [5],
    }),
    archivedPastWindow: Schema.Number.annotate({
      description: 'The number of feature flags that were archived during the previous window',
      jsonSchemaExamples: [5],
    }),
    projectActivityCurrentWindow: Schema.Number.annotate({
      description: 'The number of project events that occurred during the current window',
      jsonSchemaExamples: [100],
    }),
    projectActivityPastWindow: Schema.Number.annotate({
      description: 'The number of project events that occurred during the previous window',
      jsonSchemaExamples: [100],
    }),
    projectMembersAddedCurrentWindow: Schema.Number.annotate({
      description: 'The number of members that were added to the project during the current window',
      jsonSchemaExamples: [1],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'avgTimeToProdCurrentWindow',
          'createdCurrentWindow',
          'createdPastWindow',
          'archivedCurrentWindow',
          'archivedPastWindow',
          'projectActivityCurrentWindow',
          'projectActivityPastWindow',
          'projectMembersAddedCurrentWindow',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Statistics for a project, including the average time to production, number of features created, the project activity and more.\n\nStats are divided into current and previous **windows**.\n- The **current window** is the past 30 days.\n- The **previous window** is the 30 days **before** the current window (from 60 to 30 days ago)',
  })

export type ProjectStatsSchema = Schema.Schema.Type<typeof ProjectStatsSchemaSchema>

export const HealthOverviewSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The project overview version.',
      jsonSchemaExamples: [1],
    }),
    name: Schema.String.annotate({
      description: "The project's name",
      jsonSchemaExamples: ['enterprisegrowth'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The project's description",
        jsonSchemaExamples: ['The project for all things enterprisegrowth'],
      }),
    ),
    defaultStickiness: Schema.String.annotate({
      description:
        'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
      jsonSchemaExamples: ['userId'],
    }),
    mode: Schema.Literals(['open', 'protected', 'private']).annotate({
      description:
        "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
      jsonSchemaExamples: ['open'],
    }),
    featureLimit: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'A limit on the number of features allowed in the project. Null if no limit.',
        jsonSchemaExamples: [100],
      }),
    ),
    members: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The number of users/members in the project.',
      jsonSchemaExamples: [5],
    }),
    health: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Use `technicalDebt` instead.',
      jsonSchemaExamples: [95],
      jsonSchemaDeprecated: true,
    }),
    technicalDebt: Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({
      description:
        "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
      jsonSchemaExamples: [25],
    }),
    environments: Schema.Array(ProjectEnvironmentSchemaSchema).annotate({
      description:
        'An array containing the names of all the environments configured for the project.',
    }),
    features: Schema.Array(FeatureSchemaSchema).annotate({
      description:
        'An array containing an overview of all the features of the project and their individual status',
    }),
    updatedAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the project was last updated.',
        jsonSchemaExamples: ['2023-04-19T08:15:14.000Z'],
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the project was last updated.',
        jsonSchemaExamples: ['2023-04-19T08:15:14.000Z'],
      }),
    ),
    favorite: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the project has been marked as a favorite by the current user requesting the project health overview.',
        jsonSchemaExamples: [true],
      }),
    ),
    stats: Schema.optionalKey(
      ProjectStatsSchemaSchema.annotate({ description: 'Project statistics' }),
    ),
    featureNaming: Schema.optionalKey(CreateFeatureNamingPatternSchemaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'version',
          'name',
          'description',
          'defaultStickiness',
          'mode',
          'featureLimit',
          'members',
          'health',
          'technicalDebt',
          'environments',
          'features',
          'updatedAt',
          'createdAt',
          'favorite',
          'stats',
          'featureNaming',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      "An overview of a project's stats and its health as described in the documentation on [technical debt](https://docs.getunleash.io/concepts/technical-debt)",
  })

export type HealthOverviewSchema = Schema.Schema.Type<typeof HealthOverviewSchemaSchema>

export const HealthReportSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The project overview version.',
      jsonSchemaExamples: [1],
    }),
    name: Schema.String.annotate({
      description: "The project's name",
      jsonSchemaExamples: ['enterprisegrowth'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The project's description",
        jsonSchemaExamples: ['The project for all things enterprisegrowth'],
      }),
    ),
    defaultStickiness: Schema.String.annotate({
      description:
        'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
      jsonSchemaExamples: ['userId'],
    }),
    mode: Schema.Literals(['open', 'protected', 'private']).annotate({
      description:
        "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
      jsonSchemaExamples: ['open'],
    }),
    featureLimit: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'A limit on the number of features allowed in the project. Null if no limit.',
        jsonSchemaExamples: [100],
      }),
    ),
    members: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The number of users/members in the project.',
      jsonSchemaExamples: [5],
    }),
    health: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Use `technicalDebt` instead.',
      jsonSchemaExamples: [95],
      jsonSchemaDeprecated: true,
    }),
    technicalDebt: Schema.Number.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({
      description:
        "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
      jsonSchemaExamples: [25],
    }),
    environments: Schema.Array(ProjectEnvironmentSchemaSchema).annotate({
      description:
        'An array containing the names of all the environments configured for the project.',
    }),
    features: Schema.Array(FeatureSchemaSchema).annotate({
      description:
        'An array containing an overview of all the features of the project and their individual status',
    }),
    updatedAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the project was last updated.',
        jsonSchemaExamples: ['2023-04-19T08:15:14.000Z'],
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the project was last updated.',
        jsonSchemaExamples: ['2023-04-19T08:15:14.000Z'],
      }),
    ),
    favorite: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates if the project has been marked as a favorite by the current user requesting the project health overview.',
        jsonSchemaExamples: [true],
      }),
    ),
    stats: Schema.optionalKey(
      ProjectStatsSchemaSchema.annotate({ description: 'Project statistics' }),
    ),
    featureNaming: Schema.optionalKey(CreateFeatureNamingPatternSchemaSchema),
    potentiallyStaleCount: Schema.Number.annotate({
      description: 'The number of potentially stale feature flags.',
      jsonSchemaExamples: [5],
    }),
    activeCount: Schema.Number.annotate({
      description: 'The number of active feature flags.',
      jsonSchemaExamples: [2],
    }),
    staleCount: Schema.Number.annotate({
      description: 'The number of stale feature flags.',
      jsonSchemaExamples: [10],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'version',
          'name',
          'description',
          'defaultStickiness',
          'mode',
          'featureLimit',
          'members',
          'health',
          'technicalDebt',
          'environments',
          'features',
          'updatedAt',
          'createdAt',
          'favorite',
          'stats',
          'featureNaming',
          'potentiallyStaleCount',
          'activeCount',
          'staleCount',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A report of the current health of the requested project, with datapoints like counters of currently active, stale, and potentially stale feature flags.',
  })

export type HealthReportSchema = Schema.Schema.Type<typeof HealthReportSchemaSchema>

export const IdSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'User email',
      jsonSchemaExamples: ['user@example.com'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))))
  .annotate({ description: 'Email id used for password reset' })

export type IdSchema = Schema.Schema.Type<typeof IdSchemaSchema>

export const IdsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.Array(Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'Ids, for instance userid',
      jsonSchemaExamples: [[12, 212]],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ids'].includes(key))))
  .annotate({ description: 'Used for bulk deleting multiple ids' })

export type IdsSchema = Schema.Schema.Type<typeof IdsSchemaSchema>

export const ImportTogglesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    project: Schema.String.annotate({
      description: 'The exported [project](https://docs.getunleash.io/concepts/projects)',
      jsonSchemaExamples: ['My awesome project'],
    }),
    environment: Schema.String.annotate({
      description: 'The exported [environment](https://docs.getunleash.io/concepts/environments)',
      jsonSchemaExamples: ['development'],
    }),
    data: ExportResultSchemaSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['project', 'environment', 'data'].includes(key)),
    ),
  )
  .annotate({
    description: 'The result of the export operation for a project and environment, used at import',
  })

export type ImportTogglesSchema = Schema.Schema.Type<typeof ImportTogglesSchemaSchema>

export const ImportTogglesValidateItemSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.String.annotate({
      description: 'The validation error message',
      jsonSchemaExamples: [
        'You cannot import a feature that already exist in other projects. You already have the following features defined outside of project default:',
      ],
    }),
    affectedItems: Schema.Array(Schema.String).annotate({
      description: 'The items affected by this error message ',
      jsonSchemaExamples: [['some-feature-a', 'some-feature-b']],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['message', 'affectedItems'].includes(key)),
    ),
  )
  .annotate({
    description: 'A description of an error or warning pertaining to a feature flag import job.',
  })

export type ImportTogglesValidateItemSchema = Schema.Schema.Type<
  typeof ImportTogglesValidateItemSchemaSchema
>

export const ImportTogglesValidateSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    errors: Schema.Array(ImportTogglesValidateItemSchemaSchema).annotate({
      description:
        'A list of errors that prevent the provided data from being successfully imported.',
      jsonSchemaExamples: [
        [
          {
            message:
              'You cannot import a feature that already exist in other projects. You already have the following features defined outside of project default:',
            affectedItems: ['my-feature (in project project-854)'],
          },
        ],
      ],
    }),
    warnings: Schema.Array(ImportTogglesValidateItemSchemaSchema).annotate({
      description: 'A list of warnings related to the provided data.',
      jsonSchemaExamples: [
        [
          {
            message:
              'The following strategy types will be used in import. Please make sure the strategy type parameters are configured as in source environment:',
            affectedItems: ['custom-strategy-7'],
          },
        ],
      ],
    }),
    permissions: Schema.optionalKey(
      Schema.Array(ImportTogglesValidateItemSchemaSchema).annotate({
        description:
          'Any additional permissions required to import the data. If the list is empty, you require no additional permissions beyond what your user already has.',
        jsonSchemaExamples: [[]],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['errors', 'warnings', 'permissions'].includes(key)),
    ),
  )
  .annotate({
    description:
      'An object containing [feature import](https://docs.getunleash.io/concepts/import-export) validation results.',
  })

export type ImportTogglesValidateSchema = Schema.Schema.Type<
  typeof ImportTogglesValidateSchemaSchema
>

export const InactiveUserSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The user id',
      jsonSchemaExamples: [123],
    }),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Name of the user',
        jsonSchemaExamples: ['Ned Ryerson'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Email of the user',
        jsonSchemaExamples: ['user@example.com'],
      }),
    ),
    username: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A unique username for the user',
        jsonSchemaExamples: ['nedryerson'],
      }),
    ),
    seenAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The last time this user logged in',
        jsonSchemaExamples: ['2024-01-25T11:42:00.345Z'],
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The user was created at this time',
        jsonSchemaExamples: ['2023-12-31T23:59:59.999Z'],
      }),
    ),
    patSeenAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: "The last time this user's PAT token (if any) was used",
        jsonSchemaExamples: ['2024-01-01T23:59:59.999Z'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'email', 'username', 'seenAt', 'createdAt', 'patSeenAt'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A Unleash user that has been flagged as inactive' })

export type InactiveUserSchema = Schema.Schema.Type<typeof InactiveUserSchemaSchema>

export const InactiveUsersSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The version of this schema. Used to keep track of compatibility',
      jsonSchemaExamples: [1],
    }),
    inactiveUsers: Schema.Array(InactiveUserSchemaSchema).annotate({
      description: 'The list of users that are flagged as inactive',
    }),
    totalInactiveUsers: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of inactive users',
      jsonSchemaExamples: [10],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['version', 'inactiveUsers', 'totalInactiveUsers'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A list of users that has been flagged as inactive' })

export type InactiveUsersSchema = Schema.Schema.Type<typeof InactiveUsersSchemaSchema>

export const InstanceAdminStatsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    instanceId: Schema.String.annotate({
      description:
        'A unique identifier for this instance. Generated by the database migration scripts at first run. Typically a UUID.',
      jsonSchemaExamples: ['ed3861ae-78f9-4e8c-8e57-b57efc15f82b'],
    }),
    timestamp: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When these statistics were produced',
        jsonSchemaExamples: ['2023-06-12T12:25:06Z'],
      }),
    ),
    versionOSS: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The version of Unleash OSS that is bundled in this instance',
        jsonSchemaExamples: ['5.1.7'],
      }),
    ),
    versionEnterprise: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The version of Unleash Enterprise that is bundled in this instance',
        jsonSchemaExamples: ['5.1.7'],
      }),
    ),
    users: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of users this instance has',
        jsonSchemaExamples: [8],
      }),
    ),
    previousDayMetricsBucketsCount: Schema.optionalKey(
      Schema.Struct({
        enabledCount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description:
              'The number of enabled/disabled metrics buckets recorded in the previous day',
            jsonSchemaExamples: [10],
          }),
        ),
        variantCount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The number of variant metrics buckets recorded in the previous day',
            jsonSchemaExamples: [10],
          }),
        ),
      }).annotate({
        description:
          'The number client metrics buckets records recorded in the previous day. # features * # apps * # envs * # hours with metrics',
      }),
    ),
    activeUsers: Schema.optionalKey(
      Schema.Struct({
        last7: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The number of active users in the last 7 days',
            jsonSchemaExamples: [5],
          }),
        ),
        last30: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The number of active users in the last 30 days',
            jsonSchemaExamples: [10],
          }),
        ),
        last60: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The number of active users in the last 60 days',
            jsonSchemaExamples: [12],
          }),
        ),
        last90: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The number of active users in the last 90 days',
            jsonSchemaExamples: [15],
          }),
        ),
      }).annotate({ description: 'The number of active users in the last 7, 30 and 90 days' }),
    ),
    licensedUsers: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'The number of users who had access to Unleash within the last 30 days, including those who may have been deleted during this period.',
        jsonSchemaExamples: [10],
      }),
    ),
    productionChanges: Schema.optionalKey(
      Schema.Struct({
        last30: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The number of changes in production in the last 30 days',
            jsonSchemaExamples: [10],
          }),
        ),
        last60: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The number of changes in production in the last 60 days',
            jsonSchemaExamples: [12],
          }),
        ),
        last90: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The number of changes in production in the last 90 days',
            jsonSchemaExamples: [15],
          }),
        ),
      }).annotate({
        description:
          'The number of changes to the production environment in the last 30, 60 and 90 days',
      }),
    ),
    featureToggles: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of feature-toggles this instance has',
        jsonSchemaExamples: [47],
      }),
    ),
    projects: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of projects defined in this instance.',
        jsonSchemaExamples: [3],
      }),
    ),
    contextFields: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of context fields defined in this instance.',
        jsonSchemaExamples: [7],
      }),
    ),
    roles: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of roles defined in this instance',
        jsonSchemaExamples: [5],
      }),
    ),
    groups: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of groups defined in this instance',
        jsonSchemaExamples: [12],
      }),
    ),
    environments: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of environments defined in this instance',
        jsonSchemaExamples: [3],
      }),
    ),
    segments: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of segments defined in this instance',
        jsonSchemaExamples: [19],
      }),
    ),
    strategies: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of strategies defined in this instance',
        jsonSchemaExamples: [8],
      }),
    ),
    SAMLenabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether or not SAML authentication is enabled for this instance',
        jsonSchemaExamples: [false],
      }),
    ),
    OIDCenabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether or not OIDC authentication is enabled for this instance',
        jsonSchemaExamples: [true],
      }),
    ),
    clientApps: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          range: Schema.optionalKey(
            Schema.Literals(['allTime', '30d', '7d']).annotate({
              description: 'A description of a time range',
              jsonSchemaExamples: ['30d'],
            }),
          ),
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of client applications that have been observed in this period',
              jsonSchemaExamples: [1],
            }),
          ),
        }).annotate({
          description:
            'An entry describing how many client applications has been observed over the defined range',
        }),
      ).annotate({
        description:
          'A count of connected applications in the last week, last month and all time since last restart',
      }),
    ),
    featureExports: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of export operations on this instance',
        jsonSchemaExamples: [0],
      }),
    ),
    featureImports: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of import operations on this instance',
        jsonSchemaExamples: [0],
      }),
    ),
    apiTokens: Schema.optionalKey(
      Schema.Struct({
        admin: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The number of admin tokens.',
            jsonSchemaExamples: [5],
          }),
        ),
        client: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The number of client tokens.',
            jsonSchemaExamples: [5],
          }),
        ),
        frontend: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The number of frontend tokens.',
            jsonSchemaExamples: [5],
          }),
        ),
      }).annotate({ description: 'The number of API tokens in Unleash, split by type' }),
    ),
    maxEnvironmentStrategies: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'The highest number of strategies used on a single feature flag in a single environment.',
        jsonSchemaExamples: [3],
      }),
    ),
    maxConstraints: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The highest number of constraints used on a single strategy.',
        jsonSchemaExamples: [4],
      }),
    ),
    maxConstraintValues: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The highest number of constraint values used on a single constraint.',
        jsonSchemaExamples: [17],
      }),
    ),
    releaseTemplates: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of release templates in this instance',
        jsonSchemaExamples: [2],
      }),
    ),
    releasePlans: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of release plans in this instance',
        jsonSchemaExamples: [1],
      }),
    ),
    edgeInstanceUsage: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))).annotate({
        description:
          'The average number of edge instances, per month, in the last 12 months, rounded to 3 decimal places',
        jsonSchemaExamples: [{ '2025-09': 2.25, '2025-08': 1.75, '2024-10': 0.45 }],
      }),
    ),
    readOnlyUsers: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of ReadOnly users in this instance',
        jsonSchemaExamples: [1],
      }),
    ),
    sum: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A SHA-256 checksum of the instance statistics to be used to verify that the data in this object has not been tampered with',
        jsonSchemaExamples: ['b023323477abb1eb145bebf3cdb30a1c2063e3edc1f7ae474ed8ed6c80de9a3b'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'instanceId',
          'timestamp',
          'versionOSS',
          'versionEnterprise',
          'users',
          'previousDayMetricsBucketsCount',
          'activeUsers',
          'licensedUsers',
          'productionChanges',
          'featureToggles',
          'projects',
          'contextFields',
          'roles',
          'groups',
          'environments',
          'segments',
          'strategies',
          'SAMLenabled',
          'OIDCenabled',
          'clientApps',
          'featureExports',
          'featureImports',
          'apiTokens',
          'maxEnvironmentStrategies',
          'maxConstraints',
          'maxConstraintValues',
          'releaseTemplates',
          'releasePlans',
          'edgeInstanceUsage',
          'readOnlyUsers',
          'sum',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Information about an instance and statistics about usage of various features of Unleash',
  })

export type InstanceAdminStatsSchema = Schema.Schema.Type<typeof InstanceAdminStatsSchemaSchema>

export const IntegrationEventSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description:
        "The integration event's ID. Integration event IDs are incrementing integers. In other words, a more recently created integration event will always have a higher ID than an older one. This ID is represented as a string since it is a BigInt.",
      jsonSchemaExamples: ['7'],
    }),
    integrationId: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the integration that the integration event belongs to.',
      jsonSchemaExamples: [42],
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time of when the integration event was created. In other words, the date and time of when the integration handled the event.',
      jsonSchemaExamples: ['2023-12-27T13:37:00+01:00'],
    }),
    state: Schema.Literals(['success', 'failed', 'successWithErrors']).annotate({
      description:
        'The state of the integration event. Can be one of `success`, `failed` or `successWithErrors`.',
      jsonSchemaExamples: ['failed'],
    }),
    stateDetails: Schema.String.annotate({
      description: 'Details about the state of the integration event.',
      jsonSchemaExamples: ['Status code: 429 - Rate limit reached.'],
    }),
    event: EventSchemaSchema.annotate({
      description: 'The event that triggered this integration event.',
    }),
    details: Schema.Struct({}).annotate({
      description:
        'Detailed information about the integration event. The contents vary depending on the type of integration and the specific details.',
      jsonSchemaExamples: [
        {
          message: '*user@yourcompany.com* created a new *slack-app* integration configuration',
          channels: ['engineering', 'unleash-updates'],
        },
      ],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'integrationId', 'createdAt', 'state', 'stateDetails', 'event', 'details'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'An object describing an integration event.' })

export type IntegrationEventSchema = Schema.Schema.Type<typeof IntegrationEventSchemaSchema>

export const IntegrationEventsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    integrationEvents: Schema.Array(IntegrationEventSchemaSchema).annotate({
      description: 'A list of integration events.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['integrationEvents'].includes(key)),
    ),
  )
  .annotate({ description: 'A response model with a list of integration events.' })

export type IntegrationEventsSchema = Schema.Schema.Type<typeof IntegrationEventsSchemaSchema>

export const LoginSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    username: Schema.String.annotate({
      description: 'The username trying to log in',
      jsonSchemaExamples: ['user'],
    }),
    password: Schema.String.annotate({
      description: 'The password of the user trying to log in',
      jsonSchemaExamples: ['hunter2'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['username', 'password'].includes(key)),
    ),
  )
  .annotate({ description: 'A username/password login request' })

export type LoginSchema = Schema.Schema.Type<typeof LoginSchemaSchema>

export const MaintenanceSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.Boolean.annotate({
      description: 'Whether maintenance mode is enabled or not.',
      jsonSchemaExamples: [true],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['enabled'].includes(key))))
  .annotate({ description: "The current state of Unleash's maintenance mode feature." })

export type MaintenanceSchema = Schema.Schema.Type<typeof MaintenanceSchemaSchema>

export const PermissionSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    permission: Schema.String.annotate({
      description:
        '[Project](https://docs.getunleash.io/concepts/rbac#project-level-permissions) or [environment](https://docs.getunleash.io/concepts/rbac#environment-level-permissions) permission name',
      jsonSchemaExamples: ['UPDATE_FEATURE_STRATEGY'],
    }),
    project: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The project this permission applies to',
        jsonSchemaExamples: ['my-project'],
      }),
    ),
    environment: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The environment this permission applies to',
        jsonSchemaExamples: ['development'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['permission', 'project', 'environment'].includes(key)),
    ),
  )
  .annotate({ description: 'Project and environment permissions' })

export type PermissionSchema = Schema.Schema.Type<typeof PermissionSchemaSchema>

export const MeSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    user: UserSchemaSchema,
    permissions: Schema.Array(PermissionSchemaSchema).annotate({
      description: 'User permissions for projects and environments',
    }),
    feedback: Schema.Array(FeedbackResponseSchemaSchema).annotate({
      description: 'User feedback information',
    }),
    splash: Schema.Record(Schema.String, Schema.Boolean).annotate({
      description: 'Splash screen configuration',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['user', 'permissions', 'feedback', 'splash'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Detailed user information' })

export type MeSchema = Schema.Schema.Type<typeof MeSchemaSchema>

export const MetricQuerySchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    metricName: Schema.String.annotate({
      description:
        'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
      jsonSchemaExamples: ['unleash_counter_feature_toggle_usage_total'],
    }),
    timeRange: Schema.Literals(['hour', 'day', 'week', 'month']).annotate({
      description: 'The time range for the metric data.',
      jsonSchemaExamples: ['day'],
    }),
    aggregationMode: Schema.Literals(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50']).annotate({
      description: 'The aggregation mode for the metric data.',
      jsonSchemaExamples: ['rps'],
    }),
    labelSelectors: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The selected labels and their values for filtering the metric data.',
      jsonSchemaExamples: [{ environment: ['development'], project: ['default'] }],
    }),
    source: Schema.optionalKey(
      Schema.Literals(['internal', 'external']).annotate({
        description:
          'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
        jsonSchemaExamples: ['internal'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['metricName', 'timeRange', 'aggregationMode', 'labelSelectors', 'source'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Common metric query configuration for selecting and filtering metric data.',
  })

export type MetricQuerySchema = Schema.Schema.Type<typeof MetricQuerySchemaSchema>

export const NameSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of the represented object.',
      jsonSchemaExamples: ['betaUser'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({ description: 'An object with a name' })

export type NameSchema = Schema.Schema.Type<typeof NameSchemaSchema>

export const OnboardingStatusSchemaSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      status: Schema.Literals(['onboarding-started', 'sdk-connected', 'onboarded']).annotate({
        jsonSchemaExamples: ['onboarding-started'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['status'].includes(key))),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      status: Schema.Literal('first-flag-created').annotate({
        jsonSchemaExamples: ['first-flag-created'],
      }),
      feature: Schema.String.annotate({
        description: 'The name of the feature flag',
        jsonSchemaExamples: ['my-feature-flag'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'feature'].includes(key)),
    ),
  ),
]).annotate({
  description: 'The current onboarding status of a project.',
  jsonSchemaExamples: [{ status: 'first-flag-created', feature: 'my-feature-flag' }],
})

export type OnboardingStatusSchema = Schema.Schema.Type<typeof OnboardingStatusSchemaSchema>

export const OutdatedSdksSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    sdks: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          sdkVersion: Schema.String.annotate({
            description:
              'An outdated SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
            jsonSchemaExamples: ['unleash-client-java:7.0.0'],
          }),
          applications: Schema.Array(
            Schema.String.annotate({
              description: 'Name of the application',
              jsonSchemaExamples: ['accounting'],
            }),
          ).annotate({ description: 'A list of applications using the SDK version' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['sdkVersion', 'applications'].includes(key)),
        ),
      ),
    ).annotate({ description: 'A list of SDKs' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['sdks'].includes(key))))
  .annotate({ description: 'Data about outdated SDKs that should be upgraded.' })

export type OutdatedSdksSchema = Schema.Schema.Type<typeof OutdatedSdksSchemaSchema>

export const ParentFeatureOptionsSchemaSchema = Schema.Array(Schema.String).annotate({
  description:
    'A list of parent feature names available for a given child feature. Features that have their own parents are excluded.',
})

export type ParentFeatureOptionsSchema = Schema.Schema.Type<typeof ParentFeatureOptionsSchemaSchema>

export const ParentVariantOptionsSchemaSchema = Schema.Array(Schema.String).annotate({
  description:
    'A list of parent variant names available for a given parent feature. This list includes strategy variants and feature environment variants.',
})

export type ParentVariantOptionsSchema = Schema.Schema.Type<typeof ParentVariantOptionsSchemaSchema>

export const PasswordSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    password: Schema.String.annotate({
      description: 'The new password to change or validate.',
      jsonSchemaExamples: ['k!5As3HquUrQ'],
    }),
    oldPassword: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The old password the user is changing. This field is for the non-admin users changing their own password.',
        jsonSchemaExamples: ['Oldk!5As3HquUrQ'],
      }),
    ),
    confirmPassword: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The confirmation of the new password. This field is for the non-admin users changing their own password.',
        jsonSchemaExamples: ['k!5As3HquUrQ'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['password', 'oldPassword', 'confirmPassword'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Fields used to create new password or update old password' })

export type PasswordSchema = Schema.Schema.Type<typeof PasswordSchemaSchema>

export const PatSchemaSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description:
      "The PAT's ID. PAT IDs are incrementing integers. In other words, a more recently created PAT will always have a higher ID than an older one.",
    jsonSchemaExamples: [1],
  }),
  secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The token used for authentication. It is automatically generated by Unleash when the PAT is created and that is the only time this property is returned.',
      jsonSchemaExamples: ['user:xyzrandomstring'],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time of when the PAT was created.',
    jsonSchemaExamples: ['2023-04-19T08:15:14.000Z'],
  }),
  seenAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description:
        'When the PAT was last seen/used to authenticate with. `null` if it has not been used yet.',
      jsonSchemaExamples: ['2023-04-19T08:15:14.000Z'],
    }),
  ),
  userId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the user this PAT belongs to.',
      jsonSchemaExamples: [1337],
    }),
  ),
  expiryWarning: Schema.optionalKey(
    Schema.Literals(['expires-soon', 'expired']).annotate({
      description:
        'A warning about the expiration of this PAT, absent when there is nothing to warn about. `expires-soon` means the PAT is past the middle of its lifetime and expires within one of the configured `tokenExpiryNotificationDays` lead times; `expired` means it is no longer usable.',
      jsonSchemaExamples: ['expires-soon'],
    }),
  ),
  description: Schema.String.annotate({
    description: "The PAT's description.",
    jsonSchemaExamples: ['user:xyzrandomstring'],
  }),
  expiresAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: "The PAT's expiration date.",
    jsonSchemaExamples: ['2023-04-19T08:15:14.000Z'],
  }),
}).annotate({
  description:
    'Describes a [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PAT. PATs are automatically scoped to the authenticated user.',
})

export type PatSchema = Schema.Schema.Type<typeof PatSchemaSchema>

export const PatchSchemaSchema = Schema.Struct({
  path: Schema.String.annotate({
    description: 'The path to the property to operate on',
    jsonSchemaExamples: ['/type'],
  }),
  op: Schema.Literals(['add', 'remove', 'replace', 'copy', 'move', 'test']).annotate({
    description: 'The kind of operation to perform',
    jsonSchemaExamples: ['replace'],
  }),
  from: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The target to move or copy from, if performing one of those operations',
      jsonSchemaExamples: ['/type'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'The value to add or replace, if performing one of those operations',
      jsonSchemaExamples: ['kill-switch'],
    }),
  ),
}).annotate({
  description: 'A [JSON patch](https://www.rfc-editor.org/rfc/rfc6902) operation description',
})

export type PatchSchema = Schema.Schema.Type<typeof PatchSchemaSchema>

export const PatchesSchemaSchema = Schema.Array(PatchSchemaSchema).annotate({
  description: 'A list of patches',
})

export type PatchesSchema = Schema.Schema.Type<typeof PatchesSchemaSchema>

export const PatsSchemaSchema = Schema.Struct({
  pats: Schema.optionalKey(
    Schema.Array(PatSchemaSchema).annotate({ description: 'A collection of PATs.' }),
  ),
}).annotate({
  description:
    'Contains a collection of [personal access tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PATs. PATs are automatically scoped to the authenticated user.',
})

export type PatsSchema = Schema.Schema.Type<typeof PatsSchemaSchema>

export const PersonalDashboardProjectDetailsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    insights: Schema.StructWithRest(
      Schema.Struct({
        avgHealthCurrentWindow: Schema.NullOr(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        ).annotate({
          description: "The project's average health score over the last 4 weeks",
          jsonSchemaExamples: [80],
        }),
        avgHealthPastWindow: Schema.NullOr(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        ).annotate({
          description: "The project's average health score over the previous 4-week window",
          jsonSchemaExamples: [70],
        }),
        totalFlags: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description: 'The current number of non-archived flags',
          jsonSchemaExamples: [100],
        }),
        activeFlags: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate(
          {
            description: 'The number of active flags that are not stale or potentially stale',
            jsonSchemaExamples: [98],
          },
        ),
        staleFlags: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description: 'The current number of flags that have been manually marked as stale',
          jsonSchemaExamples: [0],
        }),
        potentiallyStaleFlags: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
        ).annotate({
          description: 'The number of potentially stale flags as calculated by Unleash',
          jsonSchemaExamples: [2],
        }),
        health: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description: 'Use `technicalDebt` instead.',
          jsonSchemaExamples: [80],
          jsonSchemaDeprecated: true,
        }),
        technicalDebt: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(100),
        ).annotate({
          description:
            "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
          jsonSchemaExamples: [25],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'avgHealthCurrentWindow',
              'avgHealthPastWindow',
              'totalFlags',
              'activeFlags',
              'staleFlags',
              'potentiallyStaleFlags',
              'health',
              'technicalDebt',
            ].includes(key),
          ),
        ),
      )
      .annotate({
        description:
          'Insights for the project, including flag data and project health information.',
      }),
    onboardingStatus: OnboardingStatusSchemaSchema,
    latestEvents: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
            description: 'The ID of the event.',
          }),
          summary: Schema.NullOr(Schema.String).annotate({
            description: '**[Experimental]** A markdown-formatted summary of the event.',
          }),
          createdBy: Schema.String.annotate({
            description: 'Which user created this event',
            jsonSchemaExamples: ['johndoe'],
          }),
          createdByImageUrl: Schema.String.annotate({
            description: 'URL used for the user profile image of the event author',
            jsonSchemaExamples: ['https://example.com/242x200.png'],
          }),
          createdAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'When the event was recorded',
            jsonSchemaExamples: ['2021-09-01T12:00:00Z'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'summary', 'createdBy', 'createdByImageUrl', 'createdAt'].includes(key),
            ),
          ),
        )
        .annotate({ description: 'An event summary' }),
    ).annotate({ description: 'The latest events for the project.' }),
    owners: Schema.Union([
      Schema.Array(
        Schema.Union([
          Schema.Struct({
            ownerType: Schema.Literal('user'),
            name: Schema.String.annotate({ jsonSchemaExamples: ['User Name'] }),
            imageUrl: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                jsonSchemaExamples: ['https://example.com/image.jpg'],
              }),
            ),
            email: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['user@example.com'] }),
            ),
          }),
          Schema.Struct({
            ownerType: Schema.Literal('group'),
            name: Schema.String.annotate({ jsonSchemaExamples: ['Group Name'] }),
          }),
        ]),
      ).check(Schema.isMinLength(1)),
      Schema.Array(Schema.Struct({ ownerType: Schema.Literal('system') })).check(
        Schema.isBetweenLength(1, 1),
      ),
    ]).annotate({
      description:
        'The users and/or groups that have the "owner" role in this project. If no such users or groups exist, the list will contain the "system" owner instead.',
    }),
    roles: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the role',
            jsonSchemaExamples: ['Owner'],
          }),
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The id of the role',
            jsonSchemaExamples: [4],
          }),
          type: Schema.Literals(['custom', 'project']).annotate({
            description: 'The type of the role',
            jsonSchemaExamples: ['project'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['name', 'id', 'type'].includes(key)),
          ),
        )
        .annotate({ description: 'An Unleash role.' }),
    ).annotate({ description: 'The list of roles that the user has in this project.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['insights', 'onboardingStatus', 'latestEvents', 'owners', 'roles'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Project details in personal dashboard' })

export type PersonalDashboardProjectDetailsSchema = Schema.Schema.Type<
  typeof PersonalDashboardProjectDetailsSchemaSchema
>

export const PersonalDashboardSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    admins: Schema.Array(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The user ID.',
          jsonSchemaExamples: [1],
        }),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: "The user's name.",
            jsonSchemaExamples: ['Ash Ketchum'],
          }),
        ),
        username: Schema.optionalKey(
          Schema.String.annotate({
            description: "The user's username.",
            jsonSchemaExamples: ['pokémaster13'],
          }),
        ),
        imageUrl: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['https://example.com/peek-at-you.jpg'] }),
        ),
        email: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['user@example.com'] }),
        ),
      }),
    ).annotate({ description: 'Users with the admin role in Unleash.' }),
    projectOwners: Schema.Array(
      Schema.Struct({
        ownerType: Schema.Literal('user').annotate({
          description: 'The type of the owner; will always be `user`.',
        }),
        name: Schema.String.annotate({
          description:
            "The name displayed for the user. Can be the user's name, username, or email, depending on what they have provided.",
          jsonSchemaExamples: ['User Name'],
        }),
        imageUrl: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: "The URL of the user's profile image.",
            jsonSchemaExamples: ['https://example.com/image.jpg'],
          }),
        ),
        email: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: "The user's email address.",
            jsonSchemaExamples: ['user@example.com'],
          }),
        ),
      }),
    ).annotate({
      description:
        'Users with the project owner role in Unleash. Only contains owners of projects that are visible to the user.',
    }),
    projects: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The id of the project',
            jsonSchemaExamples: ['my-project-id'],
          }),
          name: Schema.String.annotate({
            description: 'The name of the project',
            jsonSchemaExamples: ['My Project'],
          }),
          health: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'Use `technicalDebt` instead.',
            jsonSchemaExamples: [50],
            jsonSchemaDeprecated: true,
          }),
          technicalDebt: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ).annotate({
            description:
              "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
            jsonSchemaExamples: [25],
          }),
          memberCount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({
            description: 'The number of members this project has',
            jsonSchemaExamples: [4],
          }),
          featureCount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({
            description: 'The number of features this project has',
            jsonSchemaExamples: [10],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['id', 'name', 'health', 'technicalDebt', 'memberCount', 'featureCount'].includes(key),
          ),
        ),
      ),
    ).annotate({
      description:
        'A list of projects that a user participates in with any role e.g. member or owner or any custom role',
    }),
    flags: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the flag',
            jsonSchemaExamples: ['my-flag'],
          }),
          project: Schema.String.annotate({
            description: 'The id of the feature project',
            jsonSchemaExamples: ['my-project-id'],
          }),
          type: Schema.String.annotate({
            description: 'The type of the feature flag',
            jsonSchemaExamples: ['release'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['name', 'project', 'type'].includes(key)),
        ),
      ),
    ).annotate({ description: 'A list of flags a user created or favorited' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['admins', 'projectOwners', 'projects', 'flags'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Project and flags relevant to the user' })

export type PersonalDashboardSchema = Schema.Schema.Type<typeof PersonalDashboardSchemaSchema>

export const PlaygroundFeatureRequestSchemaSchema = Schema.Struct({
  environment: Schema.String.annotate({
    description: 'The environment to evaluate the feature flag in.',
    jsonSchemaExamples: ['development'],
  }),
  context: SdkContextSchemaSchema,
}).annotate({ description: 'Data for the playground API to evaluate a single feature flag' })

export type PlaygroundFeatureRequestSchema = Schema.Schema.Type<
  typeof PlaygroundFeatureRequestSchemaSchema
>

export const PlaygroundFeatureSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: "The feature's name.",
      jsonSchemaExamples: ['my-feature'],
    }),
    projectId: Schema.String.annotate({
      description: 'The ID of the project that contains this feature.',
      jsonSchemaExamples: ['my-project'],
    }),
    strategies: Schema.StructWithRest(
      Schema.Struct({
        result: Schema.Union([Schema.Boolean, Schema.Literal('unknown')]).annotate({
          description:
            "The cumulative results of all the feature's strategies. Can be `true`,\n                                  `false`, or `unknown`.\n                                  This property will only be `unknown`\n                                  if one or more of the strategies can't be fully evaluated and the rest of the strategies\n                                  all resolve to `false`.",
        }),
        data: Schema.Array(PlaygroundStrategySchemaSchema).annotate({
          description: 'The strategies that apply to this feature.',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['result', 'data'].includes(key)),
        ),
      )
      .annotate({
        description: "The feature's applicable strategies and cumulative results of the strategies",
      }),
    hasUnsatisfiedDependency: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the feature has a parent dependency that is not satisfied',
      }),
    ),
    isEnabledInCurrentEnvironment: Schema.Boolean.annotate({
      description:
        'Whether the feature is active and would be evaluated in the provided environment in a normal SDK context.',
    }),
    isEnabled: Schema.Boolean.annotate({
      description:
        "Whether this feature is enabled or not in the current environment.\n                          If a feature can't be fully evaluated (that is, `strategies.result` is `unknown`),\n                          this will be `false` to align with how client SDKs treat unresolved feature states.",
      jsonSchemaExamples: [true],
    }),
    variant: Schema.NullOr(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              "The variant's name. If there is no variant or if the flag is disabled, this will be `disabled`",
            jsonSchemaExamples: ['red-variant'],
          }),
          enabled: Schema.Boolean.annotate({
            description:
              "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
          }),
          payload: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                type: Schema.String.annotate({ description: 'The format of the payload.' }),
                value: Schema.String.annotate({
                  description: 'The payload value stringified.',
                  jsonSchemaExamples: ['{"property": "value"}'],
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['type', 'value'].includes(key)),
                ),
              )
              .annotate({ description: 'An optional payload attached to the variant.' }),
          ),
          feature_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Use `featureEnabled` instead.',
              jsonSchemaExamples: [true],
            }),
          ),
          featureEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the feature is enabled or not.',
              jsonSchemaExamples: [true],
              jsonSchemaDeprecated: true,
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['name', 'enabled', 'payload', 'feature_enabled', 'featureEnabled'].includes(key),
          ),
        ),
      ),
    ).annotate({
      description:
        "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of thefeature's defined variants.",
      jsonSchemaExamples: [{ name: 'green', enabled: true }],
    }),
    variants: Schema.Array(VariantSchemaSchema).annotate({ description: 'The feature variants.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'projectId',
          'strategies',
          'hasUnsatisfiedDependency',
          'isEnabledInCurrentEnvironment',
          'isEnabled',
          'variant',
          'variants',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A simplified feature flag model intended for the Unleash playground.' })

export type PlaygroundFeatureSchema = Schema.Schema.Type<typeof PlaygroundFeatureSchemaSchema>

export const PlaygroundFeatureResponseSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    input: PlaygroundFeatureRequestSchemaSchema.annotate({
      description: 'The given input used to evaluate the feature.',
    }),
    feature: PlaygroundFeatureSchemaSchema.annotate({ description: 'The evaluated feature.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['input', 'feature'].includes(key)),
    ),
  )
  .annotate({ description: 'The state of a single feature given the provided input.' })

export type PlaygroundFeatureResponseSchema = Schema.Schema.Type<
  typeof PlaygroundFeatureResponseSchemaSchema
>

export const PlaygroundRequestSchemaSchema = Schema.Struct({
  environment: Schema.String.annotate({
    description: 'The environment to evaluate feature flags in.',
    jsonSchemaExamples: ['development'],
  }),
  projects: Schema.optionalKey(
    Schema.Union([
      Schema.Array(Schema.String).annotate({
        description: 'A list of projects to check for feature flags in.',
        jsonSchemaExamples: [['my-project']],
      }),
      Schema.Literal('*').annotate({ description: 'Check feature flags in all projects.' }),
    ]).annotate({ description: 'A list of projects to check for feature flags in.' }),
  ),
  context: SdkContextSchemaSchema,
}).annotate({ description: 'Data for the playground API to evaluate feature flags' })

export type PlaygroundRequestSchema = Schema.Schema.Type<typeof PlaygroundRequestSchemaSchema>

export const PlaygroundResponseSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    input: PlaygroundRequestSchemaSchema.annotate({
      description: 'The given input used to evaluate the features.',
    }),
    features: Schema.Array(PlaygroundFeatureSchemaSchema).annotate({
      description: 'The list of features that have been evaluated.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['input', 'features'].includes(key)),
    ),
  )
  .annotate({ description: 'The state of all features given the provided input.' })

export type PlaygroundResponseSchema = Schema.Schema.Type<typeof PlaygroundResponseSchemaSchema>

export const RoleSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The role id',
      jsonSchemaExamples: [9],
    }),
    type: Schema.String.annotate({
      description:
        'A role can either be a global root role (applies to all projects) or a project role',
      jsonSchemaExamples: ['root'],
    }),
    name: Schema.String.annotate({
      description: 'The name of the role',
      jsonSchemaExamples: ['Editor'],
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A more detailed description of the role and what use it's intended for",
        jsonSchemaExamples: [
          'Users with the editor role have access to most features in Unleash but can not manage users and roles in the global scope. Editors will be added as project owners when creating projects and get superuser rights within the context of these projects. Users with the editor role will also get access to most permissions on the default project by default.',
        ],
      }),
    ),
    project: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'What project the role belongs to',
        jsonSchemaExamples: ['default'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'type', 'name', 'description', 'project'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A role holds permissions to allow Unleash to decide what actions a role holder is allowed to perform',
  })

export type RoleSchema = Schema.Schema.Type<typeof RoleSchemaSchema>

export const ProfileSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    rootRole: RoleSchemaSchema,
    projects: Schema.Array(Schema.String).annotate({
      description: 'Which projects this user is a member of',
      jsonSchemaExamples: [['my-projectA', 'my-projectB']],
    }),
    groups: Schema.Array(GroupItemSchemaSchema).annotate({
      description: 'Experimental: Which groups this user is a member of',
      jsonSchemaExamples: [[]],
    }),
    subscriptions: Schema.Array(Schema.String).annotate({
      description: 'Which email subscriptions this user is subscribed to',
      jsonSchemaExamples: [['productivity-report']],
    }),
    features: Schema.Array(FeatureSchemaSchema).annotate({
      description: 'Deprecated, always returns empty array',
      jsonSchemaExamples: [[]],
    }),
    canChangePassword: Schema.Boolean.annotate({
      description: 'Whether the current user has a local password that can be changed.',
      jsonSchemaExamples: [true],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'rootRole',
          'projects',
          'groups',
          'subscriptions',
          'features',
          'canChangePassword',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'User profile overview' })

export type ProfileSchema = Schema.Schema.Type<typeof ProfileSchemaSchema>

export const ProjectActivitySchemaSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      date: Schema.String.annotate({
        description: 'Activity date',
        jsonSchemaExamples: ['2022-12-14'],
      }),
      count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Activity count',
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['date', 'count'].includes(key)),
    ),
  ),
).annotate({
  description:
    'An array of project activity information. Each item contains a date and the total number of activities for that date.',
})

export type ProjectActivitySchema = Schema.Schema.Type<typeof ProjectActivitySchemaSchema>

export const ProjectApplicationSdkSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'Name of the SDK package that the application is using.',
      jsonSchemaExamples: ['unleash-client-node'],
    }),
    versions: Schema.Array(Schema.String).annotate({
      description: 'The versions of the SDK that the application is using.',
      jsonSchemaExamples: [['4.1.1']],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'versions'].includes(key)),
    ),
  )
  .annotate({ description: 'A project application instance SDK.' })

export type ProjectApplicationSdkSchema = Schema.Schema.Type<
  typeof ProjectApplicationSdkSchemaSchema
>

export const ProjectApplicationSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description:
        'Name of the application that is using the SDK. This is the same as the appName in the SDK configuration.',
    }),
    environments: Schema.Array(Schema.String).annotate({
      description:
        'The environments that the application is using. This is the same as the environment in the SDK configuration.',
      jsonSchemaExamples: [['development', 'production']],
    }),
    instances: Schema.Array(Schema.String).annotate({
      description: 'The instances of the application that are using the SDK.',
      jsonSchemaExamples: [['prod-b4ca', 'prod-ac8a']],
    }),
    sdks: Schema.Array(ProjectApplicationSdkSchemaSchema).annotate({
      description: 'The SDKs that the application is using.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'environments', 'instances', 'sdks'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A project application instance.' })

export type ProjectApplicationSchema = Schema.Schema.Type<typeof ProjectApplicationSchemaSchema>

export const ProjectApplicationsSchemaSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of project applications.',
    jsonSchemaExamples: [50],
  }),
  applications: Schema.Array(ProjectApplicationSchemaSchema).annotate({
    description: 'All applications defined for a specific project.',
  }),
}).annotate({ description: 'A list of project applications' })

export type ProjectApplicationsSchema = Schema.Schema.Type<typeof ProjectApplicationsSchemaSchema>

export const ProjectDoraMetricsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    projectAverage: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The average time it takes a feature flag to be enabled in production. The measurement unit is days.',
      }),
    ),
    features: Schema.Array(DoraFeaturesSchemaSchema).annotate({
      description:
        'An array of objects containing feature flag name and timeToProduction values. The measurement unit of timeToProduction is days.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['projectAverage', 'features'].includes(key)),
    ),
  )
  .annotate({ description: 'A projects dora metrics' })

export type ProjectDoraMetricsSchema = Schema.Schema.Type<typeof ProjectDoraMetricsSchemaSchema>

export const ProjectFeatureEnvironmentSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of the environment',
      jsonSchemaExamples: ['my-dev-env'],
    }),
    type: Schema.String.annotate({
      description: 'The type of the environment',
      jsonSchemaExamples: ['development'],
    }),
    enabled: Schema.Boolean.annotate({
      description: '`true` if the feature is enabled for the environment, otherwise `false`.',
      jsonSchemaExamples: [true],
    }),
    sortOrder: Schema.Number.annotate({
      description: 'The sort order of the feature environment in the feature environments list',
      jsonSchemaExamples: [3],
    }),
    variantCount: Schema.Number.annotate({ description: 'The number of defined variants' }),
    lastSeenAt: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date when metrics where last collected for the feature environment',
      jsonSchemaExamples: ['2023-01-28T16:21:39.975Z'],
    }),
    hasStrategies: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the feature has any strategies defined.' }),
    ),
    hasEnabledStrategies: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the feature has any enabled strategies defined.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'type',
          'enabled',
          'sortOrder',
          'variantCount',
          'lastSeenAt',
          'hasStrategies',
          'hasEnabledStrategies',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A detailed description of the feature environment' })

export type ProjectFeatureEnvironmentSchema = Schema.Schema.Type<
  typeof ProjectFeatureEnvironmentSchemaSchema
>

export const ProjectFeatureSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'Unique feature name',
      jsonSchemaExamples: ['disable-comments'],
    }),
    type: Schema.String.annotate({
      description:
        'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
      jsonSchemaExamples: ['kill-switch'],
    }),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'Detailed description of the feature',
      jsonSchemaExamples: ['Controls disabling of the comments section in case of an incident'],
    }),
    stale: Schema.Boolean.annotate({
      description:
        '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
      jsonSchemaExamples: [false],
    }),
    favorite: Schema.Boolean.annotate({
      description: '`true` if the feature was favorited, otherwise `false`.',
      jsonSchemaExamples: [true],
    }),
    impressionData: Schema.Boolean.annotate({
      description:
        '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
      jsonSchemaExamples: [false],
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date the feature was created',
      jsonSchemaExamples: ['2023-01-28T15:21:39.975Z'],
    }),
    environments: Schema.Array(ProjectFeatureEnvironmentSchemaSchema).annotate({
      description: 'The list of environments where the feature can be used',
    }),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TagSchemaSchema)).annotate({
        description: 'The list of feature tags',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'type',
          'description',
          'stale',
          'favorite',
          'impressionData',
          'createdAt',
          'environments',
          'tags',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A project feature flag definition' })

export type ProjectFeatureSchema = Schema.Schema.Type<typeof ProjectFeatureSchemaSchema>

export const ProjectFeaturesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Number.check(Schema.isInt()).annotate({
      description: "The version of the feature's schema",
    }),
    features: Schema.Array(ProjectFeatureSchemaSchema).annotate({
      description: 'A list of features',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['version', 'features'].includes(key)),
    ),
  )
  .annotate({ description: 'A list of features in a project', jsonSchemaDeprecated: true })

export type ProjectFeaturesSchema = Schema.Schema.Type<typeof ProjectFeaturesSchemaSchema>

export const ProjectFlagCreatorsSchemaSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The user id.',
        jsonSchemaExamples: [50],
      }),
      name: Schema.String.annotate({
        description:
          "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
        jsonSchemaExamples: ['User'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  ),
).annotate({ description: 'A list of project flag creators' })

export type ProjectFlagCreatorsSchema = Schema.Schema.Type<typeof ProjectFlagCreatorsSchemaSchema>

export const ProjectInsightsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    stats: ProjectStatsSchemaSchema.annotate({ description: 'Project statistics' }),
    health: Schema.Struct({
      rating: Schema.Number.check(Schema.isInt()).annotate({
        description:
          "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
        jsonSchemaExamples: [95],
      }),
      activeCount: Schema.Number.annotate({
        description: 'The number of active feature flags.',
        jsonSchemaExamples: [12],
      }),
      potentiallyStaleCount: Schema.Number.annotate({
        description: 'The number of potentially stale feature flags.',
        jsonSchemaExamples: [5],
      }),
      staleCount: Schema.Number.annotate({
        description: 'The number of stale feature flags.',
        jsonSchemaExamples: [10],
      }),
    }).annotate({
      description: 'Use `technicalDebt` instead. Summary of the project health',
      jsonSchemaDeprecated: true,
    }),
    technicalDebt: Schema.Struct({
      rating: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ).annotate({
        description:
          "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
        jsonSchemaExamples: [25],
      }),
      activeCount: Schema.Number.annotate({
        description: 'The number of active feature flags.',
        jsonSchemaExamples: [12],
      }),
      potentiallyStaleCount: Schema.Number.annotate({
        description: 'The number of potentially stale feature flags.',
        jsonSchemaExamples: [5],
      }),
      staleCount: Schema.Number.annotate({
        description: 'The number of stale feature flags.',
        jsonSchemaExamples: [10],
      }),
    }).annotate({ description: 'Summary of the projects technical debt' }),
    leadTime: ProjectDoraMetricsSchemaSchema.annotate({ description: 'Lead time (DORA) metrics' }),
    featureTypeCounts: Schema.Array(FeatureTypeCountSchemaSchema).annotate({
      description: 'The number of features of each type',
    }),
    members: Schema.Struct({
      currentMembers: Schema.Number.annotate({
        description: 'The number of total project members',
        jsonSchemaExamples: [10],
      }),
      change: Schema.Number.annotate({
        description: 'The change in the number of project members compared to the previous month',
        jsonSchemaExamples: [10],
      }),
    }).annotate({ description: 'Active/inactive users summary' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['stats', 'health', 'technicalDebt', 'leadTime', 'featureTypeCounts', 'members'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({
    description:
      'A high-level overview of a project insights. It contains information such as project statistics, overall health, types of flags, members overview, change requests overview.',
  })

export type ProjectInsightsSchema = Schema.Schema.Type<typeof ProjectInsightsSchemaSchema>

export const ProjectLinkTemplateSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The title of the link.',
        jsonSchemaExamples: ['Code search'],
      }),
    ),
    urlTemplate: Schema.String.annotate({
      description:
        'The URL to use as a template. Can contain {{project}} or {{feature}} as placeholders.',
      jsonSchemaExamples: [
        'https://github.com/search?type=code&q=repo%3AUnleash%2F{{project}}+{{feature}}',
      ],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['title', 'urlTemplate'].includes(key)),
    ),
  )
  .annotate({
    description: 'A template for a link that can be automatically added to new feature flags.',
  })

export type ProjectLinkTemplateSchema = Schema.Schema.Type<typeof ProjectLinkTemplateSchemaSchema>

export const ProjectOverviewSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    stats: Schema.optionalKey(
      ProjectStatsSchemaSchema.annotate({ description: 'Project statistics' }),
    ),
    version: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The schema version used to describe the project overview',
      jsonSchemaExamples: [1],
    }),
    name: Schema.String.annotate({
      description: 'The name of this project',
      jsonSchemaExamples: ['dx-squad'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Additional information about the project',
        jsonSchemaExamples: ['DX squad feature release'],
      }),
    ),
    defaultStickiness: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        jsonSchemaExamples: ['userId'],
      }),
    ),
    mode: Schema.optionalKey(
      Schema.Literals(['open', 'protected', 'private']).annotate({
        description:
          "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
        jsonSchemaExamples: ['open'],
      }),
    ),
    featureLimit: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'A limit on the number of features allowed in the project. Null if no limit.',
        jsonSchemaExamples: [100],
      }),
    ),
    featureNaming: Schema.optionalKey(CreateFeatureNamingPatternSchemaSchema),
    linkTemplates: Schema.optionalKey(
      Schema.Array(ProjectLinkTemplateSchemaSchema).annotate({
        description:
          'A list of templates for links that will be automatically added to new feature flags.',
      }),
    ),
    members: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The number of members this project has',
        jsonSchemaExamples: [4],
      }),
    ),
    health: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Use `technicalDebt` instead.',
        jsonSchemaExamples: [50],
        jsonSchemaDeprecated: true,
      }),
    ),
    technicalDebt: Schema.optionalKey(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ).annotate({
        description:
          "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
        jsonSchemaExamples: [25],
      }),
    ),
    environments: Schema.optionalKey(
      Schema.Array(ProjectEnvironmentSchemaSchema).annotate({
        description: 'The environments that are enabled for this project',
        jsonSchemaExamples: [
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
    featureTypeCounts: Schema.optionalKey(
      Schema.Array(FeatureTypeCountSchemaSchema).annotate({
        description: 'The number of features of each type that are in this project',
      }),
    ),
    updatedAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the project was last updated.',
        jsonSchemaExamples: ['2023-02-10T08:36:35.262Z'],
      }),
    ),
    archivedAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the project was archived.',
        jsonSchemaExamples: ['2023-02-10T08:36:35.262Z'],
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the project was created.',
        jsonSchemaExamples: ['2023-02-10T08:36:35.262Z'],
      }),
    ),
    favorite: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '`true` if the project was favorited, otherwise `false`.',
        jsonSchemaExamples: [true],
      }),
    ),
    onboardingStatus: OnboardingStatusSchemaSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'stats',
          'version',
          'name',
          'description',
          'defaultStickiness',
          'mode',
          'featureLimit',
          'featureNaming',
          'linkTemplates',
          'members',
          'health',
          'technicalDebt',
          'environments',
          'featureTypeCounts',
          'updatedAt',
          'archivedAt',
          'createdAt',
          'favorite',
          'onboardingStatus',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A high-level overview of a project. It contains information such as project statistics, the name of the project, what members and what features it contains, etc.',
  })

export type ProjectOverviewSchema = Schema.Schema.Type<typeof ProjectOverviewSchemaSchema>

export const ProjectSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'The id of this project',
      jsonSchemaExamples: ['dx-squad'],
    }),
    name: Schema.String.annotate({
      description: 'The name of this project',
      jsonSchemaExamples: ['DX-Squad'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Additional information about the project',
        jsonSchemaExamples: ['DX squad feature release'],
        jsonSchemaDeprecated: true,
      }),
    ),
    health: Schema.optionalKey(
      Schema.Number.annotate({
        description: "An indicator of the project's health on a scale from 0 to 100",
        jsonSchemaExamples: [50],
        jsonSchemaDeprecated: true,
      }),
    ),
    technicalDebt: Schema.optionalKey(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ).annotate({
        description:
          "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
        jsonSchemaExamples: [25],
        jsonSchemaDeprecated: true,
      }),
    ),
    featureCount: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The number of features this project has',
        jsonSchemaExamples: [10],
      }),
    ),
    staleFeatureCount: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The number of stale features this project has',
        jsonSchemaExamples: [10],
        jsonSchemaDeprecated: true,
      }),
    ),
    potentiallyStaleFeatureCount: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The number of potentially stale features this project has',
        jsonSchemaExamples: [10],
        jsonSchemaDeprecated: true,
      }),
    ),
    memberCount: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The number of members this project has',
        jsonSchemaExamples: [4],
      }),
    ),
    cleanupCount: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The number of features in this project that have completed their lifecycle and are ready for cleanup',
        jsonSchemaExamples: [3],
      }),
    ),
    onboardingStatus: Schema.optionalKey(OnboardingStatusSchemaSchema),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When this project was created.',
        jsonSchemaExamples: ['2023-07-27T12:12:28Z'],
      }),
    ),
    updatedAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When this project was last updated.',
        jsonSchemaExamples: ['2023-07-28T12:12:28Z'],
        jsonSchemaDeprecated: true,
      }),
    ),
    lastUpdatedAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When this project was last updated.',
        jsonSchemaExamples: ['2023-07-28T12:12:28Z'],
      }),
    ),
    archivedAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When this project was archived.',
        jsonSchemaExamples: ['2023-07-28T12:12:28Z'],
      }),
    ),
    favorite: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: '`true` if the project was favorited, otherwise `false`.',
        jsonSchemaExamples: [true],
      }),
    ),
    mode: Schema.optionalKey(
      Schema.Literals(['open', 'protected', 'private']).annotate({
        description:
          "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
        jsonSchemaExamples: ['open'],
      }),
    ),
    defaultStickiness: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        jsonSchemaExamples: ['userId'],
        jsonSchemaDeprecated: true,
      }),
    ),
    avgTimeToProduction: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
        jsonSchemaExamples: [10],
        jsonSchemaDeprecated: true,
      }),
    ),
    lastReportedFlagUsage: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Across all flags in your project this is the last time usage metrics where reported from connected applications.',
        jsonSchemaExamples: ['2023-07-28T12:12:28Z'],
      }),
    ),
    owners: Schema.optionalKey(
      Schema.Union([
        Schema.Array(
          Schema.Union([
            Schema.Struct({
              ownerType: Schema.Literal('user'),
              name: Schema.String.annotate({ jsonSchemaExamples: ['User Name'] }),
              imageUrl: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['https://example.com/image.jpg'],
                }),
              ),
              email: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['user@example.com'] }),
              ),
            }),
            Schema.Struct({
              ownerType: Schema.Literal('group'),
              name: Schema.String.annotate({ jsonSchemaExamples: ['Group Name'] }),
            }),
          ]),
        ).check(Schema.isMinLength(1)),
        Schema.Array(Schema.Struct({ ownerType: Schema.Literal('system') })).check(
          Schema.isBetweenLength(1, 1),
        ),
      ]).annotate({
        description:
          'The users and/or groups that have the "owner" role in this project. If no such users or groups exist, the list will contain the "system" owner instead.',
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'description',
          'health',
          'technicalDebt',
          'featureCount',
          'staleFeatureCount',
          'potentiallyStaleFeatureCount',
          'memberCount',
          'cleanupCount',
          'onboardingStatus',
          'createdAt',
          'updatedAt',
          'lastUpdatedAt',
          'archivedAt',
          'favorite',
          'mode',
          'defaultStickiness',
          'avgTimeToProduction',
          'lastReportedFlagUsage',
          'owners',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A definition of the project used for projects listing purposes' })

export type ProjectSchema = Schema.Schema.Type<typeof ProjectSchemaSchema>

export const ProjectStatusSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    activityCountByDate: ProjectActivitySchemaSchema.annotate({
      description:
        'Array of activity records with date and count, representing the project’s daily activity statistics.',
    }),
    health: Schema.StructWithRest(
      Schema.Struct({
        current: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            "The project's current health score, based on the ratio of healthy flags to stale and potentially stale flags.",
          jsonSchemaExamples: [100],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['current'].includes(key))),
      )
      .annotate({ description: "Information about the project's health rating" }),
    technicalDebt: Schema.StructWithRest(
      Schema.Struct({
        current: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(100),
        ).annotate({
          description:
            "The project's current health score, based on the ratio of healthy flags to stale and potentially stale flags.",
          jsonSchemaExamples: [100],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['current'].includes(key))),
      )
      .annotate({ description: "Information about the project's health rating" }),
    resources: Schema.StructWithRest(
      Schema.Struct({
        apiTokens: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description: 'The number of API tokens created specifically for this project.',
        }),
        members: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            'The number of users who have been granted roles in this project. Does not include users who have access via groups.',
        }),
        segments: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description: 'The number of segments that are scoped to this project.',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['apiTokens', 'members', 'segments'].includes(key)),
        ),
      )
      .annotate({ description: 'Key resources within the project' }),
    staleFlags: Schema.StructWithRest(
      Schema.Struct({
        total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            'The total number of flags in this project that are stale or potentially stale.',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) => Object.keys(input).every((key) => ['total'].includes(key))),
      )
      .annotate({
        description: 'Information on stale and potentially stale flags in this project.',
      }),
    lifecycleSummary: Schema.StructWithRest(
      Schema.Struct({
        initial: Schema.StructWithRest(
          Schema.Struct({
            averageDays: Schema.NullOr(Schema.Number).annotate({
              description:
                "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
              jsonSchemaExamples: [5],
            }),
            currentFlags: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of feature flags currently in a stage in this project.',
              jsonSchemaExamples: [10],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['averageDays', 'currentFlags'].includes(key)),
            ),
          )
          .annotate({
            description: 'Statistics on feature flags in a given stage in this project.',
          }),
        preLive: Schema.StructWithRest(
          Schema.Struct({
            averageDays: Schema.NullOr(Schema.Number).annotate({
              description:
                "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
              jsonSchemaExamples: [5],
            }),
            currentFlags: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of feature flags currently in a stage in this project.',
              jsonSchemaExamples: [10],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['averageDays', 'currentFlags'].includes(key)),
            ),
          )
          .annotate({
            description: 'Statistics on feature flags in a given stage in this project.',
          }),
        live: Schema.StructWithRest(
          Schema.Struct({
            averageDays: Schema.NullOr(Schema.Number).annotate({
              description:
                "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
              jsonSchemaExamples: [5],
            }),
            currentFlags: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of feature flags currently in a stage in this project.',
              jsonSchemaExamples: [10],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['averageDays', 'currentFlags'].includes(key)),
            ),
          )
          .annotate({
            description: 'Statistics on feature flags in a given stage in this project.',
          }),
        completed: Schema.StructWithRest(
          Schema.Struct({
            averageDays: Schema.NullOr(Schema.Number).annotate({
              description:
                "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
              jsonSchemaExamples: [5],
            }),
            currentFlags: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of feature flags currently in a stage in this project.',
              jsonSchemaExamples: [10],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['averageDays', 'currentFlags'].includes(key)),
            ),
          )
          .annotate({
            description: 'Statistics on feature flags in a given stage in this project.',
          }),
        archived: Schema.StructWithRest(
          Schema.Struct({
            currentFlags: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of archived feature flags in this project. If a flag is deleted permanently, it will no longer be counted as part of this statistic.',
              jsonSchemaExamples: [10],
            }),
            last30Days: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The number of flags in this project that have been changed over the last 30 days.',
              jsonSchemaExamples: [5],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['currentFlags', 'last30Days'].includes(key)),
            ),
          )
          .annotate({ description: 'Information on archived flags in this project.' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['initial', 'preLive', 'live', 'completed', 'archived'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'Feature flag lifecycle statistics for this project.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'activityCountByDate',
          'health',
          'technicalDebt',
          'resources',
          'staleFlags',
          'lifecycleSummary',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Schema representing the overall status of a project, including an array of activity records. Each record in the activity array contains a date and a count, providing a snapshot of the project’s activity level over time.',
  })

export type ProjectStatusSchema = Schema.Schema.Type<typeof ProjectStatusSchemaSchema>

export const ProjectsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The schema version used to represent the project data.',
      jsonSchemaExamples: [1],
    }),
    projects: Schema.Array(ProjectSchemaSchema).annotate({
      description: 'A list of projects in the Unleash instance',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['version', 'projects'].includes(key)),
    ),
  )
  .annotate({ description: 'An overview of all the projects in the Unleash instance' })

export type ProjectsSchema = Schema.Schema.Type<typeof ProjectsSchemaSchema>

export const PublicSignupTokenCreateSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({ description: "The token's name." }),
    expiresAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The token's expiration date." }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'expiresAt'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Used for creating a [public invite link](https://docs.getunleash.io/concepts/public-signup#public-sign-up-tokens)',
  })

export type PublicSignupTokenCreateSchema = Schema.Schema.Type<
  typeof PublicSignupTokenCreateSchemaSchema
>

export const PublicSignupTokenSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    secret: Schema.String.annotate({
      description:
        'The actual value of the token. This is the part that is used by Unleash to create an invite link',
      jsonSchemaExamples: ['a3c84b25409ea8ca1782ef17f94a42fc'],
    }),
    url: Schema.NullOr(Schema.String).annotate({
      description:
        'The public signup link for the token. Users who follow this link will be taken to a signup page where they can create an Unleash user.',
      jsonSchemaExamples: [
        'https://sandbox.getunleash.io/enterprise/new-user?invite=a3c84b25409ea8ca1782ef17f94a42fc',
      ],
    }),
    name: Schema.String.annotate({
      description: "The token's name. Only for displaying in the UI",
      jsonSchemaExamples: ['Invite public viewers'],
    }),
    enabled: Schema.Boolean.annotate({
      description:
        'Whether the token is active. This property will always be `false` for a token that has expired.',
      jsonSchemaExamples: [true],
    }),
    expiresAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The time when the token will expire.',
      jsonSchemaExamples: ['2023-04-12T11:13:31.960Z'],
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the token was created.',
      jsonSchemaExamples: ['2023-04-12T11:13:31.960Z'],
    }),
    createdBy: Schema.NullOr(Schema.String).annotate({
      description: "The creator's email or username",
      jsonSchemaExamples: ['someone@example.com'],
    }),
    users: Schema.optionalKey(
      Schema.NullOr(Schema.Array(UserSchemaSchema)).annotate({
        description: 'Array of users that have signed up using the token.',
      }),
    ),
    role: RoleSchemaSchema.annotate({
      description: 'Users who sign up using this token will be given this role.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'secret',
          'url',
          'name',
          'enabled',
          'expiresAt',
          'createdAt',
          'createdBy',
          'users',
          'role',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Used for transporting a [public invite link](https://docs.getunleash.io/concepts/public-signup#public-sign-up-tokens)',
  })

export type PublicSignupTokenSchema = Schema.Schema.Type<typeof PublicSignupTokenSchemaSchema>

export const PublicSignupTokenUpdateSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    expiresAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: "The token's expiration date.",
        jsonSchemaExamples: ['2023-04-11T15:46:56Z'],
      }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the token is active or not.',
        jsonSchemaExamples: [true],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['expiresAt', 'enabled'].includes(key)),
    ),
  )
  .annotate({
    description:
      "Used by Unleash for updating a token's expiration date or, when deleting the invite link, it's status",
  })

export type PublicSignupTokenUpdateSchema = Schema.Schema.Type<
  typeof PublicSignupTokenUpdateSchemaSchema
>

export const PublicSignupTokensSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    tokens: Schema.Array(PublicSignupTokenSchemaSchema).annotate({
      description: 'An array of all the public signup tokens',
      jsonSchemaExamples: [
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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['tokens'].includes(key))))
  .annotate({ description: 'A wrapper object containing all the public signup tokens' })

export type PublicSignupTokensSchema = Schema.Schema.Type<typeof PublicSignupTokensSchemaSchema>

export const PushVariantsSchemaSchema = Schema.Struct({
  variants: Schema.optionalKey(
    Schema.Array(VariantSchemaSchema).annotate({
      description: 'The variants to write to the provided environments',
    }),
  ),
  environments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The enviromnents to write the provided variants to',
    }),
  ),
}).annotate({ description: 'Data used when copying variants into a new environment.' })

export type PushVariantsSchema = Schema.Schema.Type<typeof PushVariantsSchemaSchema>

export const ReadyCheckSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    health: Schema.Literal('GOOD').annotate({
      description:
        'The readiness state this Unleash instance is in. GOOD if the server is up and running. If the server is unhealthy you will get an unsuccessful http response.',
      jsonSchemaExamples: ['GOOD'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['health'].includes(key))))
  .annotate({
    description:
      'Used by service orchestrators to decide whether this Unleash instance should be considered ready to serve requests.',
  })

export type ReadyCheckSchema = Schema.Schema.Type<typeof ReadyCheckSchemaSchema>

export const RecordUiErrorSchemaSchema = Schema.Struct({
  errorMessage: Schema.String.annotate({ description: 'The error message' }),
  errorStack: Schema.optionalKey(
    Schema.String.annotate({ description: 'The stack trace of the error' }),
  ),
}).annotate({ description: 'An object representing an error from the UI' })

export type RecordUiErrorSchema = Schema.Schema.Type<typeof RecordUiErrorSchemaSchema>

export const ReleasePlanTemplateIdSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    templateId: Schema.String.annotate({
      description: "The release plan template's ID. Release template IDs are ulids.",
      jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['templateId'].includes(key))),
  )
  .annotate({
    description:
      'Schema for creating a release plan for a feature flag environment by copying and applying the configuration from a release plan template.',
  })

export type ReleasePlanTemplateIdSchema = Schema.Schema.Type<
  typeof ReleasePlanTemplateIdSchemaSchema
>

export const ReleasePlanTemplateSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: "The release plan/template's ID. Release template IDs are ulids.",
      jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
    }),
    discriminator: Schema.Literal('template').annotate({
      description: 'A field to distinguish between release plans and release templates.',
      jsonSchemaExamples: ['template'],
    }),
    name: Schema.String.annotate({
      description: 'The name of the release template.',
      jsonSchemaExamples: ['My release plan'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A description of the release template.',
        jsonSchemaExamples: ['This is my release plan'],
      }),
    ),
    project: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The project this release template belongs to. `null` for global release templates available in all projects.',
        jsonSchemaExamples: ['my-project'],
      }),
    ),
    createdByUserId: Schema.Number.annotate({
      description: 'Release template: The ID of the user who created this template.',
      jsonSchemaExamples: [53],
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time that the release template was created.',
      jsonSchemaExamples: ['2022-01-01T00:00:00Z'],
    }),
    milestones: Schema.optionalKey(
      Schema.Array(ReleasePlanMilestoneSchemaSchema).annotate({
        description: 'A list of the milestones in this release template.',
      }),
    ),
    archivedAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date and time that the release template was archived.',
        jsonSchemaExamples: ['2022-01-01T00:00:00Z'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'discriminator',
          'name',
          'description',
          'project',
          'createdByUserId',
          'createdAt',
          'milestones',
          'archivedAt',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Schema representing the creation of a release template.' })

export type ReleasePlanTemplateSchema = Schema.Schema.Type<typeof ReleasePlanTemplateSchemaSchema>

export const ReleasePlanTemplatesSchemaSchema = Schema.Array(
  ReleasePlanTemplateSchemaSchema,
).annotate({ description: 'A collection of release plan templates' })

export type ReleasePlanTemplatesSchema = Schema.Schema.Type<typeof ReleasePlanTemplatesSchemaSchema>

export const ReleasePlansSchemaSchema = Schema.Array(ReleasePlanSchemaSchema).annotate({
  description: 'A collection of release plans',
})

export type ReleasePlansSchema = Schema.Schema.Type<typeof ReleasePlansSchemaSchema>

export const RenameTagSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.String.check(Schema.isPattern(/^\s*\S.{0,48}\S\s*$/)).annotate({
      description:
        'The new value of the tag. The value must be between 2 and 50 characters long. If the value already exists for the same tag type, the two tags are merged. Leading and trailing whitespace is ignored and will be trimmed before saving the tag value.',
      jsonSchemaExamples: ['a-new-tag-value'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['value'].includes(key))))
  .annotate({
    description:
      'The new value for an existing [tag](https://docs.getunleash.io/concepts/feature-flags#tags)',
  })

export type RenameTagSchema = Schema.Schema.Type<typeof RenameTagSchemaSchema>

export const RequestsPerSecondSchemaSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['success', 'failure']).annotate({
      description: 'Whether the query against prometheus succeeded or failed',
      jsonSchemaExamples: ['success'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.Struct({
      resultType: Schema.optionalKey(
        Schema.Literals(['matrix', 'vector', 'scalar', 'string']).annotate({
          description: 'Prometheus compatible result type.',
          jsonSchemaExamples: ['vector'],
        }),
      ),
      result: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            metric: Schema.optionalKey(
              Schema.Struct({
                appName: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of the application this metric relates to',
                    jsonSchemaExamples: ['mySdk'],
                  }),
                ),
                endpoint: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Which endpoint has been accessed',
                    jsonSchemaExamples: ['/api/frontend'],
                  }),
                ),
              }).annotate({ description: 'A key value set representing the metric' }),
            ),
            values: Schema.optionalKey(
              Schema.Array(
                Schema.Array(
                  Schema.Union([
                    Schema.String.annotate({
                      description: 'An identifier for the line in the graph',
                    }),
                    Schema.Number.annotate({
                      description: 'The number of requests at this point in time',
                    }),
                  ]),
                ).annotate({
                  description:
                    'Either the x axis represented as a number or the y axis represented as a string',
                }),
              ).annotate({
                description:
                  'An array of arrays. Each element of the array is an array of size 2 consisting of the 2 axis for the graph: in position zero the x axis represented as a number and position one the y axis represented as string',
              }),
            ),
          }).annotate({
            description: 'A representation of a single metric to build a line in a graph',
          }),
        ).annotate({
          description:
            'An array of values per metric. Each one represents a line in the graph labeled by its metric name',
        }),
      ),
    }).annotate({ description: 'The query result from prometheus' }),
  ),
}).annotate({
  description: 'Statistics for usage of Unleash, formatted so it can easily be used in a graph',
})

export type RequestsPerSecondSchema = Schema.Schema.Type<typeof RequestsPerSecondSchemaSchema>

export const RequestsPerSecondSegmentedSchemaSchema = Schema.Struct({
  clientMetrics: Schema.optionalKey(RequestsPerSecondSchemaSchema),
  adminMetrics: Schema.optionalKey(RequestsPerSecondSchemaSchema),
}).annotate({ description: 'Get usage metrics separated by client and admin paths' })

export type RequestsPerSecondSegmentedSchema = Schema.Schema.Type<
  typeof RequestsPerSecondSegmentedSchemaSchema
>

export const ResetPasswordSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    resetPasswordUrl: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
    ).annotate({
      description: 'A URL pointing to a location where the user can reset their password',
      jsonSchemaExamples: ['https://unleash.reset.com'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['resetPasswordUrl'].includes(key)),
    ),
  )
  .annotate({ description: 'Data used to provide users a way to reset their passwords.' })

export type ResetPasswordSchema = Schema.Schema.Type<typeof ResetPasswordSchemaSchema>

export const ResourceLimitsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    segmentValues: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of values per segment allowed.',
      jsonSchemaExamples: [10],
    }),
    strategySegments: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of strategy segments allowed.',
      jsonSchemaExamples: [10],
    }),
    actionSetActions: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of actions per action set allowed.',
      jsonSchemaExamples: [10],
    }),
    actionSetsPerProject: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of action set definitions per project allowed.',
      jsonSchemaExamples: [10],
    }),
    actionSetFilters: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of filters per action set allowed.',
      jsonSchemaExamples: [10],
    }),
    actionSetFilterValues: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of filter values inside an action set allowed.',
      jsonSchemaExamples: [10],
    }),
    signalEndpoints: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of signal endpoints allowed.',
      jsonSchemaExamples: [10],
    }),
    signalTokensPerEndpoint: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of signal tokens per endpoint allowed.',
      jsonSchemaExamples: [10],
    }),
    featureEnvironmentStrategies: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of feature environment strategies allowed.',
      jsonSchemaExamples: [30],
    }),
    constraintValues: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of values for a single constraint.',
      jsonSchemaExamples: [250],
    }),
    constraints: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of constraints in a single strategy.',
      jsonSchemaExamples: [30],
    }),
    environments: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The maximum number of environments allowed.',
      jsonSchemaExamples: [50],
    }),
    apiTokens: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'The maximum number of SDK and admin API tokens you can have at the same time. This limit applies only to backend and frontend SDK tokens and to admin tokens. Personal access tokens are not subject to this limit. The limit applies to the total number of tokens across all projects in your organization.',
      jsonSchemaExamples: [2000],
    }),
    projects: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The maximum number of projects allowed.',
      jsonSchemaExamples: [500],
    }),
    segments: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of segments allowed.',
      jsonSchemaExamples: [300],
    }),
    featureFlags: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'The maximum number of feature flags you can have at the same time. Archived flags do not count towards this limit.',
      jsonSchemaExamples: [5000],
    }),
    releaseTemplates: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The maximum number of release templates allowed.',
      jsonSchemaExamples: [5],
    }),
    readOnlyUsers: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The maximum number of read-only users allowed.',
        jsonSchemaExamples: [50],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'segmentValues',
          'strategySegments',
          'actionSetActions',
          'actionSetsPerProject',
          'actionSetFilters',
          'actionSetFilterValues',
          'signalEndpoints',
          'signalTokensPerEndpoint',
          'featureEnvironmentStrategies',
          'constraintValues',
          'constraints',
          'environments',
          'apiTokens',
          'projects',
          'segments',
          'featureFlags',
          'releaseTemplates',
          'readOnlyUsers',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A map of resource names and their limits.' })

export type ResourceLimitsSchema = Schema.Schema.Type<typeof ResourceLimitsSchemaSchema>

export const RolesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The version of the role schema used',
      jsonSchemaExamples: [1],
    }),
    roles: Schema.Array(RoleSchemaSchema).annotate({ description: 'A list of roles' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['version', 'roles'].includes(key)),
    ),
  )
  .annotate({ description: 'A list of roles' })

export type RolesSchema = Schema.Schema.Type<typeof RolesSchemaSchema>

export const SearchFeaturesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    features: Schema.Array(FeatureSearchResponseSchemaSchema).annotate({
      description: 'The full list of features in this project matching search and filter criteria.',
    }),
    total: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Total count of the features matching search and filter criteria',
        jsonSchemaExamples: [10],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['features', 'total'].includes(key)),
    ),
  )
  .annotate({ description: 'A list of features matching search and filter criteria.' })

export type SearchFeaturesSchema = Schema.Schema.Type<typeof SearchFeaturesSchemaSchema>

export const SegmentSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.annotate({ description: "The segment's id." }),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the segment.',
        jsonSchemaExamples: ['segment A'],
      }),
    ),
    constraints: Schema.Array(ConstraintSchemaSchema).annotate({
      description: 'List of constraints that determine which users are part of the segment',
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The description of the segment.',
        jsonSchemaExamples: ['Segment A description'],
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The time the segment was created as a RFC 3339-conformant timestamp.',
        jsonSchemaExamples: ['2023-07-05T12:56:00.000Z'],
      }),
    ),
    createdBy: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Which user created this segment',
        jsonSchemaExamples: ['johndoe'],
      }),
    ),
    project: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The project the segment relates to, if applicable.',
        jsonSchemaExamples: ['default'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'constraints', 'description', 'createdAt', 'createdBy', 'project'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'Represents a segment of users defined by a set of constraints.' })

export type SegmentSchema = Schema.Schema.Type<typeof SegmentSchemaSchema>

export const SegmentStrategiesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    strategies: Schema.Array(
      Schema.Struct({
        id: Schema.String.annotate({
          description: 'The ID of the strategy',
          jsonSchemaExamples: ['e465c813-cffb-4232-b184-82b1d6fe9d3d'],
        }),
        featureName: Schema.String.annotate({
          description: 'The name of the feature flag that this strategy belongs to.',
          jsonSchemaExamples: ['new-signup-flow'],
        }),
        projectId: Schema.String.annotate({
          description: 'The ID of the project that the strategy belongs to.',
          jsonSchemaExamples: ['red-vista'],
        }),
        environment: Schema.String.annotate({
          description: 'The ID of the environment that the strategy belongs to.',
          jsonSchemaExamples: ['development'],
        }),
        strategyName: Schema.String.annotate({
          description: "The name of the strategy's type.",
          jsonSchemaExamples: ['flexibleRollout'],
        }),
      }),
    ).annotate({ description: 'The list of strategies' }),
    changeRequestStrategies: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the strategy. Not present on new strategies that haven't been added to the feature flag yet.",
              jsonSchemaExamples: ['e465c813-cffb-4232-b184-82b1d6fe9d3d'],
            }),
          ),
          featureName: Schema.String.annotate({
            description: 'The name of the feature flag that this strategy belongs to.',
            jsonSchemaExamples: ['new-signup-flow'],
          }),
          projectId: Schema.String.annotate({
            description: 'The ID of the project that the strategy belongs to.',
            jsonSchemaExamples: ['red-vista'],
          }),
          environment: Schema.String.annotate({
            description: 'The ID of the environment that the strategy belongs to.',
            jsonSchemaExamples: ['development'],
          }),
          strategyName: Schema.String.annotate({
            description: "The name of the strategy's type.",
            jsonSchemaExamples: ['flexibleRollout'],
          }),
        }),
      ).annotate({
        description: 'A list of strategies that use this segment in active change requests.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['strategies', 'changeRequestStrategies'].includes(key)),
    ),
  )
  .annotate({ description: 'A collection of strategies belonging to a specified segment.' })

export type SegmentStrategiesSchema = Schema.Schema.Type<typeof SegmentStrategiesSchemaSchema>

export const SegmentsSchemaSchema = Schema.Struct({
  segments: Schema.optionalKey(
    Schema.Array(AdminSegmentSchemaSchema).annotate({ description: 'A list of segments' }),
  ),
}).annotate({
  description: 'Data containing a list of [segments](https://docs.getunleash.io/concepts/segments)',
})

export type SegmentsSchema = Schema.Schema.Type<typeof SegmentsSchemaSchema>

export const SessionKeepAliveSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    expiresInMs: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'Milliseconds until the session ends, whichever of the idle window and the maximum age runs out first. Reporting activity moves the idle one; nothing moves the maximum age, which is counted down whether or not an idle window is configured.',
        jsonSchemaExamples: [900000],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['expiresInMs'].includes(key))),
  )
  .annotate({
    description:
      'What is left of the calling session, as a duration rather than a point in time, so that a wrong clock on the caller cannot matter.',
  })

export type SessionKeepAliveSchema = Schema.Schema.Type<typeof SessionKeepAliveSchemaSchema>

export const SetCorsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    frontendApiOrigins: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The list of origins that the front-end API should accept requests from.',
        jsonSchemaExamples: [['*']],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['frontendApiOrigins'].includes(key)),
    ),
  )
  .annotate({ description: 'Unleash CORS configuration.' })

export type SetCorsSchema = Schema.Schema.Type<typeof SetCorsSchemaSchema>

export const SetStrategySortOrderSchemaSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The ID of the strategy',
        jsonSchemaExamples: ['9c40958a-daac-400e-98fb-3bb438567008'],
      }),
      sortOrder: Schema.Number.annotate({
        description: 'The new sort order of the strategy',
        jsonSchemaExamples: [1],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['id', 'sortOrder'].includes(key)),
      ),
    )
    .annotate({ description: 'A strategy with its new sort order' }),
).annotate({ description: 'An array of strategies with their new sort order' })

export type SetStrategySortOrderSchema = Schema.Schema.Type<typeof SetStrategySortOrderSchemaSchema>

export const SignupDataSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    shouldSetPassword: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user should set a password as part of the signup process.',
        jsonSchemaExamples: [false],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The user's name.",
        jsonSchemaExamples: ['Mark Scout'],
      }),
    ),
    companyRole: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The role of the user within the company.',
        jsonSchemaExamples: ['Developer'],
      }),
    ),
    companyName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the company.',
        jsonSchemaExamples: ['Lumon Industries'],
      }),
    ),
    companyIsNA: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the company is based in North America.',
        jsonSchemaExamples: [true],
      }),
    ),
    productUpdatesEmailConsent: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user has consented to receive product update emails.',
        jsonSchemaExamples: [true],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'shouldSetPassword',
          'name',
          'companyRole',
          'companyName',
          'companyIsNA',
          'productUpdatesEmailConsent',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An object describing the user and company signup data.' })

export type SignupDataSchema = Schema.Schema.Type<typeof SignupDataSchemaSchema>

export const SortOrderSchemaSchema = Schema.Record(
  Schema.String,
  Schema.Number.check(Schema.isInt()).annotate({
    description: 'Sort order for the object whose ID is the key used for this property.',
    jsonSchemaExamples: [6],
  }),
).annotate({ description: 'A map of object IDs and their corresponding sort orders.' })

export type SortOrderSchema = Schema.Schema.Type<typeof SortOrderSchemaSchema>

export const SplashRequestSchemaSchema = Schema.Struct({
  userId: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The ID of the user that was shown the splash screen.',
    jsonSchemaExamples: [1],
  }),
  splashId: Schema.String.annotate({
    description: 'The ID of the splash screen that was shown.',
    jsonSchemaExamples: ['new-splash-screen'],
  }),
}).annotate({ description: 'Data related to a user having seen a splash screen.' })

export type SplashRequestSchema = Schema.Schema.Type<typeof SplashRequestSchemaSchema>

export const SplashResponseSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    userId: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the user that was shown the splash screen.',
      jsonSchemaExamples: [1],
    }),
    splashId: Schema.String.annotate({
      description: 'The ID of the splash screen that was shown.',
      jsonSchemaExamples: ['new-splash-screen'],
    }),
    seen: Schema.Boolean.annotate({
      description: 'Indicates whether the user has seen the splash screen or not.',
      jsonSchemaExamples: [true],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['userId', 'splashId', 'seen'].includes(key)),
    ),
  )
  .annotate({ description: 'Data related to a user having seen a splash screen.' })

export type SplashResponseSchema = Schema.Schema.Type<typeof SplashResponseSchemaSchema>

export const StrategySchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'An optional title for the strategy',
        jsonSchemaExamples: ['GradualRollout - Prod25'],
      }),
    ),
    name: Schema.String.annotate({
      description: 'The name (type) of the strategy',
      jsonSchemaExamples: ['flexibleRollout'],
    }),
    displayName: Schema.NullOr(Schema.String).annotate({
      description: 'A human friendly name for the strategy',
      jsonSchemaExamples: ['Gradual Rollout'],
    }),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'A short description of the strategy',
      jsonSchemaExamples: ['Gradual rollout to logged in users'],
    }),
    editable: Schema.Boolean.annotate({
      description:
        'Whether the strategy can be edited or not. Strategies bundled with Unleash cannot be edited.',
      jsonSchemaExamples: [true],
    }),
    deprecated: Schema.Boolean.annotate({ description: '', jsonSchemaExamples: [true] }),
    parameters: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['percentage'] })),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['percentage'] })),
          description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Gradual rollout to logged in users'] }),
          ),
          required: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['name', 'type', 'description', 'required'].includes(key),
          ),
        ),
      ),
    ).annotate({ description: 'A list of relevant parameters for each strategy' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'title',
          'name',
          'displayName',
          'description',
          'editable',
          'deprecated',
          'parameters',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The [activation strategy](https://docs.getunleash.io/concepts/activation-strategies) schema',
  })

export type StrategySchema = Schema.Schema.Type<typeof StrategySchemaSchema>

export const StrategiesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Literal(1).annotate({
      description: 'Version of the strategies schema',
      jsonSchemaExamples: [1],
    }),
    strategies: Schema.Array(StrategySchemaSchema).annotate({ description: 'List of strategies' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['version', 'strategies'].includes(key)),
    ),
  )
  .annotate({ description: 'List of strategies' })

export type StrategiesSchema = Schema.Schema.Type<typeof StrategiesSchemaSchema>

export const SubmitSignupDataSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: "The user's name.",
        jsonSchemaExamples: ['Mark Scout'],
      }),
    ),
    companyRole: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The role of the user within the company.',
        jsonSchemaExamples: ['Developer'],
      }),
    ),
    companyName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the company.',
        jsonSchemaExamples: ['Lumon Industries'],
      }),
    ),
    companyIsNA: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the company is based in North America.',
        jsonSchemaExamples: [true],
      }),
    ),
    productUpdatesEmailConsent: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the user has consented to receive product update emails.',
        jsonSchemaExamples: [true],
      }),
    ),
    hearAboutUs: Schema.optionalKey(
      Schema.String.annotate({
        description: 'How the user heard about Unleash.',
        jsonSchemaExamples: ['Search Engine (Google, Bing, etc.)'],
      }),
    ),
    password: Schema.optionalKey(
      Schema.String.annotate({
        description: "The user's new password.",
        jsonSchemaExamples: ['k!5As3HquUrQ'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'companyRole',
          'companyName',
          'companyIsNA',
          'productUpdatesEmailConsent',
          'hearAboutUs',
          'password',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An object describing the user and company signup data submission.' })

export type SubmitSignupDataSchema = Schema.Schema.Type<typeof SubmitSignupDataSchemaSchema>

export const TagTypeWithUsageSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of the tag type.',
      jsonSchemaExamples: ['color'],
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description of the tag type.',
        jsonSchemaExamples: ['A tag type for describing the color of a tag.'],
      }),
    ),
    icon: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The icon of the tag type.',
        jsonSchemaExamples: ['not-really-used'],
      }),
    ),
    color: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/))).annotate({
        description: 'The hexadecimal color code for the tag type.',
        jsonSchemaExamples: ['#FFFFFF'],
      }),
    ),
    valueCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The number of values of this tag type.',
        jsonSchemaExamples: [12],
      }),
    ),
    usedInProjects: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'The number of projects with at least one flag, active or archived, tagged with this tag type.',
        jsonSchemaExamples: [4],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'description', 'icon', 'color', 'valueCount', 'usedInProjects'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A tag type with how widely it is used.' })

export type TagTypeWithUsageSchema = Schema.Schema.Type<typeof TagTypeWithUsageSchemaSchema>

export const TagTypesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The version of the schema used to model the tag types.',
      jsonSchemaExamples: [1],
    }),
    tagTypes: Schema.Array(TagTypeWithUsageSchemaSchema).annotate({
      description: 'The list of tag types.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['version', 'tagTypes'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A list of tag types with a version number representing the schema used to model the tag types.',
  })

export type TagTypesSchema = Schema.Schema.Type<typeof TagTypesSchemaSchema>

export const TagValuesUsageSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The maximum number of values in this page.',
      jsonSchemaExamples: [50],
    }),
    offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The number of values skipped before this page.',
      jsonSchemaExamples: [0],
    }),
    total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The number of values of this tag type.',
      jsonSchemaExamples: [12],
    }),
    tagValues: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          value: Schema.String.annotate({
            description: 'The tag value.',
            jsonSchemaExamples: ['payments'],
          }),
          usedInActiveFeatures: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({
            description:
              'The number of active flags with this tag, in projects the user can access.',
            jsonSchemaExamples: [3],
          }),
          usedInArchivedFeatures: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
          ).annotate({
            description:
              'The number of archived flags with this tag, in projects the user can access.',
            jsonSchemaExamples: [1],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['value', 'usedInActiveFeatures', 'usedInArchivedFeatures'].includes(key),
          ),
        ),
      ),
    ).annotate({ description: 'The tag values in this page, sorted by value.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['limit', 'offset', 'total', 'tagValues'].includes(key)),
    ),
  )
  .annotate({
    description: 'A page of the values of a tag type, with how many flags use each value.',
  })

export type TagValuesUsageSchema = Schema.Schema.Type<typeof TagValuesUsageSchemaSchema>

export const TagWithVersionSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The version of the schema used to model the tag.',
      jsonSchemaExamples: [1],
    }),
    tag: TagSchemaSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['version', 'tag'].includes(key)),
    ),
  )
  .annotate({
    description: 'A tag with a version number representing the schema used to model the tag.',
  })

export type TagWithVersionSchema = Schema.Schema.Type<typeof TagWithVersionSchemaSchema>

export const UpdateTagsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    addedTags: Schema.Array(TagSchemaSchema).annotate({
      description: 'Tags to add to the feature.',
    }),
    removedTags: Schema.Array(TagSchemaSchema).annotate({
      description: 'Tags to remove from the feature.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['addedTags', 'removedTags'].includes(key)),
    ),
  )
  .annotate({
    description:
      "Represents a set of changes to a feature's tags, such as adding or removing tags.",
    jsonSchemaExamples: [
      {
        addedTags: [{ value: 'tag-to-add', type: 'simple' }],
        removedTags: [{ value: 'tag-to-remove', type: 'simple' }],
      },
    ],
  })

export type UpdateTagsSchema = Schema.Schema.Type<typeof UpdateTagsSchemaSchema>

export const TagsBulkAddSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    features: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    ).annotate({ description: 'The list of features that will be affected by the tag changes.' }),
    tags: UpdateTagsSchemaSchema.annotate({
      description: 'The tag changes to be applied to the features.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['features', 'tags'].includes(key)),
    ),
  )
  .annotate({ description: 'Represents tag changes to be applied to a list of features.' })

export type TagsBulkAddSchema = Schema.Schema.Type<typeof TagsBulkAddSchemaSchema>

export const TagsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The version of the schema used to model the tags.',
    }),
    tags: Schema.Array(TagSchemaSchema).annotate({ description: 'A list of tags.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['version', 'tags'].includes(key)),
    ),
  )
  .annotate({ description: 'A list of tags with a version number' })

export type TagsSchema = Schema.Schema.Type<typeof TagsSchemaSchema>

export const TelemetrySettingsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    versionInfoCollectionEnabled: Schema.Boolean.annotate({
      description: 'Whether collection of version info is enabled/active.',
      jsonSchemaExamples: [true],
    }),
    featureInfoCollectionEnabled: Schema.Boolean.annotate({
      description: 'Whether collection of feature usage metrics is enabled/active.',
      jsonSchemaExamples: [true],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['versionInfoCollectionEnabled', 'featureInfoCollectionEnabled'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Contains information about which settings are configured for version info collection and feature usage collection.',
  })

export type TelemetrySettingsSchema = Schema.Schema.Type<typeof TelemetrySettingsSchemaSchema>

export const ToggleMaintenanceSchemaSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description:
      '`true` if you want to activate maintenance mode, `false` if you want to deactivate it.',
    jsonSchemaExamples: [true],
  }),
}).annotate({
  description: 'Data used when to activate or deactivate maintenance mode for Unleash.',
})

export type ToggleMaintenanceSchema = Schema.Schema.Type<typeof ToggleMaintenanceSchemaSchema>

export const TokenStringListSchemaSchema = Schema.Struct({
  tokens: Schema.Array(Schema.String).annotate({
    description: 'Tokens that we want to get access information about',
    jsonSchemaExamples: [['aproject:development.randomstring', '[]:production.randomstring']],
  }),
}).annotate({ description: 'A list of unleash tokens to validate against known tokens' })

export type TokenStringListSchema = Schema.Schema.Type<typeof TokenStringListSchemaSchema>

export const TokenUserSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The user id',
      jsonSchemaExamples: [7],
    }),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the user',
        jsonSchemaExamples: ['Test McTest'],
      }),
    ),
    email: Schema.String.annotate({
      description: 'The email of the user',
      jsonSchemaExamples: ['test@example.com'],
    }),
    token: Schema.String.annotate({
      description: 'A token uniquely identifying a user',
      jsonSchemaExamples: ['user:xyzrandomstring'],
    }),
    createdBy: Schema.NullOr(Schema.String).annotate({
      description: 'A username or email identifying which user created this token',
      jsonSchemaExamples: ['admin@example.com'],
    }),
    role: RoleSchemaSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'email', 'token', 'createdBy', 'role'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A user identified by a token' })

export type TokenUserSchema = Schema.Schema.Type<typeof TokenUserSchemaSchema>

export const TransitionConditionSchemaSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.Literal('time').annotate({
          description: 'Discriminator for time-based transitions. Omitting it means time-based.',
          jsonSchemaExamples: ['time'],
        }),
      ),
      intervalMinutes: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
      ).annotate({
        description: 'The interval in minutes before transitioning',
        jsonSchemaExamples: [30],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['type', 'intervalMinutes'].includes(key)),
      ),
    )
    .annotate({ description: 'Transition after a fixed amount of time from milestone start' }),
  Schema.StructWithRest(
    Schema.Struct({
      type: Schema.Literal('exposure').annotate({
        description: 'Discriminator for exposure-based transitions',
        jsonSchemaExamples: ['exposure'],
      }),
      minimumExposures: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
      ).annotate({
        description:
          'The total number of enabled evaluations of the feature required before transitioning',
        jsonSchemaExamples: [1000],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['type', 'minimumExposures'].includes(key)),
      ),
    )
    .annotate({
      description:
        'Transition once the feature has been exposed (evaluated as enabled) enough times in total',
    }),
]).annotate({
  description: 'A transition condition for milestone progression',
  jsonSchemaExamples: [{ type: 'time', intervalMinutes: 30 }],
})

export type TransitionConditionSchema = Schema.Schema.Type<typeof TransitionConditionSchemaSchema>

export const VariantFlagSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the variant. Will always be disabled if `enabled` is false.',
        jsonSchemaExamples: ['blue'],
      }),
    ),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the variant is enabled or not.',
        jsonSchemaExamples: [true],
      }),
    ),
    payload: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals(['string', 'json', 'csv', 'number']).annotate({
              description: 'The type of data contained.',
              jsonSchemaExamples: ['json'],
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The actual associated data',
              jsonSchemaExamples: ['{ "starter": "squirtle" }'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['type', 'value'].includes(key)),
          ),
        )
        .annotate({ description: 'Additional data associated with this variant.' }),
    ),
    feature_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the feature is enabled or not.',
        jsonSchemaExamples: [true],
      }),
    ),
    featureEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Use `feature_enabled` instead.',
        jsonSchemaExamples: [true],
        jsonSchemaDeprecated: true,
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'enabled', 'payload', 'feature_enabled', 'featureEnabled'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A representation of an evaluated Unleash feature variant.' })

export type VariantFlagSchema = Schema.Schema.Type<typeof VariantFlagSchemaSchema>

export const VersionSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    current: Schema.StructWithRest(
      Schema.Struct({
        oss: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The OSS version used when building this Unleash instance, represented as a git revision belonging to the [main Unleash git repo](https://github.com/Unleash/unleash/)',
            jsonSchemaExamples: ['5.3.0-main'],
          }),
        ),
        enterprise: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The Enterpris version of Unleash used to build this instance, represented as a git revision belonging to the [Unleash Enterprise](https://github.com/ivarconr/unleash-enterprise) repository. Will be an empty string if no enterprise version was used,',
            jsonSchemaExamples: ['5.3.0-main+2105.45ed03c9'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['oss', 'enterprise'].includes(key)),
        ),
      )
      .annotate({ description: 'The current version of Unleash.' }),
    latest: Schema.StructWithRest(
      Schema.Struct({
        oss: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The latest available OSS version of Unleash',
            jsonSchemaExamples: ['5.1.5'],
          }),
        ),
        enterprise: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The latest available Enterprise version of Unleash',
            jsonSchemaExamples: ['5.1.5'],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['oss', 'enterprise'].includes(key)),
        ),
      )
      .annotate({
        description:
          'Information about the latest available Unleash releases. Will be an empty object if no data is available.',
      }),
    isLatest: Schema.Boolean.annotate({
      description:
        'Whether the Unleash server is running the latest release (`true`) or if there are updates available (`false`)',
      jsonSchemaExamples: [true],
    }),
    instanceId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The instance identifier of the Unleash instance',
        jsonSchemaExamples: ['0d652a82-43db-4144-8e02-864b0b030710'],
      }),
    ),
    buildDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The date and time of when this Unleash instance version was built',
        jsonSchemaExamples: ['2023-06-30T11:41:00.123Z'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['current', 'latest', 'isLatest', 'instanceId', 'buildDate'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Detailed information about an Unleash version' })

export type VersionSchema = Schema.Schema.Type<typeof VersionSchemaSchema>

export const UiConfigSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    slogan: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The slogan to display in the UI footer.',
        jsonSchemaExamples: ['The enterprise-ready feature flag service.'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of this Unleash instance. Used to build the text in the footer.',
        jsonSchemaExamples: ['Unleash enterprise'],
      }),
    ),
    version: Schema.String.annotate({
      description: 'The current version of Unleash',
      jsonSchemaExamples: ['5.3.0-main'],
    }),
    environment: Schema.optionalKey(
      Schema.String.annotate({
        description: 'What kind of Unleash instance it is: Enterprise, Pro, or Open source',
        jsonSchemaExamples: ['Enterprise'],
      }),
    ),
    billing: Schema.optionalKey(
      Schema.Literals(['subscription', 'pay-as-you-go']).annotate({
        description: 'The billing model in use for this Unleash instance.',
        jsonSchemaExamples: ['subscription'],
      }),
    ),
    edgeUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL of the Unleash Edge instance.',
        jsonSchemaExamples: ['https://yourcompany.edge.getunleash.io'],
      }),
    ),
    unleashUrl: Schema.String.annotate({
      description: 'The URL of the Unleash instance.',
      jsonSchemaExamples: ['https://unleash.mycompany.com/enterprise'],
    }),
    logRocketAppId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The LogRocket app ID used to initialize session replay in the admin UI. Only used when the `logRocketEnabled` flag is on.',
        jsonSchemaExamples: ['1knhci/unleash-sandbox'],
      }),
    ),
    hubspotPortalId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The HubSpot portal ID. Currently used to load the customer support chat widget when the `hubspotChatEnabled` flag is on and the instance is a PAYG trial; may be reused by future HubSpot integrations.',
        jsonSchemaExamples: ['1234567'],
      }),
    ),
    baseUriPath: Schema.String.annotate({
      description: 'The base URI path at which this Unleash instance is listening.',
      jsonSchemaExamples: ['/enterprise'],
    }),
    feedbackUriPath: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URI path at which the feedback endpoint is listening.',
        jsonSchemaExamples: ['/feedback'],
      }),
    ),
    sessionKeepAliveIntervalSeconds: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description:
          'How often the admin UI should report that the user is still active, in seconds. `0` means it should not: either the instance has no idle timeout or the feature is off.',
        jsonSchemaExamples: [60],
      }),
    ),
    disablePasswordAuth: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether password authentication should be disabled or not.',
        jsonSchemaExamples: [false],
      }),
    ),
    emailEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether this instance can send out emails or not.',
        jsonSchemaExamples: [true],
      }),
    ),
    maintenanceMode: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether maintenance mode is currently active or not.',
        jsonSchemaExamples: [false],
      }),
    ),
    resourceLimits: Schema.optionalKey(
      ResourceLimitsSchemaSchema.annotate({
        description: 'A map of resource names and their limits.',
        jsonSchemaExamples: [
          {
            segmentValues: 10,
            strategySegments: 10,
            actionSetActions: 10,
            actionSetsPerProject: 10,
            actionSetFilters: 10,
            actionSetFilterValues: 10,
            signalEndpoints: 10,
            signalTokensPerEndpoint: 10,
            featureEnvironmentStrategies: 30,
            constraintValues: 250,
            constraints: 30,
            environments: 50,
            apiTokens: 2000,
            projects: 500,
            segments: 300,
            featureFlags: 5000,
            releaseTemplates: 5,
            readOnlyUsers: 50,
          },
        ],
      }),
    ),
    prometheusAPIAvailable: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether a Prometheus API is available.',
        jsonSchemaExamples: [true],
      }),
    ),
    impactMetrics: Schema.optionalKey(
      Schema.Literals(['disabled', 'unconfigured', 'external', 'internal', 'full']).annotate({
        description:
          'Impact metrics availability for this instance. `disabled` when the killswitch is on; `unconfigured` when no source is set up yet; `internal`/`external`/`full` depending on which data sources are available.',
        jsonSchemaExamples: ['internal'],
      }),
    ),
    frontendApiOrigins: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The list of origins that the front-end API should accept requests from.',
        jsonSchemaExamples: [['*']],
      }),
    ),
    flags: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Union([Schema.Boolean, VariantFlagSchemaSchema]),
      ).annotate({
        description:
          'Additional (largely experimental) features that are enabled in this Unleash instance.',
        jsonSchemaExamples: [
          { messageBanner: { name: 'disabled', enabled: false }, featuresExportImport: true },
        ],
      }),
    ),
    links: Schema.optionalKey(
      Schema.Array(Schema.Struct({})).annotate({
        description: 'Relevant links to use in the UI.',
        jsonSchemaExamples: [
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
    authenticationType: Schema.optionalKey(
      Schema.Literals(['open-source', 'demo', 'enterprise', 'hosted', 'custom', 'none']).annotate({
        description: 'The type of authentication enabled for this Unleash instance',
        jsonSchemaExamples: ['enterprise'],
      }),
    ),
    versionInfo: VersionSchemaSchema,
    oidcConfiguredThroughEnv: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the OIDC configuration is set through environment variables or not.',
        jsonSchemaExamples: [false],
      }),
    ),
    samlConfiguredThroughEnv: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the SAML configuration is set through environment variables or not.',
        jsonSchemaExamples: [false],
      }),
    ),
    maxSessionsCount: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The maximum number of sessions that a user has.',
        jsonSchemaExamples: [10],
      }),
    ),
    unleashContext: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'The context object used to configure the Unleash instance.',
      }),
    ),
    storiesPageEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the internal `/_stories` component gallery route is enabled. Controlled by the `ENABLE_STORIES_PAGE` environment variable.',
        jsonSchemaExamples: [false],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'slogan',
          'name',
          'version',
          'environment',
          'billing',
          'edgeUrl',
          'unleashUrl',
          'logRocketAppId',
          'hubspotPortalId',
          'baseUriPath',
          'feedbackUriPath',
          'sessionKeepAliveIntervalSeconds',
          'disablePasswordAuth',
          'emailEnabled',
          'maintenanceMode',
          'resourceLimits',
          'prometheusAPIAvailable',
          'impactMetrics',
          'frontendApiOrigins',
          'flags',
          'links',
          'authenticationType',
          'versionInfo',
          'oidcConfiguredThroughEnv',
          'samlConfiguredThroughEnv',
          'maxSessionsCount',
          'unleashContext',
          'storiesPageEnabled',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A collection of properties used to configure the Unleash Admin UI.' })

export type UiConfigSchema = Schema.Schema.Type<typeof UiConfigSchemaSchema>

export const UnknownFlagSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of the unknown flag.',
      jsonSchemaExamples: ['my-unknown-flag'],
    }),
    lastSeenAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the unknown flag was last reported.',
      jsonSchemaExamples: ['2023-10-01T12:00:00Z'],
    }),
    lastEventAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The date and time when the last event for the unknown flag name occurred, if any.',
        jsonSchemaExamples: ['2023-10-01T12:00:00Z'],
      }),
    ),
    reports: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            appName: Schema.String.annotate({
              description: 'The name of the application that reported the unknown flag.',
              jsonSchemaExamples: ['my-app'],
            }),
            environments: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  environment: Schema.String.annotate({
                    description: 'The environment in which the unknown flag was reported.',
                    jsonSchemaExamples: ['production'],
                  }),
                  seenAt: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the unknown flag was last seen in this environment.',
                    jsonSchemaExamples: ['2023-10-01T12:00:00Z'],
                  }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['environment', 'seenAt'].includes(key)),
                ),
              ),
            ).annotate({
              description:
                'The list of environments where this application reported the unknown flag.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['appName', 'environments'].includes(key)),
          ),
        ),
      ).annotate({ description: 'The list of reports for this unknown flag.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'lastSeenAt', 'lastEventAt', 'reports'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An unknown flag report' })

export type UnknownFlagSchema = Schema.Schema.Type<typeof UnknownFlagSchemaSchema>

export const UnknownFlagsResponseSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    unknownFlags: Schema.Array(UnknownFlagSchemaSchema).annotate({
      description: 'The list of recently reported unknown flags.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['unknownFlags'].includes(key))),
  )
  .annotate({ description: 'A list of unknown flag reports' })

export type UnknownFlagsResponseSchema = Schema.Schema.Type<typeof UnknownFlagsResponseSchemaSchema>

export const UpdateApiTokenSchemaSchema = Schema.Struct({
  expiresAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The new time when this token should expire.',
    jsonSchemaExamples: ['2023-09-04T11:26:24+02:00'],
  }),
}).annotate({ description: 'An object with fields to updated for a given API token.' })

export type UpdateApiTokenSchema = Schema.Schema.Type<typeof UpdateApiTokenSchemaSchema>

export const UpdateContextFieldSchemaSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the context field',
      jsonSchemaExamples: ["The user's subscription tier"],
    }),
  ),
  stickiness: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
      jsonSchemaExamples: [false],
    }),
  ),
  sortOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'How this context field should be sorted if no other sort order is selected',
      jsonSchemaExamples: [2],
    }),
  ),
  legalValues: Schema.optionalKey(
    Schema.Array(LegalValueSchemaSchema).annotate({
      description: 'A list of allowed values for this context field',
      jsonSchemaExamples: [[{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }]],
    }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The project this context field belongs to (if it is project-specific)',
      jsonSchemaExamples: ['my-project'],
    }),
  ),
}).annotate({ description: 'Data to update an existing context field configuration.' })

export type UpdateContextFieldSchema = Schema.Schema.Type<typeof UpdateContextFieldSchemaSchema>

export const UpdateFeatureSchemaSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Detailed description of the feature',
      jsonSchemaExamples: ['Controls disabling of the comments section in case of an incident'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'experiment',
      'kill-switch',
      'release',
      'operational',
      'permission',
      'sunset',
    ]).annotate({
      description:
        'Type of the flag e.g. experiment, kill-switch, release, operational, permission, sunset',
      jsonSchemaExamples: ['kill-switch'],
    }),
  ),
  stale: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true` if the feature is archived',
      jsonSchemaExamples: [true],
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If `true` the feature flag will be moved to the [archive](https://docs.getunleash.io/concepts/feature-flags#archive-a-feature-flag) with a property `archivedAt` set to current time',
      jsonSchemaExamples: [true],
    }),
  ),
  impressionData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: '`true` if the impression data collection is enabled for the feature',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({ description: 'Data used for updating a feature flag' })

export type UpdateFeatureSchema = Schema.Schema.Type<typeof UpdateFeatureSchemaSchema>

export const UpdateFeatureStrategySchemaSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the strategy type. This property is deprecated and the ability to change a strategy's type will be removed in a future release.",
      jsonSchemaDeprecated: true,
    }),
  ),
  sortOrder: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The order of the strategy in the list in feature environment configuration',
    }),
  ),
  constraints: Schema.optionalKey(
    Schema.Array(ConstraintSchemaSchema).annotate({
      description:
        'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
    }),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A descriptive title for the strategy',
      jsonSchemaExamples: ['Gradual Rollout 25-Prod'],
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'A toggle to disable the strategy. defaults to true. Disabled strategies are not evaluated or returned to the SDKs',
      jsonSchemaExamples: [false],
    }),
  ),
  variants: Schema.optionalKey(
    Schema.Array(StrategyVariantSchemaSchema).annotate({ description: 'Strategy level variants' }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'A list of segment ids attached to the strategy',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
  parameters: Schema.optionalKey(ParametersSchemaSchema),
}).annotate({ description: 'Update a strategy configuration in a feature' })

export type UpdateFeatureStrategySchema = Schema.Schema.Type<
  typeof UpdateFeatureStrategySchemaSchema
>

export const UpdateFeatureStrategySegmentsSchemaSchema = Schema.Struct({
  projectId: Schema.String.annotate({
    description: 'The ID of the project that the strategy belongs to.',
    jsonSchemaExamples: ['red-vista'],
  }),
  strategyId: Schema.String.annotate({
    description: 'The ID of the strategy to update segments for.',
    jsonSchemaExamples: ['15d1e20b-6310-4e17-a0c2-9fb84de3053a'],
  }),
  environmentId: Schema.String.annotate({
    description: 'The ID of the strategy environment.',
    jsonSchemaExamples: ['development'],
  }),
  segmentIds: Schema.Array(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ).annotate({
    description:
      'The new list of segments (IDs) to use for this strategy. Any segments not in this list will be removed from the strategy.',
    jsonSchemaExamples: [[1, 5, 6]],
  }),
}).annotate({ description: 'Data required to update segments for a strategy.' })

export type UpdateFeatureStrategySegmentsSchema = Schema.Schema.Type<
  typeof UpdateFeatureStrategySegmentsSchemaSchema
>

export const UpdateFeatureTypeLifetimeSchemaSchema = Schema.Struct({
  lifetimeDays: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ),
  ).annotate({
    description:
      'The new lifetime (in days) that you want to assign to the feature flag type. If the value is `null` or `0`, then the feature flags of that type will never be marked as potentially stale. Otherwise, they will be considered potentially stale after the number of days indicated by this property.',
    jsonSchemaExamples: [7],
  }),
}).annotate({
  description:
    'Data used when updating the lifetime of a [feature flag type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types).',
})

export type UpdateFeatureTypeLifetimeSchema = Schema.Schema.Type<
  typeof UpdateFeatureTypeLifetimeSchemaSchema
>

export const UpdateStrategySchemaSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description of the strategy type.',
      jsonSchemaExamples: ['Enable the feature for users who have not logged in before.'],
    }),
  ),
  parameters: Schema.Array(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'The name of the parameter',
        jsonSchemaExamples: ['Rollout percentage'],
      }),
      type: Schema.Literals(['string', 'percentage', 'list', 'number', 'boolean']).annotate({
        description:
          'The [type of the parameter](https://docs.getunleash.io/concepts/activation-strategies#parameters)',
        jsonSchemaExamples: ['percentage'],
      }),
      description: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A description of this strategy parameter. Use this to indicate to the users what the parameter does.',
          jsonSchemaExamples: ['How many percent of users should see this feature?'],
        }),
      ),
      required: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether this parameter must be configured when using the strategy. Defaults to `false`',
          jsonSchemaExamples: [false],
        }),
      ),
    }),
  ).annotate({
    description:
      'The parameter list lets you pass arguments to your custom activation strategy. These will be made available to your custom strategy implementation.',
  }),
}).annotate({ description: 'The data required to update a strategy type.' })

export type UpdateStrategySchema = Schema.Schema.Type<typeof UpdateStrategySchemaSchema>

export const UpdateTagTypeSchemaSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the tag type.',
      jsonSchemaExamples: ['A tag type for describing the color of a tag.'],
    }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The icon of the tag type.',
      jsonSchemaExamples: ['not-really-used'],
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)).annotate({
      description: 'The hexadecimal color code for the tag type.',
      jsonSchemaExamples: ['#FFFFFF'],
    }),
  ),
}).annotate({ description: 'The request body for updating a tag type.' })

export type UpdateTagTypeSchema = Schema.Schema.Type<typeof UpdateTagTypeSchemaSchema>

export const UpdateUserSchemaSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's email address. Must be provided if username is not provided.",
      jsonSchemaExamples: ['user@example.com'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's name (not the user's username).",
      jsonSchemaExamples: ['Sam Seawright'],
    }),
  ),
  rootRole: Schema.optionalKey(
    Schema.Union([
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        jsonSchemaExamples: [1],
      }),
      Schema.Literals(['Admin', 'Editor', 'Viewer', 'Owner', 'Member', 'Reader']).annotate({
        jsonSchemaExamples: ['Admin'],
      }),
    ]).annotate({
      description:
        "The role to assign to the user. Can be either the role's ID or its unique name.",
    }),
  ),
}).annotate({ description: 'All fields that can be directly changed for the user' })

export type UpdateUserSchema = Schema.Schema.Type<typeof UpdateUserSchemaSchema>

export const UpsertSegmentSchemaSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the segment',
    jsonSchemaExamples: ['beta-users'],
  }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A description of what the segment is for',
      jsonSchemaExamples: ['Users willing to help us test and build new features.'],
    }),
  ),
  project: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The project the segment belongs to if any.',
      jsonSchemaExamples: ['red-vista'],
    }),
  ),
  constraints: Schema.Array(ConstraintSchemaSchema).annotate({
    description: 'The list of constraints that make up this segment',
  }),
}).annotate({ description: 'Data used to create or update a segment' })

export type UpsertSegmentSchema = Schema.Schema.Type<typeof UpsertSegmentSchemaSchema>

export const UserAccessOverviewSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    overview: Schema.StructWithRest(
      Schema.Struct({
        root: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The ID of the permission',
                jsonSchemaExamples: [1],
              }),
              name: Schema.String.annotate({
                description: 'The name of the permission',
                jsonSchemaExamples: ['CREATE_FEATURE_STRATEGY'],
              }),
              displayName: Schema.String.annotate({
                description: 'The display name of the permission',
                jsonSchemaExamples: ['Create activation strategies'],
              }),
              type: Schema.String.annotate({
                description: 'The type of the permission',
                jsonSchemaExamples: ['environment'],
              }),
              environment: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The environment that the permission applies to',
                  jsonSchemaExamples: ['dev'],
                }),
              ),
              hasPermission: Schema.Boolean.annotate({
                description: 'Whether the user has this permission',
                jsonSchemaExamples: [true],
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['id', 'name', 'displayName', 'type', 'environment', 'hasPermission'].includes(key),
              ),
            ),
          ),
        ).annotate({ description: 'The list of root permissions' }),
        groups: Schema.Array(GroupItemSchemaSchema).annotate({
          description: 'Experimental: The list of groups the user is in',
        }),
        project: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The ID of the permission',
                jsonSchemaExamples: [1],
              }),
              name: Schema.String.annotate({
                description: 'The name of the permission',
                jsonSchemaExamples: ['CREATE_FEATURE_STRATEGY'],
              }),
              displayName: Schema.String.annotate({
                description: 'The display name of the permission',
                jsonSchemaExamples: ['Create activation strategies'],
              }),
              type: Schema.String.annotate({
                description: 'The type of the permission',
                jsonSchemaExamples: ['environment'],
              }),
              environment: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The environment that the permission applies to',
                  jsonSchemaExamples: ['dev'],
                }),
              ),
              hasPermission: Schema.Boolean.annotate({
                description: 'Whether the user has this permission',
                jsonSchemaExamples: [true],
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['id', 'name', 'displayName', 'type', 'environment', 'hasPermission'].includes(key),
              ),
            ),
          ),
        ).annotate({ description: 'The list of project permissions' }),
        environment: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The ID of the permission',
                jsonSchemaExamples: [1],
              }),
              name: Schema.String.annotate({
                description: 'The name of the permission',
                jsonSchemaExamples: ['CREATE_FEATURE_STRATEGY'],
              }),
              displayName: Schema.String.annotate({
                description: 'The display name of the permission',
                jsonSchemaExamples: ['Create activation strategies'],
              }),
              type: Schema.String.annotate({
                description: 'The type of the permission',
                jsonSchemaExamples: ['environment'],
              }),
              environment: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The environment that the permission applies to',
                  jsonSchemaExamples: ['dev'],
                }),
              ),
              hasPermission: Schema.Boolean.annotate({
                description: 'Whether the user has this permission',
                jsonSchemaExamples: [true],
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['id', 'name', 'displayName', 'type', 'environment', 'hasPermission'].includes(key),
              ),
            ),
          ),
        ).annotate({ description: 'The list of environment permissions' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['root', 'groups', 'project', 'environment'].includes(key),
          ),
        ),
      )
      .annotate({ description: 'The access overview (list of permissions) for the user' }),
    user: UserSchemaSchema.annotate({ description: 'The user that this access overview is for' }),
    rootRole: RoleSchemaSchema.annotate({
      description: 'The name of the root role that this user has',
    }),
    projectRoles: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'The role id',
            jsonSchemaExamples: [9],
          }),
          type: Schema.String.annotate({
            description:
              'A role can either be a global root role (applies to all projects) or a project role',
            jsonSchemaExamples: ['root'],
          }),
          name: Schema.String.annotate({
            description: 'The name of the role',
            jsonSchemaExamples: ['Editor'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: "A more detailed description of the role and what use it's intended for",
              jsonSchemaExamples: [
                'Users with the editor role have access to most features in Unleash but can not manage users and roles in the global scope. Editors will be added as project owners when creating projects and get superuser rights within the context of these projects. Users with the editor role will also get access to most permissions on the default project by default.',
              ],
            }),
          ),
          project: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'What project the role belongs to',
              jsonSchemaExamples: ['default'],
            }),
          ),
          permissions: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The ID of the permission',
                  jsonSchemaExamples: [1],
                }),
                name: Schema.String.annotate({
                  description: 'The name of the permission',
                  jsonSchemaExamples: ['CREATE_FEATURE_STRATEGY'],
                }),
                displayName: Schema.String.annotate({
                  description: 'The display name of the permission',
                  jsonSchemaExamples: ['Create activation strategies'],
                }),
                type: Schema.String.annotate({
                  description: 'The type of the permission',
                  jsonSchemaExamples: ['environment'],
                }),
                environment: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The environment that the permission applies to',
                    jsonSchemaExamples: ['dev'],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'name', 'displayName', 'type', 'environment'].includes(key),
                ),
              ),
            ),
          ).annotate({ description: 'The permissions that this role has' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['id', 'type', 'name', 'description', 'project', 'permissions'].includes(key),
          ),
        ),
      ),
    ).annotate({
      description: 'The list of project roles that this user has in the selected project',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['overview', 'user', 'rootRole', 'projectRoles'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Describes the access overview (list of permissions and metadata) for a user.',
  })

export type UserAccessOverviewSchema = Schema.Schema.Type<typeof UserAccessOverviewSchemaSchema>

export const UserRecentFlagSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'Unique feature name',
      jsonSchemaExamples: ['disable-comments'],
    }),
    type: Schema.String.annotate({
      description:
        'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
      jsonSchemaExamples: ['kill-switch'],
    }),
    description: Schema.NullOr(Schema.String).annotate({
      description: 'Detailed description of the feature',
      jsonSchemaExamples: ['Controls disabling of the comments section in case of an incident'],
    }),
    dependencyType: Schema.NullOr(Schema.Literals(['parent', 'child'])).annotate({
      description:
        "The type of dependency. 'parent' means that the feature is a parent feature, 'child' means that the feature is a child feature.",
      jsonSchemaExamples: ['parent'],
    }),
    project: Schema.String.annotate({
      description: 'Name of the project the feature belongs to',
      jsonSchemaExamples: ['dx-squad'],
    }),
    stale: Schema.Boolean.annotate({
      description:
        '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
      jsonSchemaExamples: [false],
    }),
    favorite: Schema.Boolean.annotate({
      description: '`true` if the feature was favorited, otherwise `false`.',
      jsonSchemaExamples: [true],
    }),
    impressionData: Schema.Boolean.annotate({
      description:
        '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
      jsonSchemaExamples: [false],
    }),
    createdAt: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date the feature was created',
      jsonSchemaExamples: ['2023-01-28T15:21:39.975Z'],
    }),
    archivedAt: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The date the feature was archived',
      jsonSchemaExamples: ['2023-01-29T15:21:39.975Z'],
    }),
    environments: Schema.Array(FeatureSearchEnvironmentSchemaSchema).annotate({
      description: 'The list of environments where the feature can be used',
    }),
    segments: Schema.Array(Schema.String).annotate({
      description: 'The list of segments the feature is enabled for.',
      jsonSchemaExamples: [['pro-users', 'main-segment']],
    }),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TagSchemaSchema)).annotate({
        description: 'The list of feature tags',
      }),
    ),
    lifecycle: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          stage: Schema.Literals(['initial', 'pre-live', 'live', 'completed', 'archived']).annotate(
            {
              description: 'The name of the current lifecycle stage',
              jsonSchemaExamples: ['initial'],
            },
          ),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
              jsonSchemaExamples: ['kept'],
            }),
          ),
          enteredStageAt: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'When the feature entered this stage',
            jsonSchemaExamples: ['2023-01-28T15:21:39.975Z'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['stage', 'status', 'enteredStageAt'].includes(key)),
          ),
        )
        .annotate({ description: 'Current lifecycle stage of the feature' }),
    ),
    createdBy: Schema.StructWithRest(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The user id',
          jsonSchemaExamples: [123],
        }),
        name: Schema.String.annotate({
          description: 'Name of the user',
          jsonSchemaExamples: ['User'],
        }),
        imageUrl: Schema.String.annotate({
          description: 'URL used for the user profile image',
          jsonSchemaExamples: ['https://example.com/242x200.png'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['id', 'name', 'imageUrl'].includes(key)),
        ),
      )
      .annotate({ description: 'User who created the feature flag' }),
    userLastUpdatedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the current user created or last changed this flag.',
      jsonSchemaExamples: ['2026-11-09T12:00:00.000Z'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'type',
          'description',
          'dependencyType',
          'project',
          'stale',
          'favorite',
          'impressionData',
          'createdAt',
          'archivedAt',
          'environments',
          'segments',
          'tags',
          'lifecycle',
          'createdBy',
          'userLastUpdatedAt',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A flag the current user recently worked on.' })

export type UserRecentFlagSchema = Schema.Schema.Type<typeof UserRecentFlagSchemaSchema>

export const UserRecentFlagsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    flags: Schema.Array(UserRecentFlagSchemaSchema).annotate({
      description: 'The page of flags the current user most recently worked on.',
    }),
    limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The maximum number of flags returned in this page.',
      jsonSchemaExamples: [100],
    }),
    offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The number of flags skipped before this page.',
      jsonSchemaExamples: [0],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['flags', 'limit', 'offset'].includes(key)),
    ),
  )
  .annotate({ description: 'Flags the current user interacted with, most recent first.' })

export type UserRecentFlagsSchema = Schema.Schema.Type<typeof UserRecentFlagsSchemaSchema>

export const UserSettingSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.Unknown.annotate({
      description: 'Any JSON value. `null` marks the setting as removed.',
      jsonSchemaExamples: ['dark'],
    }),
    expiresAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the setting expires. Left out when it never expires.',
        jsonSchemaExamples: ['2026-12-01T12:00:00.000Z'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'expiresAt'].includes(key)),
    ),
  )
  .annotate({ description: 'One setting of the current user.' })

export type UserSettingSchema = Schema.Schema.Type<typeof UserSettingSchemaSchema>

export const UserSettingsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    settings: Schema.Record(Schema.String, UserSettingSchemaSchema).annotate({
      description: 'Settings by key. Keys are free-form and chosen by the client.',
      jsonSchemaExamples: [
        {
          'unleash-theme': { value: 'dark' },
          'feedback-module-survey-grace:v1': { value: true, expiresAt: '2026-12-01T12:00:00.000Z' },
        },
      ],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['settings'].includes(key))),
  )
  .annotate({ description: 'Settings of the current user, such as UI preferences.' })

export type UserSettingsSchema = Schema.Schema.Type<typeof UserSettingsSchemaSchema>

export const UsersGroupsBaseSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    groups: Schema.optionalKey(
      Schema.Array(GroupSchemaSchema).annotate({
        description: 'A list of user groups and their configuration.',
        jsonSchemaExamples: [
          [{ id: 1, name: 'unleash-e2e-7095756699593281', userCount: 1, rootRole: null }],
        ],
      }),
    ),
    users: Schema.optionalKey(
      Schema.Array(UserSchemaSchema).annotate({
        description: 'A list of users.',
        jsonSchemaExamples: [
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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['groups', 'users'].includes(key)),
    ),
  )
  .annotate({ description: 'An overview of user groups and users.' })

export type UsersGroupsBaseSchema = Schema.Schema.Type<typeof UsersGroupsBaseSchemaSchema>

export const UsersSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    users: Schema.Array(UserSchemaSchema).annotate({
      description: 'A list of users in the Unleash instance.',
    }),
    rootRoles: Schema.optionalKey(
      Schema.Array(RoleSchemaSchema).annotate({
        description:
          'A list of [root roles](https://docs.getunleash.io/concepts/rbac#predefined-roles) in the Unleash instance.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['users', 'rootRoles'].includes(key)),
    ),
  )
  .annotate({ description: 'Users and root roles' })

export type UsersSchema = Schema.Schema.Type<typeof UsersSchemaSchema>

export const UsersSearchSchemaSchema = Schema.Array(UserSchemaSchema).annotate({
  description: 'A list of users',
})

export type UsersSearchSchema = Schema.Schema.Type<typeof UsersSearchSchemaSchema>

export const ValidateArchiveFeaturesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    parentsWithChildFeatures: Schema.Array(Schema.String).annotate({
      description:
        'List of parent features that would orphan child features that are not part of the archive operation',
      jsonSchemaExamples: [['my-feature-4', 'my-feature-5', 'my-feature-6']],
    }),
    hasDeletedDependencies: Schema.Boolean.annotate({
      description: 'Whether any dependencies will be deleted as part of archive',
      jsonSchemaExamples: [true],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['parentsWithChildFeatures', 'hasDeletedDependencies'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Validation details for features archive operation' })

export type ValidateArchiveFeaturesSchema = Schema.Schema.Type<
  typeof ValidateArchiveFeaturesSchemaSchema
>

export const ValidateFeatureSchemaSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The feature name to validate.',
    jsonSchemaExamples: ['my-feature-3'],
  }),
  projectId: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The id of the project that the feature flag will belong to. If the target project has a feature naming pattern defined, the name will be validated against that pattern.',
      jsonSchemaExamples: ['project-y'],
    }),
  ),
}).annotate({ description: "Data used to validate a feature flag's name." })

export type ValidateFeatureSchema = Schema.Schema.Type<typeof ValidateFeatureSchemaSchema>

export const ValidatePasswordSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    password: Schema.String.annotate({
      description: 'The password to validate',
      jsonSchemaExamples: ['hunter2'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['password'].includes(key))),
  )
  .annotate({
    description:
      'Used to validate passwords obeying [Unleash password guidelines](https://docs.getunleash.io/using-unleash/deploy/configuring-unleash#securing-unleash)',
  })

export type ValidatePasswordSchema = Schema.Schema.Type<typeof ValidatePasswordSchemaSchema>

export const ValidateTagTypeSchemaSchema = Schema.Struct({
  valid: Schema.Boolean.annotate({
    description: 'Whether or not the tag type is valid.',
    jsonSchemaExamples: [true],
  }),
  tagType: TagTypeSchemaSchema,
}).annotate({ description: 'The result of validating a tag type.' })

export type ValidateTagTypeSchema = Schema.Schema.Type<typeof ValidateTagTypeSchemaSchema>

export const ValidatedEdgeTokensSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    tokens: Schema.Array(EdgeTokenSchemaSchema).annotate({
      description:
        'The list of Unleash token objects. Each object contains the token itself and some additional metadata.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['tokens'].includes(key))))
  .annotate({ description: 'A object containing a list of valid Unleash tokens.' })

export type ValidatedEdgeTokensSchema = Schema.Schema.Type<typeof ValidatedEdgeTokensSchemaSchema>

export const VariantsSchemaSchema = Schema.Array(VariantSchemaSchema).annotate({
  description: 'A list of variants',
})

export type VariantsSchema = Schema.Schema.Type<typeof VariantsSchemaSchema>

export const ActionableChangeRequestsSchemaSchema = Schema.Struct({
  total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'The number of actionable change requests in the project.',
  }),
}).annotate({ description: 'Data related to actionable change requests in a project.' })

export type ActionableChangeRequestsSchema = Schema.Schema.Type<
  typeof ActionableChangeRequestsSchemaSchema
>

export const AdminPermissionSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The identifier for this permission',
      jsonSchemaExamples: [3],
    }),
    name: Schema.String.annotate({
      description: 'The name of this permission',
      jsonSchemaExamples: ['UPDATE_FEATURE'],
    }),
    displayName: Schema.String.annotate({
      description: 'The name to display in listings of permissions',
      jsonSchemaExamples: ['Update feature flags'],
    }),
    type: Schema.String.annotate({
      description:
        'What level this permission applies to. Either root, project or the name of the environment it applies to',
      jsonSchemaExamples: ['project'],
    }),
    environment: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Which environment this permission applies to',
        jsonSchemaExamples: ['development'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'displayName', 'type', 'environment'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Describes a single permission' })

export type AdminPermissionSchema = Schema.Schema.Type<typeof AdminPermissionSchemaSchema>

export const AdminPermissionsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    permissions: Schema.StructWithRest(
      Schema.Struct({
        root: Schema.optionalKey(
          Schema.Array(AdminPermissionSchemaSchema).annotate({
            description:
              'Permissions available at the root level, i.e. not connected to any specific project or environment',
          }),
        ),
        project: Schema.Array(AdminPermissionSchemaSchema).annotate({
          description: 'Permissions available at the project level',
        }),
        environments: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'The name of the environment',
                jsonSchemaExamples: ['development'],
              }),
              permissions: Schema.Array(AdminPermissionSchemaSchema).annotate({
                description: 'Permissions available for this environment',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['name', 'permissions'].includes(key)),
            ),
          ),
        ).annotate({
          description: 'A list of environments with available permissions per environment',
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['root', 'project', 'environments'].includes(key)),
        ),
      )
      .annotate({
        description: 'Returns permissions available at all three levels (root|project|environment)',
      }),
    version: Schema.Literals([1, 2]).annotate({
      description:
        'The api version of this response. A natural increasing number. Only increases if format changes',
      jsonSchemaExamples: [1],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['permissions', 'version'].includes(key)),
    ),
  )
  .annotate({ description: 'What kind of permissions are available' })

export type AdminPermissionsSchema = Schema.Schema.Type<typeof AdminPermissionsSchemaSchema>

export const ChangeProjectSchemaSchema = Schema.Struct({
  newProjectId: Schema.String.annotate({
    description: 'The project to move the feature flag to.',
    jsonSchemaExamples: ['newProject'],
  }),
}).annotate({ description: 'Data required to move a feature flag to a project.' })

export type ChangeProjectSchema = Schema.Schema.Type<typeof ChangeProjectSchemaSchema>

export const CloneEnvironmentSchemaSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the new cloned environment, this cannot be changed later',
    jsonSchemaExamples: ['development'],
  }),
  type: Schema.String.annotate({
    description: 'Updates the type of environment (i.e. development or production).',
    jsonSchemaExamples: ['development'],
  }),
  projects: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of projects that should be included in the cloned environment.',
    }),
  ),
  clonePermissions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Copies the RBAC permissions from the source environment if true. Defaults to true',
    }),
  ),
}).annotate({ description: 'Data used to clone an environment.' })

export type CloneEnvironmentSchema = Schema.Schema.Type<typeof CloneEnvironmentSchemaSchema>

export const CreateEnvironmentSchemaSchema = Schema.Struct({
  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9~_.-]+$/)).annotate({
    description:
      'The name of the environment. Must be a URL-friendly string according to [RFC 3968, section 2.3](https://www.rfc-editor.org/rfc/rfc3986#section-2.3)',
  }),
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types) you would like to create. Unleash officially recognizes the following values:\n- `development`\n- `test`\n- `preproduction`\n- `production`\n\nIf you pass a string that is not one of the recognized values, Unleash will accept it, but it will carry no special semantics.',
  }),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Newly created environments are enabled by default. Set this property to `false` to create the environment in a disabled state.',
    }),
  ),
  sortOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Defines where in the list of environments to place this environment. The list uses an ascending sort, so lower numbers are shown first. You can change this value later.',
    }),
  ),
  requiredApprovals: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'Experimental field. The number of approvals required before a change request can be applied in this environment.',
      jsonSchemaExamples: [3],
    }),
  ),
}).annotate({
  description:
    'Data required to create a new [environment](https://docs.getunleash.io/concepts/environments)',
})

export type CreateEnvironmentSchema = Schema.Schema.Type<typeof CreateEnvironmentSchemaSchema>

export const CreateProjectSchemaSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/[A-Za-z0-9_~.-]*/)).annotate({
      description:
        "The project's identifier. If this property is not present or is an empty string, Unleash will generate the project id automatically. This property is deprecated.",
      jsonSchemaExamples: ['pet-shop'],
      jsonSchemaDeprecated: true,
    }),
  ),
  name: Schema.String.check(Schema.isPattern(/^(?!\s*$).+/)).annotate({
    description: "The project's name. The name must contain at least one non-whitespace character.",
    jsonSchemaExamples: ['Pet shop'],
  }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The project's description.",
      jsonSchemaExamples: ['This project contains features related to the new pet shop.'],
    }),
  ),
  mode: Schema.Literals(['open', 'protected', 'private'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('open')))
    .annotate({
      description: 'A mode of the project affecting what actions are possible in this project',
      jsonSchemaExamples: ['open'],
    }),
  defaultStickiness: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('default')),
  ).annotate({
    description:
      'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
    jsonSchemaExamples: ['userId'],
  }),
  environments: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['production'] })).annotate({
      description:
        'A list of environments that should be enabled for this project. If this property is missing, Unleash will default to enabling all non-deprecated environments for the project. An empty list will result in no environment enabled for the project.',
      jsonSchemaExamples: [['production', 'development']],
    }),
  ),
  changeRequestEnvironments: Schema.Array(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'The name of the environment to configure change requests for.',
        jsonSchemaExamples: ['production'],
      }),
      requiredApprovals: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
        .annotate({
          description:
            'The number of approvals required for a change request to be fully approved and ready to applied in this environment. If no value is provided, it will be set to the default number, which is 1. Values will be clamped to between 1 and 10 inclusive.',
          jsonSchemaExamples: [3],
        }),
    }),
  ).annotate({
    description:
      'A list of environments that should have change requests enabled. If the list includes environments not in the `environments` list, they will still have change requests enabled.',
  }),
}).annotate({
  description: 'Data used to create a new [project](https://docs.getunleash.io/concepts/projects).',
})

export type CreateProjectSchema = Schema.Schema.Type<typeof CreateProjectSchemaSchema>

export const CreateRoleWithPermissionsSchemaSchema = Schema.Union([
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of the custom role',
      jsonSchemaExamples: ['external-contributors'],
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A more detailed description of the custom role and what use it's intended for",
        jsonSchemaExamples: [
          'Users with external-contributors role have limited access to most features in Unleash',
        ],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['root-custom', 'custom']).annotate({
        description:
          '[Custom root roles](https://docs.getunleash.io/concepts/rbac#custom-root-roles) (type=root-custom) are root roles with a custom set of permissions. [Custom project roles](https://docs.getunleash.io/concepts/rbac#custom-project-roles) (type=custom) contain a specific set of permissions for project resources.',
        jsonSchemaExamples: ['root-custom'],
      }),
    ),
    permissions: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the permission',
            jsonSchemaExamples: ['CREATE_PROJECT'],
          }),
          environment: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The environments of the permission if the permission is environment specific',
              jsonSchemaExamples: ['development'],
            }),
          ),
        }),
      ).annotate({ description: 'A list of permissions assigned to this role' }),
    ),
  }),
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of the custom role',
      jsonSchemaExamples: ['external-contributors'],
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A more detailed description of the custom role and what use it's intended for",
        jsonSchemaExamples: [
          'Users with external-contributors role have limited access to most features in Unleash',
        ],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literal('custom').annotate({
        description:
          '[Custom project roles](https://docs.getunleash.io/concepts/rbac#custom-project-roles) contain a specific set of permissions for project resources.',
        jsonSchemaExamples: ['custom'],
      }),
    ),
    permissions: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          id: Schema.Number.annotate({
            description: 'The id of the permission',
            jsonSchemaExamples: [2],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the permission',
              jsonSchemaExamples: ['CREATE_PROJECT'],
            }),
          ),
          environment: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The environments of the permission if the permission is environment specific',
              jsonSchemaExamples: ['development'],
            }),
          ),
        }),
      ).annotate({ description: 'A list of permissions assigned to this role' }),
    ),
  }),
]).annotate({
  description:
    'A write model for the custom role and permissions to allow Unleash to decide what actions a role holder is allowed to perform',
})

export type CreateRoleWithPermissionsSchema = Schema.Schema.Type<
  typeof CreateRoleWithPermissionsSchemaSchema
>

export const InvoicesSchemaSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      amountFormatted: Schema.String.annotate({
        description: 'A formatted representation of the amount due.',
        jsonSchemaExamples: ['€ 123.00'],
      }),
      paid: Schema.Boolean.annotate({
        description: '`true` if the invoice has been paid, `false` if it has not.',
        jsonSchemaExamples: [true],
      }),
      status: Schema.String.annotate({
        description: 'The current status of the invoice',
        jsonSchemaExamples: ['pending'],
      }),
      dueDate: Schema.optionalKey(
        Schema.String.annotate({
          description: 'When the invoice is due',
          jsonSchemaExamples: ['2018-11-13'],
        }),
      ),
      invoiceURL: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'A URL pointing to where the invoice can be found.',
        jsonSchemaExamples: ['https://invoice.url'],
      }),
      invoicePDF: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'A link to a PDF-version of the invoice.',
        jsonSchemaExamples: ['https://invoice.url/pdf'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['amountFormatted', 'paid', 'status', 'dueDate', 'invoiceURL', 'invoicePDF'].includes(
            key,
          ),
        ),
      ),
    )
    .annotate({ description: 'Data describing an invoice' }),
).annotate({ description: 'A list of invoices' })

export type InvoicesSchema = Schema.Schema.Type<typeof InvoicesSchemaSchema>

export const OidcSettingsSchemaSchema = Schema.Union([
  Schema.Struct({
    enabled: Schema.Literal(true).annotate({
      description: 'Whether to enable or disable OpenID Connect for this instance',
      jsonSchemaExamples: [true],
    }),
    discoverUrl: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
        jsonSchemaExamples: ['https://myoidchost.azure.com/.well-known/openid-configuration'],
      }),
    ),
    clientId: Schema.String.annotate({
      description: 'The OIDC client ID of this application.',
      jsonSchemaExamples: ['FB87266D-CDDB-4BCF-BB1F-8392FD0EDC1B'],
    }),
    secret: Schema.String.annotate({
      description: 'Shared secret from OpenID server. Used to authenticate login requests',
      jsonSchemaExamples: ['qjcVfeFjEfoYAF3AEsX2IMUWYuUzAbXO'],
    }),
    autoCreate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Auto create users based on email addresses from login tokens',
      }),
    ),
    enableSingleSignOut: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
      }),
    ),
    defaultRootRole: Schema.optionalKey(
      Schema.Literals(['Viewer', 'Editor', 'Admin']).annotate({
        description:
          '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
      }),
    ),
    defaultRootRoleId: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
        jsonSchemaExamples: [2],
      }),
    ),
    emailDomains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
        jsonSchemaExamples: ['getunleash.io,getunleash.ai'],
      }),
    ),
    acrValues: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
        jsonSchemaExamples: ['urn:okta:loa:2fa:any phr'],
      }),
    ),
    idTokenSigningAlgorithm: Schema.optionalKey(
      Schema.Literals(['RS256', 'RS384', 'RS512']).annotate({
        description:
          'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
        jsonSchemaExamples: ['RS256'],
      }),
    ),
    enableGroupSyncing: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
        jsonSchemaExamples: [false],
      }),
    ),
    groupJsonPath: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
        jsonSchemaExamples: ['groups'],
      }),
    ),
    addGroupsScope: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "When enabled Unleash will also request the 'groups' scope as part of the login request.",
        jsonSchemaExamples: [false],
      }),
    ),
    enablePkce: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
        jsonSchemaExamples: [false],
      }),
    ),
    extraScopes: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
        jsonSchemaExamples: ['custom_scope1 custom_scope2'],
      }),
    ),
  }),
  Schema.Struct({
    enabled: Schema.optionalKey(
      Schema.Literal(false).annotate({
        description: 'Whether to enable or disable OpenID Connect for this instance',
        jsonSchemaExamples: [false],
      }),
    ),
    discoverUrl: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description:
          'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
        jsonSchemaExamples: ['https://myoidchost.azure.com/.well-known/openid-configuration'],
      }),
    ),
    clientId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The OIDC client ID of this application.',
        jsonSchemaExamples: ['FB87266D-CDDB-4BCF-BB1F-8392FD0EDC1B'],
      }),
    ),
    secret: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Shared secret from OpenID server. Used to authenticate login requests',
        jsonSchemaExamples: ['qjcVfeFjEfoYAF3AEsX2IMUWYuUzAbXO'],
      }),
    ),
    autoCreate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Auto create users based on email addresses from login tokens',
      }),
    ),
    enableSingleSignOut: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
      }),
    ),
    defaultRootRole: Schema.optionalKey(
      Schema.Literals(['Viewer', 'Editor', 'Admin']).annotate({
        description:
          '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
      }),
    ),
    defaultRootRoleId: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
        jsonSchemaExamples: [2],
      }),
    ),
    emailDomains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
        jsonSchemaExamples: ['getunleash.io,getunleash.ai'],
      }),
    ),
    acrValues: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
        jsonSchemaExamples: ['urn:okta:loa:2fa:any phr'],
      }),
    ),
    idTokenSigningAlgorithm: Schema.optionalKey(
      Schema.Literals(['RS256', 'RS384', 'RS512']).annotate({
        description:
          'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
        jsonSchemaExamples: ['RS256'],
      }),
    ),
    enableGroupSyncing: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
        jsonSchemaExamples: [false],
      }),
    ),
    groupJsonPath: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
        jsonSchemaExamples: ['groups'],
      }),
    ),
    addGroupsScope: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "When enabled Unleash will also request the 'groups' scope as part of the login request.",
        jsonSchemaExamples: [false],
      }),
    ),
    enablePkce: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
        jsonSchemaExamples: [false],
      }),
    ),
    extraScopes: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
        jsonSchemaExamples: ['custom_scope1 custom_scope2'],
      }),
    ),
  }),
]).annotate({
  description: 'Settings for configuring OpenID Connect as a login provider for Unleash',
})

export type OidcSettingsSchema = Schema.Schema.Type<typeof OidcSettingsSchemaSchema>

export const PasswordAuthSchemaSchema = Schema.Struct({
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Is username/password authentication disabled',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({ description: 'Does the server allow username/password authentication' })

export type PasswordAuthSchema = Schema.Schema.Type<typeof PasswordAuthSchemaSchema>

export const UserWithProjectRoleSchemaSchema = Schema.Struct({
  isAPI: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this user is authenticated through Unleash tokens or logged in with a session',
      jsonSchemaExamples: [false],
      jsonSchemaDeprecated: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the user',
      jsonSchemaExamples: ['Hunter Burgan'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "The user's email address",
      jsonSchemaExamples: ['hunter@hunter.com'],
    }),
  ),
  id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: "The user's ID in the Unleash system",
    jsonSchemaExamples: [1],
  }),
  imageUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: "A URL pointing to the user's image.",
    }),
  ),
  addedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When this user was added to the project',
      jsonSchemaExamples: ['2023-08-01T14:35:16Z'],
    }),
  ),
  roleId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The ID of the role this user has in the given project',
      jsonSchemaExamples: [5],
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        jsonSchemaExamples: [5],
      }),
    ).annotate({ description: 'A list of roles this user has in the given project' }),
  ),
}).annotate({ description: 'Data about a user including their project role' })

export type UserWithProjectRoleSchema = Schema.Schema.Type<typeof UserWithProjectRoleSchemaSchema>

export const ProjectUsersSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    users: Schema.Array(UserWithProjectRoleSchemaSchema).annotate({
      description: 'A list of users with access to this project and their role within it.',
    }),
    roles: Schema.Array(RoleSchemaSchema).annotate({
      description: 'A list of roles that are available for this project',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['users', 'roles'].includes(key)),
    ),
  )
  .annotate({
    description: 'An overview of users and available roles within a project.',
    jsonSchemaDeprecated: true,
  })

export type ProjectUsersSchema = Schema.Schema.Type<typeof ProjectUsersSchemaSchema>

export const ProjectAccessConfigurationSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    roles: Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
            description: 'The id of the role.',
            jsonSchemaExamples: [1],
          }),
        ),
        groups: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'A list of group ids that will be assigned this role',
            jsonSchemaExamples: [[1, 2, 3]],
          }),
        ),
        users: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'A list of user ids that will be assigned this role',
            jsonSchemaExamples: [[1, 2, 3]],
          }),
        ),
      }),
    ).annotate({ description: 'A list of roles that are available within this project.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['roles'].includes(key))))
  .annotate({
    description:
      'An object describing roles for a project and what users and groups are part of that role.',
  })

export type ProjectAccessConfigurationSchema = Schema.Schema.Type<
  typeof ProjectAccessConfigurationSchemaSchema
>

export const GroupWithProjectRoleSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the group',
        jsonSchemaExamples: ['DX team'],
      }),
    ),
    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: "The group's ID in the Unleash system",
      jsonSchemaExamples: [1],
    }),
    addedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When this group was added to the project',
        jsonSchemaExamples: ['2023-08-01T14:35:16Z'],
      }),
    ),
    roleId: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The ID of the role this group has in the given project',
        jsonSchemaExamples: [5],
      }),
    ),
    roles: Schema.optionalKey(
      Schema.Array(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          jsonSchemaExamples: [5],
        }),
      ).annotate({ description: 'A list of roles this user has in the given project' }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A custom description of the group',
        jsonSchemaExamples: ['Current members of the DX squad'],
      }),
    ),
    mappingsSSO: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'A list of SSO groups that should map to this Unleash group',
        jsonSchemaExamples: [['SSOGroup1', 'SSOGroup2']],
      }),
    ),
    rootRole: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
        jsonSchemaExamples: [1],
      }),
    ),
    createdBy: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A user who created this group',
        jsonSchemaExamples: ['admin'],
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When was this group created',
        jsonSchemaExamples: ['2023-06-30T11:41:00.123Z'],
      }),
    ),
    users: Schema.optionalKey(
      Schema.Array(GroupUserModelSchemaSchema).annotate({
        description: 'A list of users belonging to this group',
      }),
    ),
    scimId: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The SCIM ID of the group, only present if managed by SCIM',
        jsonSchemaExamples: ['01HTMEXAMPLESCIMID7SWWGHN7'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'id',
          'addedAt',
          'roleId',
          'roles',
          'description',
          'mappingsSSO',
          'rootRole',
          'createdBy',
          'createdAt',
          'users',
          'scimId',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Data about a group including their project role' })

export type GroupWithProjectRoleSchema = Schema.Schema.Type<typeof GroupWithProjectRoleSchemaSchema>

export const ProjectAccessSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    groups: Schema.Array(GroupWithProjectRoleSchemaSchema).annotate({
      description: 'A list of groups that have access to this project',
    }),
    users: Schema.Array(UserWithProjectRoleSchemaSchema).annotate({
      description: 'A list of users and their roles within this project',
    }),
    roles: Schema.Array(RoleSchemaSchema).annotate({
      description: 'A list of roles that are available within this project.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['groups', 'users', 'roles'].includes(key)),
    ),
  )
  .annotate({ description: 'An object describing access permissions for a given project.' })

export type ProjectAccessSchema = Schema.Schema.Type<typeof ProjectAccessSchemaSchema>

export const ProjectAddAccessSchemaSchema = Schema.Struct({
  roles: Schema.Array(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'A role ID',
      jsonSchemaExamples: [5],
    }),
  ).annotate({ description: 'A list of role IDs' }),
  groups: Schema.Array(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'A group ID',
      jsonSchemaExamples: [5],
    }),
  ).annotate({ description: 'A list of group IDs' }),
  users: Schema.Array(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'A user ID',
      jsonSchemaExamples: [5],
    }),
  ).annotate({ description: 'A list of user IDs' }),
}).annotate({
  description:
    'An object containing a collection of roles, a collection of groups and a collection of users.',
})

export type ProjectAddAccessSchema = Schema.Schema.Type<typeof ProjectAddAccessSchemaSchema>

export const ProjectCreatedSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.check(Schema.isPattern(/[A-Za-z0-9_~.-]+/)).annotate({
      description: "The project's identifier.",
      jsonSchemaExamples: ['pet-shop'],
    }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ).annotate({ description: "The project's name.", jsonSchemaExamples: ['Pet shop'] }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The project's description.",
        jsonSchemaExamples: ['This project contains features related to the new pet shop.'],
      }),
    ),
    featureLimit: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'A limit on the number of features allowed in the project. `null` if no limit.',
        jsonSchemaExamples: [100],
      }),
    ),
    mode: Schema.optionalKey(
      Schema.Literals(['open', 'protected', 'private']).annotate({
        description: 'A mode of the project affecting what actions are possible in this project',
        jsonSchemaExamples: ['open'],
      }),
    ),
    defaultStickiness: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        jsonSchemaExamples: ['userId'],
      }),
    ),
    environments: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The environments enabled for the project.',
        jsonSchemaExamples: [['production', 'staging']],
      }),
    ),
    changeRequestEnvironments: Schema.Array(
      Schema.Struct({
        name: Schema.String.annotate({
          description: 'The name of the environment this change request configuration applies to.',
          jsonSchemaExamples: ['production'],
        }),
        requiredApprovals: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
          .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
          .annotate({
            description:
              'The number of approvals required for a change request to be fully approved and ready to applied in this environment. If no value is provided, it will be set to the default number, which is 1. The value must be greater than or equal to 1.',
            jsonSchemaExamples: [3],
          }),
      }),
    ).annotate({ description: 'The list of environments that have change requests enabled.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'description',
          'featureLimit',
          'mode',
          'defaultStickiness',
          'environments',
          'changeRequestEnvironments',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Details about the newly created project.' })

export type ProjectCreatedSchema = Schema.Schema.Type<typeof ProjectCreatedSchemaSchema>

export const ProjectRoleSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    project: Schema.String.annotate({
      description: 'The id of the project user and group count are counted for.',
      jsonSchemaExamples: ['project-a'],
    }),
    role: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Id of the role the user and group count are counted for.',
        jsonSchemaExamples: [3],
      }),
    ),
    userCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Number of users mapped to this project.',
        jsonSchemaExamples: [1],
      }),
    ),
    serviceAccountCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Number of service accounts mapped to this project.',
        jsonSchemaExamples: [1],
      }),
    ),
    groupCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Number of groups mapped to this project.',
        jsonSchemaExamples: [1],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['project', 'role', 'userCount', 'serviceAccountCount', 'groupCount'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'An overview of how many users and groups are mapped to the specified project with the specified role.',
  })

export type ProjectRoleSchema = Schema.Schema.Type<typeof ProjectRoleSchemaSchema>

export const ProjectRoleUsageSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    projects: Schema.optionalKey(
      Schema.Array(ProjectRoleSchemaSchema).annotate({
        description:
          'A collection of projects with counts of users and groups mapped to them with specified roles.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['projects'].includes(key))),
  )
  .annotate({
    description:
      'A collection of projects with counts of users and groups mapped to them with specified roles.',
  })

export type ProjectRoleUsageSchema = Schema.Schema.Type<typeof ProjectRoleUsageSchemaSchema>

export const RoleWithPermissionsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.annotate({ description: 'The role id', jsonSchemaExamples: [9] }),
    type: Schema.String.annotate({
      description:
        'A role can either be a global `root` role, or a `project` role or a `custom` project role or a custom global `root-custom` role',
      jsonSchemaExamples: ['root'],
    }),
    name: Schema.String.annotate({
      description: 'The name of the role',
      jsonSchemaExamples: ['Editor'],
    }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A more detailed description of the role and what use it's intended for",
        jsonSchemaExamples: [
          'Users with the editor role have access to most features in Unleash but can not manage users and roles in the global scope. Editors will be added as project owners when creating projects and get superuser rights within the context of these projects. Users with the editor role will also get access to most permissions on the default project by default.',
        ],
      }),
    ),
    permissions: Schema.Array(AdminPermissionSchemaSchema).annotate({
      description: 'A list of permissions assigned to this role',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'type', 'name', 'description', 'permissions'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A read model for the role and permissions to allow Unleash to decide what actions a role holder is allowed to perform',
  })

export type RoleWithPermissionsSchema = Schema.Schema.Type<typeof RoleWithPermissionsSchemaSchema>

export const RoleWithVersionSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The version of this schema',
      jsonSchemaExamples: [1],
    }),
    roles: RoleSchemaSchema.annotate({ description: 'A single role' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['version', 'roles'].includes(key)),
    ),
  )
  .annotate({ description: 'A single user role received after creation or update of a role' })

export type RoleWithVersionSchema = Schema.Schema.Type<typeof RoleWithVersionSchemaSchema>

export const RolesWithVersionSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The version of this schema',
      jsonSchemaExamples: [1],
    }),
    roles: Schema.Array(RoleSchemaSchema).annotate({ description: 'A list of roles' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['version', 'roles'].includes(key)),
    ),
  )
  .annotate({ description: 'A collection of user roles' })

export type RolesWithVersionSchema = Schema.Schema.Type<typeof RolesWithVersionSchemaSchema>

export const SamlSettingsSchemaSchema = Schema.Union([
  Schema.Struct({
    enabled: Schema.optionalKey(
      Schema.Literal(true).annotate({
        description: 'Whether to enable or disable SAML 2.0 for this instance',
        jsonSchemaExamples: [true],
      }),
    ),
    entityId: Schema.String.annotate({
      description: 'The SAML 2.0 entity ID',
      jsonSchemaExamples: ['http://localhost:8080/auth/realms/master'],
    }),
    signOnUrl: Schema.String.annotate({
      description: 'Which URL to use for Single Sign On',
      jsonSchemaExamples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
    }),
    certificate: Schema.String.annotate({
      description: 'The X509 certificate used to validate requests',
      jsonSchemaExamples: [
        'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
      ],
    }),
    signOutUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Which URL to use for Single Sign Out',
        jsonSchemaExamples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
      }),
    ),
    spCertificate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Signing certificate for sign out requests',
        jsonSchemaExamples: [
          'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
        ],
      }),
    ),
    autoCreate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
        jsonSchemaExamples: [true],
      }),
    ),
    emailDomains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A comma separated list of email domains that Unleash will auto create user accounts for.',
        jsonSchemaExamples: ['getunleash.io,unleash-hosted.com'],
      }),
    ),
    defaultRootRole: Schema.optionalKey(
      Schema.Literals(['Viewer', 'Editor', 'Admin']).annotate({
        description: 'Assign this root role to auto created users',
        jsonSchemaExamples: ['Editor'],
      }),
    ),
    defaultRootRoleId: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
        jsonSchemaExamples: [2],
      }),
    ),
    enableGroupSyncing: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
        jsonSchemaExamples: [false],
      }),
    ),
    groupJsonPath: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
        jsonSchemaExamples: ['groups'],
      }),
    ),
  }),
  Schema.Struct({
    enabled: Schema.optionalKey(
      Schema.Literal(false).annotate({
        description: 'Whether to enable or disable SAML 2.0 for this instance',
        jsonSchemaExamples: [false],
      }),
    ),
    entityId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The SAML 2.0 entity ID',
        jsonSchemaExamples: ['http://localhost:8080/auth/realms/master'],
      }),
    ),
    signOnUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Which URL to use for Single Sign On',
        jsonSchemaExamples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
      }),
    ),
    certificate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The X509 certificate used to validate requests',
        jsonSchemaExamples: [
          'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
        ],
      }),
    ),
    signOutUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Which URL to use for Single Sign Out',
        jsonSchemaExamples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
      }),
    ),
    spCertificate: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Signing certificate for sign out requests',
        jsonSchemaExamples: [
          'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
        ],
      }),
    ),
    autoCreate: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
        jsonSchemaExamples: [true],
      }),
    ),
    emailDomains: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A comma separated list of email domains that Unleash will auto create user accounts for.',
        jsonSchemaExamples: ['getunleash.io,unleash-hosted.com'],
      }),
    ),
    defaultRootRole: Schema.optionalKey(
      Schema.Literals(['Viewer', 'Editor', 'Admin']).annotate({
        description: 'Assign this root role to auto created users',
        jsonSchemaExamples: ['Editor'],
      }),
    ),
    defaultRootRoleId: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
        jsonSchemaExamples: [2],
      }),
    ),
    enableGroupSyncing: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
        jsonSchemaExamples: [false],
      }),
    ),
    groupJsonPath: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
        jsonSchemaExamples: ['groups'],
      }),
    ),
  }),
]).annotate({ description: 'Settings used to authenticate via SAML' })

export type SamlSettingsSchema = Schema.Schema.Type<typeof SamlSettingsSchemaSchema>

export const UpdateMilestoneStrategySchemaSchema = Schema.Struct({
  sortOrder: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The order of the strategy in the list in feature environment configuration',
    }),
  ),
  constraints: Schema.optionalKey(
    Schema.Array(ConstraintSchemaSchema).annotate({
      description:
        'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
    }),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A descriptive title for the strategy',
      jsonSchemaExamples: ['Gradual Rollout 25-Prod'],
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description:
        'A toggle to disable the strategy. defaults to true. Disabled strategies are not evaluated or returned to the SDKs',
      jsonSchemaExamples: [false],
    }),
  ),
  variants: Schema.optionalKey(
    Schema.Array(StrategyVariantSchemaSchema).annotate({ description: 'Strategy level variants' }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'A list of segment ids attached to the strategy',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
  parameters: Schema.optionalKey(ParametersSchemaSchema),
}).annotate({ description: 'Update a milestone strategy configuration for a feature flag' })

export type UpdateMilestoneStrategySchema = Schema.Schema.Type<
  typeof UpdateMilestoneStrategySchemaSchema
>

export const CreateSafeguardSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    impactMetric: Schema.Struct({
      metricName: Schema.String.annotate({
        description:
          'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
        jsonSchemaExamples: ['unleash_counter_feature_toggle_usage_total'],
      }),
      timeRange: Schema.Literals(['hour', 'day', 'week', 'month']).annotate({
        description: 'The time range for the metric data.',
        jsonSchemaExamples: ['day'],
      }),
      aggregationMode: Schema.Literals([
        'rps',
        'count',
        'avg',
        'sum',
        'p95',
        'p99',
        'p50',
      ]).annotate({
        description: 'The aggregation mode for the metric data.',
        jsonSchemaExamples: ['rps'],
      }),
      labelSelectors: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
        description: 'The selected labels and their values for filtering the metric data.',
        jsonSchemaExamples: [{ environment: ['development'], project: ['default'] }],
      }),
      source: Schema.optionalKey(
        Schema.Literals(['internal', 'external']).annotate({
          description:
            'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
          jsonSchemaExamples: ['internal'],
        }),
      ),
    }).annotate({
      description: 'Metric configuration that should be evaluated for the safeguard.',
    }),
    triggerCondition: SafeguardTriggerConditionSchemaSchema.annotate({
      description: 'The condition that triggers the safeguard.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['impactMetric', 'triggerCondition'].includes(key)),
    ),
  )
  .annotate({
    description: 'Request body to create a safeguard with metric-based alert condition.',
  })

export type CreateSafeguardSchema = Schema.Schema.Type<typeof CreateSafeguardSchemaSchema>

export const ChangeRequestCreateSchemaSchema = Schema.Union([
  Schema.Struct({
    action: Schema.Literal('updateSegment').annotate({ description: 'The name of this action.' }),
    payload: UpsertSegmentSchemaSchema,
  }),
  Schema.Struct({
    action: Schema.Literal('deleteSegment').annotate({ description: 'The name of this action.' }),
    payload: Schema.Struct({
      id: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The ID of the segment to delete.',
        jsonSchemaExamples: [1],
      }),
    }).annotate({ description: 'Required data to delete a segment.' }),
  }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('updateEnabled').annotate({ description: 'The name of this action.' }),
    payload: Schema.Struct({
      enabled: Schema.Boolean.annotate({
        description: 'The new state of the feature.',
        jsonSchemaExamples: [true],
      }),
      shouldActivateDisabledStrategies: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  }).annotate({ description: 'Update the enabled state for a feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('addStrategy').annotate({ description: 'The name of this action.' }),
    payload: CreateFeatureStrategySchemaSchema,
  }).annotate({ description: 'Add a strategy to the feature' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('updateMilestoneStrategy').annotate({
      description: 'The name of this action.',
    }),
    payload: UpdateMilestoneStrategySchemaSchema,
  }).annotate({ description: 'Update a milestone strategy belonging to this feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('updateStrategy').annotate({ description: 'The name of this action.' }),
    payload: UpdateFeatureStrategySchemaSchema,
  }).annotate({ description: 'Update a strategy belonging to this feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteStrategy').annotate({ description: 'The name of this action.' }),
    payload: Schema.Struct({
      id: Schema.String.annotate({
        description: 'The ID of the strategy to update.',
        jsonSchemaExamples: ['0103487d-8788-4cda-af59-0a68642dbc5a'],
      }),
    }),
  }).annotate({ description: 'Delete a strategy from this feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('archiveFeature').annotate({ description: 'The name of this action.' }),
  }).annotate({ description: 'Archive a feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('patchVariant').annotate({ description: 'The name of this action.' }),
    payload: Schema.Struct({ variants: Schema.Array(VariantSchemaSchema) }),
  }).annotate({ description: 'Update variants for this feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('reorderStrategy').annotate({ description: 'The name of this action.' }),
    payload: SetStrategySortOrderSchemaSchema,
  }).annotate({ description: 'Reorder strategies for this feature' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('addDependency').annotate({ description: 'The name of this action.' }),
    payload: CreateDependentFeatureSchemaSchema,
  }).annotate({ description: 'Add a parent feature dependency.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteDependency').annotate({
      description: 'The name of this action.',
    }),
  }).annotate({
    description: 'Remove a parent feature dependency or all dependencies if no payload.',
  }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('addReleasePlan').annotate({ description: 'The name of this action.' }),
    payload: ReleasePlanTemplateIdSchemaSchema,
  }).annotate({ description: 'Add a release plan to this feature environment.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('startMilestone').annotate({ description: 'The name of this action.' }),
    payload: Schema.Struct({
      milestoneId: Schema.String.annotate({
        description: 'The ID of the milestone to start. This ID is an ulid',
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
      planId: Schema.String.annotate({
        description: 'The ID of the release plan. This ID is an ulid',
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
    }).annotate({
      description: 'The ID of the release plan and which of its milestones to start.',
    }),
  }).annotate({ description: 'Start milestone of feature environment release plan.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteReleasePlan').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      planId: Schema.String.annotate({
        description: 'The Id of the release plan. This id is an ulid',
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
    }).annotate({ description: 'The Id of the release plan to remove.' }),
  }).annotate({ description: 'Remove a release plan from feature environment.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('changeMilestoneProgression').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      sourceMilestone: Schema.String.annotate({
        description: 'The ID of the source milestone',
        jsonSchemaExamples: ['01K7NXD655W7R89659K58RE07A'],
      }),
      targetMilestone: Schema.String.annotate({
        description: 'The ID of the target milestone',
        jsonSchemaExamples: ['11K7NXD655W7R89659K58RE07B'],
      }),
      transitionCondition: TransitionConditionSchemaSchema.annotate({
        description: 'The condition configuration for the transition',
      }),
    }),
  }).annotate({
    description: 'Create or update milestone progression from one milestone to another.',
  }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteMilestoneProgression').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      sourceMilestone: Schema.String.annotate({
        description: 'The ID of the source milestone with progression to delete.',
        jsonSchemaExamples: ['01K7NXD655W7R89659K58RE07A'],
      }),
    }),
  }).annotate({ description: 'Delete milestone progression.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('resumeMilestoneProgression').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      planId: Schema.String.annotate({
        description: "The release plan's unique identifier (ULID format)",
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
    }),
  }).annotate({ description: 'Resume paused milestone progressions for a release plan.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('changeReleasePlanSafeguard').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      planId: Schema.String.annotate({
        description: 'The ID of the release plan. This ID is an ulid',
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
      safeguard: CreateSafeguardSchemaSchema,
    }),
  }).annotate({ description: 'Create or update a safeguard for a release plan.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteReleasePlanSafeguard').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      planId: Schema.String.annotate({
        description: 'The ID of the release plan. This ID is an ulid',
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
      safeguardId: Schema.String.annotate({
        description: 'The ID of the safeguard to delete.',
        jsonSchemaExamples: ['01K7NXD655W7R89659K58RE07A'],
      }),
    }),
  }).annotate({ description: 'Delete a safeguard from a release plan.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('changeFeatureEnvSafeguard').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({ safeguard: CreateSafeguardSchemaSchema }),
  }).annotate({ description: 'Create or update a safeguard for a feature environment.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteFeatureEnvSafeguard').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      safeguardId: Schema.String.annotate({
        description: 'The ID of the safeguard to delete.',
        jsonSchemaExamples: ['01K7NXD655W7R89659K58RE07A'],
      }),
    }),
  }).annotate({ description: 'Delete a safeguard from a feature environment.' }),
]).annotate({
  description:
    'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single feature or segment change.',
})

export type ChangeRequestCreateSchema = Schema.Schema.Type<typeof ChangeRequestCreateSchemaSchema>

export const ChangeRequestOneOrManyCreateSchemaSchema = Schema.Union([
  Schema.Struct({
    action: Schema.Literal('updateSegment').annotate({ description: 'The name of this action.' }),
    payload: UpsertSegmentSchemaSchema,
  }),
  Schema.Struct({
    action: Schema.Literal('deleteSegment').annotate({ description: 'The name of this action.' }),
    payload: Schema.Struct({
      id: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The ID of the segment to delete.',
        jsonSchemaExamples: [1],
      }),
    }).annotate({ description: 'Required data to delete a segment.' }),
  }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('updateEnabled').annotate({ description: 'The name of this action.' }),
    payload: Schema.Struct({
      enabled: Schema.Boolean.annotate({
        description: 'The new state of the feature.',
        jsonSchemaExamples: [true],
      }),
      shouldActivateDisabledStrategies: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  }).annotate({ description: 'Update the enabled state for a feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('addStrategy').annotate({ description: 'The name of this action.' }),
    payload: CreateFeatureStrategySchemaSchema,
  }).annotate({ description: 'Add a strategy to the feature' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('updateMilestoneStrategy').annotate({
      description: 'The name of this action.',
    }),
    payload: UpdateMilestoneStrategySchemaSchema,
  }).annotate({ description: 'Update a milestone strategy belonging to this feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('updateStrategy').annotate({ description: 'The name of this action.' }),
    payload: UpdateFeatureStrategySchemaSchema,
  }).annotate({ description: 'Update a strategy belonging to this feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteStrategy').annotate({ description: 'The name of this action.' }),
    payload: Schema.Struct({
      id: Schema.String.annotate({
        description: 'The ID of the strategy to update.',
        jsonSchemaExamples: ['0103487d-8788-4cda-af59-0a68642dbc5a'],
      }),
    }),
  }).annotate({ description: 'Delete a strategy from this feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('archiveFeature').annotate({ description: 'The name of this action.' }),
  }).annotate({ description: 'Archive a feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('patchVariant').annotate({ description: 'The name of this action.' }),
    payload: Schema.Struct({ variants: Schema.Array(VariantSchemaSchema) }),
  }).annotate({ description: 'Update variants for this feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('reorderStrategy').annotate({ description: 'The name of this action.' }),
    payload: SetStrategySortOrderSchemaSchema,
  }).annotate({ description: 'Reorder strategies for this feature' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('addDependency').annotate({ description: 'The name of this action.' }),
    payload: CreateDependentFeatureSchemaSchema,
  }).annotate({ description: 'Add a parent feature dependency.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteDependency').annotate({
      description: 'The name of this action.',
    }),
  }).annotate({
    description: 'Remove a parent feature dependency or all dependencies if no payload.',
  }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('addReleasePlan').annotate({ description: 'The name of this action.' }),
    payload: ReleasePlanTemplateIdSchemaSchema,
  }).annotate({ description: 'Add a release plan to this feature environment.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('startMilestone').annotate({ description: 'The name of this action.' }),
    payload: Schema.Struct({
      milestoneId: Schema.String.annotate({
        description: 'The ID of the milestone to start. This ID is an ulid',
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
      planId: Schema.String.annotate({
        description: 'The ID of the release plan. This ID is an ulid',
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
    }).annotate({
      description: 'The ID of the release plan and which of its milestones to start.',
    }),
  }).annotate({ description: 'Start milestone of feature environment release plan.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteReleasePlan').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      planId: Schema.String.annotate({
        description: 'The Id of the release plan. This id is an ulid',
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
    }).annotate({ description: 'The Id of the release plan to remove.' }),
  }).annotate({ description: 'Remove a release plan from feature environment.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('changeMilestoneProgression').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      sourceMilestone: Schema.String.annotate({
        description: 'The ID of the source milestone',
        jsonSchemaExamples: ['01K7NXD655W7R89659K58RE07A'],
      }),
      targetMilestone: Schema.String.annotate({
        description: 'The ID of the target milestone',
        jsonSchemaExamples: ['11K7NXD655W7R89659K58RE07B'],
      }),
      transitionCondition: TransitionConditionSchemaSchema.annotate({
        description: 'The condition configuration for the transition',
      }),
    }),
  }).annotate({
    description: 'Create or update milestone progression from one milestone to another.',
  }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteMilestoneProgression').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      sourceMilestone: Schema.String.annotate({
        description: 'The ID of the source milestone with progression to delete.',
        jsonSchemaExamples: ['01K7NXD655W7R89659K58RE07A'],
      }),
    }),
  }).annotate({ description: 'Delete milestone progression.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('resumeMilestoneProgression').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      planId: Schema.String.annotate({
        description: "The release plan's unique identifier (ULID format)",
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
    }),
  }).annotate({ description: 'Resume paused milestone progressions for a release plan.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('changeReleasePlanSafeguard').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      planId: Schema.String.annotate({
        description: 'The ID of the release plan. This ID is an ulid',
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
      safeguard: CreateSafeguardSchemaSchema,
    }),
  }).annotate({ description: 'Create or update a safeguard for a release plan.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteReleasePlanSafeguard').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      planId: Schema.String.annotate({
        description: 'The ID of the release plan. This ID is an ulid',
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
      safeguardId: Schema.String.annotate({
        description: 'The ID of the safeguard to delete.',
        jsonSchemaExamples: ['01K7NXD655W7R89659K58RE07A'],
      }),
    }),
  }).annotate({ description: 'Delete a safeguard from a release plan.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('changeFeatureEnvSafeguard').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({ safeguard: CreateSafeguardSchemaSchema }),
  }).annotate({ description: 'Create or update a safeguard for a feature environment.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteFeatureEnvSafeguard').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      safeguardId: Schema.String.annotate({
        description: 'The ID of the safeguard to delete.',
        jsonSchemaExamples: ['01K7NXD655W7R89659K58RE07A'],
      }),
    }),
  }).annotate({ description: 'Delete a safeguard from a feature environment.' }),
  Schema.Array(ChangeRequestCreateSchemaSchema),
]).annotate({
  description: 'Either a single change or a list of changes to create a change request from.',
})

export type ChangeRequestOneOrManyCreateSchema = Schema.Schema.Type<
  typeof ChangeRequestOneOrManyCreateSchemaSchema
>

export const ChangeRequestChangeSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.annotate({ description: 'The ID of this change.', jsonSchemaExamples: [33] }),
    action: Schema.String.annotate({
      description: 'The kind of action that the change contains information about.',
      jsonSchemaExamples: ['updateStrategy'],
    }),
    conflict: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A description of the conflict caused by this change. Only present if there are any conflicts.',
        jsonSchemaExamples: ['Strategy has been deleted'],
      }),
    ),
    payload: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Boolean,
        Schema.Struct({}),
        Schema.Number,
        SetStrategySortOrderSchemaSchema,
      ]).annotate({ description: 'The data required to perform this action.' }),
    ),
    createdBy: Schema.optionalKey(
      Schema.Struct({
        username: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: "The user's username." }),
        ),
        imageUrl: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ).annotate({ description: "The URL where the user's image can be found." }),
        ),
      }).annotate({ description: 'The user who created this change.' }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When this change was suggested',
        jsonSchemaExamples: ['2023-07-31T13:22:03+02:00'],
      }),
    ),
    scheduleConflicts: Schema.optionalKey(
      Schema.Struct({
        changeRequests: Schema.Array(
          Schema.Struct({
            id: Schema.Number.annotate({ description: 'The ID of the change request.' }),
            title: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The title of the change request, if any. Only present if there is a title.',
              }),
            ),
          }),
        ).annotate({
          description:
            'The list of scheduled change requests that would cause conflict with this change.',
        }),
      }).annotate({
        description:
          'Information about scheduled change requests that would casue conflicts with this change if applied.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'action',
          'conflict',
          'payload',
          'createdBy',
          'createdAt',
          'scheduleConflicts',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A change request change, containing info about the type of change and the specific changes.',
  })

export type ChangeRequestChangeSchema = Schema.Schema.Type<typeof ChangeRequestChangeSchemaSchema>

export const ChangeRequestDefaultChangeSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.String.annotate({
      description: 'The kind of action this is.',
      jsonSchemaExamples: ['addStrategy'],
    }),
    payload: Schema.Struct({}).annotate({
      description: 'The necessary data to perform this change.',
      jsonSchemaExamples: [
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
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action', 'payload'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A description of a default change that will be applied with the change request to prevent invalid states.\n\nDefault changes are changes that are applied in addition to explicit user-specified changes when a change request is applied. Any default changes are applied in the background and are not a real part of the change request.',
  })

export type ChangeRequestDefaultChangeSchema = Schema.Schema.Type<
  typeof ChangeRequestDefaultChangeSchemaSchema
>

export const ChangeRequestFeatureSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of the feature',
      jsonSchemaExamples: ['my-feature'],
    }),
    conflict: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A string describing the conflicts related to this change. Only present if there are any conflicts on the feature level.',
        jsonSchemaExamples: ['Feature has been archived'],
      }),
    ),
    changes: Schema.Array(ChangeRequestChangeSchemaSchema).annotate({
      description:
        'List of changes inside change request. This list may be empty when listing all change requests for a project.',
    }),
    defaultChange: Schema.optionalKey(ChangeRequestDefaultChangeSchemaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'conflict', 'changes', 'defaultChange'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A feature and all its suggested changes.' })

export type ChangeRequestFeatureSchema = Schema.Schema.Type<typeof ChangeRequestFeatureSchemaSchema>

export const ChangeRequestCreateFeatureSchemaSchema = Schema.Union([
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('updateEnabled').annotate({ description: 'The name of this action.' }),
    payload: Schema.Struct({
      enabled: Schema.Boolean.annotate({
        description: 'The new state of the feature.',
        jsonSchemaExamples: [true],
      }),
      shouldActivateDisabledStrategies: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  }).annotate({ description: 'Update the enabled state for a feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('addStrategy').annotate({ description: 'The name of this action.' }),
    payload: CreateFeatureStrategySchemaSchema,
  }).annotate({ description: 'Add a strategy to the feature' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('updateMilestoneStrategy').annotate({
      description: 'The name of this action.',
    }),
    payload: UpdateMilestoneStrategySchemaSchema,
  }).annotate({ description: 'Update a milestone strategy belonging to this feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('updateStrategy').annotate({ description: 'The name of this action.' }),
    payload: UpdateFeatureStrategySchemaSchema,
  }).annotate({ description: 'Update a strategy belonging to this feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteStrategy').annotate({ description: 'The name of this action.' }),
    payload: Schema.Struct({
      id: Schema.String.annotate({
        description: 'The ID of the strategy to update.',
        jsonSchemaExamples: ['0103487d-8788-4cda-af59-0a68642dbc5a'],
      }),
    }),
  }).annotate({ description: 'Delete a strategy from this feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('archiveFeature').annotate({ description: 'The name of this action.' }),
  }).annotate({ description: 'Archive a feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('patchVariant').annotate({ description: 'The name of this action.' }),
    payload: Schema.Struct({ variants: Schema.Array(VariantSchemaSchema) }),
  }).annotate({ description: 'Update variants for this feature.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('reorderStrategy').annotate({ description: 'The name of this action.' }),
    payload: SetStrategySortOrderSchemaSchema,
  }).annotate({ description: 'Reorder strategies for this feature' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('addDependency').annotate({ description: 'The name of this action.' }),
    payload: CreateDependentFeatureSchemaSchema,
  }).annotate({ description: 'Add a parent feature dependency.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteDependency').annotate({
      description: 'The name of this action.',
    }),
  }).annotate({
    description: 'Remove a parent feature dependency or all dependencies if no payload.',
  }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('addReleasePlan').annotate({ description: 'The name of this action.' }),
    payload: ReleasePlanTemplateIdSchemaSchema,
  }).annotate({ description: 'Add a release plan to this feature environment.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('startMilestone').annotate({ description: 'The name of this action.' }),
    payload: Schema.Struct({
      milestoneId: Schema.String.annotate({
        description: 'The ID of the milestone to start. This ID is an ulid',
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
      planId: Schema.String.annotate({
        description: 'The ID of the release plan. This ID is an ulid',
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
    }).annotate({
      description: 'The ID of the release plan and which of its milestones to start.',
    }),
  }).annotate({ description: 'Start milestone of feature environment release plan.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteReleasePlan').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      planId: Schema.String.annotate({
        description: 'The Id of the release plan. This id is an ulid',
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
    }).annotate({ description: 'The Id of the release plan to remove.' }),
  }).annotate({ description: 'Remove a release plan from feature environment.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('changeMilestoneProgression').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      sourceMilestone: Schema.String.annotate({
        description: 'The ID of the source milestone',
        jsonSchemaExamples: ['01K7NXD655W7R89659K58RE07A'],
      }),
      targetMilestone: Schema.String.annotate({
        description: 'The ID of the target milestone',
        jsonSchemaExamples: ['11K7NXD655W7R89659K58RE07B'],
      }),
      transitionCondition: TransitionConditionSchemaSchema.annotate({
        description: 'The condition configuration for the transition',
      }),
    }),
  }).annotate({
    description: 'Create or update milestone progression from one milestone to another.',
  }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteMilestoneProgression').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      sourceMilestone: Schema.String.annotate({
        description: 'The ID of the source milestone with progression to delete.',
        jsonSchemaExamples: ['01K7NXD655W7R89659K58RE07A'],
      }),
    }),
  }).annotate({ description: 'Delete milestone progression.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('resumeMilestoneProgression').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      planId: Schema.String.annotate({
        description: "The release plan's unique identifier (ULID format)",
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
    }),
  }).annotate({ description: 'Resume paused milestone progressions for a release plan.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('changeReleasePlanSafeguard').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      planId: Schema.String.annotate({
        description: 'The ID of the release plan. This ID is an ulid',
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
      safeguard: CreateSafeguardSchemaSchema,
    }),
  }).annotate({ description: 'Create or update a safeguard for a release plan.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteReleasePlanSafeguard').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      planId: Schema.String.annotate({
        description: 'The ID of the release plan. This ID is an ulid',
        jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
      safeguardId: Schema.String.annotate({
        description: 'The ID of the safeguard to delete.',
        jsonSchemaExamples: ['01K7NXD655W7R89659K58RE07A'],
      }),
    }),
  }).annotate({ description: 'Delete a safeguard from a release plan.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('changeFeatureEnvSafeguard').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({ safeguard: CreateSafeguardSchemaSchema }),
  }).annotate({ description: 'Create or update a safeguard for a feature environment.' }),
  Schema.Struct({
    feature: Schema.String.annotate({
      description: 'The name of the feature that this change applies to.',
      jsonSchemaExamples: ['my-best-feature'],
    }),
    action: Schema.Literal('deleteFeatureEnvSafeguard').annotate({
      description: 'The name of this action.',
    }),
    payload: Schema.Struct({
      safeguardId: Schema.String.annotate({
        description: 'The ID of the safeguard to delete.',
        jsonSchemaExamples: ['01K7NXD655W7R89659K58RE07A'],
      }),
    }),
  }).annotate({ description: 'Delete a safeguard from a feature environment.' }),
]).annotate({
  description:
    'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single feature change.',
})

export type ChangeRequestCreateFeatureSchema = Schema.Schema.Type<
  typeof ChangeRequestCreateFeatureSchemaSchema
>

export const ChangeRequestCreateSegmentSchemaSchema = Schema.Union([
  Schema.Struct({
    action: Schema.Literal('updateSegment').annotate({ description: 'The name of this action.' }),
    payload: UpsertSegmentSchemaSchema,
  }),
  Schema.Struct({
    action: Schema.Literal('deleteSegment').annotate({ description: 'The name of this action.' }),
    payload: Schema.Struct({
      id: Schema.Number.check(Schema.isInt()).annotate({
        description: 'The ID of the segment to delete.',
        jsonSchemaExamples: [1],
      }),
    }).annotate({ description: 'Required data to delete a segment.' }),
  }),
]).annotate({
  description:
    'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single segment change.',
})

export type ChangeRequestCreateSegmentSchema = Schema.Schema.Type<
  typeof ChangeRequestCreateSegmentSchemaSchema
>

export const ChangeRequestApprovalSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    createdBy: Schema.Struct({
      id: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The ID of the user who gave this approval.',
          jsonSchemaExamples: [33],
        }),
      ),
      username: Schema.optionalKey(
        Schema.String.annotate({
          description: "The approving user's username.",
          jsonSchemaExamples: ['unleash-user'],
        }),
      ),
      imageUrl: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: "The URL where the user's image can be found.",
        }),
      ),
    }).annotate({ description: 'Information about the user who gave this approval.' }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the approval was given.',
      jsonSchemaExamples: ['2022-12-12T12:13:24.218Z'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['createdBy', 'createdAt'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Information about a [change request](https://docs.getunleash.io/concepts/change-requests) approval.',
  })

export type ChangeRequestApprovalSchema = Schema.Schema.Type<
  typeof ChangeRequestApprovalSchemaSchema
>

export const ChangeRequestEnvironmentConfigSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    environment: Schema.String.annotate({
      description: 'The environment that this configuration applies to.',
      jsonSchemaExamples: ['my-dev-environment'],
    }),
    type: Schema.String.annotate({
      description:
        'The [type of the environment](https://docs.getunleash.io/concepts/environments#environment-types) listed in `environment`.',
      jsonSchemaExamples: ['development'],
    }),
    changeRequestEnabled: Schema.Boolean.annotate({
      description: '`true` if this environment has change requests enabled, otherwise `false`.',
      jsonSchemaExamples: [true],
    }),
    requiredApprovals: Schema.NullOr(Schema.Number).annotate({
      description:
        'The number of approvals that are required for a change request to be fully approved and ready to be applied in this environment.',
      jsonSchemaExamples: [2],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['environment', 'type', 'changeRequestEnabled', 'requiredApprovals'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The [change request](https://docs.getunleash.io/concepts/change-requests) configuration for a specific environment.',
  })

export type ChangeRequestEnvironmentConfigSchema = Schema.Schema.Type<
  typeof ChangeRequestEnvironmentConfigSchemaSchema
>

export const ChangeRequestConfigSchemaSchema = Schema.Array(
  ChangeRequestEnvironmentConfigSchemaSchema,
).annotate({
  description:
    'A list of environment-specific [change request](https://docs.getunleash.io/concepts/change-requests) configurations.',
})

export type ChangeRequestConfigSchema = Schema.Schema.Type<typeof ChangeRequestConfigSchemaSchema>

export const ChangeRequestAddCommentSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    text: Schema.String.annotate({
      description: 'The content of the comment.',
      jsonSchemaExamples: ['This is a comment'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['text'].includes(key))))
  .annotate({
    description:
      'Data used to add a comment to a [change request](https://docs.getunleash.io/concepts/change-requests).',
  })

export type ChangeRequestAddCommentSchema = Schema.Schema.Type<
  typeof ChangeRequestAddCommentSchemaSchema
>

export const ChangeRequestCommentSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The comment's ID. Unique per change request.",
        jsonSchemaExamples: [33],
      }),
    ),
    text: Schema.String.annotate({
      description: 'The content of the comment.',
      jsonSchemaExamples: ['This is a comment'],
    }),
    createdBy: Schema.Struct({
      username: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "The user's username.",
          jsonSchemaExamples: ['unleash-user'],
        }),
      ),
      imageUrl: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ).annotate({ description: "The URL where the user's image can be found." }),
      ),
    }).annotate({ description: 'Information about the user who posted the comment' }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the comment was made.',
      jsonSchemaExamples: ['2022-12-12T12:13:24.218Z'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'text', 'createdBy', 'createdAt'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A comment belonging to a [change request](https://docs.getunleash.io/concepts/change-requests).',
  })

export type ChangeRequestCommentSchema = Schema.Schema.Type<typeof ChangeRequestCommentSchemaSchema>

export const UpdateChangeRequestEnvironmentConfigSchemaSchema = Schema.Struct({
  changeRequestsEnabled: Schema.Boolean.annotate({
    description: '`true` if change requests should be enabled, otherwise `false`.',
  }),
  requiredApprovals: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'The number of approvals required before a change request can be applied in this environment.',
      jsonSchemaExamples: [3],
    }),
  ),
}).annotate({ description: 'Data used to update change request in an environment' })

export type UpdateChangeRequestEnvironmentConfigSchema = Schema.Schema.Type<
  typeof UpdateChangeRequestEnvironmentConfigSchemaSchema
>

export const ChangeRequestSegmentChangeSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.annotate({ description: 'The ID of this change.', jsonSchemaExamples: [33] }),
    action: Schema.String.annotate({
      description: 'The kind of action that the change contains information about.',
      jsonSchemaExamples: ['updateStrategy'],
    }),
    conflict: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A description of the conflict caused by this change. Only present if there are any conflicts.',
        jsonSchemaExamples: ['Strategy has been deleted'],
      }),
    ),
    payload: Schema.Union([
      Schema.String,
      Schema.Boolean,
      Schema.Struct({}),
      Schema.Number,
      SetStrategySortOrderSchemaSchema,
    ]).annotate({ description: 'The data required to perform this action.' }),
    createdBy: Schema.optionalKey(
      Schema.Struct({
        username: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: "The user's username." }),
        ),
        imageUrl: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ).annotate({ description: "The URL where the user's image can be found." }),
        ),
      }).annotate({ description: 'The user who created this change.' }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When this change was suggested',
        jsonSchemaExamples: ['2023-07-31T13:22:03+02:00'],
      }),
    ),
    scheduleConflicts: Schema.optionalKey(
      Schema.Struct({
        changeRequests: Schema.Array(
          Schema.Struct({
            id: Schema.Number.annotate({ description: 'The ID of the change request.' }),
            title: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The title of the change request, if any. Only present if there is a title.',
              }),
            ),
          }),
        ).annotate({
          description:
            'The list of scheduled change requests that would cause conflict with this change.',
        }),
      }).annotate({
        description:
          'Information about scheduled change requests that would casue conflicts with this change if applied.',
      }),
    ),
    name: Schema.String.annotate({
      description: 'The current name of the segment',
      jsonSchemaExamples: ['beta-users'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'action',
          'conflict',
          'payload',
          'createdBy',
          'createdAt',
          'scheduleConflicts',
          'name',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A change request segment change, containing info about the type of segment change and the specific changes.',
  })

export type ChangeRequestSegmentChangeSchema = Schema.Schema.Type<
  typeof ChangeRequestSegmentChangeSchemaSchema
>

export const ChangeRequestSetApproversSchemaSchema = Schema.Struct({
  reviewers: Schema.Array(
    Schema.Number.annotate({
      description: 'The ids of users to request approval from.',
      jsonSchemaExamples: [1],
    }),
  ).annotate({
    description:
      'An array of user ids to request approval from. This will replace the current approvers.',
  }),
}).annotate({
  description:
    "Data used to update a [change request](https://docs.getunleash.io/concepts/change-requests)'s requested approvers.",
})

export type ChangeRequestSetApproversSchema = Schema.Schema.Type<
  typeof ChangeRequestSetApproversSchemaSchema
>

export const ChangeRequestScheduleSchemaSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      scheduledAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When this change request will be applied.',
        jsonSchemaExamples: ['2023-07-31T13:33:02Z'],
      }),
      status: Schema.Literal('pending').annotate({
        description: 'The status of the schedule.',
        jsonSchemaExamples: ['pending'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['scheduledAt', 'status'].includes(key)),
      ),
    )
    .annotate({ description: 'A pending schedule for a change request.' }),
  Schema.StructWithRest(
    Schema.Struct({
      scheduledAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When Unleash last attempted to apply this change request.',
        jsonSchemaExamples: ['2023-07-31T13:33:02Z'],
      }),
      status: Schema.Literal('failed').annotate({
        description: 'The status of the schedule.',
        jsonSchemaExamples: ['failed'],
      }),
      reason: Schema.String.annotate({
        description: 'The reason the scheduled failed to apply.',
        jsonSchemaExamples: ['conflicts'],
      }),
      failureReason: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The reason the scheduled failed to apply. Deprecated in favor of the `reason` property.',
          jsonSchemaExamples: ['conflicts'],
          jsonSchemaDeprecated: true,
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['scheduledAt', 'status', 'reason', 'failureReason'].includes(key),
        ),
      ),
    )
    .annotate({ description: 'A failed schedule for a change request.' }),
  Schema.StructWithRest(
    Schema.Struct({
      scheduledAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'When Unleash would have attempted to apply this change request if the schedule was not suspended.',
        jsonSchemaExamples: ['2023-07-31T13:33:02Z'],
      }),
      status: Schema.Literal('suspended').annotate({
        description: 'The status of the schedule.',
        jsonSchemaExamples: ['suspended'],
      }),
      reason: Schema.String.annotate({
        description: 'Why the schedule was suspended.',
        jsonSchemaExamples: [
          'The user who scheduled this change request (user id: 123) has been deleted from this Unleash instance.',
        ],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['scheduledAt', 'status', 'reason'].includes(key)),
      ),
    )
    .annotate({ description: 'A suspended schedule for a change request.' }),
]).annotate({
  description:
    "A schedule for a change request's application. The schedule can either be pending, failed, or suspended. The schedule will always contain the state of the schedule and the last scheduled time, but other data varies between the different states.",
})

export type ChangeRequestScheduleSchema = Schema.Schema.Type<
  typeof ChangeRequestScheduleSchemaSchema
>

export const ChangeRequestSchemaSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.Number.annotate({
        description: "This change requests's ID.",
        jsonSchemaExamples: [3],
      }),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description: "A title describing the change request's content.",
          jsonSchemaExamples: ['Increasing gradual rollout'],
        }),
      ),
      environment: Schema.String.annotate({
        description: 'The environment in which the changes should be applied.',
        jsonSchemaExamples: ['development'],
      }),
      minApprovals: Schema.Number.annotate({
        description:
          'The minimum number of approvals required before this change request can be applied.',
        jsonSchemaExamples: [2],
      }),
      project: Schema.String.annotate({
        description: 'The project this change request belongs to.',
        jsonSchemaExamples: ['unleash-project'],
      }),
      features: Schema.Array(ChangeRequestFeatureSchemaSchema).annotate({
        description: 'The list of features and their changes that relate to this change request.',
      }),
      segments: Schema.Array(ChangeRequestSegmentChangeSchemaSchema).annotate({
        description: 'The list of segments and their changes that relate to this change request.',
      }),
      approvals: Schema.optionalKey(
        Schema.Array(ChangeRequestApprovalSchemaSchema).annotate({
          description: 'A list of approvals that this change request has received.',
        }),
      ),
      rejections: Schema.optionalKey(
        Schema.Array(ChangeRequestApprovalSchemaSchema).annotate({
          description: 'A list of rejections that this change request has received. ',
        }),
      ),
      comments: Schema.optionalKey(
        Schema.Array(ChangeRequestCommentSchemaSchema).annotate({
          description: 'All comments that have been made on this change request.',
        }),
      ),
      createdBy: Schema.Struct({
        username: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Hunter'] }),
        ),
        imageUrl: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ).annotate({ description: "The URL of the user's profile image." }),
        ),
      }).annotate({ description: 'The user who created this change request.' }),
      createdAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When this change request was created.',
        jsonSchemaExamples: ['2023-07-31T13:33:02Z'],
      }),
      stateTimestamps: Schema.Record(
        Schema.String,
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-08-01T10:15:30Z'] }),
      ).annotate({
        description:
          'A mapping of each state this change request has entered to the most recent time when it entered that state. If a change request has entered the same state multiple times, only the most recent timestamp will be included.',
        jsonSchemaExamples: [
          {
            Draft: '2023-07-31T13:33:02Z',
            'In review': '2023-08-01T10:15:30Z',
            Approved: '2023-08-02T09:01:00Z',
          },
        ],
      }),
      state: Schema.Literals([
        'Draft',
        'In review',
        'Approved',
        'Applied',
        'Cancelled',
        'Rejected',
      ]).annotate({ description: 'The current state of the change request.' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'title',
          'environment',
          'minApprovals',
          'project',
          'features',
          'segments',
          'approvals',
          'rejections',
          'comments',
          'createdBy',
          'createdAt',
          'stateTimestamps',
          'state',
        ].includes(key),
      ),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.Number.annotate({
        description: "This change requests's ID.",
        jsonSchemaExamples: [3],
      }),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description: "A title describing the change request's content.",
          jsonSchemaExamples: ['Increasing gradual rollout'],
        }),
      ),
      environment: Schema.String.annotate({
        description: 'The environment in which the changes should be applied.',
        jsonSchemaExamples: ['development'],
      }),
      minApprovals: Schema.Number.annotate({
        description:
          'The minimum number of approvals required before this change request can be applied.',
        jsonSchemaExamples: [2],
      }),
      project: Schema.String.annotate({
        description: 'The project this change request belongs to.',
        jsonSchemaExamples: ['unleash-project'],
      }),
      features: Schema.Array(ChangeRequestFeatureSchemaSchema).annotate({
        description: 'The list of features and their changes that relate to this change request.',
      }),
      segments: Schema.Array(ChangeRequestSegmentChangeSchemaSchema).annotate({
        description: 'The list of segments and their changes that relate to this change request.',
      }),
      approvals: Schema.optionalKey(
        Schema.Array(ChangeRequestApprovalSchemaSchema).annotate({
          description: 'A list of approvals that this change request has received.',
        }),
      ),
      rejections: Schema.optionalKey(
        Schema.Array(ChangeRequestApprovalSchemaSchema).annotate({
          description: 'A list of rejections that this change request has received. ',
        }),
      ),
      comments: Schema.optionalKey(
        Schema.Array(ChangeRequestCommentSchemaSchema).annotate({
          description: 'All comments that have been made on this change request.',
        }),
      ),
      createdBy: Schema.Struct({
        username: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Hunter'] }),
        ),
        imageUrl: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ).annotate({ description: "The URL of the user's profile image." }),
        ),
      }).annotate({ description: 'The user who created this change request.' }),
      createdAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When this change request was created.',
        jsonSchemaExamples: ['2023-07-31T13:33:02Z'],
      }),
      stateTimestamps: Schema.Record(
        Schema.String,
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2023-08-01T10:15:30Z'] }),
      ).annotate({
        description:
          'A mapping of each state this change request has entered to the most recent time when it entered that state. If a change request has entered the same state multiple times, only the most recent timestamp will be included.',
        jsonSchemaExamples: [
          {
            Draft: '2023-07-31T13:33:02Z',
            'In review': '2023-08-01T10:15:30Z',
            Approved: '2023-08-02T09:01:00Z',
          },
        ],
      }),
      state: Schema.Literal('Scheduled').annotate({
        description: 'The current state of the change request.',
      }),
      schedule: ChangeRequestScheduleSchemaSchema,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'title',
          'environment',
          'minApprovals',
          'project',
          'features',
          'segments',
          'approvals',
          'rejections',
          'comments',
          'createdBy',
          'createdAt',
          'stateTimestamps',
          'state',
          'schedule',
        ].includes(key),
      ),
    ),
  ),
]).annotate({
  description: 'A [change request](https://docs.getunleash.io/concepts/change-requests)',
})

export type ChangeRequestSchema = Schema.Schema.Type<typeof ChangeRequestSchemaSchema>

export const ChangeRequestSearchItemSchemaSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.Number.annotate({
        description: 'Unique identifier for the change request.',
        jsonSchemaExamples: [1368],
      }),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Title of the change request. Only present if a custom title is set for this change request.',
          jsonSchemaExamples: ['Increase rollout to 65%'],
        }),
      ),
      environment: Schema.String.annotate({
        description: 'Environment where the change request applies.',
        jsonSchemaExamples: ['production'],
      }),
      project: Schema.String.annotate({
        description: 'Project ID where the change request belongs.',
        jsonSchemaExamples: ['dx'],
      }),
      createdBy: Schema.StructWithRest(
        Schema.Struct({
          id: Schema.Number.annotate({
            description: 'Unique identifier of the user.',
            jsonSchemaExamples: [42],
          }),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Username of the user.',
              jsonSchemaExamples: ['Tymek Czech'],
            }),
          ),
          imageUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Avatar image URL for the user.',
              jsonSchemaExamples: [
                'https://gravatar.com/avatar/8f5a1ce5f210eb56f8d9a2ba1a5940c224c916d5e91159d4036fb46cc6d059dd?s=42&d=retro&r=g',
              ],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'username', 'imageUrl'].includes(key)),
          ),
        )
        .annotate({ description: 'User who created the change request.' }),
      createdAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Date and time when the change request was created.',
        jsonSchemaExamples: ['2025-04-30T13:04:48.482Z'],
      }),
      features: Schema.Array(Schema.String).annotate({
        description: 'List of feature names affected by this change request.',
        jsonSchemaExamples: [['feature-a', 'feature-b']],
      }),
      segments: Schema.Array(Schema.String).annotate({
        description: 'List of segment names affected by this change request.',
        jsonSchemaExamples: [['segment-a', 'segment-b']],
      }),
      state: Schema.Literals([
        'Draft',
        'Approved',
        'In review',
        'Applied',
        'Rejected',
        'Cancelled',
      ]).annotate({
        description: 'The current state of the change request.',
        jsonSchemaExamples: ['Applied'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'title',
          'environment',
          'project',
          'createdBy',
          'createdAt',
          'features',
          'segments',
          'state',
        ].includes(key),
      ),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.Number.annotate({
        description: 'Unique identifier for the change request.',
        jsonSchemaExamples: [1368],
      }),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Title of the change request. Only present if a custom title is set for this change request.',
          jsonSchemaExamples: ['Increase rollout to 65%'],
        }),
      ),
      environment: Schema.String.annotate({
        description: 'Environment where the change request applies.',
        jsonSchemaExamples: ['production'],
      }),
      project: Schema.String.annotate({
        description: 'Project ID where the change request belongs.',
        jsonSchemaExamples: ['dx'],
      }),
      createdBy: Schema.StructWithRest(
        Schema.Struct({
          id: Schema.Number.annotate({
            description: 'Unique identifier of the user.',
            jsonSchemaExamples: [42],
          }),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Username of the user.',
              jsonSchemaExamples: ['Tymek Czech'],
            }),
          ),
          imageUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Avatar image URL for the user.',
              jsonSchemaExamples: [
                'https://gravatar.com/avatar/8f5a1ce5f210eb56f8d9a2ba1a5940c224c916d5e91159d4036fb46cc6d059dd?s=42&d=retro&r=g',
              ],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'username', 'imageUrl'].includes(key)),
          ),
        )
        .annotate({ description: 'User who created the change request.' }),
      createdAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Date and time when the change request was created.',
        jsonSchemaExamples: ['2025-04-30T13:04:48.482Z'],
      }),
      features: Schema.Array(Schema.String).annotate({
        description: 'List of feature names affected by this change request.',
        jsonSchemaExamples: [['feature-a', 'feature-b']],
      }),
      segments: Schema.Array(Schema.String).annotate({
        description: 'List of segment names affected by this change request.',
        jsonSchemaExamples: [['segment-a', 'segment-b']],
      }),
      state: Schema.Literal('Scheduled').annotate({
        description: 'The current state of the change request.',
        jsonSchemaExamples: ['Scheduled'],
      }),
      schedule: ChangeRequestScheduleSchemaSchema,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'title',
          'environment',
          'project',
          'createdBy',
          'createdAt',
          'features',
          'segments',
          'state',
          'schedule',
        ].includes(key),
      ),
    ),
  ),
]).annotate({ description: 'A single change request item in search results.' })

export type ChangeRequestSearchItemSchema = Schema.Schema.Type<
  typeof ChangeRequestSearchItemSchemaSchema
>

export const ChangeRequestSearchResponseSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    changeRequests: Schema.Array(ChangeRequestSearchItemSchemaSchema).annotate({
      description: 'List of change requests matching the search criteria.',
    }),
    total: Schema.Number.annotate({
      description: 'Total number of change requests matching the search criteria.',
      jsonSchemaExamples: [42],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['changeRequests', 'total'].includes(key)),
    ),
  )
  .annotate({ description: 'Response containing a list of change requests and total count.' })

export type ChangeRequestSearchResponseSchema = Schema.Schema.Type<
  typeof ChangeRequestSearchResponseSchemaSchema
>

export const ChangeRequestsCountSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    total: Schema.Number.annotate({
      description: 'The number of total change requests in this project',
      jsonSchemaExamples: [10],
    }),
    applied: Schema.Number.annotate({
      description: 'The number of applied change requests',
      jsonSchemaExamples: [5],
    }),
    rejected: Schema.Number.annotate({
      description: 'The number of rejected change requests',
      jsonSchemaExamples: [2],
    }),
    reviewRequired: Schema.Number.annotate({
      description: 'The number of change requests awaiting the review',
      jsonSchemaExamples: [2],
    }),
    approved: Schema.Number.annotate({
      description: 'The number of approved change requests',
      jsonSchemaExamples: [1],
    }),
    scheduled: Schema.Number.annotate({
      description: 'The number of scheduled change requests',
      jsonSchemaExamples: [1],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['total', 'applied', 'rejected', 'reviewRequired', 'approved', 'scheduled'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Count of change requests in different stages of the [process](https://docs.getunleash.io/concepts/change-requests#change-request-flow).',
  })

export type ChangeRequestsCountSchema = Schema.Schema.Type<typeof ChangeRequestsCountSchemaSchema>

export const ChangeRequestsSchemaSchema = Schema.Array(
  Schema.Union([
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.Number.annotate({
          description: "This change requests's ID.",
          jsonSchemaExamples: [3],
        }),
        title: Schema.optionalKey(
          Schema.String.annotate({
            description: "A title describing the change request's content.",
            jsonSchemaExamples: ['Increasing gradual rollout'],
          }),
        ),
        environment: Schema.String.annotate({
          description: 'The environment in which the changes should be applied.',
          jsonSchemaExamples: ['development'],
        }),
        minApprovals: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The minimum number of approvals required before this change request can be applied.',
            jsonSchemaExamples: [2],
            jsonSchemaDeprecated: true,
          }),
        ),
        project: Schema.String.annotate({
          description: 'The project this change request belongs to.',
          jsonSchemaExamples: ['unleash-project'],
        }),
        features: Schema.Array(ChangeRequestFeatureSchemaSchema).annotate({
          description: 'The list of features and their changes that relate to this change request.',
        }),
        segments: Schema.Array(ChangeRequestSegmentChangeSchemaSchema).annotate({
          description: 'The list of segments and their changes that relate to this change request.',
        }),
        approvals: Schema.optionalKey(
          Schema.Array(ChangeRequestApprovalSchemaSchema).annotate({
            description: 'A list of approvals that this change request has received.',
            jsonSchemaDeprecated: true,
          }),
        ),
        rejections: Schema.optionalKey(
          Schema.Array(ChangeRequestApprovalSchemaSchema).annotate({
            description: 'A list of rejections that this change request has received. ',
            jsonSchemaDeprecated: true,
          }),
        ),
        comments: Schema.optionalKey(
          Schema.Array(ChangeRequestCommentSchemaSchema).annotate({
            description: 'All comments that have been made on this change request.',
            jsonSchemaDeprecated: true,
          }),
        ),
        createdBy: Schema.Struct({
          username: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Hunter'] }),
          ),
          imageUrl: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ description: "The URL of the user's profile image." }),
          ),
        }).annotate({ description: 'The user who created this change request.' }),
        createdAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'When this change request was created.',
          jsonSchemaExamples: ['2023-07-31T13:33:02Z'],
        }),
        state: Schema.Literals([
          'Draft',
          'In review',
          'Approved',
          'Applied',
          'Cancelled',
          'Rejected',
        ]).annotate({ description: 'The current state of the change request.' }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'title',
            'environment',
            'minApprovals',
            'project',
            'features',
            'segments',
            'approvals',
            'rejections',
            'comments',
            'createdBy',
            'createdAt',
            'state',
          ].includes(key),
        ),
      ),
    ),
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.Number.annotate({
          description: "This change requests's ID.",
          jsonSchemaExamples: [3],
        }),
        title: Schema.optionalKey(
          Schema.String.annotate({
            description: "A title describing the change request's content.",
            jsonSchemaExamples: ['Increasing gradual rollout'],
          }),
        ),
        environment: Schema.String.annotate({
          description: 'The environment in which the changes should be applied.',
          jsonSchemaExamples: ['development'],
        }),
        minApprovals: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'The minimum number of approvals required before this change request can be applied.',
            jsonSchemaExamples: [2],
            jsonSchemaDeprecated: true,
          }),
        ),
        project: Schema.String.annotate({
          description: 'The project this change request belongs to.',
          jsonSchemaExamples: ['unleash-project'],
        }),
        features: Schema.Array(ChangeRequestFeatureSchemaSchema).annotate({
          description: 'The list of features and their changes that relate to this change request.',
        }),
        segments: Schema.Array(ChangeRequestSegmentChangeSchemaSchema).annotate({
          description: 'The list of segments and their changes that relate to this change request.',
        }),
        approvals: Schema.optionalKey(
          Schema.Array(ChangeRequestApprovalSchemaSchema).annotate({
            description: 'A list of approvals that this change request has received.',
            jsonSchemaDeprecated: true,
          }),
        ),
        rejections: Schema.optionalKey(
          Schema.Array(ChangeRequestApprovalSchemaSchema).annotate({
            description: 'A list of rejections that this change request has received. ',
            jsonSchemaDeprecated: true,
          }),
        ),
        comments: Schema.optionalKey(
          Schema.Array(ChangeRequestCommentSchemaSchema).annotate({
            description: 'All comments that have been made on this change request.',
            jsonSchemaDeprecated: true,
          }),
        ),
        createdBy: Schema.Struct({
          username: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Hunter'] }),
          ),
          imageUrl: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ description: "The URL of the user's profile image." }),
          ),
        }).annotate({ description: 'The user who created this change request.' }),
        createdAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'When this change request was created.',
          jsonSchemaExamples: ['2023-07-31T13:33:02Z'],
        }),
        state: Schema.Literal('Scheduled').annotate({
          description: 'The current state of the change request.',
        }),
        schedule: ChangeRequestScheduleSchemaSchema,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'title',
            'environment',
            'minApprovals',
            'project',
            'features',
            'segments',
            'approvals',
            'rejections',
            'comments',
            'createdBy',
            'createdAt',
            'state',
            'schedule',
          ].includes(key),
        ),
      ),
    ),
  ]).annotate({ description: 'A simplified change request overview' }),
).annotate({ description: 'A list of change requests' })

export type ChangeRequestsSchema = Schema.Schema.Type<typeof ChangeRequestsSchemaSchema>

export const ChangeRequestUpdateTitleSchemaSchema = Schema.Struct({
  title: Schema.String.annotate({
    description: 'The new title to use for this change request.',
    jsonSchemaExamples: ['Increasing gradual rollout'],
  }),
}).annotate({
  description:
    "Data used to update a [change request](https://docs.getunleash.io/concepts/change-requests)'s title.",
})

export type ChangeRequestUpdateTitleSchema = Schema.Schema.Type<
  typeof ChangeRequestUpdateTitleSchemaSchema
>

export const ScheduledChangeRequestViewModelSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.annotate({ description: 'The change request id', jsonSchemaExamples: [1] }),
    environment: Schema.String.annotate({
      description: 'The environment of the change request',
      jsonSchemaExamples: ['production'],
    }),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The change request title',
        jsonSchemaExamples: ['My awesome change'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'environment', 'title'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A change request view model, used in the UI to identify change requests in conflict',
  })

export type ScheduledChangeRequestViewModelSchema = Schema.Schema.Type<
  typeof ScheduledChangeRequestViewModelSchemaSchema
>

export const ChangeRequestScheduledQueryParamsSchemaSchema = Schema.Struct({
  feature: Schema.optionalKey(
    Schema.Union([
      Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['myFeature1', 'myFeature2']] }),
      Schema.String.annotate({ jsonSchemaExamples: ['myFeature'] }),
    ]).annotate({ description: 'The name of one or more feature flags.' }),
  ),
  strategyId: Schema.optionalKey(
    Schema.Union([
      Schema.Array(Schema.String).annotate({
        jsonSchemaExamples: [['976ecee6-7629-4d5d-96dd-859c2cb15b89']],
      }),
      Schema.String.annotate({ jsonSchemaExamples: ['976ecee6-7629-4d5d-96dd-859c2cb15b89'] }),
    ]).annotate({ description: 'One or more strategy IDs.' }),
  ),
  variantForFlag: Schema.optionalKey(
    Schema.Union([
      Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['MyFeature1', 'MyFeature2']] }),
      Schema.String.annotate({ jsonSchemaExamples: ['MyFeature1'] }),
    ]).annotate({
      description:
        "One or more features whose variants have been changed in a scheduled change request. This applies to flag-level variants. For changes to strategy variants, use the `strategyId` query parameter with the relevant strategy's ID.",
    }),
  ),
}).annotate({
  description:
    'Query parameters used to modify the list of scheduled change requests returned. For each parameter you add, the list will add any scheduled change requests matching that parameter.',
})

export type ChangeRequestScheduledQueryParamsSchema = Schema.Schema.Type<
  typeof ChangeRequestScheduledQueryParamsSchemaSchema
>

export const ChangeRequestScheduledResultSchemaSchema = Schema.Array(
  ScheduledChangeRequestViewModelSchemaSchema,
).annotate({ description: 'A list of scheduled change request view models' })

export type ChangeRequestScheduledResultSchema = Schema.Schema.Type<
  typeof ChangeRequestScheduledResultSchemaSchema
>

export const UpdateEnvironmentSchemaSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Updates the type of environment (i.e. development or production).',
    }),
  ),
  sortOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Changes the sort order of this environment.',
    }),
  ),
  requiredApprovals: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'Experimental field. The number of approvals required before a change request can be applied in this environment.',
      jsonSchemaExamples: [3],
    }),
  ),
}).annotate({
  description:
    'Data used to update an [environment](https://docs.getunleash.io/concepts/environments).',
})

export type UpdateEnvironmentSchema = Schema.Schema.Type<typeof UpdateEnvironmentSchemaSchema>

export const UpdateProjectSchemaSchema = Schema.Struct({
  name: Schema.String.check(Schema.isPattern(/^(?!\s*$).+/)).annotate({
    description:
      'The new name of the project. The name must contain at least one non-whitespace character.',
    jsonSchemaExamples: ['my-renamed-project'],
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A new description for the project',
      jsonSchemaExamples: ['Anything related to the new UI'],
    }),
  ),
  mode: Schema.optionalKey(
    Schema.Literals(['open', 'protected', 'private']).annotate({
      description: 'A mode of the project affecting what actions are possible in this project',
      jsonSchemaExamples: ['open'],
    }),
  ),
  defaultStickiness: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
      jsonSchemaExamples: ['userId'],
    }),
  ),
}).annotate({
  description: 'Data used to update a [project](https://docs.getunleash.io/concepts/projects)',
})

export type UpdateProjectSchema = Schema.Schema.Type<typeof UpdateProjectSchemaSchema>

export const UpdateProjectEnterpriseSettingsSchemaSchema = Schema.Struct({
  mode: Schema.optionalKey(
    Schema.Literals(['open', 'protected', 'private']).annotate({
      description: 'A mode of the project affecting what actions are possible in this project',
      jsonSchemaExamples: ['open'],
    }),
  ),
  featureNaming: Schema.optionalKey(CreateFeatureNamingPatternSchemaSchema),
  linkTemplates: Schema.optionalKey(
    Schema.Array(ProjectLinkTemplateSchemaSchema).annotate({
      description: 'A list of link templates that can be automatically added to new feature flags.',
    }),
  ),
}).annotate({
  description:
    'Data used to update a [project](https://docs.getunleash.io/concepts/projects) settings',
})

export type UpdateProjectEnterpriseSettingsSchema = Schema.Schema.Type<
  typeof UpdateProjectEnterpriseSettingsSchemaSchema
>

export const ValidateProjectSchemaSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The project ID to validate',
    jsonSchemaExamples: ['new-project-id'],
  }),
}).annotate({ description: 'Data used to validate a project ID' })

export type ValidateProjectSchema = Schema.Schema.Type<typeof ValidateProjectSchemaSchema>

export const ProjectSettingsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    defaultStickiness: Schema.NullOr(
      Schema.Literals(['default', 'sessionId', 'userId', 'random']),
    ).annotate({
      description:
        'The [default stickiness for this project](https://docs.getunleash.io/concepts/stickiness#project-default-stickiness)',
    }),
    mode: Schema.NullOr(Schema.Literals(['open', 'protected'])).annotate({
      description:
        "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode).",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['defaultStickiness', 'mode'].includes(key)),
    ),
  )
  .annotate({ description: 'Project settings for a given project' })

export type ProjectSettingsSchema = Schema.Schema.Type<typeof ProjectSettingsSchemaSchema>

export const ChangeRequestStateSchemaSchema = Schema.Union([
  Schema.Struct({
    state: Schema.Literals([
      'Draft',
      'In review',
      'Approved',
      'Applied',
      'Cancelled',
      'Rejected',
    ]).annotate({ description: 'The new desired state for the change request' }),
    comment: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Any comments accompanying the state changed. Used when sending a draft to review.',
        jsonSchemaExamples: ['This is a comment for my change request'],
      }),
    ),
  }),
  Schema.Struct({
    state: Schema.Literal('Scheduled').annotate({
      description: 'The new desired state for the change request',
    }),
    scheduledAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time at which the change request should be applied.' }),
    comment: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Any comments accompanying the state changed. Used when sending a draft to review.',
        jsonSchemaExamples: ['This is a comment for my change request'],
      }),
    ),
  }),
]).annotate({
  description:
    'Data used to update the state of a [change request](https://docs.getunleash.io/concepts/change-requests).',
})

export type ChangeRequestStateSchema = Schema.Schema.Type<typeof ChangeRequestStateSchemaSchema>

export const ServiceAccountSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.annotate({
      description: 'The service account id',
      jsonSchemaExamples: [54321],
    }),
    isAPI: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Deprecated: for internal use only, should not be exposed through the API',
        jsonSchemaExamples: [false],
        jsonSchemaDeprecated: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The name of the service account',
        jsonSchemaExamples: ['My Service Account'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.String.annotate({
        description: "Deprecated: service accounts don't have emails associated with them",
        jsonSchemaExamples: ['noemail@getunleash.io'],
        jsonSchemaDeprecated: true,
      }),
    ),
    username: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The service account username',
        jsonSchemaExamples: ['my-service-account'],
      }),
    ),
    imageUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The service account image url',
        jsonSchemaExamples: ['https://example.com/my-service-account.png'],
      }),
    ),
    inviteLink: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Deprecated: service accounts cannot be invited via an invitation link',
        jsonSchemaExamples: ['https://example.com/invite-link'],
        jsonSchemaDeprecated: true,
      }),
    ),
    loginAttempts: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Deprecated: service accounts cannot log in to Unleash',
        jsonSchemaExamples: [0],
        jsonSchemaDeprecated: true,
      }),
    ),
    emailSent: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Deprecated: internal use only',
        jsonSchemaExamples: [false],
        jsonSchemaDeprecated: true,
      }),
    ),
    rootRole: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The root role id associated with the service account',
        jsonSchemaExamples: [1],
      }),
    ),
    seenAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          "Deprecated. This property is always `null`. To find out when a service account was last seen, check its `tokens` list and refer to each token's `lastSeen` property instead.",
        jsonSchemaExamples: [null],
        jsonSchemaDeprecated: true,
      }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The service account creation date',
        jsonSchemaExamples: ['2021-01-01T00:00:00.000Z'],
      }),
    ),
    tokens: Schema.optionalKey(
      Schema.Array(PatSchemaSchema).annotate({
        description: 'The list of tokens associated with the service account',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'isAPI',
          'name',
          'email',
          'username',
          'imageUrl',
          'inviteLink',
          'loginAttempts',
          'emailSent',
          'rootRole',
          'seenAt',
          'createdAt',
          'tokens',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Represents a [service account](https://docs.getunleash.io/concepts/service-accounts). Service accounts are used to let systems interact with the Unleash API.',
  })

export type ServiceAccountSchema = Schema.Schema.Type<typeof ServiceAccountSchemaSchema>

export const ServiceAccountsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    serviceAccounts: Schema.Array(ServiceAccountSchemaSchema).annotate({
      description: 'A list of service accounts',
    }),
    rootRoles: Schema.optionalKey(
      Schema.Array(RoleSchemaSchema).annotate({
        description:
          'A list of root roles that are referenced from service account objects in the `serviceAccounts` list',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['serviceAccounts', 'rootRoles'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Represents a list of service accounts, and includes a list of root roles they reference',
  })

export type ServiceAccountsSchema = Schema.Schema.Type<typeof ServiceAccountsSchemaSchema>

export const CreateServiceAccountSchemaSchema = Schema.Struct({
  username: Schema.String.annotate({
    description: 'The username of the service account',
    jsonSchemaExamples: ['service-account-1'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the service account',
    jsonSchemaExamples: ['Service Account 1'],
  }),
  rootRole: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The id of the root role for the service account',
    jsonSchemaExamples: [1],
  }),
}).annotate({ description: 'Describes the properties required to create a new service account' })

export type CreateServiceAccountSchema = Schema.Schema.Type<typeof CreateServiceAccountSchemaSchema>

export const UpdateServiceAccountSchemaSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the service account',
      jsonSchemaExamples: ['Service Account 1'],
    }),
  ),
  rootRole: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of the root role for the service account',
      jsonSchemaExamples: [1],
    }),
  ),
}).annotate({ description: 'Describes the properties required to update a service account' })

export type UpdateServiceAccountSchema = Schema.Schema.Type<typeof UpdateServiceAccountSchemaSchema>

export const NotificationsSchemaSchema = Schema.Array(
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.Number.annotate({
        description: 'The id of this notification',
        jsonSchemaExamples: [1],
      }),
      message: Schema.String.annotate({
        description: 'The actual notification message',
        jsonSchemaExamples: ['Your change request got approved'],
      }),
      link: Schema.String.annotate({
        description: 'The link to change request or feature flag the notification refers to',
        jsonSchemaExamples: ['/myunleash/projects/myproject/change-requests/46'],
      }),
      notificationType: Schema.Literals(['change-request', 'toggle']).annotate({
        description: 'The type of the notification used e.g. for the graphical hints',
      }),
      createdBy: Schema.StructWithRest(
        Schema.Struct({
          username: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The name of the user who triggered the notification',
              jsonSchemaExamples: ['Jane Smith'],
            }),
          ),
          imageUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The avatar url of the user who triggered the notification',
              jsonSchemaExamples: [
                'https://gravatar.com/avatar/758f27d1f066779a62a65665242b8780107df403509a62a9e8a5924df5469f68?s=42&d=retro&r=g',
              ],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['username', 'imageUrl'].includes(key)),
        ),
      ),
      createdAt: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time when the notification was created',
        jsonSchemaExamples: ['2022-12-02T13:17:12.445Z'],
      }),
      readAt: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'The date and time when the notification was read or marked as read, otherwise `null`',
        jsonSchemaExamples: ['2022-12-02T13:17:12.445Z'],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'message', 'link', 'notificationType', 'createdBy', 'createdAt', 'readAt'].includes(
          key,
        ),
      ),
    ),
  ),
).annotate({
  description: 'A list of [notifications](https://docs.getunleash.io/api/get-notifications)',
})

export type NotificationsSchema = Schema.Schema.Type<typeof NotificationsSchemaSchema>

export const MarkNotificationsAsReadSchemaSchema = Schema.Struct({
  notifications: Schema.Array(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'A notification ID',
      jsonSchemaExamples: [5],
    }),
  ).annotate({
    description: 'A list of IDs belonging to the notifications you want to mark as read.',
  }),
}).annotate({ description: 'Data used to mark notifications as being read' })

export type MarkNotificationsAsReadSchema = Schema.Schema.Type<
  typeof MarkNotificationsAsReadSchemaSchema
>

export const LoginEventSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        "The event's ID. Event IDs are incrementing integers. In other words, a more recent event will always have a higher ID than an older event.",
      jsonSchemaExamples: [13],
    }),
    username: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The username of the user that attempted to log in. Will return "Incorrectly configured provider" when attempting to log in using a misconfigured provider.',
        jsonSchemaExamples: ['admin'],
      }),
    ),
    auth_type: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The authentication type used to log in.',
        jsonSchemaExamples: ['simple'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['login', 'logout']).annotate({
        description: 'The type of event. `login` for sign-in attempts and `logout` for sign-outs.',
        jsonSchemaExamples: ['login'],
      }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'The date and time of when the login was attempted.',
        jsonSchemaExamples: ['2023-03-01T12:04:26.061Z'],
      }),
    ),
    successful: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the login was successful or not.',
        jsonSchemaExamples: [true],
      }),
    ),
    ip: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The IP address of the client that attempted to log in.',
        jsonSchemaExamples: ['::ffff:127.0.0.1'],
      }),
    ),
    user_agent: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The raw `User-Agent` header sent by the client, up to 512 chars. Opt-in; absent when not enabled or for clients that send no `User-Agent`.',
        jsonSchemaExamples: [
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
        ],
      }),
    ),
    failure_reason: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The reason for the login failure. This property is only present if the login was unsuccessful.',
        jsonSchemaExamples: ['No user found'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'username',
          'auth_type',
          'type',
          'created_at',
          'successful',
          'ip',
          'user_agent',
          'failure_reason',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A model representing a single login event.' })

export type LoginEventSchema = Schema.Schema.Type<typeof LoginEventSchemaSchema>

export const LoginHistorySchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    events: Schema.Array(LoginEventSchemaSchema).annotate({
      description: 'A list of login events',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['events'].includes(key))))
  .annotate({ description: 'A response model with a list of login events.' })

export type LoginHistorySchema = Schema.Schema.Type<typeof LoginHistorySchemaSchema>

export const UserSessionSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description:
        'An opaque, non-reversible identifier for the session. Use this value to revoke the session; the underlying session id is never exposed.',
      jsonSchemaExamples: ['e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'],
    }),
    userId: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The id of the user the session belongs to.',
        jsonSchemaExamples: [13],
      }),
    ),
    username: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The username or email of the user.',
        jsonSchemaExamples: ['admin'],
      }),
    ),
    email: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The email of the user, if known.',
        jsonSchemaExamples: ['admin@example.com'],
      }),
    ),
    ip: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The IP address the session was first seen from. May be null for sessions created before IP capture was enabled.',
        jsonSchemaExamples: ['::ffff:127.0.0.1'],
      }),
    ),
    browser: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The browser the session was started from, derived from the User-Agent. May be null when unknown or not captured.',
        jsonSchemaExamples: ['Chrome'],
      }),
    ),
    deviceType: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['desktop', 'mobile', 'tablet'])).annotate({
        description:
          'The high-level device type the session was started from, derived from the User-Agent. May be null when unknown or not captured.',
        jsonSchemaExamples: ['desktop'],
      }),
    ),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the session was created.',
      jsonSchemaExamples: ['2023-03-01T12:04:26.061Z'],
    }),
    expiredAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the session expires, if known.',
        jsonSchemaExamples: ['2023-03-03T12:04:26.061Z'],
      }),
    ),
    current: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether this is the session of the user making the request. Revoking it will log the caller out.',
        jsonSchemaExamples: [false],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'userId',
          'username',
          'email',
          'ip',
          'browser',
          'deviceType',
          'createdAt',
          'expiredAt',
          'current',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A model representing a single active user session.' })

export type UserSessionSchema = Schema.Schema.Type<typeof UserSessionSchemaSchema>

export const UserSessionsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    sessions: Schema.Array(UserSessionSchemaSchema).annotate({
      description: 'A list of active user sessions',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['sessions'].includes(key))),
  )
  .annotate({ description: 'A response model with a list of active user sessions.' })

export type UserSessionsSchema = Schema.Schema.Type<typeof UserSessionsSchemaSchema>

export const UserAccessSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    userId: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The identifier for the user',
      jsonSchemaExamples: [3],
    }),
    createdAt: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'When the user was created',
        jsonSchemaExamples: ['2023-03-01T12:04:26.061Z'],
      }),
    ),
    userName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of the user',
        jsonSchemaExamples: ['SomeUser'],
      }),
    ),
    lastSeen: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description: 'The last time the user logged in',
        jsonSchemaExamples: ['2023-03-01T12:04:26.061Z'],
      }),
    ),
    accessibleProjects: Schema.Array(Schema.String).annotate({
      description: 'A list of project ids that this user has access to',
      jsonSchemaExamples: [['default', 'project2']],
    }),
    groups: Schema.Array(Schema.String).annotate({
      description: 'A list of group names that this user is a member of',
      jsonSchemaExamples: [['group1', 'group2']],
    }),
    rootRole: Schema.String.annotate({
      description: 'The name of the root role that this user has',
      jsonSchemaExamples: ['ADMIN'],
    }),
    userEmail: Schema.String.annotate({
      description: 'The email address of the user',
      jsonSchemaExamples: ['some-user@example.com'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'userId',
          'createdAt',
          'userName',
          'lastSeen',
          'accessibleProjects',
          'groups',
          'rootRole',
          'userEmail',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Describes a single set of access for a user' })

export type UserAccessSchema = Schema.Schema.Type<typeof UserAccessSchemaSchema>

export const AccessOverviewSchemaSchema = Schema.Struct({
  overview: Schema.optionalKey(
    Schema.Array(UserAccessSchemaSchema).annotate({ description: 'A list of user access details' }),
  ),
}).annotate({
  description: 'Data containing an overview of all the projects and groups users have access to',
})

export type AccessOverviewSchema = Schema.Schema.Type<typeof AccessOverviewSchemaSchema>

export const CreateBannerSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.String.annotate({
      description: 'The message to display to all users. Supports markdown.',
      jsonSchemaExamples: ['**Reminder to everyone**: Maintenance is scheduled for *2337-12-27*.'],
    }),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the banner should be displayed currently. If not specified, defaults to true.',
        jsonSchemaExamples: [true],
      }),
    ),
    variant: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The variant of the banner. One of "info", "warning", "error", or "success". If not specified, defaults to "info".',
        jsonSchemaExamples: ['info'],
      }),
    ),
    sticky: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the banner should be sticky on the screen. If not specified, defaults to `false`.',
        jsonSchemaExamples: [true],
      }),
    ),
    icon: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The icon to display on the banner. Can be one of https://fonts.google.com/icons. If not specified, this will be the default icon for the variant. If "none", no icon will be displayed.',
        jsonSchemaExamples: ['build'],
      }),
    ),
    link: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The link to display on the banner. Can either be an absolute or a relative link (e.g. absolute: "https://example.com" or relative: "/admin/service-accounts"). If "dialog", will display a dialog when clicked. If not specified, no link will be displayed.',
        jsonSchemaExamples: ['dialog'],
      }),
    ),
    linkText: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The text to display on the link. If not specified, will be displayed as "More info".',
        jsonSchemaExamples: ['Learn more'],
      }),
    ),
    dialogTitle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The title to display on the dialog. If not specified, this will be the same as `linkText`.',
        jsonSchemaExamples: ['Learn more about it here'],
      }),
    ),
    dialog: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The markdown to display on the dialog. If not specified, no dialog will be displayed.',
        jsonSchemaExamples: [
          '# Information\n\nMaintenance is **scheduled**.\n\n## More details\n\nThis is an example dialog that supports Markdown.',
        ],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'message',
          'enabled',
          'variant',
          'sticky',
          'icon',
          'link',
          'linkText',
          'dialogTitle',
          'dialog',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Describes the properties required to create or update a banner.' })

export type CreateBannerSchema = Schema.Schema.Type<typeof CreateBannerSchemaSchema>

export const BannerSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        "The banner's ID. Banner IDs are incrementing integers. In other words, a more recently created banner will always have a higher ID than an older one.",
      jsonSchemaExamples: [7],
    }),
    message: Schema.String.annotate({
      description: 'The message to display to all users. Supports markdown.',
      jsonSchemaExamples: ['**Reminder to everyone**: Maintenance is scheduled for *2337-12-27*.'],
    }),
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the banner should be displayed currently. If not specified, defaults to true.',
        jsonSchemaExamples: [true],
      }),
    ),
    variant: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The variant of the banner. One of "info", "warning", "error", or "success". If not specified, defaults to "info".',
        jsonSchemaExamples: ['info'],
      }),
    ),
    sticky: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Whether the banner should be sticky on the screen. If not specified, defaults to `false`.',
        jsonSchemaExamples: [true],
      }),
    ),
    icon: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The icon to display on the banner. Can be one of https://fonts.google.com/icons. If not specified, this will be the default icon for the variant. If "none", no icon will be displayed.',
        jsonSchemaExamples: ['build'],
      }),
    ),
    link: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The link to display on the banner. Can either be an absolute or a relative link (e.g. absolute: "https://example.com" or relative: "/admin/service-accounts"). If "dialog", will display a dialog when clicked. If not specified, no link will be displayed.',
        jsonSchemaExamples: ['dialog'],
      }),
    ),
    linkText: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The text to display on the link. If not specified, will be displayed as "More info".',
        jsonSchemaExamples: ['Learn more'],
      }),
    ),
    dialogTitle: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The title to display on the dialog. If not specified, this will be the same as `linkText`.',
        jsonSchemaExamples: ['Learn more about it here'],
      }),
    ),
    dialog: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The markdown to display on the dialog. If not specified, no dialog will be displayed.',
        jsonSchemaExamples: [
          '# Information\n\nMaintenance is **scheduled**.\n\n## More details\n\nThis is an example dialog that supports Markdown.',
        ],
      }),
    ),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time of when the banner was created.',
      jsonSchemaExamples: ['2023-12-27T13:37:00+01:00'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'message',
          'enabled',
          'variant',
          'sticky',
          'icon',
          'link',
          'linkText',
          'dialogTitle',
          'dialog',
          'createdAt',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An object describing a banner to be displayed to all users.' })

export type BannerSchema = Schema.Schema.Type<typeof BannerSchemaSchema>

export const BannersSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    banners: Schema.Array(BannerSchemaSchema).annotate({ description: 'A list of banners.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['banners'].includes(key))))
  .annotate({ description: 'A response model with a list of banners.' })

export type BannersSchema = Schema.Schema.Type<typeof BannersSchemaSchema>

export const CreateSignalEndpointSchemaSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the signal endpoint is currently enabled. If not specified, defaults to true.',
      jsonSchemaExamples: [true],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The signal endpoint name. Must be URL-safe.',
    jsonSchemaExamples: ['cpu-over-90'],
  }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A more detailed description of the signal endpoint and its intended use.',
      jsonSchemaExamples: ['Notifies when CPU usage is over 90%.'],
    }),
  ),
}).annotate({
  description: 'Describes the properties required to create or update a signal endpoint.',
})

export type CreateSignalEndpointSchema = Schema.Schema.Type<typeof CreateSignalEndpointSchemaSchema>

export const SignalEndpointTokenSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        "The signal endpoint token's ID. Signal endpoint token IDs are incrementing integers. In other words, a more recently created signal endpoint token will always have a higher ID than an older one.",
      jsonSchemaExamples: [7],
    }),
    token: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The token used for authentication. It is automatically generated by Unleash when the token is created and that is the only time this property is returned.',
        jsonSchemaExamples: ['signal_xyzrandomstring'],
      }),
    ),
    name: Schema.String.annotate({
      description: 'The signal endpoint token name.',
      jsonSchemaExamples: ['My external app #1'],
    }),
    signalEndpointId: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The signal endpoint ID that this token belongs to.',
      jsonSchemaExamples: [1337],
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time of when the signal endpoint token was created.',
      jsonSchemaExamples: ['2023-12-27T13:37:00+01:00'],
    }),
    createdByUserId: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the user that created this signal endpoint token.',
      jsonSchemaExamples: [1337],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'token', 'name', 'signalEndpointId', 'createdAt', 'createdByUserId'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An object describing a signal endpoint token.' })

export type SignalEndpointTokenSchema = Schema.Schema.Type<typeof SignalEndpointTokenSchemaSchema>

export const SignalEndpointSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        "The signal endpoint's ID. Signal endpoint IDs are incrementing integers. In other words, a more recently created signal endpoint will always have a higher ID than an older one.",
      jsonSchemaExamples: [7],
    }),
    enabled: Schema.Boolean.annotate({
      description:
        'Whether the signal endpoint is currently enabled. If not specified, defaults to true.',
      jsonSchemaExamples: [true],
    }),
    name: Schema.String.annotate({
      description: 'The signal endpoint name. Must be URL-safe.',
      jsonSchemaExamples: ['cpu-over-90'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A more detailed description of the signal endpoint and its intended use.',
        jsonSchemaExamples: ['Notifies when CPU usage is over 90%.'],
      }),
    ),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time of when the signal endpoint was created.',
      jsonSchemaExamples: ['2023-12-27T13:37:00+01:00'],
    }),
    createdByUserId: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the user that created this signal endpoint.',
      jsonSchemaExamples: [1337],
    }),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The full URL that should be used to call the signal endpoint. This property is only returned for newly created or updated signal endpoints.',
        jsonSchemaExamples: [
          'https://app.unleash-hosted.com/my-instance/signal-endpoint/cpu-over-90',
        ],
      }),
    ),
    tokens: Schema.optionalKey(
      Schema.Array(SignalEndpointTokenSchemaSchema).annotate({
        description: 'The list of tokens associated with the signal endpoint.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'enabled',
          'name',
          'description',
          'createdAt',
          'createdByUserId',
          'url',
          'tokens',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An object describing a signal endpoint.' })

export type SignalEndpointSchema = Schema.Schema.Type<typeof SignalEndpointSchemaSchema>

export const SignalEndpointsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    signalEndpoints: Schema.Array(SignalEndpointSchemaSchema).annotate({
      description: 'A list of signal endpoints.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['signalEndpoints'].includes(key)),
    ),
  )
  .annotate({ description: 'A response model with a list of signal endpoints.' })

export type SignalEndpointsSchema = Schema.Schema.Type<typeof SignalEndpointsSchemaSchema>

export const CreateSignalEndpointTokenSchemaSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The signal endpoint token name.',
    jsonSchemaExamples: ['My external app #1'],
  }),
}).annotate({
  description: 'Describes the properties required to create or update a signal endpoint token.',
})

export type CreateSignalEndpointTokenSchema = Schema.Schema.Type<
  typeof CreateSignalEndpointTokenSchemaSchema
>

export const SignalEndpointTokensSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    signalEndpointTokens: Schema.Array(SignalEndpointTokenSchemaSchema).annotate({
      description: 'A list of signal endpoint tokens.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['signalEndpointTokens'].includes(key)),
    ),
  )
  .annotate({ description: 'A response model with a list of signal endpoint tokens.' })

export type SignalEndpointTokensSchema = Schema.Schema.Type<typeof SignalEndpointTokensSchemaSchema>

export const FeedbackSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.annotate({
      description: 'The unique identifier of the feedback.',
      jsonSchemaExamples: [123],
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the feedback was provided.',
      jsonSchemaExamples: ['2022-12-12T12:13:24.218Z'],
    }),
    category: Schema.String.annotate({
      description: 'The category of the feedback.',
      jsonSchemaExamples: ['UI/UX'],
    }),
    userType: Schema.NullOr(Schema.String).annotate({
      description: 'The type of user providing the feedback.',
      jsonSchemaExamples: ['developer'],
    }),
    difficultyScore: Schema.NullOr(Schema.Number).annotate({
      description: 'A score indicating the difficulty experienced by the user.',
      jsonSchemaExamples: [5],
    }),
    positive: Schema.NullOr(Schema.String).annotate({
      description: 'This field is for users to mention what they liked.',
      jsonSchemaExamples: ['Easy to navigate.'],
    }),
    areasForImprovement: Schema.NullOr(Schema.String).annotate({
      description:
        'Details aspects of the service or product that could benefit from enhancements or modifications. Aids in pinpointing areas needing attention for improvement.',
      jsonSchemaExamples: ['Slow response time.'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'createdAt',
          'category',
          'userType',
          'difficultyScore',
          'positive',
          'areasForImprovement',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Schema representing feedback information.' })

export type FeedbackSchema = Schema.Schema.Type<typeof FeedbackSchemaSchema>

export const FeedbackListSchemaSchema = Schema.Array(FeedbackSchemaSchema).annotate({
  description: 'A list of feedback items.',
})

export type FeedbackListSchema = Schema.Schema.Type<typeof FeedbackListSchemaSchema>

export const ProvideFeedbackSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    category: Schema.String.annotate({
      description: 'The category of the feedback.',
      jsonSchemaExamples: ['UI/UX'],
    }),
    userType: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The type of user providing the feedback.',
        jsonSchemaExamples: ['developer'],
      }),
    ),
    difficultyScore: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'A score indicating the difficulty experienced by the user.',
        jsonSchemaExamples: [5],
      }),
    ),
    positive: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'This field is for users to mention what they liked.',
        jsonSchemaExamples: ['Easy to navigate.'],
      }),
    ),
    areasForImprovement: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Details aspects of the service or product that could benefit from enhancements or modifications. Aids in pinpointing areas needing attention for improvement.',
        jsonSchemaExamples: ['Slow response time.'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['category', 'userType', 'difficultyScore', 'positive', 'areasForImprovement'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'Schema representing the creation of feedback information.' })

export type ProvideFeedbackSchema = Schema.Schema.Type<typeof ProvideFeedbackSchemaSchema>

export const LicenseUpdateSchemaSchema = Schema.StructWithRest(
  Schema.Struct({ token: Schema.String.annotate({ description: 'The actual license token.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['token'].includes(key))))
  .annotate({ description: 'A model representing a set license token.' })

export type LicenseUpdateSchema = Schema.Schema.Type<typeof LicenseUpdateSchemaSchema>

export const LicenseReadSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    token: Schema.optionalKey(Schema.String.annotate({ description: 'The actual license token.' })),
    isValid: Schema.Boolean.annotate({ description: 'Whether the license is valid or not.' }),
    customer: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Name of the customer that owns the license. This is the name of the company that purchased the license.',
      }),
    ),
    type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of license.' })),
    instanceName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the Unleash instance where this license is valid.',
      }),
    ),
    instanceId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Identifier of the Unleash instance where this license is valid.',
      }),
    ),
    plan: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name of plan that the license is for.' }),
    ),
    resources: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          seats: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Number of seats in the license.' }),
          ),
          releaseTemplates: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Number of release templates in the license.' }),
          ),
          edgeInstances: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Number of Edge instances in the license.' }),
          ),
          readOnlyUsers: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Number of read-only users in the license.' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['seats', 'releaseTemplates', 'edgeInstances', 'readOnlyUsers'].includes(key),
            ),
          ),
        )
        .annotate({ description: 'The resources available in the license.' }),
    ),
    expireAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Date when the license expires.',
        jsonSchemaExamples: ['2023-07-31T13:33:02Z'],
      }),
    ),
    issuedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Date when the license was issued.',
        jsonSchemaExamples: ['2023-07-31T13:33:02Z'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'token',
          'isValid',
          'customer',
          'type',
          'instanceName',
          'instanceId',
          'plan',
          'resources',
          'expireAt',
          'issuedAt',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A model representing a license response.' })

export type LicenseReadSchema = Schema.Schema.Type<typeof LicenseReadSchemaSchema>

export const LicenseCheckSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    isValid: Schema.Boolean.annotate({
      description: 'Whether or not the current Unleash license is considered valid',
    }),
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Message describing the current state of the Unleash license',
        jsonSchemaExamples: ['Your license expired 3 days ago'],
      }),
    ),
    messageType: Schema.optionalKey(
      Schema.Literals(['info', 'warning', 'error']).annotate({
        description: 'Type of messages, whether it is an informative or a warning',
        jsonSchemaExamples: ['info'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['isValid', 'message', 'messageType'].includes(key)),
    ),
  )
  .annotate({ description: 'A model representing a license check response.' })

export type LicenseCheckSchema = Schema.Schema.Type<typeof LicenseCheckSchemaSchema>

export const EdgeLicenseStateSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    edgeLicenseState: Schema.Literals(['Valid', 'Invalid', 'Expired']).annotate({
      description: 'State of the current Enterprise Edge license',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['edgeLicenseState'].includes(key)),
    ),
  )
  .annotate({ description: 'A model representing the Edge license state response.' })

export type EdgeLicenseStateSchema = Schema.Schema.Type<typeof EdgeLicenseStateSchemaSchema>

export const GithubRepositoriesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    repositories: Schema.Array(Schema.String).annotate({
      description: 'Names of the repositories the GitHub App installation can access.',
      jsonSchemaExamples: [['unleash', 'unleash-client-node']],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['repositories'].includes(key))),
  )
  .annotate({ description: 'The GitHub repositories the GitHub integration can access.' })

export type GithubRepositoriesSchema = Schema.Schema.Type<typeof GithubRepositoriesSchemaSchema>

export const LicensedUserSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    date: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date associated with the licensed users count.',
      jsonSchemaExamples: ['2024-10-01T00:00:00.000Z'],
    }),
    count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The count of licensed users on the given date.',
      jsonSchemaExamples: [100],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['date', 'count'].includes(key)),
    ),
  )
  .annotate({ description: 'A schema representing a single licensed user data point.' })

export type LicensedUserSchema = Schema.Schema.Type<typeof LicensedUserSchemaSchema>

export const LicensedUsersSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    seatCount: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'The total number of licensed seats currently available for this Unleash instance.',
      jsonSchemaExamples: [25],
    }),
    licensedUsers: Schema.Struct({
      history: Schema.Array(LicensedUserSchemaSchema).annotate({
        description: 'A monthly history of licensed user counts.',
      }),
      current: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'The current number of licenses in use.',
        jsonSchemaExamples: [25],
      }),
    }).annotate({ description: 'An object containing historical and current licensed user data.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['seatCount', 'licensedUsers'].includes(key)),
    ),
  )
  .annotate({ description: 'A response model representing user license data.' })

export type LicensedUsersSchema = Schema.Schema.Type<typeof LicensedUsersSchemaSchema>

export const SignalSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
      jsonSchemaExamples: [7],
    }),
    payload: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'The payload of the signal.',
        jsonSchemaExamples: [{ cpu: 92, memory: 85 }],
      }),
    ),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time of when the signal was created.',
      jsonSchemaExamples: ['2023-12-27T13:37:00+01:00'],
    }),
    source: Schema.Literal('signal-endpoint').annotate({
      description:
        'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
      jsonSchemaExamples: ['signal-endpoint'],
    }),
    sourceId: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
      jsonSchemaExamples: [1337],
    }),
    createdBySourceTokenId: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'The ID of the source token that created this signal. Only present if the signal was created by a signal endpoint.',
        jsonSchemaExamples: [1337],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'payload', 'createdAt', 'source', 'sourceId', 'createdBySourceTokenId'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'An object describing a signal.' })

export type SignalSchema = Schema.Schema.Type<typeof SignalSchemaSchema>

export const SignalsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    signals: Schema.Array(SignalSchemaSchema).annotate({ description: 'A list of signals.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['signals'].includes(key))))
  .annotate({ description: 'A response model with a list of signals.' })

export type SignalsSchema = Schema.Schema.Type<typeof SignalsSchemaSchema>

export const CreateActionSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.String.annotate({
      description: 'The name of the action to execute',
      jsonSchemaExamples: ['disable-feature'],
    }),
    sortOrder: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The order in which the action should be executed',
      jsonSchemaExamples: [1],
    }),
    executionParams: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed({}))).annotate({
      description: 'A map of parameters to pass to the action',
      jsonSchemaExamples: [{ featureName: 'my-feature' }],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['action', 'sortOrder', 'executionParams'].includes(key)),
    ),
  )
  .annotate({ description: 'Represents a single action' })

export type CreateActionSchema = Schema.Schema.Type<typeof CreateActionSchemaSchema>

export const CreateActionsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({
      description: 'The name of the action set',
      jsonSchemaExamples: ['Disable new features'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The description of the action set',
        jsonSchemaExamples: ['Disables new features when error rate is above threshold'],
      }),
    ),
    actorId: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The id of the service account that will execute the action',
      jsonSchemaExamples: [12],
    }),
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
      description: 'Whether this action set is enabled or not',
      jsonSchemaExamples: [true],
    }),
    actions: Schema.Array(CreateActionSchemaSchema).annotate({
      description:
        'The list of actions to execute in sequential order when the action set is triggered',
    }),
    match: Schema.StructWithRest(
      Schema.Struct({
        source: Schema.Literal('signal-endpoint').annotate({
          description: 'Match the source of the signal',
          jsonSchemaExamples: ['signal-endpoint'],
        }),
        sourceId: Schema.Number.annotate({
          description: 'Match the source id of the signal',
          jsonSchemaExamples: [123],
        }),
        payload: Schema.Unknown.annotate({
          description: 'Match the payload of the signal',
          jsonSchemaExamples: [{ type: 'error-rate-above-threshold' }],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['source', 'sourceId', 'payload'].includes(key)),
        ),
      )
      .annotate({
        description: 'Defines a matching rule for the signal that will trigger the action set',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'description', 'actorId', 'enabled', 'actions', 'match'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'An action set defines actions that Unleash performs when a signal is matched.',
  })

export type CreateActionsSchema = Schema.Schema.Type<typeof CreateActionsSchemaSchema>

export const ActionSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The id of the action set',
      jsonSchemaExamples: [1],
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time of when the action was created.',
      jsonSchemaExamples: ['2023-12-27T13:37:00+01:00'],
    }),
    createdByUserId: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of user that created this action set',
      jsonSchemaExamples: [1],
    }),
    action: Schema.String.annotate({
      description: 'The name of the action to execute',
      jsonSchemaExamples: ['disable-feature'],
    }),
    sortOrder: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The order in which the action should be executed',
      jsonSchemaExamples: [1],
    }),
    executionParams: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed({}))).annotate({
      description: 'A map of parameters to pass to the action',
      jsonSchemaExamples: [{ featureName: 'my-feature' }],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'createdAt', 'createdByUserId', 'action', 'sortOrder', 'executionParams'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'Represents a single action response' })

export type ActionSchema = Schema.Schema.Type<typeof ActionSchemaSchema>

export const ActionsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The ID of the action set.',
      jsonSchemaExamples: [1],
    }),
    project: Schema.String.annotate({
      description: 'The project that this action set belongs to.',
      jsonSchemaExamples: ['default'],
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time of when the action set was created.',
      jsonSchemaExamples: ['2023-12-27T13:37:00+01:00'],
    }),
    createdByUserId: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the user that created this action set.',
      jsonSchemaExamples: [1],
    }),
    name: Schema.String.annotate({
      description: 'The name of the action set',
      jsonSchemaExamples: ['Disable new features'],
    }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The description of the action set',
        jsonSchemaExamples: ['Disables new features when error rate is above threshold'],
      }),
    ),
    actorId: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The id of the service account that will execute the action',
      jsonSchemaExamples: [12],
    }),
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
      description: 'Whether this action set is enabled or not',
      jsonSchemaExamples: [true],
    }),
    actions: Schema.Array(ActionSchemaSchema).annotate({
      description:
        'The list of actions to execute in sequential order when the action set is triggered.',
    }),
    match: Schema.StructWithRest(
      Schema.Struct({
        source: Schema.Literal('signal-endpoint').annotate({
          description: 'Match the source of the signal',
          jsonSchemaExamples: ['signal-endpoint'],
        }),
        sourceId: Schema.Number.annotate({
          description: 'Match the source id of the signal',
          jsonSchemaExamples: [123],
        }),
        payload: Schema.Unknown.annotate({
          description: 'Match the payload of the signal',
          jsonSchemaExamples: [{ type: 'error-rate-above-threshold' }],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['source', 'sourceId', 'payload'].includes(key)),
        ),
      )
      .annotate({
        description: 'Defines a matching rule for the signal that will trigger the action set',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'project',
          'createdAt',
          'createdByUserId',
          'name',
          'description',
          'actorId',
          'enabled',
          'actions',
          'match',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A response model with an identifiable action set.' })

export type ActionsSchema = Schema.Schema.Type<typeof ActionsSchemaSchema>

export const ActionsListSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    actions: Schema.Array(ActionsSchemaSchema).annotate({ description: 'A list of action sets.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['actions'].includes(key))))
  .annotate({ description: 'A response model with a list of action sets.' })

export type ActionsListSchema = Schema.Schema.Type<typeof ActionsListSchemaSchema>

export const InstanceInsightsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    userTrends: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'A UTC date when the stats were captured. Time is the very end of a given day.',
            jsonSchemaExamples: ['2024-01-12T23:59:59.999Z'],
          }),
          total: Schema.Number.annotate({
            description: 'The number of actual Unleash users on a particular day',
            jsonSchemaExamples: [100],
          }),
          active: Schema.Number.annotate({
            description: 'The number of active Unleash users on a particular day',
            jsonSchemaExamples: [98],
          }),
          inactive: Schema.Number.annotate({
            description: 'The number of inactive Unleash users on a particular day',
            jsonSchemaExamples: [2],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['date', 'total', 'active', 'inactive'].includes(key)),
        ),
      ),
    ).annotate({ description: 'How number of users changed over time' }),
    flagTrends: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'A UTC date when the stats were captured. Time is the very end of a given day.',
            jsonSchemaExamples: ['2024-01-12T23:59:59.999Z'],
          }),
          total: Schema.Number.annotate({
            description: 'The number of all flags on a particular day',
            jsonSchemaExamples: [100],
          }),
          active: Schema.Number.annotate({
            description: 'The number of active flags on a particular day',
            jsonSchemaExamples: [98],
          }),
          stale: Schema.Number.annotate({
            description: 'The number of user marked stale flags on a particular day',
            jsonSchemaExamples: [0],
          }),
          potentiallyStale: Schema.Number.annotate({
            description:
              'The number of time calculated potentially stale flags on a particular day',
            jsonSchemaExamples: [2],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['date', 'total', 'active', 'stale', 'potentiallyStale'].includes(key),
          ),
        ),
      ),
    ).annotate({ description: 'How number of flags changed over time' }),
    projectFlagTrends: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          week: Schema.String.annotate({
            description: 'Year and week in a given year for which the stats were calculated',
            jsonSchemaExamples: ['2024-40'],
          }),
          project: Schema.String.annotate({
            description: 'Project id of the project the flag trends belong to',
            jsonSchemaExamples: ['default'],
          }),
          health: Schema.Number.annotate({
            description: 'Use `technicalDebt` instead.',
            jsonSchemaExamples: [50],
            jsonSchemaDeprecated: true,
          }),
          technicalDebt: Schema.optionalKey(
            Schema.Number.check(
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt) on a scale from 0 to 100",
              jsonSchemaExamples: [20],
            }),
          ),
          timeToProduction: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
              jsonSchemaExamples: [10],
            }),
          ),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'A UTC date when the stats were captured. Time is the very end of a given day.',
            jsonSchemaExamples: ['2024-01-12T23:59:59.999Z'],
          }),
          total: Schema.Number.annotate({
            description: 'The number of all flags on a particular day',
            jsonSchemaExamples: [100],
          }),
          active: Schema.Number.annotate({
            description: 'The number of active flags on a particular day',
            jsonSchemaExamples: [98],
          }),
          stale: Schema.Number.annotate({
            description: 'The number of user marked stale flags on a particular day',
            jsonSchemaExamples: [0],
          }),
          potentiallyStale: Schema.Number.annotate({
            description:
              'The number of time calculated potentially stale flags on a particular day',
            jsonSchemaExamples: [2],
          }),
          users: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The number of users who have access to the project',
              jsonSchemaExamples: [30],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'week',
              'project',
              'health',
              'technicalDebt',
              'timeToProduction',
              'date',
              'total',
              'active',
              'stale',
              'potentiallyStale',
              'users',
            ].includes(key),
          ),
        ),
      ),
    ).annotate({ description: 'How number of flags per project changed over time' }),
    metricsSummaryTrends: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          week: Schema.String.annotate({
            description:
              'Year and week in a given year for which the metrics summary was calculated',
            jsonSchemaExamples: ['2024-01'],
          }),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'A UTC date when metrics summary was captured. Time is the very end of a given day.',
            jsonSchemaExamples: ['2024-01-12T23:59:59.999Z'],
          }),
          project: Schema.String.annotate({
            description: 'Project id of the project the impressions summary belong to',
            jsonSchemaExamples: ['default'],
          }),
          totalRequests: Schema.Number.annotate({
            description: 'Total number of times all project flags were requested ',
            jsonSchemaExamples: [50],
          }),
          totalYes: Schema.Number.annotate({
            description:
              'Total number of times all project flags were exposed across all environments',
            jsonSchemaExamples: [50],
          }),
          totalNo: Schema.Number.annotate({
            description:
              'Total number of times all project flags were not exposed across all environments',
            jsonSchemaExamples: [50],
          }),
          totalApps: Schema.Number.annotate({
            description: 'Total number of applications the impression data belong to',
            jsonSchemaExamples: [50],
          }),
          totalFlags: Schema.Number.annotate({
            description: 'Total number of flags the impression data belong to',
            jsonSchemaExamples: [50],
          }),
          totalEnvironments: Schema.Number.annotate({
            description: 'Total number of environments the impression data belong to',
            jsonSchemaExamples: [50],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'week',
              'date',
              'project',
              'totalRequests',
              'totalYes',
              'totalNo',
              'totalApps',
              'totalFlags',
              'totalEnvironments',
            ].includes(key),
          ),
        ),
      ),
    ).annotate({ description: 'How metrics data per project changed over time' }),
    environmentTypeTrends: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'A UTC date when the stats were captured. Time is the very end of a given day.',
            jsonSchemaExamples: ['2024-01-12T23:59:59.999Z'],
          }),
          week: Schema.String.annotate({
            description: 'Year and week in a given year for which the stats were calculated',
            jsonSchemaExamples: ['2024-01'],
          }),
          environmentType: Schema.String.annotate({
            description: 'Environment type the data belongs too',
            jsonSchemaExamples: ['production'],
          }),
          totalUpdates: Schema.Number.annotate({
            description:
              'Total number of times configuration has been updated in the environment type ',
            jsonSchemaExamples: [50],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['date', 'week', 'environmentType', 'totalUpdates'].includes(key),
          ),
        ),
      ),
    ).annotate({ description: 'How updates per environment type changed over time' }),
    lifecycleTrends: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          week: Schema.String.annotate({
            description: 'Year and week in a given year for which the stats were calculated',
            jsonSchemaExamples: ['2024-15'],
          }),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'A UTC date when the stats were captured. Time is the very end of a given week.',
            jsonSchemaExamples: ['2024-04-12T23:59:59.999Z'],
          }),
          newProductionFlags: Schema.Number.annotate({
            description: 'Number of flags that entered production during this week',
            jsonSchemaExamples: [5],
          }),
          project: Schema.String.annotate({
            description: 'Project id that the flags belong to',
            jsonSchemaExamples: ['default'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['week', 'date', 'newProductionFlags', 'project'].includes(key),
          ),
        ),
      ),
    ).annotate({ description: 'Weekly count of new flags entering production' }),
    creationArchiveTrends: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          week: Schema.String.annotate({
            description: 'Year and week in a given year for which the stats were calculated',
            jsonSchemaExamples: ['2024-15'],
          }),
          date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'A UTC date when the stats were captured. Time is the very end of a given week.',
            jsonSchemaExamples: ['2024-04-12T23:59:59.999Z'],
          }),
          project: Schema.String.annotate({
            description: 'Project id that the flags belong to',
            jsonSchemaExamples: ['default'],
          }),
          createdFlags: Schema.Record(
            Schema.String,
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)),
          ).annotate({
            description: 'Count of newly created flags by flag type',
            jsonSchemaExamples: [{ experiment: 5, release: 2, operational: 1 }],
          }),
          archivedFlags: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'Total count of archived flags during this week',
            jsonSchemaExamples: [3],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['week', 'date', 'project', 'createdFlags', 'archivedFlags'].includes(key),
          ),
        ),
      ),
    ).annotate({
      description: 'Weekly count of created vs archived flags by project and flag type',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'userTrends',
          'flagTrends',
          'projectFlagTrends',
          'metricsSummaryTrends',
          'environmentTypeTrends',
          'lifecycleTrends',
          'creationArchiveTrends',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      "A summary of this Unleash instance's usage statistics, including user and flag counts, and trends over time.",
  })

export type InstanceInsightsSchema = Schema.Schema.Type<typeof InstanceInsightsSchemaSchema>

export const LifecycleTrendsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    lifecycleTrends: Schema.StructWithRest(
      Schema.Struct({
        develop: Schema.StructWithRest(
          Schema.Struct({
            totalFlags: Schema.Number.annotate({ jsonSchemaExamples: [35] }),
            medianDaysInCurrentStage: Schema.Number.annotate({ jsonSchemaExamples: [28] }),
            medianDaysHistorically: Schema.Number.annotate({ jsonSchemaExamples: [25] }),
            categories: Schema.StructWithRest(
              Schema.Struct({
                experimental: Schema.StructWithRest(
                  Schema.Struct({
                    flagsOlderThanWeek: Schema.Number.annotate({ jsonSchemaExamples: [15] }),
                    newFlagsThisWeek: Schema.Number.annotate({ jsonSchemaExamples: [13] }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['flagsOlderThanWeek', 'newFlagsThisWeek'].includes(key),
                    ),
                  ),
                ),
                release: Schema.StructWithRest(
                  Schema.Struct({
                    flagsOlderThanWeek: Schema.Number.annotate({ jsonSchemaExamples: [13] }),
                    newFlagsThisWeek: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['flagsOlderThanWeek', 'newFlagsThisWeek'].includes(key),
                    ),
                  ),
                ),
                permanent: Schema.StructWithRest(
                  Schema.Struct({
                    flagsOlderThanWeek: Schema.Number.annotate({ jsonSchemaExamples: [7] }),
                    newFlagsThisWeek: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['flagsOlderThanWeek', 'newFlagsThisWeek'].includes(key),
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['experimental', 'release', 'permanent'].includes(key),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'totalFlags',
                'medianDaysInCurrentStage',
                'medianDaysHistorically',
                'categories',
              ].includes(key),
            ),
          ),
        ),
        production: Schema.StructWithRest(
          Schema.Struct({
            totalFlags: Schema.Number.annotate({ jsonSchemaExamples: [10] }),
            medianDaysInCurrentStage: Schema.Number.annotate({ jsonSchemaExamples: [14] }),
            medianDaysHistorically: Schema.Number.annotate({ jsonSchemaExamples: [12] }),
            categories: Schema.StructWithRest(
              Schema.Struct({
                experimental: Schema.StructWithRest(
                  Schema.Struct({
                    flagsOlderThanWeek: Schema.Number.annotate({ jsonSchemaExamples: [2] }),
                    newFlagsThisWeek: Schema.Number.annotate({ jsonSchemaExamples: [5] }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['flagsOlderThanWeek', 'newFlagsThisWeek'].includes(key),
                    ),
                  ),
                ),
                release: Schema.StructWithRest(
                  Schema.Struct({
                    flagsOlderThanWeek: Schema.Number.annotate({ jsonSchemaExamples: [2] }),
                    newFlagsThisWeek: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['flagsOlderThanWeek', 'newFlagsThisWeek'].includes(key),
                    ),
                  ),
                ),
                permanent: Schema.StructWithRest(
                  Schema.Struct({
                    flagsOlderThanWeek: Schema.Number.annotate({ jsonSchemaExamples: [3] }),
                    newFlagsThisWeek: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['flagsOlderThanWeek', 'newFlagsThisWeek'].includes(key),
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['experimental', 'release', 'permanent'].includes(key),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'totalFlags',
                'medianDaysInCurrentStage',
                'medianDaysHistorically',
                'categories',
              ].includes(key),
            ),
          ),
        ),
        cleanup: Schema.StructWithRest(
          Schema.Struct({
            totalFlags: Schema.Number.annotate({ jsonSchemaExamples: [5] }),
            medianDaysInCurrentStage: Schema.Number.annotate({ jsonSchemaExamples: [16] }),
            medianDaysHistorically: Schema.Number.annotate({ jsonSchemaExamples: [18] }),
            categories: Schema.StructWithRest(
              Schema.Struct({
                experimental: Schema.StructWithRest(
                  Schema.Struct({
                    flagsOlderThanWeek: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                    newFlagsThisWeek: Schema.Number.annotate({ jsonSchemaExamples: [3] }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['flagsOlderThanWeek', 'newFlagsThisWeek'].includes(key),
                    ),
                  ),
                ),
                release: Schema.StructWithRest(
                  Schema.Struct({
                    flagsOlderThanWeek: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                    newFlagsThisWeek: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['flagsOlderThanWeek', 'newFlagsThisWeek'].includes(key),
                    ),
                  ),
                ),
                permanent: Schema.StructWithRest(
                  Schema.Struct({
                    flagsOlderThanWeek: Schema.Number.annotate({ jsonSchemaExamples: [1] }),
                    newFlagsThisWeek: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['flagsOlderThanWeek', 'newFlagsThisWeek'].includes(key),
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['experimental', 'release', 'permanent'].includes(key),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'totalFlags',
                'medianDaysInCurrentStage',
                'medianDaysHistorically',
                'categories',
              ].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['develop', 'production', 'cleanup'].includes(key)),
        ),
      )
      .annotate({ description: 'Aggregated view of feature flag lifecycle across environments' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['lifecycleTrends'].includes(key)),
    ),
  )
  .annotate({ description: 'Aggregated view of feature flag lifecycle trends across environments' })

export type LifecycleTrendsSchema = Schema.Schema.Type<typeof LifecycleTrendsSchemaSchema>

export const SignalEndpointSignalSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
        jsonSchemaExamples: [7],
      }),
    ),
    payload: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'The payload of the signal.',
        jsonSchemaExamples: [{ cpu: 92, memory: 85 }],
      }),
    ),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time of when the signal was created.',
      jsonSchemaExamples: ['2023-12-27T13:37:00+01:00'],
    }),
    source: Schema.Literal('signal-endpoint').annotate({
      description:
        'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
      jsonSchemaExamples: ['signal-endpoint'],
    }),
    sourceId: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
      jsonSchemaExamples: [1337],
    }),
    tokenName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of the token used to register this signal.',
        jsonSchemaExamples: ['signal-endpoint-token'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'payload', 'createdAt', 'source', 'sourceId', 'tokenName'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An object describing a signal originated from a signal endpoint.' })

export type SignalEndpointSignalSchema = Schema.Schema.Type<typeof SignalEndpointSignalSchemaSchema>

export const SignalEndpointSignalsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    signalEndpointSignals: Schema.Array(SignalEndpointSignalSchemaSchema).annotate({
      description: 'A list of signals originated from a signals endpoint.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['signalEndpointSignals'].includes(key)),
    ),
  )
  .annotate({
    description: 'A response model with a list of signals originated from a signals endpoint.',
  })

export type SignalEndpointSignalsSchema = Schema.Schema.Type<
  typeof SignalEndpointSignalsSchemaSchema
>

export const ActionEventSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The id of the action set',
      jsonSchemaExamples: [1],
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time of when the action was created.',
      jsonSchemaExamples: ['2023-12-27T13:37:00+01:00'],
    }),
    createdByUserId: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The id of user that created this action set',
      jsonSchemaExamples: [1],
    }),
    action: Schema.String.annotate({
      description: 'The name of the action to execute',
      jsonSchemaExamples: ['disable-feature'],
    }),
    sortOrder: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The order in which the action should be executed',
      jsonSchemaExamples: [1],
    }),
    executionParams: Schema.Unknown.pipe(Schema.withDecodingDefault(Effect.succeed({}))).annotate({
      description: 'A map of parameters to pass to the action',
      jsonSchemaExamples: [{ featureName: 'my-feature' }],
    }),
    state: Schema.Literals(['not started', 'started', 'success', 'failed']).annotate({
      description:
        'The state of the action. Can be one of `not started`, `started`, `success`, or `failed`.',
    }),
    details: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The details of the action event, if any.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'createdAt',
          'createdByUserId',
          'action',
          'sortOrder',
          'executionParams',
          'state',
          'details',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An object describing an action event.' })

export type ActionEventSchema = Schema.Schema.Type<typeof ActionEventSchemaSchema>

export const ActionSetEventSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        "The action set event's ID. Action set event IDs are incrementing integers. In other words, a more recently created action set event will always have a higher ID than an older one.",
      jsonSchemaExamples: [7],
    }),
    actionSetId: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the action set that the action set event belongs to.',
      jsonSchemaExamples: [42],
    }),
    signalId: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the signal that triggered this action set event.',
      jsonSchemaExamples: [1337],
    }),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time of when the action set event was created. In other words, the date and time of when the action set started executing.',
      jsonSchemaExamples: ['2023-12-27T13:37:00+01:00'],
    }),
    state: Schema.Literals(['started', 'success', 'failed']).annotate({
      description:
        'The state of the action set event. Can be one of `started`, `success`, or `failed`.',
      jsonSchemaExamples: ['started'],
    }),
    signal: SignalSchemaSchema.annotate({
      description: 'The signal that triggered this action set event.',
    }),
    actionSet: Schema.StructWithRest(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
          description: 'The ID of the action set.',
          jsonSchemaExamples: [1],
        }),
        project: Schema.String.annotate({
          description: 'The project that this action set belongs to.',
          jsonSchemaExamples: ['default'],
        }),
        createdAt: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The date and time of when the action set was created.',
          jsonSchemaExamples: ['2023-12-27T13:37:00+01:00'],
        }),
        createdByUserId: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The ID of the user that created this action set.',
          jsonSchemaExamples: [1],
        }),
        name: Schema.String.annotate({
          description: 'The name of the action set',
          jsonSchemaExamples: ['Disable new features'],
        }),
        description: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The description of the action set',
            jsonSchemaExamples: ['Disables new features when error rate is above threshold'],
          }),
        ),
        actorId: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
          description: 'The id of the service account that will execute the action',
          jsonSchemaExamples: [12],
        }),
        enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
          description: 'Whether this action set is enabled or not',
          jsonSchemaExamples: [true],
        }),
        actions: Schema.Array(ActionEventSchemaSchema).annotate({
          description:
            'The list of actions executed in sequential order when the action set was triggered, decorated with the individual action states.',
        }),
        match: Schema.StructWithRest(
          Schema.Struct({
            source: Schema.Literal('signal-endpoint').annotate({
              description: 'Match the source of the signal',
              jsonSchemaExamples: ['signal-endpoint'],
            }),
            sourceId: Schema.Number.annotate({
              description: 'Match the source id of the signal',
              jsonSchemaExamples: [123],
            }),
            payload: Schema.Unknown.annotate({
              description: 'Match the payload of the signal',
              jsonSchemaExamples: [{ type: 'error-rate-above-threshold' }],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['source', 'sourceId', 'payload'].includes(key)),
            ),
          )
          .annotate({
            description: 'Defines a matching rule for the signal that will trigger the action set',
          }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'id',
              'project',
              'createdAt',
              'createdByUserId',
              'name',
              'description',
              'actorId',
              'enabled',
              'actions',
              'match',
            ].includes(key),
          ),
        ),
      )
      .annotate({
        description:
          'The action set this action set event belongs to, where the individual actions are decorated with the respective action states.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'actionSetId', 'signalId', 'createdAt', 'state', 'signal', 'actionSet'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'An object describing an action event.' })

export type ActionSetEventSchema = Schema.Schema.Type<typeof ActionSetEventSchemaSchema>

export const ActionSetEventsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    actionSetEvents: Schema.Array(ActionSetEventSchemaSchema).annotate({
      description: 'A list of action set events.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['actionSetEvents'].includes(key)),
    ),
  )
  .annotate({ description: 'A response model with a list of action set events.' })

export type ActionSetEventsSchema = Schema.Schema.Type<typeof ActionSetEventsSchemaSchema>

export const ActionDefinitionParameterSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.Literals(['project', 'environment', 'featureName', 'tag']).annotate({
      description: 'The name of the parameter.',
      jsonSchemaExamples: ['project'],
    }),
    label: Schema.String.annotate({
      description: 'The label of the parameter.',
      jsonSchemaExamples: ['Param name'],
    }),
    type: Schema.Literals(['select', 'hidden']).annotate({
      description: 'The parameter type.',
      jsonSchemaExamples: ['select'],
    }),
    optional: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
      description: 'Whether the parameter is optional.',
      jsonSchemaExamples: [true],
    }),
    options: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['default'] })).annotate({
        description: 'Lists of options to be used for the parameter.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'label', 'type', 'optional', 'options'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Defines a parameter for an action.' })

export type ActionDefinitionParameterSchema = Schema.Schema.Type<
  typeof ActionDefinitionParameterSchemaSchema
>

export const ActionDefinitionSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    label: Schema.String.annotate({
      description: 'The label of the action.',
      jsonSchemaExamples: ['Enable a feature'],
    }),
    description: Schema.String.annotate({
      description: 'A description for the action.',
      jsonSchemaExamples: ['Enable a feature flag in a specific environment.'],
    }),
    category: Schema.String.annotate({
      description: 'The category of the action.',
      jsonSchemaExamples: ['Feature flags'],
    }),
    permissions: Schema.Array(Schema.String).annotate({
      description: 'The permissions required to perform the action.',
      jsonSchemaExamples: [['UPDATE_FEATURE']],
    }),
    parameters: Schema.Array(ActionDefinitionParameterSchemaSchema).annotate({
      description: 'The parameters required to perform the action.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['label', 'description', 'category', 'permissions', 'parameters'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Configuration of a single action and its parameters.' })

export type ActionDefinitionSchema = Schema.Schema.Type<typeof ActionDefinitionSchemaSchema>

export const ActionDefinitionsConfigSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    TOGGLE_FEATURE_ON: Schema.optionalKey(ActionDefinitionSchemaSchema),
    TOGGLE_FEATURE_OFF: Schema.optionalKey(ActionDefinitionSchemaSchema),
    TOGGLE_FEATURES_ON_BY_TAG: Schema.optionalKey(ActionDefinitionSchemaSchema),
    TOGGLE_FEATURES_OFF_BY_TAG: Schema.optionalKey(ActionDefinitionSchemaSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'TOGGLE_FEATURE_ON',
          'TOGGLE_FEATURE_OFF',
          'TOGGLE_FEATURES_ON_BY_TAG',
          'TOGGLE_FEATURES_OFF_BY_TAG',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Configuration of different actions and their parameters.' })

export type ActionDefinitionsConfigSchema = Schema.Schema.Type<
  typeof ActionDefinitionsConfigSchemaSchema
>

export const ToggleFeatureActionSchemaSchema = Schema.Struct({
  project: Schema.String.annotate({ description: 'The project where the feature is located' }),
  environment: Schema.String.annotate({ description: 'The environment we want to target' }),
  featureName: Schema.String.annotate({ description: 'The name of the feature we want to target' }),
}).annotate({ description: 'Input data required for the action' })

export type ToggleFeatureActionSchema = Schema.Schema.Type<typeof ToggleFeatureActionSchemaSchema>

export const ToggleFeaturesByTagActionSchemaSchema = Schema.Struct({
  project: Schema.String.annotate({
    description: 'The project where the feature is located',
    jsonSchemaExamples: ['default'],
  }),
  environment: Schema.String.annotate({
    description: 'The environment we want to target',
    jsonSchemaExamples: ['development'],
  }),
  tag: Schema.String.annotate({
    description: 'The tag we want to target, in the following format: `[TAG_TYPE]:[TAG_VALUE]`',
    jsonSchemaExamples: ['simple:tag'],
  }),
}).annotate({ description: 'Input data required for the action' })

export type ToggleFeaturesByTagActionSchema = Schema.Schema.Type<
  typeof ToggleFeaturesByTagActionSchemaSchema
>

export const TrafficUsageApiDataSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    days: Schema.Array(
      Schema.Struct({
        day: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description: 'The day of the period for which the usage is recorded',
          jsonSchemaExamples: ['2023-04-19T00:00:00.000Z'],
        }),
        trafficTypes: Schema.Array(
          Schema.Struct({
            group: Schema.String.annotate({
              description: 'The traffic group',
              jsonSchemaExamples: ['successful-requests'],
            }),
            count: Schema.Number.annotate({
              description: 'The number of requests',
              jsonSchemaExamples: [100],
            }),
          }),
        ).annotate({
          description: 'Contains the recorded data usage for each type of traffic group',
        }),
      }),
    ).annotate({
      description:
        'An array containing each day in the selected period that has data usage recorded',
    }),
    apiPath: Schema.String.annotate({
      description: 'The path of the API that the recorded data usage is for',
      jsonSchemaExamples: ['/api/client/features'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['days', 'apiPath'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Contains the recorded data usage for each API path, segmented by day and type of traffic',
  })

export type TrafficUsageApiDataSchema = Schema.Schema.Type<typeof TrafficUsageApiDataSchemaSchema>

export const TrafficUsageApiMonthlyDataSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    months: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          month: Schema.String.check(Schema.isPattern(/^[0-9]{4}-[0-9]{2}$/)).annotate({
            description: 'The month this data usage is recorded for',
            jsonSchemaExamples: ['2023-04'],
          }),
          trafficTypes: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                group: Schema.String.annotate({
                  description: 'The traffic group',
                  jsonSchemaExamples: ['successful-requests'],
                }),
                count: Schema.Number.annotate({
                  description: 'The number of requests',
                  jsonSchemaExamples: [100],
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['group', 'count'].includes(key)),
              ),
            ),
          ).annotate({
            description: 'Contains the recorded data usage for each type of traffic group',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['month', 'trafficTypes'].includes(key)),
        ),
      ),
    ).annotate({
      description:
        'An array containing each month in the selected range that has data usage recorded',
    }),
    apiPath: Schema.String.annotate({
      description: 'The path of the API that the recorded data usage is for',
      jsonSchemaExamples: ['/api/client/features'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['months', 'apiPath'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Contains the recorded data usage for each API path, segmented by month and type of traffic',
  })

export type TrafficUsageApiMonthlyDataSchema = Schema.Schema.Type<
  typeof TrafficUsageApiMonthlyDataSchemaSchema
>

export const TrafficUsageDataSegmentedCombinedSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    grouping: Schema.Literals(['monthly', 'daily']).annotate({
      description: 'Whether the data is aggregated by month or by day.',
      jsonSchemaExamples: ['monthly'],
    }),
    dateRange: Schema.StructWithRest(
      Schema.Struct({
        from: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({
          description: 'The start of the dateRange',
          jsonSchemaExamples: ['2023-04-01'],
        }),
        to: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'The end of the dateRange', jsonSchemaExamples: ['2023-04-30'] }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['from', 'to'].includes(key)),
        ),
      )
      .annotate({
        description:
          'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
      }),
    apiData: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          apiPath: Schema.String.annotate({
            description: 'The API path',
            jsonSchemaExamples: ['/api/client'],
          }),
          dataPoints: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                period: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}(-\d{2})?$/)).annotate({
                  description:
                    'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
                  jsonSchemaExamples: ['2023-04-01'],
                }),
                trafficTypes: Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      group: Schema.String.annotate({
                        description: 'The type of traffic',
                        jsonSchemaExamples: ['successful-requests'],
                      }),
                      count: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                      ).annotate({
                        description: 'The number of requests',
                        jsonSchemaExamples: [42],
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['group', 'count'].includes(key)),
                    ),
                  ),
                ).annotate({ description: 'The recorded traffic types for the data point' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['period', 'trafficTypes'].includes(key)),
              ),
            ),
          ).annotate({ description: 'The recorded data points for the API path' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['apiPath', 'dataPoints'].includes(key)),
        ),
      ),
    ).annotate({ description: 'Contains the recorded daily/monthly data usage for each API path' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['grouping', 'dateRange', 'apiData'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Contains the recorded data usage for each API path, segmented by day/month and type of traffic',
  })

export type TrafficUsageDataSegmentedCombinedSchema = Schema.Schema.Type<
  typeof TrafficUsageDataSegmentedCombinedSchemaSchema
>

export const MeteredConnectionsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    grouping: Schema.Literals(['monthly', 'daily']).annotate({
      description: 'Whether the data is aggregated by month or by day.',
      jsonSchemaExamples: ['monthly'],
    }),
    dateRange: Schema.StructWithRest(
      Schema.Struct({
        from: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({
          description: 'The start of the dateRange',
          jsonSchemaExamples: ['2023-04-01'],
        }),
        to: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'The end of the dateRange', jsonSchemaExamples: ['2023-04-30'] }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['from', 'to'].includes(key)),
        ),
      )
      .annotate({
        description:
          'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
      }),
    apiData: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          meteredGroup: Schema.String.annotate({
            description:
              'The metered group representing charging unit in the organization using Unleash',
            jsonSchemaExamples: ['default'],
          }),
          dataPoints: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                period: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}(-\d{2})?$/)).annotate({
                  description:
                    'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
                  jsonSchemaExamples: ['2023-04-01'],
                }),
                connections: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description:
                    'Number of connections. 1 connection = 7200 backend SDK requests per day',
                  jsonSchemaExamples: [10.5],
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['period', 'connections'].includes(key)),
              ),
            ),
          ).annotate({ description: 'The recorded data points for the metered group' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['meteredGroup', 'dataPoints'].includes(key)),
        ),
      ),
    ).annotate({
      description: 'Contains the recorded daily/monthly connections for each metered group',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['grouping', 'dateRange', 'apiData'].includes(key)),
    ),
  )
  .annotate({
    description: 'Contains the recorded metered groups connections segmented by day/month',
  })

export type MeteredConnectionsSchema = Schema.Schema.Type<typeof MeteredConnectionsSchemaSchema>

export const MeteredRequestsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    grouping: Schema.Literals(['monthly', 'daily']).annotate({
      description: 'Whether the data is aggregated by month or by day.',
      jsonSchemaExamples: ['monthly'],
    }),
    dateRange: Schema.StructWithRest(
      Schema.Struct({
        from: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({
          description: 'The start of the dateRange',
          jsonSchemaExamples: ['2023-04-01'],
        }),
        to: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ description: 'The end of the dateRange', jsonSchemaExamples: ['2023-04-30'] }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['from', 'to'].includes(key)),
        ),
      )
      .annotate({
        description:
          'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
      }),
    apiData: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          meteredGroup: Schema.String.annotate({
            description:
              'The metered group representing charging unit in the organization using Unleash',
            jsonSchemaExamples: ['default'],
          }),
          dataPoints: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                period: Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}(-\d{2})?$/)).annotate({
                  description:
                    'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
                  jsonSchemaExamples: ['2023-04-01'],
                }),
                requests: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
                  description: 'Number of requests',
                  jsonSchemaExamples: [1200],
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['period', 'requests'].includes(key)),
              ),
            ),
          ).annotate({ description: 'The recorded data points for the metered group' }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['meteredGroup', 'dataPoints'].includes(key)),
        ),
      ),
    ).annotate({
      description: 'Contains the recorded daily/monthly requests for each metered group',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['grouping', 'dateRange', 'apiData'].includes(key)),
    ),
  )
  .annotate({ description: 'Contains the recorded metered groups requests segmented by day/month' })

export type MeteredRequestsSchema = Schema.Schema.Type<typeof MeteredRequestsSchemaSchema>

export const ScimSettingsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.Boolean.annotate({
      description: 'Whether SCIM provisioning is currently enabled.',
      jsonSchemaExamples: [true],
    }),
    hasToken: Schema.Boolean.annotate({
      description: 'Whether a SCIM provisioning API token is currently set.',
      jsonSchemaExamples: [true],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['enabled', 'hasToken'].includes(key)),
    ),
  )
  .annotate({ description: 'An object describing settings for SCIM provisioning.' })

export type ScimSettingsSchema = Schema.Schema.Type<typeof ScimSettingsSchemaSchema>

export const SetScimSettingsSchemaSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description: 'Whether SCIM provisioning is currently enabled.',
    jsonSchemaExamples: [true],
  }),
}).annotate({ description: 'An object describing settings for SCIM provisioning.' })

export type SetScimSettingsSchema = Schema.Schema.Type<typeof SetScimSettingsSchemaSchema>

export const RemoteMcpSettingsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.Boolean.annotate({
      description: 'Whether the remote MCP server is currently enabled.',
    }),
    feedbackOptIn: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Experimental: Whether the instance has opted in to sharing remote MCP usage feedback with Unleash. If not set, it defaults to `true` (opted in).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['enabled', 'feedbackOptIn'].includes(key)),
    ),
  )
  .annotate({ description: 'An object describing the remote MCP server settings.' })

export type RemoteMcpSettingsSchema = Schema.Schema.Type<typeof RemoteMcpSettingsSchemaSchema>

export const UpsertPayloadSchemaSchemaSchema = Schema.Struct({
  schema: Schema.Record(Schema.String, Schema.Unknown).annotate({
    description: 'A JSON Schema document, draft 2020-12.',
    jsonSchemaExamples: [
      { type: 'object', properties: { model: { type: 'string' } }, required: ['model'] },
    ],
  }),
}).annotate({
  description: 'The schema that the variant payloads of a feature flag have to match.',
})

export type UpsertPayloadSchemaSchema = Schema.Schema.Type<typeof UpsertPayloadSchemaSchemaSchema>

export const ValidateVariantPayloadsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    payloads: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          variantName: Schema.String.annotate({
            description: 'The name of the variant the payload belongs to.',
            jsonSchemaExamples: ['blue'],
          }),
          value: Schema.String.annotate({
            description: 'The json payload of the variant, as text.',
            jsonSchemaExamples: ['{"model":"gpt-5"}'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['variantName', 'value'].includes(key)),
        ),
      ),
    )
      .check(Schema.isMaxLength(100))
      .annotate({ description: 'The json variant payloads to validate, at most 100 per request.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['payloads'].includes(key))),
  )
  .annotate({ description: 'The json variant payloads you are about to save to a feature flag.' })

export type ValidateVariantPayloadsSchema = Schema.Schema.Type<
  typeof ValidateVariantPayloadsSchemaSchema
>

export const VariantPayloadsValidationSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    nonMatchingPayloads: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          variantName: Schema.String.annotate({ jsonSchemaExamples: ['blue'] }),
          value: Schema.String.annotate({
            description: 'The payload as it was sent.',
            jsonSchemaExamples: ['{"color":1}'],
          }),
          error: Schema.String.annotate({
            description:
              'Why the payload is not accepted: it is not valid JSON, or it does not match the schema.',
            jsonSchemaExamples: ['data/color must be string'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['variantName', 'value', 'error'].includes(key)),
        ),
      ),
    ).annotate({
      description:
        'Every payload that is not accepted, with the reason. Empty when all payloads are accepted.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nonMatchingPayloads'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The result of validating json variant payloads you are about to save against the payload schema of a feature flag.',
  })

export type VariantPayloadsValidationSchema = Schema.Schema.Type<
  typeof VariantPayloadsValidationSchemaSchema
>

export const PayloadSchemaValidationSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    nonMatchingPayloads: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          source: Schema.StructWithRest(
            Schema.Struct({
              kind: Schema.Literals(['strategy', 'changeRequest', 'releasePlan']),
              id: Schema.String.annotate({
                description:
                  'The strategy id, the change request id, or the milestone strategy id, depending on the kind.',
                jsonSchemaExamples: ['01JYJ7V6A6WJ2XM3Z7Q5S1K9RT'],
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['kind', 'id'].includes(key)),
              ),
            )
            .annotate({
              description:
                'Where the payload is stored: a strategy of the flag, a pending change request, or a milestone strategy of a release plan on the flag.',
            }),
          variantName: Schema.String.annotate({ jsonSchemaExamples: ['blue'] }),
          value: Schema.String.annotate({
            description: 'The stored json payload.',
            jsonSchemaExamples: ['{"color":1}'],
          }),
          error: Schema.String.annotate({
            description: 'Why the payload does not match the schema.',
            jsonSchemaExamples: ['data/color must be string'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['source', 'variantName', 'value', 'error'].includes(key),
          ),
        ),
      ),
    ).annotate({
      description:
        'Every stored json variant payload that does not match the schema, with the reason and where the payload is stored. Empty when the schema can be saved.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['nonMatchingPayloads'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The result of validating a payload schema you are about to set against the stored json variant payloads of a feature flag.',
  })

export type PayloadSchemaValidationSchema = Schema.Schema.Type<
  typeof PayloadSchemaValidationSchemaSchema
>

type InferredPayloadSchemaPropertySchemaType = {
  type?:
    | 'boolean'
    | 'integer'
    | 'number'
    | 'string'
    | 'object'
    | 'array'
    | readonly ('boolean' | 'integer' | 'number' | 'string' | 'object' | 'array' | 'null')[]
  properties?: { [key: string]: InferredPayloadSchemaPropertySchemaType }
  required?: readonly string[]
  items?: InferredPayloadSchemaPropertySchemaType
  format?: 'date-time' | 'uuid' | 'email' | 'uri'
  enum?: readonly (string | null)[]
  default?: string | number | boolean
}

export const InferredPayloadSchemaPropertySchemaSchema: Schema.Codec<
  InferredPayloadSchemaPropertySchemaType,
  unknown
> = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.Union([
        Schema.Literals(['boolean', 'integer', 'number', 'string', 'object', 'array']),
        Schema.Array(
          Schema.Literals(['boolean', 'integer', 'number', 'string', 'object', 'array', 'null']),
        ).check(Schema.isBetweenLength(2, 2)),
      ]).annotate({
        description:
          'The JSON type of the value. A pair of a type and `null` when some payloads have `null` there.',
        jsonSchemaExamples: [['string', 'null']],
      }),
    ),
    properties: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.suspend(() => InferredPayloadSchemaPropertySchemaSchema),
      ).annotate({
        description: 'The schemas of the properties of an object value, by property name.',
      }),
    ),
    required: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'The properties of an object value that every stored payload has with a non-null value.',
        jsonSchemaExamples: [['color']],
      }),
    ),
    items: Schema.optionalKey(
      Schema.suspend(() => InferredPayloadSchemaPropertySchemaSchema).annotate({
        description: 'The schema of the items of an array value.',
      }),
    ),
    format: Schema.optionalKey(
      Schema.Literals(['date-time', 'uuid', 'email', 'uri']).annotate({
        description:
          'The format of a string value. Present when every stored string value there has it.',
        jsonSchemaExamples: ['date-time'],
      }),
    ),
    enum: Schema.optionalKey(
      Schema.Array(Schema.NullOr(Schema.String)).annotate({
        description:
          'The values a string value is limited to. Present when the stored payloads repeat a few short values there. Includes `null` when the value is nullable.',
        jsonSchemaExamples: [['eu', 'us']],
      }),
    ),
    default: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Number, Schema.Boolean]).annotate({
        description:
          'The value every stored payload has there. Present only on values the payload is required to have.',
        jsonSchemaExamples: ['blue'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['type', 'properties', 'required', 'items', 'format', 'enum', 'default'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A JSON Schema, draft 2020-12, inferred for one value in the json variant payloads stored for a feature flag. Empty when the stored payloads hold values of different types there, so any value matches.',
  })

export type InferredPayloadSchemaPropertySchema = Schema.Schema.Type<
  typeof InferredPayloadSchemaPropertySchemaSchema
>

export const InferredPayloadSchemaSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    schema: Schema.StructWithRest(
      Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literals(['object', 'array']).annotate({
            description:
              'The JSON type of the payloads. Absent when the flag has no stored json variant payloads, or some are objects and others are arrays, so any of them matches.',
          }),
        ),
        properties: Schema.optionalKey(
          Schema.Record(Schema.String, InferredPayloadSchemaPropertySchemaSchema).annotate({
            description:
              'The schemas of the properties of object payloads, by property name. Absent when the flag has no stored json object payloads.',
          }),
        ),
        required: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description:
              'The properties that every stored object payload has with a non-null value. Absent when the flag has no stored json object payloads.',
            jsonSchemaExamples: [['color']],
          }),
        ),
        items: Schema.optionalKey(
          InferredPayloadSchemaPropertySchemaSchema.annotate({
            description:
              'The schema of the items of array payloads. Absent when the stored items are of different types, or there are none, so any item matches.',
          }),
        ),
        examples: Schema.Array(
          Schema.Union([Schema.Unknown, Schema.Array(Schema.Unknown)]),
        ).annotate({
          description: 'Every distinct stored json variant payload.',
          jsonSchemaExamples: [[{ color: 'blue' }, { color: 'red' }]],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['type', 'properties', 'required', 'items', 'examples'].includes(key),
          ),
        ),
      )
      .annotate({
        description:
          'A JSON Schema document, draft 2020-12, that every stored json variant payload matches.',
        jsonSchemaExamples: [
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
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['schema'].includes(key))))
  .annotate({
    description:
      'A payload schema inferred from the json variant payloads stored for a feature flag.',
  })

export type InferredPayloadSchemaSchema = Schema.Schema.Type<
  typeof InferredPayloadSchemaSchemaSchema
>

export const ScimTokenSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    token: Schema.String.annotate({
      description:
        'The token used for SCIM API authentication. Can be revoked at a later stage by generating a new one.',
      jsonSchemaExamples: ['xyzrandomstring'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['token'].includes(key))))
  .annotate({ description: 'An object describing a SCIM provisioning API token.' })

export type ScimTokenSchema = Schema.Schema.Type<typeof ScimTokenSchemaSchema>

export const ChangeRequestPlaygroundRequestSchemaSchema = Schema.Struct({
  context: SdkContextSchemaSchema,
}).annotate({
  description:
    'Data for the playground API to evaluate flags with change request applied in preview mode',
})

export type ChangeRequestPlaygroundRequestSchema = Schema.Schema.Type<
  typeof ChangeRequestPlaygroundRequestSchemaSchema
>

export const SamlSettingsResponseSchemaSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Literal(true).annotate({
      description: 'Whether to enable or disable SAML 2.0 for this instance',
      jsonSchemaExamples: [true],
    }),
  ),
  entityId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The SAML 2.0 entity ID',
      jsonSchemaExamples: ['http://localhost:8080/auth/realms/master'],
    }),
  ),
  signOnUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Which URL to use for Single Sign On',
      jsonSchemaExamples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
    }),
  ),
  certificate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The X509 certificate used to validate requests',
      jsonSchemaExamples: [
        'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
      ],
    }),
  ),
  signOutUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Which URL to use for Single Sign Out',
      jsonSchemaExamples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
    }),
  ),
  spCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Signing certificate for sign out requests',
      jsonSchemaExamples: [
        'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
      ],
    }),
  ),
  autoCreate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
      jsonSchemaExamples: [true],
    }),
  ),
  emailDomains: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A comma separated list of email domains that Unleash will auto create user accounts for.',
      jsonSchemaExamples: ['getunleash.io,unleash-hosted.com'],
    }),
  ),
  defaultRootRole: Schema.optionalKey(
    Schema.Literals(['Viewer', 'Editor', 'Admin']).annotate({
      description: 'Assign this root role to auto created users',
      jsonSchemaExamples: ['Editor'],
    }),
  ),
  defaultRootRoleId: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
      jsonSchemaExamples: [2],
    }),
  ),
  enableGroupSyncing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
      jsonSchemaExamples: [false],
    }),
  ),
  groupJsonPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
      jsonSchemaExamples: ['groups'],
    }),
  ),
}).annotate({ description: 'Response for SAML settings' })

export type SamlSettingsResponseSchema = Schema.Schema.Type<typeof SamlSettingsResponseSchemaSchema>

export const OidcSettingsResponseSchemaSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Literal(true).annotate({
      description: 'Whether to enable or disable OpenID Connect for this instance',
      jsonSchemaExamples: [true],
    }),
  ),
  discoverUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
      jsonSchemaExamples: ['https://myoidchost.azure.com/.well-known/openid-configuration'],
    }),
  ),
  clientId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The OIDC client ID of this application.',
      jsonSchemaExamples: ['FB87266D-CDDB-4BCF-BB1F-8392FD0EDC1B'],
    }),
  ),
  secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Shared secret from OpenID server. Used to authenticate login requests',
      jsonSchemaExamples: ['qjcVfeFjEfoYAF3AEsX2IMUWYuUzAbXO'],
    }),
  ),
  autoCreate: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Auto create users based on email addresses from login tokens',
    }),
  ),
  enableSingleSignOut: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
    }),
  ),
  defaultRootRole: Schema.optionalKey(
    Schema.Literals(['Viewer', 'Editor', 'Admin']).annotate({
      description:
        '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
    }),
  ),
  defaultRootRoleId: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
      jsonSchemaExamples: [2],
    }),
  ),
  emailDomains: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
      jsonSchemaExamples: ['getunleash.io,getunleash.ai'],
    }),
  ),
  acrValues: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
      jsonSchemaExamples: ['urn:okta:loa:2fa:any phr'],
    }),
  ),
  idTokenSigningAlgorithm: Schema.optionalKey(
    Schema.Literals(['RS256', 'RS384', 'RS512']).annotate({
      description:
        'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
      jsonSchemaExamples: ['RS256'],
    }),
  ),
  enableGroupSyncing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
      jsonSchemaExamples: [false],
    }),
  ),
  groupJsonPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
      jsonSchemaExamples: ['groups'],
    }),
  ),
  addGroupsScope: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When enabled Unleash will also request the 'groups' scope as part of the login request.",
      jsonSchemaExamples: [false],
    }),
  ),
  enablePkce: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
      jsonSchemaExamples: [false],
    }),
  ),
  extraScopes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
      jsonSchemaExamples: ['custom_scope1 custom_scope2'],
    }),
  ),
}).annotate({ description: 'Response for OpenID Connect settings' })

export type OidcSettingsResponseSchema = Schema.Schema.Type<typeof OidcSettingsResponseSchemaSchema>

export const SignalQuerySignalSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
      jsonSchemaExamples: [7],
    }),
    payload: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'The payload of the signal.',
        jsonSchemaExamples: [{ cpu: 92, memory: 85 }],
      }),
    ),
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time of when the signal was created.',
      jsonSchemaExamples: ['2023-12-27T13:37:00+01:00'],
    }),
    source: Schema.Literal('signal-endpoint').annotate({
      description:
        'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
      jsonSchemaExamples: ['signal-endpoint'],
    }),
    sourceId: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
      jsonSchemaExamples: [1337],
    }),
    tokenName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of the token used to register this signal.',
        jsonSchemaExamples: ['signal-endpoint-token'],
      }),
    ),
    sourceName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of the source that registered this signal.',
        jsonSchemaExamples: ['cpu-over-90'],
      }),
    ),
    sourceDescription: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'A more detailed description of the source that registered this signal.',
        jsonSchemaExamples: ['Notifies when CPU usage is over 90%.'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'payload',
          'createdAt',
          'source',
          'sourceId',
          'tokenName',
          'sourceName',
          'sourceDescription',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'An object describing a signal enriched with source data.' })

export type SignalQuerySignalSchema = Schema.Schema.Type<typeof SignalQuerySignalSchemaSchema>

export const SignalQueryResponseSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    signals: Schema.Array(SignalQuerySignalSchemaSchema).annotate({
      description: 'The list of signals',
    }),
    total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The total count of signals',
      jsonSchemaExamples: [842],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['signals', 'total'].includes(key)),
    ),
  )
  .annotate({ description: 'A list of signals that have been registered by the system' })

export type SignalQueryResponseSchema = Schema.Schema.Type<typeof SignalQueryResponseSchemaSchema>

export const CreateReleasePlanMilestoneStrategySchemaSchema = Schema.Struct({
  sortOrder: Schema.Number.annotate({
    description: 'The order of the strategy in the list',
    jsonSchemaExamples: [9999],
  }),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A descriptive title for the strategy',
      jsonSchemaExamples: ['Gradual Rollout 25-Prod'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the strategy type',
      jsonSchemaExamples: ['flexibleRollout'],
    }),
  ),
  strategyName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the strategy type',
      jsonSchemaExamples: ['flexibleRollout'],
      jsonSchemaDeprecated: true,
    }),
  ),
  parameters: Schema.optionalKey(
    ParametersSchemaSchema.annotate({
      description: 'An object containing the parameters for the strategy',
      jsonSchemaExamples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
    }),
  ),
  constraints: Schema.optionalKey(
    Schema.Array(ConstraintSchemaSchema).annotate({
      description:
        'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      jsonSchemaExamples: [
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
  variants: Schema.optionalKey(
    Schema.Array(CreateStrategyVariantSchemaSchema).annotate({
      description: 'Strategy level variants',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'Ids of segments to use for this strategy',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
}).annotate({
  description: 'Schema representing the creation of a release plan milestone strategy.',
})

export type CreateReleasePlanMilestoneStrategySchema = Schema.Schema.Type<
  typeof CreateReleasePlanMilestoneStrategySchemaSchema
>

export const CreateReleasePlanMilestoneSchemaSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the milestone.',
    jsonSchemaExamples: ['My milestone'],
  }),
  sortOrder: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The order of the milestone in the release plan.',
    jsonSchemaExamples: [1],
  }),
  strategies: Schema.optionalKey(
    Schema.Array(CreateReleasePlanMilestoneStrategySchemaSchema).annotate({
      description: 'A list of strategies that are attached to this milestone.',
    }),
  ),
  transitionCondition: Schema.optionalKey(
    Schema.Union([
      Schema.StructWithRest(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literal('time').annotate({
              description:
                'Discriminator for time-based transitions. Omitting it means time-based.',
              jsonSchemaExamples: ['time'],
            }),
          ),
          intervalMinutes: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({
            description: 'The interval in minutes before transitioning',
            jsonSchemaExamples: [30],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['type', 'intervalMinutes'].includes(key)),
          ),
        )
        .annotate({ description: 'Transition after a fixed amount of time from milestone start' }),
      Schema.StructWithRest(
        Schema.Struct({
          type: Schema.Literal('exposure').annotate({
            description: 'Discriminator for exposure-based transitions',
            jsonSchemaExamples: ['exposure'],
          }),
          minimumExposures: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({
            description:
              'The total number of enabled evaluations of the feature required before transitioning',
            jsonSchemaExamples: [1000],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['type', 'minimumExposures'].includes(key)),
          ),
        )
        .annotate({
          description:
            'Transition once the feature has been exposed (evaluated as enabled) enough times in total',
        }),
    ]).annotate({
      description:
        'When set, release plans created from this template automatically progress from this milestone to the next one once the condition is met.',
    }),
  ),
}).annotate({ description: 'Schema representing the creation of a release plan milestone.' })

export type CreateReleasePlanMilestoneSchema = Schema.Schema.Type<
  typeof CreateReleasePlanMilestoneSchemaSchema
>

export const CreateReleasePlanTemplateSchemaSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the release template.',
    jsonSchemaExamples: ['My release plan'],
  }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A description of the release template.',
      jsonSchemaExamples: ['This is my release plan'],
    }),
  ),
  milestones: Schema.optionalKey(
    Schema.Array(CreateReleasePlanMilestoneSchemaSchema).annotate({
      description: 'A list of the milestones in this release template.',
    }),
  ),
}).annotate({ description: 'Schema representing the creation of a release template.' })

export type CreateReleasePlanTemplateSchema = Schema.Schema.Type<
  typeof CreateReleasePlanTemplateSchemaSchema
>

export const UpdateReleasePlanTemplateSchemaSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the release template.',
    jsonSchemaExamples: ['My release plan'],
  }),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A description of the release template.',
      jsonSchemaExamples: ['This is my release plan'],
    }),
  ),
  milestones: Schema.optionalKey(
    Schema.NullOr(Schema.Array(CreateReleasePlanMilestoneSchemaSchema)).annotate({
      description: 'A list of the milestones in this release template.',
    }),
  ),
}).annotate({ description: 'Schema representing the update of a release template.' })

export type UpdateReleasePlanTemplateSchema = Schema.Schema.Type<
  typeof UpdateReleasePlanTemplateSchemaSchema
>

export const ReplaceReleasePlanMilestoneStrategySchemaSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the strategy type',
      jsonSchemaExamples: ['flexibleRollout'],
    }),
  ),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A descriptive title for the strategy',
      jsonSchemaExamples: ['Gradual Rollout 25-Prod'],
    }),
  ),
  sortOrder: Schema.Number.annotate({
    description: 'The order of the strategy in the list',
    jsonSchemaExamples: [9999],
  }),
  constraints: Schema.optionalKey(
    Schema.Array(ConstraintSchemaSchema).annotate({
      description:
        'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      jsonSchemaExamples: [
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
  variants: Schema.optionalKey(
    Schema.Array(CreateStrategyVariantSchemaSchema).annotate({
      description: 'Strategy level variants',
    }),
  ),
  parameters: Schema.optionalKey(
    ParametersSchemaSchema.annotate({
      description: 'An object containing the parameters for the strategy',
      jsonSchemaExamples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'Ids of segments to use for this strategy',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
  strategyName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the strategy type',
      jsonSchemaExamples: ['flexibleRollout'],
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description:
    'A replacement strategy supplied when updating a milestone. The parent milestone supplies the milestoneId.',
})

export type ReplaceReleasePlanMilestoneStrategySchema = Schema.Schema.Type<
  typeof ReplaceReleasePlanMilestoneStrategySchemaSchema
>

export const UpdateReleasePlanMilestoneSchemaSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the milestone.',
      jsonSchemaExamples: ['My milestone'],
    }),
  ),
  sortOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The order of the milestone in the release plan.',
      jsonSchemaExamples: [1],
    }),
  ),
  releasePlanDefinitionId: Schema.String.annotate({
    description: 'The ID of the release plan/template that this milestone belongs to.',
    jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
  }),
  strategies: Schema.optionalKey(
    Schema.Array(ReplaceReleasePlanMilestoneStrategySchemaSchema).annotate({
      description: 'A list of strategies that are attached to this milestone.',
    }),
  ),
}).annotate({ description: 'Schema representing the update of a release plan milestone.' })

export type UpdateReleasePlanMilestoneSchema = Schema.Schema.Type<
  typeof UpdateReleasePlanMilestoneSchemaSchema
>

export const UpdateReleasePlanMilestoneStrategySchemaSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The milestone strategy's ID. Milestone strategy IDs are ulids.",
      jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
    }),
  ),
  milestoneId: Schema.String.annotate({
    description: 'The ID of the milestone that this strategy belongs to.',
    jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
  }),
  sortOrder: Schema.Number.annotate({
    description: 'The order of the strategy in the list',
    jsonSchemaExamples: [9999],
  }),
  title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A descriptive title for the strategy',
      jsonSchemaExamples: ['Gradual Rollout 25-Prod'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the strategy type',
      jsonSchemaExamples: ['flexibleRollout'],
    }),
  ),
  strategyName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Deprecated alias for name. Use name instead.',
      jsonSchemaExamples: ['flexibleRollout'],
      jsonSchemaDeprecated: true,
    }),
  ),
  parameters: Schema.optionalKey(
    ParametersSchemaSchema.annotate({
      description: 'An object containing the parameters for the strategy',
      jsonSchemaExamples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
    }),
  ),
  constraints: Schema.optionalKey(
    Schema.Array(ConstraintSchemaSchema).annotate({
      description:
        'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      jsonSchemaExamples: [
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
  variants: Schema.optionalKey(
    Schema.Array(CreateStrategyVariantSchemaSchema).annotate({
      description: 'Strategy level variants',
    }),
  ),
  segments: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description: 'Ids of segments to use for this strategy',
      jsonSchemaExamples: [[1, 2]],
    }),
  ),
}).annotate({ description: 'Schema representing the update of a release plan milestone.' })

export type UpdateReleasePlanMilestoneStrategySchema = Schema.Schema.Type<
  typeof UpdateReleasePlanMilestoneStrategySchemaSchema
>

export const EdgeEndpointTrafficSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    requests200: Schema.optionalKey(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Number of 20x requests',
      }),
    ),
    requests304: Schema.optionalKey(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
        description: 'Number of 30x requests',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['requests200', 'requests304'].includes(key)),
    ),
  )
  .annotate({ description: 'Represents traffic data for a single endpoint in Edge' })

export type EdgeEndpointTrafficSchema = Schema.Schema.Type<typeof EdgeEndpointTrafficSchemaSchema>

export const EdgeProcessMetricsSchemaSchema = Schema.Struct({
  cpuUsage: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'CPU usage, in seconds, since start of process.',
    jsonSchemaExamples: [54.54],
  }),
  memoryUsage: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Current process_resident_memory (in bytes) usage.',
    jsonSchemaExamples: [34000432],
  }),
}).annotate({ description: 'Represents Edge instance resource usage data.' })

export type EdgeProcessMetricsSchema = Schema.Schema.Type<typeof EdgeProcessMetricsSchemaSchema>

export const EdgeLatencyMetricsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    avg: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Average time per request in milliseconds.',
    }),
    count: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Total number of requests made.',
    }),
    p99: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: '99% of requests finished within this amount of milliseconds.',
      jsonSchemaExamples: [34.5],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['avg', 'count', 'p99'].includes(key)),
    ),
  )
  .annotate({ description: 'Representing latency for an Edge operation.' })

export type EdgeLatencyMetricsSchema = Schema.Schema.Type<typeof EdgeLatencyMetricsSchemaSchema>

export const EdgeInstanceTrafficSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    get: Schema.Record(Schema.String, Schema.NullOr(EdgeLatencyMetricsSchemaSchema)).annotate({
      description: 'A map containing GET requests.',
    }),
    post: Schema.Record(Schema.String, Schema.NullOr(EdgeLatencyMetricsSchemaSchema)).annotate({
      description: 'A map containing POST requests.',
    }),
    accessDenied: Schema.Record(
      Schema.String,
      Schema.NullOr(EdgeLatencyMetricsSchemaSchema),
    ).annotate({ description: 'A map containing requests that were denied.' }),
    cachedResponses: Schema.Record(
      Schema.String,
      Schema.NullOr(EdgeLatencyMetricsSchemaSchema),
    ).annotate({ description: 'A map containing requests that had cached responses.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['get', 'post', 'accessDenied', 'cachedResponses'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Represents requests to the Edge instance (/api/client/features, /api/frontend, etc.)',
  })

export type EdgeInstanceTrafficSchema = Schema.Schema.Type<typeof EdgeInstanceTrafficSchemaSchema>

export const EdgeUpstreamLatencySchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    features: EdgeLatencyMetricsSchemaSchema,
    metrics: EdgeLatencyMetricsSchemaSchema,
    edge: EdgeLatencyMetricsSchemaSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['features', 'metrics', 'edge'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Latencies for upstream actions from Edge (downloading/syncing new features, uploading metrics, uploading instance data)',
  })

export type EdgeUpstreamLatencySchema = Schema.Schema.Type<typeof EdgeUpstreamLatencySchemaSchema>

export const EdgeRequestStatsSchemaSchema = Schema.Struct({
  '/api/client/features': Schema.optionalKey(
    EdgeEndpointTrafficSchemaSchema.annotate({
      description: '20x and 30x requests to the client features endpoint',
    }),
  ),
  '/api/frontend': Schema.optionalKey(
    EdgeEndpointTrafficSchemaSchema.annotate({ description: 'Traffic to the frontend endpoint' }),
  ),
  '/api/proxy': Schema.optionalKey(
    EdgeEndpointTrafficSchemaSchema.annotate({
      description:
        'Traffic to the proxy endpoint (proxy endpoint is deprecated, use /api/frontend instead)',
    }),
  ),
  '/api/client/metrics': Schema.optionalKey(
    EdgeEndpointTrafficSchemaSchema.annotate({
      description: 'Traffic to Edge Metrics (from SDKs)',
    }),
  ),
  '/api/client/metrics/bulk': Schema.optionalKey(
    EdgeEndpointTrafficSchemaSchema.annotate({
      description: 'Traffic to Edge Metrics (from other Edge instances)',
    }),
  ),
  '/api/client/metrics/edge': Schema.optionalKey(
    EdgeEndpointTrafficSchemaSchema.annotate({
      description: 'Traffic to Edge Metrics (from other Edge instances)',
    }),
  ),
}).annotate({ description: 'Represents Edge traffic data.' })

export type EdgeRequestStatsSchema = Schema.Schema.Type<typeof EdgeRequestStatsSchemaSchema>

export const ConsumptionDataPointSchemaSchema = Schema.Struct({
  interval: Schema.Array(Schema.Number.check(Schema.isInt()))
    .check(Schema.isBetweenLength(2, 2))
    .annotate({
      description: 'Time interval in milliseconds [start, end].',
      jsonSchemaExamples: [[0, 15000]],
    }),
  requests: Schema.Number.annotate({ description: 'Number of requests in this interval' }),
})

export type ConsumptionDataPointSchema = Schema.Schema.Type<typeof ConsumptionDataPointSchemaSchema>

export const MeteredGroupConsumptionSchemaSchema = Schema.Struct({
  meteredGroup: Schema.String.annotate({
    description: 'Name of the metered group',
    jsonSchemaExamples: ['default'],
  }),
  dataPoints: Schema.Array(ConsumptionDataPointSchemaSchema).annotate({
    description: 'Array of consumption data points',
  }),
})

export type MeteredGroupConsumptionSchema = Schema.Schema.Type<
  typeof MeteredGroupConsumptionSchemaSchema
>

export const ConnectionConsumptionSchemaSchema = Schema.Struct({
  features: Schema.Array(MeteredGroupConsumptionSchemaSchema).annotate({
    description: 'Feature consumption data points',
  }),
  metrics: Schema.Array(MeteredGroupConsumptionSchemaSchema).annotate({
    description: 'Metrics consumption data points',
  }),
})

export type ConnectionConsumptionSchema = Schema.Schema.Type<
  typeof ConnectionConsumptionSchemaSchema
>

export const RequestConsumptionSchemaSchema = Schema.Array(
  Schema.Struct({
    meteredGroup: Schema.String.annotate({
      description: 'Name of the metered group',
      jsonSchemaExamples: ['default'],
    }),
    requests: Schema.Number.annotate({
      description: 'Total number of requests for this metered group',
      jsonSchemaExamples: [10000],
    }),
  }),
)

export type RequestConsumptionSchema = Schema.Schema.Type<typeof RequestConsumptionSchemaSchema>

export const EdgeApiKeyRevisionIdSchemaSchema = Schema.Struct({
  environment: Schema.String.annotate({
    description: 'The Unleash Environment this apiKey is synced for',
  }),
  projects: Schema.Array(Schema.String).annotate({
    description: 'The list of projects this key is valid for or * if valid for all projects',
  }),
  revisionId: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: "The revision id of Edge's last successful sync of this key",
  }),
  lastUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp of the last successful sync of this key' }),
  ),
}).annotate({ description: 'Represents Edge sync state of api keys' })

export type EdgeApiKeyRevisionIdSchema = Schema.Schema.Type<typeof EdgeApiKeyRevisionIdSchemaSchema>

type EdgeInstanceDataSchemaType = {
  identifier: string
  appName: string
  region?: string | null
  edgeVersion: string
  processMetrics?: Schema.Schema.Type<typeof EdgeProcessMetricsSchemaSchema>
  started: string
  traffic: Schema.Schema.Type<typeof EdgeInstanceTrafficSchemaSchema>
  latencyUpstream: Schema.Schema.Type<typeof EdgeUpstreamLatencySchemaSchema>
  enricherMetrics?: {
    traffic: Schema.Schema.Type<typeof EdgeLatencyMetricsSchemaSchema>
    errors: number
    timeouts: number
  } | null
  connectedStreamingClients: number
  connectedEdges: readonly EdgeInstanceDataSchemaType[]
  requestsSinceLastReport?: Schema.Schema.Type<typeof EdgeRequestStatsSchemaSchema>
  connectionConsumptionSinceLastReport?: Schema.Schema.Type<
    typeof ConnectionConsumptionSchemaSchema
  >
  requestConsumptionSinceLastReport?: Schema.Schema.Type<typeof RequestConsumptionSchemaSchema>
  hosting?: 'hosted' | 'self-hosted' | 'enterprise-self-hosted'
  apiKeyRevisionIds?: readonly Schema.Schema.Type<typeof EdgeApiKeyRevisionIdSchemaSchema>[] | null
}

export const EdgeInstanceDataSchemaSchema: Schema.Codec<EdgeInstanceDataSchemaType, unknown> =
  Schema.Struct({
    identifier: Schema.String.annotate({
      description:
        'The ID of the Edge process, typically a ULID. Newly generated for each restart of the instance.',
      jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
    appName: Schema.String.annotate({
      description:
        'The name of the application, configured by the user, typically persistent across restarts of Edge.',
      jsonSchemaExamples: ['unleash-edge-us-east-1'],
    }),
    region: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'Which region the Edge instance is running in. Set to AWS_REGION by default (if present).',
        jsonSchemaExamples: ['us-east-1'],
      }),
    ),
    edgeVersion: Schema.String.annotate({
      description: 'Which version (semver) of Edge is the Edge instance running.',
      jsonSchemaExamples: ['19.6.3'],
    }),
    processMetrics: Schema.optionalKey(Schema.NullOr(EdgeProcessMetricsSchemaSchema)),
    started: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'RFC3339 timestamp for when the Edge instance was started.' }),
    traffic: EdgeInstanceTrafficSchemaSchema,
    latencyUpstream: EdgeUpstreamLatencySchemaSchema,
    enricherMetrics: Schema.optionalKey(
      Schema.NullOr(
        Schema.StructWithRest(
          Schema.Struct({
            traffic: EdgeLatencyMetricsSchemaSchema,
            errors: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            timeouts: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['traffic', 'errors', 'timeouts'].includes(key)),
          ),
        ),
      ).annotate({ description: 'Context enrichment request latency, errors, and timeouts.' }),
    ),
    connectedStreamingClients: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'How many streaming clients are connected to the Edge instance.',
    }),
    connectedEdges: Schema.Array(Schema.suspend(() => EdgeInstanceDataSchemaSchema)).annotate({
      description: 'A list of Edge instances connected to the Edge instance.',
    }),
    requestsSinceLastReport: Schema.optionalKey(
      EdgeRequestStatsSchemaSchema.annotate({
        description:
          "Requests made to edge's endpoints since last report. Meant to be used for billing purposes.",
      }),
    ),
    connectionConsumptionSinceLastReport: Schema.optionalKey(
      ConnectionConsumptionSchemaSchema.annotate({
        description:
          'Connection consumption data since last report, including features and metrics consumption. Used for long-lived backend SDKs with backend controlled number of instances.',
      }),
    ),
    requestConsumptionSinceLastReport: Schema.optionalKey(
      RequestConsumptionSchemaSchema.annotate({
        description:
          'Request consumption data since last report, grouped by metered group. Used for frontend SDKs with unpredictable and potentially large number of user devices running those SDKs.',
      }),
    ),
    hosting: Schema.optionalKey(
      Schema.Literals(['hosted', 'self-hosted', 'enterprise-self-hosted']).annotate({
        description:
          'A marker that tells Unleash whether this Edge instance is self-hosted, enterprise self-hosted, or hosted by Unleash.',
      }),
    ),
    apiKeyRevisionIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(EdgeApiKeyRevisionIdSchemaSchema)).annotate({
        description:
          'List of API keys (represented by their environment and projects) and revision ids to make it easier to track sync state of edge',
      }),
    ),
  }).annotate({ description: 'Represents Edge instance observability data.' })

export type EdgeInstanceDataSchema = Schema.Schema.Type<typeof EdgeInstanceDataSchemaSchema>

export const CdnApiTokenSchemaSchema = Schema.Struct({
  tokenName: Schema.String.annotate({
    description: 'The name of the token.',
    jsonSchemaExamples: ['token-64522'],
  }),
  project: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The project that the token should be valid for. Defaults to "*" meaning every project.',
      jsonSchemaExamples: ['project-851'],
    }),
  ),
  environment: Schema.String.annotate({
    description: 'The environment that the token should be valid for.',
    jsonSchemaExamples: ['development'],
  }),
  expiresAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({
      description: 'The time when this token should expire.',
      jsonSchemaExamples: ['2023-07-04T11:26:24+02:00'],
    }),
  ),
}).annotate({ description: 'The data required to create an CDN API token.' })

export type CdnApiTokenSchema = Schema.Schema.Type<typeof CdnApiTokenSchemaSchema>

export const CdnApiTokensSchemaSchema = Schema.Struct({
  tokens: Schema.optionalKey(
    Schema.Array(CdnApiTokenSchemaSchema).annotate({ description: 'List of tokens for CDN' }),
  ),
}).annotate({ description: 'List of CDN tokens.' })

export type CdnApiTokensSchema = Schema.Schema.Type<typeof CdnApiTokensSchemaSchema>

export const ChangeRequestReviewerSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Number.annotate({
      description: 'Id of the user available to review',
      jsonSchemaExamples: [23],
    }),
    email: Schema.String.annotate({
      description: 'The email of the approving user',
      jsonSchemaExamples: ['email@example.com'],
    }),
    username: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The username of the approving user',
        jsonSchemaExamples: ['unleash-user'],
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The name of the approving user',
        jsonSchemaExamples: ['Reviewer Approver'],
      }),
    ),
    imageUrl: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).annotate({ description: "The URL where the user's image can be found." }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'email', 'username', 'name', 'imageUrl'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Information about a user available to review a change request' })

export type ChangeRequestReviewerSchema = Schema.Schema.Type<
  typeof ChangeRequestReviewerSchemaSchema
>

export const ChangeRequestAvailableReviewersSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    reviewers: Schema.Array(ChangeRequestReviewerSchemaSchema).annotate({
      description: 'a list of reviewers',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['reviewers'].includes(key))),
  )
  .annotate({ description: 'A list of users available to review a change request.' })

export type ChangeRequestAvailableReviewersSchema = Schema.Schema.Type<
  typeof ChangeRequestAvailableReviewersSchemaSchema
>

export const AvailableImpactMetricsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    metrics: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The metric name.',
            jsonSchemaExamples: ['http_requests_total'],
          }),
          help: Schema.String.annotate({
            description: 'The help text for the metric.',
            jsonSchemaExamples: ['Total number of HTTP requests.'],
          }),
          displayName: Schema.String.annotate({
            description: 'A human-readable display name.',
            jsonSchemaExamples: ['HTTP Requests Total'],
          }),
          source: Schema.Literals(['internal', 'external']).annotate({
            description: 'Whether this metric comes from an internal or external source.',
            jsonSchemaExamples: ['internal'],
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['name', 'help', 'displayName', 'source'].includes(key),
          ),
        ),
      ),
    ).annotate({ description: 'The list of available impact metrics.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['metrics'].includes(key))))
  .annotate({ description: 'Response containing the available impact metrics and their metadata.' })

export type AvailableImpactMetricsSchema = Schema.Schema.Type<
  typeof AvailableImpactMetricsSchemaSchema
>

export const ImpactMetricsDataSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    start: Schema.String.annotate({
      description: 'The start of the queried time range as a Unix epoch timestamp in seconds.',
      jsonSchemaExamples: ['1712745600'],
    }),
    end: Schema.String.annotate({
      description: 'The end of the queried time range as a Unix epoch timestamp in seconds.',
      jsonSchemaExamples: ['1712832000'],
    }),
    step: Schema.String.annotate({
      description: 'The step interval between data points.',
      jsonSchemaExamples: ['15m'],
    }),
    series: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          metric: Schema.Record(Schema.String, Schema.String).annotate({
            description: 'Label key-value pairs identifying this series.',
          }),
          data: Schema.Array(
            Schema.Array(
              Schema.Union([
                Schema.Number.annotate({ description: 'Unix timestamp in seconds.' }),
                Schema.String.annotate({ description: 'Metric value as a string.' }),
              ]),
            )
              .check(Schema.isBetweenLength(2, 2))
              .annotate({
                description:
                  'A [timestamp, value] tuple. The first element is a Unix timestamp (number), the second is the metric value (string).',
              }),
          ).annotate({
            description:
              'Array of [timestamp, value] data points. Timestamps are Unix epoch seconds; values are strings.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['metric', 'data'].includes(key)),
        ),
      ),
    ).annotate({ description: 'Array of time series results.' }),
    labels: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'Available label values for the queried metric, keyed by label name.',
    }),
    debug: Schema.optionalKey(
      Schema.Struct({
        query: Schema.optionalKey(
          Schema.String.annotate({ description: 'The PromQL query that was executed.' }),
        ),
        metricType: Schema.optionalKey(
          Schema.String.annotate({ description: 'The resolved metric type.' }),
        ),
        isTruncated: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the series data was truncated due to limits.',
          }),
        ),
      }).annotate({
        description:
          'Internal debug information. This field is not part of the public API and may be removed without notice.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['start', 'end', 'step', 'series', 'labels', 'debug'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Response containing time series data from a metrics source.' })

export type ImpactMetricsDataSchema = Schema.Schema.Type<typeof ImpactMetricsDataSchemaSchema>

export const ImpactMetricsConfigSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description:
        'The unique ULID identifier for this impact metric configuration. Generated automatically if not provided.',
      jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
    metricName: Schema.String.annotate({
      description:
        'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
      jsonSchemaExamples: ['unleash_counter_feature_toggle_usage_total'],
    }),
    timeRange: Schema.Literals(['hour', 'day', 'week', 'month']).annotate({
      description: 'The time range for the metric data.',
      jsonSchemaExamples: ['day'],
    }),
    aggregationMode: Schema.Literals(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50']).annotate({
      description: 'The aggregation mode for the metric data.',
      jsonSchemaExamples: ['rps'],
    }),
    labelSelectors: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
      description: 'The selected labels and their values for filtering the metric data.',
      jsonSchemaExamples: [{ environment: ['development'], project: ['default'] }],
    }),
    source: Schema.optionalKey(
      Schema.Literals(['internal', 'external']).annotate({
        description: 'The Prometheus data source for this metric. Defaults to internal.',
        jsonSchemaExamples: ['internal'],
      }),
    ),
    displayName: Schema.String.annotate({
      description: 'The human readable display name of the impact metric',
      jsonSchemaExamples: ['feature_toggle_usage_total'],
    }),
    yAxisMin: Schema.Literals(['auto', 'zero']).annotate({
      description: 'Whether the chart should begin at zero on the y-axis.',
      jsonSchemaExamples: ['auto'],
    }),
    step: Schema.optionalKey(
      Schema.NullOr(Schema.Literals(['1m', '15m', '3h', '1d'])).annotate({
        description:
          'The step interval for querying metrics data. This is automatically calculated from the timeRange and stored when the metric is created or updated.',
        jsonSchemaExamples: ['15m'],
      }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Optional title for the impact metric chart.',
        jsonSchemaExamples: ['Feature Toggle Usage'],
      }),
    ),
    mode: Schema.optionalKey(
      Schema.Literals(['read', 'write']).annotate({
        description:
          'The access mode for this impact metric configuration: "read" when referenced by a safeguard, "write" otherwise.',
        jsonSchemaExamples: ['write'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'metricName',
          'timeRange',
          'aggregationMode',
          'labelSelectors',
          'source',
          'displayName',
          'yAxisMin',
          'step',
          'title',
          'mode',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Describes the configuration for a single impact metric chart.' })

export type ImpactMetricsConfigSchema = Schema.Schema.Type<typeof ImpactMetricsConfigSchemaSchema>

export const ImpactMetricsConfigListSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    configs: Schema.Array(ImpactMetricsConfigSchemaSchema).annotate({
      description: 'The list of impact metrics configurations.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['configs'].includes(key))))
  .annotate({ description: 'A list of impact metrics configurations for a feature flag.' })

export type ImpactMetricsConfigListSchema = Schema.Schema.Type<
  typeof ImpactMetricsConfigListSchemaSchema
>

export const CreateImpactMetricsConfigSchemaSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique ULID identifier for this impact metric configuration. Generated automatically if not provided.',
      jsonSchemaExamples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
    }),
  ),
  metricName: Schema.String.annotate({
    description:
      'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
    jsonSchemaExamples: ['unleash_counter_feature_toggle_usage_total'],
  }),
  timeRange: Schema.Literals(['hour', 'day', 'week', 'month']).annotate({
    description: 'The time range for the metric data.',
    jsonSchemaExamples: ['day'],
  }),
  yAxisMin: Schema.Literals(['auto', 'zero']).annotate({
    description: 'Whether the chart should begin at zero on the y-axis.',
    jsonSchemaExamples: ['auto'],
  }),
  aggregationMode: Schema.Literals(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50']).annotate({
    description: 'The aggregation mode for the metric data.',
    jsonSchemaExamples: ['rps'],
  }),
  labelSelectors: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
    description: 'The selected labels and their values for filtering the metric data.',
    jsonSchemaExamples: [{ environment: ['development'], project: ['default'] }],
  }),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional title for the impact metric chart.',
      jsonSchemaExamples: ['Feature Toggle Usage'],
    }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['internal', 'external']).annotate({
      description: 'The Prometheus data source for this metric. Defaults to internal.',
      jsonSchemaExamples: ['internal'],
    }),
  ),
}).annotate({ description: 'Describes the configuration for a single impact metric chart.' })

export type CreateImpactMetricsConfigSchema = Schema.Schema.Type<
  typeof CreateImpactMetricsConfigSchemaSchema
>

export const RegisterImpactMetricSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z_:][a-zA-Z0-9_:]*$/),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description:
        'The metric name. Must start with a letter or underscore and contain only alphanumerics, underscores or colons.',
      jsonSchemaExamples: ['checkout_completions'],
    }),
    type: Schema.Literals(['counter', 'gauge', 'histogram']).annotate({
      description: 'The type of metric to register.',
      jsonSchemaExamples: ['counter'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['name', 'type'].includes(key))),
  )
  .annotate({ description: 'Describes a new impact metric to register with a zero initial value.' })

export type RegisterImpactMetricSchema = Schema.Schema.Type<typeof RegisterImpactMetricSchemaSchema>

export const ExternalImpactMetricsSourceSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.Boolean.annotate({
      description:
        'Whether the external impact-metrics source is active. When `true`, `url` must be a valid non-empty URL.',
      jsonSchemaExamples: [true],
    }),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Base URL of the external impact-metrics source. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests. Required (non-empty, valid URL) when `enabled` is true; an empty string is discarded when `enabled` is false.',
        jsonSchemaExamples: ['https://metrics.example.com'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['enabled', 'url'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Configuration for connecting to an external impact-metrics source (any Prometheus-compatible endpoint). A valid URL must be supplied whenever `enabled` is true, including when re-enabling after a previous disable.',
    jsonSchemaExamples: [{ enabled: true, url: 'https://metrics.example.com' }],
  })

export type ExternalImpactMetricsSourceSchema = Schema.Schema.Type<
  typeof ExternalImpactMetricsSourceSchemaSchema
>

export const SetExternalImpactMetricsSourceSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.Boolean.annotate({
      description:
        'Whether the external impact-metrics source is active. When `true`, `url` must be a valid non-empty URL.',
      jsonSchemaExamples: [true],
    }),
    url: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Base URL of the external impact-metrics source. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests. Required (non-empty, valid URL) when `enabled` is true; an empty string is discarded when `enabled` is false.',
        jsonSchemaExamples: ['https://metrics.example.com'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['enabled', 'url'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Configuration for connecting to an external impact-metrics source (any Prometheus-compatible endpoint). A valid URL must be supplied whenever `enabled` is true, including when re-enabling after a previous disable.',
    jsonSchemaExamples: [{ enabled: true, url: 'https://metrics.example.com' }],
  })

export type SetExternalImpactMetricsSourceSchema = Schema.Schema.Type<
  typeof SetExternalImpactMetricsSourceSchemaSchema
>

export const ValidateExternalImpactMetricsSourceSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    url: Schema.String.annotate({
      description:
        'Base URL of the external impact-metrics source to test. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests.',
      jsonSchemaExamples: ['https://metrics.example.com'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['url'].includes(key))))
  .annotate({
    description:
      'Request body for validating an external impact-metrics source URL. The URL is checked on the fly and is not persisted.',
    jsonSchemaExamples: [{ url: 'https://metrics.example.com' }],
  })

export type ValidateExternalImpactMetricsSourceSchema = Schema.Schema.Type<
  typeof ValidateExternalImpactMetricsSourceSchemaSchema
>

export const ValidateExternalImpactMetricsSourceResultSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    metrics: Schema.Array(Schema.String).annotate({
      description:
        'List of metric names discovered at the supplied URL. Empty when the URL could not be validated.',
      jsonSchemaExamples: [['http_requests_total', 'process_cpu_seconds_total']],
    }),
    error: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Human-readable explanation of why the URL could not be validated. Omitted on success.',
        jsonSchemaExamples: ['External source returned HTTP 401'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['metrics', 'error'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Result of validating an external impact-metrics source URL. The endpoint always returns 200; failures are reported in the `error` field while `metrics` is empty.',
  })

export type ValidateExternalImpactMetricsSourceResultSchema = Schema.Schema.Type<
  typeof ValidateExternalImpactMetricsSourceResultSchemaSchema
>

export const DetailedInvoicesLineSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.String.annotate({
      description: 'Description of the line item',
      jsonSchemaExamples: ['1 x Unleash PAYG Seat (at $75.00 / month)'],
    }),
    quantity: Schema.Number.annotate({
      description: 'Quantity of the item',
      jsonSchemaExamples: [1],
    }),
    totalAmount: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Total amount for this line item in minor currency units',
        jsonSchemaExamples: [7500],
      }),
    ),
    currency: Schema.String.annotate({ description: 'Currency code', jsonSchemaExamples: ['usd'] }),
    lookupKey: Schema.String.annotate({
      description: 'Lookup key identifying the product/pricing',
      jsonSchemaExamples: ['auth_app_payg_seat'],
    }),
    startDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Optional start date for the metered period',
        jsonSchemaExamples: ['2025-11-01T00:00:00.000Z'],
      }),
    ),
    endDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'Optional end date for the metered period',
        jsonSchemaExamples: ['2025-11-30T23:59:59.999Z'],
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Optional limit associated with the line item',
        jsonSchemaExamples: [5],
      }),
    ),
    consumption: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Optional consumption associated with the line item',
        jsonSchemaExamples: [0],
      }),
    ),
    unitPrice: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Unit price for the line item',
        jsonSchemaExamples: [0.05],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'description',
        'quantity',
        'totalAmount',
        'currency',
        'lookupKey',
        'startDate',
        'endDate',
        'limit',
        'consumption',
        'unitPrice',
      ].includes(key),
    ),
  ),
)

export type DetailedInvoicesLineSchema = Schema.Schema.Type<typeof DetailedInvoicesLineSchemaSchema>

export const DetailedInvoicesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    planPrice: Schema.optionalKey(
      Schema.Number.annotate({ description: 'The plan price', jsonSchemaExamples: [50] }),
    ),
    planCurrency: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The currency code for the plan price',
        jsonSchemaExamples: ['usd'],
      }),
    ),
    invoices: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          invoiceDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'When the invoice was created',
            jsonSchemaExamples: ['2025-11-01T00:00:00.000Z'],
          }),
          dueDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'When the invoice is due',
              jsonSchemaExamples: ['2025-11-13T00:00:00.000Z'],
            }),
          ),
          periodStart: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Start of the billing period the invoice covers',
              jsonSchemaExamples: ['2025-11-01T00:00:00.000Z'],
            }),
          ),
          periodEnd: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'End of the billing period the invoice covers',
              jsonSchemaExamples: ['2025-12-01T00:00:00.000Z'],
            }),
          ),
          status: Schema.String.annotate({
            description: 'The current status of the invoice',
            jsonSchemaExamples: ['upcoming'],
          }),
          totalAmount: Schema.Number.annotate({
            description: 'Total amount for the invoice',
            jsonSchemaExamples: [80],
          }),
          subtotal: Schema.Number.annotate({
            description: 'Subtotal amount for the invoice',
            jsonSchemaExamples: [70],
          }),
          currency: Schema.String.annotate({
            description: 'The currency code for the invoice',
            jsonSchemaExamples: ['usd'],
          }),
          taxAmount: Schema.Number.annotate({
            description: 'Tax amount for the invoice',
            jsonSchemaExamples: [10],
          }),
          taxPercentage: Schema.Number.annotate({
            description: 'Tax percentage for the invoice',
            jsonSchemaExamples: [10],
          }),
          invoiceURL: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'A URL pointing to where the invoice can be found.',
              jsonSchemaExamples: ['https://invoice.stripe.com/i/acct_.../test_...?'],
            }),
          ),
          invoicePDF: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'A link to a PDF-version of the invoice.',
              jsonSchemaExamples: ['https://pay.stripe.com/invoice/acct_.../test_.../pdf?s=ap'],
            }),
          ),
          monthText: Schema.String.annotate({
            description: 'Human-readable month label for the invoice period',
            jsonSchemaExamples: ['November 2025'],
          }),
          mainLines: Schema.Array(DetailedInvoicesLineSchemaSchema).annotate({
            description: 'Primary line items (packages, seats, etc.)',
          }),
          usageLines: Schema.Array(DetailedInvoicesLineSchemaSchema).annotate({
            description: 'Usage line items (traffic, consumption usage, overages)',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'invoiceDate',
              'dueDate',
              'periodStart',
              'periodEnd',
              'status',
              'totalAmount',
              'subtotal',
              'currency',
              'taxAmount',
              'taxPercentage',
              'invoiceURL',
              'invoicePDF',
              'monthText',
              'mainLines',
              'usageLines',
            ].includes(key),
          ),
        ),
      ),
    ).annotate({ description: 'List of invoices with their line items' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['planPrice', 'planCurrency', 'invoices'].includes(key)),
    ),
  )
  .annotate({ description: 'Detailed invoices response with nested line items' })

export type DetailedInvoicesSchema = Schema.Schema.Type<typeof DetailedInvoicesSchemaSchema>

export const MilestoneProgressionSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    sourceMilestone: Schema.String.annotate({
      description: 'The ID of the source milestone',
      jsonSchemaExamples: ['milestone-1'],
    }),
    targetMilestone: Schema.String.annotate({
      description: 'The ID of the target milestone',
      jsonSchemaExamples: ['milestone-2'],
    }),
    transitionCondition: TransitionConditionSchemaSchema.annotate({
      description: 'The condition that triggers the transition',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['sourceMilestone', 'targetMilestone', 'transitionCondition'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A milestone progression configuration' })

export type MilestoneProgressionSchema = Schema.Schema.Type<typeof MilestoneProgressionSchemaSchema>

export const ChangeMilestoneProgressionSchemaSchema = Schema.Struct({
  targetMilestone: Schema.String.annotate({
    description: 'The ID of the target milestone',
    jsonSchemaExamples: ['11K7NXD655W7R89659K58RE07B'],
  }),
  transitionCondition: TransitionConditionSchemaSchema.annotate({
    description: 'The condition configuration for the transition',
  }),
}).annotate({ description: 'Request body to create or update a milestone progression' })

export type ChangeMilestoneProgressionSchema = Schema.Schema.Type<
  typeof ChangeMilestoneProgressionSchemaSchema
>

export const ApproveUserAccessRequestSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    rootRole: Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the root role to assign to the new user.',
      jsonSchemaExamples: [2],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['rootRole'].includes(key))),
  )
  .annotate({ description: 'The data required to approve a user access request.' })

export type ApproveUserAccessRequestSchema = Schema.Schema.Type<
  typeof ApproveUserAccessRequestSchemaSchema
>

export const UserAccessRequestSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'The unique ULID identifier for this user access request.',
      jsonSchemaExamples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
    }),
    email: Schema.String.annotate({
      description: 'The email address of the user requesting access.',
      jsonSchemaExamples: ['rocky@planet-erid.com'],
    }),
    requestedAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time of when the user access was requested.',
      jsonSchemaExamples: ['2023-12-27T13:37:00+01:00'],
    }),
    imageUrl: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The URL of the user profile image generated based on the email address.',
        jsonSchemaExamples: ['https://www.gravatar.com/avatar/abc123'],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'email', 'requestedAt', 'imageUrl'].includes(key)),
    ),
  )
  .annotate({ description: 'An object describing a user access request.' })

export type UserAccessRequestSchema = Schema.Schema.Type<typeof UserAccessRequestSchemaSchema>

export const UserAccessRequestsSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    userAccessRequests: Schema.Array(UserAccessRequestSchemaSchema).annotate({
      description: 'A list of user access requests.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['userAccessRequests'].includes(key)),
    ),
  )
  .annotate({ description: 'A response model with a list of user access requests.' })

export type UserAccessRequestsSchema = Schema.Schema.Type<typeof UserAccessRequestsSchemaSchema>

export const UserAccessLogEntrySchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    user: Schema.StructWithRest(
      Schema.Struct({
        id: Schema.Number.check(Schema.isInt()).annotate({
          description: 'The id of the user.',
          jsonSchemaExamples: [123],
        }),
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The name of the user.',
            jsonSchemaExamples: ['John Doe'],
          }),
        ),
        username: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The username of the user.',
            jsonSchemaExamples: ['john'],
          }),
        ),
        email: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The email of the user.',
            jsonSchemaExamples: ['john.doe@example.com'],
          }),
        ),
        imageUrl: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The URL of the user profile image, derived from their email (a Gravatar).',
            jsonSchemaExamples: ['https://gravatar.com/avatar/21232f297a57a5a743894a0e4a801fc3'],
          }),
        ),
        rootRole: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The id of the user root role — their current role for active users, or the role they held at removal for removed users. Resolve it against the `rootRoles` list on the response.',
            jsonSchemaExamples: [1],
          }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    )
      .check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['id', 'name', 'username', 'email', 'imageUrl', 'rootRole'].includes(key),
          ),
        ),
      )
      .annotate({
        description:
          'The user this entry describes. Mirrors the identity fields of an Unleash user so it can be rendered like any other user reference.',
      }),
    status: Schema.Literals(['added', 'removed']).annotate({
      description: 'Whether the user is currently added to the instance, or has been removed.',
      jsonSchemaExamples: ['added'],
    }),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description: 'When the user was added to the instance.',
        jsonSchemaExamples: ['2023-12-31T23:59:59.999Z'],
      }),
    ),
    removedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({
        description:
          'When the user was removed from the instance. Omitted if the user is still active.',
        jsonSchemaExamples: ['2024-01-25T11:42:00.345Z'],
      }),
    ),
    performedBy: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The id of the acting user.',
            jsonSchemaExamples: [1],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the acting user.',
              jsonSchemaExamples: ['John Doe'],
            }),
          ),
          imageUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The profile image URL of the acting user.',
              jsonSchemaExamples: ['https://gravatar.com/avatar/21232f297a57a5a743894a0e4a801fc3'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'name', 'imageUrl'].includes(key)),
          ),
        )
        .annotate({
          description:
            'The user who performed the most recent action on this user (the removal if removed, otherwise the creation). Omitted when the actor is unknown.',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['user', 'status', 'createdAt', 'removedAt', 'performedBy'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A single user access log entry: when a user was added to and/or removed from the Unleash instance, the role they held, and who performed the action.',
  })

export type UserAccessLogEntrySchema = Schema.Schema.Type<typeof UserAccessLogEntrySchemaSchema>

export const UserAccessLogSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.Array(UserAccessLogEntrySchemaSchema).annotate({
      description: 'The list of user access log entries.',
    }),
    total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The total number of user access log entries.',
      jsonSchemaExamples: [0],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['items', 'total'].includes(key)),
    ),
  )
  .annotate({
    description: 'A paginated list of user access log entries derived from the audit event stream.',
  })

export type UserAccessLogSchema = Schema.Schema.Type<typeof UserAccessLogSchemaSchema>

export const SurveyAnswersSchemaSchema = Schema.Record(
  Schema.String,
  Schema.Union([
    Schema.Number,
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ),
    ).check(Schema.isMaxLength(20)),
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ),
  ]),
).annotate({
  description:
    'Answers keyed by question id of at most 255 characters. Free text is a string, a rating is a number and a multiple choice is a list of strings.',
  jsonSchemaExamples: [{ satisfaction: 4, why: 'Fast', areas: ['Speed'] }],
})

export type SurveyAnswersSchema = Schema.Schema.Type<typeof SurveyAnswersSchemaSchema>

export const CreateSurveyResponseSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    surveyVersion: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'The version of the survey the answers were given to, so responses stay comparable when questions change.',
      jsonSchemaExamples: [1],
    }),
    environmentId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: 'The environment the survey was answered in.',
      jsonSchemaExamples: ['production'],
    }),
    respondentId: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description: 'Identifies the respondent across responses.',
        jsonSchemaExamples: ['8c4b2f1e'],
      }),
    ),
    answers: SurveyAnswersSchemaSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['surveyVersion', 'environmentId', 'respondentId', 'answers'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A response to a survey.' })

export type CreateSurveyResponseSchema = Schema.Schema.Type<typeof CreateSurveyResponseSchemaSchema>

export const SurveyQuestionSchemaSchema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'Identifies the question. Answers are keyed by it.',
        jsonSchemaExamples: ['ease'],
      }),
      prompt: Schema.String.annotate({
        description: 'The question shown to the respondent.',
        jsonSchemaExamples: ['How easy was it?'],
      }),
      required: Schema.Boolean.annotate({
        description: 'Whether the respondent must answer the question.',
        jsonSchemaExamples: [true],
      }),
      type: Schema.Literal('free-text').annotate({ jsonSchemaExamples: ['free-text'] }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'prompt', 'required', 'type'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'Identifies the question. Answers are keyed by it.',
        jsonSchemaExamples: ['ease'],
      }),
      prompt: Schema.String.annotate({
        description: 'The question shown to the respondent.',
        jsonSchemaExamples: ['How easy was it?'],
      }),
      required: Schema.Boolean.annotate({
        description: 'Whether the respondent must answer the question.',
        jsonSchemaExamples: [true],
      }),
      type: Schema.Literal('rating').annotate({ jsonSchemaExamples: ['rating'] }),
      scale: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(2),
        Schema.isLessThanOrEqualTo(10),
      ).annotate({
        description: 'The highest rating a respondent can give.',
        jsonSchemaExamples: [5],
      }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'prompt', 'required', 'type', 'scale'].includes(key),
      ),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'Identifies the question. Answers are keyed by it.',
        jsonSchemaExamples: ['ease'],
      }),
      prompt: Schema.String.annotate({
        description: 'The question shown to the respondent.',
        jsonSchemaExamples: ['How easy was it?'],
      }),
      required: Schema.Boolean.annotate({
        description: 'Whether the respondent must answer the question.',
        jsonSchemaExamples: [true],
      }),
      type: Schema.Literal('multi-choice').annotate({ jsonSchemaExamples: ['multi-choice'] }),
      options: Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      )
        .check(Schema.isMinLength(1), Schema.isUnique())
        .annotate({
          description: 'The options a respondent can choose from.',
          jsonSchemaExamples: [['Developer', 'PM', 'Other']],
        }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'prompt', 'required', 'type', 'options'].includes(key),
      ),
    ),
  ),
]).annotate({
  description:
    'A question of a survey. Free text is answered with a string, a rating with a number from 1 to the scale and a multiple choice with a list of the options.',
  jsonSchemaExamples: [
    { id: 'ease', type: 'rating', prompt: 'How easy was it?', required: true, scale: 5 },
  ],
})

export type SurveyQuestionSchema = Schema.Schema.Type<typeof SurveyQuestionSchemaSchema>

export const SurveyResponseSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'The id of the response.',
      jsonSchemaExamples: ['01JA8Z3K2M4N5P6Q7R8S9T0V1W'],
    }),
    surveyVersion: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        'The version of the survey the answers were given to. Questions may have changed since.',
      jsonSchemaExamples: [1],
    }),
    respondentId: Schema.NullOr(Schema.String).annotate({
      description: 'Identifies the respondent across responses. Null for anonymous responses.',
      jsonSchemaExamples: ['8c4b2f1e'],
    }),
    answers: SurveyAnswersSchemaSchema,
    createdAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When the response was submitted.',
      jsonSchemaExamples: ['2026-10-14T15:20:11.000Z'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'surveyVersion', 'respondentId', 'answers', 'createdAt'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'A submitted response to a survey.' })

export type SurveyResponseSchema = Schema.Schema.Type<typeof SurveyResponseSchemaSchema>

export const SurveyResponsesPageSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The number of responses matching the filters, across all pages.',
      jsonSchemaExamples: [120],
    }),
    offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'The applied number of matching responses skipped.',
      jsonSchemaExamples: [0],
    }),
    limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'The applied maximum number of responses returned.',
      jsonSchemaExamples: [50],
    }),
    responses: Schema.Array(SurveyResponseSchemaSchema).annotate({
      description: 'The responses in this page, newest first.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['total', 'offset', 'limit', 'responses'].includes(key)),
    ),
  )
  .annotate({ description: 'The requested page of the responses matching the filters.' })

export type SurveyResponsesPageSchema = Schema.Schema.Type<typeof SurveyResponsesPageSchemaSchema>

export const SurveyResponsesSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    surveyName: Schema.String.annotate({
      description: 'The name of the flag that delivers the survey.',
      jsonSchemaExamples: ['survey-flag-creation'],
    }),
    project: Schema.String.annotate({
      description: 'The project of the flag that delivers the survey.',
      jsonSchemaExamples: ['default'],
    }),
    archived: Schema.Boolean.annotate({
      description: 'Whether the flag that delivers the survey is archived.',
      jsonSchemaExamples: [false],
    }),
    survey: Schema.NullOr(
      Schema.StructWithRest(
        Schema.Struct({
          title: Schema.NullOr(Schema.String).annotate({
            description:
              'The title of the survey. Null when the survey definition does not set one.',
            jsonSchemaExamples: ['How was creating your flag?'],
          }),
          description: Schema.NullOr(Schema.String).annotate({
            description:
              'The description of the survey. Null when the survey definition does not set one.',
            jsonSchemaExamples: ['Three quick questions.'],
          }),
          questions: Schema.Array(SurveyQuestionSchemaSchema).annotate({
            description: 'The current questions of the survey.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['title', 'description', 'questions'].includes(key)),
        ),
      ),
    ).annotate({
      description:
        'The current definition of the survey, read from the variant payload of the flag. Null when no strategy variant holds a valid survey definition.',
    }),
    page: SurveyResponsesPageSchemaSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['surveyName', 'project', 'archived', 'survey', 'page'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'A survey with its current questions and its responses matching the filters, newest first.',
  })

export type SurveyResponsesSchema = Schema.Schema.Type<typeof SurveyResponsesSchemaSchema>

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

export const getApiAdminProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.optionalKey(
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
      view: Schema.optionalKey(Schema.Literal('core')),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectsSchemaSchema),
})

export const postApiAdminProjectsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateProjectSchemaSchema),
  response: Schema.toStandardSchemaV1(ProjectCreatedSchemaSchema),
})

export const postApiAdminProjectsValidateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ValidateProjectSchemaSchema),
})

export const putApiAdminProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateProjectSchemaSchema),
})

export const deleteApiAdminProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const putApiAdminProjectsProjectIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateProjectEnterpriseSettingsSchemaSchema),
})

export const postApiAdminProjectsArchiveProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const postApiAdminProjectsReviveProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const getApiAdminProjectsProjectIdAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  response: Schema.toStandardSchemaV1(ProjectAccessSchemaSchema),
})

export const putApiAdminProjectsProjectIdAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(ProjectAccessConfigurationSchemaSchema),
})

export const postApiAdminProjectsProjectIdAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(ProjectAddAccessSchemaSchema),
})

export const getApiAdminProjectsRolesRoleIdAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ roleId: Schema.String })),
  response: Schema.toStandardSchemaV1(ProjectRoleUsageSchemaSchema),
})

export const putApiAdminProjectsProjectIdUsersUserIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, userId: Schema.String }),
  ),
})

export const deleteApiAdminProjectsProjectIdUsersUserIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, userId: Schema.String }),
  ),
})

export const putApiAdminProjectsProjectIdGroupsGroupIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, groupId: Schema.String }),
  ),
})

export const deleteApiAdminProjectsProjectIdGroupsGroupIdRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, groupId: Schema.String }),
  ),
})

export const postApiAdminProjectsProjectIdFeaturesFeatureNameChangeProjectHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ChangeProjectSchemaSchema),
})

export const getApiAdminPermissionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AdminPermissionsSchemaSchema),
})

export const getApiAdminMetricsRpsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(RequestsPerSecondSegmentedSchemaSchema),
})

export const getApiAdminMetricsTrafficHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      grouping: Schema.Literals(['daily', 'monthly']).annotate({ jsonSchemaExamples: ['daily'] }),
      from: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
      to: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2024-01-31'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TrafficUsageDataSegmentedCombinedSchemaSchema),
})

export const getApiAdminMetricsConnectionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      grouping: Schema.Literals(['daily', 'monthly']).annotate({ jsonSchemaExamples: ['daily'] }),
      from: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
      to: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2024-01-31'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MeteredConnectionsSchemaSchema),
})

export const getApiAdminMetricsRequestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      grouping: Schema.Literals(['daily', 'monthly']).annotate({ jsonSchemaExamples: ['daily'] }),
      from: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2024-01-01'] }),
      to: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({ jsonSchemaExamples: ['2024-01-31'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MeteredRequestsSchemaSchema),
})

export const getApiAdminNotificationsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(NotificationsSchemaSchema),
})

export const postApiAdminNotificationsReadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MarkNotificationsAsReadSchemaSchema),
})

export const getApiAdminInsightsLifecycleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      projects: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['project1,project2,project3'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LifecycleTrendsSchemaSchema),
})

export const getApiAdminInsightsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2024-01-01'] })),
      to: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2024-01-31'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(InstanceInsightsSchemaSchema),
})

export const putApiAdminEmailSubscriptionSubscriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription: Schema.String })),
})

export const deleteApiAdminEmailSubscriptionSubscriptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription: Schema.String })),
})

export const getApiAdminLicensedUsersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LicensedUsersSchemaSchema),
})

export const postApiClientMetricsEdgeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EdgeInstanceDataSchemaSchema),
})

export const postApiClientEdgeLicensingHeartbeatHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EdgeLicenseStateSchemaSchema),
})

export const postApiAdminFeaturesValidateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ValidateFeatureSchemaSchema),
})

export const getApiAdminFeaturesFeatureNameTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String })),
  response: Schema.toStandardSchemaV1(TagsSchemaSchema),
})

export const putApiAdminFeaturesFeatureNameTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateTagsSchemaSchema),
  response: Schema.toStandardSchemaV1(TagsSchemaSchema),
})

export const postApiAdminFeaturesFeatureNameTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String })),
  json: Schema.toStandardSchemaV1(TagSchemaSchema),
  response: Schema.toStandardSchemaV1(TagSchemaSchema),
})

export const deleteApiAdminFeaturesFeatureNameTagsTypeValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ featureName: Schema.String, type: Schema.String, value: Schema.String }),
  ),
})

export const getApiAdminFeatureTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(FeatureTypesSchemaSchema),
})

export const putApiAdminFeatureTypesIdLifetimeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateFeatureTypeLifetimeSchemaSchema),
  response: Schema.toStandardSchemaV1(FeatureTypeSchemaSchema),
})

export const deleteApiAdminArchiveFeatureNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String })),
})

export const postApiAdminArchiveReviveFeatureNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String })),
})

export const getApiAdminStrategiesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(StrategiesSchemaSchema),
})

export const postApiAdminStrategiesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateStrategySchemaSchema),
  response: Schema.toStandardSchemaV1(StrategySchemaSchema),
})

export const getApiAdminStrategiesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(StrategySchemaSchema),
})

export const putApiAdminStrategiesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateStrategySchemaSchema),
})

export const deleteApiAdminStrategiesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const postApiAdminStrategiesStrategyNameDeprecateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ strategyName: Schema.String })),
})

export const postApiAdminStrategiesStrategyNameReactivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ strategyName: Schema.String })),
})

export const getApiAdminEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(EventsSchemaSchema),
})

export const getApiAdminEventsFeatureNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String })),
  response: Schema.toStandardSchemaV1(FeatureEventsSchemaSchema),
})

export const getApiAdminEventCreatorsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EventCreatorsSchemaSchema),
})

export const postApiAdminPlaygroundHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PlaygroundRequestSchemaSchema),
  response: Schema.toStandardSchemaV1(PlaygroundResponseSchemaSchema),
})

export const postApiAdminPlaygroundAdvancedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdvancedPlaygroundRequestSchemaSchema),
  response: Schema.toStandardSchemaV1(AdvancedPlaygroundResponseSchemaSchema),
})

export const postApiAdminPlaygroundFeaturesFeatureNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String })),
  json: Schema.toStandardSchemaV1(PlaygroundFeatureRequestSchemaSchema),
  response: Schema.toStandardSchemaV1(PlaygroundFeatureResponseSchemaSchema),
})

export const getApiAdminMetricsUnknownFlagsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UnknownFlagsResponseSchemaSchema),
})

export const getApiAdminMetricsApplicationsAppNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appName: Schema.String })),
  response: Schema.toStandardSchemaV1(ApplicationSchemaSchema),
})

export const postApiAdminMetricsApplicationsAppNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appName: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateApplicationSchemaSchema),
})

export const deleteApiAdminMetricsApplicationsAppNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appName: Schema.String })),
})

export const getApiAdminMetricsApplicationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_app'] })),
      offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
      sortBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['type'] })),
      sortOrder: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['desc'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApplicationsSchemaSchema),
})

export const getApiAdminMetricsApplicationsAppNameOverviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appName: Schema.String })),
  response: Schema.toStandardSchemaV1(ApplicationOverviewSchemaSchema),
})

export const getApiAdminMetricsInstancesAppNameEnvironmentEnvironmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ appName: Schema.String, environment: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ApplicationEnvironmentInstancesSchemaSchema),
})

export const getApiAdminMetricsSdksOutdatedHandler = defineHandler({
  response: Schema.toStandardSchemaV1(OutdatedSdksSchemaSchema),
})

export const getApiAdminClientMetricsFeaturesNameRawHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(FeatureMetricsSchemaSchema),
})

export const getApiAdminClientMetricsFeaturesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(FeatureUsageSchemaSchema),
})

export const getApiAdminUserHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MeSchemaSchema),
})

export const getApiAdminUserProfileHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ProfileSchemaSchema),
})

export const postApiAdminUserChangePasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PasswordSchemaSchema),
})

export const getApiAdminUserRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(RolesSchemaSchema),
})

export const getApiAdminUserTokensHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PatsSchemaSchema),
})

export const postApiAdminUserTokensHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreatePatSchemaSchema),
  response: Schema.toStandardSchemaV1(PatSchemaSchema),
})

export const deleteApiAdminUserTokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getApiAdminUiConfigHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UiConfigSchemaSchema),
})

export const postApiAdminUiConfigCorsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SetCorsSchemaSchema),
})

export const getApiAdminContextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['project'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContextFieldsSchemaSchema),
})

export const postApiAdminContextHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateContextFieldSchemaSchema),
  response: Schema.toStandardSchemaV1(ContextFieldSchemaSchema),
})

export const getApiAdminContextContextFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contextField: Schema.String })),
  response: Schema.toStandardSchemaV1(ContextFieldSchemaSchema),
})

export const putApiAdminContextContextFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contextField: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateContextFieldSchemaSchema),
})

export const deleteApiAdminContextContextFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contextField: Schema.String })),
})

export const getApiAdminContextContextFieldStrategiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contextField: Schema.String })),
  response: Schema.toStandardSchemaV1(ContextFieldStrategiesSchemaSchema),
})

export const postApiAdminContextContextFieldLegalValuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contextField: Schema.String })),
  json: Schema.toStandardSchemaV1(LegalValueSchemaSchema),
})

export const deleteApiAdminContextContextFieldLegalValuesLegalValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ contextField: Schema.String, legalValue: Schema.String }),
  ),
})

export const postApiAdminContextValidateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NameSchemaSchema),
})

export const postApiAdminFeaturesBatchExportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExportQuerySchemaSchema),
  response: Schema.toStandardSchemaV1(ExportResultSchemaSchema),
})

export const postApiAdminFeaturesBatchValidateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ImportTogglesSchemaSchema),
  response: Schema.toStandardSchemaV1(ImportTogglesValidateSchemaSchema),
})

export const postApiAdminFeaturesBatchImportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ImportTogglesSchemaSchema),
})

export const getApiAdminTagsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TagsSchemaSchema),
})

export const postApiAdminTagsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateTagSchemaSchema),
  response: Schema.toStandardSchemaV1(TagWithVersionSchemaSchema),
})

export const getApiAdminTagsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String })),
  response: Schema.toStandardSchemaV1(TagsSchemaSchema),
})

export const getApiAdminTagsTypeValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, value: Schema.String })),
  response: Schema.toStandardSchemaV1(TagWithVersionSchemaSchema),
})

export const deleteApiAdminTagsTypeValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, value: Schema.String })),
})

export const postApiAdminTagsTypeValueRenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String, value: Schema.String })),
  json: Schema.toStandardSchemaV1(RenameTagSchemaSchema),
  response: Schema.toStandardSchemaV1(TagWithVersionSchemaSchema),
})

export const getApiAdminTagTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TagTypesSchemaSchema),
})

export const postApiAdminTagTypesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TagTypeSchemaSchema),
  response: Schema.toStandardSchemaV1(TagTypeSchemaSchema),
})

export const postApiAdminTagTypesValidateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TagTypeSchemaSchema),
  response: Schema.toStandardSchemaV1(ValidateTagTypeSchemaSchema),
})

export const getApiAdminTagTypesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(TagTypeSchemaSchema),
})

export const putApiAdminTagTypesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateTagTypeSchemaSchema),
})

export const deleteApiAdminTagTypesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const getApiAdminTagTypesNameValuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
      offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(TagValuesUsageSchemaSchema),
})

export const getApiAdminAddonsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(AddonsSchemaSchema),
})

export const postApiAdminAddonsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AddonCreateUpdateSchemaSchema),
  response: Schema.toStandardSchemaV1(AddonSchemaSchema),
})

export const getApiAdminAddonsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AddonSchemaSchema),
})

export const putApiAdminAddonsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AddonCreateUpdateSchemaSchema),
  response: Schema.toStandardSchemaV1(AddonSchemaSchema),
})

export const deleteApiAdminAddonsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getApiAdminAddonsIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
      offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(IntegrationEventsSchemaSchema),
})

export const getApiAdminApiTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      appName: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^IS:.+$/)).annotate({
          jsonSchemaExamples: ['IS:my-application-name'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiTokensSchemaSchema),
})

export const postApiAdminApiTokensHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateApiTokenSchemaSchema),
  response: Schema.toStandardSchemaV1(ApiTokenSchemaSchema),
})

export const getApiAdminApiTokensNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiTokensSchemaSchema),
})

export const putApiAdminApiTokensTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateApiTokenSchemaSchema),
})

export const deleteApiAdminApiTokensTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
})

export const getApiAdminUserAdminInactiveHandler = defineHandler({
  response: Schema.toStandardSchemaV1(InactiveUsersSchemaSchema),
})

export const postApiAdminUserAdminInactiveDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(IdsSchemaSchema),
})

export const deleteApiAdminUserAdminInactiveDeleteHandler = defineHandler({})

export const postApiAdminUserAdminValidatePasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PasswordSchemaSchema),
})

export const postApiAdminUserAdminIdChangePasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(PasswordSchemaSchema),
})

export const postApiAdminUserAdminResetPasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(IdSchemaSchema),
  response: Schema.toStandardSchemaV1(ResetPasswordSchemaSchema),
})

export const getApiAdminUserAdminHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UsersSchemaSchema),
})

export const postApiAdminUserAdminHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateUserSchemaSchema),
  response: Schema.toStandardSchemaV1(CreateUserResponseSchemaSchema),
})

export const getApiAdminUserAdminSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(UsersSearchSchemaSchema),
})

export const getApiAdminUserAdminAccessHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UsersGroupsBaseSchemaSchema),
})

export const getApiAdminUserAdminAdminCountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AdminCountSchemaSchema),
})

export const getApiAdminUserAdminIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchemaSchema),
})

export const putApiAdminUserAdminIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateUserSchemaSchema),
  response: Schema.toStandardSchemaV1(CreateUserResponseSchemaSchema),
})

export const deleteApiAdminUserAdminIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const deleteApiAdminUserAdminScimUsersHandler = defineHandler({})

export const postApiAdminFeedbackHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FeedbackCreateSchemaSchema),
  response: Schema.toStandardSchemaV1(FeedbackResponseSchemaSchema),
})

export const putApiAdminFeedbackIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(FeedbackUpdateSchemaSchema),
  response: Schema.toStandardSchemaV1(FeedbackResponseSchemaSchema),
})

export const getApiAdminProjectsProjectIdOverviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  response: Schema.toStandardSchemaV1(ProjectOverviewSchemaSchema),
})

export const getApiAdminProjectsProjectIdDoraHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  response: Schema.toStandardSchemaV1(ProjectDoraMetricsSchemaSchema),
})

export const getApiAdminProjectsProjectIdApplicationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['first_app'] })),
      offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
      sortBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['type'] })),
      sortOrder: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['desc'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProjectApplicationsSchemaSchema),
})

export const getApiAdminProjectsProjectIdFlagCreatorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  response: Schema.toStandardSchemaV1(ProjectFlagCreatorsSchemaSchema),
})

export const getApiAdminProjectsProjectIdSdksOutdatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  response: Schema.toStandardSchemaV1(OutdatedSdksSchemaSchema),
})

export const getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        featureName: Schema.String,
        environment: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(FeatureEnvironmentSchemaSchema),
  })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOffHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        featureName: Schema.String,
        environment: Schema.String,
      }),
    ),
  })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOnHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        featureName: Schema.String,
        environment: Schema.String,
      }),
    ),
  })

export const postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOnHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, environment: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(BulkToggleFeaturesSchemaSchema),
  })

export const postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOffHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, environment: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(BulkToggleFeaturesSchemaSchema),
  })

export const getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        featureName: Schema.String,
        environment: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(FeatureStrategySchemaSchema),
  })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        featureName: Schema.String,
        environment: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(CreateFeatureStrategySchemaSchema),
    response: Schema.toStandardSchemaV1(FeatureStrategySchemaSchema),
  })

export const getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        featureName: Schema.String,
        environment: Schema.String,
        strategyId: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(FeatureStrategySchemaSchema),
  })

export const putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        featureName: Schema.String,
        environment: Schema.String,
        strategyId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(UpdateFeatureStrategySchemaSchema),
    response: Schema.toStandardSchemaV1(FeatureStrategySchemaSchema),
  })

export const deleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        featureName: Schema.String,
        environment: Schema.String,
        strategyId: Schema.String,
      }),
    ),
  })

export const patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        featureName: Schema.String,
        environment: Schema.String,
        strategyId: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(PatchesSchemaSchema),
    response: Schema.toStandardSchemaV1(FeatureStrategySchemaSchema),
  })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesSetSortOrderHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        featureName: Schema.String,
        environment: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(SetStrategySortOrderSchemaSchema),
  })

export const getApiAdminProjectsProjectIdFeaturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ view: Schema.optionalKey(Schema.Literal('core')) }),
  ),
  response: Schema.toStandardSchemaV1(ProjectFeaturesSchemaSchema),
})

export const postApiAdminProjectsProjectIdFeaturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateFeatureSchemaSchema),
  response: Schema.toStandardSchemaV1(FeatureSchemaSchema),
})

export const postApiAdminProjectsProjectIdFeaturesFeatureNameCloneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CloneFeatureSchemaSchema),
  response: Schema.toStandardSchemaV1(FeatureSchemaSchema),
})

export const getApiAdminProjectsProjectIdFeaturesFeatureNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(FeatureSchemaSchema),
})

export const putApiAdminProjectsProjectIdFeaturesFeatureNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateFeatureSchemaSchema),
  response: Schema.toStandardSchemaV1(FeatureSchemaSchema),
})

export const deleteApiAdminProjectsProjectIdFeaturesFeatureNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
  ),
})

export const patchApiAdminProjectsProjectIdFeaturesFeatureNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PatchesSchemaSchema),
  response: Schema.toStandardSchemaV1(FeatureSchemaSchema),
})

export const postApiAdminProjectsProjectIdStaleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(BatchStaleSchemaSchema),
})

export const putApiAdminProjectsProjectIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(TagsBulkAddSchemaSchema),
})

export const postApiAdminProjectsProjectIdFeaturesChildDependenciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, child: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(CreateDependentFeatureSchemaSchema),
})

export const deleteApiAdminProjectsProjectIdFeaturesChildDependenciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, child: Schema.String }),
  ),
})

export const deleteApiAdminProjectsProjectIdFeaturesChildDependenciesParentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, child: Schema.String, parent: Schema.String }),
  ),
})

export const getApiAdminProjectsProjectIdFeaturesChildParentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, child: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ParentFeatureOptionsSchemaSchema),
})

export const getApiAdminProjectsProjectIdFeaturesParentParentVariantsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, parent: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ParentVariantOptionsSchemaSchema),
})

export const getApiAdminProjectsProjectIdDependenciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  response: Schema.toStandardSchemaV1(DependenciesExistSchemaSchema),
})

export const postApiAdminProjectsProjectIdEnvironmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(ProjectEnvironmentSchemaSchema),
})

export const deleteApiAdminProjectsProjectIdEnvironmentsEnvironmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, environment: Schema.String }),
  ),
})

export const postApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, environment: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(CreateFeatureStrategySchemaSchema),
    response: Schema.toStandardSchemaV1(CreateFeatureStrategySchemaSchema),
  })

export const getApiAdminProjectsProjectIdHealthReportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  response: Schema.toStandardSchemaV1(HealthReportSchemaSchema),
})

export const getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        featureName: Schema.String,
        environment: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(FeatureVariantsSchemaSchema),
  })

export const putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        featureName: Schema.String,
        environment: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(VariantsSchemaSchema),
    response: Schema.toStandardSchemaV1(FeatureVariantsSchemaSchema),
  })

export const patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        featureName: Schema.String,
        environment: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(PatchesSchemaSchema),
    response: Schema.toStandardSchemaV1(FeatureVariantsSchemaSchema),
  })

export const putApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(PushVariantsSchemaSchema),
  response: Schema.toStandardSchemaV1(FeatureVariantsSchemaSchema),
})

export const getApiAdminProjectsProjectIdApiTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiTokensSchemaSchema),
})

export const postApiAdminProjectsProjectIdApiTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateProjectApiTokenSchemaSchema),
  response: Schema.toStandardSchemaV1(ApiTokenSchemaSchema),
})

export const deleteApiAdminProjectsProjectIdApiTokensTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, token: Schema.String }),
  ),
})

export const postApiAdminProjectsProjectIdDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(BatchFeaturesSchemaSchema),
})

export const postApiAdminProjectsProjectIdReviveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(BatchFeaturesSchemaSchema),
})

export const postApiAdminProjectsProjectIdArchiveValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(BatchFeaturesSchemaSchema),
  response: Schema.toStandardSchemaV1(ValidateArchiveFeaturesSchemaSchema),
})

export const postApiAdminProjectsProjectIdArchiveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(BatchFeaturesSchemaSchema),
})

export const getApiAdminProjectsProjectIdInsightsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  response: Schema.toStandardSchemaV1(ProjectInsightsSchemaSchema),
})

export const getApiAdminProjectsProjectIdStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  response: Schema.toStandardSchemaV1(ProjectStatusSchemaSchema),
})

export const getApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(FeatureLifecycleSchemaSchema),
})

export const postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleCompleteHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
    ),
    json: Schema.toStandardSchemaV1(FeatureLifecycleCompletedSchemaSchema),
  })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncompleteHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
    ),
  })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameLinkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(LinkSchemaSchema),
})

export const putApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, featureName: Schema.String, linkId: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(LinkSchemaSchema),
})

export const deleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, featureName: Schema.String, linkId: Schema.String }),
  ),
})

export const getApiAdminProjectsProjectIdContextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['project'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContextFieldsSchemaSchema),
})

export const postApiAdminProjectsProjectIdContextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateContextFieldSchemaSchema),
  response: Schema.toStandardSchemaV1(ContextFieldSchemaSchema),
})

export const getApiAdminProjectsProjectIdContextContextFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, contextField: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ContextFieldSchemaSchema),
})

export const putApiAdminProjectsProjectIdContextContextFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, contextField: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpdateContextFieldSchemaSchema),
})

export const deleteApiAdminProjectsProjectIdContextContextFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, contextField: Schema.String }),
  ),
})

export const getApiAdminProjectsProjectIdContextContextFieldStrategiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, contextField: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ContextFieldStrategiesSchemaSchema),
})

export const postApiAdminProjectsProjectIdContextContextFieldLegalValuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, contextField: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(LegalValueSchemaSchema),
})

export const deleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValueHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        projectId: Schema.String,
        contextField: Schema.String,
        legalValue: Schema.String,
      }),
    ),
  })

export const postApiAdminProjectsProjectIdContextValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(NameSchemaSchema),
})

export const getApiAdminProjectsProjectIdAddonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  response: Schema.toStandardSchemaV1(AddonsSchemaSchema),
})

export const postApiAdminProjectsProjectIdAddonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  json: Schema.toStandardSchemaV1(AddonCreateUpdateSchemaSchema),
  response: Schema.toStandardSchemaV1(AddonSchemaSchema),
})

export const putApiAdminProjectsProjectIdAddonsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(AddonCreateUpdateSchemaSchema),
  response: Schema.toStandardSchemaV1(AddonSchemaSchema),
})

export const getApiAdminLifecycleCountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(FeatureLifecycleCountSchemaSchema),
})

export const getApiAdminPersonalDashboardHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PersonalDashboardSchemaSchema),
})

export const getApiAdminPersonalDashboardProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  response: Schema.toStandardSchemaV1(PersonalDashboardProjectDetailsSchemaSchema),
})

export const getApiAdminEnvironmentsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EnvironmentsSchemaSchema),
})

export const getApiAdminEnvironmentsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(EnvironmentSchemaSchema),
})

export const getApiAdminEnvironmentsProjectProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  response: Schema.toStandardSchemaV1(EnvironmentsProjectSchemaSchema),
})

export const putApiAdminEnvironmentsSortOrderHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SortOrderSchemaSchema),
})

export const postApiAdminEnvironmentsNameOnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const postApiAdminEnvironmentsNameOffHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const postApiAdminSplashIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SplashResponseSchemaSchema),
})

export const postApiAdminConstraintsValidateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConstraintSchemaSchema),
})

export const getApiAdminInviteLinkTokensHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PublicSignupTokensSchemaSchema),
})

export const postApiAdminInviteLinkTokensHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PublicSignupTokenCreateSchemaSchema),
  response: Schema.toStandardSchemaV1(PublicSignupTokenSchemaSchema),
})

export const getApiAdminInviteLinkTokensTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(PublicSignupTokenSchemaSchema),
})

export const putApiAdminInviteLinkTokensTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  json: Schema.toStandardSchemaV1(PublicSignupTokenUpdateSchemaSchema),
  response: Schema.toStandardSchemaV1(PublicSignupTokenSchemaSchema),
})

export const getApiAdminInstanceAdminStatisticsCsvHandler = defineHandler({})

export const getApiAdminInstanceAdminStatisticsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(InstanceAdminStatsSchemaSchema),
})

export const postApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
  ),
})

export const deleteApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, featureName: Schema.String }),
  ),
})

export const postApiAdminProjectsProjectIdFavoritesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const deleteApiAdminProjectsProjectIdFavoritesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const postApiAdminSegmentsValidateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NameSchemaSchema),
})

export const getApiAdminSegmentsStrategiesStrategyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ strategyId: Schema.String })),
  response: Schema.toStandardSchemaV1(SegmentsSchemaSchema),
})

export const postApiAdminSegmentsStrategiesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateFeatureStrategySegmentsSchemaSchema),
  response: Schema.toStandardSchemaV1(UpdateFeatureStrategySegmentsSchemaSchema),
})

export const getApiAdminSegmentsIdStrategiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(SegmentStrategiesSchemaSchema),
})

export const getApiAdminSegmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(AdminSegmentSchemaSchema),
})

export const putApiAdminSegmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  json: Schema.toStandardSchemaV1(UpsertSegmentSchemaSchema),
})

export const deleteApiAdminSegmentsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getApiAdminSegmentsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SegmentsSchemaSchema),
})

export const postApiAdminSegmentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpsertSegmentSchemaSchema),
  response: Schema.toStandardSchemaV1(AdminSegmentSchemaSchema),
})

export const getApiAdminMaintenanceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MaintenanceSchemaSchema),
})

export const postApiAdminMaintenanceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ToggleMaintenanceSchemaSchema),
})

export const getApiAdminTelemetrySettingsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TelemetrySettingsSchemaSchema),
})

export const getApiAdminSearchFeaturesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['feature_a'] })),
      project: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        ).annotate({ jsonSchemaExamples: ['IS:default'] }),
      ),
      state: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        ).annotate({ jsonSchemaExamples: ['IS:active'] }),
      ),
      lifecycle: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        ).annotate({ jsonSchemaExamples: ['IS:initial'] }),
      ),
      type: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        ).annotate({ jsonSchemaExamples: ['IS:release'] }),
      ),
      createdBy: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        ).annotate({ jsonSchemaExamples: ['IS:1'] }),
      ),
      tag: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):([^:,]+:.+?)(,\s*[^:,]+:.+?)*$/,
          ),
        ).annotate({ jsonSchemaExamples: ['INCLUDE:simple:my_tag'] }),
      ),
      segment: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):(.*?)(,([a-zA-Z0-9_]+))*$/,
          ),
        ).annotate({ jsonSchemaExamples: ['INCLUDE:pro-users'] }),
      ),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['production:enabled'] })),
          ),
        ),
      ),
      offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
      sortBy: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['type'] })),
      sortOrder: Schema.optionalKey(
        Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['desc'] }),
      ),
      favoritesFirst: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
      archived: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^IS:(true|false)$/)).annotate({
          jsonSchemaExamples: ['IS:true'],
        }),
      ),
      favorite: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(IS|IS_ANY_OF):(true|false)(,(true|false))*$/),
        ).annotate({ jsonSchemaExamples: ['IS:true'] }),
      ),
      createdAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/),
        ).annotate({ jsonSchemaExamples: ['IS_ON_OR_AFTER:2023-01-28'] }),
      ),
      lastSeenAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/),
        ).annotate({ jsonSchemaExamples: ['IS_ON_OR_AFTER:2023-01-28'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SearchFeaturesSchemaSchema),
})

export const getApiAdminSearchEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['admin@example.com'] }),
      ),
      id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)).annotate({
          jsonSchemaExamples: ['IS:123'],
        }),
      ),
      groupId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)).annotate({
          jsonSchemaExamples: ['IS:123'],
        }),
      ),
      feature: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)).annotate(
          { jsonSchemaExamples: ['IS:myfeature'] },
        ),
      ),
      project: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)).annotate(
          { jsonSchemaExamples: ['IS:default'] },
        ),
      ),
      type: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)).annotate(
          { jsonSchemaExamples: ['IS:change-added'] },
        ),
      ),
      createdBy: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)).annotate(
          { jsonSchemaExamples: ['IS:2'] },
        ),
      ),
      from: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^(IS):\d{4}-\d{2}-\d{2}$/)).annotate({
          jsonSchemaExamples: ['IS:2024-01-01'],
        }),
      ),
      to: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^(IS):\d{4}-\d{2}-\d{2}$/)).annotate({
          jsonSchemaExamples: ['IS:2024-01-31'],
        }),
      ),
      offset: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))).annotate({
        jsonSchemaExamples: ['50'],
      }),
      limit: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('50'))).annotate({
        jsonSchemaExamples: ['50'],
      }),
      environment: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)).annotate(
          { jsonSchemaExamples: ['IS:production'] },
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventSearchResponseSchemaSchema),
})

export const getApiAdminFlagCreatorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ali'] })),
      offset: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
      limit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['50'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(FlagCreatorsSchemaSchema),
})

export const postApiAdminRecordUiErrorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RecordUiErrorSchemaSchema),
})

export const getApiClientFeaturesFeatureNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ featureName: Schema.String })),
  response: Schema.toStandardSchemaV1(ClientFeatureSchemaSchema),
})

export const getApiClientFeaturesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ClientFeaturesSchemaSchema),
})

export const postApiClientMetricsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ClientMetricsSchemaSchema),
})

export const postApiClientMetricsBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkMetricsSchemaSchema),
})

export const postApiClientRegisterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ClientApplicationSchemaSchema),
})

export const getApiFrontendHandler = defineHandler({
  response: Schema.toStandardSchemaV1(FrontendApiFeaturesSchemaSchema),
})

export const postApiFrontendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FrontendApiFeaturesPostSchemaSchema),
  response: Schema.toStandardSchemaV1(FrontendApiFeaturesSchemaSchema),
})

export const postApiFrontendClientMetricsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ClientMetricsSchemaSchema),
})

export const postApiFrontendClientRegisterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FrontendApiClientSchemaSchema),
})

export const getReadyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ReadyCheckSchemaSchema),
})

export const getHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HealthCheckSchemaSchema),
})

export const getInviteTokenValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
})

export const postInviteTokenSignupHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  json: Schema.toStandardSchemaV1(CreateInvitedUserSchemaSchema),
  response: Schema.toStandardSchemaV1(UserSchemaSchema),
})

export const postAuthSimpleLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LoginSchemaSchema),
  response: Schema.toStandardSchemaV1(UserSchemaSchema),
})

export const getAuthResetValidateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TokenUserSchemaSchema),
})

export const postAuthResetPasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChangePasswordSchemaSchema),
})

export const postAuthResetValidatePasswordHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ValidatePasswordSchemaSchema),
})

export const postAuthResetPasswordEmailHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EmailSchemaSchema),
})

export const postEdgeValidateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TokenStringListSchemaSchema),
  response: Schema.toStandardSchemaV1(ValidatedEdgeTokensSchemaSchema),
})

export const postEdgeIssueTokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EdgeEnvironmentProjectsListSchemaSchema),
  response: Schema.toStandardSchemaV1(ValidatedEdgeTokensSchemaSchema),
})
