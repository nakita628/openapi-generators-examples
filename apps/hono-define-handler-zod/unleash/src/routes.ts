import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddonCreateUpdateSchemaSchema = z
  .object({
    provider: z
      .string()
      .meta({
        description:
          'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
        examples: ['webhook'],
      }),
    description: z
      .string()
      .meta({
        description: 'A description of the addon.',
        examples: [
          'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
        ],
      })
      .exactOptional(),
    enabled: z.boolean().meta({ description: 'Whether the addon should be enabled or not.' }),
    parameters: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
        examples: [{ url: 'http://localhost:4242/webhook' }],
      }),
    events: z
      .array(z.string())
      .meta({
        description: 'The event types that will trigger this specific addon.',
        examples: [['feature-created', 'feature-updated']],
      }),
    projects: z
      .array(z.string())
      .meta({
        description:
          'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
        examples: [['new-landing-project', 'signups-v2']],
      })
      .exactOptional(),
    environments: z
      .array(z.string())
      .meta({
        description:
          'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
        examples: [['development', 'production']],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Data required to create or update an [Unleash addon](https://docs.getunleash.io/integrate) instance.',
  })

export type AddonCreateUpdateSchema = z.infer<typeof AddonCreateUpdateSchemaSchema>

export const AddonParameterSchemaSchema = z
  .strictObject({
    name: z
      .string()
      .meta({
        description:
          'The name of the parameter as it is used in code. References to this parameter should use this value.',
        examples: ['emojiIcon'],
      }),
    displayName: z
      .string()
      .meta({
        description: 'The name of the parameter as it is shown to the end user in the Admin UI.',
        examples: ['Emoji Icon'],
      }),
    type: z
      .string()
      .meta({
        description:
          'The type of the parameter. Corresponds roughly to [HTML `input` field types](https://developer.mozilla.org/docs/Web/HTML/Element/Input#input_types). Multi-line input fields are indicated as `textfield` (equivalent to the HTML `textarea` tag). Collections of user-defined key-value pairs are indicated as `keyvaluepairs`.',
        examples: ['text'],
      }),
    description: z
      .string()
      .meta({
        description:
          'A description of the parameter. This should explain to the end user what the parameter is used for.',
        examples: [
          'The emoji_icon to use when posting messages to slack. Defaults to ":unleash:".',
        ],
      })
      .exactOptional(),
    placeholder: z
      .string()
      .meta({
        description:
          'The default value for this parameter. This value is used if no other value is provided.',
        examples: [':unleash:'],
      })
      .exactOptional(),
    required: z
      .boolean()
      .meta({
        description:
          'Whether this parameter is required or not. If a parameter is required, you must give it a value when you create the addon. If it is not required it can be left out. It may receive a default value in those cases. Parameters of type `keyvaluepairs` ignore this attribute.',
        examples: [false],
      }),
    sensitive: z
      .boolean()
      .meta({
        description:
          'Indicates whether this parameter is **sensitive** or not. Unleash will not return sensitive parameters to API requests. It will instead use a number of asterisks to indicate that a value is set, e.g. "******". The number of asterisks does not correlate to the parameter\'s value. Parameters of type `keyvaluepairs` ignore this attribute.',
        examples: [false],
      }),
  })
  .meta({ description: 'An addon parameter definition.' })

export type AddonParameterSchema = z.infer<typeof AddonParameterSchemaSchema>

export const AddonSchemaSchema = z
  .object({
    id: z
      .int()
      .min(1)
      .meta({ description: "The addon's unique identifier.", examples: [27] }),
    provider: z
      .string()
      .meta({
        description: 'The addon provider, such as "webhook" or "slack".',
        examples: ['webhook'],
      }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A description of the addon. `null` if no description exists.',
        examples: [
          'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
        ],
      }),
    enabled: z.boolean().meta({ description: 'Whether the addon is enabled or not.' }),
    parameters: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose.',
        examples: [{ url: 'http://localhost:4242/webhook' }],
      }),
    events: z
      .array(z.string())
      .meta({
        description: 'The event types that trigger this specific addon.',
        examples: [['feature-created', 'feature-updated']],
      }),
    projects: z
      .array(z.string())
      .meta({
        description:
          'The projects that this addon listens to events from. An empty list means it listens to events from **all** projects.',
        examples: [['new-landing-project', 'signups-v2']],
      })
      .exactOptional(),
    environments: z
      .array(z.string())
      .meta({
        description:
          'The list of environments that this addon listens to events from. An empty list means it listens to events from **all** environments.',
        examples: [['development', 'production']],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An [addon](https://docs.getunleash.io/integrate) instance description. Contains data about what kind of provider it uses, whether it's enabled or not, what events it listens for, and more.",
  })

export type AddonSchema = z.infer<typeof AddonSchemaSchema>

export const TagTypeSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: 'The name of the tag type.', examples: ['color'] }),
    description: z
      .string()
      .meta({
        description: 'The description of the tag type.',
        examples: ['A tag type for describing the color of a tag.'],
      })
      .exactOptional(),
    icon: z
      .string()
      .nullable()
      .meta({ description: 'The icon of the tag type.', examples: ['not-really-used'] })
      .exactOptional(),
    color: z
      .string()
      .regex(/^#[0-9A-Fa-f]{6}$/)
      .nullable()
      .meta({ description: 'The hexadecimal color code for the tag type.', examples: ['#FFFFFF'] })
      .exactOptional(),
  })
  .meta({ description: 'A tag type.' })

export type TagTypeSchema = z.infer<typeof TagTypeSchemaSchema>

export const AddonTypeSchemaSchema = z
  .strictObject({
    name: z
      .string()
      .meta({
        description:
          "The name of the addon type. When creating new addons, this goes in the payload's `type` field.",
        examples: ['my-app'],
      }),
    displayName: z
      .string()
      .meta({
        description: "The addon type's name as it should be displayed in the admin UI.",
        examples: ['App for Unleash'],
      }),
    documentationUrl: z
      .string()
      .meta({
        description: 'A URL to where you can find more information about using this addon type.',
        examples: ['https://docs.getunleash.io/integrate/'],
      }),
    description: z
      .string()
      .meta({
        description: 'A description of the addon type.',
        examples: ['The Unleash App for X.'],
      }),
    howTo: z
      .string()
      .meta({
        description:
          'A long description of how to use this addon type. This will be displayed on the top of configuration page. Can contain markdown.',
        examples: [
          'This is **how you use** this addon type...\n  - Step 1\n  - Step 2\n  - Step 3',
        ],
      })
      .exactOptional(),
    tagTypes: z
      .array(TagTypeSchemaSchema)
      .meta({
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
      })
      .exactOptional(),
    parameters: z
      .array(AddonParameterSchemaSchema)
      .meta({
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
      })
      .exactOptional(),
    events: z
      .array(z.string())
      .meta({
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
      })
      .exactOptional(),
    installation: z
      .strictObject({
        url: z
          .string()
          .meta({
            description:
              'A URL to where the addon configuration should redirect to install addons of this type.',
            examples: ['https://app-for-install.getunleash.io/install'],
          }),
        title: z
          .string()
          .meta({
            description:
              'The title of the installation configuration. This will be displayed to the user when installing addons of this type.',
            examples: ['App for Unleash installation'],
          })
          .exactOptional(),
        helpText: z
          .string()
          .meta({
            description:
              'The help text of the installation configuration. This will be displayed to the user when installing addons of this type.',
            examples: [
              'Clicking the Install button will send you to Addon to initiate the installation procedure for the Unleash App for App for your workspace',
            ],
          })
          .exactOptional(),
      })
      .meta({ description: 'The installation configuration for this addon type.' })
      .exactOptional(),
    serverInstallation: z
      .strictObject({
        path: z
          .string()
          .meta({
            description:
              "The path of the installation, relative to `/api/admin/integrations`. On a project's integrations page the button adds the project as a `project` query parameter.",
            examples: ['github/app-manifest'],
          }),
        title: z
          .string()
          .meta({
            description:
              'The title of the installation. This will be displayed to the user when installing addons of this type.',
            examples: ['Create a GitHub App'],
          })
          .exactOptional(),
        helpText: z
          .string()
          .meta({
            description:
              'The help text of the installation. This will be displayed to the user when installing addons of this type.',
            examples: ['Fill in the organization below, then click Install & connect.'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          "This is an experimental property. It may change or be removed as we work on it. Please don't depend on it yet. An installation that Unleash handles itself: the install button opens `path` in the same tab, with the non-sensitive parameters filled in the form as `parameters[name]` query parameters.",
      })
      .exactOptional(),
    fixedEvents: z
      .boolean()
      .meta({
        description:
          "This is an experimental property. It may change or be removed as we work on it. Please don't depend on it yet. Whether every addon of this type listens to all of its `events`. Hides filter from the form.",
        examples: [true],
      })
      .exactOptional(),
    environmentIndependent: z
      .boolean()
      .meta({
        description:
          "This is an experimental property. It may change or be removed as we work on it. Please don't depend on it yet. Whether the events of this addon type are independent of environments, so that no environment filter is offered.",
        examples: [true],
      })
      .exactOptional(),
    alerts: z
      .array(
        z.strictObject({
          type: z
            .enum(['success', 'info', 'warning', 'error'])
            .meta({
              description: 'The type of alert. This determines the color of the alert.',
              examples: ['info'],
            }),
          text: z
            .string()
            .meta({
              description: 'The text of the alert. This is what will be displayed to the user.',
              examples: ['Please ensure you have the Unleash App for X installed.'],
            }),
          link: z
            .strictObject({
              url: z
                .string()
                .meta({
                  description: 'The URL of the link.',
                  examples: ['https://docs.getunleash.io/integrate/slack-app'],
                }),
              title: z
                .string()
                .nullable()
                .meta({
                  description: 'The display title of the link.',
                  examples: ['Read these instructions to migrate to new Slack App smoothly.'],
                })
                .exactOptional(),
            })
            .meta({ description: 'An optional link to display at the end of the alert text.' })
            .exactOptional(),
        }),
      )
      .meta({
        description: 'A list of alerts to display to the user when installing addons of this type.',
      })
      .exactOptional(),
    deprecated: z
      .string()
      .meta({
        description:
          'This should be used to inform the user that this addon type is deprecated and should not be used. Deprecated addons will show a badge with this information on the UI.',
        examples: ['This integration is deprecated. Please try the new integration instead.'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An addon provider. Defines a specific addon type and what the end user must configure when creating a new addon of that type.',
  })

export type AddonTypeSchema = z.infer<typeof AddonTypeSchemaSchema>

export const AddonsSchemaSchema = z
  .object({
    addons: z
      .array(AddonSchemaSchema)
      .meta({ description: 'All the addons that exist on this instance of Unleash.' }),
    providers: z.array(AddonTypeSchemaSchema).meta({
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
  })
  .meta({
    description:
      'An object containing two things:\n1. A list of all [addons](https://docs.getunleash.io/integrate) defined on this Unleash instance\n2. A list of all addon providers defined on this instance',
  })

export type AddonsSchema = z.infer<typeof AddonsSchemaSchema>

export const AdminCountSchemaSchema = z
  .strictObject({
    password: z.number().meta({ description: 'Total number of admins that have a password set.' }),
    noPassword: z
      .number()
      .meta({
        description:
          'Total number of admins that do not have a password set. May be SSO, but may also be users that did not set a password yet.',
      }),
    service: z
      .number()
      .meta({ description: 'Total number of service accounts that have the admin root role.' }),
  })
  .meta({ description: 'Contains total admin counts for an Unleash instance.' })

export type AdminCountSchema = z.infer<typeof AdminCountSchemaSchema>

export const AdminFeaturesQuerySchemaSchema = z
  .strictObject({
    tag: z
      .array(z.string().regex(/\w+:\w+/))
      .meta({
        description: 'Used to filter by tags. For each entry, a TAGTYPE:TAGVALUE is expected',
        examples: [['simple:mytag']],
      })
      .exactOptional(),
    namePrefix: z
      .string()
      .meta({
        description: 'A case-insensitive prefix filter for the names of feature flags',
        examples: ['demo.part1'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Query parameters used to modify the list of features returned.' })

export type AdminFeaturesQuerySchema = z.infer<typeof AdminFeaturesQuerySchemaSchema>

export const ConstraintSchemaSchema = z
  .strictObject({
    contextName: z
      .string()
      .meta({
        description: 'The name of the context field that this constraint should apply to.',
        examples: ['appName'],
      }),
    operator: z
      .enum([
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
      ])
      .meta({
        description:
          'The operator to use when evaluating this constraint. For more information about the various operators, refer to [the strategy constraint operator documentation](https://docs.getunleash.io/concepts/activation-strategies#constraint-operators).',
        examples: ['IN'],
      }),
    caseInsensitive: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the operator should be case sensitive or not. Defaults to `false` (being case sensitive).',
      })
      .exactOptional(),
    inverted: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the result should be negated or not. If `true`, will turn a `true` result into a `false` result and vice versa.',
      })
      .exactOptional(),
    values: z
      .array(z.string())
      .meta({
        description:
          'The context values that should be used for constraint evaluation. Use this property instead of `value` for properties that accept multiple values.',
        examples: [['my-app', 'my-other-app']],
      })
      .exactOptional(),
    value: z
      .string()
      .min(1)
      .meta({
        description:
          'The context value that should be used for constraint evaluation. Use this property instead of `values` for properties that only accept single values.',
        examples: ['my-app'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A strategy constraint. For more information, refer to [the strategy constraint reference documentation](https://docs.getunleash.io/concepts/activation-strategies#constraints)',
  })

export type ConstraintSchema = z.infer<typeof ConstraintSchemaSchema>

export const AdminSegmentSchemaSchema = z
  .strictObject({
    id: z
      .int()
      .min(0)
      .meta({ description: 'The ID of this segment', examples: [2] }),
    name: z.string().meta({ description: 'The name of this segment', examples: ['ios-users'] }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description for this segment', examples: ['IOS users segment'] })
      .exactOptional(),
    constraints: z
      .array(ConstraintSchemaSchema)
      .meta({ description: 'The list of constraints that are used in this segment' }),
    usedInFeatures: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'The number of feature flags that use this segment. The number also includes the any flags with pending change requests that would add this segment.',
        examples: [3],
      })
      .exactOptional(),
    usedInProjects: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'The number of projects that use this segment. The number includes any projects with pending change requests that would add this segment.',
        examples: [2],
      })
      .exactOptional(),
    project: z
      .string()
      .nullable()
      .meta({
        description:
          'The project the segment belongs to. Only present if the segment is a project-specific segment.',
        examples: ['red-vista'],
      })
      .exactOptional(),
    createdBy: z
      .string()
      .nullable()
      .meta({ description: "The creator's email or username", examples: ['someone@example.com'] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the segment was created',
        examples: ['2023-04-12T11:13:31.960Z'],
      }),
  })
  .meta({
    description: 'A description of a [segment](https://docs.getunleash.io/concepts/segments)',
  })

export type AdminSegmentSchema = z.infer<typeof AdminSegmentSchemaSchema>

export const SdkFlatContextSchemaSchema = z
  .looseObject({
    appName: z
      .string()
      .min(1)
      .meta({ description: 'The name of the application.', examples: ['My cool application.'] }),
    currentTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
        examples: ['2022-07-05T12:56:41+02:00'],
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({ description: 'The environment the app is running in.', deprecated: true })
      .exactOptional(),
    remoteAddress: z
      .string()
      .meta({ description: "The app's IP address", examples: ['192.168.1.1'] })
      .exactOptional(),
    sessionId: z
      .string()
      .meta({
        description: 'An identifier for the current session',
        examples: ['b65e7b23-fec0-4814-a129-0e9861ef18fc'],
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({
        description: 'An identifier for the current user',
        examples: ['username@provider.com'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The Unleash context with flattened properties' })

export type SdkFlatContextSchema = z.infer<typeof SdkFlatContextSchemaSchema>

export const OverrideSchemaSchema = z
  .strictObject({
    contextName: z
      .string()
      .meta({
        description: 'The name of the context field used to determine overrides',
        examples: ['userId'],
      }),
    values: z
      .array(z.string())
      .meta({ description: 'Which values that should be overriden', examples: [['red', 'blue']] }),
  })
  .meta({
    description:
      'An override for deciding which variant should be assigned to a user based on the context name',
  })

export type OverrideSchema = z.infer<typeof OverrideSchemaSchema>

export const VariantSchemaSchema = z
  .strictObject({
    name: z
      .string()
      .meta({
        description: 'The variants name. Is unique for this feature flag',
        examples: ['blue_group'],
      }),
    weight: z
      .number()
      .min(0)
      .max(1000)
      .meta({
        description:
          'The weight is the likelihood of any one user getting this variant. It is a number between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
      }),
    weightType: z
      .enum(['variable', 'fix'])
      .meta({
        description:
          'Set to fix if this variant must have exactly the weight allocated to it. If the type is variable, the weight will adjust so that the total weight of all variants adds up to 1000',
        examples: ['variable'],
      })
      .exactOptional(),
    stickiness: z
      .string()
      .meta({
        description:
          '[Stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) is how Unleash guarantees that the same user gets the same variant every time',
        examples: ['custom.context.field'],
      })
      .exactOptional(),
    payload: z
      .strictObject({
        type: z
          .enum(['json', 'csv', 'string', 'number'])
          .meta({
            description:
              'The type of the value. Commonly used types are string, number, json and csv.',
          }),
        value: z.string().meta({ description: 'The actual value of payload' }),
      })
      .meta({
        description: 'Extra data configured for this variant',
        examples: [{ type: 'json', value: '{"color": "red"}' }],
      })
      .exactOptional(),
    overrides: z
      .array(OverrideSchemaSchema)
      .meta({
        description:
          'Overrides assigning specific variants to specific users. The weighting system automatically assigns users to specific groups for you, but any overrides in this list will take precedence.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A variant allows for further separation of users into segments. See [our excellent documentation](https://docs.getunleash.io/concepts/feature-flag-variants#what-are-variants) for a more detailed description',
  })

export type VariantSchema = z.infer<typeof VariantSchemaSchema>

export const PlaygroundConstraintSchemaSchema = z
  .strictObject({
    contextName: z
      .string()
      .meta({
        description: 'The name of the context field that this constraint should apply to.',
        examples: ['appName'],
      }),
    operator: z
      .enum([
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
      ])
      .meta({
        description:
          'The operator to use when evaluating this constraint. For more information about the various operators, refer to [the strategy constraint operator documentation](https://docs.getunleash.io/concepts/activation-strategies#constraint-operators).',
        examples: ['IN'],
      }),
    caseInsensitive: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the operator should be case sensitive or not. Defaults to `false` (being case sensitive).',
      })
      .exactOptional(),
    inverted: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the result should be negated or not. If `true`, will turn a `true` result into a `false` result and vice versa.',
      })
      .exactOptional(),
    values: z
      .array(z.string())
      .meta({
        description:
          'The context values that should be used for constraint evaluation. Use this property instead of `value` for properties that accept multiple values.',
        examples: [['my-app', 'my-other-app']],
      })
      .exactOptional(),
    value: z
      .string()
      .min(1)
      .meta({
        description:
          'The context value that should be used for constraint evaluation. Use this property instead of `values` for properties that only accept single values.',
        examples: ['my-app'],
      })
      .exactOptional(),
    result: z.boolean().meta({ description: 'Whether this was evaluated as true or false.' }),
  })
  .meta({
    description:
      'A strategy constraint. For more information, refer to [the strategy constraint reference documentation](https://docs.getunleash.io/concepts/activation-strategies#constraints)',
  })

export type PlaygroundConstraintSchema = z.infer<typeof PlaygroundConstraintSchemaSchema>

export const PlaygroundSegmentSchemaSchema = z
  .strictObject({
    id: z.int().meta({ description: "The segment's id." }),
    name: z.string().meta({ description: 'The name of the segment.', examples: ['segment A'] }),
    result: z.boolean().meta({ description: 'Whether this was evaluated as true or false.' }),
    constraints: z
      .array(PlaygroundConstraintSchemaSchema)
      .meta({ description: 'The list of constraints in this segment.' }),
  })
  .meta({ description: 'The evaluated result of a segment as used by the Playground.' })

export type PlaygroundSegmentSchema = z.infer<typeof PlaygroundSegmentSchemaSchema>

export const ParametersSchemaSchema = z
  .record(z.string(), z.string())
  .meta({ description: 'A list of parameters for a strategy' })

export type ParametersSchema = z.infer<typeof ParametersSchemaSchema>

export const PlaygroundStrategySchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: "The strategy's name." }),
    title: z
      .string()
      .meta({ description: "Description of the feature's purpose.", examples: ['Beta rollout'] })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: "The strategy's id.",
        examples: ['3AECCF7E-FF82-4174-8287-8EBE06079A50'],
      }),
    result: z
      .union([
        z.strictObject({
          evaluationStatus: z
            .enum(['incomplete', 'unevaluated'])
            .meta({
              description:
                "Signals that this strategy could not be evaluated. This is most likely because you're using a custom strategy that Unleash doesn't know about. The `unevaluated` result is also returned if the strategy is disabled.",
            }),
          enabled: z
            .union([z.literal(false), z.literal('unknown')])
            .meta({
              description:
                "Whether this strategy resolves to `false` or if it might resolve to `true`. Because Unleash can't evaluate the strategy, it can't say for certain whether it will be `true`, but if you have failing constraints or segments, it _can_ determine that your strategy would be `false`.",
            }),
        }),
        z.strictObject({
          evaluationStatus: z
            .literal('complete')
            .meta({ description: 'Signals that this strategy was evaluated successfully.' }),
          enabled: z
            .boolean()
            .meta({ description: 'Whether this strategy evaluates to true or not.' }),
          variant: z
            .strictObject({
              name: z
                .string()
                .meta({
                  description:
                    "The variant's name. If there is no variant or if the toggle is disabled, this will be `disabled`",
                  examples: ['red-variant'],
                }),
              enabled: z
                .boolean()
                .meta({
                  description:
                    "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
                }),
              payload: z
                .strictObject({
                  type: z
                    .enum(['json', 'csv', 'string', 'number'])
                    .meta({ description: 'The format of the payload.' }),
                  value: z
                    .string()
                    .meta({
                      description: 'The payload value stringified.',
                      examples: ['{"property": "value"}'],
                    }),
                })
                .meta({ description: 'An optional payload attached to the variant.' })
                .exactOptional(),
            })
            .nullable()
            .meta({
              description:
                "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of the feature's defined variants.",
              examples: [{ name: 'green', enabled: true }],
            })
            .exactOptional(),
          variants: z
            .array(VariantSchemaSchema)
            .meta({ description: 'The feature variants.' })
            .exactOptional(),
        }),
      ])
      .meta({
        description:
          "The strategy's evaluation result. If the strategy is a custom strategy that Unleash can't evaluate, `evaluationStatus` will be `unknown`. Otherwise, it will be `true` or `false`",
      }),
    disabled: z
      .boolean()
      .nullable()
      .meta({
        description: "The strategy's status. Disabled strategies are not evaluated",
        examples: [false],
      }),
    segments: z
      .array(PlaygroundSegmentSchemaSchema)
      .meta({ description: "The strategy's segments and their evaluation results." }),
    constraints: z
      .array(PlaygroundConstraintSchemaSchema)
      .meta({ description: "The strategy's constraints and their evaluation results." }),
    parameters: ParametersSchemaSchema.meta({
      description: "The strategy's constraints and their evaluation results.",
      examples: [{ myParam1: 'param value' }],
    }),
    links: z
      .object({
        edit: z
          .string()
          .meta({
            examples: [
              '/projects/some-project/features/some-feature/strategies/edit?environmentId=some-env&strategyId= 3AECCF7E-FF82-4174-8287-8EBE06079A50',
            ],
          }),
      })
      .meta({ description: 'A set of links to actions you can perform on this strategy' }),
  })
  .meta({ description: 'An evaluated feature flag strategy as used by the Playground' })

export type PlaygroundStrategySchema = z.infer<typeof PlaygroundStrategySchemaSchema>

export const AdvancedPlaygroundEnvironmentFeatureSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: "The feature's name.", examples: ['my-feature'] }),
    environment: z
      .string()
      .meta({ description: "The feature's environment.", examples: ['development'] }),
    context: SdkFlatContextSchemaSchema.meta({
      description: 'The context to use when evaluating flags',
    }),
    projectId: z
      .string()
      .meta({
        description: 'The ID of the project that contains this feature.',
        examples: ['my-project'],
      }),
    strategies: z
      .strictObject({
        result: z
          .union([z.boolean(), z.literal('unknown')])
          .meta({
            description:
              "The cumulative results of all the feature's strategies. Can be `true`,\n                                  `false`, or `unknown`.\n                                  This property will only be `unknown`\n                                  if one or more of the strategies can't be fully evaluated and the rest of the strategies\n                                  all resolve to `false`.",
          }),
        data: z
          .array(PlaygroundStrategySchemaSchema)
          .meta({ description: 'The strategies that apply to this feature.' }),
      })
      .meta({
        description: "Feature's applicable strategies and cumulative results of the strategies",
      }),
    isEnabledInCurrentEnvironment: z
      .boolean()
      .meta({
        description:
          'Whether the feature is active and would be evaluated in the provided environment in a normal SDK context.',
      }),
    isEnabled: z
      .boolean()
      .meta({
        description:
          "Whether this feature is enabled or not in the current environment.\n                          If a feature can't be fully evaluated (that is, `strategies.result` is `unknown`),\n                          this will be `false` to align with how client SDKs treat unresolved feature states.",
        examples: [true],
      }),
    variant: z
      .strictObject({
        name: z
          .string()
          .meta({
            description:
              "The variant's name. If there is no variant or if the flag is disabled, this will be `disabled`",
            examples: ['red-variant'],
          }),
        enabled: z
          .boolean()
          .meta({
            description:
              "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
          }),
        payload: z
          .strictObject({
            type: z.string().meta({ description: 'The format of the payload.' }),
            value: z
              .string()
              .meta({
                description: 'The payload value stringified.',
                examples: ['{"property": "value"}'],
              }),
          })
          .meta({ description: 'An optional payload attached to the variant.' })
          .exactOptional(),
        feature_enabled: z
          .boolean()
          .meta({
            description:
              'Whether the feature is enabled or not. If the feature is disabled, this property will be `false`',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of the feature's defined variants.",
        examples: [{ name: 'green', enabled: true }],
      }),
    variants: z.array(VariantSchemaSchema).meta({ description: 'The feature variants.' }),
  })
  .meta({ description: 'A simplified feature flag model intended for the Unleash playground.' })

export type AdvancedPlaygroundEnvironmentFeatureSchema = z.infer<
  typeof AdvancedPlaygroundEnvironmentFeatureSchemaSchema
>

export const AdvancedPlaygroundFeatureSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: "The feature's name.", examples: ['my-feature'] }),
    projectId: z
      .string()
      .meta({
        description: 'The ID of the project that contains this feature.',
        examples: ['my-project'],
      }),
    environments: z
      .record(z.string(), z.array(AdvancedPlaygroundEnvironmentFeatureSchemaSchema))
      .meta({
        description: 'The lists of features that have been evaluated grouped by environment.',
      }),
  })
  .meta({ description: 'A simplified feature flag model intended for the Unleash playground.' })

export type AdvancedPlaygroundFeatureSchema = z.infer<typeof AdvancedPlaygroundFeatureSchemaSchema>

export const SdkContextSchemaSchema = z
  .looseObject({
    appName: z
      .string()
      .min(1)
      .meta({ description: 'The name of the application.', examples: ['My cool application.'] }),
    currentTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
        examples: ['2022-07-05T12:56:41+02:00'],
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({ description: 'The environment the app is running in.', deprecated: true })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string())
      .meta({
        description: 'Additional Unleash context properties',
        examples: [{ customContextField: 'this is one!', otherCustomField: '3' }],
      })
      .exactOptional(),
    remoteAddress: z
      .string()
      .meta({ description: "The app's IP address", examples: ['192.168.1.1'] })
      .exactOptional(),
    sessionId: z
      .string()
      .meta({
        description: 'An identifier for the current session',
        examples: ['b65e7b23-fec0-4814-a129-0e9861ef18fc'],
      })
      .exactOptional(),
    userId: z
      .string()
      .meta({
        description: 'An identifier for the current user',
        examples: ['username@provider.com'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The Unleash context as modeled in client SDKs' })

export type SdkContextSchema = z.infer<typeof SdkContextSchemaSchema>

export const AdvancedPlaygroundRequestSchemaSchema = z
  .object({
    environments: z
      .array(
        z
          .string()
          .regex(/^[a-zA-Z0-9~_.-]+$/)
          .min(1),
      )
      .min(1)
      .meta({
        description: 'The environments to evaluate toggles in.',
        examples: [['development', 'production']],
      }),
    projects: z
      .xor([
        z
          .array(z.string())
          .meta({
            description: 'A list of projects to check for toggles in.',
            examples: [['my-project']],
          }),
        z.literal('*').meta({ description: 'Check toggles in all projects.' }),
      ])
      .meta({ description: 'A list of projects to check for toggles in.' })
      .exactOptional(),
    context: SdkContextSchemaSchema,
  })
  .meta({
    description:
      'Data for the playground API to evaluate toggles in advanced mode with environment and context multi selection',
  })

export type AdvancedPlaygroundRequestSchema = z.infer<typeof AdvancedPlaygroundRequestSchemaSchema>

export const AdvancedPlaygroundResponseSchemaSchema = z
  .strictObject({
    input: AdvancedPlaygroundRequestSchemaSchema.meta({
      description: 'The given input used to evaluate the features.',
    }),
    features: z
      .array(AdvancedPlaygroundFeatureSchemaSchema)
      .meta({ description: 'The list of features that have been evaluated.' }),
    warnings: z
      .object({
        invalidContextProperties: z
          .array(z.string())
          .meta({
            description:
              'A list of top-level context properties that were provided as input that are not valid due to being the wrong type.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Warnings that occurred during evaluation.' })
      .exactOptional(),
  })
  .meta({ description: 'The state of all features given the provided input.' })

export type AdvancedPlaygroundResponseSchema = z.infer<
  typeof AdvancedPlaygroundResponseSchemaSchema
>

export const ApiTokenSchemaSchema = z
  .strictObject({
    appName: z
      .string()
      .meta({
        description:
          'The immutable appName of the explicitly associated Application, when configured.',
        examples: ['checkout-service'],
      })
      .exactOptional(),
    secret: z
      .string()
      .nullable()
      .meta({
        description: 'The token used for authentication.',
        examples: ['project:environment.xyzrandomstring'],
      })
      .exactOptional(),
    tokenName: z
      .string()
      .meta({ description: 'A unique name for this particular token', examples: ['some-user'] }),
    type: z
      .enum(['client', 'admin', 'frontend', 'backend'])
      .meta({ description: 'The type of API token', examples: ['client'] }),
    environment: z
      .string()
      .default('development')
      .meta({ description: 'The environment the token has access to.', examples: ['development'] })
      .exactOptional(),
    project: z
      .string()
      .meta({
        description: 'The project this token belongs to.',
        examples: ['developerexperience'],
      })
      .exactOptional(),
    projects: z
      .array(z.string())
      .meta({
        description:
          'The list of projects this token has access to. If the token has access to specific projects they will be listed here. If the token has access to all projects it will be represented as `[*]`',
        examples: [['developerexperience', 'enterprisegrowth']],
      }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          "The token's expiration date. NULL if the token doesn't have an expiration set.",
        examples: ['2023-04-19T08:15:14.000Z'],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the token was created.', examples: ['2023-04-19T08:15:14.000Z'] }),
    seenAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When the token was last seen/used to authenticate with. NULL if the token has not yet been used for authentication.',
        examples: ['2023-04-19T08:15:14.000Z'],
      })
      .exactOptional(),
    alias: z
      .string()
      .nullable()
      .meta({
        description:
          "Alias is no longer in active use and will often be NULL. It's kept around as a way of allowing old proxy tokens created with the old metadata format to keep working.",
        examples: ['randomid-or-some-alias'],
      })
      .exactOptional(),
    secure: z
      .boolean()
      .nullable()
      .meta({
        description:
          'True if using the new api token format. This means copy token will no longer work',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An overview of an [Unleash API token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys).',
  })

export type ApiTokenSchema = z.infer<typeof ApiTokenSchemaSchema>

export const ApiTokensSchemaSchema = z
  .strictObject({
    tokens: z.array(ApiTokenSchemaSchema).meta({ description: 'A list of Unleash API tokens.' }),
  })
  .meta({
    description:
      'An object with [Unleash API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys)',
  })

export type ApiTokensSchema = z.infer<typeof ApiTokensSchemaSchema>

export const ApplicationCreatedSchemaSchema = z
  .strictObject({
    appName: z
      .string()
      .meta({
        description: 'The name SDKs report and tokens link to.',
        examples: ['checkout-service'],
      }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'What the application does.',
        examples: ['Payment and basket service'],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the application was created.',
        examples: ['2026-11-20T09:12:00.000Z'],
      }),
  })
  .meta({ description: 'An application that was created in Unleash.' })

export type ApplicationCreatedSchema = z.infer<typeof ApplicationCreatedSchemaSchema>

export const ApplicationEnvironmentInstancesSchemaSchema = z
  .strictObject({
    instances: z
      .array(
        z.strictObject({
          instanceId: z
            .string()
            .meta({
              description:
                'A unique identifier identifying the instance of the application running the SDK. Often changes based on execution environment. For instance: two pods in Kubernetes will have two different instanceIds',
              examples: ['b77f3d13-5f48-4a7b-a3f4-a449b97ce43a'],
            }),
          sdkVersion: z
            .string()
            .nullable()
            .meta({
              description:
                'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
              examples: ['unleash-client-java:7.0.0'],
            })
            .exactOptional(),
          clientIp: z
            .string()
            .nullable()
            .meta({
              description:
                'An IP address identifying the instance of the application running the SDK',
              examples: ['192.168.0.1'],
            })
            .exactOptional(),
          lastSeen: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The last time the application environment instance was seen',
              examples: ['2023-04-19T08:15:14.000Z'],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'A list of instances' }),
  })
  .meta({
    description:
      'Data about an application environment instances that are connected to Unleash via an SDK.',
  })

export type ApplicationEnvironmentInstancesSchema = z.infer<
  typeof ApplicationEnvironmentInstancesSchemaSchema
>

export const ApplicationEnvironmentIssuesSchemaSchema = z
  .strictObject({
    missingFeatures: z
      .array(z.string())
      .meta({
        description: 'The list of features that are missing in Unleash',
        examples: [['feature1', 'feature2']],
      }),
    outdatedSdks: z
      .array(z.string())
      .meta({
        description: 'The list of used SDKs that are outdated',
        examples: [['unleash-client-node:5.4.0', 'unleash-client-node:5.3.0']],
      }),
  })
  .meta({ description: 'This list of issues that might be wrong with the application' })

export type ApplicationEnvironmentIssuesSchema = z.infer<
  typeof ApplicationEnvironmentIssuesSchemaSchema
>

export const ApplicationOverviewEnvironmentSchemaSchema = z
  .strictObject({
    name: z
      .string()
      .meta({ description: 'Name of the application environment', examples: ['production'] }),
    instanceCount: z
      .number()
      .meta({
        description: 'The number of instances of the application environment',
        examples: [5],
      }),
    sdks: z
      .array(z.string())
      .meta({
        description: 'SDKs used in the application environment',
        examples: [['unleash-client-node:5.4.0', 'unleash-client-node:5.3.0']],
      }),
    frontendSdks: z
      .array(z.string())
      .meta({
        description: 'Frontend SDKs used in the application environment',
        examples: [['unleash-client-js:3.7.5']],
      }),
    backendSdks: z
      .array(z.string())
      .meta({
        description: 'Backend SDKs used in the application environment',
        examples: [['unleash-client-node:5.4.0']],
      }),
    lastSeen: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The last time the application environment was seen',
        examples: ['2023-04-19T08:15:14.000Z'],
      }),
    issues: ApplicationEnvironmentIssuesSchemaSchema.meta({
      description: 'This list of issues that might be wrong with the application',
    }),
  })
  .meta({ description: 'Data about an application environment' })

export type ApplicationOverviewEnvironmentSchema = z.infer<
  typeof ApplicationOverviewEnvironmentSchemaSchema
>

export const ApplicationOverviewIssuesSchemaSchema = z
  .strictObject({
    missingStrategies: z
      .array(z.string())
      .meta({
        description: 'The list of strategies that are missing from Unleash',
        examples: [['feature1', 'feature2']],
      }),
  })
  .meta({ description: 'This list of issues that might be wrong with the application' })

export type ApplicationOverviewIssuesSchema = z.infer<typeof ApplicationOverviewIssuesSchemaSchema>

export const ApplicationOverviewSchemaSchema = z
  .strictObject({
    projects: z
      .array(z.string())
      .meta({
        description: 'The list of projects the application has been using.',
        examples: [['default', 'payment']],
      }),
    featureCount: z
      .number()
      .meta({
        description: 'The number of features the application has been using.',
        examples: [5],
      }),
    environments: z
      .array(ApplicationOverviewEnvironmentSchemaSchema)
      .meta({ description: 'The list of environments the application has been using.' }),
    issues: ApplicationOverviewIssuesSchemaSchema.meta({
      description: 'This list of issues that might be wrong with the application',
    }),
  })
  .meta({ description: "Data about an application that's connected to Unleash via an SDK." })

export type ApplicationOverviewSchema = z.infer<typeof ApplicationOverviewSchemaSchema>

export const ApplicationUsageSchemaSchema = z
  .strictObject({
    project: z.string().meta({ description: 'Name of the project', examples: ['main-project'] }),
    environments: z
      .array(z.string())
      .meta({
        description: 'Which environments have been accessed in this project.',
        examples: [['development', 'production']],
      }),
  })
  .meta({ description: 'Data about an project that have been used by applications.' })

export type ApplicationUsageSchema = z.infer<typeof ApplicationUsageSchemaSchema>

export const ApplicationSchemaSchema = z
  .strictObject({
    appName: z.string().meta({ description: 'Name of the application', examples: ['accounting'] }),
    sdkVersion: z
      .string()
      .meta({
        description:
          'Which SDK and version the application reporting uses. Typically represented as `<identifier>:<version>`',
        examples: ['unleash-client-java:8.0.0'],
      })
      .exactOptional(),
    strategies: z
      .array(z.string())
      .meta({
        description:
          'Which [strategies](https://docs.getunleash.io/concepts#activation-strategies) the application has loaded. Useful when trying to figure out if your [custom strategy](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) has been loaded in the SDK',
        examples: [['standard', 'gradualRollout', 'mySpecialCustomStrategy']],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Extra information added about the application reporting the metrics. Only present if added via the Unleash Admin interface',
        examples: ['Application for reporting page visits'],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'A link to reference the application reporting the metrics. Could for instance be a GitHub link to the repository of the application',
        examples: ['https://github.com/Unleash/unleash-proxy-client-js'],
      })
      .exactOptional(),
    color: z
      .string()
      .meta({
        description:
          "The CSS color that is used to color the application's entry in the application list",
        examples: ['red'],
      })
      .exactOptional(),
    icon: z
      .string()
      .meta({
        description:
          "An URL to an icon file to be used for the applications's entry in the application list",
        examples: ['https://github.com/favicon.ico'],
      })
      .exactOptional(),
    usage: z
      .array(ApplicationUsageSchemaSchema)
      .meta({ description: 'The list of projects the application has been using.' })
      .exactOptional(),
  })
  .meta({ description: "Data about an application that's connected to Unleash via an SDK." })

export type ApplicationSchema = z.infer<typeof ApplicationSchemaSchema>

export const ApplicationsSchemaSchema = z
  .strictObject({
    total: z
      .int()
      .meta({ description: 'The total number of project applications.', examples: [50] }),
    applications: z
      .array(ApplicationSchemaSchema)
      .meta({
        description: 'The list of applications that have connected to this Unleash instance.',
      }),
  })
  .meta({
    description:
      'An object containing a list of applications that have connected to Unleash via an SDK.',
  })

export type ApplicationsSchema = z.infer<typeof ApplicationsSchemaSchema>

export const BatchFeaturesSchemaSchema = z
  .object({
    features: z
      .array(z.string())
      .meta({
        description: 'List of feature flag names',
        examples: [['my-feature-4', 'my-feature-5', 'my-feature-6']],
      }),
  })
  .meta({ description: 'A list of feature flag names for batch operations' })

export type BatchFeaturesSchema = z.infer<typeof BatchFeaturesSchemaSchema>

export const BatchStaleSchemaSchema = z
  .object({
    features: z
      .array(z.string().meta({ description: 'A feature name', examples: ['my-feature-5'] }))
      .meta({
        description: 'A list of features to mark as (not) stale',
        examples: [['my-feature-1', 'my-feature-2', 'my-feature-3']],
      }),
    stale: z
      .boolean()
      .meta({
        description:
          'Whether the list of features should be marked as stale or not stale. If `true`, the features will be marked as stale. If `false`, the features will be marked as not stale.',
        examples: [true],
      }),
  })
  .meta({
    description:
      'A list of features to operate on and whether they should be marked as stale or as not stale.',
  })

export type BatchStaleSchema = z.infer<typeof BatchStaleSchemaSchema>

export const DateSchemaSchema = z
  .xor([
    z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'An [RFC-3339](https://www.rfc-editor.org/rfc/rfc3339.html)-compliant timestamp.',
        examples: ['2023-07-27T11:23:44Z'],
      }),
    z
      .int()
      .meta({
        description: 'A [UNIX timestamp](https://en.wikipedia.org/wiki/Unix_time).',
        examples: [1690449593],
      }),
  ])
  .meta({
    description: 'A representation of a date. Either as a date-time string or as a UNIX timestamp.',
  })

export type DateSchema = z.infer<typeof DateSchemaSchema>

export const BulkRegistrationSchemaSchema = z
  .object({
    connectVia: z
      .array(z.object({ appName: z.string(), instanceId: z.string() }))
      .meta({
        description:
          'A list of applications this app registration has been registered through. If connected directly to Unleash, this is an empty list. \n This can be used in later visualizations to tell how many levels of proxy or Edge instances our SDKs have connected through',
        examples: [[{ appName: 'unleash-edge', instanceId: 'edge-pod-bghzv5' }]],
      })
      .exactOptional(),
    appName: z
      .string()
      .meta({
        description: 'The name of the application that is evaluating toggles',
        examples: ['Ingress load balancer'],
      }),
    environment: z
      .string()
      .meta({
        description: 'Which environment the application is running in',
        examples: ['development'],
      }),
    instanceId: z
      .string()
      .meta({
        description:
          'A [(somewhat) unique identifier](https://docs.getunleash.io/sdks/node#advanced-usage) for the application',
        examples: ['application-name-dacb1234'],
      }),
    interval: z
      .number()
      .meta({
        description: 'How often (in seconds) the application refreshes its features',
        examples: [10],
      })
      .exactOptional(),
    started: DateSchemaSchema.meta({
      description: 'The application started at',
      examples: ['1952-03-11T12:00:00.000Z'],
    }).exactOptional(),
    strategies: z
      .array(z.string())
      .meta({
        description:
          'Enabled [strategies](https://docs.getunleash.io/concepts/activation-strategies) in the application',
        examples: [['standard', 'gradualRollout']],
      })
      .exactOptional(),
    projects: z
      .array(z.string())
      .meta({
        description: 'The list of projects used in the application',
        examples: [['projectA', 'projectB']],
      })
      .exactOptional(),
    sdkVersion: z
      .string()
      .meta({
        description: 'The version the sdk is running. Typically <client>:<version>',
        examples: ['unleash-client-java:8.0.0'],
      })
      .exactOptional(),
    sdkType: z
      .enum(['frontend', 'backend'])
      .nullable()
      .meta({ description: 'The sdk type', examples: ['backend'] })
      .exactOptional(),
    sdkFlavor: z
      .string()
      .max(256)
      .meta({
        description:
          'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider), forwarded by Edge so adoption of the integration can be tracked alongside sdkVersion.',
        examples: ['unleash-openfeature-node-provider'],
      })
      .exactOptional(),
    sdkFlavorVersion: z
      .string()
      .max(32)
      .meta({
        description: 'The version of the integration identified by sdkFlavor.',
        examples: ['1.0.1'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      "An application registration. Defines the format POSTed by our backend SDKs when they're starting up",
  })

export type BulkRegistrationSchema = z.infer<typeof BulkRegistrationSchemaSchema>

export const ClientMetricsEnvSchemaSchema = z
  .object({
    featureName: z
      .string()
      .meta({
        description: 'Name of the feature checked by the SDK',
        examples: ['my.special.feature'],
      }),
    appName: z
      .string()
      .meta({
        description: 'The name of the application the SDK is being used in',
        examples: ['accounting'],
      }),
    environment: z
      .string()
      .meta({
        description: 'Which environment the SDK is being used in',
        examples: ['development'],
      }),
    timestamp: DateSchemaSchema.meta({
      description:
        'The start of the time window these metrics are valid for. The window is 1 hour wide',
      examples: ['1926-05-08T12:00:00.000Z'],
    }).exactOptional(),
    yes: z
      .int()
      .min(0)
      .meta({ description: 'How many times the toggle evaluated to true', examples: [974] })
      .exactOptional(),
    no: z
      .int()
      .min(0)
      .meta({ description: 'How many times the toggle evaluated to false', examples: [50] })
      .exactOptional(),
    variants: z
      .record(z.string(), z.int().min(0))
      .meta({
        description: 'How many times each variant was returned',
        examples: [{ variantA: 15, variantB: 25, variantC: 5 }],
      })
      .exactOptional(),
  })
  .meta({ description: 'Used for reporting feature evaluation results from SDKs' })

export type ClientMetricsEnvSchema = z.infer<typeof ClientMetricsEnvSchemaSchema>

export const ImpactMetricsSchemaSchema = z
  .xor([
    z.object({
      name: z.string().meta({ description: 'Name of the impact metric', examples: ['my-counter'] }),
      help: z
        .string()
        .meta({
          description: 'Human-readable description of what the metric measures',
          examples: ['Counts the number of operations'],
        }),
      type: z
        .enum(['counter', 'gauge'])
        .meta({ description: 'Type of the metric', examples: ['counter'] }),
      samples: z
        .array(
          z
            .object({
              value: z
                .number()
                .meta({ description: 'The value of the metric sample', examples: [10] }),
              labels: z
                .record(z.string(), z.xor([z.string(), z.number()]))
                .meta({
                  description: 'Optional labels for the metric sample',
                  examples: [{ application: 'my-app', environment: 'production' }],
                })
                .exactOptional(),
            })
            .meta({ description: 'A sample of a numeric metric with a value and optional labels' }),
        )
        .meta({ description: 'Samples of the numeric metric' }),
    }),
    z.object({
      name: z
        .string()
        .meta({ description: 'Name of the impact metric', examples: ['my-histogram'] }),
      help: z
        .string()
        .meta({
          description: 'Human-readable description of what the metric measures',
          examples: ['Measures request duration'],
        }),
      type: z
        .literal('histogram')
        .meta({ description: 'Type of the metric', examples: ['histogram'] }),
      samples: z
        .array(
          z
            .object({
              count: z
                .number()
                .meta({ description: 'Total count of observations', examples: [100] }),
              sum: z.number().meta({ description: 'Sum of all observed values', examples: [1500] }),
              buckets: z
                .array(
                  z.object({
                    le: z
                      .xor([z.number(), z.literal('+Inf')])
                      .meta({ description: 'Upper bound of the bucket', examples: [0.5] }),
                    count: z
                      .number()
                      .meta({
                        description: 'Count of observations in this bucket',
                        examples: [30],
                      }),
                  }),
                )
                .meta({ description: 'Histogram buckets' }),
              labels: z
                .record(z.string(), z.xor([z.string(), z.number()]))
                .meta({
                  description: 'Optional labels for the metric sample',
                  examples: [{ application: 'my-app', environment: 'production' }],
                })
                .exactOptional(),
            })
            .meta({
              description:
                'A sample of a histogram metric with count, sum, buckets and optional labels',
            }),
        )
        .meta({ description: 'Samples of the histogram metric' }),
    }),
  ])
  .meta({ description: 'Used for reporting impact metrics from SDKs' })

export type ImpactMetricsSchema = z.infer<typeof ImpactMetricsSchemaSchema>

export const BulkMetricsSchemaSchema = z
  .object({
    applications: z
      .array(BulkRegistrationSchemaSchema)
      .meta({ description: 'A list of applications registered by an Unleash SDK' }),
    metrics: z
      .array(ClientMetricsEnvSchemaSchema)
      .meta({
        description:
          'a list of client usage metrics registered by downstream providers. (Typically Unleash Edge)',
      }),
    impactMetrics: z
      .array(ImpactMetricsSchemaSchema)
      .meta({
        description:
          'a list of custom impact metrics registered by downstream providers. (Typically Unleash Edge)',
      })
      .exactOptional(),
    seenTokens: z
      .array(z.string())
      .meta({
        description:
          'A list of API tokens observed by downstream providers. (Typically Unleash Edge)',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A batch of metrics accumulated by Edge (or other compatible applications). Includes both application registrations as well usage metrics from clients',
  })

export type BulkMetricsSchema = z.infer<typeof BulkMetricsSchemaSchema>

export const BulkToggleFeaturesSchemaSchema = z
  .object({
    features: z
      .array(z.string().meta({ description: 'The feature name we want to toggle' }))
      .meta({
        description: 'The features that we want to bulk toggle',
        examples: [['feature-a', 'feature-b']],
      }),
  })
  .meta({ description: 'The feature list used for bulk toggle operations' })

export type BulkToggleFeaturesSchema = z.infer<typeof BulkToggleFeaturesSchemaSchema>

export const ChangePasswordSchemaSchema = z
  .strictObject({
    token: z
      .string()
      .meta({
        description:
          'A reset token used to validate that the user is allowed to change the password.',
        examples: ['$2a$15$QzeW/y5/MEppCWVEkoX5euejobYOLSd4We21LQjjKlWH9l2I3wCke'],
      }),
    password: z
      .string()
      .meta({
        description: 'The new password for the user',
        examples: ['correct horse battery staple'],
      }),
  })
  .meta({ description: 'Change password as long as the token is a valid token' })

export type ChangePasswordSchema = z.infer<typeof ChangePasswordSchemaSchema>

export const ClientApplicationSchemaSchema = z
  .object({
    appName: z
      .string()
      .min(1)
      .meta({
        description:
          'An identifier for the app that uses the sdk, should be static across SDK restarts',
        examples: ['example-app'],
      }),
    instanceId: z
      .string()
      .meta({
        description:
          'A unique identifier identifying the instance of the application running the SDK. Often changes based on execution environment. For instance: two pods in Kubernetes will have two different instanceIds',
        examples: ['b77f3d13-5f48-4a7b-a3f4-a449b97ce43a'],
      })
      .exactOptional(),
    sdkVersion: z
      .string()
      .meta({
        description:
          'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
        examples: ['unleash-client-java:7.0.0'],
      })
      .exactOptional(),
    platformName: z
      .string()
      .meta({
        description:
          'The platform the application is running on. For languages that compile to binaries, this can be omitted',
        examples: ['.NET Core'],
      })
      .exactOptional(),
    platformVersion: z
      .string()
      .meta({
        description:
          'The version of the platform the application is running on. Languages that compile to binaries, this is expected to be the compiler version used to assemble the binary.',
        examples: ['3.1'],
      })
      .exactOptional(),
    yggdrasilVersion: z
      .string()
      .meta({
        description:
          'The semantic version of the Yggdrasil engine used by the client. If the client is using a native engine this can be omitted.',
        examples: ['1.0.0'],
      })
      .exactOptional(),
    specVersion: z
      .string()
      .meta({
        description: 'The version of the Unleash client specification the client supports',
        examples: ['3.0.0'],
      })
      .exactOptional(),
    sdkFlavor: z
      .string()
      .max(256)
      .meta({
        description:
          'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider). Sent so adoption of the integration can be tracked alongside sdkVersion.',
        examples: ['unleash-openfeature-node-provider'],
      })
      .exactOptional(),
    sdkFlavorVersion: z
      .string()
      .max(32)
      .meta({
        description:
          'The version of the integration identified by sdk flavor, that has been built on top of an Unleash SDK',
        examples: ['1.0.1'],
      })
      .exactOptional(),
    interval: z
      .number()
      .min(0)
      .meta({
        description: 'How often (in seconds) does the client refresh its toggles',
        examples: [10],
      }),
    started: z
      .xor([z.iso.datetime({ offset: true }), z.number()])
      .meta({
        description: 'Either an RFC-3339 timestamp or a unix timestamp in seconds',
        examples: ['2023-06-13T16:35:00.000Z'],
      }),
    strategies: z
      .array(z.string())
      .meta({
        description: 'Which strategies the SDKs runtime knows about',
        examples: [['default', 'gradualRollout', 'remoteAddress']],
      }),
  })
  .meta({ description: 'A client application is an instance of one of our SDKs' })

export type ClientApplicationSchema = z.infer<typeof ClientApplicationSchemaSchema>

export const StrategyVariantSchemaSchema = z
  .strictObject({
    name: z
      .string()
      .meta({
        description: 'The variant name. Must be unique for this feature flag',
        examples: ['blue_group'],
      }),
    weight: z
      .int()
      .min(0)
      .max(1000)
      .meta({
        description:
          'The weight is the likelihood of any one user getting this variant. It is an integer between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
      }),
    weightType: z
      .enum(['variable', 'fix'])
      .meta({
        description:
          'Set to `fix` if this variant must have exactly the weight allocated to it. If the type is `variable`, the weight will adjust so that the total weight of all variants adds up to 1000. Refer to the [variant weight documentation](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight).',
        examples: ['fix'],
      }),
    stickiness: z
      .string()
      .meta({
        description:
          'The [stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) to use for distribution of this variant. Stickiness is how Unleash guarantees that the same user gets the same variant every time',
        examples: ['custom.context.field'],
      }),
    payload: z
      .object({
        type: z
          .enum(['json', 'csv', 'string', 'number'])
          .meta({
            description:
              'The type of the value. Commonly used types are string, number, json and csv.',
          }),
        value: z.string().meta({ description: 'The actual value of payload' }),
      })
      .meta({
        description: 'Extra data configured for this variant',
        examples: [{ type: 'json', value: '{"color": "red"}' }],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Strategy variants allow you to attach any data to strategies instead of only returning `true`/`false`. Strategy variants take precedence over environment-level variants.',
  })

export type StrategyVariantSchema = z.infer<typeof StrategyVariantSchemaSchema>

export const FeatureStrategySchemaSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description: 'A uuid for the feature strategy',
        examples: ['6b5157cb-343a-41e7-bfa3-7b4ec3044840'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name or type of strategy', examples: ['flexibleRollout'] }),
    title: z
      .string()
      .nullable()
      .meta({
        description: 'A descriptive title for the strategy',
        examples: ['Gradual Rollout 25-Prod'],
      })
      .exactOptional(),
    disabled: z
      .boolean()
      .nullable()
      .meta({
        description:
          'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
        examples: [false],
      })
      .exactOptional(),
    featureName: z
      .string()
      .meta({
        description: 'The name or feature the strategy is attached to',
        examples: ['myAwesomeFeature'],
      })
      .exactOptional(),
    sortOrder: z
      .number()
      .meta({ description: 'The order of the strategy in the list', examples: [9999] })
      .exactOptional(),
    segments: z
      .array(z.number())
      .meta({ description: 'A list of segment ids attached to the strategy', examples: [[1, 2]] })
      .exactOptional(),
    constraints: z
      .array(ConstraintSchemaSchema)
      .meta({
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      })
      .exactOptional(),
    variants: z
      .array(StrategyVariantSchemaSchema)
      .meta({ description: 'Strategy level variants' })
      .exactOptional(),
    parameters: ParametersSchemaSchema.exactOptional(),
  })
  .meta({ description: 'A single activation strategy configuration schema for a feature' })

export type FeatureStrategySchema = z.infer<typeof FeatureStrategySchemaSchema>

export const DependentFeatureSchemaSchema = z
  .strictObject({
    feature: z
      .string()
      .meta({ description: 'The name of the feature we depend on.', examples: ['parent_feature'] }),
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether the parent feature should be enabled. When `false` variants are ignored. `true` by default.',
        examples: [false],
      })
      .exactOptional(),
    variants: z
      .array(z.string())
      .meta({
        description:
          'The list of variants the parent feature should resolve to. Leave empty when you only want to check the `enabled` status.',
        examples: [['variantA', 'variantB']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Feature dependency on a parent feature in read model' })

export type DependentFeatureSchema = z.infer<typeof DependentFeatureSchemaSchema>

export const ClientFeatureSchemaSchema = z
  .strictObject({
    name: z
      .string()
      .meta({
        description: 'The unique name of a feature flag. Is validated to be URL safe on creation',
        examples: ['new.payment.flow.stripe'],
      }),
    type: z
      .string()
      .meta({
        description:
          'What kind of feature flag is this. Refer to the documentation on [feature flag types](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types) for more information',
        examples: ['release'],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether the feature flag is enabled for the current API key or not. This is ANDed with the evaluation results of the strategies list, so if this is false, the evaluation result will always be false',
        examples: [true],
      }),
    impressionData: z
      .boolean()
      .nullable()
      .meta({
        description:
          'Set to true if SDKs should trigger [impression events](https://docs.getunleash.io/concepts/impression-data) when this flag is evaluated',
        examples: [false],
      })
      .exactOptional(),
    project: z
      .string()
      .meta({
        description: 'Which project this feature flag belongs to',
        examples: ['new.payment.flow'],
      })
      .exactOptional(),
    strategies: z
      .array(FeatureStrategySchemaSchema)
      .meta({
        description:
          'Evaluation strategies for this flag. Each entry in this list will be evaluated and ORed together',
      })
      .exactOptional(),
    variants: z
      .array(VariantSchemaSchema)
      .nullable()
      .meta({
        description:
          '[Variants](https://docs.getunleash.io/concepts/feature-flag-variants#what-are-variants) configured for this flag',
      })
      .exactOptional(),
    dependencies: z
      .array(DependentFeatureSchemaSchema)
      .meta({ description: 'Feature dependencies for this flag' })
      .exactOptional(),
  })
  .meta({ description: 'Feature flag configuration used by SDKs to evaluate state of a flag' })

export type ClientFeatureSchema = z.infer<typeof ClientFeatureSchemaSchema>

export const ClientSegmentSchemaSchema = z
  .strictObject({
    id: z.number().meta({ description: "The segment's id." }),
    name: z
      .string()
      .meta({ description: 'The name of the segment.', examples: ['segment A'] })
      .exactOptional(),
    constraints: z
      .array(ConstraintSchemaSchema)
      .meta({
        description: 'List of constraints that determine which users are part of the segment',
      }),
  })
  .meta({
    description: 'Represents a client API segment of users defined by a set of constraints.',
  })

export type ClientSegmentSchema = z.infer<typeof ClientSegmentSchemaSchema>

export const ClientFeaturesDeltaSchemaSchema = z
  .object({
    events: z
      .array(
        z.union([
          z.object({
            eventId: z.number(),
            type: z.literal('feature-updated'),
            feature: ClientFeatureSchemaSchema,
          }),
          z.object({
            eventId: z.number(),
            type: z.literal('feature-removed'),
            featureName: z.string(),
            project: z.string(),
          }),
          z.object({
            eventId: z.number(),
            type: z.literal('segment-updated'),
            segment: ClientSegmentSchemaSchema,
          }),
          z.object({
            eventId: z.number(),
            type: z.literal('segment-removed'),
            segmentId: z.number(),
          }),
          z.object({
            eventId: z.number(),
            type: z.literal('hydration'),
            features: z.array(ClientFeatureSchemaSchema),
            segments: z.array(ClientSegmentSchemaSchema),
          }),
        ]),
      )
      .meta({ description: 'A list of delta events.' }),
  })
  .meta({ description: 'Schema for delta updates of feature configurations.' })

export type ClientFeaturesDeltaSchema = z.infer<typeof ClientFeaturesDeltaSchemaSchema>

export const ClientFeaturesQuerySchemaSchema = z
  .strictObject({
    tag: z
      .array(z.array(z.string()))
      .meta({
        description: 'Features tagged with one of these tags are included',
        examples: [[['simple:payment', 'simple:stripejourney']]],
      })
      .exactOptional(),
    project: z
      .array(z.string())
      .meta({
        description:
          'Features that are part of these projects are included in this response. This is now handled by API tokens and was marked as deprecated in v5',
        examples: [['new.payment.flow']],
        deprecated: true,
      })
      .exactOptional(),
    namePrefix: z
      .string()
      .meta({
        description:
          'Features are filtered to only include features whose name starts with this prefix',
        examples: ['payment'],
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({
        description:
          'Strategies for the feature flag configured for this environment are included. This is now handled by API tokens and was marked as deprecated in v5',
        deprecated: true,
      })
      .exactOptional(),
    inlineSegmentConstraints: z
      .boolean()
      .meta({
        description:
          'Set to true if requesting client does not support Unleash-Client-Specification 4.2.2 or newer. Modern SDKs will have this set to false, since they will be able to merge constraints and segments themselves',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Query parameters active for a client features request' })

export type ClientFeaturesQuerySchema = z.infer<typeof ClientFeaturesQuerySchemaSchema>

export const ClientFeaturesSchemaSchema = z
  .object({
    version: z
      .number()
      .min(0)
      .meta({
        description:
          'A version number for the format used in the response. Most Unleash instances now return version 2, which includes segments as a separate array',
        examples: [2],
      }),
    features: z
      .array(ClientFeatureSchemaSchema)
      .meta({ description: 'A list of feature flags with their configuration' }),
    segments: z
      .array(ClientSegmentSchemaSchema)
      .meta({
        description:
          'A list of [Segments](https://docs.getunleash.io/concepts/segments) configured for this Unleash instance',
      })
      .exactOptional(),
    query: ClientFeaturesQuerySchemaSchema.meta({
      description:
        'A summary of filters and parameters sent to the endpoint. Used by the server to build the features and segments response',
    }).exactOptional(),
  })
  .meta({ description: 'Configuration data for backend SDKs for evaluating feature flags.' })

export type ClientFeaturesSchema = z.infer<typeof ClientFeaturesSchemaSchema>

export const ClientMetricsSchemaSchema = z
  .object({
    appName: z
      .string()
      .min(1)
      .meta({
        description: 'The name of the application that is evaluating toggles',
        examples: ['insurance-selector'],
      }),
    instanceId: z
      .string()
      .meta({
        description:
          'A [(somewhat) unique identifier](https://docs.getunleash.io/sdks/node#advanced-usage) for the application',
        examples: ['application-name-dacb1234'],
      })
      .exactOptional(),
    sdkVersion: z
      .string()
      .meta({
        description:
          'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
        examples: ['unleash-client-java:7.0.0'],
      })
      .exactOptional(),
    platformName: z
      .string()
      .meta({
        description:
          'The platform the application is running on. For languages that compile to binaries, this can be omitted',
        examples: ['.NET Core'],
      })
      .exactOptional(),
    platformVersion: z
      .string()
      .meta({
        description:
          'The version of the platform the application is running on. Languages that compile to binaries, this is expected to be the compiler version used to assemble the binary.',
        examples: ['3.1'],
      })
      .exactOptional(),
    yggdrasilVersion: z
      .string()
      .meta({
        description:
          'The semantic version of the Yggdrasil engine used by the client. If the client is using a native engine this can be omitted.',
        examples: ['1.0.0'],
      })
      .exactOptional(),
    specVersion: z
      .string()
      .meta({
        description: 'The version of the Unleash client specification the client supports',
        examples: ['3.0.0'],
      })
      .exactOptional(),
    sdkFlavor: z
      .string()
      .max(256)
      .meta({
        description:
          'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider). Sent so adoption of the integration can be tracked alongside sdkVersion.',
        examples: ['unleash-openfeature-node-provider'],
      })
      .exactOptional(),
    sdkFlavorVersion: z
      .string()
      .max(32)
      .meta({
        description:
          'The version of the integration identified by sdk flavor, that has been built on top of an Unleash SDK',
        examples: ['1.0.1'],
      })
      .exactOptional(),
    bucket: z
      .object({
        start: DateSchemaSchema.meta({
          description:
            'The start of the time window these metrics are valid for. The window is usually 1 hour wide',
          examples: ['1926-05-08T12:00:00.000Z'],
        }),
        stop: DateSchemaSchema.meta({
          description:
            'The end of the time window these metrics are valid for. The window is 1 hour wide',
          examples: ['1926-05-08T13:00:00.000Z'],
        }),
        toggles: z
          .record(
            z.string(),
            z.object({
              yes: z
                .number()
                .min(0)
                .meta({
                  description: 'How many times the toggle evaluated to true',
                  examples: [974],
                })
                .exactOptional(),
              no: z
                .int()
                .min(0)
                .meta({
                  description: 'How many times the toggle evaluated to false',
                  examples: [50],
                })
                .exactOptional(),
              variants: z
                .record(z.string(), z.int().min(0))
                .nullable()
                .meta({
                  description:
                    'An object describing how many times each variant was returned. Variant names are used as properties, and the number of times they were exposed is the corresponding value (i.e. `{ [variantName]: number }`).',
                  examples: [{ variantA: 15, variantB: 25, variantC: 5 }],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'an object containing feature names with yes/no plus variant usage',
            examples: [
              {
                myCoolToggle: { yes: 25, no: 42, variants: { blue: 6, green: 15, red: 46 } },
                myOtherToggle: { yes: 0, no: 100 },
              },
            ],
          }),
      })
      .nullable()
      .meta({
        description:
          'Holds all metrics gathered over a window of time. Typically 1 hour wide. May be omitted or null when the request only carries impact metrics.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Client usage metrics, accumulated in buckets of hour by hour by default' })

export type ClientMetricsSchema = z.infer<typeof ClientMetricsSchemaSchema>

export const CloneFeatureSchemaSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the new feature', examples: ['new-feature'] }),
    replaceGroupId: z
      .boolean()
      .meta({
        description:
          'Whether to use the new feature name as its group ID or not. Group ID is used for calculating [stickiness](https://docs.getunleash.io/concepts/stickiness#calculation). Defaults to true.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'Copy of a feature with a new name' })

export type CloneFeatureSchema = z.infer<typeof CloneFeatureSchemaSchema>

export const LegalValueSchemaSchema = z
  .strictObject({
    value: z.string().meta({ description: 'The valid value', examples: ['#c154c1'] }),
    description: z
      .string()
      .meta({ description: 'Describes this specific legal value', examples: ['Deep fuchsia'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a legal value. Typically used to limit possible values for contextFields or strategy properties',
  })

export type LegalValueSchema = z.infer<typeof LegalValueSchemaSchema>

export const ContextFieldSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: 'The name of the context field', examples: ['userId'] }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'The description of the context field.',
        examples: ['Used to uniquely identify users'],
      })
      .exactOptional(),
    stickiness: z
      .boolean()
      .meta({
        description:
          'Does this context field support being used for [stickiness](https://docs.getunleash.io/concepts/stickiness) calculations',
        examples: [true],
      })
      .exactOptional(),
    sortOrder: z
      .int()
      .meta({
        description:
          'Used when sorting a list of context fields. Is also used as a tiebreaker if a list of context fields is sorted alphabetically.',
        examples: [900],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When this context field was created',
        examples: ['2023-06-29T10:19:00.000Z'],
      })
      .exactOptional(),
    usedInFeatures: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description: 'Number of projects where this context field is used in',
        examples: [3],
      })
      .exactOptional(),
    usedInProjects: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description: 'Number of projects where this context field is used in',
        examples: [2],
      })
      .exactOptional(),
    legalValues: z
      .array(LegalValueSchemaSchema)
      .meta({
        description:
          'Allowed values for this context field schema. Can be used to narrow down accepted input',
      })
      .exactOptional(),
    project: z
      .string()
      .meta({
        description: 'The project this context field belongs to (if it is project-specific)',
        examples: ['my-project'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A representation of a [context field](https://docs.getunleash.io/concepts/unleash-context).',
  })

export type ContextFieldSchema = z.infer<typeof ContextFieldSchemaSchema>

export const ContextFieldStrategiesSchemaSchema = z
  .object({
    strategies: z
      .array(
        z.object({
          id: z
            .string()
            .meta({
              description: 'The ID of the strategy.',
              examples: ['433ae8d9-dd69-4ad0-bc46-414aedbe9c55'],
            }),
          featureName: z
            .string()
            .meta({
              description: 'The name of the feature that contains this strategy.',
              examples: ['best-feature'],
            }),
          projectId: z
            .string()
            .meta({ description: 'The ID of the project that contains this feature.' }),
          environment: z
            .string()
            .meta({ description: 'The ID of the environment where this strategy is in.' }),
          strategyName: z.string().meta({ description: 'The name of the strategy.' }),
        }),
      )
      .meta({ description: 'List of strategies using the context field' }),
  })
  .meta({
    description: 'A wrapper object containing all strategies that use a specific context field',
  })

export type ContextFieldStrategiesSchema = z.infer<typeof ContextFieldStrategiesSchemaSchema>

export const ContextFieldsSchemaSchema = z
  .array(ContextFieldSchemaSchema)
  .meta({ description: 'A list of context fields' })

export type ContextFieldsSchema = z.infer<typeof ContextFieldsSchemaSchema>

export const CreateApiTokenSchemaSchema = z
  .xor([
    z.object({
      expiresAt: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The time when this token should expire.',
          examples: ['2023-07-04T11:26:24+02:00'],
        })
        .exactOptional(),
      type: z
        .string()
        .regex(
          /^([Cc][Ll][Ii][Ee][Nn][Tt]|[Bb][Aa][Cc][Kk][Ee][Nn][Dd]|[Ff][Rr][Oo][Nn][Tt][Ee][Nn][Dd])$/,
        )
        .meta({
          description:
            'A client or frontend token. Must be one of the strings "client" (deprecated), "backend" (preferred over "client") or "frontend" (not case sensitive).',
          examples: ['frontend'],
        }),
      environment: z
        .string()
        .meta({
          description: 'The environment that the token should be valid for. Defaults to "default"',
          examples: ['development'],
        })
        .exactOptional(),
      project: z
        .string()
        .meta({
          description:
            'The project that the token should be valid for. Defaults to "*" meaning every project. This property is mutually incompatible with the `projects` property. If you specify one, you cannot specify the other.',
          examples: ['project-851'],
        })
        .exactOptional(),
      projects: z
        .array(z.string())
        .meta({
          description:
            'A list of projects that the token should be valid for. This property is mutually incompatible with the `project` property. If you specify one, you cannot specify the other.',
          examples: [['project-851', 'project-852']],
        })
        .exactOptional(),
      tokenName: z
        .string()
        .meta({ description: 'The name of the token.', examples: ['token-64522'] }),
      appName: z
        .string()
        .min(1)
        .meta({ examples: ['checkout-service'] })
        .exactOptional(),
    }),
  ])
  .meta({
    description:
      'The data required to create an [Unleash API token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys).',
  })

export type CreateApiTokenSchema = z.infer<typeof CreateApiTokenSchemaSchema>

export const CreateApplicationRequestSchemaSchema = z
  .object({
    appName: z
      .string()
      .regex(/^[A-Za-z0-9][A-Za-z0-9._~-]*$/)
      .max(255)
      .meta({
        description:
          'The name SDKs report and tokens link to. It can never change. Letters, digits, `.`, `_`, `~` and `-`, starting with a letter or digit.',
        examples: ['checkout-service'],
      }),
    description: z
      .string()
      .max(255)
      .meta({ description: 'What the application does.', examples: ['Payment and basket service'] })
      .exactOptional(),
  })
  .meta({ description: 'An application to create before any SDK reports it.' })

export type CreateApplicationRequestSchema = z.infer<typeof CreateApplicationRequestSchemaSchema>

export const CreateApplicationSchemaSchema = z
  .object({
    strategies: z
      .array(z.string())
      .meta({
        description:
          'Which [strategies](https://docs.getunleash.io/concepts#activation-strategies) the application has loaded. Useful when trying to figure out if your [custom strategy](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) has been loaded in the SDK',
        examples: [['standard', 'gradualRollout', 'mySpecialCustomStrategy']],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description:
          'A link to reference the application reporting the metrics. Could for instance be a GitHub link to the repository of the application',
        examples: ['https://github.com/Unleash/unleash-proxy-client-js'],
      })
      .exactOptional(),
    color: z
      .string()
      .meta({
        description:
          "Css color to be used to color the application's entry in the application list",
        examples: ['red'],
      })
      .exactOptional(),
    icon: z
      .string()
      .meta({
        description:
          "An URL to an icon file to be used for the applications's entry in the application list",
        examples: ['https://github.com/favicon.ico'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Reported application information from Unleash SDKs' })

export type CreateApplicationSchema = z.infer<typeof CreateApplicationSchemaSchema>

export const CreateContextFieldSchemaSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A description of the context field',
        examples: ["The user's subscription tier"],
      })
      .exactOptional(),
    stickiness: z
      .boolean()
      .meta({
        description:
          '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
        examples: [false],
      })
      .exactOptional(),
    sortOrder: z
      .int()
      .meta({
        description: 'How this context field should be sorted if no other sort order is selected',
        examples: [2],
      })
      .exactOptional(),
    legalValues: z
      .array(LegalValueSchemaSchema)
      .meta({
        description: 'A list of allowed values for this context field',
        examples: [[{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }]],
      })
      .exactOptional(),
    project: z
      .string()
      .meta({
        description: 'The project this context field belongs to (if it is project-specific)',
        examples: ['my-project'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the context field.', examples: ['subscriptionTier'] }),
  })
  .meta({ description: 'Data used to create a context field configuration.' })

export type CreateContextFieldSchema = z.infer<typeof CreateContextFieldSchemaSchema>

export const CreateDependentFeatureSchemaSchema = z
  .object({
    feature: z
      .string()
      .meta({ description: 'The name of the feature we depend on.', examples: ['parent_feature'] }),
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether the parent feature should be enabled. When `false` variants are ignored. `true` by default.',
        examples: [false],
      })
      .exactOptional(),
    variants: z
      .array(z.string())
      .meta({
        description:
          'The list of variants the parent feature should resolve to. Leave empty when you only want to check the `enabled` status.',
        examples: [['variantA', 'variantB']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Feature dependency on a parent feature in write model' })

export type CreateDependentFeatureSchema = z.infer<typeof CreateDependentFeatureSchemaSchema>

export const CreateFeatureNamingPatternSchemaSchema = z
  .object({
    pattern: z
      .string()
      .nullable()
      .meta({
        description:
          'A JavaScript regular expression pattern, without the start and end delimiters. Optional flags are not allowed.',
        examples: ['^[A-Za-z]+\\.[A-Za-z]+\\.[A-Za-z0-9-]+$'],
      }),
    example: z
      .string()
      .nullable()
      .meta({
        description:
          'An example of a feature name that matches the pattern. Must itself match the pattern supplied.',
        examples: ['dx.feature.1-135'],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description:
          'A description of the pattern in a human-readable format. Will be shown to users when they create a new feature flag.',
        examples: [
          '<project>.<featureName>.<ticket>\n\nThe flag name should contain the project name, the feature name, and the ticket number, each separated by a dot.',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Create a feature naming pattern' })

export type CreateFeatureNamingPatternSchema = z.infer<
  typeof CreateFeatureNamingPatternSchemaSchema
>

export const TagSchemaSchema = z
  .strictObject({
    value: z
      .string()
      .min(2)
      .max(50)
      .meta({ description: 'The value of the tag.', examples: ['a-tag-value'] }),
    type: z
      .string()
      .min(2)
      .max(50)
      .meta({
        description:
          'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
        examples: ['simple'],
      }),
    color: z
      .string()
      .regex(/^#[0-9A-Fa-f]{6}$/)
      .nullable()
      .meta({ description: 'The hexadecimal color code for the tag type.', examples: ['#FFFFFF'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Representation of a [tag](https://docs.getunleash.io/concepts/feature-flags#tags)',
  })

export type TagSchema = z.infer<typeof TagSchemaSchema>

export const CreateFeatureSchemaSchema = z
  .object({
    name: z.string().meta({ description: 'Unique feature name', examples: ['disable-comments'] }),
    type: z
      .enum(['experiment', 'kill-switch', 'release', 'operational', 'permission', 'sunset'])
      .meta({
        description:
          "The feature flag's [type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types). One of experiment, kill-switch, release, operational, permission, or sunset",
        examples: ['release'],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'Detailed description of the feature',
        examples: ['Controls disabling of the comments section in case of an incident'],
      })
      .exactOptional(),
    impressionData: z
      .boolean()
      .meta({
        description:
          '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
        examples: [false],
      })
      .exactOptional(),
    tags: z
      .array(TagSchemaSchema)
      .meta({ description: 'Tags to add to the feature.' })
      .exactOptional(),
  })
  .meta({ description: 'Data used to create a new feature flag.' })

export type CreateFeatureSchema = z.infer<typeof CreateFeatureSchemaSchema>

export const CreateStrategyVariantSchemaSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The variant name. Must be unique for this feature flag',
        examples: ['blue_group'],
      }),
    weight: z
      .int()
      .min(0)
      .max(1000)
      .meta({
        description:
          'The weight is the likelihood of any one user getting this variant. It is an integer between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
      }),
    weightType: z
      .enum(['variable', 'fix'])
      .meta({
        description:
          'Set to `fix` if this variant must have exactly the weight allocated to it. If the type is `variable`, the weight will adjust so that the total weight of all variants adds up to 1000. Refer to the [variant weight documentation](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight).',
        examples: ['fix'],
      }),
    stickiness: z
      .string()
      .meta({
        description:
          'The [stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) to use for distribution of this variant. Stickiness is how Unleash guarantees that the same user gets the same variant every time',
        examples: ['custom.context.field'],
      }),
    payload: z
      .object({
        type: z
          .enum(['json', 'csv', 'string', 'number'])
          .meta({
            description:
              'The type of the value. Commonly used types are string, number, json and csv.',
          }),
        value: z.string().meta({ description: 'The actual value of payload' }),
      })
      .meta({
        description: 'Extra data configured for this variant',
        examples: [{ type: 'json', value: '{"color": "red"}' }],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Strategy variants allow you to attach any data to strategies instead of only returning `true`/`false`. Strategy variants take precedence over environment-level variants.',
  })

export type CreateStrategyVariantSchema = z.infer<typeof CreateStrategyVariantSchemaSchema>

export const CreateFeatureStrategySchemaSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the strategy type', examples: ['flexibleRollout'] }),
    title: z
      .string()
      .nullable()
      .meta({
        description: 'A descriptive title for the strategy',
        examples: ['Gradual Rollout 25-Prod'],
      })
      .exactOptional(),
    disabled: z
      .boolean()
      .nullable()
      .meta({
        description:
          'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
        examples: [false],
      })
      .exactOptional(),
    sortOrder: z
      .number()
      .meta({ description: 'The order of the strategy in the list', examples: [9999] })
      .exactOptional(),
    constraints: z
      .array(ConstraintSchemaSchema)
      .meta({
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
      })
      .exactOptional(),
    variants: z
      .array(CreateStrategyVariantSchemaSchema)
      .meta({ description: 'Strategy level variants' })
      .exactOptional(),
    parameters: ParametersSchemaSchema.meta({
      description: 'An object containing the parameters for the strategy',
      examples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
    }).exactOptional(),
    segments: z
      .array(z.number())
      .meta({ description: 'Ids of segments to use for this strategy', examples: [[1, 2]] })
      .exactOptional(),
  })
  .meta({ description: 'Create a strategy configuration in a feature' })

export type CreateFeatureStrategySchema = z.infer<typeof CreateFeatureStrategySchemaSchema>

export const CreateGroupSchemaSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the group', examples: ['DX team'] }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A custom description of the group',
        examples: ['Current members of the DX squad'],
      })
      .exactOptional(),
    mappingsSSO: z
      .array(z.string())
      .meta({
        description: 'A list of SSO groups that should map to this Unleash group',
        examples: [['SSOGroup1', 'SSOGroup2']],
      })
      .exactOptional(),
    rootRole: z
      .number()
      .nullable()
      .meta({
        description:
          'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
        examples: [1],
      })
      .exactOptional(),
    users: z
      .array(
        z
          .object({
            user: z
              .object({
                id: z
                  .int()
                  .min(0)
                  .meta({ description: 'The user id', examples: [123] }),
              })
              .meta({ description: 'A minimal user object' }),
          })
          .meta({ description: 'A minimal user object' }),
      )
      .meta({ description: 'A list of users belonging to this group' })
      .exactOptional(),
  })
  .meta({ description: 'A detailed information about a user group' })

export type CreateGroupSchema = z.infer<typeof CreateGroupSchemaSchema>

export const CreateInvitedUserSchemaSchema = z
  .strictObject({
    username: z
      .string()
      .meta({
        description: "The user's username. Must be unique if provided.",
        examples: ['Hunter'],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: "The invited user's email address", examples: ['hunter@example.com'] }),
    name: z.string().meta({ description: "The user's name", examples: ['Hunter Burgan'] }),
    password: z.string().meta({ description: "The user's password", examples: ['hunter2'] }),
  })
  .meta({ description: 'Data used to create a user that has been invited to Unleash.' })

export type CreateInvitedUserSchema = z.infer<typeof CreateInvitedUserSchemaSchema>

export const CreatePatSchemaSchema = z
  .object({
    description: z
      .string()
      .meta({ description: "The PAT's description.", examples: ['user:xyzrandomstring'] }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ description: "The PAT's expiration date.", examples: ['2023-04-19T08:15:14.000Z'] }),
  })
  .meta({
    description:
      'Describes the properties required to create a [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PAT. PATs are automatically scoped to the authenticated user.',
  })

export type CreatePatSchema = z.infer<typeof CreatePatSchemaSchema>

export const CreateProjectApiTokenSchemaSchema = z
  .object({
    type: z
      .string()
      .regex(
        /^([Cc][Ll][Ii][Ee][Nn][Tt]|[Bb][Aa][Cc][Kk][Ee][Nn][Dd]|[Ff][Rr][Oo][Nn][Tt][Ee][Nn][Dd])$/,
      )
      .meta({
        description:
          'A client or frontend token. Must be one of the strings "client" (deprecated), "backend" (preferred over "client") or "frontend" (not case sensitive).',
        examples: ['frontend'],
      }),
    environment: z
      .string()
      .default('default')
      .meta({
        description: 'The environment that the token should be valid for. Defaults to "default".',
        examples: ['development'],
      })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the token should expire. The date should be in ISO 8601 format.',
        examples: ['2023-10-01T00:00:00Z'],
      })
      .exactOptional(),
    tokenName: z
      .string()
      .meta({ description: 'A unique name for this particular token', examples: ['some-user'] }),
  })
  .meta({
    description:
      'The schema for creating a project API token. This schema is used to create a new project API token.',
  })

export type CreateProjectApiTokenSchema = z.infer<typeof CreateProjectApiTokenSchemaSchema>

export const CreateStrategySchemaSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The name of the strategy type. Must be unique.',
        examples: ['my-custom-strategy'],
      }),
    title: z
      .string()
      .meta({ description: 'The title of the strategy', examples: ['My awesome strategy'] })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'A description of the strategy type.',
        examples: ['Enable the feature for users who have not logged in before.'],
      })
      .exactOptional(),
    editable: z
      .boolean()
      .meta({
        description: 'Whether the strategy type is editable or not. Defaults to `true`.',
        examples: [false],
      })
      .exactOptional(),
    deprecated: z
      .boolean()
      .meta({
        description: 'Whether the strategy type is deprecated or not. Defaults to `false`.',
        examples: [true],
      })
      .exactOptional(),
    parameters: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ description: 'The name of the parameter', examples: ['Rollout percentage'] }),
          type: z
            .enum(['string', 'percentage', 'list', 'number', 'boolean'])
            .meta({
              description:
                'The [type of the parameter](https://docs.getunleash.io/concepts/activation-strategies#parameters)',
              examples: ['percentage'],
            }),
          description: z
            .string()
            .meta({
              description:
                'A description of this strategy parameter. Use this to indicate to the users what the parameter does.',
              examples: ['How many percent of users should see this feature?'],
            })
            .exactOptional(),
          required: z
            .boolean()
            .meta({
              description:
                'Whether this parameter must be configured when using the strategy. Defaults to `false`',
              examples: [false],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'The parameter list lets you pass arguments to your custom activation strategy. These will be made available to your custom strategy implementation.',
      }),
  })
  .meta({
    description:
      'The data required to create a strategy type. Refer to the docs on [custom strategy types](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) for more information.',
  })

export type CreateStrategySchema = z.infer<typeof CreateStrategySchemaSchema>

export const CreateTagSchemaSchema = z
  .strictObject({
    value: z
      .string()
      .regex(/^\s*\S.{0,48}\S\s*$/)
      .meta({
        description:
          'The value of the tag. The value must be between 2 and 50 characters long. Leading and trailing whitespace is ignored and will be trimmed before saving the tag value.',
        examples: ['a-tag-value'],
      }),
    type: z
      .string()
      .min(2)
      .max(50)
      .meta({
        description:
          'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
        examples: ['simple'],
      }),
    color: z
      .string()
      .regex(/^#[0-9A-Fa-f]{6}$/)
      .nullable()
      .meta({ description: 'The hexadecimal color code for the tag type.', examples: ['#FFFFFF'] })
      .exactOptional(),
  })
  .meta({
    description:
      'Data used to create a new [tag](https://docs.getunleash.io/concepts/feature-flags#tags)',
  })

export type CreateTagSchema = z.infer<typeof CreateTagSchemaSchema>

export const CreateUserResponseSchemaSchema = z
  .strictObject({
    id: z.int().meta({ description: 'The user id', examples: [123] }),
    name: z
      .string()
      .nullable()
      .meta({ description: 'Name of the user', examples: ['User'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Email of the user', examples: ['user@example.com'] })
      .exactOptional(),
    username: z
      .string()
      .nullable()
      .meta({ description: 'A unique username for the user', examples: ['hunter'] })
      .exactOptional(),
    imageUrl: z
      .string()
      .meta({
        description: 'URL used for the user profile image',
        examples: ['https://example.com/242x200.png'],
      })
      .exactOptional(),
    inviteLink: z
      .string()
      .meta({
        description:
          'If the user is actively inviting other users, this is the link that can be shared with other users',
        examples: ['http://localhost:4242/invite-link/some-secret'],
      })
      .exactOptional(),
    loginAttempts: z
      .int()
      .min(0)
      .meta({
        description: 'How many unsuccessful attempts at logging in has the user made',
        examples: [3],
      })
      .exactOptional(),
    emailSent: z
      .boolean()
      .meta({ description: 'Is the welcome email sent to the user or not', examples: [false] })
      .exactOptional(),
    rootRole: z
      .xor([
        z
          .int()
          .min(0)
          .meta({ examples: [1] }),
        z
          .enum(['Admin', 'Editor', 'Viewer', 'Owner', 'Member', 'Reader'])
          .meta({ examples: ['Admin'] }),
      ])
      .meta({
        description:
          'Which [root role](https://docs.getunleash.io/concepts/rbac#predefined-roles) this user is assigned. Usually a numeric role ID, but can be a string when returning newly created user with an explicit string role.',
      })
      .exactOptional(),
    seenAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The last time this user logged in',
        examples: ['2023-06-30T11:42:00.345Z'],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The user was created at this time',
        examples: ['2023-06-30T11:41:00.123Z'],
      })
      .exactOptional(),
    accountType: z
      .enum(['User', 'Service Account'])
      .meta({
        description: 'A user is either an actual User or a Service Account',
        examples: ['User'],
      })
      .exactOptional(),
    permissions: z.array(z.string()).meta({ description: 'Deprecated' }).exactOptional(),
    scimId: z
      .string()
      .nullable()
      .meta({
        description: 'The SCIM ID of the user, only present if managed by SCIM',
        examples: ['01HTMEXAMPLESCIMID7SWWGHN6'],
      })
      .exactOptional(),
    seatType: z
      .string()
      .nullable()
      .meta({ description: 'The seat type of this user', examples: ['Regular'] })
      .exactOptional(),
    companyRole: z
      .string()
      .nullable()
      .meta({ description: 'The role of the user within the company.', examples: ['Developer'] })
      .exactOptional(),
    productUpdatesEmailConsent: z
      .boolean()
      .nullable()
      .meta({
        description: 'Whether the user has consented to receive product update emails.',
        examples: [false],
      })
      .exactOptional(),
    activeSessions: z
      .int()
      .nullable()
      .meta({ description: 'Count of active browser sessions for this user', examples: [2] })
      .exactOptional(),
    deletedSessions: z
      .number()
      .meta({
        description: 'Experimental. The number of deleted browser sessions after last login',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({ description: 'An Unleash user after creation' })

export type CreateUserResponseSchema = z.infer<typeof CreateUserResponseSchemaSchema>

export const CreateUserSchemaSchema = z
  .strictObject({
    username: z
      .string()
      .meta({
        description: "The user's username. Must be provided if email is not provided.",
        examples: ['hunter'],
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description: "The user's email address. Must be provided if username is not provided.",
        examples: ['user@example.com'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: "The user's name (not the user's username).",
        examples: ['Sam Seawright'],
      })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'Password for the user', examples: ['k!5As3HquUrQ'] })
      .exactOptional(),
    rootRole: z
      .xor([
        z
          .int()
          .min(0)
          .meta({ examples: [1] }),
        z
          .enum(['Admin', 'Editor', 'Viewer', 'Owner', 'Member', 'Reader'])
          .meta({ examples: ['Admin'] }),
      ])
      .meta({
        description:
          "The role to assign to the user. Can be either the role's ID or its unique name.",
      }),
    sendEmail: z
      .boolean()
      .meta({
        description:
          'Whether to send a welcome email with a login link to the user or not. Defaults to `true`.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The payload must contain at least one of the name and email properties, though which one is up to you. For the user to be able to log in to the system, the user must have an email.',
  })

export type CreateUserSchema = z.infer<typeof CreateUserSchemaSchema>

export const DependenciesExistSchemaSchema = z
  .boolean()
  .meta({ description: '`true` when any dependencies exist, `false` when no dependencies exist.' })

export type DependenciesExistSchema = z.infer<typeof DependenciesExistSchemaSchema>

export const DoraFeaturesSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: 'The name of a feature flag' }),
    timeToProduction: z
      .number()
      .meta({
        description: 'The average number of days it takes a feature flag to get into production',
      }),
  })
  .meta({ description: 'The representation of a dora time to production feature metric' })

export type DoraFeaturesSchema = z.infer<typeof DoraFeaturesSchemaSchema>

export const EdgeEnvironmentProjectsListSchemaSchema = z
  .object({
    tokens: z
      .array(
        z
          .strictObject({
            environment: z
              .string()
              .meta({
                description: 'The name of an existing environment',
                examples: ['development'],
              }),
            projects: z
              .array(z.string().meta({ examples: ['default'] }))
              .meta({
                description:
                  "The list of projects Edge wants access to, or '*' for a wildcard token",
              }),
          })
          .meta({ description: 'A list of requested environment -> projects tuples.' }),
      )
      .meta({ description: 'A list of requested api tokens.' }),
  })
  .meta({
    description: 'Schema to request api tokens for a list of environment -> projects tuples',
  })

export type EdgeEnvironmentProjectsListSchema = z.infer<
  typeof EdgeEnvironmentProjectsListSchemaSchema
>

export const EdgeTokenSchemaSchema = z
  .strictObject({
    projects: z
      .array(z.string())
      .meta({
        description:
          'The list of projects this token has access to. If the token has access to specific projects they will be listed here. If the token has access to all projects it will be represented as [`*`]',
        examples: [['developerexperience', 'enterprisegrowth']],
      }),
    environment: z
      .string()
      .meta({ description: 'The environment this token as access to', examples: ['development'] }),
    type: z
      .enum(['client', 'admin', 'frontend', 'backend'])
      .meta({
        description:
          "The [API token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys)'s **type**. Unleash supports three different types of API tokens ([ADMIN](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#admin-tokens), [CLIENT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#backend-tokens), [FRONTEND](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#frontend-tokens)). They all have varying access, so when validating a token it's important to know what kind you're dealing with",
        examples: ['client'],
      }),
    token: z
      .string()
      .meta({
        description:
          'The actual token value. [Unleash API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys) are comprised of three parts. <project(s)>:<environment>.randomcharacters',
        examples: ['*:development.5c806b5320c88cf27e81f3e9b97dab298a77d5879316e3c2d806206b'],
      }),
  })
  .meta({
    description:
      'A representation of a client token, limiting access to [CLIENT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#backend-tokens) (used by serverside SDKs) or [FRONTEND](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#frontend-tokens) (used by proxy SDKs)',
  })

export type EdgeTokenSchema = z.infer<typeof EdgeTokenSchemaSchema>

export const EmailSchemaSchema = z
  .strictObject({
    email: z.string().meta({ description: 'The email address', examples: ['test@example.com'] }),
  })
  .meta({
    description:
      'Represents the email of a user. Used to send email communication (reset password, welcome mail etc)',
  })

export type EmailSchema = z.infer<typeof EmailSchemaSchema>

export const EnvironmentProjectSchemaSchema = z
  .strictObject({
    name: z
      .string()
      .meta({ description: 'The name of the environment', examples: ['development'] }),
    type: z
      .string()
      .meta({
        description:
          'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types).',
        examples: ['production'],
      }),
    enabled: z
      .boolean()
      .meta({
        description: '`true` if the environment is enabled for the project, otherwise `false`',
        examples: [true],
      }),
    protected: z
      .boolean()
      .meta({
        description:
          '`true` if the environment is protected, otherwise `false`. A *protected* environment can not be deleted.',
        examples: [false],
      }),
    sortOrder: z
      .int()
      .meta({
        description:
          'Priority of the environment in a list of environments, the lower the value, the higher up in the list the environment will appear',
        examples: [1],
      }),
    projectApiTokenCount: z
      .int()
      .min(0)
      .meta({
        description:
          'The number of client and front-end API tokens that have access to this project',
        examples: [5],
      })
      .exactOptional(),
    projectEnabledToggleCount: z
      .int()
      .min(0)
      .meta({
        description: 'The number of features enabled in this environment for this project',
        examples: [7],
      })
      .exactOptional(),
    defaultStrategy: FeatureStrategySchemaSchema.meta({
      description:
        'The strategy configuration to add when enabling a feature environment by default',
    }).exactOptional(),
    visible: z
      .boolean()
      .meta({
        description:
          'Indicates whether the environment can be enabled for feature flags in the project',
        examples: [true],
      })
      .exactOptional(),
    requiredApprovals: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'Experimental field. The number of approvals required before a change request can be applied in this environment.',
        examples: [3],
      })
      .exactOptional(),
  })
  .meta({ description: "Describes a project's configuration in a given environment." })

export type EnvironmentProjectSchema = z.infer<typeof EnvironmentProjectSchemaSchema>

export const EnvironmentSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: 'The name of the environment', examples: ['my-dev-env'] }),
    type: z
      .string()
      .meta({
        description:
          'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types).',
        examples: ['development'],
      }),
    enabled: z
      .boolean()
      .meta({
        description: '`true` if the environment is enabled for the project, otherwise `false`.',
        examples: [true],
      }),
    protected: z
      .boolean()
      .meta({
        description:
          '`true` if the environment is protected, otherwise `false`. A *protected* environment can not be deleted.',
        examples: [true],
      }),
    sortOrder: z
      .int()
      .meta({
        description:
          'Priority of the environment in a list of environments, the lower the value, the higher up in the list the environment will appear. Needs to be an integer',
        examples: [3],
      }),
    projectCount: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'The number of projects with this environment', examples: [10] })
      .exactOptional(),
    apiTokenCount: z
      .int()
      .min(0)
      .nullable()
      .meta({ description: 'The number of API tokens for the project environment', examples: [6] })
      .exactOptional(),
    enabledToggleCount: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description: 'The number of enabled toggles for the project environment',
        examples: [10],
      })
      .exactOptional(),
    requiredApprovals: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'Experimental field. The number of approvals required before a change request can be applied in this environment.',
        examples: [3],
      })
      .exactOptional(),
  })
  .meta({ description: 'A definition of the project environment' })

export type EnvironmentSchema = z.infer<typeof EnvironmentSchemaSchema>

export const EnvironmentsProjectSchemaSchema = z
  .strictObject({
    version: z.int().meta({ description: 'Version of the environments schema', examples: [1] }),
    environments: z
      .array(EnvironmentProjectSchemaSchema)
      .meta({ description: 'List of environments' }),
  })
  .meta({ description: 'Environments defined for a given project' })

export type EnvironmentsProjectSchema = z.infer<typeof EnvironmentsProjectSchemaSchema>

export const EnvironmentsSchemaSchema = z
  .strictObject({
    version: z.int().meta({ description: 'Version of the environments schema', examples: [1] }),
    environments: z.array(EnvironmentSchemaSchema).meta({ description: 'List of environments' }),
  })
  .meta({ description: 'A versioned list of environments' })

export type EnvironmentsSchema = z.infer<typeof EnvironmentsSchemaSchema>

export const EventCreatorsSchemaSchema = z
  .array(
    z.strictObject({
      id: z.int().meta({ description: 'The user id.', examples: [50] }),
      name: z
        .string()
        .meta({
          description:
            "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
          examples: ['User'],
        }),
    }),
  )
  .meta({ description: 'A list of event creators' })

export type EventCreatorsSchema = z.infer<typeof EventCreatorsSchemaSchema>

export const EventSchemaSchema = z
  .strictObject({
    id: z.int().min(1).meta({ description: 'The ID of the event. An increasing natural number.' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the event happened as a RFC 3339-conformant timestamp.',
        examples: ['2023-07-05T12:56:00.000Z'],
      }),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'What [type](https://docs.getunleash.io/concepts/events#event-types) of event this is',
        examples: ['feature-created'],
      }),
    createdBy: z
      .string()
      .meta({ description: 'Which user created this event', examples: ['johndoe'] }),
    createdByUserId: z
      .number()
      .nullable()
      .meta({ description: 'The is of the user that created this event', examples: [1337] })
      .exactOptional(),
    environment: z
      .string()
      .nullable()
      .meta({
        description: 'The feature flag environment the event relates to, if applicable.',
        examples: ['development'],
      })
      .exactOptional(),
    project: z
      .string()
      .nullable()
      .meta({
        description: 'The project the event relates to, if applicable.',
        examples: ['default'],
      })
      .exactOptional(),
    featureName: z
      .string()
      .nullable()
      .meta({
        description: 'The name of the feature flag the event relates to, if applicable.',
        examples: ['my.first.feature'],
      })
      .exactOptional(),
    data: z
      .object({})
      .nullable()
      .meta({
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
      })
      .exactOptional(),
    preData: z
      .object({})
      .nullable()
      .meta({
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
      })
      .exactOptional(),
    tags: z
      .array(TagSchemaSchema)
      .nullable()
      .meta({ description: 'Any tags related to the event, if applicable.' })
      .exactOptional(),
    label: z
      .string()
      .nullable()
      .meta({ description: 'The concise, human-readable name of the event.' })
      .exactOptional(),
    summary: z
      .string()
      .nullable()
      .meta({ description: 'A markdown-formatted summary of the event.' })
      .exactOptional(),
    ip: z
      .string()
      .nullable()
      .meta({
        description:
          'The IP address of the user that created the event. Only available in Enterprise.',
        examples: ['192.168.1.1'],
      })
      .exactOptional(),
    groupType: z
      .string()
      .meta({
        description: 'The type of transaction group this event belongs to, if applicable.',
        examples: ['change-request'],
      })
      .exactOptional(),
    groupId: z
      .string()
      .meta({
        description:
          'The unique identifier for the transaction group this event belongs to, if applicable.',
        examples: ['01HQVX5K8P9EXAMPLE123456'],
      })
      .exactOptional(),
  })
  .meta({ description: 'An event describing something happening in the system' })

export type EventSchema = z.infer<typeof EventSchemaSchema>

export const EventSearchResponseSchemaSchema = z
  .strictObject({
    events: z.array(EventSchemaSchema).meta({ description: 'The list of events' }),
    total: z
      .int()
      .min(0)
      .meta({ description: 'The total count of events', examples: [842] }),
  })
  .meta({ description: 'A list of events that have been registered by the system' })

export type EventSearchResponseSchema = z.infer<typeof EventSearchResponseSchemaSchema>

export const EventsSchemaSchema = z
  .strictObject({
    version: z
      .literal(1)
      .meta({
        description:
          'The api version of this response. A natural increasing number. Only increases if format changes',
        examples: [1],
      }),
    events: z.array(EventSchemaSchema).meta({ description: 'The list of events' }),
    totalEvents: z
      .int()
      .min(0)
      .meta({ description: 'The total count of events', examples: [842] })
      .exactOptional(),
  })
  .meta({ description: 'A list of events that has happened in the system' })

export type EventsSchema = z.infer<typeof EventsSchemaSchema>

export const ExportQuerySchemaSchema = z
  .union([
    z.object({
      environment: z
        .string()
        .meta({ description: 'The environment to export from', examples: ['development'] }),
      downloadFile: z
        .boolean()
        .meta({ description: 'Whether to return a downloadable file', examples: [true] })
        .exactOptional(),
      features: z
        .array(z.string().min(1))
        .meta({
          description:
            'Selects features to export by name. If the list is empty all features are returned.',
          examples: [['MyAwesomeFeature']],
        }),
    }),
    z.object({
      environment: z
        .string()
        .meta({ description: 'The environment to export from', examples: ['development'] }),
      downloadFile: z
        .boolean()
        .meta({ description: 'Whether to return a downloadable file', examples: [true] })
        .exactOptional(),
      tag: z
        .string()
        .meta({ description: 'Selects features to export by tag.', examples: ['release'] }),
    }),
    z.object({
      environment: z
        .string()
        .meta({ description: 'The environment to export from', examples: ['development'] }),
      downloadFile: z
        .boolean()
        .meta({ description: 'Whether to return a downloadable file', examples: [true] })
        .exactOptional(),
      project: z
        .string()
        .meta({
          description:
            'Selects project to export the features from. Used when no tags or features are provided.',
          examples: ['my-project'],
        }),
    }),
  ])
  .meta({
    description: 'Available query parameters for  the deprecated export/import functionality.',
  })

export type ExportQuerySchema = z.infer<typeof ExportQuerySchemaSchema>

export const ReleasePlanMilestoneStrategySchemaSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description: "The milestone strategy's ID. Milestone strategy IDs are ulids.",
        examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      }),
    milestoneId: z
      .string()
      .meta({
        description: 'The ID of the milestone that this strategy belongs to.',
        examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
      }),
    sortOrder: z
      .number()
      .meta({ description: 'The order of the strategy in the list', examples: [9999] }),
    title: z
      .string()
      .nullable()
      .meta({
        description: 'A descriptive title for the strategy',
        examples: ['Gradual Rollout 25-Prod'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the strategy type', examples: ['flexibleRollout'] }),
    strategyName: z
      .string()
      .meta({
        description: 'The name of the strategy type',
        examples: ['flexibleRollout'],
        deprecated: true,
      }),
    parameters: ParametersSchemaSchema.meta({
      description: 'An object containing the parameters for the strategy',
      examples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
    }).exactOptional(),
    constraints: z
      .array(ConstraintSchemaSchema)
      .meta({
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
      })
      .exactOptional(),
    variants: z
      .array(CreateStrategyVariantSchemaSchema)
      .meta({ description: 'Strategy level variants' })
      .exactOptional(),
    segments: z
      .array(z.number())
      .meta({ description: 'Ids of segments to use for this strategy', examples: [[1, 2]] })
      .exactOptional(),
    disabled: z
      .boolean()
      .nullable()
      .meta({
        description:
          'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ description: 'Schema representing the creation of a release plan milestone strategy.' })

export type ReleasePlanMilestoneStrategySchema = z.infer<
  typeof ReleasePlanMilestoneStrategySchemaSchema
>

export const ReleasePlanMilestoneSchemaSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description: "The milestone's ID. Milestone IDs are ulids.",
        examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the milestone.', examples: ['My milestone'] }),
    sortOrder: z
      .int()
      .meta({ description: 'The order of the milestone in the release plan.', examples: [1] }),
    releasePlanDefinitionId: z
      .string()
      .meta({
        description: 'The ID of the release plan/template that this milestone belongs to.',
        examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time when the milestone was started.',
        examples: ['2024-01-01T00:00:00.000Z'],
      })
      .exactOptional(),
    transitionCondition: z
      .object({})
      .nullable()
      .meta({ description: 'The condition configuration for the transition.' })
      .exactOptional(),
    progressionExecutedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time when the milestone progression was executed.',
        examples: ['2024-01-01T00:00:00.000Z'],
      })
      .exactOptional(),
    pausedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time when the milestone was paused.',
        examples: ['2024-01-01T00:00:00.000Z'],
      })
      .exactOptional(),
    strategies: z
      .array(ReleasePlanMilestoneStrategySchemaSchema)
      .meta({ description: 'A list of strategies that are attached to this milestone.' })
      .exactOptional(),
  })
  .meta({ description: 'Schema representing the creation of a release plan milestone.' })

export type ReleasePlanMilestoneSchema = z.infer<typeof ReleasePlanMilestoneSchemaSchema>

export const SafeguardTriggerConditionSchemaSchema = z
  .strictObject({
    operator: z
      .enum(['>', '<'])
      .meta({ description: 'The comparison operator for the threshold check.', examples: ['>'] }),
    threshold: z
      .number()
      .meta({ description: 'The threshold value to compare against.', examples: [100] }),
  })
  .meta({ description: 'The condition that triggers the safeguard.' })

export type SafeguardTriggerConditionSchema = z.infer<typeof SafeguardTriggerConditionSchemaSchema>

export const ReleasePlanSafeguardSchemaSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description: 'The unique ULID identifier for this safeguard',
        examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
      }),
    action: z
      .strictObject({
        type: z
          .string()
          .meta({
            description: 'The type of action to perform.',
            examples: ['pauseReleasePlanProgressions'],
          }),
        id: z
          .string()
          .meta({
            description: 'The ID of the release plan this safeguard applies to.',
            examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
          }),
      })
      .meta({ description: 'The action to take when the safeguard is triggered.' }),
    triggerCondition: SafeguardTriggerConditionSchemaSchema.meta({
      description: 'The condition that triggers the safeguard.',
    }),
    impactMetric: z
      .strictObject({
        id: z
          .string()
          .meta({
            description: 'The unique identifier for this impact metric',
            examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
          }),
        metricName: z
          .string()
          .meta({
            description:
              'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
            examples: ['unleash_counter_feature_toggle_usage_total'],
          }),
        timeRange: z
          .enum(['hour', 'day', 'week', 'month'])
          .meta({ description: 'The time range for the metric data.', examples: ['day'] }),
        aggregationMode: z
          .enum(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50'])
          .meta({ description: 'The aggregation mode for the metric data.', examples: ['rps'] }),
        labelSelectors: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description: 'The selected labels and their values for filtering the metric data.',
            examples: [{ environment: ['development'], project: ['default'] }],
          }),
        source: z
          .enum(['internal', 'external'])
          .meta({
            description:
              'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
            examples: ['internal'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The metric configuration used to evaluate the safeguard condition.' }),
  })
  .meta({ description: 'A safeguard configuration for a release plan.' })

export type ReleasePlanSafeguardSchema = z.infer<typeof ReleasePlanSafeguardSchemaSchema>

export const ReleasePlanSchemaSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description: "The release plan/template's ID. Release template IDs are ulids.",
        examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
      }),
    discriminator: z
      .literal('plan')
      .meta({
        description: 'A field to distinguish between release plans and release templates.',
        examples: ['plan'],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the release template.', examples: ['My release plan'] }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A description of the release template.',
        examples: ['This is my release plan'],
      })
      .exactOptional(),
    featureName: z
      .string()
      .meta({
        description: 'The name of the feature that uses this release plan.',
        examples: ['my-feature'],
      }),
    environment: z
      .string()
      .meta({
        description: 'The environment that this release plan is for.',
        examples: ['production'],
      }),
    createdByUserId: z
      .number()
      .meta({
        description: 'Release template: The ID of the user who created this template.',
        examples: [53],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time that the release template was created.',
        examples: ['2022-01-01T00:00:00Z'],
      }),
    activeMilestoneId: z
      .string()
      .nullable()
      .meta({
        description: 'The ID of the currently active milestone in this release plan.',
        examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
      })
      .exactOptional(),
    milestones: z
      .array(ReleasePlanMilestoneSchemaSchema)
      .meta({ description: 'A list of the milestones in this release template.' }),
    releasePlanTemplateId: z
      .string()
      .meta({
        description: 'The ID of the release plan template that this release plan is based on.',
        examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
      }),
    safeguards: z
      .array(ReleasePlanSafeguardSchemaSchema)
      .meta({ description: 'An array of safeguards configured for this release plan.' })
      .exactOptional(),
  })
  .meta({ description: 'Schema representing the creation of a release plan.' })

export type ReleasePlanSchema = z.infer<typeof ReleasePlanSchemaSchema>

export const FeatureEnvironmentSafeguardSchemaSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description: 'The unique ULID identifier for this safeguard',
        examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
      }),
    action: z
      .strictObject({
        type: z
          .string()
          .meta({
            description: 'The type of action to perform.',
            examples: ['disableFeatureEnvironment'],
          }),
        featureName: z
          .string()
          .meta({ description: 'The feature flag name this safeguard applies to.' }),
        environment: z.string().meta({ description: 'The environment this safeguard applies to.' }),
        project: z.string().meta({ description: 'The project this safeguard applies to.' }),
      })
      .meta({ description: 'Disable a feature in an environment when triggered.' }),
    triggerCondition: SafeguardTriggerConditionSchemaSchema.meta({
      description: 'The condition that triggers the safeguard.',
    }),
    impactMetric: z
      .strictObject({
        id: z
          .string()
          .meta({
            description: 'The unique identifier for this impact metric',
            examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
          }),
        metricName: z
          .string()
          .meta({
            description:
              'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
            examples: ['unleash_counter_feature_toggle_usage_total'],
          }),
        timeRange: z
          .enum(['hour', 'day', 'week', 'month'])
          .meta({ description: 'The time range for the metric data.', examples: ['day'] }),
        aggregationMode: z
          .enum(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50'])
          .meta({ description: 'The aggregation mode for the metric data.', examples: ['rps'] }),
        labelSelectors: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description: 'The selected labels and their values for filtering the metric data.',
            examples: [{ environment: ['development'], project: ['default'] }],
          }),
        source: z
          .enum(['internal', 'external'])
          .meta({
            description:
              'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
            examples: ['internal'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The metric configuration used to evaluate the safeguard condition.' }),
  })
  .meta({ description: 'A safeguard configuration for a feature environment.' })

export type FeatureEnvironmentSafeguardSchema = z.infer<
  typeof FeatureEnvironmentSafeguardSchemaSchema
>

export const FeatureEnvironmentSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: 'The name of the environment', examples: ['my-dev-env'] }),
    featureName: z
      .string()
      .meta({ description: 'The name of the feature', examples: ['disable-comments'] })
      .exactOptional(),
    environment: z
      .string()
      .meta({ description: 'The name of the environment', examples: ['development'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of the environment', examples: ['development'] })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description: '`true` if the feature is enabled for the environment, otherwise `false`.',
        examples: [true],
      }),
    sortOrder: z
      .number()
      .meta({
        description: 'The sort order of the feature environment in the feature environments list',
        examples: [3],
      })
      .exactOptional(),
    variantCount: z
      .number()
      .meta({ description: 'The number of defined variants' })
      .exactOptional(),
    strategies: z
      .array(FeatureStrategySchemaSchema)
      .meta({ description: 'A list of activation strategies for the feature environment' })
      .exactOptional(),
    variants: z
      .array(VariantSchemaSchema)
      .meta({ description: 'A list of variants for the feature environment' })
      .exactOptional(),
    changeRequestIds: z
      .array(z.number())
      .meta({
        description:
          'Experimental. A list of change request identifiers for actionable change requests that are not Cancelled, Rejected or Approved.',
      })
      .exactOptional(),
    milestoneName: z
      .string()
      .meta({
        description: 'Experimental: The name of the currently active release plan milestone',
        examples: ['Phase One'],
      })
      .exactOptional(),
    milestoneOrder: z
      .number()
      .meta({
        description:
          'Experimental: The zero-indexed order of currently active milestone in the list of all release plan milestones',
        examples: [0],
      })
      .exactOptional(),
    totalMilestones: z
      .number()
      .meta({
        description:
          'Experimental: The total number of milestones in the feature environment release plan',
        examples: [0],
      })
      .exactOptional(),
    lastSeenAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date when metrics where last collected for the feature environment',
        examples: ['2023-01-28T16:21:39.975Z'],
      })
      .exactOptional(),
    hasStrategies: z
      .boolean()
      .meta({ description: 'Whether the feature has any strategies defined.' })
      .exactOptional(),
    hasEnabledStrategies: z
      .boolean()
      .meta({ description: 'Whether the feature has any enabled strategies defined.' })
      .exactOptional(),
    releasePlans: z
      .array(ReleasePlanSchemaSchema)
      .meta({ description: 'Release plans for this feature environment' })
      .exactOptional(),
    safeguards: z
      .array(FeatureEnvironmentSafeguardSchemaSchema)
      .meta({ description: 'Safeguards for this feature environment' })
      .exactOptional(),
    yes: z
      .int()
      .min(0)
      .meta({
        description: 'How many times the feature evaluated to true (enabled)',
        examples: [974],
      })
      .exactOptional(),
    no: z
      .int()
      .min(0)
      .meta({
        description: 'How many times the feature evaluated to false (disabled)',
        examples: [50],
      })
      .exactOptional(),
  })
  .meta({ description: 'A detailed description of the feature environment' })

export type FeatureEnvironmentSchema = z.infer<typeof FeatureEnvironmentSchemaSchema>

export const FeatureSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: 'Unique feature name', examples: ['disable-comments'] }),
    type: z
      .string()
      .meta({
        description:
          'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
        examples: ['kill-switch'],
      })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'Detailed description of the feature',
        examples: ['Controls disabling of the comments section in case of an incident'],
      })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({ description: '`true` if the feature is archived', examples: [true] })
      .exactOptional(),
    project: z
      .string()
      .meta({ description: 'Name of the project the feature belongs to', examples: ['dx-squad'] })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({
        description: '`true` if the feature is enabled, otherwise `false`.',
        examples: [true],
      })
      .exactOptional(),
    stale: z
      .boolean()
      .meta({
        description:
          '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
        examples: [false],
      })
      .exactOptional(),
    favorite: z
      .boolean()
      .meta({
        description: '`true` if the feature was favorited, otherwise `false`.',
        examples: [true],
      })
      .exactOptional(),
    impressionData: z
      .boolean()
      .meta({
        description:
          '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
        examples: [false],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date the feature was created',
        examples: ['2023-01-28T15:21:39.975Z'],
      })
      .exactOptional(),
    createdBy: z
      .strictObject({
        id: z.int().meta({ description: 'The user id', examples: [123] }),
        name: z.string().meta({ description: 'Name of the user', examples: ['User'] }),
        imageUrl: z
          .string()
          .meta({
            description: 'URL used for the user profile image',
            examples: ['https://example.com/242x200.png'],
          }),
      })
      .meta({ description: 'User who created the feature flag' })
      .exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date the feature was archived',
        examples: ['2023-01-29T15:21:39.975Z'],
      })
      .exactOptional(),
    environments: z
      .array(FeatureEnvironmentSchemaSchema)
      .meta({ description: 'The list of environments where the feature can be used' })
      .exactOptional(),
    tags: z
      .array(TagSchemaSchema)
      .nullable()
      .meta({ description: 'The list of feature tags' })
      .exactOptional(),
    children: z
      .array(z.string().meta({ examples: ['some-feature'] }))
      .meta({
        description:
          'The list of child feature names. This is an experimental field and may change.',
      })
      .exactOptional(),
    lifecycle: z
      .strictObject({
        stage: z
          .enum(['initial', 'pre-live', 'live', 'completed', 'archived'])
          .meta({ description: 'The name of the current lifecycle stage', examples: ['initial'] }),
        status: z
          .string()
          .nullable()
          .meta({
            description:
              'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
            examples: ['kept'],
          })
          .exactOptional(),
        enteredStageAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'When the feature entered this stage',
            examples: ['2023-01-28T15:21:39.975Z'],
          }),
      })
      .meta({ description: 'Current lifecycle stage of the feature' })
      .exactOptional(),
    dependencies: z
      .array(
        z.strictObject({
          feature: z
            .string()
            .meta({ description: 'The name of the parent feature', examples: ['some-feature'] }),
          enabled: z
            .boolean()
            .meta({ description: 'Whether the parent feature is enabled or not', examples: [true] })
            .exactOptional(),
          variants: z
            .array(z.string().meta({ examples: ['some-feature-blue-variant'] }))
            .meta({
              description:
                'The list of variants the parent feature should resolve to. Only valid when feature is enabled.',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'The list of parent dependencies. This is an experimental field and may change.',
      })
      .exactOptional(),
    collaborators: z
      .object({
        users: z
          .array(
            z
              .object({
                id: z.int().meta({ description: "The user's id", examples: [123] }),
                name: z
                  .string()
                  .meta({
                    description:
                      "The user's name, username, or email (prioritized in that order). If none of those are present, this property will be set to the string `unknown`",
                    examples: ['User'],
                  }),
                imageUrl: z
                  .string()
                  .meta({
                    description: "The URL to the user's profile image",
                    examples: ['https://example.com/242x200.png'],
                  }),
              })
              .meta({ description: 'A simple representation of a user.' }),
          )
          .meta({
            description:
              'Users who have made any changes to this feature flags. The list is sorted in reverse chronological order (most recent changes first)',
          }),
      })
      .meta({
        description: 'Information related to users who have made changes to this feature flage.',
      })
      .exactOptional(),
    links: z
      .array(
        z.strictObject({
          id: z
            .string()
            .meta({ description: 'The id of the link', examples: ['01JTJNCJ5XVP2KPJFA03YRBZCA'] }),
          url: z
            .string()
            .meta({
              description: 'The URL the feature is linked to',
              examples: ['https://github.com/search?q=cleanupReminder&type=code'],
            }),
          title: z
            .string()
            .nullable()
            .meta({ description: 'The description of the link', examples: ['Github cleanup'] })
            .exactOptional(),
          feature: z
            .string()
            .meta({
              description: 'The name of the feature this link belongs to',
              examples: ['disable-comments'],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The list of links. This is an experimental field and may change.' })
      .exactOptional(),
    payloadSchema: z
      .any()
      .meta({
        description:
          'The JSON Schema document, draft 2020-12, that describes the variant payloads of the flag. Absent when the flag has none. Only present on Unleash Enterprise. This is an experimental field and may change.',
      })
      .exactOptional(),
    lifetimeDays: z
      .int()
      .min(0)
      .meta({
        description:
          'The lifetime of this flag in days. If the value is `0`, the flag is expected to be permanent. Absent when the flag uses the lifetime of its feature type. This is an experimental field and may change.',
        examples: [40],
      })
      .exactOptional(),
    expectedLifetimeEndsAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date the flag is expected to reach the end of its lifetime. `null` if the flag is permanent. This is an experimental field and may change.',
        examples: ['2026-11-16T14:34:12.123Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A feature flag definition' })

export type FeatureSchema = z.infer<typeof FeatureSchemaSchema>

export const FeatureTagSchemaSchema = z
  .strictObject({
    featureName: z
      .string()
      .meta({
        description: 'The name of the feature this tag is applied to',
        examples: ['my-feature'],
      }),
    tagType: z
      .string()
      .meta({
        description:
          'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
        examples: ['simple'],
      })
      .exactOptional(),
    tagValue: z.string().meta({ description: 'The value of the tag', examples: ['my-tag'] }),
    createdByUserId: z
      .number()
      .nullable()
      .meta({ description: 'The id of the user who created this tag', examples: [1] })
      .exactOptional(),
  })
  .meta({ description: 'Describes a tag applied to a feature' })

export type FeatureTagSchema = z.infer<typeof FeatureTagSchemaSchema>

export const FeatureDependenciesSchemaSchema = z
  .strictObject({
    feature: z
      .string()
      .meta({ description: 'The name of the child feature.', examples: ['child_feature'] }),
    dependencies: z
      .array(DependentFeatureSchemaSchema)
      .meta({ description: 'List of parent features for the child feature' }),
  })
  .meta({
    description: 'Feature dependency connection between a child feature and its dependencies',
  })

export type FeatureDependenciesSchema = z.infer<typeof FeatureDependenciesSchemaSchema>

export const LinkSchemaSchema = z
  .object({
    url: z
      .string()
      .meta({
        description: 'The URL the feature is linked to',
        examples: ['https://github.com/search?q=cleanupReminder&type=code'],
      }),
    title: z
      .string()
      .nullable()
      .meta({ description: 'The description of the link', examples: ['Github cleanup'] })
      .exactOptional(),
  })
  .meta({ description: 'The link to any URL related to the feature' })

export type LinkSchema = z.infer<typeof LinkSchemaSchema>

export const FeatureLinksSchemaSchema = z
  .strictObject({
    feature: z
      .string()
      .meta({ description: 'The name of the child feature.', examples: ['child_feature'] }),
    links: z.array(LinkSchemaSchema).meta({ description: 'List of feature links' }),
  })
  .meta({ description: 'A list of links for a feature' })

export type FeatureLinksSchema = z.infer<typeof FeatureLinksSchemaSchema>

export const ExportResultSchemaSchema = z
  .strictObject({
    features: z
      .array(FeatureSchemaSchema)
      .meta({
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
    featureStrategies: z
      .array(FeatureStrategySchemaSchema)
      .meta({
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
    featureEnvironments: z
      .array(FeatureEnvironmentSchemaSchema)
      .meta({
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
      })
      .exactOptional(),
    contextFields: z
      .array(ContextFieldSchemaSchema)
      .meta({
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
      })
      .exactOptional(),
    featureTags: z
      .array(FeatureTagSchemaSchema)
      .meta({
        description:
          'A list of all the tags that have been applied to any of the features in the `features` list.',
        examples: [[{ featureName: 'my-feature', tagType: 'simple', tagValue: 'user-facing' }]],
      })
      .exactOptional(),
    segments: z
      .array(z.strictObject({ id: z.number(), name: z.string() }))
      .meta({
        description:
          'A list of all the segments that are used by the strategies in the `featureStrategies` list.',
        examples: [[{ id: 1, name: 'new-segment-name' }]],
      })
      .exactOptional(),
    tagTypes: z
      .array(TagTypeSchemaSchema)
      .meta({
        description: 'A list of all of the tag types that are used in the `featureTags` list.',
        examples: [
          [{ name: 'simple', description: 'Used to simplify filtering of features', icon: '#' }],
        ],
      }),
    dependencies: z
      .array(FeatureDependenciesSchemaSchema)
      .meta({ description: 'A list of all the dependencies for features in `features` list.' })
      .exactOptional(),
    links: z
      .array(FeatureLinksSchemaSchema)
      .meta({ description: 'A list of links for features in `features` list.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The result of the export operation, providing you with the feature flag definitions, strategy definitions and the rest of the elements relevant to the features (tags, environments etc.)',
  })

export type ExportResultSchema = z.infer<typeof ExportResultSchemaSchema>

export const FeatureEnvironmentMetricsSchemaSchema = z
  .strictObject({
    featureName: z
      .string()
      .meta({ description: 'The name of the feature', examples: ['my.special.feature'] })
      .exactOptional(),
    appName: z
      .string()
      .meta({
        description: 'The name of the application the SDK is being used in',
        examples: ['accounting'],
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({
        description: 'Which environment the SDK is being used in',
        examples: ['development'],
      }),
    timestamp: DateSchemaSchema.meta({
      description:
        'The start of the time window these metrics are valid for. The window is usually 1 hour wide',
      examples: ['1926-05-08T12:00:00.000Z'],
    }),
    yes: z
      .int()
      .min(0)
      .meta({ description: 'How many times the toggle evaluated to true', examples: [974] }),
    no: z
      .int()
      .min(0)
      .meta({ description: 'How many times the toggle evaluated to false', examples: [50] }),
    variants: z
      .record(z.string(), z.int().min(0))
      .meta({
        description: 'How many times each variant was returned',
        examples: [{ variantA: 15, variantB: 25, variantC: 5 }],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'How many times `feautreName` was evaluated to `true` (yes) and `false` (no) for `appName` in `environmnet`',
  })

export type FeatureEnvironmentMetricsSchema = z.infer<typeof FeatureEnvironmentMetricsSchemaSchema>

export const FeatureEnvironmentTotalUsageSchemaSchema = z
  .strictObject({
    environment: z
      .string()
      .meta({
        description: 'The environment the metrics were recorded in',
        examples: ['development'],
      }),
    yes: z
      .int()
      .min(0)
      .meta({ description: 'How many times the flag evaluated to true', examples: [974] }),
    no: z
      .int()
      .min(0)
      .meta({ description: 'How many times the flag evaluated to false', examples: [50] }),
  })
  .meta({
    description:
      'How many times the feature flag was evaluated to `true` (yes) and `false` (no) in an environment, accumulated over the metrics retention period',
  })

export type FeatureEnvironmentTotalUsageSchema = z.infer<
  typeof FeatureEnvironmentTotalUsageSchemaSchema
>

export const FeatureEventsSchemaSchema = z
  .strictObject({
    version: z
      .literal(1)
      .meta({ description: 'An API versioning number', examples: [1] })
      .exactOptional(),
    toggleName: z
      .string()
      .meta({
        description: 'The name of the feature flag these events relate to',
        examples: ['my.first.feature.flag'],
      })
      .exactOptional(),
    events: z.array(EventSchemaSchema).meta({ description: 'The list of events' }),
    totalEvents: z
      .int()
      .min(0)
      .meta({ description: 'How many events are there for this feature flag', examples: [13] })
      .exactOptional(),
  })
  .meta({ description: 'One or more events happening to a specific feature flag' })

export type FeatureEventsSchema = z.infer<typeof FeatureEventsSchemaSchema>

export const FeatureLifecycleCompletedSchemaSchema = z
  .strictObject({
    status: z
      .enum(['kept', 'discarded'])
      .meta({
        description: 'The status of the feature after it has been marked as completed',
        examples: ['kept'],
      }),
    statusValue: z
      .string()
      .meta({
        description: 'The metadata value passed in together with status',
        examples: ['variant1'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A feature that has been marked as completed' })

export type FeatureLifecycleCompletedSchema = z.infer<typeof FeatureLifecycleCompletedSchemaSchema>

export const FeatureLifecycleCountSchemaSchema = z
  .strictObject({
    initial: z
      .number()
      .meta({ description: 'Number of features in the initial stage', examples: [1] }),
    preLive: z
      .number()
      .meta({ description: 'Number of features in the pre-live stage', examples: [1] }),
    live: z.number().meta({ description: 'Number of features in the live stage', examples: [1] }),
    completed: z
      .number()
      .meta({ description: 'Number of features in the completed stage', examples: [1] }),
    archived: z
      .number()
      .meta({ description: 'Number of features in the archived stage', examples: [1] }),
  })
  .meta({ description: 'A number features in each of the lifecycle stages' })

export type FeatureLifecycleCountSchema = z.infer<typeof FeatureLifecycleCountSchemaSchema>

export const FeatureLifecycleSchemaSchema = z
  .array(
    z
      .strictObject({
        stage: z
          .enum(['initial', 'pre-live', 'live', 'completed', 'archived'])
          .meta({
            description: 'The name of the lifecycle stage that got recorded for a given feature',
            examples: ['initial'],
          }),
        status: z
          .string()
          .meta({
            description:
              'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
            examples: ['kept'],
          })
          .exactOptional(),
        enteredStageAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date when the feature entered a given stage',
            examples: ['2023-01-28T16:21:39.975Z'],
          }),
      })
      .meta({ description: 'The lifecycle stage of the feature' }),
  )
  .meta({ description: 'A list of lifecycle stages for a given feature' })

export type FeatureLifecycleSchema = z.infer<typeof FeatureLifecycleSchemaSchema>

export const FeatureMetricsSchemaSchema = z
  .strictObject({
    version: z.int().min(1).meta({ description: 'The version of this schema' }),
    maturity: z
      .string()
      .meta({
        description: 'The maturity level of this API (alpha, beta, stable, deprecated)',
        examples: ['stable'],
      }),
    data: z
      .array(FeatureEnvironmentMetricsSchemaSchema)
      .meta({ description: 'Metrics gathered per environment' }),
  })
  .meta({ description: 'A batch of feature metrics' })

export type FeatureMetricsSchema = z.infer<typeof FeatureMetricsSchemaSchema>

export const FeatureSearchEnvironmentSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: 'The name of the environment', examples: ['my-dev-env'] }),
    featureName: z
      .string()
      .meta({ description: 'The name of the feature', examples: ['disable-comments'] })
      .exactOptional(),
    environment: z
      .string()
      .meta({ description: 'The name of the environment', examples: ['development'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of the environment', examples: ['development'] }),
    enabled: z
      .boolean()
      .meta({
        description: '`true` if the feature is enabled for the environment, otherwise `false`.',
        examples: [true],
      }),
    sortOrder: z
      .number()
      .meta({
        description: 'The sort order of the feature environment in the feature environments list',
        examples: [3],
      })
      .exactOptional(),
    variantCount: z
      .number()
      .meta({ description: 'The number of defined variants' })
      .exactOptional(),
    strategies: z
      .array(FeatureStrategySchemaSchema)
      .meta({ description: 'A list of activation strategies for the feature environment' })
      .exactOptional(),
    variants: z
      .array(VariantSchemaSchema)
      .meta({ description: 'A list of variants for the feature environment' })
      .exactOptional(),
    changeRequestIds: z
      .array(z.number())
      .meta({
        description:
          'Experimental. A list of change request identifiers for actionable change requests that are not Cancelled, Rejected or Approved.',
      })
      .exactOptional(),
    milestoneName: z
      .string()
      .meta({
        description: 'Experimental: The name of the currently active release plan milestone',
        examples: ['Phase One'],
      })
      .exactOptional(),
    milestoneOrder: z
      .number()
      .meta({
        description:
          'Experimental: The zero-indexed order of currently active milestone in the list of all release plan milestones',
        examples: [0],
      })
      .exactOptional(),
    totalMilestones: z
      .number()
      .meta({
        description:
          'Experimental: The total number of milestones in the feature environment release plan',
        examples: [0],
      })
      .exactOptional(),
    lastSeenAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date when metrics where last collected for the feature environment',
        examples: ['2023-01-28T16:21:39.975Z'],
      })
      .exactOptional(),
    hasStrategies: z
      .boolean()
      .meta({ description: 'Whether the feature has any strategies defined.' })
      .exactOptional(),
    hasEnabledStrategies: z
      .boolean()
      .meta({ description: 'Whether the feature has any enabled strategies defined.' })
      .exactOptional(),
    releasePlans: z
      .array(ReleasePlanSchemaSchema)
      .meta({ description: 'Release plans for this feature environment' })
      .exactOptional(),
    safeguards: z
      .array(FeatureEnvironmentSafeguardSchemaSchema)
      .meta({ description: 'Safeguards for this feature environment' })
      .exactOptional(),
    yes: z
      .int()
      .min(0)
      .meta({
        description: 'How many times the toggle evaluated to true in last hour bucket',
        examples: [974],
      })
      .exactOptional(),
    no: z
      .int()
      .min(0)
      .meta({
        description: 'How many times the toggle evaluated to false in last hour bucket',
        examples: [50],
      })
      .exactOptional(),
  })
  .meta({ description: 'A detailed description of the feature environment' })

export type FeatureSearchEnvironmentSchema = z.infer<typeof FeatureSearchEnvironmentSchemaSchema>

export const FeatureSearchResponseSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: 'Unique feature name', examples: ['disable-comments'] }),
    type: z
      .string()
      .meta({
        description:
          'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
        examples: ['kill-switch'],
      }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'Detailed description of the feature',
        examples: ['Controls disabling of the comments section in case of an incident'],
      }),
    dependencyType: z
      .enum(['parent', 'child'])
      .nullable()
      .meta({
        description:
          "The type of dependency. 'parent' means that the feature is a parent feature, 'child' means that the feature is a child feature.",
        examples: ['parent'],
      }),
    project: z
      .string()
      .meta({ description: 'Name of the project the feature belongs to', examples: ['dx-squad'] }),
    stale: z
      .boolean()
      .meta({
        description:
          '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
        examples: [false],
      }),
    favorite: z
      .boolean()
      .meta({
        description: '`true` if the feature was favorited, otherwise `false`.',
        examples: [true],
      }),
    impressionData: z
      .boolean()
      .meta({
        description:
          '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
        examples: [false],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date the feature was created',
        examples: ['2023-01-28T15:21:39.975Z'],
      }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date the feature was archived',
        examples: ['2023-01-29T15:21:39.975Z'],
      }),
    environments: z
      .array(FeatureSearchEnvironmentSchemaSchema)
      .meta({ description: 'The list of environments where the feature can be used' }),
    segments: z
      .array(z.string())
      .meta({
        description: 'The list of segments the feature is enabled for.',
        examples: [['pro-users', 'main-segment']],
      }),
    tags: z
      .array(TagSchemaSchema)
      .nullable()
      .meta({ description: 'The list of feature tags' })
      .exactOptional(),
    lifecycle: z
      .strictObject({
        stage: z
          .enum(['initial', 'pre-live', 'live', 'completed', 'archived'])
          .meta({ description: 'The name of the current lifecycle stage', examples: ['initial'] }),
        status: z
          .string()
          .nullable()
          .meta({
            description:
              'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
            examples: ['kept'],
          })
          .exactOptional(),
        enteredStageAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'When the feature entered this stage',
            examples: ['2023-01-28T15:21:39.975Z'],
          }),
      })
      .meta({ description: 'Current lifecycle stage of the feature' })
      .exactOptional(),
    createdBy: z
      .strictObject({
        id: z.int().meta({ description: 'The user id', examples: [123] }),
        name: z.string().meta({ description: 'Name of the user', examples: ['User'] }),
        imageUrl: z
          .string()
          .meta({
            description: 'URL used for the user profile image',
            examples: ['https://example.com/242x200.png'],
          }),
      })
      .meta({ description: 'User who created the feature flag' }),
  })
  .meta({ description: 'A feature flag definition' })

export type FeatureSearchResponseSchema = z.infer<typeof FeatureSearchResponseSchemaSchema>

export const FeatureStrategySegmentSchemaSchema = z
  .strictObject({
    segmentId: z.int().meta({ description: 'The ID of the segment', examples: [2] }),
    featureStrategyId: z
      .string()
      .meta({
        description: 'The ID of the strategy',
        examples: ['e2caa08f-30c4-4aa3-b955-54ca9e93dc13'],
      }),
  })
  .meta({ description: 'An object containing a segment identifier and a strategy identifier.' })

export type FeatureStrategySegmentSchema = z.infer<typeof FeatureStrategySegmentSchemaSchema>

export const FeatureTypeCountSchemaSchema = z
  .strictObject({
    type: z
      .string()
      .meta({
        description:
          'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
        examples: ['kill-switch'],
      }),
    count: z.number().meta({ description: 'Number of feature flags of this type', examples: [1] }),
  })
  .meta({ description: 'A count of feature flags of a specific type' })

export type FeatureTypeCountSchema = z.infer<typeof FeatureTypeCountSchemaSchema>

export const FeatureTypeSchemaSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description: 'The identifier of this feature flag type.',
        examples: ['kill-switch'],
      }),
    name: z
      .string()
      .meta({
        description: 'The display name of this feature flag type.',
        examples: ['Kill switch'],
      }),
    description: z
      .string()
      .meta({
        description: 'A description of what this feature flag type is intended to be used for.',
        examples: [
          'Kill switch feature flags are used to quickly turn on or off critical functionality in your system.',
        ],
      }),
    lifetimeDays: z
      .int()
      .min(0)
      .nullable()
      .meta({
        description:
          'How many days it takes before a feature flag of this type is flagged as [potentially stale](https://docs.getunleash.io/concepts/technical-debt#stale-and-potentially-stale-toggles) by Unleash. If this value is `null`, Unleash will never mark it as potentially stale.',
        examples: [40],
      }),
  })
  .meta({
    description:
      'A [feature flag type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types).',
  })

export type FeatureTypeSchema = z.infer<typeof FeatureTypeSchemaSchema>

export const FeatureTypesSchemaSchema = z
  .strictObject({
    version: z
      .literal(1)
      .meta({
        description:
          'The schema version used to describe the feature flag types listed in the `types` property.',
        examples: [1],
      }),
    types: z.array(FeatureTypeSchemaSchema).meta({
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
  })
  .meta({
    description:
      'A list of [feature flag types](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types) and the schema version used to represent those feature types.',
  })

export type FeatureTypesSchema = z.infer<typeof FeatureTypesSchemaSchema>

export const FeatureUsageSchemaSchema = z
  .strictObject({
    version: z.int().min(1).meta({ description: 'The version of this schema' }),
    maturity: z
      .string()
      .meta({
        description: 'The maturity level of this API (alpha, beta, stable, deprecated)',
        examples: ['stable'],
      }),
    featureName: z
      .string()
      .meta({ description: 'The name of the feature', examples: ['my.special.feature'] }),
    lastHourUsage: z
      .array(FeatureEnvironmentMetricsSchemaSchema)
      .meta({
        description:
          'Last hour statistics. Accumulated per feature per environment. Contains counts for evaluations to true (yes) and to false (no)',
      }),
    totalUsage: z
      .array(FeatureEnvironmentTotalUsageSchemaSchema)
      .meta({
        description:
          'Total usage per environment, accumulated over the metrics retention period and sorted by environment name.',
      })
      .exactOptional(),
    seenApplications: z
      .array(z.string())
      .meta({
        description: 'A list of applications seen using this feature',
        examples: [['accounting', 'billing', 'booking']],
      }),
  })
  .meta({
    description:
      'How many applications have seen this feature flag, as well as how this feature was evaluated the last hour',
  })

export type FeatureUsageSchema = z.infer<typeof FeatureUsageSchemaSchema>

export const FeatureVariantsSchemaSchema = z
  .strictObject({
    version: z
      .int()
      .meta({ description: 'The version of the feature variants schema.', examples: [1] }),
    variants: z
      .array(VariantSchemaSchema)
      .meta({ description: 'All variants defined for a specific feature flag.' }),
  })
  .meta({ description: 'A versioned collection of feature flag variants.' })

export type FeatureVariantsSchema = z.infer<typeof FeatureVariantsSchemaSchema>

export const FeedbackCreateSchemaSchema = z
  .object({
    neverShow: z
      .boolean()
      .meta({
        description:
          '`true` if the user has asked never to see this feedback questionnaire again. Defaults to `false`.',
        examples: [false],
      })
      .exactOptional(),
    feedbackId: z
      .string()
      .meta({ description: 'The name of the feedback session', examples: ['pnps'] }),
  })
  .meta({ description: 'User feedback information to be created.' })

export type FeedbackCreateSchema = z.infer<typeof FeedbackCreateSchemaSchema>

export const FeedbackResponseSchemaSchema = z
  .strictObject({
    userId: z
      .int()
      .meta({ description: 'The ID of the user that gave the feedback.', examples: [2] })
      .exactOptional(),
    neverShow: z
      .boolean()
      .meta({
        description: '`true` if the user has asked never to see this feedback questionnaire again.',
        examples: [false],
      })
      .exactOptional(),
    given: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When this feedback was given', examples: ['2023-07-06T08:29:21.282Z'] })
      .exactOptional(),
    feedbackId: z
      .string()
      .meta({ description: 'The name of the feedback session', examples: ['pnps'] })
      .exactOptional(),
  })
  .meta({ description: 'User feedback information about a particular feedback item.' })

export type FeedbackResponseSchema = z.infer<typeof FeedbackResponseSchemaSchema>

export const FeedbackUpdateSchemaSchema = z
  .object({
    userId: z
      .int()
      .meta({ description: 'The ID of the user that gave the feedback.', examples: [2] })
      .exactOptional(),
    neverShow: z
      .boolean()
      .meta({
        description: '`true` if the user has asked never to see this feedback questionnaire again.',
        examples: [false],
      })
      .exactOptional(),
    given: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When this feedback was given', examples: ['2023-07-06T08:29:21.282Z'] })
      .exactOptional(),
  })
  .meta({ description: 'User feedback information to be updated.' })

export type FeedbackUpdateSchema = z.infer<typeof FeedbackUpdateSchemaSchema>

export const FlagCreatorsSchemaSchema = z
  .object({
    total: z
      .int()
      .meta({
        description: 'The total number of flag creators matching the search and access filters.',
        examples: [50],
      }),
    flagCreators: z
      .array(
        z.strictObject({
          id: z.int().meta({ description: 'The user id.', examples: [50] }),
          name: z
            .string()
            .meta({
              description:
                "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
              examples: ['User'],
            }),
        }),
      )
      .meta({ description: 'The flag creators returned in the current page.' }),
  })
  .meta({
    description: 'A paginated list of users who have created flags across accessible projects.',
  })

export type FlagCreatorsSchema = z.infer<typeof FlagCreatorsSchemaSchema>

export const FrontendApiClientSchemaSchema = z
  .object({
    appName: z.string().meta({ description: 'Name of the application using Unleash' }),
    instanceId: z
      .string()
      .meta({
        description: 'Instance id for this application (typically hostname, podId or similar)',
      })
      .exactOptional(),
    sdkVersion: z
      .string()
      .meta({ description: 'Optional field that describes the sdk version (name:version)' })
      .exactOptional(),
    environment: z
      .string()
      .meta({ description: 'deprecated', examples: ['development'], deprecated: true })
      .exactOptional(),
    interval: z
      .number()
      .meta({
        description:
          'At which interval, in milliseconds, will this client be expected to send metrics',
      }),
    started: z
      .xor([z.iso.datetime({ offset: true }), z.number()])
      .meta({ description: 'When this client started. Should be reported as ISO8601 time.' }),
    strategies: z
      .array(z.string())
      .meta({ description: 'List of strategies implemented by this application' }),
  })
  .meta({ description: 'Frontend SDK client registration information' })

export type FrontendApiClientSchema = z.infer<typeof FrontendApiClientSchemaSchema>

export const FrontendApiFeatureSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: 'Unique feature name.', examples: ['disable-comments'] }),
    enabled: z.boolean().meta({ description: 'Always set to `true`.', examples: [true] }),
    impressionData: z
      .boolean()
      .meta({
        description:
          '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
        examples: [false],
      }),
    variant: z
      .strictObject({
        name: z
          .string()
          .meta({
            description: 'The variants name. Is unique for this feature flag',
            examples: ['blue_group'],
          }),
        enabled: z
          .boolean()
          .meta({ description: 'Whether the variant is enabled or not.', examples: [true] }),
        payload: z
          .strictObject({
            type: z
              .enum(['json', 'csv', 'string', 'number'])
              .meta({ description: 'The format of the payload.' }),
            value: z.string().meta({ description: 'The payload value stringified.' }),
          })
          .meta({
            description: 'Extra data configured for this variant',
            examples: [{ type: 'json', value: '{"color": "red"}' }],
          })
          .exactOptional(),
        feature_enabled: z
          .boolean()
          .meta({ description: 'Whether the feature is enabled or not.', examples: [true] })
          .exactOptional(),
        featureEnabled: z
          .boolean()
          .meta({
            description: 'Use `feature_enabled` instead.',
            examples: [true],
            deprecated: true,
          })
          .exactOptional(),
      })
      .meta({ description: 'Variant details' })
      .exactOptional(),
  })
  .meta({ description: 'Frontend API feature' })

export type FrontendApiFeatureSchema = z.infer<typeof FrontendApiFeatureSchemaSchema>

export const FrontendApiFeaturesPostSchemaSchema = z
  .looseObject({
    context: z
      .looseObject({
        appName: z
          .string()
          .min(1)
          .meta({ description: 'The name of the application.', examples: ['My cool application.'] })
          .exactOptional(),
        currentTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
            examples: ['2022-07-05T12:56:41+02:00'],
          })
          .exactOptional(),
        environment: z
          .string()
          .meta({ description: 'The environment the app is running in.', deprecated: true })
          .exactOptional(),
        properties: z
          .record(z.string(), z.string())
          .meta({
            description: 'Additional Unleash context properties',
            examples: [{ customContextField: 'this is one!', otherCustomField: '3' }],
          })
          .exactOptional(),
        remoteAddress: z
          .string()
          .meta({ description: "The app's IP address", examples: ['192.168.1.1'] })
          .exactOptional(),
        sessionId: z
          .string()
          .meta({
            description: 'An identifier for the current session',
            examples: ['b65e7b23-fec0-4814-a129-0e9861ef18fc'],
          })
          .exactOptional(),
        userId: z
          .string()
          .meta({
            description: 'An identifier for the current user',
            examples: ['username@provider.com'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The Unleash context.' })
      .exactOptional(),
  })
  .meta({ description: 'The Unleash frontend API POST request body.' })

export type FrontendApiFeaturesPostSchema = z.infer<typeof FrontendApiFeaturesPostSchemaSchema>

export const FrontendApiFeaturesSchemaSchema = z
  .strictObject({
    toggles: z
      .array(FrontendApiFeatureSchemaSchema)
      .meta({ description: 'The actual features returned to the Frontend SDK' }),
  })
  .meta({ description: 'Frontend SDK features list' })

export type FrontendApiFeaturesSchema = z.infer<typeof FrontendApiFeaturesSchemaSchema>

export const GroupItemSchemaSchema = z
  .strictObject({
    id: z
      .int()
      .meta({ description: 'The group id', examples: [1] })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the group', examples: ['DX team'] }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A custom description of the group',
        examples: ['Current members of the DX squad'],
      })
      .exactOptional(),
    mappingsSSO: z
      .array(z.string())
      .meta({
        description: 'A list of SSO groups that should map to this Unleash group',
        examples: [['SSOGroup1', 'SSOGroup2']],
      })
      .exactOptional(),
    rootRole: z
      .number()
      .nullable()
      .meta({
        description:
          'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
        examples: [1],
      })
      .exactOptional(),
    scimId: z
      .string()
      .nullable()
      .meta({
        description: 'The SCIM ID of the group, only present if managed by SCIM',
        examples: ['01HTMEXAMPLESCIMID7SWWGHN7'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A detailed information about a user group' })

export type GroupItemSchema = z.infer<typeof GroupItemSchemaSchema>

export const UserSchemaSchema = z
  .strictObject({
    id: z.int().meta({ description: 'The user id', examples: [123] }),
    name: z
      .string()
      .nullable()
      .meta({ description: 'Name of the user', examples: ['User'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Email of the user', examples: ['user@example.com'] })
      .exactOptional(),
    username: z
      .string()
      .nullable()
      .meta({ description: 'A unique username for the user', examples: ['hunter'] })
      .exactOptional(),
    imageUrl: z
      .string()
      .meta({
        description: 'URL used for the user profile image',
        examples: ['https://example.com/242x200.png'],
      })
      .exactOptional(),
    inviteLink: z
      .string()
      .meta({
        description:
          'If the user is actively inviting other users, this is the link that can be shared with other users',
        examples: ['http://localhost:4242/invite-link/some-secret'],
      })
      .exactOptional(),
    loginAttempts: z
      .int()
      .min(0)
      .meta({
        description: 'How many unsuccessful attempts at logging in has the user made',
        examples: [3],
      })
      .exactOptional(),
    emailSent: z
      .boolean()
      .meta({ description: 'Is the welcome email sent to the user or not', examples: [false] })
      .exactOptional(),
    rootRole: z
      .int()
      .min(0)
      .meta({
        description:
          'Which [root role](https://docs.getunleash.io/concepts/rbac#predefined-roles) this user is assigned',
        examples: [1],
      })
      .exactOptional(),
    seenAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The last time this user logged in',
        examples: ['2023-06-30T11:42:00.345Z'],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The user was created at this time',
        examples: ['2023-06-30T11:41:00.123Z'],
      })
      .exactOptional(),
    accountType: z
      .enum(['User', 'Service Account'])
      .meta({
        description: 'A user is either an actual User or a Service Account',
        examples: ['User'],
      })
      .exactOptional(),
    permissions: z.array(z.string()).meta({ description: 'Deprecated' }).exactOptional(),
    scimId: z
      .string()
      .nullable()
      .meta({
        description: 'The SCIM ID of the user, only present if managed by SCIM',
        examples: ['01HTMEXAMPLESCIMID7SWWGHN6'],
      })
      .exactOptional(),
    seatType: z
      .string()
      .nullable()
      .meta({ description: 'The seat type of this user', examples: ['Regular'] })
      .exactOptional(),
    companyRole: z
      .string()
      .nullable()
      .meta({ description: 'The role of the user within the company.', examples: ['Developer'] })
      .exactOptional(),
    productUpdatesEmailConsent: z
      .boolean()
      .nullable()
      .meta({
        description: 'Whether the user has consented to receive product update emails.',
        examples: [false],
      })
      .exactOptional(),
    activeSessions: z
      .int()
      .nullable()
      .meta({ description: 'Count of active browser sessions for this user', examples: [2] })
      .exactOptional(),
    deletedSessions: z
      .number()
      .meta({
        description: 'Experimental. The number of deleted browser sessions after last login',
        examples: [1],
      })
      .exactOptional(),
  })
  .meta({ description: 'An Unleash user' })

export type UserSchema = z.infer<typeof UserSchemaSchema>

export const GroupUserModelSchemaSchema = z
  .strictObject({
    joinedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date when the user joined the group',
        examples: ['2023-06-30T11:41:00.123Z'],
      })
      .exactOptional(),
    createdBy: z
      .string()
      .nullable()
      .meta({
        description: 'The username of the user who added this user to this group',
        examples: ['admin'],
      })
      .exactOptional(),
    user: UserSchemaSchema,
  })
  .meta({ description: 'Details for a single user belonging to a group' })

export type GroupUserModelSchema = z.infer<typeof GroupUserModelSchemaSchema>

export const GroupSchemaSchema = z
  .strictObject({
    id: z
      .int()
      .meta({ description: 'The group id', examples: [1] })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the group', examples: ['DX team'] }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A custom description of the group',
        examples: ['Current members of the DX squad'],
      })
      .exactOptional(),
    mappingsSSO: z
      .array(z.string())
      .meta({
        description: 'A list of SSO groups that should map to this Unleash group',
        examples: [['SSOGroup1', 'SSOGroup2']],
      })
      .exactOptional(),
    rootRole: z
      .number()
      .nullable()
      .meta({
        description:
          'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
        examples: [1],
      })
      .exactOptional(),
    createdBy: z
      .string()
      .nullable()
      .meta({ description: 'A user who created this group', examples: ['admin'] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When was this group created', examples: ['2023-06-30T11:41:00.123Z'] })
      .exactOptional(),
    users: z
      .array(GroupUserModelSchemaSchema)
      .meta({ description: 'A list of users belonging to this group' })
      .exactOptional(),
    projects: z
      .array(z.string())
      .meta({
        description: 'A list of projects where this group is used',
        examples: [['default', 'my-project']],
      })
      .exactOptional(),
    userCount: z
      .int()
      .min(0)
      .meta({ description: 'The number of users that belong to this group', examples: [1] })
      .exactOptional(),
    scimId: z
      .string()
      .nullable()
      .meta({
        description: 'The SCIM ID of the group, only present if managed by SCIM',
        examples: ['01HTMEXAMPLESCIMID7SWWGHN7'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A detailed information about a user group' })

export type GroupSchema = z.infer<typeof GroupSchemaSchema>

export const GroupWriteResponseSchemaSchema = z
  .strictObject({
    id: z
      .int()
      .meta({ description: 'The group id', examples: [1] })
      .exactOptional(),
    name: z.string().meta({ description: 'The name of the group', examples: ['DX team'] }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A custom description of the group',
        examples: ['Current members of the DX squad'],
      })
      .exactOptional(),
    mappingsSSO: z
      .array(z.string())
      .meta({
        description: 'A list of SSO groups that should map to this Unleash group',
        examples: [['SSOGroup1', 'SSOGroup2']],
      })
      .exactOptional(),
    rootRole: z
      .number()
      .nullable()
      .meta({
        description:
          'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
        examples: [1],
      })
      .exactOptional(),
    createdBy: z
      .string()
      .nullable()
      .meta({ description: 'A user who created this group', examples: ['admin'] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When was this group created', examples: ['2023-06-30T11:41:00.123Z'] })
      .exactOptional(),
    projects: z
      .array(z.string())
      .meta({
        description: 'A list of projects where this group is used',
        examples: [['default', 'my-project']],
      })
      .exactOptional(),
    userCount: z
      .int()
      .min(0)
      .meta({ description: 'The number of users that belong to this group', examples: [1] })
      .exactOptional(),
    scimId: z
      .string()
      .nullable()
      .meta({
        description: 'The SCIM ID of the group, only present if managed by SCIM',
        examples: ['01HTMEXAMPLESCIMID7SWWGHN7'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A user group returned after create or update. User membership is intentionally omitted; fetch the group resource when membership details are needed.',
  })

export type GroupWriteResponseSchema = z.infer<typeof GroupWriteResponseSchemaSchema>

export const GroupsSchemaSchema = z
  .strictObject({
    groups: z.array(GroupSchemaSchema).meta({ description: 'A list of groups' }).exactOptional(),
  })
  .meta({
    description: 'A list of [user groups](https://docs.getunleash.io/concepts/rbac#user-groups)',
  })

export type GroupsSchema = z.infer<typeof GroupsSchemaSchema>

export const HealthCheckSchemaSchema = z
  .strictObject({
    health: z
      .enum(['GOOD', 'BAD'])
      .meta({
        description:
          'The state this Unleash instance is in. GOOD if the server is up and running. It never returns BAD, if the server is unhealthy you will get an unsuccessful http response.',
        examples: ['GOOD'],
      }),
  })
  .meta({
    description:
      'Used by service orchestrators to decide whether this Unleash instance should be marked as healthy or unhealthy',
  })

export type HealthCheckSchema = z.infer<typeof HealthCheckSchemaSchema>

export const ProjectEnvironmentSchemaSchema = z
  .strictObject({
    environment: z
      .string()
      .meta({ description: 'The environment to add to the project', examples: ['development'] }),
    changeRequestsEnabled: z
      .boolean()
      .meta({
        description:
          'Whether change requests should be enabled or for this environment on the project or not',
        examples: [true],
      })
      .exactOptional(),
    defaultStrategy: CreateFeatureStrategySchemaSchema.meta({
      description: 'A default strategy to create for this environment on the project.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Add an environment to a project, optionally also sets if change requests are enabled for this environment on the project',
  })

export type ProjectEnvironmentSchema = z.infer<typeof ProjectEnvironmentSchemaSchema>

export const ProjectStatsSchemaSchema = z
  .strictObject({
    avgTimeToProdCurrentWindow: z
      .number()
      .meta({
        description:
          'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
        examples: [10],
      }),
    createdCurrentWindow: z
      .number()
      .meta({
        description: 'The number of feature flags created during the current window',
        examples: [15],
      }),
    createdPastWindow: z
      .number()
      .meta({
        description: 'The number of feature flags created during the previous window',
        examples: [15],
      }),
    archivedCurrentWindow: z
      .number()
      .meta({
        description: 'The number of feature flags that were archived during the current window',
        examples: [5],
      }),
    archivedPastWindow: z
      .number()
      .meta({
        description: 'The number of feature flags that were archived during the previous window',
        examples: [5],
      }),
    projectActivityCurrentWindow: z
      .number()
      .meta({
        description: 'The number of project events that occurred during the current window',
        examples: [100],
      }),
    projectActivityPastWindow: z
      .number()
      .meta({
        description: 'The number of project events that occurred during the previous window',
        examples: [100],
      }),
    projectMembersAddedCurrentWindow: z
      .number()
      .meta({
        description:
          'The number of members that were added to the project during the current window',
        examples: [1],
      }),
  })
  .meta({
    description:
      'Statistics for a project, including the average time to production, number of features created, the project activity and more.\n\nStats are divided into current and previous **windows**.\n- The **current window** is the past 30 days.\n- The **previous window** is the 30 days **before** the current window (from 60 to 30 days ago)',
  })

export type ProjectStatsSchema = z.infer<typeof ProjectStatsSchemaSchema>

export const HealthOverviewSchemaSchema = z
  .strictObject({
    version: z.int().meta({ description: 'The project overview version.', examples: [1] }),
    name: z.string().meta({ description: "The project's name", examples: ['enterprisegrowth'] }),
    description: z
      .string()
      .nullable()
      .meta({
        description: "The project's description",
        examples: ['The project for all things enterprisegrowth'],
      })
      .exactOptional(),
    defaultStickiness: z
      .string()
      .meta({
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        examples: ['userId'],
      }),
    mode: z
      .enum(['open', 'protected', 'private'])
      .meta({
        description:
          "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
        examples: ['open'],
      }),
    featureLimit: z
      .number()
      .nullable()
      .meta({
        description: 'A limit on the number of features allowed in the project. Null if no limit.',
        examples: [100],
      })
      .exactOptional(),
    members: z
      .int()
      .min(0)
      .meta({ description: 'The number of users/members in the project.', examples: [5] }),
    health: z
      .int()
      .meta({ description: 'Use `technicalDebt` instead.', examples: [95], deprecated: true }),
    technicalDebt: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
        examples: [25],
      }),
    environments: z
      .array(ProjectEnvironmentSchemaSchema)
      .meta({
        description:
          'An array containing the names of all the environments configured for the project.',
      }),
    features: z
      .array(FeatureSchemaSchema)
      .meta({
        description:
          'An array containing an overview of all the features of the project and their individual status',
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the project was last updated.',
        examples: ['2023-04-19T08:15:14.000Z'],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the project was last updated.',
        examples: ['2023-04-19T08:15:14.000Z'],
      })
      .exactOptional(),
    favorite: z
      .boolean()
      .meta({
        description:
          'Indicates if the project has been marked as a favorite by the current user requesting the project health overview.',
        examples: [true],
      })
      .exactOptional(),
    stats: ProjectStatsSchemaSchema.meta({ description: 'Project statistics' }).exactOptional(),
    featureNaming: CreateFeatureNamingPatternSchemaSchema.exactOptional(),
  })
  .meta({
    description:
      "An overview of a project's stats and its health as described in the documentation on [technical debt](https://docs.getunleash.io/concepts/technical-debt)",
  })

export type HealthOverviewSchema = z.infer<typeof HealthOverviewSchemaSchema>

export const HealthReportSchemaSchema = z
  .strictObject({
    version: z.int().meta({ description: 'The project overview version.', examples: [1] }),
    name: z.string().meta({ description: "The project's name", examples: ['enterprisegrowth'] }),
    description: z
      .string()
      .nullable()
      .meta({
        description: "The project's description",
        examples: ['The project for all things enterprisegrowth'],
      })
      .exactOptional(),
    defaultStickiness: z
      .string()
      .meta({
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        examples: ['userId'],
      }),
    mode: z
      .enum(['open', 'protected', 'private'])
      .meta({
        description:
          "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
        examples: ['open'],
      }),
    featureLimit: z
      .number()
      .nullable()
      .meta({
        description: 'A limit on the number of features allowed in the project. Null if no limit.',
        examples: [100],
      })
      .exactOptional(),
    members: z
      .int()
      .min(0)
      .meta({ description: 'The number of users/members in the project.', examples: [5] }),
    health: z
      .int()
      .meta({ description: 'Use `technicalDebt` instead.', examples: [95], deprecated: true }),
    technicalDebt: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
        examples: [25],
      }),
    environments: z
      .array(ProjectEnvironmentSchemaSchema)
      .meta({
        description:
          'An array containing the names of all the environments configured for the project.',
      }),
    features: z
      .array(FeatureSchemaSchema)
      .meta({
        description:
          'An array containing an overview of all the features of the project and their individual status',
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the project was last updated.',
        examples: ['2023-04-19T08:15:14.000Z'],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the project was last updated.',
        examples: ['2023-04-19T08:15:14.000Z'],
      })
      .exactOptional(),
    favorite: z
      .boolean()
      .meta({
        description:
          'Indicates if the project has been marked as a favorite by the current user requesting the project health overview.',
        examples: [true],
      })
      .exactOptional(),
    stats: ProjectStatsSchemaSchema.meta({ description: 'Project statistics' }).exactOptional(),
    featureNaming: CreateFeatureNamingPatternSchemaSchema.exactOptional(),
    potentiallyStaleCount: z
      .number()
      .meta({ description: 'The number of potentially stale feature flags.', examples: [5] }),
    activeCount: z
      .number()
      .meta({ description: 'The number of active feature flags.', examples: [2] }),
    staleCount: z
      .number()
      .meta({ description: 'The number of stale feature flags.', examples: [10] }),
  })
  .meta({
    description:
      'A report of the current health of the requested project, with datapoints like counters of currently active, stale, and potentially stale feature flags.',
  })

export type HealthReportSchema = z.infer<typeof HealthReportSchemaSchema>

export const IdSchemaSchema = z
  .strictObject({
    id: z.string().meta({ description: 'User email', examples: ['user@example.com'] }),
  })
  .meta({ description: 'Email id used for password reset' })

export type IdSchema = z.infer<typeof IdSchemaSchema>

export const IdsSchemaSchema = z
  .strictObject({
    ids: z
      .array(z.number().min(0))
      .meta({ description: 'Ids, for instance userid', examples: [[12, 212]] }),
  })
  .meta({ description: 'Used for bulk deleting multiple ids' })

export type IdsSchema = z.infer<typeof IdsSchemaSchema>

export const ImportTogglesSchemaSchema = z
  .strictObject({
    project: z
      .string()
      .meta({
        description: 'The exported [project](https://docs.getunleash.io/concepts/projects)',
        examples: ['My awesome project'],
      }),
    environment: z
      .string()
      .meta({
        description: 'The exported [environment](https://docs.getunleash.io/concepts/environments)',
        examples: ['development'],
      }),
    data: ExportResultSchemaSchema,
  })
  .meta({
    description: 'The result of the export operation for a project and environment, used at import',
  })

export type ImportTogglesSchema = z.infer<typeof ImportTogglesSchemaSchema>

export const ImportTogglesValidateItemSchemaSchema = z
  .strictObject({
    message: z
      .string()
      .meta({
        description: 'The validation error message',
        examples: [
          'You cannot import a feature that already exist in other projects. You already have the following features defined outside of project default:',
        ],
      }),
    affectedItems: z
      .array(z.string())
      .meta({
        description: 'The items affected by this error message ',
        examples: [['some-feature-a', 'some-feature-b']],
      }),
  })
  .meta({
    description: 'A description of an error or warning pertaining to a feature flag import job.',
  })

export type ImportTogglesValidateItemSchema = z.infer<typeof ImportTogglesValidateItemSchemaSchema>

export const ImportTogglesValidateSchemaSchema = z
  .strictObject({
    errors: z
      .array(ImportTogglesValidateItemSchemaSchema)
      .meta({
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
    warnings: z
      .array(ImportTogglesValidateItemSchemaSchema)
      .meta({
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
    permissions: z
      .array(ImportTogglesValidateItemSchemaSchema)
      .meta({
        description:
          'Any additional permissions required to import the data. If the list is empty, you require no additional permissions beyond what your user already has.',
        examples: [[]],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object containing [feature import](https://docs.getunleash.io/concepts/import-export) validation results.',
  })

export type ImportTogglesValidateSchema = z.infer<typeof ImportTogglesValidateSchemaSchema>

export const InactiveUserSchemaSchema = z
  .strictObject({
    id: z
      .int()
      .min(0)
      .meta({ description: 'The user id', examples: [123] }),
    name: z
      .string()
      .nullable()
      .meta({ description: 'Name of the user', examples: ['Ned Ryerson'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'Email of the user', examples: ['user@example.com'] })
      .exactOptional(),
    username: z
      .string()
      .nullable()
      .meta({ description: 'A unique username for the user', examples: ['nedryerson'] })
      .exactOptional(),
    seenAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The last time this user logged in',
        examples: ['2024-01-25T11:42:00.345Z'],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The user was created at this time',
        examples: ['2023-12-31T23:59:59.999Z'],
      })
      .exactOptional(),
    patSeenAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: "The last time this user's PAT token (if any) was used",
        examples: ['2024-01-01T23:59:59.999Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A Unleash user that has been flagged as inactive' })

export type InactiveUserSchema = z.infer<typeof InactiveUserSchemaSchema>

export const InactiveUsersSchemaSchema = z
  .strictObject({
    version: z
      .int()
      .min(1)
      .meta({
        description: 'The version of this schema. Used to keep track of compatibility',
        examples: [1],
      }),
    inactiveUsers: z
      .array(InactiveUserSchemaSchema)
      .meta({ description: 'The list of users that are flagged as inactive' }),
    totalInactiveUsers: z
      .int()
      .meta({ description: 'The total number of inactive users', examples: [10] }),
  })
  .meta({ description: 'A list of users that has been flagged as inactive' })

export type InactiveUsersSchema = z.infer<typeof InactiveUsersSchemaSchema>

export const InstanceAdminStatsSchemaSchema = z
  .strictObject({
    instanceId: z
      .string()
      .meta({
        description:
          'A unique identifier for this instance. Generated by the database migration scripts at first run. Typically a UUID.',
        examples: ['ed3861ae-78f9-4e8c-8e57-b57efc15f82b'],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When these statistics were produced',
        examples: ['2023-06-12T12:25:06Z'],
      })
      .exactOptional(),
    versionOSS: z
      .string()
      .meta({
        description: 'The version of Unleash OSS that is bundled in this instance',
        examples: ['5.1.7'],
      })
      .exactOptional(),
    versionEnterprise: z
      .string()
      .meta({
        description: 'The version of Unleash Enterprise that is bundled in this instance',
        examples: ['5.1.7'],
      })
      .exactOptional(),
    users: z
      .int()
      .min(0)
      .meta({ description: 'The number of users this instance has', examples: [8] })
      .exactOptional(),
    previousDayMetricsBucketsCount: z
      .object({
        enabledCount: z
          .int()
          .min(0)
          .meta({
            description:
              'The number of enabled/disabled metrics buckets recorded in the previous day',
            examples: [10],
          })
          .exactOptional(),
        variantCount: z
          .int()
          .min(0)
          .meta({
            description: 'The number of variant metrics buckets recorded in the previous day',
            examples: [10],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The number client metrics buckets records recorded in the previous day. # features * # apps * # envs * # hours with metrics',
      })
      .exactOptional(),
    activeUsers: z
      .object({
        last7: z
          .int()
          .min(0)
          .meta({ description: 'The number of active users in the last 7 days', examples: [5] })
          .exactOptional(),
        last30: z
          .int()
          .min(0)
          .meta({ description: 'The number of active users in the last 30 days', examples: [10] })
          .exactOptional(),
        last60: z
          .int()
          .min(0)
          .meta({ description: 'The number of active users in the last 60 days', examples: [12] })
          .exactOptional(),
        last90: z
          .int()
          .min(0)
          .meta({ description: 'The number of active users in the last 90 days', examples: [15] })
          .exactOptional(),
      })
      .meta({ description: 'The number of active users in the last 7, 30 and 90 days' })
      .exactOptional(),
    licensedUsers: z
      .int()
      .min(0)
      .meta({
        description:
          'The number of users who had access to Unleash within the last 30 days, including those who may have been deleted during this period.',
        examples: [10],
      })
      .exactOptional(),
    productionChanges: z
      .object({
        last30: z
          .int()
          .min(0)
          .meta({
            description: 'The number of changes in production in the last 30 days',
            examples: [10],
          })
          .exactOptional(),
        last60: z
          .int()
          .min(0)
          .meta({
            description: 'The number of changes in production in the last 60 days',
            examples: [12],
          })
          .exactOptional(),
        last90: z
          .int()
          .min(0)
          .meta({
            description: 'The number of changes in production in the last 90 days',
            examples: [15],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The number of changes to the production environment in the last 30, 60 and 90 days',
      })
      .exactOptional(),
    featureToggles: z
      .int()
      .min(0)
      .meta({ description: 'The number of feature-toggles this instance has', examples: [47] })
      .exactOptional(),
    projects: z
      .int()
      .min(0)
      .meta({ description: 'The number of projects defined in this instance.', examples: [3] })
      .exactOptional(),
    contextFields: z
      .int()
      .min(0)
      .meta({
        description: 'The number of context fields defined in this instance.',
        examples: [7],
      })
      .exactOptional(),
    roles: z
      .int()
      .min(0)
      .meta({ description: 'The number of roles defined in this instance', examples: [5] })
      .exactOptional(),
    groups: z
      .int()
      .min(0)
      .meta({ description: 'The number of groups defined in this instance', examples: [12] })
      .exactOptional(),
    environments: z
      .int()
      .min(0)
      .meta({ description: 'The number of environments defined in this instance', examples: [3] })
      .exactOptional(),
    segments: z
      .int()
      .min(0)
      .meta({ description: 'The number of segments defined in this instance', examples: [19] })
      .exactOptional(),
    strategies: z
      .int()
      .min(0)
      .meta({ description: 'The number of strategies defined in this instance', examples: [8] })
      .exactOptional(),
    SAMLenabled: z
      .boolean()
      .meta({
        description: 'Whether or not SAML authentication is enabled for this instance',
        examples: [false],
      })
      .exactOptional(),
    OIDCenabled: z
      .boolean()
      .meta({
        description: 'Whether or not OIDC authentication is enabled for this instance',
        examples: [true],
      })
      .exactOptional(),
    clientApps: z
      .array(
        z
          .object({
            range: z
              .enum(['allTime', '30d', '7d'])
              .meta({ description: 'A description of a time range', examples: ['30d'] })
              .exactOptional(),
            count: z
              .int()
              .meta({
                description:
                  'The number of client applications that have been observed in this period',
                examples: [1],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'An entry describing how many client applications has been observed over the defined range',
          }),
      )
      .meta({
        description:
          'A count of connected applications in the last week, last month and all time since last restart',
      })
      .exactOptional(),
    featureExports: z
      .int()
      .min(0)
      .meta({ description: 'The number of export operations on this instance', examples: [0] })
      .exactOptional(),
    featureImports: z
      .int()
      .min(0)
      .meta({ description: 'The number of import operations on this instance', examples: [0] })
      .exactOptional(),
    apiTokens: z
      .object({
        admin: z
          .int()
          .min(0)
          .meta({ description: 'The number of admin tokens.', examples: [5] })
          .exactOptional(),
        client: z
          .int()
          .min(0)
          .meta({ description: 'The number of client tokens.', examples: [5] })
          .exactOptional(),
        frontend: z
          .int()
          .min(0)
          .meta({ description: 'The number of frontend tokens.', examples: [5] })
          .exactOptional(),
      })
      .meta({ description: 'The number of API tokens in Unleash, split by type' })
      .exactOptional(),
    maxEnvironmentStrategies: z
      .int()
      .min(0)
      .meta({
        description:
          'The highest number of strategies used on a single feature flag in a single environment.',
        examples: [3],
      })
      .exactOptional(),
    maxConstraints: z
      .int()
      .min(0)
      .meta({
        description: 'The highest number of constraints used on a single strategy.',
        examples: [4],
      })
      .exactOptional(),
    maxConstraintValues: z
      .int()
      .min(0)
      .meta({
        description: 'The highest number of constraint values used on a single constraint.',
        examples: [17],
      })
      .exactOptional(),
    releaseTemplates: z
      .int()
      .min(0)
      .meta({ description: 'The number of release templates in this instance', examples: [2] })
      .exactOptional(),
    releasePlans: z
      .int()
      .min(0)
      .meta({ description: 'The number of release plans in this instance', examples: [1] })
      .exactOptional(),
    edgeInstanceUsage: z
      .record(z.string(), z.number().min(0))
      .meta({
        description:
          'The average number of edge instances, per month, in the last 12 months, rounded to 3 decimal places',
        examples: [{ '2025-09': 2.25, '2025-08': 1.75, '2024-10': 0.45 }],
      })
      .exactOptional(),
    readOnlyUsers: z
      .int()
      .min(0)
      .meta({ description: 'The number of ReadOnly users in this instance', examples: [1] })
      .exactOptional(),
    sum: z
      .string()
      .meta({
        description:
          'A SHA-256 checksum of the instance statistics to be used to verify that the data in this object has not been tampered with',
        examples: ['b023323477abb1eb145bebf3cdb30a1c2063e3edc1f7ae474ed8ed6c80de9a3b'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an instance and statistics about usage of various features of Unleash',
  })

export type InstanceAdminStatsSchema = z.infer<typeof InstanceAdminStatsSchemaSchema>

export const IntegrationEventSchemaSchema = z
  .strictObject({
    id: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description:
          "The integration event's ID. Integration event IDs are incrementing integers. In other words, a more recently created integration event will always have a higher ID than an older one. This ID is represented as a string since it is a BigInt.",
        examples: ['7'],
      }),
    integrationId: z
      .int()
      .meta({
        description: 'The ID of the integration that the integration event belongs to.',
        examples: [42],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time of when the integration event was created. In other words, the date and time of when the integration handled the event.',
        examples: ['2023-12-27T13:37:00+01:00'],
      }),
    state: z
      .enum(['success', 'failed', 'successWithErrors'])
      .meta({
        description:
          'The state of the integration event. Can be one of `success`, `failed` or `successWithErrors`.',
        examples: ['failed'],
      }),
    stateDetails: z
      .string()
      .meta({
        description: 'Details about the state of the integration event.',
        examples: ['Status code: 429 - Rate limit reached.'],
      }),
    event: EventSchemaSchema.meta({
      description: 'The event that triggered this integration event.',
    }),
    details: z
      .object({})
      .meta({
        description:
          'Detailed information about the integration event. The contents vary depending on the type of integration and the specific details.',
        examples: [
          {
            message: '*user@yourcompany.com* created a new *slack-app* integration configuration',
            channels: ['engineering', 'unleash-updates'],
          },
        ],
      }),
  })
  .meta({ description: 'An object describing an integration event.' })

export type IntegrationEventSchema = z.infer<typeof IntegrationEventSchemaSchema>

export const IntegrationEventsSchemaSchema = z
  .strictObject({
    integrationEvents: z
      .array(IntegrationEventSchemaSchema)
      .meta({ description: 'A list of integration events.' }),
  })
  .meta({ description: 'A response model with a list of integration events.' })

export type IntegrationEventsSchema = z.infer<typeof IntegrationEventsSchemaSchema>

export const LoginSchemaSchema = z
  .strictObject({
    username: z.string().meta({ description: 'The username trying to log in', examples: ['user'] }),
    password: z
      .string()
      .meta({ description: 'The password of the user trying to log in', examples: ['hunter2'] }),
  })
  .meta({ description: 'A username/password login request' })

export type LoginSchema = z.infer<typeof LoginSchemaSchema>

export const MaintenanceSchemaSchema = z
  .strictObject({
    enabled: z
      .boolean()
      .meta({ description: 'Whether maintenance mode is enabled or not.', examples: [true] }),
  })
  .meta({ description: "The current state of Unleash's maintenance mode feature." })

export type MaintenanceSchema = z.infer<typeof MaintenanceSchemaSchema>

export const PermissionSchemaSchema = z
  .strictObject({
    permission: z
      .string()
      .meta({
        description:
          '[Project](https://docs.getunleash.io/concepts/rbac#project-level-permissions) or [environment](https://docs.getunleash.io/concepts/rbac#environment-level-permissions) permission name',
        examples: ['UPDATE_FEATURE_STRATEGY'],
      }),
    project: z
      .string()
      .meta({ description: 'The project this permission applies to', examples: ['my-project'] })
      .exactOptional(),
    environment: z
      .string()
      .meta({
        description: 'The environment this permission applies to',
        examples: ['development'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Project and environment permissions' })

export type PermissionSchema = z.infer<typeof PermissionSchemaSchema>

export const MeSchemaSchema = z
  .strictObject({
    user: UserSchemaSchema,
    permissions: z
      .array(PermissionSchemaSchema)
      .meta({ description: 'User permissions for projects and environments' }),
    feedback: z
      .array(FeedbackResponseSchemaSchema)
      .meta({ description: 'User feedback information' }),
    splash: z.record(z.string(), z.boolean()).meta({ description: 'Splash screen configuration' }),
  })
  .meta({ description: 'Detailed user information' })

export type MeSchema = z.infer<typeof MeSchemaSchema>

export const MetricQuerySchemaSchema = z
  .strictObject({
    metricName: z
      .string()
      .meta({
        description:
          'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
        examples: ['unleash_counter_feature_toggle_usage_total'],
      }),
    timeRange: z
      .enum(['hour', 'day', 'week', 'month'])
      .meta({ description: 'The time range for the metric data.', examples: ['day'] }),
    aggregationMode: z
      .enum(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50'])
      .meta({ description: 'The aggregation mode for the metric data.', examples: ['rps'] }),
    labelSelectors: z
      .record(z.string(), z.array(z.string()))
      .meta({
        description: 'The selected labels and their values for filtering the metric data.',
        examples: [{ environment: ['development'], project: ['default'] }],
      }),
    source: z
      .enum(['internal', 'external'])
      .meta({
        description:
          'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
        examples: ['internal'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Common metric query configuration for selecting and filtering metric data.',
  })

export type MetricQuerySchema = z.infer<typeof MetricQuerySchemaSchema>

export const NameSchemaSchema = z
  .strictObject({
    name: z
      .string()
      .meta({ description: 'The name of the represented object.', examples: ['betaUser'] }),
  })
  .meta({ description: 'An object with a name' })

export type NameSchema = z.infer<typeof NameSchemaSchema>

export const OnboardingStatusSchemaSchema = z
  .xor([
    z.strictObject({
      status: z
        .enum(['onboarding-started', 'sdk-connected', 'onboarded'])
        .meta({ examples: ['onboarding-started'] }),
    }),
    z.strictObject({
      status: z.literal('first-flag-created').meta({ examples: ['first-flag-created'] }),
      feature: z
        .string()
        .meta({ description: 'The name of the feature flag', examples: ['my-feature-flag'] }),
    }),
  ])
  .meta({
    description: 'The current onboarding status of a project.',
    examples: [{ status: 'first-flag-created', feature: 'my-feature-flag' }],
  })

export type OnboardingStatusSchema = z.infer<typeof OnboardingStatusSchemaSchema>

export const OutdatedSdksSchemaSchema = z
  .strictObject({
    sdks: z
      .array(
        z.strictObject({
          sdkVersion: z
            .string()
            .meta({
              description:
                'An outdated SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
              examples: ['unleash-client-java:7.0.0'],
            }),
          applications: z
            .array(
              z.string().meta({ description: 'Name of the application', examples: ['accounting'] }),
            )
            .meta({ description: 'A list of applications using the SDK version' }),
        }),
      )
      .meta({ description: 'A list of SDKs' }),
  })
  .meta({ description: 'Data about outdated SDKs that should be upgraded.' })

export type OutdatedSdksSchema = z.infer<typeof OutdatedSdksSchemaSchema>

export const ParentFeatureOptionsSchemaSchema = z
  .array(z.string())
  .meta({
    description:
      'A list of parent feature names available for a given child feature. Features that have their own parents are excluded.',
  })

export type ParentFeatureOptionsSchema = z.infer<typeof ParentFeatureOptionsSchemaSchema>

export const ParentVariantOptionsSchemaSchema = z
  .array(z.string())
  .meta({
    description:
      'A list of parent variant names available for a given parent feature. This list includes strategy variants and feature environment variants.',
  })

export type ParentVariantOptionsSchema = z.infer<typeof ParentVariantOptionsSchemaSchema>

export const PasswordSchemaSchema = z
  .strictObject({
    password: z
      .string()
      .meta({ description: 'The new password to change or validate.', examples: ['k!5As3HquUrQ'] }),
    oldPassword: z
      .string()
      .meta({
        description:
          'The old password the user is changing. This field is for the non-admin users changing their own password.',
        examples: ['Oldk!5As3HquUrQ'],
      })
      .exactOptional(),
    confirmPassword: z
      .string()
      .meta({
        description:
          'The confirmation of the new password. This field is for the non-admin users changing their own password.',
        examples: ['k!5As3HquUrQ'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Fields used to create new password or update old password' })

export type PasswordSchema = z.infer<typeof PasswordSchemaSchema>

export const PatSchemaSchema = z
  .object({
    id: z
      .int()
      .min(1)
      .meta({
        description:
          "The PAT's ID. PAT IDs are incrementing integers. In other words, a more recently created PAT will always have a higher ID than an older one.",
        examples: [1],
      }),
    secret: z
      .string()
      .meta({
        description:
          'The token used for authentication. It is automatically generated by Unleash when the PAT is created and that is the only time this property is returned.',
        examples: ['user:xyzrandomstring'],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time of when the PAT was created.',
        examples: ['2023-04-19T08:15:14.000Z'],
      }),
    seenAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'When the PAT was last seen/used to authenticate with. `null` if it has not been used yet.',
        examples: ['2023-04-19T08:15:14.000Z'],
      })
      .exactOptional(),
    userId: z
      .int()
      .meta({ description: 'The ID of the user this PAT belongs to.', examples: [1337] })
      .exactOptional(),
    expiryWarning: z
      .enum(['expires-soon', 'expired'])
      .meta({
        description:
          'A warning about the expiration of this PAT, absent when there is nothing to warn about. `expires-soon` means the PAT is past the middle of its lifetime and expires within one of the configured `tokenExpiryNotificationDays` lead times; `expired` means it is no longer usable.',
        examples: ['expires-soon'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: "The PAT's description.", examples: ['user:xyzrandomstring'] }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ description: "The PAT's expiration date.", examples: ['2023-04-19T08:15:14.000Z'] }),
  })
  .meta({
    description:
      'Describes a [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PAT. PATs are automatically scoped to the authenticated user.',
  })

export type PatSchema = z.infer<typeof PatSchemaSchema>

export const PatchSchemaSchema = z
  .object({
    path: z
      .string()
      .meta({ description: 'The path to the property to operate on', examples: ['/type'] }),
    op: z
      .enum(['add', 'remove', 'replace', 'copy', 'move', 'test'])
      .meta({ description: 'The kind of operation to perform', examples: ['replace'] }),
    from: z
      .string()
      .meta({
        description: 'The target to move or copy from, if performing one of those operations',
        examples: ['/type'],
      })
      .exactOptional(),
    value: z
      .any()
      .meta({
        description: 'The value to add or replace, if performing one of those operations',
        examples: ['kill-switch'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A [JSON patch](https://www.rfc-editor.org/rfc/rfc6902) operation description',
  })

export type PatchSchema = z.infer<typeof PatchSchemaSchema>

export const PatchesSchemaSchema = z
  .array(PatchSchemaSchema)
  .meta({ description: 'A list of patches' })

export type PatchesSchema = z.infer<typeof PatchesSchemaSchema>

export const PatsSchemaSchema = z
  .object({
    pats: z.array(PatSchemaSchema).meta({ description: 'A collection of PATs.' }).exactOptional(),
  })
  .meta({
    description:
      'Contains a collection of [personal access tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PATs. PATs are automatically scoped to the authenticated user.',
  })

export type PatsSchema = z.infer<typeof PatsSchemaSchema>

export const PersonalDashboardProjectDetailsSchemaSchema = z
  .strictObject({
    insights: z
      .strictObject({
        avgHealthCurrentWindow: z
          .int()
          .min(0)
          .nullable()
          .meta({
            description: "The project's average health score over the last 4 weeks",
            examples: [80],
          }),
        avgHealthPastWindow: z
          .int()
          .min(0)
          .nullable()
          .meta({
            description: "The project's average health score over the previous 4-week window",
            examples: [70],
          }),
        totalFlags: z
          .int()
          .min(0)
          .meta({ description: 'The current number of non-archived flags', examples: [100] }),
        activeFlags: z
          .int()
          .min(0)
          .meta({
            description: 'The number of active flags that are not stale or potentially stale',
            examples: [98],
          }),
        staleFlags: z
          .int()
          .min(0)
          .meta({
            description: 'The current number of flags that have been manually marked as stale',
            examples: [0],
          }),
        potentiallyStaleFlags: z
          .int()
          .min(0)
          .meta({
            description: 'The number of potentially stale flags as calculated by Unleash',
            examples: [2],
          }),
        health: z
          .int()
          .min(0)
          .meta({ description: 'Use `technicalDebt` instead.', examples: [80], deprecated: true }),
        technicalDebt: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
            examples: [25],
          }),
      })
      .meta({
        description:
          'Insights for the project, including flag data and project health information.',
      }),
    onboardingStatus: OnboardingStatusSchemaSchema,
    latestEvents: z
      .array(
        z
          .strictObject({
            id: z.int().min(1).meta({ description: 'The ID of the event.' }),
            summary: z
              .string()
              .nullable()
              .meta({
                description: '**[Experimental]** A markdown-formatted summary of the event.',
              }),
            createdBy: z
              .string()
              .meta({ description: 'Which user created this event', examples: ['johndoe'] }),
            createdByImageUrl: z
              .string()
              .meta({
                description: 'URL used for the user profile image of the event author',
                examples: ['https://example.com/242x200.png'],
              }),
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'When the event was recorded',
                examples: ['2021-09-01T12:00:00Z'],
              }),
          })
          .meta({ description: 'An event summary' }),
      )
      .meta({ description: 'The latest events for the project.' }),
    owners: z
      .xor([
        z
          .array(
            z.union([
              z.object({
                ownerType: z.literal('user'),
                name: z.string().meta({ examples: ['User Name'] }),
                imageUrl: z
                  .string()
                  .nullable()
                  .meta({ examples: ['https://example.com/image.jpg'] })
                  .exactOptional(),
                email: z
                  .string()
                  .nullable()
                  .meta({ examples: ['user@example.com'] })
                  .exactOptional(),
              }),
              z.object({
                ownerType: z.literal('group'),
                name: z.string().meta({ examples: ['Group Name'] }),
              }),
            ]),
          )
          .min(1),
        z.array(z.object({ ownerType: z.literal('system') })).length(1),
      ])
      .meta({
        description:
          'The users and/or groups that have the "owner" role in this project. If no such users or groups exist, the list will contain the "system" owner instead.',
      }),
    roles: z
      .array(
        z
          .strictObject({
            name: z.string().meta({ description: 'The name of the role', examples: ['Owner'] }),
            id: z.int().meta({ description: 'The id of the role', examples: [4] }),
            type: z
              .enum(['custom', 'project'])
              .meta({ description: 'The type of the role', examples: ['project'] }),
          })
          .meta({ description: 'An Unleash role.' }),
      )
      .meta({ description: 'The list of roles that the user has in this project.' }),
  })
  .meta({ description: 'Project details in personal dashboard' })

export type PersonalDashboardProjectDetailsSchema = z.infer<
  typeof PersonalDashboardProjectDetailsSchemaSchema
>

export const PersonalDashboardSchemaSchema = z
  .strictObject({
    admins: z
      .array(
        z.object({
          id: z.int().meta({ description: 'The user ID.', examples: [1] }),
          name: z
            .string()
            .meta({ description: "The user's name.", examples: ['Ash Ketchum'] })
            .exactOptional(),
          username: z
            .string()
            .meta({ description: "The user's username.", examples: ['pokémaster13'] })
            .exactOptional(),
          imageUrl: z
            .string()
            .meta({ examples: ['https://example.com/peek-at-you.jpg'] })
            .exactOptional(),
          email: z
            .string()
            .meta({ examples: ['user@example.com'] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Users with the admin role in Unleash.' }),
    projectOwners: z
      .array(
        z.object({
          ownerType: z
            .literal('user')
            .meta({ description: 'The type of the owner; will always be `user`.' }),
          name: z
            .string()
            .meta({
              description:
                "The name displayed for the user. Can be the user's name, username, or email, depending on what they have provided.",
              examples: ['User Name'],
            }),
          imageUrl: z
            .string()
            .nullable()
            .meta({
              description: "The URL of the user's profile image.",
              examples: ['https://example.com/image.jpg'],
            })
            .exactOptional(),
          email: z
            .string()
            .nullable()
            .meta({ description: "The user's email address.", examples: ['user@example.com'] })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Users with the project owner role in Unleash. Only contains owners of projects that are visible to the user.',
      }),
    projects: z
      .array(
        z.strictObject({
          id: z
            .string()
            .meta({ description: 'The id of the project', examples: ['my-project-id'] }),
          name: z
            .string()
            .meta({ description: 'The name of the project', examples: ['My Project'] }),
          health: z
            .int()
            .min(0)
            .meta({
              description: 'Use `technicalDebt` instead.',
              examples: [50],
              deprecated: true,
            }),
          technicalDebt: z
            .int()
            .min(0)
            .max(100)
            .meta({
              description:
                "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
              examples: [25],
            }),
          memberCount: z
            .int()
            .min(0)
            .meta({ description: 'The number of members this project has', examples: [4] }),
          featureCount: z
            .int()
            .min(0)
            .meta({ description: 'The number of features this project has', examples: [10] }),
        }),
      )
      .meta({
        description:
          'A list of projects that a user participates in with any role e.g. member or owner or any custom role',
      }),
    flags: z
      .array(
        z.strictObject({
          name: z.string().meta({ description: 'The name of the flag', examples: ['my-flag'] }),
          project: z
            .string()
            .meta({ description: 'The id of the feature project', examples: ['my-project-id'] }),
          type: z
            .string()
            .meta({ description: 'The type of the feature flag', examples: ['release'] }),
        }),
      )
      .meta({ description: 'A list of flags a user created or favorited' }),
  })
  .meta({ description: 'Project and flags relevant to the user' })

export type PersonalDashboardSchema = z.infer<typeof PersonalDashboardSchemaSchema>

export const PlaygroundFeatureRequestSchemaSchema = z
  .object({
    environment: z
      .string()
      .meta({
        description: 'The environment to evaluate the feature flag in.',
        examples: ['development'],
      }),
    context: SdkContextSchemaSchema,
  })
  .meta({ description: 'Data for the playground API to evaluate a single feature flag' })

export type PlaygroundFeatureRequestSchema = z.infer<typeof PlaygroundFeatureRequestSchemaSchema>

export const PlaygroundFeatureSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: "The feature's name.", examples: ['my-feature'] }),
    projectId: z
      .string()
      .meta({
        description: 'The ID of the project that contains this feature.',
        examples: ['my-project'],
      }),
    strategies: z
      .strictObject({
        result: z
          .union([z.boolean(), z.literal('unknown')])
          .meta({
            description:
              "The cumulative results of all the feature's strategies. Can be `true`,\n                                  `false`, or `unknown`.\n                                  This property will only be `unknown`\n                                  if one or more of the strategies can't be fully evaluated and the rest of the strategies\n                                  all resolve to `false`.",
          }),
        data: z
          .array(PlaygroundStrategySchemaSchema)
          .meta({ description: 'The strategies that apply to this feature.' }),
      })
      .meta({
        description: "The feature's applicable strategies and cumulative results of the strategies",
      }),
    hasUnsatisfiedDependency: z
      .boolean()
      .meta({ description: 'Whether the feature has a parent dependency that is not satisfied' })
      .exactOptional(),
    isEnabledInCurrentEnvironment: z
      .boolean()
      .meta({
        description:
          'Whether the feature is active and would be evaluated in the provided environment in a normal SDK context.',
      }),
    isEnabled: z
      .boolean()
      .meta({
        description:
          "Whether this feature is enabled or not in the current environment.\n                          If a feature can't be fully evaluated (that is, `strategies.result` is `unknown`),\n                          this will be `false` to align with how client SDKs treat unresolved feature states.",
        examples: [true],
      }),
    variant: z
      .strictObject({
        name: z
          .string()
          .meta({
            description:
              "The variant's name. If there is no variant or if the flag is disabled, this will be `disabled`",
            examples: ['red-variant'],
          }),
        enabled: z
          .boolean()
          .meta({
            description:
              "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
          }),
        payload: z
          .strictObject({
            type: z.string().meta({ description: 'The format of the payload.' }),
            value: z
              .string()
              .meta({
                description: 'The payload value stringified.',
                examples: ['{"property": "value"}'],
              }),
          })
          .meta({ description: 'An optional payload attached to the variant.' })
          .exactOptional(),
        feature_enabled: z
          .boolean()
          .meta({ description: 'Use `featureEnabled` instead.', examples: [true] })
          .exactOptional(),
        featureEnabled: z
          .boolean()
          .meta({
            description: 'Whether the feature is enabled or not.',
            examples: [true],
            deprecated: true,
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of thefeature's defined variants.",
        examples: [{ name: 'green', enabled: true }],
      }),
    variants: z.array(VariantSchemaSchema).meta({ description: 'The feature variants.' }),
  })
  .meta({ description: 'A simplified feature flag model intended for the Unleash playground.' })

export type PlaygroundFeatureSchema = z.infer<typeof PlaygroundFeatureSchemaSchema>

export const PlaygroundFeatureResponseSchemaSchema = z
  .strictObject({
    input: PlaygroundFeatureRequestSchemaSchema.meta({
      description: 'The given input used to evaluate the feature.',
    }),
    feature: PlaygroundFeatureSchemaSchema.meta({ description: 'The evaluated feature.' }),
  })
  .meta({ description: 'The state of a single feature given the provided input.' })

export type PlaygroundFeatureResponseSchema = z.infer<typeof PlaygroundFeatureResponseSchemaSchema>

export const PlaygroundRequestSchemaSchema = z
  .object({
    environment: z
      .string()
      .meta({
        description: 'The environment to evaluate feature flags in.',
        examples: ['development'],
      }),
    projects: z
      .xor([
        z
          .array(z.string())
          .meta({
            description: 'A list of projects to check for feature flags in.',
            examples: [['my-project']],
          }),
        z.literal('*').meta({ description: 'Check feature flags in all projects.' }),
      ])
      .meta({ description: 'A list of projects to check for feature flags in.' })
      .exactOptional(),
    context: SdkContextSchemaSchema,
  })
  .meta({ description: 'Data for the playground API to evaluate feature flags' })

export type PlaygroundRequestSchema = z.infer<typeof PlaygroundRequestSchemaSchema>

export const PlaygroundResponseSchemaSchema = z
  .strictObject({
    input: PlaygroundRequestSchemaSchema.meta({
      description: 'The given input used to evaluate the features.',
    }),
    features: z
      .array(PlaygroundFeatureSchemaSchema)
      .meta({ description: 'The list of features that have been evaluated.' }),
  })
  .meta({ description: 'The state of all features given the provided input.' })

export type PlaygroundResponseSchema = z.infer<typeof PlaygroundResponseSchemaSchema>

export const RoleSchemaSchema = z
  .strictObject({
    id: z
      .int()
      .min(0)
      .meta({ description: 'The role id', examples: [9] }),
    type: z
      .string()
      .meta({
        description:
          'A role can either be a global root role (applies to all projects) or a project role',
        examples: ['root'],
      }),
    name: z.string().meta({ description: 'The name of the role', examples: ['Editor'] }),
    description: z
      .string()
      .meta({
        description: "A more detailed description of the role and what use it's intended for",
        examples: [
          'Users with the editor role have access to most features in Unleash but can not manage users and roles in the global scope. Editors will be added as project owners when creating projects and get superuser rights within the context of these projects. Users with the editor role will also get access to most permissions on the default project by default.',
        ],
      })
      .exactOptional(),
    project: z
      .string()
      .nullable()
      .meta({ description: 'What project the role belongs to', examples: ['default'] })
      .exactOptional(),
  })
  .meta({
    description:
      'A role holds permissions to allow Unleash to decide what actions a role holder is allowed to perform',
  })

export type RoleSchema = z.infer<typeof RoleSchemaSchema>

export const ProfileSchemaSchema = z
  .strictObject({
    rootRole: RoleSchemaSchema,
    projects: z
      .array(z.string())
      .meta({
        description: 'Which projects this user is a member of',
        examples: [['my-projectA', 'my-projectB']],
      }),
    groups: z
      .array(GroupItemSchemaSchema)
      .meta({ description: 'Experimental: Which groups this user is a member of', examples: [[]] }),
    subscriptions: z
      .array(z.string())
      .meta({
        description: 'Which email subscriptions this user is subscribed to',
        examples: [['productivity-report']],
      }),
    features: z
      .array(FeatureSchemaSchema)
      .meta({ description: 'Deprecated, always returns empty array', examples: [[]] }),
    canChangePassword: z
      .boolean()
      .meta({
        description: 'Whether the current user has a local password that can be changed.',
        examples: [true],
      }),
  })
  .meta({ description: 'User profile overview' })

export type ProfileSchema = z.infer<typeof ProfileSchemaSchema>

export const ProjectActivitySchemaSchema = z
  .array(
    z.strictObject({
      date: z.string().meta({ description: 'Activity date', examples: ['2022-12-14'] }),
      count: z.int().min(0).meta({ description: 'Activity count' }),
    }),
  )
  .meta({
    description:
      'An array of project activity information. Each item contains a date and the total number of activities for that date.',
  })

export type ProjectActivitySchema = z.infer<typeof ProjectActivitySchemaSchema>

export const ProjectApplicationSdkSchemaSchema = z
  .strictObject({
    name: z
      .string()
      .meta({
        description: 'Name of the SDK package that the application is using.',
        examples: ['unleash-client-node'],
      }),
    versions: z
      .array(z.string())
      .meta({
        description: 'The versions of the SDK that the application is using.',
        examples: [['4.1.1']],
      }),
  })
  .meta({ description: 'A project application instance SDK.' })

export type ProjectApplicationSdkSchema = z.infer<typeof ProjectApplicationSdkSchemaSchema>

export const ProjectApplicationSchemaSchema = z
  .strictObject({
    name: z
      .string()
      .meta({
        description:
          'Name of the application that is using the SDK. This is the same as the appName in the SDK configuration.',
      }),
    environments: z
      .array(z.string())
      .meta({
        description:
          'The environments that the application is using. This is the same as the environment in the SDK configuration.',
        examples: [['development', 'production']],
      }),
    instances: z
      .array(z.string())
      .meta({
        description: 'The instances of the application that are using the SDK.',
        examples: [['prod-b4ca', 'prod-ac8a']],
      }),
    sdks: z
      .array(ProjectApplicationSdkSchemaSchema)
      .meta({ description: 'The SDKs that the application is using.' }),
  })
  .meta({ description: 'A project application instance.' })

export type ProjectApplicationSchema = z.infer<typeof ProjectApplicationSchemaSchema>

export const ProjectApplicationsSchemaSchema = z
  .object({
    total: z
      .int()
      .meta({ description: 'The total number of project applications.', examples: [50] }),
    applications: z
      .array(ProjectApplicationSchemaSchema)
      .meta({ description: 'All applications defined for a specific project.' }),
  })
  .meta({ description: 'A list of project applications' })

export type ProjectApplicationsSchema = z.infer<typeof ProjectApplicationsSchemaSchema>

export const ProjectDoraMetricsSchemaSchema = z
  .strictObject({
    projectAverage: z
      .number()
      .meta({
        description:
          'The average time it takes a feature flag to be enabled in production. The measurement unit is days.',
      })
      .exactOptional(),
    features: z
      .array(DoraFeaturesSchemaSchema)
      .meta({
        description:
          'An array of objects containing feature flag name and timeToProduction values. The measurement unit of timeToProduction is days.',
      }),
  })
  .meta({ description: 'A projects dora metrics' })

export type ProjectDoraMetricsSchema = z.infer<typeof ProjectDoraMetricsSchemaSchema>

export const ProjectFeatureEnvironmentSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: 'The name of the environment', examples: ['my-dev-env'] }),
    type: z
      .string()
      .meta({ description: 'The type of the environment', examples: ['development'] }),
    enabled: z
      .boolean()
      .meta({
        description: '`true` if the feature is enabled for the environment, otherwise `false`.',
        examples: [true],
      }),
    sortOrder: z
      .number()
      .meta({
        description: 'The sort order of the feature environment in the feature environments list',
        examples: [3],
      }),
    variantCount: z.number().meta({ description: 'The number of defined variants' }),
    lastSeenAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date when metrics where last collected for the feature environment',
        examples: ['2023-01-28T16:21:39.975Z'],
      }),
    hasStrategies: z
      .boolean()
      .meta({ description: 'Whether the feature has any strategies defined.' })
      .exactOptional(),
    hasEnabledStrategies: z
      .boolean()
      .meta({ description: 'Whether the feature has any enabled strategies defined.' })
      .exactOptional(),
  })
  .meta({ description: 'A detailed description of the feature environment' })

export type ProjectFeatureEnvironmentSchema = z.infer<typeof ProjectFeatureEnvironmentSchemaSchema>

export const ProjectFeatureSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: 'Unique feature name', examples: ['disable-comments'] }),
    type: z
      .string()
      .meta({
        description:
          'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
        examples: ['kill-switch'],
      }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'Detailed description of the feature',
        examples: ['Controls disabling of the comments section in case of an incident'],
      }),
    stale: z
      .boolean()
      .meta({
        description:
          '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
        examples: [false],
      }),
    favorite: z
      .boolean()
      .meta({
        description: '`true` if the feature was favorited, otherwise `false`.',
        examples: [true],
      }),
    impressionData: z
      .boolean()
      .meta({
        description:
          '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
        examples: [false],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date the feature was created',
        examples: ['2023-01-28T15:21:39.975Z'],
      }),
    environments: z
      .array(ProjectFeatureEnvironmentSchemaSchema)
      .meta({ description: 'The list of environments where the feature can be used' }),
    tags: z
      .array(TagSchemaSchema)
      .nullable()
      .meta({ description: 'The list of feature tags' })
      .exactOptional(),
  })
  .meta({ description: 'A project feature flag definition' })

export type ProjectFeatureSchema = z.infer<typeof ProjectFeatureSchemaSchema>

export const ProjectFeaturesSchemaSchema = z
  .strictObject({
    version: z.int().meta({ description: "The version of the feature's schema" }),
    features: z.array(ProjectFeatureSchemaSchema).meta({ description: 'A list of features' }),
  })
  .meta({ description: 'A list of features in a project', deprecated: true })

export type ProjectFeaturesSchema = z.infer<typeof ProjectFeaturesSchemaSchema>

export const ProjectFlagCreatorsSchemaSchema = z
  .array(
    z.strictObject({
      id: z.int().meta({ description: 'The user id.', examples: [50] }),
      name: z
        .string()
        .meta({
          description:
            "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
          examples: ['User'],
        }),
    }),
  )
  .meta({ description: 'A list of project flag creators' })

export type ProjectFlagCreatorsSchema = z.infer<typeof ProjectFlagCreatorsSchemaSchema>

export const ProjectInsightsSchemaSchema = z
  .strictObject({
    stats: ProjectStatsSchemaSchema.meta({ description: 'Project statistics' }),
    health: z
      .object({
        rating: z
          .int()
          .meta({
            description:
              "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
            examples: [95],
          }),
        activeCount: z
          .number()
          .meta({ description: 'The number of active feature flags.', examples: [12] }),
        potentiallyStaleCount: z
          .number()
          .meta({ description: 'The number of potentially stale feature flags.', examples: [5] }),
        staleCount: z
          .number()
          .meta({ description: 'The number of stale feature flags.', examples: [10] }),
      })
      .meta({
        description: 'Use `technicalDebt` instead. Summary of the project health',
        deprecated: true,
      }),
    technicalDebt: z
      .object({
        rating: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
            examples: [25],
          }),
        activeCount: z
          .number()
          .meta({ description: 'The number of active feature flags.', examples: [12] }),
        potentiallyStaleCount: z
          .number()
          .meta({ description: 'The number of potentially stale feature flags.', examples: [5] }),
        staleCount: z
          .number()
          .meta({ description: 'The number of stale feature flags.', examples: [10] }),
      })
      .meta({ description: 'Summary of the projects technical debt' }),
    leadTime: ProjectDoraMetricsSchemaSchema.meta({ description: 'Lead time (DORA) metrics' }),
    featureTypeCounts: z
      .array(FeatureTypeCountSchemaSchema)
      .meta({ description: 'The number of features of each type' }),
    members: z
      .object({
        currentMembers: z
          .number()
          .meta({ description: 'The number of total project members', examples: [10] }),
        change: z
          .number()
          .meta({
            description:
              'The change in the number of project members compared to the previous month',
            examples: [10],
          }),
      })
      .meta({ description: 'Active/inactive users summary' }),
  })
  .meta({
    description:
      'A high-level overview of a project insights. It contains information such as project statistics, overall health, types of flags, members overview, change requests overview.',
  })

export type ProjectInsightsSchema = z.infer<typeof ProjectInsightsSchemaSchema>

export const ProjectLinkTemplateSchemaSchema = z
  .strictObject({
    title: z
      .string()
      .nullable()
      .meta({ description: 'The title of the link.', examples: ['Code search'] })
      .exactOptional(),
    urlTemplate: z
      .string()
      .meta({
        description:
          'The URL to use as a template. Can contain {{project}} or {{feature}} as placeholders.',
        examples: [
          'https://github.com/search?type=code&q=repo%3AUnleash%2F{{project}}+{{feature}}',
        ],
      }),
  })
  .meta({
    description: 'A template for a link that can be automatically added to new feature flags.',
  })

export type ProjectLinkTemplateSchema = z.infer<typeof ProjectLinkTemplateSchemaSchema>

export const ProjectOverviewSchemaSchema = z
  .strictObject({
    stats: ProjectStatsSchemaSchema.meta({ description: 'Project statistics' }).exactOptional(),
    version: z
      .int()
      .meta({
        description: 'The schema version used to describe the project overview',
        examples: [1],
      }),
    name: z.string().meta({ description: 'The name of this project', examples: ['dx-squad'] }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'Additional information about the project',
        examples: ['DX squad feature release'],
      })
      .exactOptional(),
    defaultStickiness: z
      .string()
      .meta({
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        examples: ['userId'],
      })
      .exactOptional(),
    mode: z
      .enum(['open', 'protected', 'private'])
      .meta({
        description:
          "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
        examples: ['open'],
      })
      .exactOptional(),
    featureLimit: z
      .number()
      .nullable()
      .meta({
        description: 'A limit on the number of features allowed in the project. Null if no limit.',
        examples: [100],
      })
      .exactOptional(),
    featureNaming: CreateFeatureNamingPatternSchemaSchema.exactOptional(),
    linkTemplates: z
      .array(ProjectLinkTemplateSchemaSchema)
      .meta({
        description:
          'A list of templates for links that will be automatically added to new feature flags.',
      })
      .exactOptional(),
    members: z
      .number()
      .meta({ description: 'The number of members this project has', examples: [4] })
      .exactOptional(),
    health: z
      .number()
      .meta({ description: 'Use `technicalDebt` instead.', examples: [50], deprecated: true })
      .exactOptional(),
    technicalDebt: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
        examples: [25],
      })
      .exactOptional(),
    environments: z
      .array(ProjectEnvironmentSchemaSchema)
      .meta({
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
      })
      .exactOptional(),
    featureTypeCounts: z
      .array(FeatureTypeCountSchemaSchema)
      .meta({ description: 'The number of features of each type that are in this project' })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the project was last updated.',
        examples: ['2023-02-10T08:36:35.262Z'],
      })
      .exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the project was archived.',
        examples: ['2023-02-10T08:36:35.262Z'],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the project was created.',
        examples: ['2023-02-10T08:36:35.262Z'],
      })
      .exactOptional(),
    favorite: z
      .boolean()
      .meta({
        description: '`true` if the project was favorited, otherwise `false`.',
        examples: [true],
      })
      .exactOptional(),
    onboardingStatus: OnboardingStatusSchemaSchema,
  })
  .meta({
    description:
      'A high-level overview of a project. It contains information such as project statistics, the name of the project, what members and what features it contains, etc.',
  })

export type ProjectOverviewSchema = z.infer<typeof ProjectOverviewSchemaSchema>

export const ProjectSchemaSchema = z
  .strictObject({
    id: z.string().meta({ description: 'The id of this project', examples: ['dx-squad'] }),
    name: z.string().meta({ description: 'The name of this project', examples: ['DX-Squad'] }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'Additional information about the project',
        examples: ['DX squad feature release'],
        deprecated: true,
      })
      .exactOptional(),
    health: z
      .number()
      .meta({
        description: "An indicator of the project's health on a scale from 0 to 100",
        examples: [50],
        deprecated: true,
      })
      .exactOptional(),
    technicalDebt: z
      .number()
      .min(0)
      .max(100)
      .meta({
        description:
          "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
        examples: [25],
        deprecated: true,
      })
      .exactOptional(),
    featureCount: z
      .number()
      .meta({ description: 'The number of features this project has', examples: [10] })
      .exactOptional(),
    staleFeatureCount: z
      .number()
      .meta({
        description: 'The number of stale features this project has',
        examples: [10],
        deprecated: true,
      })
      .exactOptional(),
    potentiallyStaleFeatureCount: z
      .number()
      .meta({
        description: 'The number of potentially stale features this project has',
        examples: [10],
        deprecated: true,
      })
      .exactOptional(),
    memberCount: z
      .number()
      .meta({ description: 'The number of members this project has', examples: [4] })
      .exactOptional(),
    cleanupCount: z
      .number()
      .meta({
        description:
          'The number of features in this project that have completed their lifecycle and are ready for cleanup',
        examples: [3],
      })
      .exactOptional(),
    onboardingStatus: OnboardingStatusSchemaSchema.exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When this project was created.', examples: ['2023-07-27T12:12:28Z'] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When this project was last updated.',
        examples: ['2023-07-28T12:12:28Z'],
        deprecated: true,
      })
      .exactOptional(),
    lastUpdatedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When this project was last updated.',
        examples: ['2023-07-28T12:12:28Z'],
      })
      .exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When this project was archived.', examples: ['2023-07-28T12:12:28Z'] })
      .exactOptional(),
    favorite: z
      .boolean()
      .meta({
        description: '`true` if the project was favorited, otherwise `false`.',
        examples: [true],
      })
      .exactOptional(),
    mode: z
      .enum(['open', 'protected', 'private'])
      .meta({
        description:
          "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
        examples: ['open'],
      })
      .exactOptional(),
    defaultStickiness: z
      .string()
      .meta({
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        examples: ['userId'],
        deprecated: true,
      })
      .exactOptional(),
    avgTimeToProduction: z
      .number()
      .meta({
        description:
          'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
        examples: [10],
        deprecated: true,
      })
      .exactOptional(),
    lastReportedFlagUsage: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'Across all flags in your project this is the last time usage metrics where reported from connected applications.',
        examples: ['2023-07-28T12:12:28Z'],
      })
      .exactOptional(),
    owners: z
      .xor([
        z
          .array(
            z.union([
              z.object({
                ownerType: z.literal('user'),
                name: z.string().meta({ examples: ['User Name'] }),
                imageUrl: z
                  .string()
                  .nullable()
                  .meta({ examples: ['https://example.com/image.jpg'] })
                  .exactOptional(),
                email: z
                  .string()
                  .nullable()
                  .meta({ examples: ['user@example.com'] })
                  .exactOptional(),
              }),
              z.object({
                ownerType: z.literal('group'),
                name: z.string().meta({ examples: ['Group Name'] }),
              }),
            ]),
          )
          .min(1),
        z.array(z.object({ ownerType: z.literal('system') })).length(1),
      ])
      .meta({
        description:
          'The users and/or groups that have the "owner" role in this project. If no such users or groups exist, the list will contain the "system" owner instead.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'A definition of the project used for projects listing purposes' })

export type ProjectSchema = z.infer<typeof ProjectSchemaSchema>

export const ProjectStatusSchemaSchema = z
  .strictObject({
    activityCountByDate: ProjectActivitySchemaSchema.meta({
      description:
        'Array of activity records with date and count, representing the project’s daily activity statistics.',
    }),
    health: z
      .strictObject({
        current: z
          .int()
          .min(0)
          .meta({
            description:
              "The project's current health score, based on the ratio of healthy flags to stale and potentially stale flags.",
            examples: [100],
          }),
      })
      .meta({ description: "Information about the project's health rating" }),
    technicalDebt: z
      .strictObject({
        current: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              "The project's current health score, based on the ratio of healthy flags to stale and potentially stale flags.",
            examples: [100],
          }),
      })
      .meta({ description: "Information about the project's health rating" }),
    resources: z
      .strictObject({
        apiTokens: z
          .int()
          .min(0)
          .meta({ description: 'The number of API tokens created specifically for this project.' }),
        members: z
          .int()
          .min(0)
          .meta({
            description:
              'The number of users who have been granted roles in this project. Does not include users who have access via groups.',
          }),
        segments: z
          .int()
          .min(0)
          .meta({ description: 'The number of segments that are scoped to this project.' }),
      })
      .meta({ description: 'Key resources within the project' }),
    staleFlags: z
      .strictObject({
        total: z
          .int()
          .min(0)
          .meta({
            description:
              'The total number of flags in this project that are stale or potentially stale.',
          }),
      })
      .meta({ description: 'Information on stale and potentially stale flags in this project.' }),
    lifecycleSummary: z
      .strictObject({
        initial: z
          .strictObject({
            averageDays: z
              .number()
              .nullable()
              .meta({
                description:
                  "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
                examples: [5],
              }),
            currentFlags: z
              .int()
              .meta({
                description: 'The number of feature flags currently in a stage in this project.',
                examples: [10],
              }),
          })
          .meta({ description: 'Statistics on feature flags in a given stage in this project.' }),
        preLive: z
          .strictObject({
            averageDays: z
              .number()
              .nullable()
              .meta({
                description:
                  "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
                examples: [5],
              }),
            currentFlags: z
              .int()
              .meta({
                description: 'The number of feature flags currently in a stage in this project.',
                examples: [10],
              }),
          })
          .meta({ description: 'Statistics on feature flags in a given stage in this project.' }),
        live: z
          .strictObject({
            averageDays: z
              .number()
              .nullable()
              .meta({
                description:
                  "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
                examples: [5],
              }),
            currentFlags: z
              .int()
              .meta({
                description: 'The number of feature flags currently in a stage in this project.',
                examples: [10],
              }),
          })
          .meta({ description: 'Statistics on feature flags in a given stage in this project.' }),
        completed: z
          .strictObject({
            averageDays: z
              .number()
              .nullable()
              .meta({
                description:
                  "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
                examples: [5],
              }),
            currentFlags: z
              .int()
              .meta({
                description: 'The number of feature flags currently in a stage in this project.',
                examples: [10],
              }),
          })
          .meta({ description: 'Statistics on feature flags in a given stage in this project.' }),
        archived: z
          .strictObject({
            currentFlags: z
              .int()
              .meta({
                description:
                  'The number of archived feature flags in this project. If a flag is deleted permanently, it will no longer be counted as part of this statistic.',
                examples: [10],
              }),
            last30Days: z
              .int()
              .meta({
                description:
                  'The number of flags in this project that have been changed over the last 30 days.',
                examples: [5],
              }),
          })
          .meta({ description: 'Information on archived flags in this project.' }),
      })
      .meta({ description: 'Feature flag lifecycle statistics for this project.' }),
  })
  .meta({
    description:
      'Schema representing the overall status of a project, including an array of activity records. Each record in the activity array contains a date and a count, providing a snapshot of the project’s activity level over time.',
  })

export type ProjectStatusSchema = z.infer<typeof ProjectStatusSchemaSchema>

export const ProjectsSchemaSchema = z
  .strictObject({
    version: z
      .int()
      .meta({
        description: 'The schema version used to represent the project data.',
        examples: [1],
      }),
    projects: z
      .array(ProjectSchemaSchema)
      .meta({ description: 'A list of projects in the Unleash instance' }),
  })
  .meta({ description: 'An overview of all the projects in the Unleash instance' })

export type ProjectsSchema = z.infer<typeof ProjectsSchemaSchema>

export const PublicSignupTokenCreateSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: "The token's name." }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ description: "The token's expiration date." }),
  })
  .meta({
    description:
      'Used for creating a [public invite link](https://docs.getunleash.io/concepts/public-signup#public-sign-up-tokens)',
  })

export type PublicSignupTokenCreateSchema = z.infer<typeof PublicSignupTokenCreateSchemaSchema>

export const PublicSignupTokenSchemaSchema = z
  .strictObject({
    secret: z
      .string()
      .meta({
        description:
          'The actual value of the token. This is the part that is used by Unleash to create an invite link',
        examples: ['a3c84b25409ea8ca1782ef17f94a42fc'],
      }),
    url: z
      .string()
      .nullable()
      .meta({
        description:
          'The public signup link for the token. Users who follow this link will be taken to a signup page where they can create an Unleash user.',
        examples: [
          'https://sandbox.getunleash.io/enterprise/new-user?invite=a3c84b25409ea8ca1782ef17f94a42fc',
        ],
      }),
    name: z
      .string()
      .meta({
        description: "The token's name. Only for displaying in the UI",
        examples: ['Invite public viewers'],
      }),
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether the token is active. This property will always be `false` for a token that has expired.',
        examples: [true],
      }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time when the token will expire.',
        examples: ['2023-04-12T11:13:31.960Z'],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the token was created.', examples: ['2023-04-12T11:13:31.960Z'] }),
    createdBy: z
      .string()
      .nullable()
      .meta({ description: "The creator's email or username", examples: ['someone@example.com'] }),
    users: z
      .array(UserSchemaSchema)
      .nullable()
      .meta({ description: 'Array of users that have signed up using the token.' })
      .exactOptional(),
    role: RoleSchemaSchema.meta({
      description: 'Users who sign up using this token will be given this role.',
    }),
  })
  .meta({
    description:
      'Used for transporting a [public invite link](https://docs.getunleash.io/concepts/public-signup#public-sign-up-tokens)',
  })

export type PublicSignupTokenSchema = z.infer<typeof PublicSignupTokenSchemaSchema>

export const PublicSignupTokenUpdateSchemaSchema = z
  .strictObject({
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ description: "The token's expiration date.", examples: ['2023-04-11T15:46:56Z'] })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Whether the token is active or not.', examples: [true] })
      .exactOptional(),
  })
  .meta({
    description:
      "Used by Unleash for updating a token's expiration date or, when deleting the invite link, it's status",
  })

export type PublicSignupTokenUpdateSchema = z.infer<typeof PublicSignupTokenUpdateSchemaSchema>

export const PublicSignupTokensSchemaSchema = z
  .strictObject({
    tokens: z
      .array(PublicSignupTokenSchemaSchema)
      .meta({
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
  })
  .meta({ description: 'A wrapper object containing all the public signup tokens' })

export type PublicSignupTokensSchema = z.infer<typeof PublicSignupTokensSchemaSchema>

export const PushVariantsSchemaSchema = z
  .object({
    variants: z
      .array(VariantSchemaSchema)
      .meta({ description: 'The variants to write to the provided environments' })
      .exactOptional(),
    environments: z
      .array(z.string())
      .meta({ description: 'The enviromnents to write the provided variants to' })
      .exactOptional(),
  })
  .meta({ description: 'Data used when copying variants into a new environment.' })

export type PushVariantsSchema = z.infer<typeof PushVariantsSchemaSchema>

export const ReadyCheckSchemaSchema = z
  .strictObject({
    health: z
      .literal('GOOD')
      .meta({
        description:
          'The readiness state this Unleash instance is in. GOOD if the server is up and running. If the server is unhealthy you will get an unsuccessful http response.',
        examples: ['GOOD'],
      }),
  })
  .meta({
    description:
      'Used by service orchestrators to decide whether this Unleash instance should be considered ready to serve requests.',
  })

export type ReadyCheckSchema = z.infer<typeof ReadyCheckSchemaSchema>

export const RecordUiErrorSchemaSchema = z
  .object({
    errorMessage: z.string().meta({ description: 'The error message' }),
    errorStack: z.string().meta({ description: 'The stack trace of the error' }).exactOptional(),
  })
  .meta({ description: 'An object representing an error from the UI' })

export type RecordUiErrorSchema = z.infer<typeof RecordUiErrorSchemaSchema>

export const ReleasePlanTemplateIdSchemaSchema = z
  .strictObject({
    templateId: z
      .string()
      .meta({
        description: "The release plan template's ID. Release template IDs are ulids.",
        examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
      }),
  })
  .meta({
    description:
      'Schema for creating a release plan for a feature flag environment by copying and applying the configuration from a release plan template.',
  })

export type ReleasePlanTemplateIdSchema = z.infer<typeof ReleasePlanTemplateIdSchemaSchema>

export const ReleasePlanTemplateSchemaSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description: "The release plan/template's ID. Release template IDs are ulids.",
        examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
      }),
    discriminator: z
      .literal('template')
      .meta({
        description: 'A field to distinguish between release plans and release templates.',
        examples: ['template'],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the release template.', examples: ['My release plan'] }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A description of the release template.',
        examples: ['This is my release plan'],
      })
      .exactOptional(),
    project: z
      .string()
      .nullable()
      .meta({
        description:
          'The project this release template belongs to. `null` for global release templates available in all projects.',
        examples: ['my-project'],
      })
      .exactOptional(),
    createdByUserId: z
      .number()
      .meta({
        description: 'Release template: The ID of the user who created this template.',
        examples: [53],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time that the release template was created.',
        examples: ['2022-01-01T00:00:00Z'],
      }),
    milestones: z
      .array(ReleasePlanMilestoneSchemaSchema)
      .meta({ description: 'A list of the milestones in this release template.' })
      .exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time that the release template was archived.',
        examples: ['2022-01-01T00:00:00Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Schema representing the creation of a release template.' })

export type ReleasePlanTemplateSchema = z.infer<typeof ReleasePlanTemplateSchemaSchema>

export const ReleasePlanTemplatesSchemaSchema = z
  .array(ReleasePlanTemplateSchemaSchema)
  .meta({ description: 'A collection of release plan templates' })

export type ReleasePlanTemplatesSchema = z.infer<typeof ReleasePlanTemplatesSchemaSchema>

export const ReleasePlansSchemaSchema = z
  .array(ReleasePlanSchemaSchema)
  .meta({ description: 'A collection of release plans' })

export type ReleasePlansSchema = z.infer<typeof ReleasePlansSchemaSchema>

export const RenameTagSchemaSchema = z
  .strictObject({
    value: z
      .string()
      .regex(/^\s*\S.{0,48}\S\s*$/)
      .meta({
        description:
          'The new value of the tag. The value must be between 2 and 50 characters long. If the value already exists for the same tag type, the two tags are merged. Leading and trailing whitespace is ignored and will be trimmed before saving the tag value.',
        examples: ['a-new-tag-value'],
      }),
  })
  .meta({
    description:
      'The new value for an existing [tag](https://docs.getunleash.io/concepts/feature-flags#tags)',
  })

export type RenameTagSchema = z.infer<typeof RenameTagSchemaSchema>

export const RequestsPerSecondSchemaSchema = z
  .object({
    status: z
      .enum(['success', 'failure'])
      .meta({
        description: 'Whether the query against prometheus succeeded or failed',
        examples: ['success'],
      })
      .exactOptional(),
    data: z
      .object({
        resultType: z
          .enum(['matrix', 'vector', 'scalar', 'string'])
          .meta({ description: 'Prometheus compatible result type.', examples: ['vector'] })
          .exactOptional(),
        result: z
          .array(
            z
              .object({
                metric: z
                  .object({
                    appName: z
                      .string()
                      .meta({
                        description: 'Name of the application this metric relates to',
                        examples: ['mySdk'],
                      })
                      .exactOptional(),
                    endpoint: z
                      .string()
                      .meta({
                        description: 'Which endpoint has been accessed',
                        examples: ['/api/frontend'],
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'A key value set representing the metric' })
                  .exactOptional(),
                values: z
                  .array(
                    z
                      .array(
                        z.union([
                          z
                            .string()
                            .meta({ description: 'An identifier for the line in the graph' }),
                          z
                            .number()
                            .meta({ description: 'The number of requests at this point in time' }),
                        ]),
                      )
                      .meta({
                        description:
                          'Either the x axis represented as a number or the y axis represented as a string',
                      }),
                  )
                  .meta({
                    description:
                      'An array of arrays. Each element of the array is an array of size 2 consisting of the 2 axis for the graph: in position zero the x axis represented as a number and position one the y axis represented as string',
                  })
                  .exactOptional(),
              })
              .meta({
                description: 'A representation of a single metric to build a line in a graph',
              }),
          )
          .meta({
            description:
              'An array of values per metric. Each one represents a line in the graph labeled by its metric name',
          })
          .exactOptional(),
      })
      .meta({ description: 'The query result from prometheus' })
      .exactOptional(),
  })
  .meta({
    description: 'Statistics for usage of Unleash, formatted so it can easily be used in a graph',
  })

export type RequestsPerSecondSchema = z.infer<typeof RequestsPerSecondSchemaSchema>

export const RequestsPerSecondSegmentedSchemaSchema = z
  .object({
    clientMetrics: RequestsPerSecondSchemaSchema.exactOptional(),
    adminMetrics: RequestsPerSecondSchemaSchema.exactOptional(),
  })
  .meta({ description: 'Get usage metrics separated by client and admin paths' })

export type RequestsPerSecondSegmentedSchema = z.infer<
  typeof RequestsPerSecondSegmentedSchemaSchema
>

export const ResetPasswordSchemaSchema = z
  .strictObject({
    resetPasswordUrl: z
      .url()
      .meta({
        description: 'A URL pointing to a location where the user can reset their password',
        examples: ['https://unleash.reset.com'],
      }),
  })
  .meta({ description: 'Data used to provide users a way to reset their passwords.' })

export type ResetPasswordSchema = z.infer<typeof ResetPasswordSchemaSchema>

export const ResourceLimitsSchemaSchema = z
  .strictObject({
    segmentValues: z
      .int()
      .meta({ description: 'The maximum number of values per segment allowed.', examples: [10] }),
    strategySegments: z
      .int()
      .meta({ description: 'The maximum number of strategy segments allowed.', examples: [10] }),
    actionSetActions: z
      .int()
      .meta({
        description: 'The maximum number of actions per action set allowed.',
        examples: [10],
      }),
    actionSetsPerProject: z
      .int()
      .meta({
        description: 'The maximum number of action set definitions per project allowed.',
        examples: [10],
      }),
    actionSetFilters: z
      .int()
      .meta({
        description: 'The maximum number of filters per action set allowed.',
        examples: [10],
      }),
    actionSetFilterValues: z
      .int()
      .meta({
        description: 'The maximum number of filter values inside an action set allowed.',
        examples: [10],
      }),
    signalEndpoints: z
      .int()
      .meta({ description: 'The maximum number of signal endpoints allowed.', examples: [10] }),
    signalTokensPerEndpoint: z
      .int()
      .meta({
        description: 'The maximum number of signal tokens per endpoint allowed.',
        examples: [10],
      }),
    featureEnvironmentStrategies: z
      .int()
      .meta({
        description: 'The maximum number of feature environment strategies allowed.',
        examples: [30],
      }),
    constraintValues: z
      .int()
      .meta({
        description: 'The maximum number of values for a single constraint.',
        examples: [250],
      }),
    constraints: z
      .int()
      .meta({
        description: 'The maximum number of constraints in a single strategy.',
        examples: [30],
      }),
    environments: z
      .int()
      .min(1)
      .meta({ description: 'The maximum number of environments allowed.', examples: [50] }),
    apiTokens: z
      .int()
      .min(0)
      .meta({
        description:
          'The maximum number of SDK and admin API tokens you can have at the same time. This limit applies only to backend and frontend SDK tokens and to admin tokens. Personal access tokens are not subject to this limit. The limit applies to the total number of tokens across all projects in your organization.',
        examples: [2000],
      }),
    projects: z
      .int()
      .min(1)
      .meta({ description: 'The maximum number of projects allowed.', examples: [500] }),
    segments: z
      .int()
      .meta({ description: 'The maximum number of segments allowed.', examples: [300] }),
    featureFlags: z
      .int()
      .min(1)
      .meta({
        description:
          'The maximum number of feature flags you can have at the same time. Archived flags do not count towards this limit.',
        examples: [5000],
      }),
    releaseTemplates: z
      .int()
      .meta({ description: 'The maximum number of release templates allowed.', examples: [5] }),
    readOnlyUsers: z
      .int()
      .min(0)
      .meta({ description: 'The maximum number of read-only users allowed.', examples: [50] })
      .exactOptional(),
  })
  .meta({ description: 'A map of resource names and their limits.' })

export type ResourceLimitsSchema = z.infer<typeof ResourceLimitsSchemaSchema>

export const RolesSchemaSchema = z
  .strictObject({
    version: z
      .int()
      .min(1)
      .meta({ description: 'The version of the role schema used', examples: [1] }),
    roles: z.array(RoleSchemaSchema).meta({ description: 'A list of roles' }),
  })
  .meta({ description: 'A list of roles' })

export type RolesSchema = z.infer<typeof RolesSchemaSchema>

export const SearchFeaturesSchemaSchema = z
  .strictObject({
    features: z
      .array(FeatureSearchResponseSchemaSchema)
      .meta({
        description:
          'The full list of features in this project matching search and filter criteria.',
      }),
    total: z
      .number()
      .meta({
        description: 'Total count of the features matching search and filter criteria',
        examples: [10],
      })
      .exactOptional(),
  })
  .meta({ description: 'A list of features matching search and filter criteria.' })

export type SearchFeaturesSchema = z.infer<typeof SearchFeaturesSchemaSchema>

export const SegmentSchemaSchema = z
  .strictObject({
    id: z.number().meta({ description: "The segment's id." }),
    name: z
      .string()
      .meta({ description: 'The name of the segment.', examples: ['segment A'] })
      .exactOptional(),
    constraints: z
      .array(ConstraintSchemaSchema)
      .meta({
        description: 'List of constraints that determine which users are part of the segment',
      }),
    description: z
      .string()
      .nullable()
      .meta({ description: 'The description of the segment.', examples: ['Segment A description'] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The time the segment was created as a RFC 3339-conformant timestamp.',
        examples: ['2023-07-05T12:56:00.000Z'],
      })
      .exactOptional(),
    createdBy: z
      .string()
      .meta({ description: 'Which user created this segment', examples: ['johndoe'] })
      .exactOptional(),
    project: z
      .string()
      .nullable()
      .meta({
        description: 'The project the segment relates to, if applicable.',
        examples: ['default'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a segment of users defined by a set of constraints.' })

export type SegmentSchema = z.infer<typeof SegmentSchemaSchema>

export const SegmentStrategiesSchemaSchema = z
  .strictObject({
    strategies: z
      .array(
        z.object({
          id: z
            .string()
            .meta({
              description: 'The ID of the strategy',
              examples: ['e465c813-cffb-4232-b184-82b1d6fe9d3d'],
            }),
          featureName: z
            .string()
            .meta({
              description: 'The name of the feature flag that this strategy belongs to.',
              examples: ['new-signup-flow'],
            }),
          projectId: z
            .string()
            .meta({
              description: 'The ID of the project that the strategy belongs to.',
              examples: ['red-vista'],
            }),
          environment: z
            .string()
            .meta({
              description: 'The ID of the environment that the strategy belongs to.',
              examples: ['development'],
            }),
          strategyName: z
            .string()
            .meta({
              description: "The name of the strategy's type.",
              examples: ['flexibleRollout'],
            }),
        }),
      )
      .meta({ description: 'The list of strategies' }),
    changeRequestStrategies: z
      .array(
        z.object({
          id: z
            .string()
            .meta({
              description:
                "The ID of the strategy. Not present on new strategies that haven't been added to the feature flag yet.",
              examples: ['e465c813-cffb-4232-b184-82b1d6fe9d3d'],
            })
            .exactOptional(),
          featureName: z
            .string()
            .meta({
              description: 'The name of the feature flag that this strategy belongs to.',
              examples: ['new-signup-flow'],
            }),
          projectId: z
            .string()
            .meta({
              description: 'The ID of the project that the strategy belongs to.',
              examples: ['red-vista'],
            }),
          environment: z
            .string()
            .meta({
              description: 'The ID of the environment that the strategy belongs to.',
              examples: ['development'],
            }),
          strategyName: z
            .string()
            .meta({
              description: "The name of the strategy's type.",
              examples: ['flexibleRollout'],
            }),
        }),
      )
      .meta({
        description: 'A list of strategies that use this segment in active change requests.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A collection of strategies belonging to a specified segment.' })

export type SegmentStrategiesSchema = z.infer<typeof SegmentStrategiesSchemaSchema>

export const SegmentsSchemaSchema = z
  .object({
    segments: z
      .array(AdminSegmentSchemaSchema)
      .meta({ description: 'A list of segments' })
      .exactOptional(),
  })
  .meta({
    description:
      'Data containing a list of [segments](https://docs.getunleash.io/concepts/segments)',
  })

export type SegmentsSchema = z.infer<typeof SegmentsSchemaSchema>

export const SessionKeepAliveSchemaSchema = z
  .strictObject({
    expiresInMs: z
      .int()
      .min(0)
      .meta({
        description:
          'Milliseconds until the session ends, whichever of the idle window and the maximum age runs out first. Reporting activity moves the idle one; nothing moves the maximum age, which is counted down whether or not an idle window is configured.',
        examples: [900000],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'What is left of the calling session, as a duration rather than a point in time, so that a wrong clock on the caller cannot matter.',
  })

export type SessionKeepAliveSchema = z.infer<typeof SessionKeepAliveSchemaSchema>

export const SetCorsSchemaSchema = z
  .strictObject({
    frontendApiOrigins: z
      .array(z.string())
      .meta({
        description: 'The list of origins that the front-end API should accept requests from.',
        examples: [['*']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Unleash CORS configuration.' })

export type SetCorsSchema = z.infer<typeof SetCorsSchemaSchema>

export const SetStrategySortOrderSchemaSchema = z
  .array(
    z
      .strictObject({
        id: z
          .string()
          .meta({
            description: 'The ID of the strategy',
            examples: ['9c40958a-daac-400e-98fb-3bb438567008'],
          }),
        sortOrder: z
          .number()
          .meta({ description: 'The new sort order of the strategy', examples: [1] }),
      })
      .meta({ description: 'A strategy with its new sort order' }),
  )
  .meta({ description: 'An array of strategies with their new sort order' })

export type SetStrategySortOrderSchema = z.infer<typeof SetStrategySortOrderSchemaSchema>

export const SignupDataSchemaSchema = z
  .strictObject({
    shouldSetPassword: z
      .boolean()
      .meta({
        description: 'Whether the user should set a password as part of the signup process.',
        examples: [false],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "The user's name.", examples: ['Mark Scout'] })
      .exactOptional(),
    companyRole: z
      .string()
      .meta({ description: 'The role of the user within the company.', examples: ['Developer'] })
      .exactOptional(),
    companyName: z
      .string()
      .meta({ description: 'The name of the company.', examples: ['Lumon Industries'] })
      .exactOptional(),
    companyIsNA: z
      .boolean()
      .meta({ description: 'Whether the company is based in North America.', examples: [true] })
      .exactOptional(),
    productUpdatesEmailConsent: z
      .boolean()
      .meta({
        description: 'Whether the user has consented to receive product update emails.',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'An object describing the user and company signup data.' })

export type SignupDataSchema = z.infer<typeof SignupDataSchemaSchema>

export const SortOrderSchemaSchema = z
  .record(
    z.string(),
    z
      .int()
      .meta({
        description: 'Sort order for the object whose ID is the key used for this property.',
        examples: [6],
      }),
  )
  .meta({ description: 'A map of object IDs and their corresponding sort orders.' })

export type SortOrderSchema = z.infer<typeof SortOrderSchemaSchema>

export const SplashRequestSchemaSchema = z
  .object({
    userId: z
      .int()
      .meta({ description: 'The ID of the user that was shown the splash screen.', examples: [1] }),
    splashId: z
      .string()
      .meta({
        description: 'The ID of the splash screen that was shown.',
        examples: ['new-splash-screen'],
      }),
  })
  .meta({ description: 'Data related to a user having seen a splash screen.' })

export type SplashRequestSchema = z.infer<typeof SplashRequestSchemaSchema>

export const SplashResponseSchemaSchema = z
  .strictObject({
    userId: z
      .int()
      .meta({ description: 'The ID of the user that was shown the splash screen.', examples: [1] }),
    splashId: z
      .string()
      .meta({
        description: 'The ID of the splash screen that was shown.',
        examples: ['new-splash-screen'],
      }),
    seen: z
      .boolean()
      .meta({
        description: 'Indicates whether the user has seen the splash screen or not.',
        examples: [true],
      }),
  })
  .meta({ description: 'Data related to a user having seen a splash screen.' })

export type SplashResponseSchema = z.infer<typeof SplashResponseSchemaSchema>

export const StrategySchemaSchema = z
  .strictObject({
    title: z
      .string()
      .nullable()
      .meta({
        description: 'An optional title for the strategy',
        examples: ['GradualRollout - Prod25'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name (type) of the strategy', examples: ['flexibleRollout'] }),
    displayName: z
      .string()
      .nullable()
      .meta({
        description: 'A human friendly name for the strategy',
        examples: ['Gradual Rollout'],
      }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A short description of the strategy',
        examples: ['Gradual rollout to logged in users'],
      }),
    editable: z
      .boolean()
      .meta({
        description:
          'Whether the strategy can be edited or not. Strategies bundled with Unleash cannot be edited.',
        examples: [true],
      }),
    deprecated: z.boolean().meta({ description: '', examples: [true] }),
    parameters: z
      .array(
        z.strictObject({
          name: z
            .string()
            .meta({ examples: ['percentage'] })
            .exactOptional(),
          type: z
            .string()
            .meta({ examples: ['percentage'] })
            .exactOptional(),
          description: z
            .string()
            .meta({ examples: ['Gradual rollout to logged in users'] })
            .exactOptional(),
          required: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
        }),
      )
      .meta({ description: 'A list of relevant parameters for each strategy' }),
  })
  .meta({
    description:
      'The [activation strategy](https://docs.getunleash.io/concepts/activation-strategies) schema',
  })

export type StrategySchema = z.infer<typeof StrategySchemaSchema>

export const StrategiesSchemaSchema = z
  .strictObject({
    version: z.literal(1).meta({ description: 'Version of the strategies schema', examples: [1] }),
    strategies: z.array(StrategySchemaSchema).meta({ description: 'List of strategies' }),
  })
  .meta({ description: 'List of strategies' })

export type StrategiesSchema = z.infer<typeof StrategiesSchemaSchema>

export const SubmitSignupDataSchemaSchema = z
  .strictObject({
    name: z
      .string()
      .meta({ description: "The user's name.", examples: ['Mark Scout'] })
      .exactOptional(),
    companyRole: z
      .string()
      .meta({ description: 'The role of the user within the company.', examples: ['Developer'] })
      .exactOptional(),
    companyName: z
      .string()
      .meta({ description: 'The name of the company.', examples: ['Lumon Industries'] })
      .exactOptional(),
    companyIsNA: z
      .boolean()
      .meta({ description: 'Whether the company is based in North America.', examples: [true] })
      .exactOptional(),
    productUpdatesEmailConsent: z
      .boolean()
      .meta({
        description: 'Whether the user has consented to receive product update emails.',
        examples: [true],
      })
      .exactOptional(),
    hearAboutUs: z
      .string()
      .meta({
        description: 'How the user heard about Unleash.',
        examples: ['Search Engine (Google, Bing, etc.)'],
      })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: "The user's new password.", examples: ['k!5As3HquUrQ'] })
      .exactOptional(),
  })
  .meta({ description: 'An object describing the user and company signup data submission.' })

export type SubmitSignupDataSchema = z.infer<typeof SubmitSignupDataSchemaSchema>

export const TagTypeWithUsageSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: 'The name of the tag type.', examples: ['color'] }),
    description: z
      .string()
      .meta({
        description: 'The description of the tag type.',
        examples: ['A tag type for describing the color of a tag.'],
      })
      .exactOptional(),
    icon: z
      .string()
      .nullable()
      .meta({ description: 'The icon of the tag type.', examples: ['not-really-used'] })
      .exactOptional(),
    color: z
      .string()
      .regex(/^#[0-9A-Fa-f]{6}$/)
      .nullable()
      .meta({ description: 'The hexadecimal color code for the tag type.', examples: ['#FFFFFF'] })
      .exactOptional(),
    valueCount: z
      .int()
      .min(0)
      .meta({ description: 'The number of values of this tag type.', examples: [12] })
      .exactOptional(),
    usedInProjects: z
      .int()
      .min(0)
      .meta({
        description:
          'The number of projects with at least one flag, active or archived, tagged with this tag type.',
        examples: [4],
      })
      .exactOptional(),
  })
  .meta({ description: 'A tag type with how widely it is used.' })

export type TagTypeWithUsageSchema = z.infer<typeof TagTypeWithUsageSchemaSchema>

export const TagTypesSchemaSchema = z
  .strictObject({
    version: z
      .int()
      .meta({
        description: 'The version of the schema used to model the tag types.',
        examples: [1],
      }),
    tagTypes: z.array(TagTypeWithUsageSchemaSchema).meta({ description: 'The list of tag types.' }),
  })
  .meta({
    description:
      'A list of tag types with a version number representing the schema used to model the tag types.',
  })

export type TagTypesSchema = z.infer<typeof TagTypesSchemaSchema>

export const TagValuesUsageSchemaSchema = z
  .strictObject({
    limit: z
      .int()
      .min(1)
      .meta({ description: 'The maximum number of values in this page.', examples: [50] }),
    offset: z
      .int()
      .min(0)
      .meta({ description: 'The number of values skipped before this page.', examples: [0] }),
    total: z
      .int()
      .min(0)
      .meta({ description: 'The number of values of this tag type.', examples: [12] }),
    tagValues: z
      .array(
        z.strictObject({
          value: z.string().meta({ description: 'The tag value.', examples: ['payments'] }),
          usedInActiveFeatures: z
            .int()
            .min(0)
            .meta({
              description:
                'The number of active flags with this tag, in projects the user can access.',
              examples: [3],
            }),
          usedInArchivedFeatures: z
            .int()
            .min(0)
            .meta({
              description:
                'The number of archived flags with this tag, in projects the user can access.',
              examples: [1],
            }),
        }),
      )
      .meta({ description: 'The tag values in this page, sorted by value.' }),
  })
  .meta({ description: 'A page of the values of a tag type, with how many flags use each value.' })

export type TagValuesUsageSchema = z.infer<typeof TagValuesUsageSchemaSchema>

export const TagWithVersionSchemaSchema = z
  .strictObject({
    version: z
      .int()
      .meta({ description: 'The version of the schema used to model the tag.', examples: [1] }),
    tag: TagSchemaSchema,
  })
  .meta({
    description: 'A tag with a version number representing the schema used to model the tag.',
  })

export type TagWithVersionSchema = z.infer<typeof TagWithVersionSchemaSchema>

export const UpdateTagsSchemaSchema = z
  .strictObject({
    addedTags: z.array(TagSchemaSchema).meta({ description: 'Tags to add to the feature.' }),
    removedTags: z.array(TagSchemaSchema).meta({ description: 'Tags to remove from the feature.' }),
  })
  .meta({
    description:
      "Represents a set of changes to a feature's tags, such as adding or removing tags.",
    examples: [
      {
        addedTags: [{ value: 'tag-to-add', type: 'simple' }],
        removedTags: [{ value: 'tag-to-remove', type: 'simple' }],
      },
    ],
  })

export type UpdateTagsSchema = z.infer<typeof UpdateTagsSchemaSchema>

export const TagsBulkAddSchemaSchema = z
  .strictObject({
    features: z
      .array(z.string().min(1))
      .meta({ description: 'The list of features that will be affected by the tag changes.' }),
    tags: UpdateTagsSchemaSchema.meta({
      description: 'The tag changes to be applied to the features.',
    }),
  })
  .meta({ description: 'Represents tag changes to be applied to a list of features.' })

export type TagsBulkAddSchema = z.infer<typeof TagsBulkAddSchemaSchema>

export const TagsSchemaSchema = z
  .strictObject({
    version: z.int().meta({ description: 'The version of the schema used to model the tags.' }),
    tags: z.array(TagSchemaSchema).meta({ description: 'A list of tags.' }),
  })
  .meta({ description: 'A list of tags with a version number' })

export type TagsSchema = z.infer<typeof TagsSchemaSchema>

export const TelemetrySettingsSchemaSchema = z
  .strictObject({
    versionInfoCollectionEnabled: z
      .boolean()
      .meta({
        description: 'Whether collection of version info is enabled/active.',
        examples: [true],
      }),
    featureInfoCollectionEnabled: z
      .boolean()
      .meta({
        description: 'Whether collection of feature usage metrics is enabled/active.',
        examples: [true],
      }),
  })
  .meta({
    description:
      'Contains information about which settings are configured for version info collection and feature usage collection.',
  })

export type TelemetrySettingsSchema = z.infer<typeof TelemetrySettingsSchemaSchema>

export const ToggleMaintenanceSchemaSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          '`true` if you want to activate maintenance mode, `false` if you want to deactivate it.',
        examples: [true],
      }),
  })
  .meta({ description: 'Data used when to activate or deactivate maintenance mode for Unleash.' })

export type ToggleMaintenanceSchema = z.infer<typeof ToggleMaintenanceSchemaSchema>

export const TokenStringListSchemaSchema = z
  .object({
    tokens: z
      .array(z.string())
      .meta({
        description: 'Tokens that we want to get access information about',
        examples: [['aproject:development.randomstring', '[]:production.randomstring']],
      }),
  })
  .meta({ description: 'A list of unleash tokens to validate against known tokens' })

export type TokenStringListSchema = z.infer<typeof TokenStringListSchemaSchema>

export const TokenUserSchemaSchema = z
  .strictObject({
    id: z.int().meta({ description: 'The user id', examples: [7] }),
    name: z
      .string()
      .meta({ description: 'The name of the user', examples: ['Test McTest'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: 'The email of the user', examples: ['test@example.com'] }),
    token: z
      .string()
      .meta({
        description: 'A token uniquely identifying a user',
        examples: ['user:xyzrandomstring'],
      }),
    createdBy: z
      .string()
      .nullable()
      .meta({
        description: 'A username or email identifying which user created this token',
        examples: ['admin@example.com'],
      }),
    role: RoleSchemaSchema,
  })
  .meta({ description: 'A user identified by a token' })

export type TokenUserSchema = z.infer<typeof TokenUserSchemaSchema>

export const TransitionConditionSchemaSchema = z
  .xor([
    z
      .strictObject({
        type: z
          .literal('time')
          .meta({
            description: 'Discriminator for time-based transitions. Omitting it means time-based.',
            examples: ['time'],
          })
          .exactOptional(),
        intervalMinutes: z
          .int()
          .min(1)
          .meta({ description: 'The interval in minutes before transitioning', examples: [30] }),
      })
      .meta({ description: 'Transition after a fixed amount of time from milestone start' }),
    z
      .strictObject({
        type: z
          .literal('exposure')
          .meta({
            description: 'Discriminator for exposure-based transitions',
            examples: ['exposure'],
          }),
        minimumExposures: z
          .int()
          .min(1)
          .meta({
            description:
              'The total number of enabled evaluations of the feature required before transitioning',
            examples: [1000],
          }),
      })
      .meta({
        description:
          'Transition once the feature has been exposed (evaluated as enabled) enough times in total',
      }),
  ])
  .meta({
    description: 'A transition condition for milestone progression',
    examples: [{ type: 'time', intervalMinutes: 30 }],
  })

export type TransitionConditionSchema = z.infer<typeof TransitionConditionSchemaSchema>

export const VariantFlagSchemaSchema = z
  .strictObject({
    name: z
      .string()
      .meta({
        description: 'The name of the variant. Will always be disabled if `enabled` is false.',
        examples: ['blue'],
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Whether the variant is enabled or not.', examples: [true] })
      .exactOptional(),
    payload: z
      .strictObject({
        type: z
          .enum(['string', 'json', 'csv', 'number'])
          .meta({ description: 'The type of data contained.', examples: ['json'] })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description: 'The actual associated data',
            examples: ['{ "starter": "squirtle" }'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Additional data associated with this variant.' })
      .exactOptional(),
    feature_enabled: z
      .boolean()
      .meta({ description: 'Whether the feature is enabled or not.', examples: [true] })
      .exactOptional(),
    featureEnabled: z
      .boolean()
      .meta({ description: 'Use `feature_enabled` instead.', examples: [true], deprecated: true })
      .exactOptional(),
  })
  .meta({ description: 'A representation of an evaluated Unleash feature variant.' })

export type VariantFlagSchema = z.infer<typeof VariantFlagSchemaSchema>

export const VersionSchemaSchema = z
  .strictObject({
    current: z
      .strictObject({
        oss: z
          .string()
          .meta({
            description:
              'The OSS version used when building this Unleash instance, represented as a git revision belonging to the [main Unleash git repo](https://github.com/Unleash/unleash/)',
            examples: ['5.3.0-main'],
          })
          .exactOptional(),
        enterprise: z
          .string()
          .meta({
            description:
              'The Enterpris version of Unleash used to build this instance, represented as a git revision belonging to the [Unleash Enterprise](https://github.com/ivarconr/unleash-enterprise) repository. Will be an empty string if no enterprise version was used,',
            examples: ['5.3.0-main+2105.45ed03c9'],
          })
          .exactOptional(),
      })
      .meta({ description: 'The current version of Unleash.' }),
    latest: z
      .strictObject({
        oss: z
          .string()
          .meta({ description: 'The latest available OSS version of Unleash', examples: ['5.1.5'] })
          .exactOptional(),
        enterprise: z
          .string()
          .meta({
            description: 'The latest available Enterprise version of Unleash',
            examples: ['5.1.5'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Information about the latest available Unleash releases. Will be an empty object if no data is available.',
      }),
    isLatest: z
      .boolean()
      .meta({
        description:
          'Whether the Unleash server is running the latest release (`true`) or if there are updates available (`false`)',
        examples: [true],
      }),
    instanceId: z
      .string()
      .meta({
        description: 'The instance identifier of the Unleash instance',
        examples: ['0d652a82-43db-4144-8e02-864b0b030710'],
      })
      .exactOptional(),
    buildDate: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date and time of when this Unleash instance version was built',
        examples: ['2023-06-30T11:41:00.123Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Detailed information about an Unleash version' })

export type VersionSchema = z.infer<typeof VersionSchemaSchema>

export const UiConfigSchemaSchema = z
  .strictObject({
    slogan: z
      .string()
      .meta({
        description: 'The slogan to display in the UI footer.',
        examples: ['The enterprise-ready feature flag service.'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of this Unleash instance. Used to build the text in the footer.',
        examples: ['Unleash enterprise'],
      })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'The current version of Unleash', examples: ['5.3.0-main'] }),
    environment: z
      .string()
      .meta({
        description: 'What kind of Unleash instance it is: Enterprise, Pro, or Open source',
        examples: ['Enterprise'],
      })
      .exactOptional(),
    billing: z
      .enum(['subscription', 'pay-as-you-go'])
      .meta({
        description: 'The billing model in use for this Unleash instance.',
        examples: ['subscription'],
      })
      .exactOptional(),
    edgeUrl: z
      .string()
      .meta({
        description: 'The URL of the Unleash Edge instance.',
        examples: ['https://yourcompany.edge.getunleash.io'],
      })
      .exactOptional(),
    unleashUrl: z
      .string()
      .meta({
        description: 'The URL of the Unleash instance.',
        examples: ['https://unleash.mycompany.com/enterprise'],
      }),
    logRocketAppId: z
      .string()
      .meta({
        description:
          'The LogRocket app ID used to initialize session replay in the admin UI. Only used when the `logRocketEnabled` flag is on.',
        examples: ['1knhci/unleash-sandbox'],
      })
      .exactOptional(),
    hubspotPortalId: z
      .string()
      .meta({
        description:
          'The HubSpot portal ID. Currently used to load the customer support chat widget when the `hubspotChatEnabled` flag is on and the instance is a PAYG trial; may be reused by future HubSpot integrations.',
        examples: ['1234567'],
      })
      .exactOptional(),
    baseUriPath: z
      .string()
      .meta({
        description: 'The base URI path at which this Unleash instance is listening.',
        examples: ['/enterprise'],
      }),
    feedbackUriPath: z
      .string()
      .meta({
        description: 'The URI path at which the feedback endpoint is listening.',
        examples: ['/feedback'],
      })
      .exactOptional(),
    sessionKeepAliveIntervalSeconds: z
      .int()
      .min(0)
      .meta({
        description:
          'How often the admin UI should report that the user is still active, in seconds. `0` means it should not: either the instance has no idle timeout or the feature is off.',
        examples: [60],
      })
      .exactOptional(),
    disablePasswordAuth: z
      .boolean()
      .meta({
        description: 'Whether password authentication should be disabled or not.',
        examples: [false],
      })
      .exactOptional(),
    emailEnabled: z
      .boolean()
      .meta({ description: 'Whether this instance can send out emails or not.', examples: [true] })
      .exactOptional(),
    maintenanceMode: z
      .boolean()
      .meta({
        description: 'Whether maintenance mode is currently active or not.',
        examples: [false],
      })
      .exactOptional(),
    resourceLimits: ResourceLimitsSchemaSchema.meta({
      description: 'A map of resource names and their limits.',
      examples: [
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
    }).exactOptional(),
    prometheusAPIAvailable: z
      .boolean()
      .meta({ description: 'Whether a Prometheus API is available.', examples: [true] })
      .exactOptional(),
    impactMetrics: z
      .enum(['disabled', 'unconfigured', 'external', 'internal', 'full'])
      .meta({
        description:
          'Impact metrics availability for this instance. `disabled` when the killswitch is on; `unconfigured` when no source is set up yet; `internal`/`external`/`full` depending on which data sources are available.',
        examples: ['internal'],
      })
      .exactOptional(),
    frontendApiOrigins: z
      .array(z.string())
      .meta({
        description: 'The list of origins that the front-end API should accept requests from.',
        examples: [['*']],
      })
      .exactOptional(),
    flags: z
      .record(z.string(), z.union([z.boolean(), VariantFlagSchemaSchema]))
      .meta({
        description:
          'Additional (largely experimental) features that are enabled in this Unleash instance.',
        examples: [
          { messageBanner: { name: 'disabled', enabled: false }, featuresExportImport: true },
        ],
      })
      .exactOptional(),
    links: z
      .array(z.object({}))
      .meta({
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
      })
      .exactOptional(),
    authenticationType: z
      .enum(['open-source', 'demo', 'enterprise', 'hosted', 'custom', 'none'])
      .meta({
        description: 'The type of authentication enabled for this Unleash instance',
        examples: ['enterprise'],
      })
      .exactOptional(),
    versionInfo: VersionSchemaSchema,
    oidcConfiguredThroughEnv: z
      .boolean()
      .meta({
        description: 'Whether the OIDC configuration is set through environment variables or not.',
        examples: [false],
      })
      .exactOptional(),
    samlConfiguredThroughEnv: z
      .boolean()
      .meta({
        description: 'Whether the SAML configuration is set through environment variables or not.',
        examples: [false],
      })
      .exactOptional(),
    maxSessionsCount: z
      .number()
      .meta({ description: 'The maximum number of sessions that a user has.', examples: [10] })
      .exactOptional(),
    unleashContext: z
      .object({})
      .meta({ description: 'The context object used to configure the Unleash instance.' })
      .exactOptional(),
    storiesPageEnabled: z
      .boolean()
      .meta({
        description:
          'Whether the internal `/_stories` component gallery route is enabled. Controlled by the `ENABLE_STORIES_PAGE` environment variable.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ description: 'A collection of properties used to configure the Unleash Admin UI.' })

export type UiConfigSchema = z.infer<typeof UiConfigSchemaSchema>

export const UnknownFlagSchemaSchema = z
  .strictObject({
    name: z
      .string()
      .meta({ description: 'The name of the unknown flag.', examples: ['my-unknown-flag'] }),
    lastSeenAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the unknown flag was last reported.',
        examples: ['2023-10-01T12:00:00Z'],
      }),
    lastEventAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'The date and time when the last event for the unknown flag name occurred, if any.',
        examples: ['2023-10-01T12:00:00Z'],
      })
      .exactOptional(),
    reports: z
      .array(
        z.strictObject({
          appName: z
            .string()
            .meta({
              description: 'The name of the application that reported the unknown flag.',
              examples: ['my-app'],
            }),
          environments: z
            .array(
              z.strictObject({
                environment: z
                  .string()
                  .meta({
                    description: 'The environment in which the unknown flag was reported.',
                    examples: ['production'],
                  }),
                seenAt: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'The date and time when the unknown flag was last seen in this environment.',
                    examples: ['2023-10-01T12:00:00Z'],
                  }),
              }),
            )
            .meta({
              description:
                'The list of environments where this application reported the unknown flag.',
            }),
        }),
      )
      .meta({ description: 'The list of reports for this unknown flag.' })
      .exactOptional(),
  })
  .meta({ description: 'An unknown flag report' })

export type UnknownFlagSchema = z.infer<typeof UnknownFlagSchemaSchema>

export const UnknownFlagsResponseSchemaSchema = z
  .strictObject({
    unknownFlags: z
      .array(UnknownFlagSchemaSchema)
      .meta({ description: 'The list of recently reported unknown flags.' }),
  })
  .meta({ description: 'A list of unknown flag reports' })

export type UnknownFlagsResponseSchema = z.infer<typeof UnknownFlagsResponseSchemaSchema>

export const UpdateApiTokenSchemaSchema = z
  .object({
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The new time when this token should expire.',
        examples: ['2023-09-04T11:26:24+02:00'],
      }),
  })
  .meta({ description: 'An object with fields to updated for a given API token.' })

export type UpdateApiTokenSchema = z.infer<typeof UpdateApiTokenSchemaSchema>

export const UpdateContextFieldSchemaSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A description of the context field',
        examples: ["The user's subscription tier"],
      })
      .exactOptional(),
    stickiness: z
      .boolean()
      .meta({
        description:
          '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
        examples: [false],
      })
      .exactOptional(),
    sortOrder: z
      .int()
      .meta({
        description: 'How this context field should be sorted if no other sort order is selected',
        examples: [2],
      })
      .exactOptional(),
    legalValues: z
      .array(LegalValueSchemaSchema)
      .meta({
        description: 'A list of allowed values for this context field',
        examples: [[{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }]],
      })
      .exactOptional(),
    project: z
      .string()
      .meta({
        description: 'The project this context field belongs to (if it is project-specific)',
        examples: ['my-project'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Data to update an existing context field configuration.' })

export type UpdateContextFieldSchema = z.infer<typeof UpdateContextFieldSchemaSchema>

export const UpdateFeatureSchemaSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Detailed description of the feature',
        examples: ['Controls disabling of the comments section in case of an incident'],
      })
      .exactOptional(),
    type: z
      .enum(['experiment', 'kill-switch', 'release', 'operational', 'permission', 'sunset'])
      .meta({
        description:
          'Type of the flag e.g. experiment, kill-switch, release, operational, permission, sunset',
        examples: ['kill-switch'],
      })
      .exactOptional(),
    stale: z
      .boolean()
      .meta({ description: '`true` if the feature is archived', examples: [true] })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({
        description:
          'If `true` the feature flag will be moved to the [archive](https://docs.getunleash.io/concepts/feature-flags#archive-a-feature-flag) with a property `archivedAt` set to current time',
        examples: [true],
      })
      .exactOptional(),
    impressionData: z
      .boolean()
      .meta({
        description: '`true` if the impression data collection is enabled for the feature',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ description: 'Data used for updating a feature flag' })

export type UpdateFeatureSchema = z.infer<typeof UpdateFeatureSchemaSchema>

export const UpdateFeatureStrategySchemaSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          "The name of the strategy type. This property is deprecated and the ability to change a strategy's type will be removed in a future release.",
        deprecated: true,
      })
      .exactOptional(),
    sortOrder: z
      .number()
      .meta({
        description: 'The order of the strategy in the list in feature environment configuration',
      })
      .exactOptional(),
    constraints: z
      .array(ConstraintSchemaSchema)
      .meta({
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      })
      .exactOptional(),
    title: z
      .string()
      .nullable()
      .meta({
        description: 'A descriptive title for the strategy',
        examples: ['Gradual Rollout 25-Prod'],
      })
      .exactOptional(),
    disabled: z
      .boolean()
      .nullable()
      .meta({
        description:
          'A toggle to disable the strategy. defaults to true. Disabled strategies are not evaluated or returned to the SDKs',
        examples: [false],
      })
      .exactOptional(),
    variants: z
      .array(StrategyVariantSchemaSchema)
      .meta({ description: 'Strategy level variants' })
      .exactOptional(),
    segments: z
      .array(z.number())
      .meta({ description: 'A list of segment ids attached to the strategy', examples: [[1, 2]] })
      .exactOptional(),
    parameters: ParametersSchemaSchema.exactOptional(),
  })
  .meta({ description: 'Update a strategy configuration in a feature' })

export type UpdateFeatureStrategySchema = z.infer<typeof UpdateFeatureStrategySchemaSchema>

export const UpdateFeatureStrategySegmentsSchemaSchema = z
  .object({
    projectId: z
      .string()
      .meta({
        description: 'The ID of the project that the strategy belongs to.',
        examples: ['red-vista'],
      }),
    strategyId: z
      .string()
      .meta({
        description: 'The ID of the strategy to update segments for.',
        examples: ['15d1e20b-6310-4e17-a0c2-9fb84de3053a'],
      }),
    environmentId: z
      .string()
      .meta({ description: 'The ID of the strategy environment.', examples: ['development'] }),
    segmentIds: z
      .array(z.int().min(0))
      .meta({
        description:
          'The new list of segments (IDs) to use for this strategy. Any segments not in this list will be removed from the strategy.',
        examples: [[1, 5, 6]],
      }),
  })
  .meta({ description: 'Data required to update segments for a strategy.' })

export type UpdateFeatureStrategySegmentsSchema = z.infer<
  typeof UpdateFeatureStrategySegmentsSchemaSchema
>

export const UpdateFeatureTypeLifetimeSchemaSchema = z
  .object({
    lifetimeDays: z
      .int()
      .min(0)
      .max(2147483647)
      .nullable()
      .meta({
        description:
          'The new lifetime (in days) that you want to assign to the feature flag type. If the value is `null` or `0`, then the feature flags of that type will never be marked as potentially stale. Otherwise, they will be considered potentially stale after the number of days indicated by this property.',
        examples: [7],
      }),
  })
  .meta({
    description:
      'Data used when updating the lifetime of a [feature flag type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types).',
  })

export type UpdateFeatureTypeLifetimeSchema = z.infer<typeof UpdateFeatureTypeLifetimeSchemaSchema>

export const UpdateStrategySchemaSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A description of the strategy type.',
        examples: ['Enable the feature for users who have not logged in before.'],
      })
      .exactOptional(),
    parameters: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ description: 'The name of the parameter', examples: ['Rollout percentage'] }),
          type: z
            .enum(['string', 'percentage', 'list', 'number', 'boolean'])
            .meta({
              description:
                'The [type of the parameter](https://docs.getunleash.io/concepts/activation-strategies#parameters)',
              examples: ['percentage'],
            }),
          description: z
            .string()
            .meta({
              description:
                'A description of this strategy parameter. Use this to indicate to the users what the parameter does.',
              examples: ['How many percent of users should see this feature?'],
            })
            .exactOptional(),
          required: z
            .boolean()
            .meta({
              description:
                'Whether this parameter must be configured when using the strategy. Defaults to `false`',
              examples: [false],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'The parameter list lets you pass arguments to your custom activation strategy. These will be made available to your custom strategy implementation.',
      }),
  })
  .meta({ description: 'The data required to update a strategy type.' })

export type UpdateStrategySchema = z.infer<typeof UpdateStrategySchemaSchema>

export const UpdateTagTypeSchemaSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'The description of the tag type.',
        examples: ['A tag type for describing the color of a tag.'],
      })
      .exactOptional(),
    icon: z
      .string()
      .meta({ description: 'The icon of the tag type.', examples: ['not-really-used'] })
      .exactOptional(),
    color: z
      .string()
      .regex(/^#[0-9A-Fa-f]{6}$/)
      .meta({ description: 'The hexadecimal color code for the tag type.', examples: ['#FFFFFF'] })
      .exactOptional(),
  })
  .meta({ description: 'The request body for updating a tag type.' })

export type UpdateTagTypeSchema = z.infer<typeof UpdateTagTypeSchemaSchema>

export const UpdateUserSchemaSchema = z
  .object({
    email: z
      .string()
      .meta({
        description: "The user's email address. Must be provided if username is not provided.",
        examples: ['user@example.com'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: "The user's name (not the user's username).",
        examples: ['Sam Seawright'],
      })
      .exactOptional(),
    rootRole: z
      .xor([
        z
          .int()
          .min(0)
          .meta({ examples: [1] }),
        z
          .enum(['Admin', 'Editor', 'Viewer', 'Owner', 'Member', 'Reader'])
          .meta({ examples: ['Admin'] }),
      ])
      .meta({
        description:
          "The role to assign to the user. Can be either the role's ID or its unique name.",
      })
      .exactOptional(),
  })
  .meta({ description: 'All fields that can be directly changed for the user' })

export type UpdateUserSchema = z.infer<typeof UpdateUserSchemaSchema>

export const UpsertSegmentSchemaSchema = z
  .object({
    name: z.string().meta({ description: 'The name of the segment', examples: ['beta-users'] }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A description of what the segment is for',
        examples: ['Users willing to help us test and build new features.'],
      })
      .exactOptional(),
    project: z
      .string()
      .nullable()
      .meta({ description: 'The project the segment belongs to if any.', examples: ['red-vista'] })
      .exactOptional(),
    constraints: z
      .array(ConstraintSchemaSchema)
      .meta({ description: 'The list of constraints that make up this segment' }),
  })
  .meta({ description: 'Data used to create or update a segment' })

export type UpsertSegmentSchema = z.infer<typeof UpsertSegmentSchemaSchema>

export const UserAccessOverviewSchemaSchema = z
  .strictObject({
    overview: z
      .strictObject({
        root: z
          .array(
            z.strictObject({
              id: z.int().meta({ description: 'The ID of the permission', examples: [1] }),
              name: z
                .string()
                .meta({
                  description: 'The name of the permission',
                  examples: ['CREATE_FEATURE_STRATEGY'],
                }),
              displayName: z
                .string()
                .meta({
                  description: 'The display name of the permission',
                  examples: ['Create activation strategies'],
                }),
              type: z
                .string()
                .meta({ description: 'The type of the permission', examples: ['environment'] }),
              environment: z
                .string()
                .nullable()
                .meta({
                  description: 'The environment that the permission applies to',
                  examples: ['dev'],
                })
                .exactOptional(),
              hasPermission: z
                .boolean()
                .meta({ description: 'Whether the user has this permission', examples: [true] }),
            }),
          )
          .meta({ description: 'The list of root permissions' }),
        groups: z
          .array(GroupItemSchemaSchema)
          .meta({ description: 'Experimental: The list of groups the user is in' }),
        project: z
          .array(
            z.strictObject({
              id: z.int().meta({ description: 'The ID of the permission', examples: [1] }),
              name: z
                .string()
                .meta({
                  description: 'The name of the permission',
                  examples: ['CREATE_FEATURE_STRATEGY'],
                }),
              displayName: z
                .string()
                .meta({
                  description: 'The display name of the permission',
                  examples: ['Create activation strategies'],
                }),
              type: z
                .string()
                .meta({ description: 'The type of the permission', examples: ['environment'] }),
              environment: z
                .string()
                .nullable()
                .meta({
                  description: 'The environment that the permission applies to',
                  examples: ['dev'],
                })
                .exactOptional(),
              hasPermission: z
                .boolean()
                .meta({ description: 'Whether the user has this permission', examples: [true] }),
            }),
          )
          .meta({ description: 'The list of project permissions' }),
        environment: z
          .array(
            z.strictObject({
              id: z.int().meta({ description: 'The ID of the permission', examples: [1] }),
              name: z
                .string()
                .meta({
                  description: 'The name of the permission',
                  examples: ['CREATE_FEATURE_STRATEGY'],
                }),
              displayName: z
                .string()
                .meta({
                  description: 'The display name of the permission',
                  examples: ['Create activation strategies'],
                }),
              type: z
                .string()
                .meta({ description: 'The type of the permission', examples: ['environment'] }),
              environment: z
                .string()
                .nullable()
                .meta({
                  description: 'The environment that the permission applies to',
                  examples: ['dev'],
                })
                .exactOptional(),
              hasPermission: z
                .boolean()
                .meta({ description: 'Whether the user has this permission', examples: [true] }),
            }),
          )
          .meta({ description: 'The list of environment permissions' }),
      })
      .meta({ description: 'The access overview (list of permissions) for the user' }),
    user: UserSchemaSchema.meta({ description: 'The user that this access overview is for' }),
    rootRole: RoleSchemaSchema.meta({
      description: 'The name of the root role that this user has',
    }),
    projectRoles: z
      .array(
        z.strictObject({
          id: z
            .int()
            .min(0)
            .meta({ description: 'The role id', examples: [9] }),
          type: z
            .string()
            .meta({
              description:
                'A role can either be a global root role (applies to all projects) or a project role',
              examples: ['root'],
            }),
          name: z.string().meta({ description: 'The name of the role', examples: ['Editor'] }),
          description: z
            .string()
            .meta({
              description: "A more detailed description of the role and what use it's intended for",
              examples: [
                'Users with the editor role have access to most features in Unleash but can not manage users and roles in the global scope. Editors will be added as project owners when creating projects and get superuser rights within the context of these projects. Users with the editor role will also get access to most permissions on the default project by default.',
              ],
            })
            .exactOptional(),
          project: z
            .string()
            .nullable()
            .meta({ description: 'What project the role belongs to', examples: ['default'] })
            .exactOptional(),
          permissions: z
            .array(
              z.strictObject({
                id: z.int().meta({ description: 'The ID of the permission', examples: [1] }),
                name: z
                  .string()
                  .meta({
                    description: 'The name of the permission',
                    examples: ['CREATE_FEATURE_STRATEGY'],
                  }),
                displayName: z
                  .string()
                  .meta({
                    description: 'The display name of the permission',
                    examples: ['Create activation strategies'],
                  }),
                type: z
                  .string()
                  .meta({ description: 'The type of the permission', examples: ['environment'] }),
                environment: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'The environment that the permission applies to',
                    examples: ['dev'],
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'The permissions that this role has' }),
        }),
      )
      .meta({
        description: 'The list of project roles that this user has in the selected project',
      }),
  })
  .meta({
    description: 'Describes the access overview (list of permissions and metadata) for a user.',
  })

export type UserAccessOverviewSchema = z.infer<typeof UserAccessOverviewSchemaSchema>

export const UserRecentFlagSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: 'Unique feature name', examples: ['disable-comments'] }),
    type: z
      .string()
      .meta({
        description:
          'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
        examples: ['kill-switch'],
      }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'Detailed description of the feature',
        examples: ['Controls disabling of the comments section in case of an incident'],
      }),
    dependencyType: z
      .enum(['parent', 'child'])
      .nullable()
      .meta({
        description:
          "The type of dependency. 'parent' means that the feature is a parent feature, 'child' means that the feature is a child feature.",
        examples: ['parent'],
      }),
    project: z
      .string()
      .meta({ description: 'Name of the project the feature belongs to', examples: ['dx-squad'] }),
    stale: z
      .boolean()
      .meta({
        description:
          '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
        examples: [false],
      }),
    favorite: z
      .boolean()
      .meta({
        description: '`true` if the feature was favorited, otherwise `false`.',
        examples: [true],
      }),
    impressionData: z
      .boolean()
      .meta({
        description:
          '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
        examples: [false],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date the feature was created',
        examples: ['2023-01-28T15:21:39.975Z'],
      }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The date the feature was archived',
        examples: ['2023-01-29T15:21:39.975Z'],
      }),
    environments: z
      .array(FeatureSearchEnvironmentSchemaSchema)
      .meta({ description: 'The list of environments where the feature can be used' }),
    segments: z
      .array(z.string())
      .meta({
        description: 'The list of segments the feature is enabled for.',
        examples: [['pro-users', 'main-segment']],
      }),
    tags: z
      .array(TagSchemaSchema)
      .nullable()
      .meta({ description: 'The list of feature tags' })
      .exactOptional(),
    lifecycle: z
      .strictObject({
        stage: z
          .enum(['initial', 'pre-live', 'live', 'completed', 'archived'])
          .meta({ description: 'The name of the current lifecycle stage', examples: ['initial'] }),
        status: z
          .string()
          .nullable()
          .meta({
            description:
              'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
            examples: ['kept'],
          })
          .exactOptional(),
        enteredStageAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'When the feature entered this stage',
            examples: ['2023-01-28T15:21:39.975Z'],
          }),
      })
      .meta({ description: 'Current lifecycle stage of the feature' })
      .exactOptional(),
    createdBy: z
      .strictObject({
        id: z.int().meta({ description: 'The user id', examples: [123] }),
        name: z.string().meta({ description: 'Name of the user', examples: ['User'] }),
        imageUrl: z
          .string()
          .meta({
            description: 'URL used for the user profile image',
            examples: ['https://example.com/242x200.png'],
          }),
      })
      .meta({ description: 'User who created the feature flag' }),
    userLastUpdatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the current user created or last changed this flag.',
        examples: ['2026-11-09T12:00:00.000Z'],
      }),
  })
  .meta({ description: 'A flag the current user recently worked on.' })

export type UserRecentFlagSchema = z.infer<typeof UserRecentFlagSchemaSchema>

export const UserRecentFlagsSchemaSchema = z
  .strictObject({
    flags: z
      .array(UserRecentFlagSchemaSchema)
      .meta({ description: 'The page of flags the current user most recently worked on.' }),
    limit: z
      .int()
      .min(1)
      .meta({ description: 'The maximum number of flags returned in this page.', examples: [100] }),
    offset: z
      .int()
      .min(0)
      .meta({ description: 'The number of flags skipped before this page.', examples: [0] }),
  })
  .meta({ description: 'Flags the current user interacted with, most recent first.' })

export type UserRecentFlagsSchema = z.infer<typeof UserRecentFlagsSchemaSchema>

export const UserSettingSchemaSchema = z
  .strictObject({
    value: z
      .any()
      .meta({
        description: 'Any JSON value. `null` marks the setting as removed.',
        examples: ['dark'],
      }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the setting expires. Left out when it never expires.',
        examples: ['2026-12-01T12:00:00.000Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'One setting of the current user.' })

export type UserSettingSchema = z.infer<typeof UserSettingSchemaSchema>

export const UserSettingsSchemaSchema = z
  .strictObject({
    settings: z
      .record(z.string(), UserSettingSchemaSchema)
      .meta({
        description: 'Settings by key. Keys are free-form and chosen by the client.',
        examples: [
          {
            'unleash-theme': { value: 'dark' },
            'feedback-module-survey-grace:v1': {
              value: true,
              expiresAt: '2026-12-01T12:00:00.000Z',
            },
          },
        ],
      }),
  })
  .meta({ description: 'Settings of the current user, such as UI preferences.' })

export type UserSettingsSchema = z.infer<typeof UserSettingsSchemaSchema>

export const UsersGroupsBaseSchemaSchema = z
  .strictObject({
    groups: z
      .array(GroupSchemaSchema)
      .meta({
        description: 'A list of user groups and their configuration.',
        examples: [[{ id: 1, name: 'unleash-e2e-7095756699593281', userCount: 1, rootRole: null }]],
      })
      .exactOptional(),
    users: z
      .array(UserSchemaSchema)
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({ description: 'An overview of user groups and users.' })

export type UsersGroupsBaseSchema = z.infer<typeof UsersGroupsBaseSchemaSchema>

export const UsersSchemaSchema = z
  .strictObject({
    users: z
      .array(UserSchemaSchema)
      .meta({ description: 'A list of users in the Unleash instance.' }),
    rootRoles: z
      .array(RoleSchemaSchema)
      .meta({
        description:
          'A list of [root roles](https://docs.getunleash.io/concepts/rbac#predefined-roles) in the Unleash instance.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Users and root roles' })

export type UsersSchema = z.infer<typeof UsersSchemaSchema>

export const UsersSearchSchemaSchema = z
  .array(UserSchemaSchema)
  .meta({ description: 'A list of users' })

export type UsersSearchSchema = z.infer<typeof UsersSearchSchemaSchema>

export const ValidateArchiveFeaturesSchemaSchema = z
  .strictObject({
    parentsWithChildFeatures: z
      .array(z.string())
      .meta({
        description:
          'List of parent features that would orphan child features that are not part of the archive operation',
        examples: [['my-feature-4', 'my-feature-5', 'my-feature-6']],
      }),
    hasDeletedDependencies: z
      .boolean()
      .meta({
        description: 'Whether any dependencies will be deleted as part of archive',
        examples: [true],
      }),
  })
  .meta({ description: 'Validation details for features archive operation' })

export type ValidateArchiveFeaturesSchema = z.infer<typeof ValidateArchiveFeaturesSchemaSchema>

export const ValidateFeatureSchemaSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The feature name to validate.', examples: ['my-feature-3'] }),
    projectId: z
      .string()
      .nullable()
      .meta({
        description:
          'The id of the project that the feature flag will belong to. If the target project has a feature naming pattern defined, the name will be validated against that pattern.',
        examples: ['project-y'],
      })
      .exactOptional(),
  })
  .meta({ description: "Data used to validate a feature flag's name." })

export type ValidateFeatureSchema = z.infer<typeof ValidateFeatureSchemaSchema>

export const ValidatePasswordSchemaSchema = z
  .strictObject({
    password: z.string().meta({ description: 'The password to validate', examples: ['hunter2'] }),
  })
  .meta({
    description:
      'Used to validate passwords obeying [Unleash password guidelines](https://docs.getunleash.io/using-unleash/deploy/configuring-unleash#securing-unleash)',
  })

export type ValidatePasswordSchema = z.infer<typeof ValidatePasswordSchemaSchema>

export const ValidateTagTypeSchemaSchema = z
  .object({
    valid: z
      .boolean()
      .meta({ description: 'Whether or not the tag type is valid.', examples: [true] }),
    tagType: TagTypeSchemaSchema,
  })
  .meta({ description: 'The result of validating a tag type.' })

export type ValidateTagTypeSchema = z.infer<typeof ValidateTagTypeSchemaSchema>

export const ValidatedEdgeTokensSchemaSchema = z
  .strictObject({
    tokens: z
      .array(EdgeTokenSchemaSchema)
      .meta({
        description:
          'The list of Unleash token objects. Each object contains the token itself and some additional metadata.',
      }),
  })
  .meta({ description: 'A object containing a list of valid Unleash tokens.' })

export type ValidatedEdgeTokensSchema = z.infer<typeof ValidatedEdgeTokensSchemaSchema>

export const VariantsSchemaSchema = z
  .array(VariantSchemaSchema)
  .meta({ description: 'A list of variants' })

export type VariantsSchema = z.infer<typeof VariantsSchemaSchema>

export const ActionableChangeRequestsSchemaSchema = z
  .object({
    total: z
      .int()
      .min(0)
      .meta({ description: 'The number of actionable change requests in the project.' }),
  })
  .meta({ description: 'Data related to actionable change requests in a project.' })

export type ActionableChangeRequestsSchema = z.infer<typeof ActionableChangeRequestsSchemaSchema>

export const AdminPermissionSchemaSchema = z
  .strictObject({
    id: z.int().meta({ description: 'The identifier for this permission', examples: [3] }),
    name: z
      .string()
      .meta({ description: 'The name of this permission', examples: ['UPDATE_FEATURE'] }),
    displayName: z
      .string()
      .meta({
        description: 'The name to display in listings of permissions',
        examples: ['Update feature flags'],
      }),
    type: z
      .string()
      .meta({
        description:
          'What level this permission applies to. Either root, project or the name of the environment it applies to',
        examples: ['project'],
      }),
    environment: z
      .string()
      .nullable()
      .meta({
        description: 'Which environment this permission applies to',
        examples: ['development'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a single permission' })

export type AdminPermissionSchema = z.infer<typeof AdminPermissionSchemaSchema>

export const AdminPermissionsSchemaSchema = z
  .strictObject({
    permissions: z
      .strictObject({
        root: z
          .array(AdminPermissionSchemaSchema)
          .meta({
            description:
              'Permissions available at the root level, i.e. not connected to any specific project or environment',
          })
          .exactOptional(),
        project: z
          .array(AdminPermissionSchemaSchema)
          .meta({ description: 'Permissions available at the project level' }),
        environments: z
          .array(
            z.strictObject({
              name: z
                .string()
                .meta({ description: 'The name of the environment', examples: ['development'] }),
              permissions: z
                .array(AdminPermissionSchemaSchema)
                .meta({ description: 'Permissions available for this environment' }),
            }),
          )
          .meta({
            description: 'A list of environments with available permissions per environment',
          }),
      })
      .meta({
        description: 'Returns permissions available at all three levels (root|project|environment)',
      }),
    version: z
      .union([z.literal(1), z.literal(2)])
      .meta({
        description:
          'The api version of this response. A natural increasing number. Only increases if format changes',
        examples: [1],
      }),
  })
  .meta({ description: 'What kind of permissions are available' })

export type AdminPermissionsSchema = z.infer<typeof AdminPermissionsSchemaSchema>

export const ChangeProjectSchemaSchema = z
  .object({
    newProjectId: z
      .string()
      .meta({ description: 'The project to move the feature flag to.', examples: ['newProject'] }),
  })
  .meta({ description: 'Data required to move a feature flag to a project.' })

export type ChangeProjectSchema = z.infer<typeof ChangeProjectSchemaSchema>

export const CloneEnvironmentSchemaSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The name of the new cloned environment, this cannot be changed later',
        examples: ['development'],
      }),
    type: z
      .string()
      .meta({
        description: 'Updates the type of environment (i.e. development or production).',
        examples: ['development'],
      }),
    projects: z
      .array(z.string())
      .meta({
        description: 'A list of projects that should be included in the cloned environment.',
      })
      .exactOptional(),
    clonePermissions: z
      .boolean()
      .meta({
        description:
          'Copies the RBAC permissions from the source environment if true. Defaults to true',
      })
      .exactOptional(),
  })
  .meta({ description: 'Data used to clone an environment.' })

export type CloneEnvironmentSchema = z.infer<typeof CloneEnvironmentSchemaSchema>

export const CreateEnvironmentSchemaSchema = z
  .object({
    name: z
      .string()
      .regex(/^[a-zA-Z0-9~_.-]+$/)
      .meta({
        description:
          'The name of the environment. Must be a URL-friendly string according to [RFC 3968, section 2.3](https://www.rfc-editor.org/rfc/rfc3986#section-2.3)',
      }),
    type: z
      .string()
      .min(1)
      .meta({
        description:
          'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types) you would like to create. Unleash officially recognizes the following values:\n- `development`\n- `test`\n- `preproduction`\n- `production`\n\nIf you pass a string that is not one of the recognized values, Unleash will accept it, but it will carry no special semantics.',
      }),
    enabled: z
      .boolean()
      .meta({
        description:
          'Newly created environments are enabled by default. Set this property to `false` to create the environment in a disabled state.',
      })
      .exactOptional(),
    sortOrder: z
      .int()
      .meta({
        description:
          'Defines where in the list of environments to place this environment. The list uses an ascending sort, so lower numbers are shown first. You can change this value later.',
      })
      .exactOptional(),
    requiredApprovals: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'Experimental field. The number of approvals required before a change request can be applied in this environment.',
        examples: [3],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Data required to create a new [environment](https://docs.getunleash.io/concepts/environments)',
  })

export type CreateEnvironmentSchema = z.infer<typeof CreateEnvironmentSchemaSchema>

export const CreateProjectSchemaSchema = z
  .object({
    id: z
      .string()
      .regex(/[A-Za-z0-9_~.-]*/)
      .meta({
        description:
          "The project's identifier. If this property is not present or is an empty string, Unleash will generate the project id automatically. This property is deprecated.",
        examples: ['pet-shop'],
        deprecated: true,
      })
      .exactOptional(),
    name: z
      .string()
      .regex(/^(?!\s*$).+/)
      .meta({
        description:
          "The project's name. The name must contain at least one non-whitespace character.",
        examples: ['Pet shop'],
      }),
    description: z
      .string()
      .nullable()
      .meta({
        description: "The project's description.",
        examples: ['This project contains features related to the new pet shop.'],
      })
      .exactOptional(),
    mode: z
      .enum(['open', 'protected', 'private'])
      .default('open')
      .meta({
        description: 'A mode of the project affecting what actions are possible in this project',
        examples: ['open'],
      })
      .exactOptional(),
    defaultStickiness: z
      .string()
      .default('default')
      .meta({
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        examples: ['userId'],
      })
      .exactOptional(),
    environments: z
      .array(z.string().meta({ examples: ['production'] }))
      .meta({
        description:
          'A list of environments that should be enabled for this project. If this property is missing, Unleash will default to enabling all non-deprecated environments for the project. An empty list will result in no environment enabled for the project.',
        examples: [['production', 'development']],
      })
      .exactOptional(),
    changeRequestEnvironments: z
      .array(
        z.object({
          name: z
            .string()
            .meta({
              description: 'The name of the environment to configure change requests for.',
              examples: ['production'],
            }),
          requiredApprovals: z
            .int()
            .default(1)
            .meta({
              description:
                'The number of approvals required for a change request to be fully approved and ready to applied in this environment. If no value is provided, it will be set to the default number, which is 1. Values will be clamped to between 1 and 10 inclusive.',
              examples: [3],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'A list of environments that should have change requests enabled. If the list includes environments not in the `environments` list, they will still have change requests enabled.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Data used to create a new [project](https://docs.getunleash.io/concepts/projects).',
  })

export type CreateProjectSchema = z.infer<typeof CreateProjectSchemaSchema>

export const CreateRoleWithPermissionsSchemaSchema = z
  .union([
    z.object({
      name: z
        .string()
        .meta({ description: 'The name of the custom role', examples: ['external-contributors'] }),
      description: z
        .string()
        .meta({
          description:
            "A more detailed description of the custom role and what use it's intended for",
          examples: [
            'Users with external-contributors role have limited access to most features in Unleash',
          ],
        })
        .exactOptional(),
      type: z
        .enum(['root-custom', 'custom'])
        .meta({
          description:
            '[Custom root roles](https://docs.getunleash.io/concepts/rbac#custom-root-roles) (type=root-custom) are root roles with a custom set of permissions. [Custom project roles](https://docs.getunleash.io/concepts/rbac#custom-project-roles) (type=custom) contain a specific set of permissions for project resources.',
          examples: ['root-custom'],
        })
        .exactOptional(),
      permissions: z
        .array(
          z.object({
            name: z
              .string()
              .meta({ description: 'The name of the permission', examples: ['CREATE_PROJECT'] }),
            environment: z
              .string()
              .nullable()
              .meta({
                description:
                  'The environments of the permission if the permission is environment specific',
                examples: ['development'],
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'A list of permissions assigned to this role' })
        .exactOptional(),
    }),
    z.object({
      name: z
        .string()
        .meta({ description: 'The name of the custom role', examples: ['external-contributors'] }),
      description: z
        .string()
        .meta({
          description:
            "A more detailed description of the custom role and what use it's intended for",
          examples: [
            'Users with external-contributors role have limited access to most features in Unleash',
          ],
        })
        .exactOptional(),
      type: z
        .literal('custom')
        .meta({
          description:
            '[Custom project roles](https://docs.getunleash.io/concepts/rbac#custom-project-roles) contain a specific set of permissions for project resources.',
          examples: ['custom'],
        })
        .exactOptional(),
      permissions: z
        .array(
          z.object({
            id: z.number().meta({ description: 'The id of the permission', examples: [2] }),
            name: z
              .string()
              .meta({ description: 'The name of the permission', examples: ['CREATE_PROJECT'] })
              .exactOptional(),
            environment: z
              .string()
              .nullable()
              .meta({
                description:
                  'The environments of the permission if the permission is environment specific',
                examples: ['development'],
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'A list of permissions assigned to this role' })
        .exactOptional(),
    }),
  ])
  .meta({
    description:
      'A write model for the custom role and permissions to allow Unleash to decide what actions a role holder is allowed to perform',
  })

export type CreateRoleWithPermissionsSchema = z.infer<typeof CreateRoleWithPermissionsSchemaSchema>

export const InvoicesSchemaSchema = z
  .array(
    z
      .strictObject({
        amountFormatted: z
          .string()
          .meta({
            description: 'A formatted representation of the amount due.',
            examples: ['€ 123.00'],
          }),
        paid: z
          .boolean()
          .meta({
            description: '`true` if the invoice has been paid, `false` if it has not.',
            examples: [true],
          }),
        status: z
          .string()
          .meta({ description: 'The current status of the invoice', examples: ['pending'] }),
        dueDate: z
          .string()
          .meta({ description: 'When the invoice is due', examples: ['2018-11-13'] })
          .exactOptional(),
        invoiceURL: z
          .url()
          .meta({
            description: 'A URL pointing to where the invoice can be found.',
            examples: ['https://invoice.url'],
          }),
        invoicePDF: z
          .url()
          .meta({
            description: 'A link to a PDF-version of the invoice.',
            examples: ['https://invoice.url/pdf'],
          }),
      })
      .meta({ description: 'Data describing an invoice' }),
  )
  .meta({ description: 'A list of invoices' })

export type InvoicesSchema = z.infer<typeof InvoicesSchemaSchema>

export const OidcSettingsSchemaSchema = z
  .xor([
    z.object({
      enabled: z
        .literal(true)
        .meta({
          description: 'Whether to enable or disable OpenID Connect for this instance',
          examples: [true],
        }),
      discoverUrl: z
        .url()
        .meta({
          description:
            'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
          examples: ['https://myoidchost.azure.com/.well-known/openid-configuration'],
        })
        .exactOptional(),
      clientId: z
        .string()
        .meta({
          description: 'The OIDC client ID of this application.',
          examples: ['FB87266D-CDDB-4BCF-BB1F-8392FD0EDC1B'],
        }),
      secret: z
        .string()
        .meta({
          description: 'Shared secret from OpenID server. Used to authenticate login requests',
          examples: ['qjcVfeFjEfoYAF3AEsX2IMUWYuUzAbXO'],
        }),
      autoCreate: z
        .boolean()
        .meta({ description: 'Auto create users based on email addresses from login tokens' })
        .exactOptional(),
      enableSingleSignOut: z
        .boolean()
        .meta({
          description:
            'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
        })
        .exactOptional(),
      defaultRootRole: z
        .enum(['Viewer', 'Editor', 'Admin'])
        .meta({
          description:
            '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
        })
        .exactOptional(),
      defaultRootRoleId: z
        .number()
        .meta({
          description:
            'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
          examples: [2],
        })
        .exactOptional(),
      emailDomains: z
        .string()
        .meta({
          description:
            'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
          examples: ['getunleash.io,getunleash.ai'],
        })
        .exactOptional(),
      acrValues: z
        .string()
        .meta({
          description:
            'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
          examples: ['urn:okta:loa:2fa:any phr'],
        })
        .exactOptional(),
      idTokenSigningAlgorithm: z
        .enum(['RS256', 'RS384', 'RS512'])
        .meta({
          description:
            'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
          examples: ['RS256'],
        })
        .exactOptional(),
      enableGroupSyncing: z
        .boolean()
        .meta({
          description:
            'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
          examples: [false],
        })
        .exactOptional(),
      groupJsonPath: z
        .string()
        .meta({
          description:
            'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
          examples: ['groups'],
        })
        .exactOptional(),
      addGroupsScope: z
        .boolean()
        .meta({
          description:
            "When enabled Unleash will also request the 'groups' scope as part of the login request.",
          examples: [false],
        })
        .exactOptional(),
      enablePkce: z
        .boolean()
        .meta({
          description:
            'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
          examples: [false],
        })
        .exactOptional(),
      extraScopes: z
        .string()
        .meta({
          description:
            'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
          examples: ['custom_scope1 custom_scope2'],
        })
        .exactOptional(),
    }),
    z.object({
      enabled: z
        .literal(false)
        .meta({
          description: 'Whether to enable or disable OpenID Connect for this instance',
          examples: [false],
        })
        .exactOptional(),
      discoverUrl: z
        .url()
        .meta({
          description:
            'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
          examples: ['https://myoidchost.azure.com/.well-known/openid-configuration'],
        })
        .exactOptional(),
      clientId: z
        .string()
        .meta({
          description: 'The OIDC client ID of this application.',
          examples: ['FB87266D-CDDB-4BCF-BB1F-8392FD0EDC1B'],
        })
        .exactOptional(),
      secret: z
        .string()
        .meta({
          description: 'Shared secret from OpenID server. Used to authenticate login requests',
          examples: ['qjcVfeFjEfoYAF3AEsX2IMUWYuUzAbXO'],
        })
        .exactOptional(),
      autoCreate: z
        .boolean()
        .meta({ description: 'Auto create users based on email addresses from login tokens' })
        .exactOptional(),
      enableSingleSignOut: z
        .boolean()
        .meta({
          description:
            'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
        })
        .exactOptional(),
      defaultRootRole: z
        .enum(['Viewer', 'Editor', 'Admin'])
        .meta({
          description:
            '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
        })
        .exactOptional(),
      defaultRootRoleId: z
        .number()
        .meta({
          description:
            'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
          examples: [2],
        })
        .exactOptional(),
      emailDomains: z
        .string()
        .meta({
          description:
            'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
          examples: ['getunleash.io,getunleash.ai'],
        })
        .exactOptional(),
      acrValues: z
        .string()
        .meta({
          description:
            'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
          examples: ['urn:okta:loa:2fa:any phr'],
        })
        .exactOptional(),
      idTokenSigningAlgorithm: z
        .enum(['RS256', 'RS384', 'RS512'])
        .meta({
          description:
            'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
          examples: ['RS256'],
        })
        .exactOptional(),
      enableGroupSyncing: z
        .boolean()
        .meta({
          description:
            'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
          examples: [false],
        })
        .exactOptional(),
      groupJsonPath: z
        .string()
        .meta({
          description:
            'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
          examples: ['groups'],
        })
        .exactOptional(),
      addGroupsScope: z
        .boolean()
        .meta({
          description:
            "When enabled Unleash will also request the 'groups' scope as part of the login request.",
          examples: [false],
        })
        .exactOptional(),
      enablePkce: z
        .boolean()
        .meta({
          description:
            'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
          examples: [false],
        })
        .exactOptional(),
      extraScopes: z
        .string()
        .meta({
          description:
            'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
          examples: ['custom_scope1 custom_scope2'],
        })
        .exactOptional(),
    }),
  ])
  .meta({ description: 'Settings for configuring OpenID Connect as a login provider for Unleash' })

export type OidcSettingsSchema = z.infer<typeof OidcSettingsSchemaSchema>

export const PasswordAuthSchemaSchema = z
  .object({
    disabled: z
      .boolean()
      .meta({ description: 'Is username/password authentication disabled', examples: [false] })
      .exactOptional(),
  })
  .meta({ description: 'Does the server allow username/password authentication' })

export type PasswordAuthSchema = z.infer<typeof PasswordAuthSchemaSchema>

export const UserWithProjectRoleSchemaSchema = z
  .object({
    isAPI: z
      .boolean()
      .meta({
        description:
          'Whether this user is authenticated through Unleash tokens or logged in with a session',
        examples: [false],
        deprecated: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the user', examples: ['Hunter Burgan'] })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({ description: "The user's email address", examples: ['hunter@hunter.com'] })
      .exactOptional(),
    id: z
      .int()
      .min(0)
      .meta({ description: "The user's ID in the Unleash system", examples: [1] }),
    imageUrl: z
      .url()
      .nullable()
      .meta({ description: "A URL pointing to the user's image." })
      .exactOptional(),
    addedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this user was added to the project',
        examples: ['2023-08-01T14:35:16Z'],
      })
      .exactOptional(),
    roleId: z
      .int()
      .min(0)
      .meta({ description: 'The ID of the role this user has in the given project', examples: [5] })
      .exactOptional(),
    roles: z
      .array(
        z
          .int()
          .min(0)
          .meta({ examples: [5] }),
      )
      .meta({ description: 'A list of roles this user has in the given project' })
      .exactOptional(),
  })
  .meta({ description: 'Data about a user including their project role' })

export type UserWithProjectRoleSchema = z.infer<typeof UserWithProjectRoleSchemaSchema>

export const ProjectUsersSchemaSchema = z
  .strictObject({
    users: z
      .array(UserWithProjectRoleSchemaSchema)
      .meta({
        description: 'A list of users with access to this project and their role within it.',
      }),
    roles: z
      .array(RoleSchemaSchema)
      .meta({ description: 'A list of roles that are available for this project' }),
  })
  .meta({
    description: 'An overview of users and available roles within a project.',
    deprecated: true,
  })

export type ProjectUsersSchema = z.infer<typeof ProjectUsersSchemaSchema>

export const ProjectAccessConfigurationSchemaSchema = z
  .strictObject({
    roles: z
      .array(
        z.object({
          id: z
            .int()
            .min(1)
            .meta({ description: 'The id of the role.', examples: [1] })
            .exactOptional(),
          groups: z
            .array(z.int())
            .meta({
              description: 'A list of group ids that will be assigned this role',
              examples: [[1, 2, 3]],
            })
            .exactOptional(),
          users: z
            .array(z.int())
            .meta({
              description: 'A list of user ids that will be assigned this role',
              examples: [[1, 2, 3]],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'A list of roles that are available within this project.' }),
  })
  .meta({
    description:
      'An object describing roles for a project and what users and groups are part of that role.',
  })

export type ProjectAccessConfigurationSchema = z.infer<
  typeof ProjectAccessConfigurationSchemaSchema
>

export const GroupWithProjectRoleSchemaSchema = z
  .strictObject({
    name: z
      .string()
      .meta({ description: 'The name of the group', examples: ['DX team'] })
      .exactOptional(),
    id: z
      .int()
      .min(0)
      .meta({ description: "The group's ID in the Unleash system", examples: [1] }),
    addedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this group was added to the project',
        examples: ['2023-08-01T14:35:16Z'],
      })
      .exactOptional(),
    roleId: z
      .int()
      .min(0)
      .meta({
        description: 'The ID of the role this group has in the given project',
        examples: [5],
      })
      .exactOptional(),
    roles: z
      .array(
        z
          .int()
          .min(0)
          .meta({ examples: [5] }),
      )
      .meta({ description: 'A list of roles this user has in the given project' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A custom description of the group',
        examples: ['Current members of the DX squad'],
      })
      .exactOptional(),
    mappingsSSO: z
      .array(z.string())
      .meta({
        description: 'A list of SSO groups that should map to this Unleash group',
        examples: [['SSOGroup1', 'SSOGroup2']],
      })
      .exactOptional(),
    rootRole: z
      .number()
      .nullable()
      .meta({
        description:
          'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
        examples: [1],
      })
      .exactOptional(),
    createdBy: z
      .string()
      .nullable()
      .meta({ description: 'A user who created this group', examples: ['admin'] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When was this group created', examples: ['2023-06-30T11:41:00.123Z'] })
      .exactOptional(),
    users: z
      .array(GroupUserModelSchemaSchema)
      .meta({ description: 'A list of users belonging to this group' })
      .exactOptional(),
    scimId: z
      .string()
      .nullable()
      .meta({
        description: 'The SCIM ID of the group, only present if managed by SCIM',
        examples: ['01HTMEXAMPLESCIMID7SWWGHN7'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Data about a group including their project role' })

export type GroupWithProjectRoleSchema = z.infer<typeof GroupWithProjectRoleSchemaSchema>

export const ProjectAccessSchemaSchema = z
  .strictObject({
    groups: z
      .array(GroupWithProjectRoleSchemaSchema)
      .meta({ description: 'A list of groups that have access to this project' }),
    users: z
      .array(UserWithProjectRoleSchemaSchema)
      .meta({ description: 'A list of users and their roles within this project' }),
    roles: z
      .array(RoleSchemaSchema)
      .meta({ description: 'A list of roles that are available within this project.' }),
  })
  .meta({ description: 'An object describing access permissions for a given project.' })

export type ProjectAccessSchema = z.infer<typeof ProjectAccessSchemaSchema>

export const ProjectAddAccessSchemaSchema = z
  .object({
    roles: z
      .array(
        z
          .int()
          .min(0)
          .meta({ description: 'A role ID', examples: [5] }),
      )
      .meta({ description: 'A list of role IDs' }),
    groups: z
      .array(
        z
          .int()
          .min(0)
          .meta({ description: 'A group ID', examples: [5] }),
      )
      .meta({ description: 'A list of group IDs' }),
    users: z
      .array(
        z
          .int()
          .min(0)
          .meta({ description: 'A user ID', examples: [5] }),
      )
      .meta({ description: 'A list of user IDs' }),
  })
  .meta({
    description:
      'An object containing a collection of roles, a collection of groups and a collection of users.',
  })

export type ProjectAddAccessSchema = z.infer<typeof ProjectAddAccessSchemaSchema>

export const ProjectCreatedSchemaSchema = z
  .strictObject({
    id: z
      .string()
      .regex(/[A-Za-z0-9_~.-]+/)
      .meta({ description: "The project's identifier.", examples: ['pet-shop'] }),
    name: z
      .string()
      .min(1)
      .meta({ description: "The project's name.", examples: ['Pet shop'] }),
    description: z
      .string()
      .nullable()
      .meta({
        description: "The project's description.",
        examples: ['This project contains features related to the new pet shop.'],
      })
      .exactOptional(),
    featureLimit: z
      .int()
      .nullable()
      .meta({
        description:
          'A limit on the number of features allowed in the project. `null` if no limit.',
        examples: [100],
      })
      .exactOptional(),
    mode: z
      .enum(['open', 'protected', 'private'])
      .meta({
        description: 'A mode of the project affecting what actions are possible in this project',
        examples: ['open'],
      })
      .exactOptional(),
    defaultStickiness: z
      .string()
      .meta({
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        examples: ['userId'],
      })
      .exactOptional(),
    environments: z
      .array(z.string())
      .meta({
        description: 'The environments enabled for the project.',
        examples: [['production', 'staging']],
      })
      .exactOptional(),
    changeRequestEnvironments: z
      .array(
        z.object({
          name: z
            .string()
            .meta({
              description:
                'The name of the environment this change request configuration applies to.',
              examples: ['production'],
            }),
          requiredApprovals: z
            .int()
            .min(1)
            .default(1)
            .meta({
              description:
                'The number of approvals required for a change request to be fully approved and ready to applied in this environment. If no value is provided, it will be set to the default number, which is 1. The value must be greater than or equal to 1.',
              examples: [3],
            }),
        }),
      )
      .meta({ description: 'The list of environments that have change requests enabled.' })
      .exactOptional(),
  })
  .meta({ description: 'Details about the newly created project.' })

export type ProjectCreatedSchema = z.infer<typeof ProjectCreatedSchemaSchema>

export const ProjectRoleSchemaSchema = z
  .strictObject({
    project: z
      .string()
      .meta({
        description: 'The id of the project user and group count are counted for.',
        examples: ['project-a'],
      }),
    role: z
      .int()
      .meta({
        description: 'Id of the role the user and group count are counted for.',
        examples: [3],
      })
      .exactOptional(),
    userCount: z
      .int()
      .min(0)
      .meta({ description: 'Number of users mapped to this project.', examples: [1] })
      .exactOptional(),
    serviceAccountCount: z
      .int()
      .min(0)
      .meta({ description: 'Number of service accounts mapped to this project.', examples: [1] })
      .exactOptional(),
    groupCount: z
      .int()
      .min(0)
      .meta({ description: 'Number of groups mapped to this project.', examples: [1] })
      .exactOptional(),
  })
  .meta({
    description:
      'An overview of how many users and groups are mapped to the specified project with the specified role.',
  })

export type ProjectRoleSchema = z.infer<typeof ProjectRoleSchemaSchema>

export const ProjectRoleUsageSchemaSchema = z
  .strictObject({
    projects: z
      .array(ProjectRoleSchemaSchema)
      .meta({
        description:
          'A collection of projects with counts of users and groups mapped to them with specified roles.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A collection of projects with counts of users and groups mapped to them with specified roles.',
  })

export type ProjectRoleUsageSchema = z.infer<typeof ProjectRoleUsageSchemaSchema>

export const RoleWithPermissionsSchemaSchema = z
  .strictObject({
    id: z.number().meta({ description: 'The role id', examples: [9] }),
    type: z
      .string()
      .meta({
        description:
          'A role can either be a global `root` role, or a `project` role or a `custom` project role or a custom global `root-custom` role',
        examples: ['root'],
      }),
    name: z.string().meta({ description: 'The name of the role', examples: ['Editor'] }),
    description: z
      .string()
      .meta({
        description: "A more detailed description of the role and what use it's intended for",
        examples: [
          'Users with the editor role have access to most features in Unleash but can not manage users and roles in the global scope. Editors will be added as project owners when creating projects and get superuser rights within the context of these projects. Users with the editor role will also get access to most permissions on the default project by default.',
        ],
      })
      .exactOptional(),
    permissions: z
      .array(AdminPermissionSchemaSchema)
      .meta({ description: 'A list of permissions assigned to this role' }),
  })
  .meta({
    description:
      'A read model for the role and permissions to allow Unleash to decide what actions a role holder is allowed to perform',
  })

export type RoleWithPermissionsSchema = z.infer<typeof RoleWithPermissionsSchemaSchema>

export const RoleWithVersionSchemaSchema = z
  .strictObject({
    version: z
      .int()
      .min(1)
      .meta({ description: 'The version of this schema', examples: [1] }),
    roles: RoleSchemaSchema.meta({ description: 'A single role' }),
  })
  .meta({ description: 'A single user role received after creation or update of a role' })

export type RoleWithVersionSchema = z.infer<typeof RoleWithVersionSchemaSchema>

export const RolesWithVersionSchemaSchema = z
  .strictObject({
    version: z
      .int()
      .min(1)
      .meta({ description: 'The version of this schema', examples: [1] }),
    roles: z.array(RoleSchemaSchema).meta({ description: 'A list of roles' }),
  })
  .meta({ description: 'A collection of user roles' })

export type RolesWithVersionSchema = z.infer<typeof RolesWithVersionSchemaSchema>

export const SamlSettingsSchemaSchema = z
  .xor([
    z.object({
      enabled: z
        .literal(true)
        .meta({
          description: 'Whether to enable or disable SAML 2.0 for this instance',
          examples: [true],
        })
        .exactOptional(),
      entityId: z
        .string()
        .meta({
          description: 'The SAML 2.0 entity ID',
          examples: ['http://localhost:8080/auth/realms/master'],
        }),
      signOnUrl: z
        .string()
        .meta({
          description: 'Which URL to use for Single Sign On',
          examples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
        }),
      certificate: z
        .string()
        .meta({
          description: 'The X509 certificate used to validate requests',
          examples: [
            'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
          ],
        }),
      signOutUrl: z
        .string()
        .meta({
          description: 'Which URL to use for Single Sign Out',
          examples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
        })
        .exactOptional(),
      spCertificate: z
        .string()
        .meta({
          description: 'Signing certificate for sign out requests',
          examples: [
            'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
          ],
        })
        .exactOptional(),
      autoCreate: z
        .boolean()
        .meta({
          description:
            'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
          examples: [true],
        })
        .exactOptional(),
      emailDomains: z
        .string()
        .meta({
          description:
            'A comma separated list of email domains that Unleash will auto create user accounts for.',
          examples: ['getunleash.io,unleash-hosted.com'],
        })
        .exactOptional(),
      defaultRootRole: z
        .enum(['Viewer', 'Editor', 'Admin'])
        .meta({ description: 'Assign this root role to auto created users', examples: ['Editor'] })
        .exactOptional(),
      defaultRootRoleId: z
        .number()
        .meta({
          description:
            'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
          examples: [2],
        })
        .exactOptional(),
      enableGroupSyncing: z
        .boolean()
        .meta({
          description:
            'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
          examples: [false],
        })
        .exactOptional(),
      groupJsonPath: z
        .string()
        .meta({
          description:
            'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
          examples: ['groups'],
        })
        .exactOptional(),
    }),
    z.object({
      enabled: z
        .literal(false)
        .meta({
          description: 'Whether to enable or disable SAML 2.0 for this instance',
          examples: [false],
        })
        .exactOptional(),
      entityId: z
        .string()
        .meta({
          description: 'The SAML 2.0 entity ID',
          examples: ['http://localhost:8080/auth/realms/master'],
        })
        .exactOptional(),
      signOnUrl: z
        .string()
        .meta({
          description: 'Which URL to use for Single Sign On',
          examples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
        })
        .exactOptional(),
      certificate: z
        .string()
        .meta({
          description: 'The X509 certificate used to validate requests',
          examples: [
            'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
          ],
        })
        .exactOptional(),
      signOutUrl: z
        .string()
        .meta({
          description: 'Which URL to use for Single Sign Out',
          examples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
        })
        .exactOptional(),
      spCertificate: z
        .string()
        .meta({
          description: 'Signing certificate for sign out requests',
          examples: [
            'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
          ],
        })
        .exactOptional(),
      autoCreate: z
        .boolean()
        .meta({
          description:
            'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
          examples: [true],
        })
        .exactOptional(),
      emailDomains: z
        .string()
        .meta({
          description:
            'A comma separated list of email domains that Unleash will auto create user accounts for.',
          examples: ['getunleash.io,unleash-hosted.com'],
        })
        .exactOptional(),
      defaultRootRole: z
        .enum(['Viewer', 'Editor', 'Admin'])
        .meta({ description: 'Assign this root role to auto created users', examples: ['Editor'] })
        .exactOptional(),
      defaultRootRoleId: z
        .number()
        .meta({
          description:
            'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
          examples: [2],
        })
        .exactOptional(),
      enableGroupSyncing: z
        .boolean()
        .meta({
          description:
            'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
          examples: [false],
        })
        .exactOptional(),
      groupJsonPath: z
        .string()
        .meta({
          description:
            'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
          examples: ['groups'],
        })
        .exactOptional(),
    }),
  ])
  .meta({ description: 'Settings used to authenticate via SAML' })

export type SamlSettingsSchema = z.infer<typeof SamlSettingsSchemaSchema>

export const UpdateMilestoneStrategySchemaSchema = z
  .object({
    sortOrder: z
      .number()
      .meta({
        description: 'The order of the strategy in the list in feature environment configuration',
      })
      .exactOptional(),
    constraints: z
      .array(ConstraintSchemaSchema)
      .meta({
        description:
          'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
      })
      .exactOptional(),
    title: z
      .string()
      .nullable()
      .meta({
        description: 'A descriptive title for the strategy',
        examples: ['Gradual Rollout 25-Prod'],
      })
      .exactOptional(),
    disabled: z
      .boolean()
      .nullable()
      .meta({
        description:
          'A toggle to disable the strategy. defaults to true. Disabled strategies are not evaluated or returned to the SDKs',
        examples: [false],
      })
      .exactOptional(),
    variants: z
      .array(StrategyVariantSchemaSchema)
      .meta({ description: 'Strategy level variants' })
      .exactOptional(),
    segments: z
      .array(z.number())
      .meta({ description: 'A list of segment ids attached to the strategy', examples: [[1, 2]] })
      .exactOptional(),
    parameters: ParametersSchemaSchema.exactOptional(),
  })
  .meta({ description: 'Update a milestone strategy configuration for a feature flag' })

export type UpdateMilestoneStrategySchema = z.infer<typeof UpdateMilestoneStrategySchemaSchema>

export const CreateSafeguardSchemaSchema = z
  .strictObject({
    impactMetric: z
      .object({
        metricName: z
          .string()
          .meta({
            description:
              'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
            examples: ['unleash_counter_feature_toggle_usage_total'],
          }),
        timeRange: z
          .enum(['hour', 'day', 'week', 'month'])
          .meta({ description: 'The time range for the metric data.', examples: ['day'] }),
        aggregationMode: z
          .enum(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50'])
          .meta({ description: 'The aggregation mode for the metric data.', examples: ['rps'] }),
        labelSelectors: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description: 'The selected labels and their values for filtering the metric data.',
            examples: [{ environment: ['development'], project: ['default'] }],
          }),
        source: z
          .enum(['internal', 'external'])
          .meta({
            description:
              'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
            examples: ['internal'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Metric configuration that should be evaluated for the safeguard.' }),
    triggerCondition: SafeguardTriggerConditionSchemaSchema.meta({
      description: 'The condition that triggers the safeguard.',
    }),
  })
  .meta({ description: 'Request body to create a safeguard with metric-based alert condition.' })

export type CreateSafeguardSchema = z.infer<typeof CreateSafeguardSchemaSchema>

export const ChangeRequestCreateSchemaSchema = z
  .xor([
    z.object({
      action: z.literal('updateSegment').meta({ description: 'The name of this action.' }),
      payload: UpsertSegmentSchemaSchema,
    }),
    z.object({
      action: z.literal('deleteSegment').meta({ description: 'The name of this action.' }),
      payload: z
        .object({
          id: z.int().meta({ description: 'The ID of the segment to delete.', examples: [1] }),
        })
        .meta({ description: 'Required data to delete a segment.' }),
    }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('updateEnabled').meta({ description: 'The name of this action.' }),
        payload: z.object({
          enabled: z
            .boolean()
            .meta({ description: 'The new state of the feature.', examples: [true] }),
          shouldActivateDisabledStrategies: z
            .boolean()
            .meta({
              description:
                'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
              examples: [true],
            })
            .exactOptional(),
        }),
      })
      .meta({ description: 'Update the enabled state for a feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('addStrategy').meta({ description: 'The name of this action.' }),
        payload: CreateFeatureStrategySchemaSchema,
      })
      .meta({ description: 'Add a strategy to the feature' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('updateMilestoneStrategy')
          .meta({ description: 'The name of this action.' }),
        payload: UpdateMilestoneStrategySchemaSchema,
      })
      .meta({ description: 'Update a milestone strategy belonging to this feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('updateStrategy').meta({ description: 'The name of this action.' }),
        payload: UpdateFeatureStrategySchemaSchema,
      })
      .meta({ description: 'Update a strategy belonging to this feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('deleteStrategy').meta({ description: 'The name of this action.' }),
        payload: z.object({
          id: z
            .string()
            .meta({
              description: 'The ID of the strategy to update.',
              examples: ['0103487d-8788-4cda-af59-0a68642dbc5a'],
            }),
        }),
      })
      .meta({ description: 'Delete a strategy from this feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('archiveFeature').meta({ description: 'The name of this action.' }),
      })
      .meta({ description: 'Archive a feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('patchVariant').meta({ description: 'The name of this action.' }),
        payload: z.object({ variants: z.array(VariantSchemaSchema) }),
      })
      .meta({ description: 'Update variants for this feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('reorderStrategy').meta({ description: 'The name of this action.' }),
        payload: SetStrategySortOrderSchemaSchema,
      })
      .meta({ description: 'Reorder strategies for this feature' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('addDependency').meta({ description: 'The name of this action.' }),
        payload: CreateDependentFeatureSchemaSchema,
      })
      .meta({ description: 'Add a parent feature dependency.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('deleteDependency').meta({ description: 'The name of this action.' }),
      })
      .meta({
        description: 'Remove a parent feature dependency or all dependencies if no payload.',
      }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('addReleasePlan').meta({ description: 'The name of this action.' }),
        payload: ReleasePlanTemplateIdSchemaSchema,
      })
      .meta({ description: 'Add a release plan to this feature environment.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('startMilestone').meta({ description: 'The name of this action.' }),
        payload: z
          .object({
            milestoneId: z
              .string()
              .meta({
                description: 'The ID of the milestone to start. This ID is an ulid',
                examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
              }),
            planId: z
              .string()
              .meta({
                description: 'The ID of the release plan. This ID is an ulid',
                examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
              }),
          })
          .meta({
            description: 'The ID of the release plan and which of its milestones to start.',
          }),
      })
      .meta({ description: 'Start milestone of feature environment release plan.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('deleteReleasePlan').meta({ description: 'The name of this action.' }),
        payload: z
          .object({
            planId: z
              .string()
              .meta({
                description: 'The Id of the release plan. This id is an ulid',
                examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
              }),
          })
          .meta({ description: 'The Id of the release plan to remove.' }),
      })
      .meta({ description: 'Remove a release plan from feature environment.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('changeMilestoneProgression')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          sourceMilestone: z
            .string()
            .meta({
              description: 'The ID of the source milestone',
              examples: ['01K7NXD655W7R89659K58RE07A'],
            }),
          targetMilestone: z
            .string()
            .meta({
              description: 'The ID of the target milestone',
              examples: ['11K7NXD655W7R89659K58RE07B'],
            }),
          transitionCondition: TransitionConditionSchemaSchema.meta({
            description: 'The condition configuration for the transition',
          }),
        }),
      })
      .meta({
        description: 'Create or update milestone progression from one milestone to another.',
      }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('deleteMilestoneProgression')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          sourceMilestone: z
            .string()
            .meta({
              description: 'The ID of the source milestone with progression to delete.',
              examples: ['01K7NXD655W7R89659K58RE07A'],
            }),
        }),
      })
      .meta({ description: 'Delete milestone progression.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('resumeMilestoneProgression')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          planId: z
            .string()
            .meta({
              description: "The release plan's unique identifier (ULID format)",
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
        }),
      })
      .meta({ description: 'Resume paused milestone progressions for a release plan.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('changeReleasePlanSafeguard')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          planId: z
            .string()
            .meta({
              description: 'The ID of the release plan. This ID is an ulid',
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
          safeguard: CreateSafeguardSchemaSchema,
        }),
      })
      .meta({ description: 'Create or update a safeguard for a release plan.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('deleteReleasePlanSafeguard')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          planId: z
            .string()
            .meta({
              description: 'The ID of the release plan. This ID is an ulid',
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
          safeguardId: z
            .string()
            .meta({
              description: 'The ID of the safeguard to delete.',
              examples: ['01K7NXD655W7R89659K58RE07A'],
            }),
        }),
      })
      .meta({ description: 'Delete a safeguard from a release plan.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('changeFeatureEnvSafeguard')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({ safeguard: CreateSafeguardSchemaSchema }),
      })
      .meta({ description: 'Create or update a safeguard for a feature environment.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('deleteFeatureEnvSafeguard')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          safeguardId: z
            .string()
            .meta({
              description: 'The ID of the safeguard to delete.',
              examples: ['01K7NXD655W7R89659K58RE07A'],
            }),
        }),
      })
      .meta({ description: 'Delete a safeguard from a feature environment.' }),
  ])
  .meta({
    description:
      'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single feature or segment change.',
  })

export type ChangeRequestCreateSchema = z.infer<typeof ChangeRequestCreateSchemaSchema>

export const ChangeRequestOneOrManyCreateSchemaSchema = z
  .xor([
    z.object({
      action: z.literal('updateSegment').meta({ description: 'The name of this action.' }),
      payload: UpsertSegmentSchemaSchema,
    }),
    z.object({
      action: z.literal('deleteSegment').meta({ description: 'The name of this action.' }),
      payload: z
        .object({
          id: z.int().meta({ description: 'The ID of the segment to delete.', examples: [1] }),
        })
        .meta({ description: 'Required data to delete a segment.' }),
    }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('updateEnabled').meta({ description: 'The name of this action.' }),
        payload: z.object({
          enabled: z
            .boolean()
            .meta({ description: 'The new state of the feature.', examples: [true] }),
          shouldActivateDisabledStrategies: z
            .boolean()
            .meta({
              description:
                'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
              examples: [true],
            })
            .exactOptional(),
        }),
      })
      .meta({ description: 'Update the enabled state for a feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('addStrategy').meta({ description: 'The name of this action.' }),
        payload: CreateFeatureStrategySchemaSchema,
      })
      .meta({ description: 'Add a strategy to the feature' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('updateMilestoneStrategy')
          .meta({ description: 'The name of this action.' }),
        payload: UpdateMilestoneStrategySchemaSchema,
      })
      .meta({ description: 'Update a milestone strategy belonging to this feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('updateStrategy').meta({ description: 'The name of this action.' }),
        payload: UpdateFeatureStrategySchemaSchema,
      })
      .meta({ description: 'Update a strategy belonging to this feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('deleteStrategy').meta({ description: 'The name of this action.' }),
        payload: z.object({
          id: z
            .string()
            .meta({
              description: 'The ID of the strategy to update.',
              examples: ['0103487d-8788-4cda-af59-0a68642dbc5a'],
            }),
        }),
      })
      .meta({ description: 'Delete a strategy from this feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('archiveFeature').meta({ description: 'The name of this action.' }),
      })
      .meta({ description: 'Archive a feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('patchVariant').meta({ description: 'The name of this action.' }),
        payload: z.object({ variants: z.array(VariantSchemaSchema) }),
      })
      .meta({ description: 'Update variants for this feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('reorderStrategy').meta({ description: 'The name of this action.' }),
        payload: SetStrategySortOrderSchemaSchema,
      })
      .meta({ description: 'Reorder strategies for this feature' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('addDependency').meta({ description: 'The name of this action.' }),
        payload: CreateDependentFeatureSchemaSchema,
      })
      .meta({ description: 'Add a parent feature dependency.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('deleteDependency').meta({ description: 'The name of this action.' }),
      })
      .meta({
        description: 'Remove a parent feature dependency or all dependencies if no payload.',
      }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('addReleasePlan').meta({ description: 'The name of this action.' }),
        payload: ReleasePlanTemplateIdSchemaSchema,
      })
      .meta({ description: 'Add a release plan to this feature environment.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('startMilestone').meta({ description: 'The name of this action.' }),
        payload: z
          .object({
            milestoneId: z
              .string()
              .meta({
                description: 'The ID of the milestone to start. This ID is an ulid',
                examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
              }),
            planId: z
              .string()
              .meta({
                description: 'The ID of the release plan. This ID is an ulid',
                examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
              }),
          })
          .meta({
            description: 'The ID of the release plan and which of its milestones to start.',
          }),
      })
      .meta({ description: 'Start milestone of feature environment release plan.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('deleteReleasePlan').meta({ description: 'The name of this action.' }),
        payload: z
          .object({
            planId: z
              .string()
              .meta({
                description: 'The Id of the release plan. This id is an ulid',
                examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
              }),
          })
          .meta({ description: 'The Id of the release plan to remove.' }),
      })
      .meta({ description: 'Remove a release plan from feature environment.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('changeMilestoneProgression')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          sourceMilestone: z
            .string()
            .meta({
              description: 'The ID of the source milestone',
              examples: ['01K7NXD655W7R89659K58RE07A'],
            }),
          targetMilestone: z
            .string()
            .meta({
              description: 'The ID of the target milestone',
              examples: ['11K7NXD655W7R89659K58RE07B'],
            }),
          transitionCondition: TransitionConditionSchemaSchema.meta({
            description: 'The condition configuration for the transition',
          }),
        }),
      })
      .meta({
        description: 'Create or update milestone progression from one milestone to another.',
      }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('deleteMilestoneProgression')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          sourceMilestone: z
            .string()
            .meta({
              description: 'The ID of the source milestone with progression to delete.',
              examples: ['01K7NXD655W7R89659K58RE07A'],
            }),
        }),
      })
      .meta({ description: 'Delete milestone progression.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('resumeMilestoneProgression')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          planId: z
            .string()
            .meta({
              description: "The release plan's unique identifier (ULID format)",
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
        }),
      })
      .meta({ description: 'Resume paused milestone progressions for a release plan.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('changeReleasePlanSafeguard')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          planId: z
            .string()
            .meta({
              description: 'The ID of the release plan. This ID is an ulid',
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
          safeguard: CreateSafeguardSchemaSchema,
        }),
      })
      .meta({ description: 'Create or update a safeguard for a release plan.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('deleteReleasePlanSafeguard')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          planId: z
            .string()
            .meta({
              description: 'The ID of the release plan. This ID is an ulid',
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
          safeguardId: z
            .string()
            .meta({
              description: 'The ID of the safeguard to delete.',
              examples: ['01K7NXD655W7R89659K58RE07A'],
            }),
        }),
      })
      .meta({ description: 'Delete a safeguard from a release plan.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('changeFeatureEnvSafeguard')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({ safeguard: CreateSafeguardSchemaSchema }),
      })
      .meta({ description: 'Create or update a safeguard for a feature environment.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('deleteFeatureEnvSafeguard')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          safeguardId: z
            .string()
            .meta({
              description: 'The ID of the safeguard to delete.',
              examples: ['01K7NXD655W7R89659K58RE07A'],
            }),
        }),
      })
      .meta({ description: 'Delete a safeguard from a feature environment.' }),
    z.array(ChangeRequestCreateSchemaSchema),
  ])
  .meta({
    description: 'Either a single change or a list of changes to create a change request from.',
  })

export type ChangeRequestOneOrManyCreateSchema = z.infer<
  typeof ChangeRequestOneOrManyCreateSchemaSchema
>

export const ChangeRequestChangeSchemaSchema = z
  .strictObject({
    id: z.number().meta({ description: 'The ID of this change.', examples: [33] }),
    action: z
      .string()
      .meta({
        description: 'The kind of action that the change contains information about.',
        examples: ['updateStrategy'],
      }),
    conflict: z
      .string()
      .meta({
        description:
          'A description of the conflict caused by this change. Only present if there are any conflicts.',
        examples: ['Strategy has been deleted'],
      })
      .exactOptional(),
    payload: z
      .xor([z.string(), z.boolean(), z.object({}), z.number(), SetStrategySortOrderSchemaSchema])
      .meta({ description: 'The data required to perform this action.' })
      .exactOptional(),
    createdBy: z
      .object({
        username: z
          .string()
          .nullable()
          .meta({ description: "The user's username." })
          .exactOptional(),
        imageUrl: z
          .url()
          .nullable()
          .meta({ description: "The URL where the user's image can be found." })
          .exactOptional(),
      })
      .meta({ description: 'The user who created this change.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this change was suggested',
        examples: ['2023-07-31T13:22:03+02:00'],
      })
      .exactOptional(),
    scheduleConflicts: z
      .object({
        changeRequests: z
          .array(
            z.object({
              id: z.number().meta({ description: 'The ID of the change request.' }),
              title: z
                .string()
                .meta({
                  description:
                    'The title of the change request, if any. Only present if there is a title.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'The list of scheduled change requests that would cause conflict with this change.',
          }),
      })
      .meta({
        description:
          'Information about scheduled change requests that would casue conflicts with this change if applied.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A change request change, containing info about the type of change and the specific changes.',
  })

export type ChangeRequestChangeSchema = z.infer<typeof ChangeRequestChangeSchemaSchema>

export const ChangeRequestDefaultChangeSchemaSchema = z
  .strictObject({
    action: z
      .string()
      .meta({ description: 'The kind of action this is.', examples: ['addStrategy'] }),
    payload: z
      .object({})
      .meta({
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
      }),
  })
  .meta({
    description:
      'A description of a default change that will be applied with the change request to prevent invalid states.\n\nDefault changes are changes that are applied in addition to explicit user-specified changes when a change request is applied. Any default changes are applied in the background and are not a real part of the change request.',
  })

export type ChangeRequestDefaultChangeSchema = z.infer<
  typeof ChangeRequestDefaultChangeSchemaSchema
>

export const ChangeRequestFeatureSchemaSchema = z
  .strictObject({
    name: z.string().meta({ description: 'The name of the feature', examples: ['my-feature'] }),
    conflict: z
      .string()
      .meta({
        description:
          'A string describing the conflicts related to this change. Only present if there are any conflicts on the feature level.',
        examples: ['Feature has been archived'],
      })
      .exactOptional(),
    changes: z
      .array(ChangeRequestChangeSchemaSchema)
      .meta({
        description:
          'List of changes inside change request. This list may be empty when listing all change requests for a project.',
      }),
    defaultChange: ChangeRequestDefaultChangeSchemaSchema.exactOptional(),
  })
  .meta({ description: 'A feature and all its suggested changes.' })

export type ChangeRequestFeatureSchema = z.infer<typeof ChangeRequestFeatureSchemaSchema>

export const ChangeRequestCreateFeatureSchemaSchema = z
  .xor([
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('updateEnabled').meta({ description: 'The name of this action.' }),
        payload: z.object({
          enabled: z
            .boolean()
            .meta({ description: 'The new state of the feature.', examples: [true] }),
          shouldActivateDisabledStrategies: z
            .boolean()
            .meta({
              description:
                'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
              examples: [true],
            })
            .exactOptional(),
        }),
      })
      .meta({ description: 'Update the enabled state for a feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('addStrategy').meta({ description: 'The name of this action.' }),
        payload: CreateFeatureStrategySchemaSchema,
      })
      .meta({ description: 'Add a strategy to the feature' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('updateMilestoneStrategy')
          .meta({ description: 'The name of this action.' }),
        payload: UpdateMilestoneStrategySchemaSchema,
      })
      .meta({ description: 'Update a milestone strategy belonging to this feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('updateStrategy').meta({ description: 'The name of this action.' }),
        payload: UpdateFeatureStrategySchemaSchema,
      })
      .meta({ description: 'Update a strategy belonging to this feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('deleteStrategy').meta({ description: 'The name of this action.' }),
        payload: z.object({
          id: z
            .string()
            .meta({
              description: 'The ID of the strategy to update.',
              examples: ['0103487d-8788-4cda-af59-0a68642dbc5a'],
            }),
        }),
      })
      .meta({ description: 'Delete a strategy from this feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('archiveFeature').meta({ description: 'The name of this action.' }),
      })
      .meta({ description: 'Archive a feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('patchVariant').meta({ description: 'The name of this action.' }),
        payload: z.object({ variants: z.array(VariantSchemaSchema) }),
      })
      .meta({ description: 'Update variants for this feature.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('reorderStrategy').meta({ description: 'The name of this action.' }),
        payload: SetStrategySortOrderSchemaSchema,
      })
      .meta({ description: 'Reorder strategies for this feature' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('addDependency').meta({ description: 'The name of this action.' }),
        payload: CreateDependentFeatureSchemaSchema,
      })
      .meta({ description: 'Add a parent feature dependency.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('deleteDependency').meta({ description: 'The name of this action.' }),
      })
      .meta({
        description: 'Remove a parent feature dependency or all dependencies if no payload.',
      }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('addReleasePlan').meta({ description: 'The name of this action.' }),
        payload: ReleasePlanTemplateIdSchemaSchema,
      })
      .meta({ description: 'Add a release plan to this feature environment.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('startMilestone').meta({ description: 'The name of this action.' }),
        payload: z
          .object({
            milestoneId: z
              .string()
              .meta({
                description: 'The ID of the milestone to start. This ID is an ulid',
                examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
              }),
            planId: z
              .string()
              .meta({
                description: 'The ID of the release plan. This ID is an ulid',
                examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
              }),
          })
          .meta({
            description: 'The ID of the release plan and which of its milestones to start.',
          }),
      })
      .meta({ description: 'Start milestone of feature environment release plan.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z.literal('deleteReleasePlan').meta({ description: 'The name of this action.' }),
        payload: z
          .object({
            planId: z
              .string()
              .meta({
                description: 'The Id of the release plan. This id is an ulid',
                examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
              }),
          })
          .meta({ description: 'The Id of the release plan to remove.' }),
      })
      .meta({ description: 'Remove a release plan from feature environment.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('changeMilestoneProgression')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          sourceMilestone: z
            .string()
            .meta({
              description: 'The ID of the source milestone',
              examples: ['01K7NXD655W7R89659K58RE07A'],
            }),
          targetMilestone: z
            .string()
            .meta({
              description: 'The ID of the target milestone',
              examples: ['11K7NXD655W7R89659K58RE07B'],
            }),
          transitionCondition: TransitionConditionSchemaSchema.meta({
            description: 'The condition configuration for the transition',
          }),
        }),
      })
      .meta({
        description: 'Create or update milestone progression from one milestone to another.',
      }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('deleteMilestoneProgression')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          sourceMilestone: z
            .string()
            .meta({
              description: 'The ID of the source milestone with progression to delete.',
              examples: ['01K7NXD655W7R89659K58RE07A'],
            }),
        }),
      })
      .meta({ description: 'Delete milestone progression.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('resumeMilestoneProgression')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          planId: z
            .string()
            .meta({
              description: "The release plan's unique identifier (ULID format)",
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
        }),
      })
      .meta({ description: 'Resume paused milestone progressions for a release plan.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('changeReleasePlanSafeguard')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          planId: z
            .string()
            .meta({
              description: 'The ID of the release plan. This ID is an ulid',
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
          safeguard: CreateSafeguardSchemaSchema,
        }),
      })
      .meta({ description: 'Create or update a safeguard for a release plan.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('deleteReleasePlanSafeguard')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          planId: z
            .string()
            .meta({
              description: 'The ID of the release plan. This ID is an ulid',
              examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
            }),
          safeguardId: z
            .string()
            .meta({
              description: 'The ID of the safeguard to delete.',
              examples: ['01K7NXD655W7R89659K58RE07A'],
            }),
        }),
      })
      .meta({ description: 'Delete a safeguard from a release plan.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('changeFeatureEnvSafeguard')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({ safeguard: CreateSafeguardSchemaSchema }),
      })
      .meta({ description: 'Create or update a safeguard for a feature environment.' }),
    z
      .object({
        feature: z
          .string()
          .meta({
            description: 'The name of the feature that this change applies to.',
            examples: ['my-best-feature'],
          }),
        action: z
          .literal('deleteFeatureEnvSafeguard')
          .meta({ description: 'The name of this action.' }),
        payload: z.object({
          safeguardId: z
            .string()
            .meta({
              description: 'The ID of the safeguard to delete.',
              examples: ['01K7NXD655W7R89659K58RE07A'],
            }),
        }),
      })
      .meta({ description: 'Delete a safeguard from a feature environment.' }),
  ])
  .meta({
    description:
      'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single feature change.',
  })

export type ChangeRequestCreateFeatureSchema = z.infer<
  typeof ChangeRequestCreateFeatureSchemaSchema
>

export const ChangeRequestCreateSegmentSchemaSchema = z
  .xor([
    z.object({
      action: z.literal('updateSegment').meta({ description: 'The name of this action.' }),
      payload: UpsertSegmentSchemaSchema,
    }),
    z.object({
      action: z.literal('deleteSegment').meta({ description: 'The name of this action.' }),
      payload: z
        .object({
          id: z.int().meta({ description: 'The ID of the segment to delete.', examples: [1] }),
        })
        .meta({ description: 'Required data to delete a segment.' }),
    }),
  ])
  .meta({
    description:
      'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single segment change.',
  })

export type ChangeRequestCreateSegmentSchema = z.infer<
  typeof ChangeRequestCreateSegmentSchemaSchema
>

export const ChangeRequestApprovalSchemaSchema = z
  .strictObject({
    createdBy: z
      .object({
        id: z
          .number()
          .meta({ description: 'The ID of the user who gave this approval.', examples: [33] })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: "The approving user's username.", examples: ['unleash-user'] })
          .exactOptional(),
        imageUrl: z
          .url()
          .meta({ description: "The URL where the user's image can be found." })
          .exactOptional(),
      })
      .meta({ description: 'Information about the user who gave this approval.' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the approval was given.',
        examples: ['2022-12-12T12:13:24.218Z'],
      }),
  })
  .meta({
    description:
      'Information about a [change request](https://docs.getunleash.io/concepts/change-requests) approval.',
  })

export type ChangeRequestApprovalSchema = z.infer<typeof ChangeRequestApprovalSchemaSchema>

export const ChangeRequestEnvironmentConfigSchemaSchema = z
  .strictObject({
    environment: z
      .string()
      .meta({
        description: 'The environment that this configuration applies to.',
        examples: ['my-dev-environment'],
      }),
    type: z
      .string()
      .meta({
        description:
          'The [type of the environment](https://docs.getunleash.io/concepts/environments#environment-types) listed in `environment`.',
        examples: ['development'],
      }),
    changeRequestEnabled: z
      .boolean()
      .meta({
        description: '`true` if this environment has change requests enabled, otherwise `false`.',
        examples: [true],
      }),
    requiredApprovals: z
      .number()
      .nullable()
      .meta({
        description:
          'The number of approvals that are required for a change request to be fully approved and ready to be applied in this environment.',
        examples: [2],
      }),
  })
  .meta({
    description:
      'The [change request](https://docs.getunleash.io/concepts/change-requests) configuration for a specific environment.',
  })

export type ChangeRequestEnvironmentConfigSchema = z.infer<
  typeof ChangeRequestEnvironmentConfigSchemaSchema
>

export const ChangeRequestConfigSchemaSchema = z
  .array(ChangeRequestEnvironmentConfigSchemaSchema)
  .meta({
    description:
      'A list of environment-specific [change request](https://docs.getunleash.io/concepts/change-requests) configurations.',
  })

export type ChangeRequestConfigSchema = z.infer<typeof ChangeRequestConfigSchemaSchema>

export const ChangeRequestAddCommentSchemaSchema = z
  .strictObject({
    text: z
      .string()
      .meta({ description: 'The content of the comment.', examples: ['This is a comment'] }),
  })
  .meta({
    description:
      'Data used to add a comment to a [change request](https://docs.getunleash.io/concepts/change-requests).',
  })

export type ChangeRequestAddCommentSchema = z.infer<typeof ChangeRequestAddCommentSchemaSchema>

export const ChangeRequestCommentSchemaSchema = z
  .strictObject({
    id: z
      .number()
      .meta({ description: "The comment's ID. Unique per change request.", examples: [33] })
      .exactOptional(),
    text: z
      .string()
      .meta({ description: 'The content of the comment.', examples: ['This is a comment'] }),
    createdBy: z
      .object({
        username: z
          .string()
          .nullable()
          .meta({ description: "The user's username.", examples: ['unleash-user'] })
          .exactOptional(),
        imageUrl: z
          .url()
          .nullable()
          .meta({ description: "The URL where the user's image can be found." })
          .exactOptional(),
      })
      .meta({ description: 'Information about the user who posted the comment' }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the comment was made.', examples: ['2022-12-12T12:13:24.218Z'] }),
  })
  .meta({
    description:
      'A comment belonging to a [change request](https://docs.getunleash.io/concepts/change-requests).',
  })

export type ChangeRequestCommentSchema = z.infer<typeof ChangeRequestCommentSchemaSchema>

export const UpdateChangeRequestEnvironmentConfigSchemaSchema = z
  .object({
    changeRequestsEnabled: z
      .boolean()
      .meta({ description: '`true` if change requests should be enabled, otherwise `false`.' }),
    requiredApprovals: z
      .int()
      .min(0)
      .meta({
        description:
          'The number of approvals required before a change request can be applied in this environment.',
        examples: [3],
      })
      .exactOptional(),
  })
  .meta({ description: 'Data used to update change request in an environment' })

export type UpdateChangeRequestEnvironmentConfigSchema = z.infer<
  typeof UpdateChangeRequestEnvironmentConfigSchemaSchema
>

export const ChangeRequestSegmentChangeSchemaSchema = z
  .strictObject({
    id: z.number().meta({ description: 'The ID of this change.', examples: [33] }),
    action: z
      .string()
      .meta({
        description: 'The kind of action that the change contains information about.',
        examples: ['updateStrategy'],
      }),
    conflict: z
      .string()
      .meta({
        description:
          'A description of the conflict caused by this change. Only present if there are any conflicts.',
        examples: ['Strategy has been deleted'],
      })
      .exactOptional(),
    payload: z
      .xor([z.string(), z.boolean(), z.object({}), z.number(), SetStrategySortOrderSchemaSchema])
      .meta({ description: 'The data required to perform this action.' }),
    createdBy: z
      .object({
        username: z
          .string()
          .nullable()
          .meta({ description: "The user's username." })
          .exactOptional(),
        imageUrl: z
          .url()
          .nullable()
          .meta({ description: "The URL where the user's image can be found." })
          .exactOptional(),
      })
      .meta({ description: 'The user who created this change.' })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this change was suggested',
        examples: ['2023-07-31T13:22:03+02:00'],
      })
      .exactOptional(),
    scheduleConflicts: z
      .object({
        changeRequests: z
          .array(
            z.object({
              id: z.number().meta({ description: 'The ID of the change request.' }),
              title: z
                .string()
                .meta({
                  description:
                    'The title of the change request, if any. Only present if there is a title.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'The list of scheduled change requests that would cause conflict with this change.',
          }),
      })
      .meta({
        description:
          'Information about scheduled change requests that would casue conflicts with this change if applied.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The current name of the segment', examples: ['beta-users'] }),
  })
  .meta({
    description:
      'A change request segment change, containing info about the type of segment change and the specific changes.',
  })

export type ChangeRequestSegmentChangeSchema = z.infer<
  typeof ChangeRequestSegmentChangeSchemaSchema
>

export const ChangeRequestSetApproversSchemaSchema = z
  .object({
    reviewers: z
      .array(
        z
          .number()
          .meta({ description: 'The ids of users to request approval from.', examples: [1] }),
      )
      .meta({
        description:
          'An array of user ids to request approval from. This will replace the current approvers.',
      }),
  })
  .meta({
    description:
      "Data used to update a [change request](https://docs.getunleash.io/concepts/change-requests)'s requested approvers.",
  })

export type ChangeRequestSetApproversSchema = z.infer<typeof ChangeRequestSetApproversSchemaSchema>

export const ChangeRequestScheduleSchemaSchema = z
  .xor([
    z
      .strictObject({
        scheduledAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'When this change request will be applied.',
            examples: ['2023-07-31T13:33:02Z'],
          }),
        status: z
          .literal('pending')
          .meta({ description: 'The status of the schedule.', examples: ['pending'] }),
      })
      .meta({ description: 'A pending schedule for a change request.' }),
    z
      .strictObject({
        scheduledAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'When Unleash last attempted to apply this change request.',
            examples: ['2023-07-31T13:33:02Z'],
          }),
        status: z
          .literal('failed')
          .meta({ description: 'The status of the schedule.', examples: ['failed'] }),
        reason: z
          .string()
          .meta({
            description: 'The reason the scheduled failed to apply.',
            examples: ['conflicts'],
          }),
        failureReason: z
          .string()
          .nullable()
          .meta({
            description:
              'The reason the scheduled failed to apply. Deprecated in favor of the `reason` property.',
            examples: ['conflicts'],
            deprecated: true,
          })
          .exactOptional(),
      })
      .meta({ description: 'A failed schedule for a change request.' }),
    z
      .strictObject({
        scheduledAt: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'When Unleash would have attempted to apply this change request if the schedule was not suspended.',
            examples: ['2023-07-31T13:33:02Z'],
          }),
        status: z
          .literal('suspended')
          .meta({ description: 'The status of the schedule.', examples: ['suspended'] }),
        reason: z
          .string()
          .meta({
            description: 'Why the schedule was suspended.',
            examples: [
              'The user who scheduled this change request (user id: 123) has been deleted from this Unleash instance.',
            ],
          }),
      })
      .meta({ description: 'A suspended schedule for a change request.' }),
  ])
  .meta({
    description:
      "A schedule for a change request's application. The schedule can either be pending, failed, or suspended. The schedule will always contain the state of the schedule and the last scheduled time, but other data varies between the different states.",
  })

export type ChangeRequestScheduleSchema = z.infer<typeof ChangeRequestScheduleSchemaSchema>

export const ChangeRequestSchemaSchema = z
  .xor([
    z.strictObject({
      id: z.number().meta({ description: "This change requests's ID.", examples: [3] }),
      title: z
        .string()
        .meta({
          description: "A title describing the change request's content.",
          examples: ['Increasing gradual rollout'],
        })
        .exactOptional(),
      environment: z
        .string()
        .meta({
          description: 'The environment in which the changes should be applied.',
          examples: ['development'],
        }),
      minApprovals: z
        .number()
        .meta({
          description:
            'The minimum number of approvals required before this change request can be applied.',
          examples: [2],
        }),
      project: z
        .string()
        .meta({
          description: 'The project this change request belongs to.',
          examples: ['unleash-project'],
        }),
      features: z
        .array(ChangeRequestFeatureSchemaSchema)
        .meta({
          description: 'The list of features and their changes that relate to this change request.',
        }),
      segments: z
        .array(ChangeRequestSegmentChangeSchemaSchema)
        .meta({
          description: 'The list of segments and their changes that relate to this change request.',
        }),
      approvals: z
        .array(ChangeRequestApprovalSchemaSchema)
        .meta({ description: 'A list of approvals that this change request has received.' })
        .exactOptional(),
      rejections: z
        .array(ChangeRequestApprovalSchemaSchema)
        .meta({ description: 'A list of rejections that this change request has received. ' })
        .exactOptional(),
      comments: z
        .array(ChangeRequestCommentSchemaSchema)
        .meta({ description: 'All comments that have been made on this change request.' })
        .exactOptional(),
      createdBy: z
        .object({
          username: z
            .string()
            .nullable()
            .meta({ examples: ['Hunter'] })
            .exactOptional(),
          imageUrl: z
            .url()
            .nullable()
            .meta({ description: "The URL of the user's profile image." })
            .exactOptional(),
        })
        .meta({ description: 'The user who created this change request.' }),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When this change request was created.',
          examples: ['2023-07-31T13:33:02Z'],
        }),
      stateTimestamps: z
        .record(
          z.string(),
          z.iso.datetime({ offset: true }).meta({ examples: ['2023-08-01T10:15:30Z'] }),
        )
        .meta({
          description:
            'A mapping of each state this change request has entered to the most recent time when it entered that state. If a change request has entered the same state multiple times, only the most recent timestamp will be included.',
          examples: [
            {
              Draft: '2023-07-31T13:33:02Z',
              'In review': '2023-08-01T10:15:30Z',
              Approved: '2023-08-02T09:01:00Z',
            },
          ],
        }),
      state: z
        .enum(['Draft', 'In review', 'Approved', 'Applied', 'Cancelled', 'Rejected'])
        .meta({ description: 'The current state of the change request.' }),
    }),
    z.strictObject({
      id: z.number().meta({ description: "This change requests's ID.", examples: [3] }),
      title: z
        .string()
        .meta({
          description: "A title describing the change request's content.",
          examples: ['Increasing gradual rollout'],
        })
        .exactOptional(),
      environment: z
        .string()
        .meta({
          description: 'The environment in which the changes should be applied.',
          examples: ['development'],
        }),
      minApprovals: z
        .number()
        .meta({
          description:
            'The minimum number of approvals required before this change request can be applied.',
          examples: [2],
        }),
      project: z
        .string()
        .meta({
          description: 'The project this change request belongs to.',
          examples: ['unleash-project'],
        }),
      features: z
        .array(ChangeRequestFeatureSchemaSchema)
        .meta({
          description: 'The list of features and their changes that relate to this change request.',
        }),
      segments: z
        .array(ChangeRequestSegmentChangeSchemaSchema)
        .meta({
          description: 'The list of segments and their changes that relate to this change request.',
        }),
      approvals: z
        .array(ChangeRequestApprovalSchemaSchema)
        .meta({ description: 'A list of approvals that this change request has received.' })
        .exactOptional(),
      rejections: z
        .array(ChangeRequestApprovalSchemaSchema)
        .meta({ description: 'A list of rejections that this change request has received. ' })
        .exactOptional(),
      comments: z
        .array(ChangeRequestCommentSchemaSchema)
        .meta({ description: 'All comments that have been made on this change request.' })
        .exactOptional(),
      createdBy: z
        .object({
          username: z
            .string()
            .nullable()
            .meta({ examples: ['Hunter'] })
            .exactOptional(),
          imageUrl: z
            .url()
            .nullable()
            .meta({ description: "The URL of the user's profile image." })
            .exactOptional(),
        })
        .meta({ description: 'The user who created this change request.' }),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'When this change request was created.',
          examples: ['2023-07-31T13:33:02Z'],
        }),
      stateTimestamps: z
        .record(
          z.string(),
          z.iso.datetime({ offset: true }).meta({ examples: ['2023-08-01T10:15:30Z'] }),
        )
        .meta({
          description:
            'A mapping of each state this change request has entered to the most recent time when it entered that state. If a change request has entered the same state multiple times, only the most recent timestamp will be included.',
          examples: [
            {
              Draft: '2023-07-31T13:33:02Z',
              'In review': '2023-08-01T10:15:30Z',
              Approved: '2023-08-02T09:01:00Z',
            },
          ],
        }),
      state: z
        .literal('Scheduled')
        .meta({ description: 'The current state of the change request.' }),
      schedule: ChangeRequestScheduleSchemaSchema,
    }),
  ])
  .meta({ description: 'A [change request](https://docs.getunleash.io/concepts/change-requests)' })

export type ChangeRequestSchema = z.infer<typeof ChangeRequestSchemaSchema>

export const ChangeRequestSearchItemSchemaSchema = z
  .xor([
    z.strictObject({
      id: z
        .number()
        .meta({ description: 'Unique identifier for the change request.', examples: [1368] }),
      title: z
        .string()
        .meta({
          description:
            'Title of the change request. Only present if a custom title is set for this change request.',
          examples: ['Increase rollout to 65%'],
        })
        .exactOptional(),
      environment: z
        .string()
        .meta({
          description: 'Environment where the change request applies.',
          examples: ['production'],
        }),
      project: z
        .string()
        .meta({ description: 'Project ID where the change request belongs.', examples: ['dx'] }),
      createdBy: z
        .strictObject({
          id: z.number().meta({ description: 'Unique identifier of the user.', examples: [42] }),
          username: z
            .string()
            .meta({ description: 'Username of the user.', examples: ['Tymek Czech'] })
            .exactOptional(),
          imageUrl: z
            .url()
            .meta({
              description: 'Avatar image URL for the user.',
              examples: [
                'https://gravatar.com/avatar/8f5a1ce5f210eb56f8d9a2ba1a5940c224c916d5e91159d4036fb46cc6d059dd?s=42&d=retro&r=g',
              ],
            })
            .exactOptional(),
        })
        .meta({ description: 'User who created the change request.' }),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'Date and time when the change request was created.',
          examples: ['2025-04-30T13:04:48.482Z'],
        }),
      features: z
        .array(z.string())
        .meta({
          description: 'List of feature names affected by this change request.',
          examples: [['feature-a', 'feature-b']],
        }),
      segments: z
        .array(z.string())
        .meta({
          description: 'List of segment names affected by this change request.',
          examples: [['segment-a', 'segment-b']],
        }),
      state: z
        .enum(['Draft', 'Approved', 'In review', 'Applied', 'Rejected', 'Cancelled'])
        .meta({ description: 'The current state of the change request.', examples: ['Applied'] }),
    }),
    z.strictObject({
      id: z
        .number()
        .meta({ description: 'Unique identifier for the change request.', examples: [1368] }),
      title: z
        .string()
        .meta({
          description:
            'Title of the change request. Only present if a custom title is set for this change request.',
          examples: ['Increase rollout to 65%'],
        })
        .exactOptional(),
      environment: z
        .string()
        .meta({
          description: 'Environment where the change request applies.',
          examples: ['production'],
        }),
      project: z
        .string()
        .meta({ description: 'Project ID where the change request belongs.', examples: ['dx'] }),
      createdBy: z
        .strictObject({
          id: z.number().meta({ description: 'Unique identifier of the user.', examples: [42] }),
          username: z
            .string()
            .meta({ description: 'Username of the user.', examples: ['Tymek Czech'] })
            .exactOptional(),
          imageUrl: z
            .url()
            .meta({
              description: 'Avatar image URL for the user.',
              examples: [
                'https://gravatar.com/avatar/8f5a1ce5f210eb56f8d9a2ba1a5940c224c916d5e91159d4036fb46cc6d059dd?s=42&d=retro&r=g',
              ],
            })
            .exactOptional(),
        })
        .meta({ description: 'User who created the change request.' }),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'Date and time when the change request was created.',
          examples: ['2025-04-30T13:04:48.482Z'],
        }),
      features: z
        .array(z.string())
        .meta({
          description: 'List of feature names affected by this change request.',
          examples: [['feature-a', 'feature-b']],
        }),
      segments: z
        .array(z.string())
        .meta({
          description: 'List of segment names affected by this change request.',
          examples: [['segment-a', 'segment-b']],
        }),
      state: z
        .literal('Scheduled')
        .meta({ description: 'The current state of the change request.', examples: ['Scheduled'] }),
      schedule: ChangeRequestScheduleSchemaSchema,
    }),
  ])
  .meta({ description: 'A single change request item in search results.' })

export type ChangeRequestSearchItemSchema = z.infer<typeof ChangeRequestSearchItemSchemaSchema>

export const ChangeRequestSearchResponseSchemaSchema = z
  .strictObject({
    changeRequests: z
      .array(ChangeRequestSearchItemSchemaSchema)
      .meta({ description: 'List of change requests matching the search criteria.' }),
    total: z
      .number()
      .meta({
        description: 'Total number of change requests matching the search criteria.',
        examples: [42],
      }),
  })
  .meta({ description: 'Response containing a list of change requests and total count.' })

export type ChangeRequestSearchResponseSchema = z.infer<
  typeof ChangeRequestSearchResponseSchemaSchema
>

export const ChangeRequestsCountSchemaSchema = z
  .strictObject({
    total: z
      .number()
      .meta({ description: 'The number of total change requests in this project', examples: [10] }),
    applied: z
      .number()
      .meta({ description: 'The number of applied change requests', examples: [5] }),
    rejected: z
      .number()
      .meta({ description: 'The number of rejected change requests', examples: [2] }),
    reviewRequired: z
      .number()
      .meta({ description: 'The number of change requests awaiting the review', examples: [2] }),
    approved: z
      .number()
      .meta({ description: 'The number of approved change requests', examples: [1] }),
    scheduled: z
      .number()
      .meta({ description: 'The number of scheduled change requests', examples: [1] }),
  })
  .meta({
    description:
      'Count of change requests in different stages of the [process](https://docs.getunleash.io/concepts/change-requests#change-request-flow).',
  })

export type ChangeRequestsCountSchema = z.infer<typeof ChangeRequestsCountSchemaSchema>

export const ChangeRequestsSchemaSchema = z
  .array(
    z
      .xor([
        z.strictObject({
          id: z.number().meta({ description: "This change requests's ID.", examples: [3] }),
          title: z
            .string()
            .meta({
              description: "A title describing the change request's content.",
              examples: ['Increasing gradual rollout'],
            })
            .exactOptional(),
          environment: z
            .string()
            .meta({
              description: 'The environment in which the changes should be applied.',
              examples: ['development'],
            }),
          minApprovals: z
            .number()
            .meta({
              description:
                'The minimum number of approvals required before this change request can be applied.',
              examples: [2],
              deprecated: true,
            })
            .exactOptional(),
          project: z
            .string()
            .meta({
              description: 'The project this change request belongs to.',
              examples: ['unleash-project'],
            }),
          features: z
            .array(ChangeRequestFeatureSchemaSchema)
            .meta({
              description:
                'The list of features and their changes that relate to this change request.',
            }),
          segments: z
            .array(ChangeRequestSegmentChangeSchemaSchema)
            .meta({
              description:
                'The list of segments and their changes that relate to this change request.',
            }),
          approvals: z
            .array(ChangeRequestApprovalSchemaSchema)
            .meta({
              description: 'A list of approvals that this change request has received.',
              deprecated: true,
            })
            .exactOptional(),
          rejections: z
            .array(ChangeRequestApprovalSchemaSchema)
            .meta({
              description: 'A list of rejections that this change request has received. ',
              deprecated: true,
            })
            .exactOptional(),
          comments: z
            .array(ChangeRequestCommentSchemaSchema)
            .meta({
              description: 'All comments that have been made on this change request.',
              deprecated: true,
            })
            .exactOptional(),
          createdBy: z
            .object({
              username: z
                .string()
                .nullable()
                .meta({ examples: ['Hunter'] })
                .exactOptional(),
              imageUrl: z
                .url()
                .nullable()
                .meta({ description: "The URL of the user's profile image." })
                .exactOptional(),
            })
            .meta({ description: 'The user who created this change request.' }),
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'When this change request was created.',
              examples: ['2023-07-31T13:33:02Z'],
            }),
          state: z
            .enum(['Draft', 'In review', 'Approved', 'Applied', 'Cancelled', 'Rejected'])
            .meta({ description: 'The current state of the change request.' }),
        }),
        z.strictObject({
          id: z.number().meta({ description: "This change requests's ID.", examples: [3] }),
          title: z
            .string()
            .meta({
              description: "A title describing the change request's content.",
              examples: ['Increasing gradual rollout'],
            })
            .exactOptional(),
          environment: z
            .string()
            .meta({
              description: 'The environment in which the changes should be applied.',
              examples: ['development'],
            }),
          minApprovals: z
            .number()
            .meta({
              description:
                'The minimum number of approvals required before this change request can be applied.',
              examples: [2],
              deprecated: true,
            })
            .exactOptional(),
          project: z
            .string()
            .meta({
              description: 'The project this change request belongs to.',
              examples: ['unleash-project'],
            }),
          features: z
            .array(ChangeRequestFeatureSchemaSchema)
            .meta({
              description:
                'The list of features and their changes that relate to this change request.',
            }),
          segments: z
            .array(ChangeRequestSegmentChangeSchemaSchema)
            .meta({
              description:
                'The list of segments and their changes that relate to this change request.',
            }),
          approvals: z
            .array(ChangeRequestApprovalSchemaSchema)
            .meta({
              description: 'A list of approvals that this change request has received.',
              deprecated: true,
            })
            .exactOptional(),
          rejections: z
            .array(ChangeRequestApprovalSchemaSchema)
            .meta({
              description: 'A list of rejections that this change request has received. ',
              deprecated: true,
            })
            .exactOptional(),
          comments: z
            .array(ChangeRequestCommentSchemaSchema)
            .meta({
              description: 'All comments that have been made on this change request.',
              deprecated: true,
            })
            .exactOptional(),
          createdBy: z
            .object({
              username: z
                .string()
                .nullable()
                .meta({ examples: ['Hunter'] })
                .exactOptional(),
              imageUrl: z
                .url()
                .nullable()
                .meta({ description: "The URL of the user's profile image." })
                .exactOptional(),
            })
            .meta({ description: 'The user who created this change request.' }),
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'When this change request was created.',
              examples: ['2023-07-31T13:33:02Z'],
            }),
          state: z
            .literal('Scheduled')
            .meta({ description: 'The current state of the change request.' }),
          schedule: ChangeRequestScheduleSchemaSchema,
        }),
      ])
      .meta({ description: 'A simplified change request overview' }),
  )
  .meta({ description: 'A list of change requests' })

export type ChangeRequestsSchema = z.infer<typeof ChangeRequestsSchemaSchema>

export const ChangeRequestUpdateTitleSchemaSchema = z
  .object({
    title: z
      .string()
      .meta({
        description: 'The new title to use for this change request.',
        examples: ['Increasing gradual rollout'],
      }),
  })
  .meta({
    description:
      "Data used to update a [change request](https://docs.getunleash.io/concepts/change-requests)'s title.",
  })

export type ChangeRequestUpdateTitleSchema = z.infer<typeof ChangeRequestUpdateTitleSchemaSchema>

export const ScheduledChangeRequestViewModelSchemaSchema = z
  .strictObject({
    id: z.number().meta({ description: 'The change request id', examples: [1] }),
    environment: z
      .string()
      .meta({ description: 'The environment of the change request', examples: ['production'] }),
    title: z
      .string()
      .meta({ description: 'The change request title', examples: ['My awesome change'] })
      .exactOptional(),
  })
  .meta({
    description:
      'A change request view model, used in the UI to identify change requests in conflict',
  })

export type ScheduledChangeRequestViewModelSchema = z.infer<
  typeof ScheduledChangeRequestViewModelSchemaSchema
>

export const ChangeRequestScheduledQueryParamsSchemaSchema = z
  .object({
    feature: z
      .xor([
        z.array(z.string()).meta({ examples: [['myFeature1', 'myFeature2']] }),
        z.string().meta({ examples: ['myFeature'] }),
      ])
      .meta({ description: 'The name of one or more feature flags.' })
      .exactOptional(),
    strategyId: z
      .xor([
        z.array(z.string()).meta({ examples: [['976ecee6-7629-4d5d-96dd-859c2cb15b89']] }),
        z.string().meta({ examples: ['976ecee6-7629-4d5d-96dd-859c2cb15b89'] }),
      ])
      .meta({ description: 'One or more strategy IDs.' })
      .exactOptional(),
    variantForFlag: z
      .xor([
        z.array(z.string()).meta({ examples: [['MyFeature1', 'MyFeature2']] }),
        z.string().meta({ examples: ['MyFeature1'] }),
      ])
      .meta({
        description:
          "One or more features whose variants have been changed in a scheduled change request. This applies to flag-level variants. For changes to strategy variants, use the `strategyId` query parameter with the relevant strategy's ID.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Query parameters used to modify the list of scheduled change requests returned. For each parameter you add, the list will add any scheduled change requests matching that parameter.',
  })

export type ChangeRequestScheduledQueryParamsSchema = z.infer<
  typeof ChangeRequestScheduledQueryParamsSchemaSchema
>

export const ChangeRequestScheduledResultSchemaSchema = z
  .array(ScheduledChangeRequestViewModelSchemaSchema)
  .meta({ description: 'A list of scheduled change request view models' })

export type ChangeRequestScheduledResultSchema = z.infer<
  typeof ChangeRequestScheduledResultSchemaSchema
>

export const UpdateEnvironmentSchemaSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'Updates the type of environment (i.e. development or production).' })
      .exactOptional(),
    sortOrder: z
      .int()
      .meta({ description: 'Changes the sort order of this environment.' })
      .exactOptional(),
    requiredApprovals: z
      .int()
      .min(1)
      .nullable()
      .meta({
        description:
          'Experimental field. The number of approvals required before a change request can be applied in this environment.',
        examples: [3],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Data used to update an [environment](https://docs.getunleash.io/concepts/environments).',
  })

export type UpdateEnvironmentSchema = z.infer<typeof UpdateEnvironmentSchemaSchema>

export const UpdateProjectSchemaSchema = z
  .object({
    name: z
      .string()
      .regex(/^(?!\s*$).+/)
      .meta({
        description:
          'The new name of the project. The name must contain at least one non-whitespace character.',
        examples: ['my-renamed-project'],
      }),
    description: z
      .string()
      .meta({
        description: 'A new description for the project',
        examples: ['Anything related to the new UI'],
      })
      .exactOptional(),
    mode: z
      .enum(['open', 'protected', 'private'])
      .meta({
        description: 'A mode of the project affecting what actions are possible in this project',
        examples: ['open'],
      })
      .exactOptional(),
    defaultStickiness: z
      .string()
      .meta({
        description:
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        examples: ['userId'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Data used to update a [project](https://docs.getunleash.io/concepts/projects)',
  })

export type UpdateProjectSchema = z.infer<typeof UpdateProjectSchemaSchema>

export const UpdateProjectEnterpriseSettingsSchemaSchema = z
  .object({
    mode: z
      .enum(['open', 'protected', 'private'])
      .meta({
        description: 'A mode of the project affecting what actions are possible in this project',
        examples: ['open'],
      })
      .exactOptional(),
    featureNaming: CreateFeatureNamingPatternSchemaSchema.exactOptional(),
    linkTemplates: z
      .array(ProjectLinkTemplateSchemaSchema)
      .meta({
        description:
          'A list of link templates that can be automatically added to new feature flags.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Data used to update a [project](https://docs.getunleash.io/concepts/projects) settings',
  })

export type UpdateProjectEnterpriseSettingsSchema = z.infer<
  typeof UpdateProjectEnterpriseSettingsSchemaSchema
>

export const ValidateProjectSchemaSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The project ID to validate', examples: ['new-project-id'] }),
  })
  .meta({ description: 'Data used to validate a project ID' })

export type ValidateProjectSchema = z.infer<typeof ValidateProjectSchemaSchema>

export const ProjectSettingsSchemaSchema = z
  .strictObject({
    defaultStickiness: z
      .enum(['default', 'sessionId', 'userId', 'random'])
      .nullable()
      .meta({
        description:
          'The [default stickiness for this project](https://docs.getunleash.io/concepts/stickiness#project-default-stickiness)',
      }),
    mode: z
      .enum(['open', 'protected'])
      .nullable()
      .meta({
        description:
          "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode).",
      }),
  })
  .meta({ description: 'Project settings for a given project' })

export type ProjectSettingsSchema = z.infer<typeof ProjectSettingsSchemaSchema>

export const ChangeRequestStateSchemaSchema = z
  .xor([
    z.object({
      state: z
        .enum(['Draft', 'In review', 'Approved', 'Applied', 'Cancelled', 'Rejected'])
        .meta({ description: 'The new desired state for the change request' }),
      comment: z
        .string()
        .meta({
          description:
            'Any comments accompanying the state changed. Used when sending a draft to review.',
          examples: ['This is a comment for my change request'],
        })
        .exactOptional(),
    }),
    z.object({
      state: z
        .literal('Scheduled')
        .meta({ description: 'The new desired state for the change request' }),
      scheduledAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'The time at which the change request should be applied.' }),
      comment: z
        .string()
        .meta({
          description:
            'Any comments accompanying the state changed. Used when sending a draft to review.',
          examples: ['This is a comment for my change request'],
        })
        .exactOptional(),
    }),
  ])
  .meta({
    description:
      'Data used to update the state of a [change request](https://docs.getunleash.io/concepts/change-requests).',
  })

export type ChangeRequestStateSchema = z.infer<typeof ChangeRequestStateSchemaSchema>

export const ServiceAccountSchemaSchema = z
  .strictObject({
    id: z.number().meta({ description: 'The service account id', examples: [54321] }),
    isAPI: z
      .boolean()
      .meta({
        description: 'Deprecated: for internal use only, should not be exposed through the API',
        examples: [false],
        deprecated: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the service account', examples: ['My Service Account'] })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description: "Deprecated: service accounts don't have emails associated with them",
        examples: ['noemail@getunleash.io'],
        deprecated: true,
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'The service account username', examples: ['my-service-account'] })
      .exactOptional(),
    imageUrl: z
      .string()
      .meta({
        description: 'The service account image url',
        examples: ['https://example.com/my-service-account.png'],
      })
      .exactOptional(),
    inviteLink: z
      .string()
      .meta({
        description: 'Deprecated: service accounts cannot be invited via an invitation link',
        examples: ['https://example.com/invite-link'],
        deprecated: true,
      })
      .exactOptional(),
    loginAttempts: z
      .number()
      .meta({
        description: 'Deprecated: service accounts cannot log in to Unleash',
        examples: [0],
        deprecated: true,
      })
      .exactOptional(),
    emailSent: z
      .boolean()
      .meta({ description: 'Deprecated: internal use only', examples: [false], deprecated: true })
      .exactOptional(),
    rootRole: z
      .int()
      .meta({ description: 'The root role id associated with the service account', examples: [1] })
      .exactOptional(),
    seenAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          "Deprecated. This property is always `null`. To find out when a service account was last seen, check its `tokens` list and refer to each token's `lastSeen` property instead.",
        examples: [null],
        deprecated: true,
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The service account creation date',
        examples: ['2021-01-01T00:00:00.000Z'],
      })
      .exactOptional(),
    tokens: z
      .array(PatSchemaSchema)
      .meta({ description: 'The list of tokens associated with the service account' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a [service account](https://docs.getunleash.io/concepts/service-accounts). Service accounts are used to let systems interact with the Unleash API.',
  })

export type ServiceAccountSchema = z.infer<typeof ServiceAccountSchemaSchema>

export const ServiceAccountsSchemaSchema = z
  .strictObject({
    serviceAccounts: z
      .array(ServiceAccountSchemaSchema)
      .meta({ description: 'A list of service accounts' }),
    rootRoles: z
      .array(RoleSchemaSchema)
      .meta({
        description:
          'A list of root roles that are referenced from service account objects in the `serviceAccounts` list',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a list of service accounts, and includes a list of root roles they reference',
  })

export type ServiceAccountsSchema = z.infer<typeof ServiceAccountsSchemaSchema>

export const CreateServiceAccountSchemaSchema = z
  .object({
    username: z
      .string()
      .meta({
        description: 'The username of the service account',
        examples: ['service-account-1'],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the service account', examples: ['Service Account 1'] }),
    rootRole: z
      .int()
      .meta({ description: 'The id of the root role for the service account', examples: [1] }),
  })
  .meta({ description: 'Describes the properties required to create a new service account' })

export type CreateServiceAccountSchema = z.infer<typeof CreateServiceAccountSchemaSchema>

export const UpdateServiceAccountSchemaSchema = z
  .looseObject({
    name: z
      .string()
      .meta({ description: 'The name of the service account', examples: ['Service Account 1'] })
      .exactOptional(),
    rootRole: z
      .int()
      .meta({ description: 'The id of the root role for the service account', examples: [1] })
      .exactOptional(),
  })
  .meta({ description: 'Describes the properties required to update a service account' })

export type UpdateServiceAccountSchema = z.infer<typeof UpdateServiceAccountSchemaSchema>

export const NotificationsSchemaSchema = z
  .array(
    z.strictObject({
      id: z.number().meta({ description: 'The id of this notification', examples: [1] }),
      message: z
        .string()
        .meta({
          description: 'The actual notification message',
          examples: ['Your change request got approved'],
        }),
      link: z
        .string()
        .meta({
          description: 'The link to change request or feature flag the notification refers to',
          examples: ['/myunleash/projects/myproject/change-requests/46'],
        }),
      notificationType: z
        .enum(['change-request', 'toggle'])
        .meta({ description: 'The type of the notification used e.g. for the graphical hints' }),
      createdBy: z.strictObject({
        username: z
          .string()
          .nullable()
          .meta({
            description: 'The name of the user who triggered the notification',
            examples: ['Jane Smith'],
          })
          .exactOptional(),
        imageUrl: z
          .string()
          .nullable()
          .meta({
            description: 'The avatar url of the user who triggered the notification',
            examples: [
              'https://gravatar.com/avatar/758f27d1f066779a62a65665242b8780107df403509a62a9e8a5924df5469f68?s=42&d=retro&r=g',
            ],
          })
          .exactOptional(),
      }),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'The date and time when the notification was created',
          examples: ['2022-12-02T13:17:12.445Z'],
        }),
      readAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'The date and time when the notification was read or marked as read, otherwise `null`',
          examples: ['2022-12-02T13:17:12.445Z'],
        }),
    }),
  )
  .meta({
    description: 'A list of [notifications](https://docs.getunleash.io/api/get-notifications)',
  })

export type NotificationsSchema = z.infer<typeof NotificationsSchemaSchema>

export const MarkNotificationsAsReadSchemaSchema = z
  .object({
    notifications: z
      .array(
        z
          .int()
          .min(0)
          .meta({ description: 'A notification ID', examples: [5] }),
      )
      .meta({
        description: 'A list of IDs belonging to the notifications you want to mark as read.',
      }),
  })
  .meta({ description: 'Data used to mark notifications as being read' })

export type MarkNotificationsAsReadSchema = z.infer<typeof MarkNotificationsAsReadSchemaSchema>

export const LoginEventSchemaSchema = z
  .strictObject({
    id: z
      .int()
      .min(1)
      .meta({
        description:
          "The event's ID. Event IDs are incrementing integers. In other words, a more recent event will always have a higher ID than an older event.",
        examples: [13],
      }),
    username: z
      .string()
      .meta({
        description:
          'The username of the user that attempted to log in. Will return "Incorrectly configured provider" when attempting to log in using a misconfigured provider.',
        examples: ['admin'],
      })
      .exactOptional(),
    auth_type: z
      .string()
      .meta({ description: 'The authentication type used to log in.', examples: ['simple'] })
      .exactOptional(),
    type: z
      .enum(['login', 'logout'])
      .meta({
        description: 'The type of event. `login` for sign-in attempts and `logout` for sign-outs.',
        examples: ['login'],
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time of when the login was attempted.',
        examples: ['2023-03-01T12:04:26.061Z'],
      })
      .exactOptional(),
    successful: z
      .boolean()
      .meta({ description: 'Whether the login was successful or not.', examples: [true] })
      .exactOptional(),
    ip: z
      .string()
      .nullable()
      .meta({
        description: 'The IP address of the client that attempted to log in.',
        examples: ['::ffff:127.0.0.1'],
      })
      .exactOptional(),
    user_agent: z
      .string()
      .nullable()
      .meta({
        description:
          'The raw `User-Agent` header sent by the client, up to 512 chars. Opt-in; absent when not enabled or for clients that send no `User-Agent`.',
        examples: [
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
        ],
      })
      .exactOptional(),
    failure_reason: z
      .string()
      .nullable()
      .meta({
        description:
          'The reason for the login failure. This property is only present if the login was unsuccessful.',
        examples: ['No user found'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A model representing a single login event.' })

export type LoginEventSchema = z.infer<typeof LoginEventSchemaSchema>

export const LoginHistorySchemaSchema = z
  .strictObject({
    events: z.array(LoginEventSchemaSchema).meta({ description: 'A list of login events' }),
  })
  .meta({ description: 'A response model with a list of login events.' })

export type LoginHistorySchema = z.infer<typeof LoginHistorySchemaSchema>

export const UserSessionSchemaSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description:
          'An opaque, non-reversible identifier for the session. Use this value to revoke the session; the underlying session id is never exposed.',
        examples: ['e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'],
      }),
    userId: z
      .int()
      .nullable()
      .meta({ description: 'The id of the user the session belongs to.', examples: [13] })
      .exactOptional(),
    username: z
      .string()
      .nullable()
      .meta({ description: 'The username or email of the user.', examples: ['admin'] })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({ description: 'The email of the user, if known.', examples: ['admin@example.com'] })
      .exactOptional(),
    ip: z
      .string()
      .nullable()
      .meta({
        description:
          'The IP address the session was first seen from. May be null for sessions created before IP capture was enabled.',
        examples: ['::ffff:127.0.0.1'],
      })
      .exactOptional(),
    browser: z
      .string()
      .nullable()
      .meta({
        description:
          'The browser the session was started from, derived from the User-Agent. May be null when unknown or not captured.',
        examples: ['Chrome'],
      })
      .exactOptional(),
    deviceType: z
      .enum(['desktop', 'mobile', 'tablet'])
      .nullable()
      .meta({
        description:
          'The high-level device type the session was started from, derived from the User-Agent. May be null when unknown or not captured.',
        examples: ['desktop'],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the session was created.',
        examples: ['2023-03-01T12:04:26.061Z'],
      }),
    expiredAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the session expires, if known.',
        examples: ['2023-03-03T12:04:26.061Z'],
      })
      .exactOptional(),
    current: z
      .boolean()
      .meta({
        description:
          'Whether this is the session of the user making the request. Revoking it will log the caller out.',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ description: 'A model representing a single active user session.' })

export type UserSessionSchema = z.infer<typeof UserSessionSchemaSchema>

export const UserSessionsSchemaSchema = z
  .strictObject({
    sessions: z
      .array(UserSessionSchemaSchema)
      .meta({ description: 'A list of active user sessions' }),
  })
  .meta({ description: 'A response model with a list of active user sessions.' })

export type UserSessionsSchema = z.infer<typeof UserSessionsSchemaSchema>

export const UserAccessSchemaSchema = z
  .strictObject({
    userId: z.int().meta({ description: 'The identifier for the user', examples: [3] }),
    createdAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'When the user was created', examples: ['2023-03-01T12:04:26.061Z'] })
      .exactOptional(),
    userName: z
      .string()
      .nullable()
      .meta({ description: 'The name of the user', examples: ['SomeUser'] })
      .exactOptional(),
    lastSeen: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The last time the user logged in',
        examples: ['2023-03-01T12:04:26.061Z'],
      })
      .exactOptional(),
    accessibleProjects: z
      .array(z.string())
      .meta({
        description: 'A list of project ids that this user has access to',
        examples: [['default', 'project2']],
      }),
    groups: z
      .array(z.string())
      .meta({
        description: 'A list of group names that this user is a member of',
        examples: [['group1', 'group2']],
      }),
    rootRole: z
      .string()
      .meta({ description: 'The name of the root role that this user has', examples: ['ADMIN'] }),
    userEmail: z
      .string()
      .meta({ description: 'The email address of the user', examples: ['some-user@example.com'] }),
  })
  .meta({ description: 'Describes a single set of access for a user' })

export type UserAccessSchema = z.infer<typeof UserAccessSchemaSchema>

export const AccessOverviewSchemaSchema = z
  .object({
    overview: z
      .array(UserAccessSchemaSchema)
      .meta({ description: 'A list of user access details' })
      .exactOptional(),
  })
  .meta({
    description: 'Data containing an overview of all the projects and groups users have access to',
  })

export type AccessOverviewSchema = z.infer<typeof AccessOverviewSchemaSchema>

export const CreateBannerSchemaSchema = z
  .strictObject({
    message: z
      .string()
      .meta({
        description: 'The message to display to all users. Supports markdown.',
        examples: ['**Reminder to everyone**: Maintenance is scheduled for *2337-12-27*.'],
      }),
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether the banner should be displayed currently. If not specified, defaults to true.',
        examples: [true],
      })
      .exactOptional(),
    variant: z
      .string()
      .meta({
        description:
          'The variant of the banner. One of "info", "warning", "error", or "success". If not specified, defaults to "info".',
        examples: ['info'],
      })
      .exactOptional(),
    sticky: z
      .boolean()
      .meta({
        description:
          'Whether the banner should be sticky on the screen. If not specified, defaults to `false`.',
        examples: [true],
      })
      .exactOptional(),
    icon: z
      .string()
      .nullable()
      .meta({
        description:
          'The icon to display on the banner. Can be one of https://fonts.google.com/icons. If not specified, this will be the default icon for the variant. If "none", no icon will be displayed.',
        examples: ['build'],
      })
      .exactOptional(),
    link: z
      .string()
      .nullable()
      .meta({
        description:
          'The link to display on the banner. Can either be an absolute or a relative link (e.g. absolute: "https://example.com" or relative: "/admin/service-accounts"). If "dialog", will display a dialog when clicked. If not specified, no link will be displayed.',
        examples: ['dialog'],
      })
      .exactOptional(),
    linkText: z
      .string()
      .nullable()
      .meta({
        description:
          'The text to display on the link. If not specified, will be displayed as "More info".',
        examples: ['Learn more'],
      })
      .exactOptional(),
    dialogTitle: z
      .string()
      .nullable()
      .meta({
        description:
          'The title to display on the dialog. If not specified, this will be the same as `linkText`.',
        examples: ['Learn more about it here'],
      })
      .exactOptional(),
    dialog: z
      .string()
      .nullable()
      .meta({
        description:
          'The markdown to display on the dialog. If not specified, no dialog will be displayed.',
        examples: [
          '# Information\n\nMaintenance is **scheduled**.\n\n## More details\n\nThis is an example dialog that supports Markdown.',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes the properties required to create or update a banner.' })

export type CreateBannerSchema = z.infer<typeof CreateBannerSchemaSchema>

export const BannerSchemaSchema = z
  .strictObject({
    id: z
      .int()
      .min(1)
      .meta({
        description:
          "The banner's ID. Banner IDs are incrementing integers. In other words, a more recently created banner will always have a higher ID than an older one.",
        examples: [7],
      }),
    message: z
      .string()
      .meta({
        description: 'The message to display to all users. Supports markdown.',
        examples: ['**Reminder to everyone**: Maintenance is scheduled for *2337-12-27*.'],
      }),
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether the banner should be displayed currently. If not specified, defaults to true.',
        examples: [true],
      })
      .exactOptional(),
    variant: z
      .string()
      .meta({
        description:
          'The variant of the banner. One of "info", "warning", "error", or "success". If not specified, defaults to "info".',
        examples: ['info'],
      })
      .exactOptional(),
    sticky: z
      .boolean()
      .meta({
        description:
          'Whether the banner should be sticky on the screen. If not specified, defaults to `false`.',
        examples: [true],
      })
      .exactOptional(),
    icon: z
      .string()
      .nullable()
      .meta({
        description:
          'The icon to display on the banner. Can be one of https://fonts.google.com/icons. If not specified, this will be the default icon for the variant. If "none", no icon will be displayed.',
        examples: ['build'],
      })
      .exactOptional(),
    link: z
      .string()
      .nullable()
      .meta({
        description:
          'The link to display on the banner. Can either be an absolute or a relative link (e.g. absolute: "https://example.com" or relative: "/admin/service-accounts"). If "dialog", will display a dialog when clicked. If not specified, no link will be displayed.',
        examples: ['dialog'],
      })
      .exactOptional(),
    linkText: z
      .string()
      .nullable()
      .meta({
        description:
          'The text to display on the link. If not specified, will be displayed as "More info".',
        examples: ['Learn more'],
      })
      .exactOptional(),
    dialogTitle: z
      .string()
      .nullable()
      .meta({
        description:
          'The title to display on the dialog. If not specified, this will be the same as `linkText`.',
        examples: ['Learn more about it here'],
      })
      .exactOptional(),
    dialog: z
      .string()
      .nullable()
      .meta({
        description:
          'The markdown to display on the dialog. If not specified, no dialog will be displayed.',
        examples: [
          '# Information\n\nMaintenance is **scheduled**.\n\n## More details\n\nThis is an example dialog that supports Markdown.',
        ],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time of when the banner was created.',
        examples: ['2023-12-27T13:37:00+01:00'],
      }),
  })
  .meta({ description: 'An object describing a banner to be displayed to all users.' })

export type BannerSchema = z.infer<typeof BannerSchemaSchema>

export const BannersSchemaSchema = z
  .strictObject({
    banners: z.array(BannerSchemaSchema).meta({ description: 'A list of banners.' }),
  })
  .meta({ description: 'A response model with a list of banners.' })

export type BannersSchema = z.infer<typeof BannersSchemaSchema>

export const CreateSignalEndpointSchemaSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether the signal endpoint is currently enabled. If not specified, defaults to true.',
        examples: [true],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The signal endpoint name. Must be URL-safe.',
        examples: ['cpu-over-90'],
      }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A more detailed description of the signal endpoint and its intended use.',
        examples: ['Notifies when CPU usage is over 90%.'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes the properties required to create or update a signal endpoint.' })

export type CreateSignalEndpointSchema = z.infer<typeof CreateSignalEndpointSchemaSchema>

export const SignalEndpointTokenSchemaSchema = z
  .strictObject({
    id: z
      .int()
      .min(1)
      .meta({
        description:
          "The signal endpoint token's ID. Signal endpoint token IDs are incrementing integers. In other words, a more recently created signal endpoint token will always have a higher ID than an older one.",
        examples: [7],
      }),
    token: z
      .string()
      .meta({
        description:
          'The token used for authentication. It is automatically generated by Unleash when the token is created and that is the only time this property is returned.',
        examples: ['signal_xyzrandomstring'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The signal endpoint token name.', examples: ['My external app #1'] }),
    signalEndpointId: z
      .int()
      .meta({
        description: 'The signal endpoint ID that this token belongs to.',
        examples: [1337],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time of when the signal endpoint token was created.',
        examples: ['2023-12-27T13:37:00+01:00'],
      }),
    createdByUserId: z
      .int()
      .meta({
        description: 'The ID of the user that created this signal endpoint token.',
        examples: [1337],
      }),
  })
  .meta({ description: 'An object describing a signal endpoint token.' })

export type SignalEndpointTokenSchema = z.infer<typeof SignalEndpointTokenSchemaSchema>

export const SignalEndpointSchemaSchema = z
  .strictObject({
    id: z
      .int()
      .min(1)
      .meta({
        description:
          "The signal endpoint's ID. Signal endpoint IDs are incrementing integers. In other words, a more recently created signal endpoint will always have a higher ID than an older one.",
        examples: [7],
      }),
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether the signal endpoint is currently enabled. If not specified, defaults to true.',
        examples: [true],
      }),
    name: z
      .string()
      .meta({
        description: 'The signal endpoint name. Must be URL-safe.',
        examples: ['cpu-over-90'],
      }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A more detailed description of the signal endpoint and its intended use.',
        examples: ['Notifies when CPU usage is over 90%.'],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time of when the signal endpoint was created.',
        examples: ['2023-12-27T13:37:00+01:00'],
      }),
    createdByUserId: z
      .int()
      .meta({
        description: 'The ID of the user that created this signal endpoint.',
        examples: [1337],
      }),
    url: z
      .string()
      .meta({
        description:
          'The full URL that should be used to call the signal endpoint. This property is only returned for newly created or updated signal endpoints.',
        examples: ['https://app.unleash-hosted.com/my-instance/signal-endpoint/cpu-over-90'],
      })
      .exactOptional(),
    tokens: z
      .array(SignalEndpointTokenSchemaSchema)
      .meta({ description: 'The list of tokens associated with the signal endpoint.' })
      .exactOptional(),
  })
  .meta({ description: 'An object describing a signal endpoint.' })

export type SignalEndpointSchema = z.infer<typeof SignalEndpointSchemaSchema>

export const SignalEndpointsSchemaSchema = z
  .strictObject({
    signalEndpoints: z
      .array(SignalEndpointSchemaSchema)
      .meta({ description: 'A list of signal endpoints.' }),
  })
  .meta({ description: 'A response model with a list of signal endpoints.' })

export type SignalEndpointsSchema = z.infer<typeof SignalEndpointsSchemaSchema>

export const CreateSignalEndpointTokenSchemaSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The signal endpoint token name.', examples: ['My external app #1'] }),
  })
  .meta({
    description: 'Describes the properties required to create or update a signal endpoint token.',
  })

export type CreateSignalEndpointTokenSchema = z.infer<typeof CreateSignalEndpointTokenSchemaSchema>

export const SignalEndpointTokensSchemaSchema = z
  .strictObject({
    signalEndpointTokens: z
      .array(SignalEndpointTokenSchemaSchema)
      .meta({ description: 'A list of signal endpoint tokens.' }),
  })
  .meta({ description: 'A response model with a list of signal endpoint tokens.' })

export type SignalEndpointTokensSchema = z.infer<typeof SignalEndpointTokensSchemaSchema>

export const FeedbackSchemaSchema = z
  .strictObject({
    id: z.number().meta({ description: 'The unique identifier of the feedback.', examples: [123] }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the feedback was provided.',
        examples: ['2022-12-12T12:13:24.218Z'],
      }),
    category: z
      .string()
      .meta({ description: 'The category of the feedback.', examples: ['UI/UX'] }),
    userType: z
      .string()
      .nullable()
      .meta({ description: 'The type of user providing the feedback.', examples: ['developer'] }),
    difficultyScore: z
      .number()
      .nullable()
      .meta({
        description: 'A score indicating the difficulty experienced by the user.',
        examples: [5],
      }),
    positive: z
      .string()
      .nullable()
      .meta({
        description: 'This field is for users to mention what they liked.',
        examples: ['Easy to navigate.'],
      }),
    areasForImprovement: z
      .string()
      .nullable()
      .meta({
        description:
          'Details aspects of the service or product that could benefit from enhancements or modifications. Aids in pinpointing areas needing attention for improvement.',
        examples: ['Slow response time.'],
      }),
  })
  .meta({ description: 'Schema representing feedback information.' })

export type FeedbackSchema = z.infer<typeof FeedbackSchemaSchema>

export const FeedbackListSchemaSchema = z
  .array(FeedbackSchemaSchema)
  .meta({ description: 'A list of feedback items.' })

export type FeedbackListSchema = z.infer<typeof FeedbackListSchemaSchema>

export const ProvideFeedbackSchemaSchema = z
  .strictObject({
    category: z
      .string()
      .meta({ description: 'The category of the feedback.', examples: ['UI/UX'] }),
    userType: z
      .string()
      .nullable()
      .meta({ description: 'The type of user providing the feedback.', examples: ['developer'] })
      .exactOptional(),
    difficultyScore: z
      .number()
      .nullable()
      .meta({
        description: 'A score indicating the difficulty experienced by the user.',
        examples: [5],
      })
      .exactOptional(),
    positive: z
      .string()
      .nullable()
      .meta({
        description: 'This field is for users to mention what they liked.',
        examples: ['Easy to navigate.'],
      })
      .exactOptional(),
    areasForImprovement: z
      .string()
      .nullable()
      .meta({
        description:
          'Details aspects of the service or product that could benefit from enhancements or modifications. Aids in pinpointing areas needing attention for improvement.',
        examples: ['Slow response time.'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Schema representing the creation of feedback information.' })

export type ProvideFeedbackSchema = z.infer<typeof ProvideFeedbackSchemaSchema>

export const LicenseUpdateSchemaSchema = z
  .strictObject({ token: z.string().meta({ description: 'The actual license token.' }) })
  .meta({ description: 'A model representing a set license token.' })

export type LicenseUpdateSchema = z.infer<typeof LicenseUpdateSchemaSchema>

export const LicenseReadSchemaSchema = z
  .strictObject({
    token: z.string().meta({ description: 'The actual license token.' }).exactOptional(),
    isValid: z.boolean().meta({ description: 'Whether the license is valid or not.' }),
    customer: z
      .string()
      .meta({
        description:
          'Name of the customer that owns the license. This is the name of the company that purchased the license.',
      })
      .exactOptional(),
    type: z.string().meta({ description: 'Type of license.' }).exactOptional(),
    instanceName: z
      .string()
      .meta({ description: 'Name of the Unleash instance where this license is valid.' })
      .exactOptional(),
    instanceId: z
      .string()
      .meta({ description: 'Identifier of the Unleash instance where this license is valid.' })
      .exactOptional(),
    plan: z.string().meta({ description: 'Name of plan that the license is for.' }).exactOptional(),
    resources: z
      .strictObject({
        seats: z.number().meta({ description: 'Number of seats in the license.' }).exactOptional(),
        releaseTemplates: z
          .number()
          .meta({ description: 'Number of release templates in the license.' })
          .exactOptional(),
        edgeInstances: z
          .number()
          .meta({ description: 'Number of Edge instances in the license.' })
          .exactOptional(),
        readOnlyUsers: z
          .number()
          .meta({ description: 'Number of read-only users in the license.' })
          .exactOptional(),
      })
      .meta({ description: 'The resources available in the license.' })
      .exactOptional(),
    expireAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date when the license expires.', examples: ['2023-07-31T13:33:02Z'] })
      .exactOptional(),
    issuedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Date when the license was issued.',
        examples: ['2023-07-31T13:33:02Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A model representing a license response.' })

export type LicenseReadSchema = z.infer<typeof LicenseReadSchemaSchema>

export const LicenseCheckSchemaSchema = z
  .strictObject({
    isValid: z
      .boolean()
      .meta({ description: 'Whether or not the current Unleash license is considered valid' }),
    message: z
      .string()
      .meta({
        description: 'Message describing the current state of the Unleash license',
        examples: ['Your license expired 3 days ago'],
      })
      .exactOptional(),
    messageType: z
      .enum(['info', 'warning', 'error'])
      .meta({
        description: 'Type of messages, whether it is an informative or a warning',
        examples: ['info'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A model representing a license check response.' })

export type LicenseCheckSchema = z.infer<typeof LicenseCheckSchemaSchema>

export const EdgeLicenseStateSchemaSchema = z
  .strictObject({
    edgeLicenseState: z
      .enum(['Valid', 'Invalid', 'Expired'])
      .meta({ description: 'State of the current Enterprise Edge license' }),
  })
  .meta({ description: 'A model representing the Edge license state response.' })

export type EdgeLicenseStateSchema = z.infer<typeof EdgeLicenseStateSchemaSchema>

export const GithubRepositoriesSchemaSchema = z
  .strictObject({
    repositories: z
      .array(z.string())
      .meta({
        description: 'Names of the repositories the GitHub App installation can access.',
        examples: [['unleash', 'unleash-client-node']],
      }),
  })
  .meta({ description: 'The GitHub repositories the GitHub integration can access.' })

export type GithubRepositoriesSchema = z.infer<typeof GithubRepositoriesSchemaSchema>

export const LicensedUserSchemaSchema = z
  .strictObject({
    date: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date associated with the licensed users count.',
        examples: ['2024-10-01T00:00:00.000Z'],
      }),
    count: z
      .int()
      .min(0)
      .meta({ description: 'The count of licensed users on the given date.', examples: [100] }),
  })
  .meta({ description: 'A schema representing a single licensed user data point.' })

export type LicensedUserSchema = z.infer<typeof LicensedUserSchemaSchema>

export const LicensedUsersSchemaSchema = z
  .strictObject({
    seatCount: z
      .int()
      .min(0)
      .meta({
        description:
          'The total number of licensed seats currently available for this Unleash instance.',
        examples: [25],
      }),
    licensedUsers: z
      .object({
        history: z
          .array(LicensedUserSchemaSchema)
          .meta({ description: 'A monthly history of licensed user counts.' }),
        current: z
          .int()
          .min(0)
          .meta({ description: 'The current number of licenses in use.', examples: [25] }),
      })
      .meta({ description: 'An object containing historical and current licensed user data.' }),
  })
  .meta({ description: 'A response model representing user license data.' })

export type LicensedUsersSchema = z.infer<typeof LicensedUsersSchemaSchema>

export const SignalSchemaSchema = z
  .strictObject({
    id: z
      .int()
      .min(1)
      .meta({
        description:
          "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
        examples: [7],
      }),
    payload: z
      .object({})
      .meta({ description: 'The payload of the signal.', examples: [{ cpu: 92, memory: 85 }] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time of when the signal was created.',
        examples: ['2023-12-27T13:37:00+01:00'],
      }),
    source: z
      .literal('signal-endpoint')
      .meta({
        description:
          'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
        examples: ['signal-endpoint'],
      }),
    sourceId: z
      .int()
      .meta({
        description:
          'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
        examples: [1337],
      }),
    createdBySourceTokenId: z
      .int()
      .nullable()
      .meta({
        description:
          'The ID of the source token that created this signal. Only present if the signal was created by a signal endpoint.',
        examples: [1337],
      })
      .exactOptional(),
  })
  .meta({ description: 'An object describing a signal.' })

export type SignalSchema = z.infer<typeof SignalSchemaSchema>

export const SignalsSchemaSchema = z
  .strictObject({
    signals: z.array(SignalSchemaSchema).meta({ description: 'A list of signals.' }),
  })
  .meta({ description: 'A response model with a list of signals.' })

export type SignalsSchema = z.infer<typeof SignalsSchemaSchema>

export const CreateActionSchemaSchema = z
  .strictObject({
    action: z
      .string()
      .meta({ description: 'The name of the action to execute', examples: ['disable-feature'] }),
    sortOrder: z
      .int()
      .min(1)
      .meta({ description: 'The order in which the action should be executed', examples: [1] }),
    executionParams: z
      .any()
      .default({})
      .meta({
        description: 'A map of parameters to pass to the action',
        examples: [{ featureName: 'my-feature' }],
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a single action' })

export type CreateActionSchema = z.infer<typeof CreateActionSchemaSchema>

export const CreateActionsSchemaSchema = z
  .strictObject({
    name: z
      .string()
      .meta({ description: 'The name of the action set', examples: ['Disable new features'] }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'The description of the action set',
        examples: ['Disables new features when error rate is above threshold'],
      })
      .exactOptional(),
    actorId: z
      .int()
      .min(1)
      .meta({
        description: 'The id of the service account that will execute the action',
        examples: [12],
      }),
    enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether this action set is enabled or not', examples: [true] })
      .exactOptional(),
    actions: z
      .array(CreateActionSchemaSchema)
      .meta({
        description:
          'The list of actions to execute in sequential order when the action set is triggered',
      }),
    match: z
      .strictObject({
        source: z
          .literal('signal-endpoint')
          .meta({ description: 'Match the source of the signal', examples: ['signal-endpoint'] }),
        sourceId: z
          .number()
          .meta({ description: 'Match the source id of the signal', examples: [123] }),
        payload: z
          .any()
          .meta({
            description: 'Match the payload of the signal',
            examples: [{ type: 'error-rate-above-threshold' }],
          }),
      })
      .meta({
        description: 'Defines a matching rule for the signal that will trigger the action set',
      }),
  })
  .meta({
    description: 'An action set defines actions that Unleash performs when a signal is matched.',
  })

export type CreateActionsSchema = z.infer<typeof CreateActionsSchemaSchema>

export const ActionSchemaSchema = z
  .strictObject({
    id: z
      .int()
      .min(1)
      .meta({ description: 'The id of the action set', examples: [1] }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time of when the action was created.',
        examples: ['2023-12-27T13:37:00+01:00'],
      }),
    createdByUserId: z
      .int()
      .meta({ description: 'The id of user that created this action set', examples: [1] }),
    action: z
      .string()
      .meta({ description: 'The name of the action to execute', examples: ['disable-feature'] }),
    sortOrder: z
      .int()
      .min(1)
      .meta({ description: 'The order in which the action should be executed', examples: [1] }),
    executionParams: z
      .any()
      .default({})
      .meta({
        description: 'A map of parameters to pass to the action',
        examples: [{ featureName: 'my-feature' }],
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a single action response' })

export type ActionSchema = z.infer<typeof ActionSchemaSchema>

export const ActionsSchemaSchema = z
  .strictObject({
    id: z
      .int()
      .min(1)
      .meta({ description: 'The ID of the action set.', examples: [1] }),
    project: z
      .string()
      .meta({ description: 'The project that this action set belongs to.', examples: ['default'] }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time of when the action set was created.',
        examples: ['2023-12-27T13:37:00+01:00'],
      }),
    createdByUserId: z
      .int()
      .meta({ description: 'The ID of the user that created this action set.', examples: [1] }),
    name: z
      .string()
      .meta({ description: 'The name of the action set', examples: ['Disable new features'] }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'The description of the action set',
        examples: ['Disables new features when error rate is above threshold'],
      })
      .exactOptional(),
    actorId: z
      .int()
      .min(1)
      .meta({
        description: 'The id of the service account that will execute the action',
        examples: [12],
      }),
    enabled: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether this action set is enabled or not', examples: [true] })
      .exactOptional(),
    actions: z
      .array(ActionSchemaSchema)
      .meta({
        description:
          'The list of actions to execute in sequential order when the action set is triggered.',
      }),
    match: z
      .strictObject({
        source: z
          .literal('signal-endpoint')
          .meta({ description: 'Match the source of the signal', examples: ['signal-endpoint'] }),
        sourceId: z
          .number()
          .meta({ description: 'Match the source id of the signal', examples: [123] }),
        payload: z
          .any()
          .meta({
            description: 'Match the payload of the signal',
            examples: [{ type: 'error-rate-above-threshold' }],
          }),
      })
      .meta({
        description: 'Defines a matching rule for the signal that will trigger the action set',
      }),
  })
  .meta({ description: 'A response model with an identifiable action set.' })

export type ActionsSchema = z.infer<typeof ActionsSchemaSchema>

export const ActionsListSchemaSchema = z
  .strictObject({
    actions: z.array(ActionsSchemaSchema).meta({ description: 'A list of action sets.' }),
  })
  .meta({ description: 'A response model with a list of action sets.' })

export type ActionsListSchema = z.infer<typeof ActionsListSchemaSchema>

export const InstanceInsightsSchemaSchema = z
  .strictObject({
    userTrends: z
      .array(
        z.strictObject({
          date: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'A UTC date when the stats were captured. Time is the very end of a given day.',
              examples: ['2024-01-12T23:59:59.999Z'],
            }),
          total: z
            .number()
            .meta({
              description: 'The number of actual Unleash users on a particular day',
              examples: [100],
            }),
          active: z
            .number()
            .meta({
              description: 'The number of active Unleash users on a particular day',
              examples: [98],
            }),
          inactive: z
            .number()
            .meta({
              description: 'The number of inactive Unleash users on a particular day',
              examples: [2],
            }),
        }),
      )
      .meta({ description: 'How number of users changed over time' }),
    flagTrends: z
      .array(
        z.strictObject({
          date: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'A UTC date when the stats were captured. Time is the very end of a given day.',
              examples: ['2024-01-12T23:59:59.999Z'],
            }),
          total: z
            .number()
            .meta({ description: 'The number of all flags on a particular day', examples: [100] }),
          active: z
            .number()
            .meta({
              description: 'The number of active flags on a particular day',
              examples: [98],
            }),
          stale: z
            .number()
            .meta({
              description: 'The number of user marked stale flags on a particular day',
              examples: [0],
            }),
          potentiallyStale: z
            .number()
            .meta({
              description:
                'The number of time calculated potentially stale flags on a particular day',
              examples: [2],
            }),
        }),
      )
      .meta({ description: 'How number of flags changed over time' }),
    projectFlagTrends: z
      .array(
        z.strictObject({
          week: z
            .string()
            .meta({
              description: 'Year and week in a given year for which the stats were calculated',
              examples: ['2024-40'],
            }),
          project: z
            .string()
            .meta({
              description: 'Project id of the project the flag trends belong to',
              examples: ['default'],
            }),
          health: z
            .number()
            .meta({
              description: 'Use `technicalDebt` instead.',
              examples: [50],
              deprecated: true,
            }),
          technicalDebt: z
            .number()
            .min(0)
            .max(100)
            .meta({
              description:
                "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt) on a scale from 0 to 100",
              examples: [20],
            })
            .exactOptional(),
          timeToProduction: z
            .number()
            .meta({
              description:
                'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
              examples: [10],
            })
            .exactOptional(),
          date: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'A UTC date when the stats were captured. Time is the very end of a given day.',
              examples: ['2024-01-12T23:59:59.999Z'],
            }),
          total: z
            .number()
            .meta({ description: 'The number of all flags on a particular day', examples: [100] }),
          active: z
            .number()
            .meta({
              description: 'The number of active flags on a particular day',
              examples: [98],
            }),
          stale: z
            .number()
            .meta({
              description: 'The number of user marked stale flags on a particular day',
              examples: [0],
            }),
          potentiallyStale: z
            .number()
            .meta({
              description:
                'The number of time calculated potentially stale flags on a particular day',
              examples: [2],
            }),
          users: z
            .number()
            .meta({
              description: 'The number of users who have access to the project',
              examples: [30],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'How number of flags per project changed over time' }),
    metricsSummaryTrends: z
      .array(
        z.strictObject({
          week: z
            .string()
            .meta({
              description:
                'Year and week in a given year for which the metrics summary was calculated',
              examples: ['2024-01'],
            }),
          date: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'A UTC date when metrics summary was captured. Time is the very end of a given day.',
              examples: ['2024-01-12T23:59:59.999Z'],
            }),
          project: z
            .string()
            .meta({
              description: 'Project id of the project the impressions summary belong to',
              examples: ['default'],
            }),
          totalRequests: z
            .number()
            .meta({
              description: 'Total number of times all project flags were requested ',
              examples: [50],
            }),
          totalYes: z
            .number()
            .meta({
              description:
                'Total number of times all project flags were exposed across all environments',
              examples: [50],
            }),
          totalNo: z
            .number()
            .meta({
              description:
                'Total number of times all project flags were not exposed across all environments',
              examples: [50],
            }),
          totalApps: z
            .number()
            .meta({
              description: 'Total number of applications the impression data belong to',
              examples: [50],
            }),
          totalFlags: z
            .number()
            .meta({
              description: 'Total number of flags the impression data belong to',
              examples: [50],
            }),
          totalEnvironments: z
            .number()
            .meta({
              description: 'Total number of environments the impression data belong to',
              examples: [50],
            }),
        }),
      )
      .meta({ description: 'How metrics data per project changed over time' }),
    environmentTypeTrends: z
      .array(
        z.strictObject({
          date: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'A UTC date when the stats were captured. Time is the very end of a given day.',
              examples: ['2024-01-12T23:59:59.999Z'],
            }),
          week: z
            .string()
            .meta({
              description: 'Year and week in a given year for which the stats were calculated',
              examples: ['2024-01'],
            }),
          environmentType: z
            .string()
            .meta({
              description: 'Environment type the data belongs too',
              examples: ['production'],
            }),
          totalUpdates: z
            .number()
            .meta({
              description:
                'Total number of times configuration has been updated in the environment type ',
              examples: [50],
            }),
        }),
      )
      .meta({ description: 'How updates per environment type changed over time' }),
    lifecycleTrends: z
      .array(
        z.strictObject({
          week: z
            .string()
            .meta({
              description: 'Year and week in a given year for which the stats were calculated',
              examples: ['2024-15'],
            }),
          date: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'A UTC date when the stats were captured. Time is the very end of a given week.',
              examples: ['2024-04-12T23:59:59.999Z'],
            }),
          newProductionFlags: z
            .number()
            .meta({
              description: 'Number of flags that entered production during this week',
              examples: [5],
            }),
          project: z
            .string()
            .meta({ description: 'Project id that the flags belong to', examples: ['default'] }),
        }),
      )
      .meta({ description: 'Weekly count of new flags entering production' }),
    creationArchiveTrends: z
      .array(
        z.strictObject({
          week: z
            .string()
            .meta({
              description: 'Year and week in a given year for which the stats were calculated',
              examples: ['2024-15'],
            }),
          date: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'A UTC date when the stats were captured. Time is the very end of a given week.',
              examples: ['2024-04-12T23:59:59.999Z'],
            }),
          project: z
            .string()
            .meta({ description: 'Project id that the flags belong to', examples: ['default'] }),
          createdFlags: z
            .record(z.string(), z.number().min(0))
            .meta({
              description: 'Count of newly created flags by flag type',
              examples: [{ experiment: 5, release: 2, operational: 1 }],
            }),
          archivedFlags: z
            .number()
            .min(0)
            .meta({ description: 'Total count of archived flags during this week', examples: [3] }),
        }),
      )
      .meta({ description: 'Weekly count of created vs archived flags by project and flag type' }),
  })
  .meta({
    description:
      "A summary of this Unleash instance's usage statistics, including user and flag counts, and trends over time.",
  })

export type InstanceInsightsSchema = z.infer<typeof InstanceInsightsSchemaSchema>

export const LifecycleTrendsSchemaSchema = z
  .strictObject({
    lifecycleTrends: z
      .strictObject({
        develop: z.strictObject({
          totalFlags: z.number().meta({ examples: [35] }),
          medianDaysInCurrentStage: z.number().meta({ examples: [28] }),
          medianDaysHistorically: z.number().meta({ examples: [25] }),
          categories: z.strictObject({
            experimental: z.strictObject({
              flagsOlderThanWeek: z.number().meta({ examples: [15] }),
              newFlagsThisWeek: z.number().meta({ examples: [13] }),
            }),
            release: z.strictObject({
              flagsOlderThanWeek: z.number().meta({ examples: [13] }),
              newFlagsThisWeek: z.number().meta({ examples: [0] }),
            }),
            permanent: z.strictObject({
              flagsOlderThanWeek: z.number().meta({ examples: [7] }),
              newFlagsThisWeek: z.number().meta({ examples: [0] }),
            }),
          }),
        }),
        production: z.strictObject({
          totalFlags: z.number().meta({ examples: [10] }),
          medianDaysInCurrentStage: z.number().meta({ examples: [14] }),
          medianDaysHistorically: z.number().meta({ examples: [12] }),
          categories: z.strictObject({
            experimental: z.strictObject({
              flagsOlderThanWeek: z.number().meta({ examples: [2] }),
              newFlagsThisWeek: z.number().meta({ examples: [5] }),
            }),
            release: z.strictObject({
              flagsOlderThanWeek: z.number().meta({ examples: [2] }),
              newFlagsThisWeek: z.number().meta({ examples: [1] }),
            }),
            permanent: z.strictObject({
              flagsOlderThanWeek: z.number().meta({ examples: [3] }),
              newFlagsThisWeek: z.number().meta({ examples: [0] }),
            }),
          }),
        }),
        cleanup: z.strictObject({
          totalFlags: z.number().meta({ examples: [5] }),
          medianDaysInCurrentStage: z.number().meta({ examples: [16] }),
          medianDaysHistorically: z.number().meta({ examples: [18] }),
          categories: z.strictObject({
            experimental: z.strictObject({
              flagsOlderThanWeek: z.number().meta({ examples: [0] }),
              newFlagsThisWeek: z.number().meta({ examples: [3] }),
            }),
            release: z.strictObject({
              flagsOlderThanWeek: z.number().meta({ examples: [0] }),
              newFlagsThisWeek: z.number().meta({ examples: [1] }),
            }),
            permanent: z.strictObject({
              flagsOlderThanWeek: z.number().meta({ examples: [1] }),
              newFlagsThisWeek: z.number().meta({ examples: [0] }),
            }),
          }),
        }),
      })
      .meta({ description: 'Aggregated view of feature flag lifecycle across environments' }),
  })
  .meta({ description: 'Aggregated view of feature flag lifecycle trends across environments' })

export type LifecycleTrendsSchema = z.infer<typeof LifecycleTrendsSchemaSchema>

export const SignalEndpointSignalSchemaSchema = z
  .strictObject({
    id: z
      .int()
      .min(1)
      .meta({
        description:
          "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
        examples: [7],
      })
      .exactOptional(),
    payload: z
      .object({})
      .meta({ description: 'The payload of the signal.', examples: [{ cpu: 92, memory: 85 }] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time of when the signal was created.',
        examples: ['2023-12-27T13:37:00+01:00'],
      }),
    source: z
      .literal('signal-endpoint')
      .meta({
        description:
          'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
        examples: ['signal-endpoint'],
      }),
    sourceId: z
      .int()
      .meta({
        description:
          'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
        examples: [1337],
      }),
    tokenName: z
      .string()
      .nullable()
      .meta({
        description: 'The name of the token used to register this signal.',
        examples: ['signal-endpoint-token'],
      })
      .exactOptional(),
  })
  .meta({ description: 'An object describing a signal originated from a signal endpoint.' })

export type SignalEndpointSignalSchema = z.infer<typeof SignalEndpointSignalSchemaSchema>

export const SignalEndpointSignalsSchemaSchema = z
  .strictObject({
    signalEndpointSignals: z
      .array(SignalEndpointSignalSchemaSchema)
      .meta({ description: 'A list of signals originated from a signals endpoint.' }),
  })
  .meta({
    description: 'A response model with a list of signals originated from a signals endpoint.',
  })

export type SignalEndpointSignalsSchema = z.infer<typeof SignalEndpointSignalsSchemaSchema>

export const ActionEventSchemaSchema = z
  .strictObject({
    id: z
      .int()
      .min(1)
      .meta({ description: 'The id of the action set', examples: [1] }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time of when the action was created.',
        examples: ['2023-12-27T13:37:00+01:00'],
      }),
    createdByUserId: z
      .int()
      .meta({ description: 'The id of user that created this action set', examples: [1] }),
    action: z
      .string()
      .meta({ description: 'The name of the action to execute', examples: ['disable-feature'] }),
    sortOrder: z
      .int()
      .min(1)
      .meta({ description: 'The order in which the action should be executed', examples: [1] }),
    executionParams: z
      .any()
      .default({})
      .meta({
        description: 'A map of parameters to pass to the action',
        examples: [{ featureName: 'my-feature' }],
      })
      .exactOptional(),
    state: z
      .enum(['not started', 'started', 'success', 'failed'])
      .meta({
        description:
          'The state of the action. Can be one of `not started`, `started`, `success`, or `failed`.',
      }),
    details: z
      .string()
      .nullable()
      .meta({ description: 'The details of the action event, if any.' })
      .exactOptional(),
  })
  .meta({ description: 'An object describing an action event.' })

export type ActionEventSchema = z.infer<typeof ActionEventSchemaSchema>

export const ActionSetEventSchemaSchema = z
  .strictObject({
    id: z
      .int()
      .min(1)
      .meta({
        description:
          "The action set event's ID. Action set event IDs are incrementing integers. In other words, a more recently created action set event will always have a higher ID than an older one.",
        examples: [7],
      }),
    actionSetId: z
      .int()
      .meta({
        description: 'The ID of the action set that the action set event belongs to.',
        examples: [42],
      }),
    signalId: z
      .int()
      .meta({
        description: 'The ID of the signal that triggered this action set event.',
        examples: [1337],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time of when the action set event was created. In other words, the date and time of when the action set started executing.',
        examples: ['2023-12-27T13:37:00+01:00'],
      }),
    state: z
      .enum(['started', 'success', 'failed'])
      .meta({
        description:
          'The state of the action set event. Can be one of `started`, `success`, or `failed`.',
        examples: ['started'],
      }),
    signal: SignalSchemaSchema.meta({
      description: 'The signal that triggered this action set event.',
    }),
    actionSet: z
      .strictObject({
        id: z
          .int()
          .min(1)
          .meta({ description: 'The ID of the action set.', examples: [1] }),
        project: z
          .string()
          .meta({
            description: 'The project that this action set belongs to.',
            examples: ['default'],
          }),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time of when the action set was created.',
            examples: ['2023-12-27T13:37:00+01:00'],
          }),
        createdByUserId: z
          .int()
          .meta({ description: 'The ID of the user that created this action set.', examples: [1] }),
        name: z
          .string()
          .meta({ description: 'The name of the action set', examples: ['Disable new features'] }),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'The description of the action set',
            examples: ['Disables new features when error rate is above threshold'],
          })
          .exactOptional(),
        actorId: z
          .int()
          .min(1)
          .meta({
            description: 'The id of the service account that will execute the action',
            examples: [12],
          }),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether this action set is enabled or not', examples: [true] })
          .exactOptional(),
        actions: z
          .array(ActionEventSchemaSchema)
          .meta({
            description:
              'The list of actions executed in sequential order when the action set was triggered, decorated with the individual action states.',
          }),
        match: z
          .strictObject({
            source: z
              .literal('signal-endpoint')
              .meta({
                description: 'Match the source of the signal',
                examples: ['signal-endpoint'],
              }),
            sourceId: z
              .number()
              .meta({ description: 'Match the source id of the signal', examples: [123] }),
            payload: z
              .any()
              .meta({
                description: 'Match the payload of the signal',
                examples: [{ type: 'error-rate-above-threshold' }],
              }),
          })
          .meta({
            description: 'Defines a matching rule for the signal that will trigger the action set',
          }),
      })
      .meta({
        description:
          'The action set this action set event belongs to, where the individual actions are decorated with the respective action states.',
      }),
  })
  .meta({ description: 'An object describing an action event.' })

export type ActionSetEventSchema = z.infer<typeof ActionSetEventSchemaSchema>

export const ActionSetEventsSchemaSchema = z
  .strictObject({
    actionSetEvents: z
      .array(ActionSetEventSchemaSchema)
      .meta({ description: 'A list of action set events.' }),
  })
  .meta({ description: 'A response model with a list of action set events.' })

export type ActionSetEventsSchema = z.infer<typeof ActionSetEventsSchemaSchema>

export const ActionDefinitionParameterSchemaSchema = z
  .strictObject({
    name: z
      .enum(['project', 'environment', 'featureName', 'tag'])
      .meta({ description: 'The name of the parameter.', examples: ['project'] }),
    label: z
      .string()
      .meta({ description: 'The label of the parameter.', examples: ['Param name'] }),
    type: z
      .enum(['select', 'hidden'])
      .meta({ description: 'The parameter type.', examples: ['select'] }),
    optional: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether the parameter is optional.', examples: [true] })
      .exactOptional(),
    options: z
      .array(z.string().meta({ examples: ['default'] }))
      .meta({ description: 'Lists of options to be used for the parameter.' })
      .exactOptional(),
  })
  .meta({ description: 'Defines a parameter for an action.' })

export type ActionDefinitionParameterSchema = z.infer<typeof ActionDefinitionParameterSchemaSchema>

export const ActionDefinitionSchemaSchema = z
  .strictObject({
    label: z
      .string()
      .meta({ description: 'The label of the action.', examples: ['Enable a feature'] }),
    description: z
      .string()
      .meta({
        description: 'A description for the action.',
        examples: ['Enable a feature flag in a specific environment.'],
      }),
    category: z
      .string()
      .meta({ description: 'The category of the action.', examples: ['Feature flags'] }),
    permissions: z
      .array(z.string())
      .meta({
        description: 'The permissions required to perform the action.',
        examples: [['UPDATE_FEATURE']],
      }),
    parameters: z
      .array(ActionDefinitionParameterSchemaSchema)
      .meta({ description: 'The parameters required to perform the action.' }),
  })
  .meta({ description: 'Configuration of a single action and its parameters.' })

export type ActionDefinitionSchema = z.infer<typeof ActionDefinitionSchemaSchema>

export const ActionDefinitionsConfigSchemaSchema = z
  .strictObject({
    TOGGLE_FEATURE_ON: ActionDefinitionSchemaSchema.exactOptional(),
    TOGGLE_FEATURE_OFF: ActionDefinitionSchemaSchema.exactOptional(),
    TOGGLE_FEATURES_ON_BY_TAG: ActionDefinitionSchemaSchema.exactOptional(),
    TOGGLE_FEATURES_OFF_BY_TAG: ActionDefinitionSchemaSchema.exactOptional(),
  })
  .meta({ description: 'Configuration of different actions and their parameters.' })

export type ActionDefinitionsConfigSchema = z.infer<typeof ActionDefinitionsConfigSchemaSchema>

export const ToggleFeatureActionSchemaSchema = z
  .object({
    project: z.string().meta({ description: 'The project where the feature is located' }),
    environment: z.string().meta({ description: 'The environment we want to target' }),
    featureName: z.string().meta({ description: 'The name of the feature we want to target' }),
  })
  .meta({ description: 'Input data required for the action' })

export type ToggleFeatureActionSchema = z.infer<typeof ToggleFeatureActionSchemaSchema>

export const ToggleFeaturesByTagActionSchemaSchema = z
  .object({
    project: z
      .string()
      .meta({ description: 'The project where the feature is located', examples: ['default'] }),
    environment: z
      .string()
      .meta({ description: 'The environment we want to target', examples: ['development'] }),
    tag: z
      .string()
      .meta({
        description: 'The tag we want to target, in the following format: `[TAG_TYPE]:[TAG_VALUE]`',
        examples: ['simple:tag'],
      }),
  })
  .meta({ description: 'Input data required for the action' })

export type ToggleFeaturesByTagActionSchema = z.infer<typeof ToggleFeaturesByTagActionSchemaSchema>

export const TrafficUsageApiDataSchemaSchema = z
  .strictObject({
    days: z
      .array(
        z.object({
          day: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'The day of the period for which the usage is recorded',
              examples: ['2023-04-19T00:00:00.000Z'],
            }),
          trafficTypes: z
            .array(
              z.object({
                group: z
                  .string()
                  .meta({ description: 'The traffic group', examples: ['successful-requests'] }),
                count: z.number().meta({ description: 'The number of requests', examples: [100] }),
              }),
            )
            .meta({
              description: 'Contains the recorded data usage for each type of traffic group',
            }),
        }),
      )
      .meta({
        description:
          'An array containing each day in the selected period that has data usage recorded',
      }),
    apiPath: z
      .string()
      .meta({
        description: 'The path of the API that the recorded data usage is for',
        examples: ['/api/client/features'],
      }),
  })
  .meta({
    description:
      'Contains the recorded data usage for each API path, segmented by day and type of traffic',
  })

export type TrafficUsageApiDataSchema = z.infer<typeof TrafficUsageApiDataSchemaSchema>

export const TrafficUsageApiMonthlyDataSchemaSchema = z
  .strictObject({
    months: z
      .array(
        z.strictObject({
          month: z
            .string()
            .regex(/^[0-9]{4}-[0-9]{2}$/)
            .meta({
              description: 'The month this data usage is recorded for',
              examples: ['2023-04'],
            }),
          trafficTypes: z
            .array(
              z.strictObject({
                group: z
                  .string()
                  .meta({ description: 'The traffic group', examples: ['successful-requests'] }),
                count: z.number().meta({ description: 'The number of requests', examples: [100] }),
              }),
            )
            .meta({
              description: 'Contains the recorded data usage for each type of traffic group',
            }),
        }),
      )
      .meta({
        description:
          'An array containing each month in the selected range that has data usage recorded',
      }),
    apiPath: z
      .string()
      .meta({
        description: 'The path of the API that the recorded data usage is for',
        examples: ['/api/client/features'],
      }),
  })
  .meta({
    description:
      'Contains the recorded data usage for each API path, segmented by month and type of traffic',
  })

export type TrafficUsageApiMonthlyDataSchema = z.infer<
  typeof TrafficUsageApiMonthlyDataSchemaSchema
>

export const TrafficUsageDataSegmentedCombinedSchemaSchema = z
  .strictObject({
    grouping: z
      .enum(['monthly', 'daily'])
      .meta({
        description: 'Whether the data is aggregated by month or by day.',
        examples: ['monthly'],
      }),
    dateRange: z
      .strictObject({
        from: z.iso
          .date()
          .meta({ description: 'The start of the dateRange', examples: ['2023-04-01'] }),
        to: z.iso
          .date()
          .meta({ description: 'The end of the dateRange', examples: ['2023-04-30'] }),
      })
      .meta({
        description:
          'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
      }),
    apiData: z
      .array(
        z.strictObject({
          apiPath: z.string().meta({ description: 'The API path', examples: ['/api/client'] }),
          dataPoints: z
            .array(
              z.strictObject({
                period: z
                  .string()
                  .regex(/^\d{4}-\d{2}(-\d{2})?$/)
                  .meta({
                    description:
                      'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
                    examples: ['2023-04-01'],
                  }),
                trafficTypes: z
                  .array(
                    z.strictObject({
                      group: z
                        .string()
                        .meta({
                          description: 'The type of traffic',
                          examples: ['successful-requests'],
                        }),
                      count: z
                        .int()
                        .min(0)
                        .meta({ description: 'The number of requests', examples: [42] }),
                    }),
                  )
                  .meta({ description: 'The recorded traffic types for the data point' }),
              }),
            )
            .meta({ description: 'The recorded data points for the API path' }),
        }),
      )
      .meta({ description: 'Contains the recorded daily/monthly data usage for each API path' }),
  })
  .meta({
    description:
      'Contains the recorded data usage for each API path, segmented by day/month and type of traffic',
  })

export type TrafficUsageDataSegmentedCombinedSchema = z.infer<
  typeof TrafficUsageDataSegmentedCombinedSchemaSchema
>

export const MeteredConnectionsSchemaSchema = z
  .strictObject({
    grouping: z
      .enum(['monthly', 'daily'])
      .meta({
        description: 'Whether the data is aggregated by month or by day.',
        examples: ['monthly'],
      }),
    dateRange: z
      .strictObject({
        from: z.iso
          .date()
          .meta({ description: 'The start of the dateRange', examples: ['2023-04-01'] }),
        to: z.iso
          .date()
          .meta({ description: 'The end of the dateRange', examples: ['2023-04-30'] }),
      })
      .meta({
        description:
          'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
      }),
    apiData: z
      .array(
        z.strictObject({
          meteredGroup: z
            .string()
            .meta({
              description:
                'The metered group representing charging unit in the organization using Unleash',
              examples: ['default'],
            }),
          dataPoints: z
            .array(
              z.strictObject({
                period: z
                  .string()
                  .regex(/^\d{4}-\d{2}(-\d{2})?$/)
                  .meta({
                    description:
                      'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
                    examples: ['2023-04-01'],
                  }),
                connections: z
                  .number()
                  .min(0)
                  .meta({
                    description:
                      'Number of connections. 1 connection = 7200 backend SDK requests per day',
                    examples: [10.5],
                  }),
              }),
            )
            .meta({ description: 'The recorded data points for the metered group' }),
        }),
      )
      .meta({
        description: 'Contains the recorded daily/monthly connections for each metered group',
      }),
  })
  .meta({ description: 'Contains the recorded metered groups connections segmented by day/month' })

export type MeteredConnectionsSchema = z.infer<typeof MeteredConnectionsSchemaSchema>

export const MeteredRequestsSchemaSchema = z
  .strictObject({
    grouping: z
      .enum(['monthly', 'daily'])
      .meta({
        description: 'Whether the data is aggregated by month or by day.',
        examples: ['monthly'],
      }),
    dateRange: z
      .strictObject({
        from: z.iso
          .date()
          .meta({ description: 'The start of the dateRange', examples: ['2023-04-01'] }),
        to: z.iso
          .date()
          .meta({ description: 'The end of the dateRange', examples: ['2023-04-30'] }),
      })
      .meta({
        description:
          'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
      }),
    apiData: z
      .array(
        z.strictObject({
          meteredGroup: z
            .string()
            .meta({
              description:
                'The metered group representing charging unit in the organization using Unleash',
              examples: ['default'],
            }),
          dataPoints: z
            .array(
              z.strictObject({
                period: z
                  .string()
                  .regex(/^\d{4}-\d{2}(-\d{2})?$/)
                  .meta({
                    description:
                      'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
                    examples: ['2023-04-01'],
                  }),
                requests: z
                  .number()
                  .min(0)
                  .meta({ description: 'Number of requests', examples: [1200] }),
              }),
            )
            .meta({ description: 'The recorded data points for the metered group' }),
        }),
      )
      .meta({ description: 'Contains the recorded daily/monthly requests for each metered group' }),
  })
  .meta({ description: 'Contains the recorded metered groups requests segmented by day/month' })

export type MeteredRequestsSchema = z.infer<typeof MeteredRequestsSchemaSchema>

export const ScimSettingsSchemaSchema = z
  .strictObject({
    enabled: z
      .boolean()
      .meta({ description: 'Whether SCIM provisioning is currently enabled.', examples: [true] }),
    hasToken: z
      .boolean()
      .meta({
        description: 'Whether a SCIM provisioning API token is currently set.',
        examples: [true],
      }),
  })
  .meta({ description: 'An object describing settings for SCIM provisioning.' })

export type ScimSettingsSchema = z.infer<typeof ScimSettingsSchemaSchema>

export const SetScimSettingsSchemaSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether SCIM provisioning is currently enabled.', examples: [true] }),
  })
  .meta({ description: 'An object describing settings for SCIM provisioning.' })

export type SetScimSettingsSchema = z.infer<typeof SetScimSettingsSchemaSchema>

export const RemoteMcpSettingsSchemaSchema = z
  .strictObject({
    enabled: z
      .boolean()
      .meta({ description: 'Whether the remote MCP server is currently enabled.' }),
    feedbackOptIn: z
      .boolean()
      .meta({
        description:
          'Experimental: Whether the instance has opted in to sharing remote MCP usage feedback with Unleash. If not set, it defaults to `true` (opted in).',
      })
      .exactOptional(),
  })
  .meta({ description: 'An object describing the remote MCP server settings.' })

export type RemoteMcpSettingsSchema = z.infer<typeof RemoteMcpSettingsSchemaSchema>

export const UpsertPayloadSchemaSchemaSchema = z
  .object({
    schema: z
      .record(z.string(), z.any())
      .meta({
        description: 'A JSON Schema document, draft 2020-12.',
        examples: [
          { type: 'object', properties: { model: { type: 'string' } }, required: ['model'] },
        ],
      }),
  })
  .meta({ description: 'The schema that the variant payloads of a feature flag have to match.' })

export type UpsertPayloadSchemaSchema = z.infer<typeof UpsertPayloadSchemaSchemaSchema>

export const ValidateVariantPayloadsSchemaSchema = z
  .strictObject({
    payloads: z
      .array(
        z.strictObject({
          variantName: z
            .string()
            .meta({
              description: 'The name of the variant the payload belongs to.',
              examples: ['blue'],
            }),
          value: z
            .string()
            .meta({
              description: 'The json payload of the variant, as text.',
              examples: ['{"model":"gpt-5"}'],
            }),
        }),
      )
      .max(100)
      .meta({ description: 'The json variant payloads to validate, at most 100 per request.' }),
  })
  .meta({ description: 'The json variant payloads you are about to save to a feature flag.' })

export type ValidateVariantPayloadsSchema = z.infer<typeof ValidateVariantPayloadsSchemaSchema>

export const VariantPayloadsValidationSchemaSchema = z
  .strictObject({
    nonMatchingPayloads: z
      .array(
        z.strictObject({
          variantName: z.string().meta({ examples: ['blue'] }),
          value: z
            .string()
            .meta({ description: 'The payload as it was sent.', examples: ['{"color":1}'] }),
          error: z
            .string()
            .meta({
              description:
                'Why the payload is not accepted: it is not valid JSON, or it does not match the schema.',
              examples: ['data/color must be string'],
            }),
        }),
      )
      .meta({
        description:
          'Every payload that is not accepted, with the reason. Empty when all payloads are accepted.',
      }),
  })
  .meta({
    description:
      'The result of validating json variant payloads you are about to save against the payload schema of a feature flag.',
  })

export type VariantPayloadsValidationSchema = z.infer<typeof VariantPayloadsValidationSchemaSchema>

export const PayloadSchemaValidationSchemaSchema = z
  .strictObject({
    nonMatchingPayloads: z
      .array(
        z.strictObject({
          source: z
            .strictObject({
              kind: z.enum(['strategy', 'changeRequest', 'releasePlan']),
              id: z
                .string()
                .meta({
                  description:
                    'The strategy id, the change request id, or the milestone strategy id, depending on the kind.',
                  examples: ['01JYJ7V6A6WJ2XM3Z7Q5S1K9RT'],
                }),
            })
            .meta({
              description:
                'Where the payload is stored: a strategy of the flag, a pending change request, or a milestone strategy of a release plan on the flag.',
            }),
          variantName: z.string().meta({ examples: ['blue'] }),
          value: z
            .string()
            .meta({ description: 'The stored json payload.', examples: ['{"color":1}'] }),
          error: z
            .string()
            .meta({
              description: 'Why the payload does not match the schema.',
              examples: ['data/color must be string'],
            }),
        }),
      )
      .meta({
        description:
          'Every stored json variant payload that does not match the schema, with the reason and where the payload is stored. Empty when the schema can be saved.',
      }),
  })
  .meta({
    description:
      'The result of validating a payload schema you are about to set against the stored json variant payloads of a feature flag.',
  })

export type PayloadSchemaValidationSchema = z.infer<typeof PayloadSchemaValidationSchemaSchema>

type InferredPayloadSchemaPropertySchemaType = {
  type?:
    | 'boolean'
    | 'integer'
    | 'number'
    | 'string'
    | 'object'
    | 'array'
    | ('boolean' | 'integer' | 'number' | 'string' | 'object' | 'array' | 'null')[]
  properties?: { [key: string]: InferredPayloadSchemaPropertySchemaType }
  required?: string[]
  items?: InferredPayloadSchemaPropertySchemaType
  format?: 'date-time' | 'uuid' | 'email' | 'uri'
  enum?: (string | null)[]
  default?: string | number | boolean
}

export const InferredPayloadSchemaPropertySchemaSchema: z.ZodType<InferredPayloadSchemaPropertySchemaType> =
  z
    .strictObject({
      type: z
        .xor([
          z.enum(['boolean', 'integer', 'number', 'string', 'object', 'array']),
          z
            .array(z.enum(['boolean', 'integer', 'number', 'string', 'object', 'array', 'null']))
            .length(2),
        ])
        .meta({
          description:
            'The JSON type of the value. A pair of a type and `null` when some payloads have `null` there.',
          examples: [['string', 'null']],
        })
        .exactOptional(),
      properties: z
        .record(
          z.string(),
          z.lazy(() => InferredPayloadSchemaPropertySchemaSchema),
        )
        .meta({
          description: 'The schemas of the properties of an object value, by property name.',
        })
        .exactOptional(),
      required: z
        .array(z.string())
        .meta({
          description:
            'The properties of an object value that every stored payload has with a non-null value.',
          examples: [['color']],
        })
        .exactOptional(),
      items: z
        .lazy(() => InferredPayloadSchemaPropertySchemaSchema)
        .meta({ description: 'The schema of the items of an array value.' })
        .exactOptional(),
      format: z
        .enum(['date-time', 'uuid', 'email', 'uri'])
        .meta({
          description:
            'The format of a string value. Present when every stored string value there has it.',
          examples: ['date-time'],
        })
        .exactOptional(),
      enum: z
        .array(z.string().nullable())
        .meta({
          description:
            'The values a string value is limited to. Present when the stored payloads repeat a few short values there. Includes `null` when the value is nullable.',
          examples: [['eu', 'us']],
        })
        .exactOptional(),
      default: z
        .xor([z.string(), z.number(), z.boolean()])
        .meta({
          description:
            'The value every stored payload has there. Present only on values the payload is required to have.',
          examples: ['blue'],
        })
        .exactOptional(),
    })
    .meta({
      description:
        'A JSON Schema, draft 2020-12, inferred for one value in the json variant payloads stored for a feature flag. Empty when the stored payloads hold values of different types there, so any value matches.',
    })

export type InferredPayloadSchemaPropertySchema = z.infer<
  typeof InferredPayloadSchemaPropertySchemaSchema
>

export const InferredPayloadSchemaSchemaSchema = z
  .strictObject({
    schema: z
      .strictObject({
        type: z
          .enum(['object', 'array'])
          .meta({
            description:
              'The JSON type of the payloads. Absent when the flag has no stored json variant payloads, or some are objects and others are arrays, so any of them matches.',
          })
          .exactOptional(),
        properties: z
          .record(z.string(), InferredPayloadSchemaPropertySchemaSchema)
          .meta({
            description:
              'The schemas of the properties of object payloads, by property name. Absent when the flag has no stored json object payloads.',
          })
          .exactOptional(),
        required: z
          .array(z.string())
          .meta({
            description:
              'The properties that every stored object payload has with a non-null value. Absent when the flag has no stored json object payloads.',
            examples: [['color']],
          })
          .exactOptional(),
        items: InferredPayloadSchemaPropertySchemaSchema.meta({
          description:
            'The schema of the items of array payloads. Absent when the stored items are of different types, or there are none, so any item matches.',
        }).exactOptional(),
        examples: z
          .array(z.xor([z.any(), z.array(z.any())]))
          .meta({
            description: 'Every distinct stored json variant payload.',
            examples: [[{ color: 'blue' }, { color: 'red' }]],
          }),
      })
      .meta({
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
      }),
  })
  .meta({
    description:
      'A payload schema inferred from the json variant payloads stored for a feature flag.',
  })

export type InferredPayloadSchemaSchema = z.infer<typeof InferredPayloadSchemaSchemaSchema>

export const ScimTokenSchemaSchema = z
  .strictObject({
    token: z
      .string()
      .meta({
        description:
          'The token used for SCIM API authentication. Can be revoked at a later stage by generating a new one.',
        examples: ['xyzrandomstring'],
      }),
  })
  .meta({ description: 'An object describing a SCIM provisioning API token.' })

export type ScimTokenSchema = z.infer<typeof ScimTokenSchemaSchema>

export const ChangeRequestPlaygroundRequestSchemaSchema = z
  .object({ context: SdkContextSchemaSchema })
  .meta({
    description:
      'Data for the playground API to evaluate flags with change request applied in preview mode',
  })

export type ChangeRequestPlaygroundRequestSchema = z.infer<
  typeof ChangeRequestPlaygroundRequestSchemaSchema
>

export const SamlSettingsResponseSchemaSchema = z
  .object({
    enabled: z
      .literal(true)
      .meta({
        description: 'Whether to enable or disable SAML 2.0 for this instance',
        examples: [true],
      })
      .exactOptional(),
    entityId: z
      .string()
      .meta({
        description: 'The SAML 2.0 entity ID',
        examples: ['http://localhost:8080/auth/realms/master'],
      })
      .exactOptional(),
    signOnUrl: z
      .string()
      .meta({
        description: 'Which URL to use for Single Sign On',
        examples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
      })
      .exactOptional(),
    certificate: z
      .string()
      .meta({
        description: 'The X509 certificate used to validate requests',
        examples: [
          'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
        ],
      })
      .exactOptional(),
    signOutUrl: z
      .string()
      .meta({
        description: 'Which URL to use for Single Sign Out',
        examples: ['http://localhost:8080/auth/realms/master/protocol/saml'],
      })
      .exactOptional(),
    spCertificate: z
      .string()
      .meta({
        description: 'Signing certificate for sign out requests',
        examples: [
          'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
        ],
      })
      .exactOptional(),
    autoCreate: z
      .boolean()
      .meta({
        description:
          'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
        examples: [true],
      })
      .exactOptional(),
    emailDomains: z
      .string()
      .meta({
        description:
          'A comma separated list of email domains that Unleash will auto create user accounts for.',
        examples: ['getunleash.io,unleash-hosted.com'],
      })
      .exactOptional(),
    defaultRootRole: z
      .enum(['Viewer', 'Editor', 'Admin'])
      .meta({ description: 'Assign this root role to auto created users', examples: ['Editor'] })
      .exactOptional(),
    defaultRootRoleId: z
      .number()
      .meta({
        description:
          'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
        examples: [2],
      })
      .exactOptional(),
    enableGroupSyncing: z
      .boolean()
      .meta({
        description:
          'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
        examples: [false],
      })
      .exactOptional(),
    groupJsonPath: z
      .string()
      .meta({
        description:
          'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
        examples: ['groups'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for SAML settings' })

export type SamlSettingsResponseSchema = z.infer<typeof SamlSettingsResponseSchemaSchema>

export const OidcSettingsResponseSchemaSchema = z
  .object({
    enabled: z
      .literal(true)
      .meta({
        description: 'Whether to enable or disable OpenID Connect for this instance',
        examples: [true],
      })
      .exactOptional(),
    discoverUrl: z
      .url()
      .meta({
        description:
          'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
        examples: ['https://myoidchost.azure.com/.well-known/openid-configuration'],
      })
      .exactOptional(),
    clientId: z
      .string()
      .meta({
        description: 'The OIDC client ID of this application.',
        examples: ['FB87266D-CDDB-4BCF-BB1F-8392FD0EDC1B'],
      })
      .exactOptional(),
    secret: z
      .string()
      .meta({
        description: 'Shared secret from OpenID server. Used to authenticate login requests',
        examples: ['qjcVfeFjEfoYAF3AEsX2IMUWYuUzAbXO'],
      })
      .exactOptional(),
    autoCreate: z
      .boolean()
      .meta({ description: 'Auto create users based on email addresses from login tokens' })
      .exactOptional(),
    enableSingleSignOut: z
      .boolean()
      .meta({
        description:
          'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
      })
      .exactOptional(),
    defaultRootRole: z
      .enum(['Viewer', 'Editor', 'Admin'])
      .meta({
        description:
          '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
      })
      .exactOptional(),
    defaultRootRoleId: z
      .number()
      .meta({
        description:
          'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
        examples: [2],
      })
      .exactOptional(),
    emailDomains: z
      .string()
      .meta({
        description:
          'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
        examples: ['getunleash.io,getunleash.ai'],
      })
      .exactOptional(),
    acrValues: z
      .string()
      .meta({
        description:
          'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
        examples: ['urn:okta:loa:2fa:any phr'],
      })
      .exactOptional(),
    idTokenSigningAlgorithm: z
      .enum(['RS256', 'RS384', 'RS512'])
      .meta({
        description:
          'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
        examples: ['RS256'],
      })
      .exactOptional(),
    enableGroupSyncing: z
      .boolean()
      .meta({
        description:
          'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
        examples: [false],
      })
      .exactOptional(),
    groupJsonPath: z
      .string()
      .meta({
        description:
          'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
        examples: ['groups'],
      })
      .exactOptional(),
    addGroupsScope: z
      .boolean()
      .meta({
        description:
          "When enabled Unleash will also request the 'groups' scope as part of the login request.",
        examples: [false],
      })
      .exactOptional(),
    enablePkce: z
      .boolean()
      .meta({
        description:
          'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
        examples: [false],
      })
      .exactOptional(),
    extraScopes: z
      .string()
      .meta({
        description:
          'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
        examples: ['custom_scope1 custom_scope2'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for OpenID Connect settings' })

export type OidcSettingsResponseSchema = z.infer<typeof OidcSettingsResponseSchemaSchema>

export const SignalQuerySignalSchemaSchema = z
  .strictObject({
    id: z
      .int()
      .min(1)
      .meta({
        description:
          "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
        examples: [7],
      }),
    payload: z
      .object({})
      .meta({ description: 'The payload of the signal.', examples: [{ cpu: 92, memory: 85 }] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time of when the signal was created.',
        examples: ['2023-12-27T13:37:00+01:00'],
      }),
    source: z
      .literal('signal-endpoint')
      .meta({
        description:
          'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
        examples: ['signal-endpoint'],
      }),
    sourceId: z
      .int()
      .meta({
        description:
          'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
        examples: [1337],
      }),
    tokenName: z
      .string()
      .nullable()
      .meta({
        description: 'The name of the token used to register this signal.',
        examples: ['signal-endpoint-token'],
      })
      .exactOptional(),
    sourceName: z
      .string()
      .nullable()
      .meta({
        description: 'The name of the source that registered this signal.',
        examples: ['cpu-over-90'],
      })
      .exactOptional(),
    sourceDescription: z
      .string()
      .nullable()
      .meta({
        description: 'A more detailed description of the source that registered this signal.',
        examples: ['Notifies when CPU usage is over 90%.'],
      })
      .exactOptional(),
  })
  .meta({ description: 'An object describing a signal enriched with source data.' })

export type SignalQuerySignalSchema = z.infer<typeof SignalQuerySignalSchemaSchema>

export const SignalQueryResponseSchemaSchema = z
  .strictObject({
    signals: z.array(SignalQuerySignalSchemaSchema).meta({ description: 'The list of signals' }),
    total: z
      .int()
      .min(0)
      .meta({ description: 'The total count of signals', examples: [842] }),
  })
  .meta({ description: 'A list of signals that have been registered by the system' })

export type SignalQueryResponseSchema = z.infer<typeof SignalQueryResponseSchemaSchema>

export const CreateReleasePlanMilestoneStrategySchemaSchema = z
  .looseObject({
    sortOrder: z
      .number()
      .meta({ description: 'The order of the strategy in the list', examples: [9999] }),
    title: z
      .string()
      .nullable()
      .meta({
        description: 'A descriptive title for the strategy',
        examples: ['Gradual Rollout 25-Prod'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the strategy type', examples: ['flexibleRollout'] })
      .exactOptional(),
    strategyName: z
      .string()
      .meta({
        description: 'The name of the strategy type',
        examples: ['flexibleRollout'],
        deprecated: true,
      })
      .exactOptional(),
    parameters: ParametersSchemaSchema.meta({
      description: 'An object containing the parameters for the strategy',
      examples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
    }).exactOptional(),
    constraints: z
      .array(ConstraintSchemaSchema)
      .meta({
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
      })
      .exactOptional(),
    variants: z
      .array(CreateStrategyVariantSchemaSchema)
      .meta({ description: 'Strategy level variants' })
      .exactOptional(),
    segments: z
      .array(z.number())
      .meta({ description: 'Ids of segments to use for this strategy', examples: [[1, 2]] })
      .exactOptional(),
  })
  .meta({ description: 'Schema representing the creation of a release plan milestone strategy.' })

export type CreateReleasePlanMilestoneStrategySchema = z.infer<
  typeof CreateReleasePlanMilestoneStrategySchemaSchema
>

export const CreateReleasePlanMilestoneSchemaSchema = z
  .looseObject({
    name: z
      .string()
      .meta({ description: 'The name of the milestone.', examples: ['My milestone'] }),
    sortOrder: z
      .int()
      .meta({ description: 'The order of the milestone in the release plan.', examples: [1] }),
    strategies: z
      .array(CreateReleasePlanMilestoneStrategySchemaSchema)
      .meta({ description: 'A list of strategies that are attached to this milestone.' })
      .exactOptional(),
    transitionCondition: z
      .xor([
        z
          .strictObject({
            type: z
              .literal('time')
              .meta({
                description:
                  'Discriminator for time-based transitions. Omitting it means time-based.',
                examples: ['time'],
              })
              .exactOptional(),
            intervalMinutes: z
              .int()
              .min(1)
              .meta({
                description: 'The interval in minutes before transitioning',
                examples: [30],
              }),
          })
          .meta({ description: 'Transition after a fixed amount of time from milestone start' }),
        z
          .strictObject({
            type: z
              .literal('exposure')
              .meta({
                description: 'Discriminator for exposure-based transitions',
                examples: ['exposure'],
              }),
            minimumExposures: z
              .int()
              .min(1)
              .meta({
                description:
                  'The total number of enabled evaluations of the feature required before transitioning',
                examples: [1000],
              }),
          })
          .meta({
            description:
              'Transition once the feature has been exposed (evaluated as enabled) enough times in total',
          }),
      ])
      .meta({
        description:
          'When set, release plans created from this template automatically progress from this milestone to the next one once the condition is met.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Schema representing the creation of a release plan milestone.' })

export type CreateReleasePlanMilestoneSchema = z.infer<
  typeof CreateReleasePlanMilestoneSchemaSchema
>

export const CreateReleasePlanTemplateSchemaSchema = z
  .looseObject({
    name: z
      .string()
      .meta({ description: 'The name of the release template.', examples: ['My release plan'] }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A description of the release template.',
        examples: ['This is my release plan'],
      })
      .exactOptional(),
    milestones: z
      .array(CreateReleasePlanMilestoneSchemaSchema)
      .meta({ description: 'A list of the milestones in this release template.' })
      .exactOptional(),
  })
  .meta({ description: 'Schema representing the creation of a release template.' })

export type CreateReleasePlanTemplateSchema = z.infer<typeof CreateReleasePlanTemplateSchemaSchema>

export const UpdateReleasePlanTemplateSchemaSchema = z
  .looseObject({
    name: z
      .string()
      .meta({ description: 'The name of the release template.', examples: ['My release plan'] }),
    description: z
      .string()
      .nullable()
      .meta({
        description: 'A description of the release template.',
        examples: ['This is my release plan'],
      })
      .exactOptional(),
    milestones: z
      .array(CreateReleasePlanMilestoneSchemaSchema)
      .nullable()
      .meta({ description: 'A list of the milestones in this release template.' })
      .exactOptional(),
  })
  .meta({ description: 'Schema representing the update of a release template.' })

export type UpdateReleasePlanTemplateSchema = z.infer<typeof UpdateReleasePlanTemplateSchemaSchema>

export const ReplaceReleasePlanMilestoneStrategySchemaSchema = z
  .looseObject({
    name: z
      .string()
      .meta({ description: 'The name of the strategy type', examples: ['flexibleRollout'] })
      .exactOptional(),
    title: z
      .string()
      .nullable()
      .meta({
        description: 'A descriptive title for the strategy',
        examples: ['Gradual Rollout 25-Prod'],
      })
      .exactOptional(),
    sortOrder: z
      .number()
      .meta({ description: 'The order of the strategy in the list', examples: [9999] }),
    constraints: z
      .array(ConstraintSchemaSchema)
      .meta({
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
      })
      .exactOptional(),
    variants: z
      .array(CreateStrategyVariantSchemaSchema)
      .meta({ description: 'Strategy level variants' })
      .exactOptional(),
    parameters: ParametersSchemaSchema.meta({
      description: 'An object containing the parameters for the strategy',
      examples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
    }).exactOptional(),
    segments: z
      .array(z.number())
      .meta({ description: 'Ids of segments to use for this strategy', examples: [[1, 2]] })
      .exactOptional(),
    strategyName: z
      .string()
      .meta({
        description: 'The name of the strategy type',
        examples: ['flexibleRollout'],
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A replacement strategy supplied when updating a milestone. The parent milestone supplies the milestoneId.',
  })

export type ReplaceReleasePlanMilestoneStrategySchema = z.infer<
  typeof ReplaceReleasePlanMilestoneStrategySchemaSchema
>

export const UpdateReleasePlanMilestoneSchemaSchema = z
  .looseObject({
    name: z
      .string()
      .meta({ description: 'The name of the milestone.', examples: ['My milestone'] })
      .exactOptional(),
    sortOrder: z
      .int()
      .meta({ description: 'The order of the milestone in the release plan.', examples: [1] })
      .exactOptional(),
    releasePlanDefinitionId: z
      .string()
      .meta({
        description: 'The ID of the release plan/template that this milestone belongs to.',
        examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'],
      }),
    strategies: z
      .array(ReplaceReleasePlanMilestoneStrategySchemaSchema)
      .meta({ description: 'A list of strategies that are attached to this milestone.' })
      .exactOptional(),
  })
  .meta({ description: 'Schema representing the update of a release plan milestone.' })

export type UpdateReleasePlanMilestoneSchema = z.infer<
  typeof UpdateReleasePlanMilestoneSchemaSchema
>

export const UpdateReleasePlanMilestoneStrategySchemaSchema = z
  .looseObject({
    id: z
      .string()
      .meta({
        description: "The milestone strategy's ID. Milestone strategy IDs are ulids.",
        examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'],
      })
      .exactOptional(),
    milestoneId: z
      .string()
      .meta({
        description: 'The ID of the milestone that this strategy belongs to.',
        examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
      }),
    sortOrder: z
      .number()
      .meta({ description: 'The order of the strategy in the list', examples: [9999] }),
    title: z
      .string()
      .nullable()
      .meta({
        description: 'A descriptive title for the strategy',
        examples: ['Gradual Rollout 25-Prod'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the strategy type', examples: ['flexibleRollout'] })
      .exactOptional(),
    strategyName: z
      .string()
      .meta({
        description: 'Deprecated alias for name. Use name instead.',
        examples: ['flexibleRollout'],
        deprecated: true,
      })
      .exactOptional(),
    parameters: ParametersSchemaSchema.meta({
      description: 'An object containing the parameters for the strategy',
      examples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
    }).exactOptional(),
    constraints: z
      .array(ConstraintSchemaSchema)
      .meta({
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
      })
      .exactOptional(),
    variants: z
      .array(CreateStrategyVariantSchemaSchema)
      .meta({ description: 'Strategy level variants' })
      .exactOptional(),
    segments: z
      .array(z.number())
      .meta({ description: 'Ids of segments to use for this strategy', examples: [[1, 2]] })
      .exactOptional(),
  })
  .meta({ description: 'Schema representing the update of a release plan milestone.' })

export type UpdateReleasePlanMilestoneStrategySchema = z.infer<
  typeof UpdateReleasePlanMilestoneStrategySchemaSchema
>

export const EdgeEndpointTrafficSchemaSchema = z
  .strictObject({
    requests200: z.number().min(0).meta({ description: 'Number of 20x requests' }).exactOptional(),
    requests304: z.number().min(0).meta({ description: 'Number of 30x requests' }).exactOptional(),
  })
  .meta({ description: 'Represents traffic data for a single endpoint in Edge' })

export type EdgeEndpointTrafficSchema = z.infer<typeof EdgeEndpointTrafficSchemaSchema>

export const EdgeProcessMetricsSchemaSchema = z
  .object({
    cpuUsage: z
      .number()
      .min(0)
      .meta({ description: 'CPU usage, in seconds, since start of process.', examples: [54.54] }),
    memoryUsage: z
      .number()
      .min(0)
      .meta({
        description: 'Current process_resident_memory (in bytes) usage.',
        examples: [34000432],
      }),
  })
  .meta({ description: 'Represents Edge instance resource usage data.' })

export type EdgeProcessMetricsSchema = z.infer<typeof EdgeProcessMetricsSchemaSchema>

export const EdgeLatencyMetricsSchemaSchema = z
  .strictObject({
    avg: z.number().min(0).meta({ description: 'Average time per request in milliseconds.' }),
    count: z.number().min(0).meta({ description: 'Total number of requests made.' }),
    p99: z
      .number()
      .min(0)
      .meta({
        description: '99% of requests finished within this amount of milliseconds.',
        examples: [34.5],
      }),
  })
  .meta({ description: 'Representing latency for an Edge operation.' })

export type EdgeLatencyMetricsSchema = z.infer<typeof EdgeLatencyMetricsSchemaSchema>

export const EdgeInstanceTrafficSchemaSchema = z
  .strictObject({
    get: z
      .record(z.string(), EdgeLatencyMetricsSchemaSchema.nullable())
      .meta({ description: 'A map containing GET requests.' }),
    post: z
      .record(z.string(), EdgeLatencyMetricsSchemaSchema.nullable())
      .meta({ description: 'A map containing POST requests.' }),
    accessDenied: z
      .record(z.string(), EdgeLatencyMetricsSchemaSchema.nullable())
      .meta({ description: 'A map containing requests that were denied.' }),
    cachedResponses: z
      .record(z.string(), EdgeLatencyMetricsSchemaSchema.nullable())
      .meta({ description: 'A map containing requests that had cached responses.' }),
  })
  .meta({
    description:
      'Represents requests to the Edge instance (/api/client/features, /api/frontend, etc.)',
  })

export type EdgeInstanceTrafficSchema = z.infer<typeof EdgeInstanceTrafficSchemaSchema>

export const EdgeUpstreamLatencySchemaSchema = z
  .strictObject({
    features: EdgeLatencyMetricsSchemaSchema,
    metrics: EdgeLatencyMetricsSchemaSchema,
    edge: EdgeLatencyMetricsSchemaSchema,
  })
  .meta({
    description:
      'Latencies for upstream actions from Edge (downloading/syncing new features, uploading metrics, uploading instance data)',
  })

export type EdgeUpstreamLatencySchema = z.infer<typeof EdgeUpstreamLatencySchemaSchema>

export const EdgeRequestStatsSchemaSchema = z
  .object({
    '/api/client/features': EdgeEndpointTrafficSchemaSchema.meta({
      description: '20x and 30x requests to the client features endpoint',
    }).exactOptional(),
    '/api/frontend': EdgeEndpointTrafficSchemaSchema.meta({
      description: 'Traffic to the frontend endpoint',
    }).exactOptional(),
    '/api/proxy': EdgeEndpointTrafficSchemaSchema.meta({
      description:
        'Traffic to the proxy endpoint (proxy endpoint is deprecated, use /api/frontend instead)',
    }).exactOptional(),
    '/api/client/metrics': EdgeEndpointTrafficSchemaSchema.meta({
      description: 'Traffic to Edge Metrics (from SDKs)',
    }).exactOptional(),
    '/api/client/metrics/bulk': EdgeEndpointTrafficSchemaSchema.meta({
      description: 'Traffic to Edge Metrics (from other Edge instances)',
    }).exactOptional(),
    '/api/client/metrics/edge': EdgeEndpointTrafficSchemaSchema.meta({
      description: 'Traffic to Edge Metrics (from other Edge instances)',
    }).exactOptional(),
  })
  .meta({ description: 'Represents Edge traffic data.' })

export type EdgeRequestStatsSchema = z.infer<typeof EdgeRequestStatsSchemaSchema>

export const ConsumptionDataPointSchemaSchema = z.object({
  interval: z
    .array(z.int())
    .length(2)
    .meta({ description: 'Time interval in milliseconds [start, end].', examples: [[0, 15000]] }),
  requests: z.number().meta({ description: 'Number of requests in this interval' }),
})

export type ConsumptionDataPointSchema = z.infer<typeof ConsumptionDataPointSchemaSchema>

export const MeteredGroupConsumptionSchemaSchema = z.object({
  meteredGroup: z
    .string()
    .meta({ description: 'Name of the metered group', examples: ['default'] }),
  dataPoints: z
    .array(ConsumptionDataPointSchemaSchema)
    .meta({ description: 'Array of consumption data points' }),
})

export type MeteredGroupConsumptionSchema = z.infer<typeof MeteredGroupConsumptionSchemaSchema>

export const ConnectionConsumptionSchemaSchema = z.object({
  features: z
    .array(MeteredGroupConsumptionSchemaSchema)
    .meta({ description: 'Feature consumption data points' }),
  metrics: z
    .array(MeteredGroupConsumptionSchemaSchema)
    .meta({ description: 'Metrics consumption data points' }),
})

export type ConnectionConsumptionSchema = z.infer<typeof ConnectionConsumptionSchemaSchema>

export const RequestConsumptionSchemaSchema = z.array(
  z.object({
    meteredGroup: z
      .string()
      .meta({ description: 'Name of the metered group', examples: ['default'] }),
    requests: z
      .number()
      .meta({ description: 'Total number of requests for this metered group', examples: [10000] }),
  }),
)

export type RequestConsumptionSchema = z.infer<typeof RequestConsumptionSchemaSchema>

export const EdgeApiKeyRevisionIdSchemaSchema = z
  .object({
    environment: z
      .string()
      .meta({ description: 'The Unleash Environment this apiKey is synced for' }),
    projects: z
      .array(z.string())
      .meta({
        description: 'The list of projects this key is valid for or * if valid for all projects',
      }),
    revisionId: z
      .number()
      .min(0)
      .meta({ description: "The revision id of Edge's last successful sync of this key" }),
    lastUpdated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp of the last successful sync of this key' })
      .exactOptional(),
  })
  .meta({ description: 'Represents Edge sync state of api keys' })

export type EdgeApiKeyRevisionIdSchema = z.infer<typeof EdgeApiKeyRevisionIdSchemaSchema>

type EdgeInstanceDataSchemaType = {
  identifier: string
  appName: string
  region?: string | null
  edgeVersion: string
  processMetrics?: z.infer<typeof EdgeProcessMetricsSchemaSchema>
  started: string
  traffic: z.infer<typeof EdgeInstanceTrafficSchemaSchema>
  latencyUpstream: z.infer<typeof EdgeUpstreamLatencySchemaSchema>
  enricherMetrics?: {
    traffic: z.infer<typeof EdgeLatencyMetricsSchemaSchema>
    errors: number
    timeouts: number
  } | null
  connectedStreamingClients: number
  connectedEdges: EdgeInstanceDataSchemaType[]
  requestsSinceLastReport?: z.infer<typeof EdgeRequestStatsSchemaSchema>
  connectionConsumptionSinceLastReport?: z.infer<typeof ConnectionConsumptionSchemaSchema>
  requestConsumptionSinceLastReport?: z.infer<typeof RequestConsumptionSchemaSchema>
  hosting?: 'hosted' | 'self-hosted' | 'enterprise-self-hosted'
  apiKeyRevisionIds?: z.infer<typeof EdgeApiKeyRevisionIdSchemaSchema>[] | null
}

export const EdgeInstanceDataSchemaSchema: z.ZodType<EdgeInstanceDataSchemaType> = z
  .object({
    identifier: z
      .string()
      .meta({
        description:
          'The ID of the Edge process, typically a ULID. Newly generated for each restart of the instance.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
    appName: z
      .string()
      .meta({
        description:
          'The name of the application, configured by the user, typically persistent across restarts of Edge.',
        examples: ['unleash-edge-us-east-1'],
      }),
    region: z
      .string()
      .nullable()
      .meta({
        description:
          'Which region the Edge instance is running in. Set to AWS_REGION by default (if present).',
        examples: ['us-east-1'],
      })
      .exactOptional(),
    edgeVersion: z
      .string()
      .meta({
        description: 'Which version (semver) of Edge is the Edge instance running.',
        examples: ['19.6.3'],
      }),
    processMetrics: EdgeProcessMetricsSchemaSchema.nullable().exactOptional(),
    started: z.iso
      .datetime({ offset: true })
      .meta({ description: 'RFC3339 timestamp for when the Edge instance was started.' }),
    traffic: EdgeInstanceTrafficSchemaSchema,
    latencyUpstream: EdgeUpstreamLatencySchemaSchema,
    enricherMetrics: z
      .strictObject({
        traffic: EdgeLatencyMetricsSchemaSchema,
        errors: z.int().min(0),
        timeouts: z.int().min(0),
      })
      .nullable()
      .meta({ description: 'Context enrichment request latency, errors, and timeouts.' })
      .exactOptional(),
    connectedStreamingClients: z
      .number()
      .min(0)
      .meta({ description: 'How many streaming clients are connected to the Edge instance.' }),
    connectedEdges: z
      .array(z.lazy(() => EdgeInstanceDataSchemaSchema))
      .meta({ description: 'A list of Edge instances connected to the Edge instance.' }),
    requestsSinceLastReport: EdgeRequestStatsSchemaSchema.meta({
      description:
        "Requests made to edge's endpoints since last report. Meant to be used for billing purposes.",
    }).exactOptional(),
    connectionConsumptionSinceLastReport: ConnectionConsumptionSchemaSchema.meta({
      description:
        'Connection consumption data since last report, including features and metrics consumption. Used for long-lived backend SDKs with backend controlled number of instances.',
    }).exactOptional(),
    requestConsumptionSinceLastReport: RequestConsumptionSchemaSchema.meta({
      description:
        'Request consumption data since last report, grouped by metered group. Used for frontend SDKs with unpredictable and potentially large number of user devices running those SDKs.',
    }).exactOptional(),
    hosting: z
      .enum(['hosted', 'self-hosted', 'enterprise-self-hosted'])
      .meta({
        description:
          'A marker that tells Unleash whether this Edge instance is self-hosted, enterprise self-hosted, or hosted by Unleash.',
      })
      .exactOptional(),
    apiKeyRevisionIds: z
      .array(EdgeApiKeyRevisionIdSchemaSchema)
      .nullable()
      .meta({
        description:
          'List of API keys (represented by their environment and projects) and revision ids to make it easier to track sync state of edge',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents Edge instance observability data.' })

export type EdgeInstanceDataSchema = z.infer<typeof EdgeInstanceDataSchemaSchema>

export const CdnApiTokenSchemaSchema = z
  .object({
    tokenName: z
      .string()
      .meta({ description: 'The name of the token.', examples: ['token-64522'] }),
    project: z
      .string()
      .meta({
        description:
          'The project that the token should be valid for. Defaults to "*" meaning every project.',
        examples: ['project-851'],
      })
      .exactOptional(),
    environment: z
      .string()
      .meta({
        description: 'The environment that the token should be valid for.',
        examples: ['development'],
      }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'The time when this token should expire.',
        examples: ['2023-07-04T11:26:24+02:00'],
      })
      .exactOptional(),
  })
  .meta({ description: 'The data required to create an CDN API token.' })

export type CdnApiTokenSchema = z.infer<typeof CdnApiTokenSchemaSchema>

export const CdnApiTokensSchemaSchema = z
  .object({
    tokens: z
      .array(CdnApiTokenSchemaSchema)
      .meta({ description: 'List of tokens for CDN' })
      .exactOptional(),
  })
  .meta({ description: 'List of CDN tokens.' })

export type CdnApiTokensSchema = z.infer<typeof CdnApiTokensSchemaSchema>

export const ChangeRequestReviewerSchemaSchema = z
  .strictObject({
    id: z.number().meta({ description: 'Id of the user available to review', examples: [23] }),
    email: z
      .string()
      .meta({ description: 'The email of the approving user', examples: ['email@example.com'] }),
    username: z
      .string()
      .nullable()
      .meta({ description: 'The username of the approving user', examples: ['unleash-user'] })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'The name of the approving user', examples: ['Reviewer Approver'] })
      .exactOptional(),
    imageUrl: z
      .url()
      .nullable()
      .meta({ description: "The URL where the user's image can be found." })
      .exactOptional(),
  })
  .meta({ description: 'Information about a user available to review a change request' })

export type ChangeRequestReviewerSchema = z.infer<typeof ChangeRequestReviewerSchemaSchema>

export const ChangeRequestAvailableReviewersSchemaSchema = z
  .strictObject({
    reviewers: z
      .array(ChangeRequestReviewerSchemaSchema)
      .meta({ description: 'a list of reviewers' }),
  })
  .meta({ description: 'A list of users available to review a change request.' })

export type ChangeRequestAvailableReviewersSchema = z.infer<
  typeof ChangeRequestAvailableReviewersSchemaSchema
>

export const AvailableImpactMetricsSchemaSchema = z
  .strictObject({
    metrics: z
      .array(
        z.strictObject({
          name: z
            .string()
            .meta({ description: 'The metric name.', examples: ['http_requests_total'] }),
          help: z
            .string()
            .meta({
              description: 'The help text for the metric.',
              examples: ['Total number of HTTP requests.'],
            }),
          displayName: z
            .string()
            .meta({
              description: 'A human-readable display name.',
              examples: ['HTTP Requests Total'],
            }),
          source: z
            .enum(['internal', 'external'])
            .meta({
              description: 'Whether this metric comes from an internal or external source.',
              examples: ['internal'],
            }),
        }),
      )
      .meta({ description: 'The list of available impact metrics.' }),
  })
  .meta({ description: 'Response containing the available impact metrics and their metadata.' })

export type AvailableImpactMetricsSchema = z.infer<typeof AvailableImpactMetricsSchemaSchema>

export const ImpactMetricsDataSchemaSchema = z
  .strictObject({
    start: z
      .string()
      .meta({
        description: 'The start of the queried time range as a Unix epoch timestamp in seconds.',
        examples: ['1712745600'],
      }),
    end: z
      .string()
      .meta({
        description: 'The end of the queried time range as a Unix epoch timestamp in seconds.',
        examples: ['1712832000'],
      }),
    step: z
      .string()
      .meta({ description: 'The step interval between data points.', examples: ['15m'] }),
    series: z
      .array(
        z.strictObject({
          metric: z
            .record(z.string(), z.string())
            .meta({ description: 'Label key-value pairs identifying this series.' }),
          data: z
            .array(
              z
                .array(
                  z.xor([
                    z.number().meta({ description: 'Unix timestamp in seconds.' }),
                    z.string().meta({ description: 'Metric value as a string.' }),
                  ]),
                )
                .length(2)
                .meta({
                  description:
                    'A [timestamp, value] tuple. The first element is a Unix timestamp (number), the second is the metric value (string).',
                }),
            )
            .meta({
              description:
                'Array of [timestamp, value] data points. Timestamps are Unix epoch seconds; values are strings.',
            }),
        }),
      )
      .meta({ description: 'Array of time series results.' }),
    labels: z
      .record(z.string(), z.array(z.string()))
      .meta({ description: 'Available label values for the queried metric, keyed by label name.' }),
    debug: z
      .object({
        query: z
          .string()
          .meta({ description: 'The PromQL query that was executed.' })
          .exactOptional(),
        metricType: z.string().meta({ description: 'The resolved metric type.' }).exactOptional(),
        isTruncated: z
          .boolean()
          .meta({ description: 'Whether the series data was truncated due to limits.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Internal debug information. This field is not part of the public API and may be removed without notice.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response containing time series data from a metrics source.' })

export type ImpactMetricsDataSchema = z.infer<typeof ImpactMetricsDataSchemaSchema>

export const ImpactMetricsConfigSchemaSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description:
          'The unique ULID identifier for this impact metric configuration. Generated automatically if not provided.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      }),
    metricName: z
      .string()
      .meta({
        description:
          'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
        examples: ['unleash_counter_feature_toggle_usage_total'],
      }),
    timeRange: z
      .enum(['hour', 'day', 'week', 'month'])
      .meta({ description: 'The time range for the metric data.', examples: ['day'] }),
    aggregationMode: z
      .enum(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50'])
      .meta({ description: 'The aggregation mode for the metric data.', examples: ['rps'] }),
    labelSelectors: z
      .record(z.string(), z.array(z.string()))
      .meta({
        description: 'The selected labels and their values for filtering the metric data.',
        examples: [{ environment: ['development'], project: ['default'] }],
      }),
    source: z
      .enum(['internal', 'external'])
      .meta({
        description: 'The Prometheus data source for this metric. Defaults to internal.',
        examples: ['internal'],
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description: 'The human readable display name of the impact metric',
        examples: ['feature_toggle_usage_total'],
      }),
    yAxisMin: z
      .enum(['auto', 'zero'])
      .meta({
        description: 'Whether the chart should begin at zero on the y-axis.',
        examples: ['auto'],
      }),
    step: z
      .enum(['1m', '15m', '3h', '1d'])
      .nullable()
      .meta({
        description:
          'The step interval for querying metrics data. This is automatically calculated from the timeRange and stored when the metric is created or updated.',
        examples: ['15m'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'Optional title for the impact metric chart.',
        examples: ['Feature Toggle Usage'],
      })
      .exactOptional(),
    mode: z
      .enum(['read', 'write'])
      .meta({
        description:
          'The access mode for this impact metric configuration: "read" when referenced by a safeguard, "write" otherwise.',
        examples: ['write'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes the configuration for a single impact metric chart.' })

export type ImpactMetricsConfigSchema = z.infer<typeof ImpactMetricsConfigSchemaSchema>

export const ImpactMetricsConfigListSchemaSchema = z
  .strictObject({
    configs: z
      .array(ImpactMetricsConfigSchemaSchema)
      .meta({ description: 'The list of impact metrics configurations.' }),
  })
  .meta({ description: 'A list of impact metrics configurations for a feature flag.' })

export type ImpactMetricsConfigListSchema = z.infer<typeof ImpactMetricsConfigListSchemaSchema>

export const CreateImpactMetricsConfigSchemaSchema = z
  .looseObject({
    id: z
      .string()
      .meta({
        description:
          'The unique ULID identifier for this impact metric configuration. Generated automatically if not provided.',
        examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'],
      })
      .exactOptional(),
    metricName: z
      .string()
      .meta({
        description:
          'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
        examples: ['unleash_counter_feature_toggle_usage_total'],
      }),
    timeRange: z
      .enum(['hour', 'day', 'week', 'month'])
      .meta({ description: 'The time range for the metric data.', examples: ['day'] }),
    yAxisMin: z
      .enum(['auto', 'zero'])
      .meta({
        description: 'Whether the chart should begin at zero on the y-axis.',
        examples: ['auto'],
      }),
    aggregationMode: z
      .enum(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50'])
      .meta({ description: 'The aggregation mode for the metric data.', examples: ['rps'] }),
    labelSelectors: z
      .record(z.string(), z.array(z.string()))
      .meta({
        description: 'The selected labels and their values for filtering the metric data.',
        examples: [{ environment: ['development'], project: ['default'] }],
      }),
    title: z
      .string()
      .meta({
        description: 'Optional title for the impact metric chart.',
        examples: ['Feature Toggle Usage'],
      })
      .exactOptional(),
    source: z
      .enum(['internal', 'external'])
      .meta({
        description: 'The Prometheus data source for this metric. Defaults to internal.',
        examples: ['internal'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes the configuration for a single impact metric chart.' })

export type CreateImpactMetricsConfigSchema = z.infer<typeof CreateImpactMetricsConfigSchemaSchema>

export const RegisterImpactMetricSchemaSchema = z
  .strictObject({
    name: z
      .string()
      .regex(/^[a-zA-Z_:][a-zA-Z0-9_:]*$/)
      .max(200)
      .meta({
        description:
          'The metric name. Must start with a letter or underscore and contain only alphanumerics, underscores or colons.',
        examples: ['checkout_completions'],
      }),
    type: z
      .enum(['counter', 'gauge', 'histogram'])
      .meta({ description: 'The type of metric to register.', examples: ['counter'] }),
  })
  .meta({ description: 'Describes a new impact metric to register with a zero initial value.' })

export type RegisterImpactMetricSchema = z.infer<typeof RegisterImpactMetricSchemaSchema>

export const ExternalImpactMetricsSourceSchemaSchema = z
  .strictObject({
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether the external impact-metrics source is active. When `true`, `url` must be a valid non-empty URL.',
        examples: [true],
      }),
    url: z
      .string()
      .meta({
        description:
          'Base URL of the external impact-metrics source. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests. Required (non-empty, valid URL) when `enabled` is true; an empty string is discarded when `enabled` is false.',
        examples: ['https://metrics.example.com'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for connecting to an external impact-metrics source (any Prometheus-compatible endpoint). A valid URL must be supplied whenever `enabled` is true, including when re-enabling after a previous disable.',
    examples: [{ enabled: true, url: 'https://metrics.example.com' }],
  })

export type ExternalImpactMetricsSourceSchema = z.infer<
  typeof ExternalImpactMetricsSourceSchemaSchema
>

export const SetExternalImpactMetricsSourceSchemaSchema = z
  .strictObject({
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether the external impact-metrics source is active. When `true`, `url` must be a valid non-empty URL.',
        examples: [true],
      }),
    url: z
      .string()
      .meta({
        description:
          'Base URL of the external impact-metrics source. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests. Required (non-empty, valid URL) when `enabled` is true; an empty string is discarded when `enabled` is false.',
        examples: ['https://metrics.example.com'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for connecting to an external impact-metrics source (any Prometheus-compatible endpoint). A valid URL must be supplied whenever `enabled` is true, including when re-enabling after a previous disable.',
    examples: [{ enabled: true, url: 'https://metrics.example.com' }],
  })

export type SetExternalImpactMetricsSourceSchema = z.infer<
  typeof SetExternalImpactMetricsSourceSchemaSchema
>

export const ValidateExternalImpactMetricsSourceSchemaSchema = z
  .strictObject({
    url: z
      .string()
      .meta({
        description:
          'Base URL of the external impact-metrics source to test. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests.',
        examples: ['https://metrics.example.com'],
      }),
  })
  .meta({
    description:
      'Request body for validating an external impact-metrics source URL. The URL is checked on the fly and is not persisted.',
    examples: [{ url: 'https://metrics.example.com' }],
  })

export type ValidateExternalImpactMetricsSourceSchema = z.infer<
  typeof ValidateExternalImpactMetricsSourceSchemaSchema
>

export const ValidateExternalImpactMetricsSourceResultSchemaSchema = z
  .strictObject({
    metrics: z
      .array(z.string())
      .meta({
        description:
          'List of metric names discovered at the supplied URL. Empty when the URL could not be validated.',
        examples: [['http_requests_total', 'process_cpu_seconds_total']],
      }),
    error: z
      .string()
      .meta({
        description:
          'Human-readable explanation of why the URL could not be validated. Omitted on success.',
        examples: ['External source returned HTTP 401'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Result of validating an external impact-metrics source URL. The endpoint always returns 200; failures are reported in the `error` field while `metrics` is empty.',
  })

export type ValidateExternalImpactMetricsSourceResultSchema = z.infer<
  typeof ValidateExternalImpactMetricsSourceResultSchemaSchema
>

export const DetailedInvoicesLineSchemaSchema = z.strictObject({
  description: z
    .string()
    .meta({
      description: 'Description of the line item',
      examples: ['1 x Unleash PAYG Seat (at $75.00 / month)'],
    }),
  quantity: z.number().meta({ description: 'Quantity of the item', examples: [1] }),
  totalAmount: z
    .number()
    .meta({
      description: 'Total amount for this line item in minor currency units',
      examples: [7500],
    })
    .exactOptional(),
  currency: z.string().meta({ description: 'Currency code', examples: ['usd'] }),
  lookupKey: z
    .string()
    .meta({
      description: 'Lookup key identifying the product/pricing',
      examples: ['auth_app_payg_seat'],
    }),
  startDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Optional start date for the metered period',
      examples: ['2025-11-01T00:00:00.000Z'],
    })
    .exactOptional(),
  endDate: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'Optional end date for the metered period',
      examples: ['2025-11-30T23:59:59.999Z'],
    })
    .exactOptional(),
  limit: z
    .number()
    .meta({ description: 'Optional limit associated with the line item', examples: [5] })
    .exactOptional(),
  consumption: z
    .number()
    .meta({ description: 'Optional consumption associated with the line item', examples: [0] })
    .exactOptional(),
  unitPrice: z
    .number()
    .meta({ description: 'Unit price for the line item', examples: [0.05] })
    .exactOptional(),
})

export type DetailedInvoicesLineSchema = z.infer<typeof DetailedInvoicesLineSchemaSchema>

export const DetailedInvoicesSchemaSchema = z
  .strictObject({
    planPrice: z
      .number()
      .meta({ description: 'The plan price', examples: [50] })
      .exactOptional(),
    planCurrency: z
      .string()
      .meta({ description: 'The currency code for the plan price', examples: ['usd'] })
      .exactOptional(),
    invoices: z
      .array(
        z.strictObject({
          invoiceDate: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'When the invoice was created',
              examples: ['2025-11-01T00:00:00.000Z'],
            }),
          dueDate: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'When the invoice is due',
              examples: ['2025-11-13T00:00:00.000Z'],
            })
            .exactOptional(),
          periodStart: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Start of the billing period the invoice covers',
              examples: ['2025-11-01T00:00:00.000Z'],
            })
            .exactOptional(),
          periodEnd: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'End of the billing period the invoice covers',
              examples: ['2025-12-01T00:00:00.000Z'],
            })
            .exactOptional(),
          status: z
            .string()
            .meta({ description: 'The current status of the invoice', examples: ['upcoming'] }),
          totalAmount: z
            .number()
            .meta({ description: 'Total amount for the invoice', examples: [80] }),
          subtotal: z
            .number()
            .meta({ description: 'Subtotal amount for the invoice', examples: [70] }),
          currency: z
            .string()
            .meta({ description: 'The currency code for the invoice', examples: ['usd'] }),
          taxAmount: z.number().meta({ description: 'Tax amount for the invoice', examples: [10] }),
          taxPercentage: z
            .number()
            .meta({ description: 'Tax percentage for the invoice', examples: [10] }),
          invoiceURL: z
            .url()
            .meta({
              description: 'A URL pointing to where the invoice can be found.',
              examples: ['https://invoice.stripe.com/i/acct_.../test_...?'],
            })
            .exactOptional(),
          invoicePDF: z
            .url()
            .meta({
              description: 'A link to a PDF-version of the invoice.',
              examples: ['https://pay.stripe.com/invoice/acct_.../test_.../pdf?s=ap'],
            })
            .exactOptional(),
          monthText: z
            .string()
            .meta({
              description: 'Human-readable month label for the invoice period',
              examples: ['November 2025'],
            }),
          mainLines: z
            .array(DetailedInvoicesLineSchemaSchema)
            .meta({ description: 'Primary line items (packages, seats, etc.)' }),
          usageLines: z
            .array(DetailedInvoicesLineSchemaSchema)
            .meta({ description: 'Usage line items (traffic, consumption usage, overages)' }),
        }),
      )
      .meta({ description: 'List of invoices with their line items' }),
  })
  .meta({ description: 'Detailed invoices response with nested line items' })

export type DetailedInvoicesSchema = z.infer<typeof DetailedInvoicesSchemaSchema>

export const MilestoneProgressionSchemaSchema = z
  .strictObject({
    sourceMilestone: z
      .string()
      .meta({ description: 'The ID of the source milestone', examples: ['milestone-1'] }),
    targetMilestone: z
      .string()
      .meta({ description: 'The ID of the target milestone', examples: ['milestone-2'] }),
    transitionCondition: TransitionConditionSchemaSchema.meta({
      description: 'The condition that triggers the transition',
    }),
  })
  .meta({ description: 'A milestone progression configuration' })

export type MilestoneProgressionSchema = z.infer<typeof MilestoneProgressionSchemaSchema>

export const ChangeMilestoneProgressionSchemaSchema = z
  .looseObject({
    targetMilestone: z
      .string()
      .meta({
        description: 'The ID of the target milestone',
        examples: ['11K7NXD655W7R89659K58RE07B'],
      }),
    transitionCondition: TransitionConditionSchemaSchema.meta({
      description: 'The condition configuration for the transition',
    }),
  })
  .meta({ description: 'Request body to create or update a milestone progression' })

export type ChangeMilestoneProgressionSchema = z.infer<
  typeof ChangeMilestoneProgressionSchemaSchema
>

export const ApproveUserAccessRequestSchemaSchema = z
  .strictObject({
    rootRole: z
      .int()
      .meta({ description: 'The ID of the root role to assign to the new user.', examples: [2] }),
  })
  .meta({ description: 'The data required to approve a user access request.' })

export type ApproveUserAccessRequestSchema = z.infer<typeof ApproveUserAccessRequestSchemaSchema>

export const UserAccessRequestSchemaSchema = z
  .strictObject({
    id: z
      .string()
      .meta({
        description: 'The unique ULID identifier for this user access request.',
        examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'],
      }),
    email: z
      .string()
      .meta({
        description: 'The email address of the user requesting access.',
        examples: ['rocky@planet-erid.com'],
      }),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time of when the user access was requested.',
        examples: ['2023-12-27T13:37:00+01:00'],
      }),
    imageUrl: z
      .string()
      .meta({
        description: 'The URL of the user profile image generated based on the email address.',
        examples: ['https://www.gravatar.com/avatar/abc123'],
      })
      .exactOptional(),
  })
  .meta({ description: 'An object describing a user access request.' })

export type UserAccessRequestSchema = z.infer<typeof UserAccessRequestSchemaSchema>

export const UserAccessRequestsSchemaSchema = z
  .strictObject({
    userAccessRequests: z
      .array(UserAccessRequestSchemaSchema)
      .meta({ description: 'A list of user access requests.' }),
  })
  .meta({ description: 'A response model with a list of user access requests.' })

export type UserAccessRequestsSchema = z.infer<typeof UserAccessRequestsSchemaSchema>

export const UserAccessLogEntrySchemaSchema = z
  .strictObject({
    user: z
      .strictObject({
        id: z.int().meta({ description: 'The id of the user.', examples: [123] }),
        name: z
          .string()
          .meta({ description: 'The name of the user.', examples: ['John Doe'] })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: 'The username of the user.', examples: ['john'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'The email of the user.', examples: ['john.doe@example.com'] })
          .exactOptional(),
        imageUrl: z
          .string()
          .meta({
            description:
              'The URL of the user profile image, derived from their email (a Gravatar).',
            examples: ['https://gravatar.com/avatar/21232f297a57a5a743894a0e4a801fc3'],
          })
          .exactOptional(),
        rootRole: z
          .int()
          .meta({
            description:
              'The id of the user root role — their current role for active users, or the role they held at removal for removed users. Resolve it against the `rootRoles` list on the response.',
            examples: [1],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The user this entry describes. Mirrors the identity fields of an Unleash user so it can be rendered like any other user reference.',
      }),
    status: z
      .enum(['added', 'removed'])
      .meta({
        description: 'Whether the user is currently added to the instance, or has been removed.',
        examples: ['added'],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the user was added to the instance.',
        examples: ['2023-12-31T23:59:59.999Z'],
      })
      .exactOptional(),
    removedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the user was removed from the instance. Omitted if the user is still active.',
        examples: ['2024-01-25T11:42:00.345Z'],
      })
      .exactOptional(),
    performedBy: z
      .strictObject({
        id: z.int().meta({ description: 'The id of the acting user.', examples: [1] }),
        name: z
          .string()
          .meta({ description: 'The name of the acting user.', examples: ['John Doe'] })
          .exactOptional(),
        imageUrl: z
          .string()
          .meta({
            description: 'The profile image URL of the acting user.',
            examples: ['https://gravatar.com/avatar/21232f297a57a5a743894a0e4a801fc3'],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The user who performed the most recent action on this user (the removal if removed, otherwise the creation). Omitted when the actor is unknown.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A single user access log entry: when a user was added to and/or removed from the Unleash instance, the role they held, and who performed the action.',
  })

export type UserAccessLogEntrySchema = z.infer<typeof UserAccessLogEntrySchemaSchema>

export const UserAccessLogSchemaSchema = z
  .strictObject({
    items: z
      .array(UserAccessLogEntrySchemaSchema)
      .meta({ description: 'The list of user access log entries.' }),
    total: z
      .int()
      .min(0)
      .meta({ description: 'The total number of user access log entries.', examples: [0] }),
  })
  .meta({
    description: 'A paginated list of user access log entries derived from the audit event stream.',
  })

export type UserAccessLogSchema = z.infer<typeof UserAccessLogSchemaSchema>

export const SurveyAnswersSchemaSchema = z
  .record(
    z.string(),
    z.union([z.number(), z.array(z.string().max(200)).max(20), z.string().max(2000)]),
  )
  .meta({
    description:
      'Answers keyed by question id of at most 255 characters. Free text is a string, a rating is a number and a multiple choice is a list of strings.',
    examples: [{ satisfaction: 4, why: 'Fast', areas: ['Speed'] }],
  })

export type SurveyAnswersSchema = z.infer<typeof SurveyAnswersSchemaSchema>

export const CreateSurveyResponseSchemaSchema = z
  .strictObject({
    surveyVersion: z
      .int()
      .min(1)
      .meta({
        description:
          'The version of the survey the answers were given to, so responses stay comparable when questions change.',
        examples: [1],
      }),
    environmentId: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description: 'The environment the survey was answered in.',
        examples: ['production'],
      }),
    respondentId: z
      .string()
      .max(255)
      .meta({ description: 'Identifies the respondent across responses.', examples: ['8c4b2f1e'] })
      .exactOptional(),
    answers: SurveyAnswersSchemaSchema,
  })
  .meta({ description: 'A response to a survey.' })

export type CreateSurveyResponseSchema = z.infer<typeof CreateSurveyResponseSchemaSchema>

export const SurveyQuestionSchemaSchema = z
  .xor([
    z.strictObject({
      id: z
        .string()
        .meta({
          description: 'Identifies the question. Answers are keyed by it.',
          examples: ['ease'],
        }),
      prompt: z
        .string()
        .meta({
          description: 'The question shown to the respondent.',
          examples: ['How easy was it?'],
        }),
      required: z
        .boolean()
        .meta({
          description: 'Whether the respondent must answer the question.',
          examples: [true],
        }),
      type: z.literal('free-text').meta({ examples: ['free-text'] }),
    }),
    z.strictObject({
      id: z
        .string()
        .meta({
          description: 'Identifies the question. Answers are keyed by it.',
          examples: ['ease'],
        }),
      prompt: z
        .string()
        .meta({
          description: 'The question shown to the respondent.',
          examples: ['How easy was it?'],
        }),
      required: z
        .boolean()
        .meta({
          description: 'Whether the respondent must answer the question.',
          examples: [true],
        }),
      type: z.literal('rating').meta({ examples: ['rating'] }),
      scale: z
        .int()
        .min(2)
        .max(10)
        .meta({ description: 'The highest rating a respondent can give.', examples: [5] }),
    }),
    z.strictObject({
      id: z
        .string()
        .meta({
          description: 'Identifies the question. Answers are keyed by it.',
          examples: ['ease'],
        }),
      prompt: z
        .string()
        .meta({
          description: 'The question shown to the respondent.',
          examples: ['How easy was it?'],
        }),
      required: z
        .boolean()
        .meta({
          description: 'Whether the respondent must answer the question.',
          examples: [true],
        }),
      type: z.literal('multi-choice').meta({ examples: ['multi-choice'] }),
      options: z
        .array(z.string().min(1))
        .min(1)
        .refine((val) => new Set(val).size === val.length)
        .meta({
          description: 'The options a respondent can choose from.',
          examples: [['Developer', 'PM', 'Other']],
        }),
    }),
  ])
  .meta({
    description:
      'A question of a survey. Free text is answered with a string, a rating with a number from 1 to the scale and a multiple choice with a list of the options.',
    examples: [
      { id: 'ease', type: 'rating', prompt: 'How easy was it?', required: true, scale: 5 },
    ],
  })

export type SurveyQuestionSchema = z.infer<typeof SurveyQuestionSchemaSchema>

export const SurveyResponseSchemaSchema = z
  .strictObject({
    id: z
      .string()
      .meta({ description: 'The id of the response.', examples: ['01JA8Z3K2M4N5P6Q7R8S9T0V1W'] }),
    surveyVersion: z
      .int()
      .min(1)
      .meta({
        description:
          'The version of the survey the answers were given to. Questions may have changed since.',
        examples: [1],
      }),
    respondentId: z
      .string()
      .nullable()
      .meta({
        description: 'Identifies the respondent across responses. Null for anonymous responses.',
        examples: ['8c4b2f1e'],
      }),
    answers: SurveyAnswersSchemaSchema,
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the response was submitted.',
        examples: ['2026-10-14T15:20:11.000Z'],
      }),
  })
  .meta({ description: 'A submitted response to a survey.' })

export type SurveyResponseSchema = z.infer<typeof SurveyResponseSchemaSchema>

export const SurveyResponsesPageSchemaSchema = z
  .strictObject({
    total: z
      .int()
      .min(0)
      .meta({
        description: 'The number of responses matching the filters, across all pages.',
        examples: [120],
      }),
    offset: z
      .int()
      .min(0)
      .meta({ description: 'The applied number of matching responses skipped.', examples: [0] }),
    limit: z
      .int()
      .min(1)
      .meta({ description: 'The applied maximum number of responses returned.', examples: [50] }),
    responses: z
      .array(SurveyResponseSchemaSchema)
      .meta({ description: 'The responses in this page, newest first.' }),
  })
  .meta({ description: 'The requested page of the responses matching the filters.' })

export type SurveyResponsesPageSchema = z.infer<typeof SurveyResponsesPageSchemaSchema>

export const SurveyResponsesSchemaSchema = z
  .strictObject({
    surveyName: z
      .string()
      .meta({
        description: 'The name of the flag that delivers the survey.',
        examples: ['survey-flag-creation'],
      }),
    project: z
      .string()
      .meta({
        description: 'The project of the flag that delivers the survey.',
        examples: ['default'],
      }),
    archived: z
      .boolean()
      .meta({
        description: 'Whether the flag that delivers the survey is archived.',
        examples: [false],
      }),
    survey: z
      .strictObject({
        title: z
          .string()
          .nullable()
          .meta({
            description:
              'The title of the survey. Null when the survey definition does not set one.',
            examples: ['How was creating your flag?'],
          }),
        description: z
          .string()
          .nullable()
          .meta({
            description:
              'The description of the survey. Null when the survey definition does not set one.',
            examples: ['Three quick questions.'],
          }),
        questions: z
          .array(SurveyQuestionSchemaSchema)
          .meta({ description: 'The current questions of the survey.' }),
      })
      .nullable()
      .meta({
        description:
          'The current definition of the survey, read from the variant payload of the flag. Null when no strategy variant holds a valid survey definition.',
      }),
    page: SurveyResponsesPageSchemaSchema,
  })
  .meta({
    description:
      'A survey with its current questions and its responses matching the filters, newest first.',
  })

export type SurveyResponsesSchema = z.infer<typeof SurveyResponsesSchemaSchema>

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
  query: z.object({
    archived: z.stringbool().exactOptional(),
    view: z.literal('core').exactOptional(),
  }),
  response: ProjectsSchemaSchema,
})

export const postApiAdminProjectsHandler = defineHandler({
  json: CreateProjectSchemaSchema,
  response: ProjectCreatedSchemaSchema,
})

export const postApiAdminProjectsValidateHandler = defineHandler({
  json: ValidateProjectSchemaSchema,
})

export const putApiAdminProjectsProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: UpdateProjectSchemaSchema,
})

export const deleteApiAdminProjectsProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const putApiAdminProjectsProjectIdSettingsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: UpdateProjectEnterpriseSettingsSchemaSchema,
})

export const postApiAdminProjectsArchiveProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const postApiAdminProjectsReviveProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const getApiAdminProjectsProjectIdAccessHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  response: ProjectAccessSchemaSchema,
})

export const putApiAdminProjectsProjectIdAccessHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: ProjectAccessConfigurationSchemaSchema,
})

export const postApiAdminProjectsProjectIdAccessHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: ProjectAddAccessSchemaSchema,
})

export const getApiAdminProjectsRolesRoleIdAccessHandler = defineHandler({
  param: z.object({ roleId: z.string() }),
  response: ProjectRoleUsageSchemaSchema,
})

export const putApiAdminProjectsProjectIdUsersUserIdRolesHandler = defineHandler({
  param: z.object({ projectId: z.string(), userId: z.string() }),
})

export const deleteApiAdminProjectsProjectIdUsersUserIdRolesHandler = defineHandler({
  param: z.object({ projectId: z.string(), userId: z.string() }),
})

export const putApiAdminProjectsProjectIdGroupsGroupIdRolesHandler = defineHandler({
  param: z.object({ projectId: z.string(), groupId: z.string() }),
})

export const deleteApiAdminProjectsProjectIdGroupsGroupIdRolesHandler = defineHandler({
  param: z.object({ projectId: z.string(), groupId: z.string() }),
})

export const postApiAdminProjectsProjectIdFeaturesFeatureNameChangeProjectHandler = defineHandler({
  param: z.object({ projectId: z.string(), featureName: z.string() }),
  json: ChangeProjectSchemaSchema,
})

export const getApiAdminPermissionsHandler = defineHandler({
  response: AdminPermissionsSchemaSchema,
})

export const getApiAdminMetricsRpsHandler = defineHandler({
  response: RequestsPerSecondSegmentedSchemaSchema,
})

export const getApiAdminMetricsTrafficHandler = defineHandler({
  query: z.object({
    grouping: z.enum(['daily', 'monthly']).meta({ examples: ['daily'] }),
    from: z.iso.date().meta({ examples: ['2024-01-01'] }),
    to: z.iso.date().meta({ examples: ['2024-01-31'] }),
  }),
  response: TrafficUsageDataSegmentedCombinedSchemaSchema,
})

export const getApiAdminMetricsConnectionHandler = defineHandler({
  query: z.object({
    grouping: z.enum(['daily', 'monthly']).meta({ examples: ['daily'] }),
    from: z.iso.date().meta({ examples: ['2024-01-01'] }),
    to: z.iso.date().meta({ examples: ['2024-01-31'] }),
  }),
  response: MeteredConnectionsSchemaSchema,
})

export const getApiAdminMetricsRequestHandler = defineHandler({
  query: z.object({
    grouping: z.enum(['daily', 'monthly']).meta({ examples: ['daily'] }),
    from: z.iso.date().meta({ examples: ['2024-01-01'] }),
    to: z.iso.date().meta({ examples: ['2024-01-31'] }),
  }),
  response: MeteredRequestsSchemaSchema,
})

export const getApiAdminNotificationsHandler = defineHandler({
  response: NotificationsSchemaSchema,
})

export const postApiAdminNotificationsReadHandler = defineHandler({
  json: MarkNotificationsAsReadSchemaSchema,
})

export const getApiAdminInsightsLifecycleHandler = defineHandler({
  query: z.object({
    projects: z
      .string()
      .meta({ examples: ['project1,project2,project3'] })
      .exactOptional(),
  }),
  response: LifecycleTrendsSchemaSchema,
})

export const getApiAdminInsightsHandler = defineHandler({
  query: z.object({
    from: z
      .string()
      .meta({ examples: ['2024-01-01'] })
      .exactOptional(),
    to: z
      .string()
      .meta({ examples: ['2024-01-31'] })
      .exactOptional(),
  }),
  response: InstanceInsightsSchemaSchema,
})

export const putApiAdminEmailSubscriptionSubscriptionHandler = defineHandler({
  param: z.object({ subscription: z.string() }),
})

export const deleteApiAdminEmailSubscriptionSubscriptionHandler = defineHandler({
  param: z.object({ subscription: z.string() }),
})

export const getApiAdminLicensedUsersHandler = defineHandler({
  response: LicensedUsersSchemaSchema,
})

export const postApiClientMetricsEdgeHandler = defineHandler({ json: EdgeInstanceDataSchemaSchema })

export const postApiClientEdgeLicensingHeartbeatHandler = defineHandler({
  response: EdgeLicenseStateSchemaSchema,
})

export const postApiAdminFeaturesValidateHandler = defineHandler({
  json: ValidateFeatureSchemaSchema,
})

export const getApiAdminFeaturesFeatureNameTagsHandler = defineHandler({
  param: z.object({ featureName: z.string() }),
  response: TagsSchemaSchema,
})

export const putApiAdminFeaturesFeatureNameTagsHandler = defineHandler({
  param: z.object({ featureName: z.string() }),
  json: UpdateTagsSchemaSchema,
  response: TagsSchemaSchema,
})

export const postApiAdminFeaturesFeatureNameTagsHandler = defineHandler({
  param: z.object({ featureName: z.string() }),
  json: TagSchemaSchema,
  response: TagSchemaSchema,
})

export const deleteApiAdminFeaturesFeatureNameTagsTypeValueHandler = defineHandler({
  param: z.object({ featureName: z.string(), type: z.string(), value: z.string() }),
})

export const getApiAdminFeatureTypesHandler = defineHandler({ response: FeatureTypesSchemaSchema })

export const putApiAdminFeatureTypesIdLifetimeHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateFeatureTypeLifetimeSchemaSchema,
  response: FeatureTypeSchemaSchema,
})

export const deleteApiAdminArchiveFeatureNameHandler = defineHandler({
  param: z.object({ featureName: z.string() }),
})

export const postApiAdminArchiveReviveFeatureNameHandler = defineHandler({
  param: z.object({ featureName: z.string() }),
})

export const getApiAdminStrategiesHandler = defineHandler({ response: StrategiesSchemaSchema })

export const postApiAdminStrategiesHandler = defineHandler({
  json: CreateStrategySchemaSchema,
  response: StrategySchemaSchema,
})

export const getApiAdminStrategiesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: StrategySchemaSchema,
})

export const putApiAdminStrategiesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: UpdateStrategySchemaSchema,
})

export const deleteApiAdminStrategiesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const postApiAdminStrategiesStrategyNameDeprecateHandler = defineHandler({
  param: z.object({ strategyName: z.string() }),
})

export const postApiAdminStrategiesStrategyNameReactivateHandler = defineHandler({
  param: z.object({ strategyName: z.string() }),
})

export const getApiAdminEventsHandler = defineHandler({
  query: z.object({ project: z.string().exactOptional() }),
  response: EventsSchemaSchema,
})

export const getApiAdminEventsFeatureNameHandler = defineHandler({
  param: z.object({ featureName: z.string() }),
  response: FeatureEventsSchemaSchema,
})

export const getApiAdminEventCreatorsHandler = defineHandler({
  response: EventCreatorsSchemaSchema,
})

export const postApiAdminPlaygroundHandler = defineHandler({
  json: PlaygroundRequestSchemaSchema,
  response: PlaygroundResponseSchemaSchema,
})

export const postApiAdminPlaygroundAdvancedHandler = defineHandler({
  json: AdvancedPlaygroundRequestSchemaSchema,
  response: AdvancedPlaygroundResponseSchemaSchema,
})

export const postApiAdminPlaygroundFeaturesFeatureNameHandler = defineHandler({
  param: z.object({ featureName: z.string() }),
  json: PlaygroundFeatureRequestSchemaSchema,
  response: PlaygroundFeatureResponseSchemaSchema,
})

export const getApiAdminMetricsUnknownFlagsHandler = defineHandler({
  response: UnknownFlagsResponseSchemaSchema,
})

export const getApiAdminMetricsApplicationsAppNameHandler = defineHandler({
  param: z.object({ appName: z.string() }),
  response: ApplicationSchemaSchema,
})

export const postApiAdminMetricsApplicationsAppNameHandler = defineHandler({
  param: z.object({ appName: z.string() }),
  json: CreateApplicationSchemaSchema,
})

export const deleteApiAdminMetricsApplicationsAppNameHandler = defineHandler({
  param: z.object({ appName: z.string() }),
})

export const getApiAdminMetricsApplicationsHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['first_app'] })
      .exactOptional(),
    offset: z
      .string()
      .meta({ examples: ['50'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['50'] })
      .exactOptional(),
    sortBy: z
      .string()
      .meta({ examples: ['type'] })
      .exactOptional(),
    sortOrder: z
      .string()
      .meta({ examples: ['desc'] })
      .exactOptional(),
  }),
  response: ApplicationsSchemaSchema,
})

export const getApiAdminMetricsApplicationsAppNameOverviewHandler = defineHandler({
  param: z.object({ appName: z.string() }),
  response: ApplicationOverviewSchemaSchema,
})

export const getApiAdminMetricsInstancesAppNameEnvironmentEnvironmentHandler = defineHandler({
  param: z.object({ appName: z.string(), environment: z.string() }),
  response: ApplicationEnvironmentInstancesSchemaSchema,
})

export const getApiAdminMetricsSdksOutdatedHandler = defineHandler({
  response: OutdatedSdksSchemaSchema,
})

export const getApiAdminClientMetricsFeaturesNameRawHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: FeatureMetricsSchemaSchema,
})

export const getApiAdminClientMetricsFeaturesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: FeatureUsageSchemaSchema,
})

export const getApiAdminUserHandler = defineHandler({ response: MeSchemaSchema })

export const getApiAdminUserProfileHandler = defineHandler({ response: ProfileSchemaSchema })

export const postApiAdminUserChangePasswordHandler = defineHandler({ json: PasswordSchemaSchema })

export const getApiAdminUserRolesHandler = defineHandler({
  query: z.object({ projectId: z.string().exactOptional() }),
  response: RolesSchemaSchema,
})

export const getApiAdminUserTokensHandler = defineHandler({ response: PatsSchemaSchema })

export const postApiAdminUserTokensHandler = defineHandler({
  json: CreatePatSchemaSchema,
  response: PatSchemaSchema,
})

export const deleteApiAdminUserTokensIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getApiAdminUiConfigHandler = defineHandler({ response: UiConfigSchemaSchema })

export const postApiAdminUiConfigCorsHandler = defineHandler({ json: SetCorsSchemaSchema })

export const getApiAdminContextHandler = defineHandler({
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['project'] })
      .exactOptional(),
  }),
  response: ContextFieldsSchemaSchema,
})

export const postApiAdminContextHandler = defineHandler({
  json: CreateContextFieldSchemaSchema,
  response: ContextFieldSchemaSchema,
})

export const getApiAdminContextContextFieldHandler = defineHandler({
  param: z.object({ contextField: z.string() }),
  response: ContextFieldSchemaSchema,
})

export const putApiAdminContextContextFieldHandler = defineHandler({
  param: z.object({ contextField: z.string() }),
  json: UpdateContextFieldSchemaSchema,
})

export const deleteApiAdminContextContextFieldHandler = defineHandler({
  param: z.object({ contextField: z.string() }),
})

export const getApiAdminContextContextFieldStrategiesHandler = defineHandler({
  param: z.object({ contextField: z.string() }),
  response: ContextFieldStrategiesSchemaSchema,
})

export const postApiAdminContextContextFieldLegalValuesHandler = defineHandler({
  param: z.object({ contextField: z.string() }),
  json: LegalValueSchemaSchema,
})

export const deleteApiAdminContextContextFieldLegalValuesLegalValueHandler = defineHandler({
  param: z.object({ contextField: z.string(), legalValue: z.string() }),
})

export const postApiAdminContextValidateHandler = defineHandler({ json: NameSchemaSchema })

export const postApiAdminFeaturesBatchExportHandler = defineHandler({
  json: ExportQuerySchemaSchema,
  response: ExportResultSchemaSchema,
})

export const postApiAdminFeaturesBatchValidateHandler = defineHandler({
  json: ImportTogglesSchemaSchema,
  response: ImportTogglesValidateSchemaSchema,
})

export const postApiAdminFeaturesBatchImportHandler = defineHandler({
  json: ImportTogglesSchemaSchema,
})

export const getApiAdminTagsHandler = defineHandler({ response: TagsSchemaSchema })

export const postApiAdminTagsHandler = defineHandler({
  json: CreateTagSchemaSchema,
  response: TagWithVersionSchemaSchema,
})

export const getApiAdminTagsTypeHandler = defineHandler({
  param: z.object({ type: z.string() }),
  response: TagsSchemaSchema,
})

export const getApiAdminTagsTypeValueHandler = defineHandler({
  param: z.object({ type: z.string(), value: z.string() }),
  response: TagWithVersionSchemaSchema,
})

export const deleteApiAdminTagsTypeValueHandler = defineHandler({
  param: z.object({ type: z.string(), value: z.string() }),
})

export const postApiAdminTagsTypeValueRenameHandler = defineHandler({
  param: z.object({ type: z.string(), value: z.string() }),
  json: RenameTagSchemaSchema,
  response: TagWithVersionSchemaSchema,
})

export const getApiAdminTagTypesHandler = defineHandler({ response: TagTypesSchemaSchema })

export const postApiAdminTagTypesHandler = defineHandler({
  json: TagTypeSchemaSchema,
  response: TagTypeSchemaSchema,
})

export const postApiAdminTagTypesValidateHandler = defineHandler({
  json: TagTypeSchemaSchema,
  response: ValidateTagTypeSchemaSchema,
})

export const getApiAdminTagTypesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: TagTypeSchemaSchema,
})

export const putApiAdminTagTypesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: UpdateTagTypeSchemaSchema,
})

export const deleteApiAdminTagTypesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const getApiAdminTagTypesNameValuesHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    limit: z
      .string()
      .meta({ examples: ['50'] })
      .exactOptional(),
    offset: z
      .string()
      .meta({ examples: ['50'] })
      .exactOptional(),
  }),
  response: TagValuesUsageSchemaSchema,
})

export const getApiAdminAddonsHandler = defineHandler({
  query: z.object({ project: z.string().exactOptional() }),
  response: AddonsSchemaSchema,
})

export const postApiAdminAddonsHandler = defineHandler({
  json: AddonCreateUpdateSchemaSchema,
  response: AddonSchemaSchema,
})

export const getApiAdminAddonsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AddonSchemaSchema,
})

export const putApiAdminAddonsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: AddonCreateUpdateSchemaSchema,
  response: AddonSchemaSchema,
})

export const deleteApiAdminAddonsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getApiAdminAddonsIdEventsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    limit: z
      .string()
      .meta({ examples: ['50'] })
      .exactOptional(),
    offset: z
      .string()
      .meta({ examples: ['50'] })
      .exactOptional(),
  }),
  response: IntegrationEventsSchemaSchema,
})

export const getApiAdminApiTokensHandler = defineHandler({
  query: z.object({
    appName: z
      .string()
      .regex(/^IS:.+$/)
      .meta({ examples: ['IS:my-application-name'] })
      .exactOptional(),
  }),
  response: ApiTokensSchemaSchema,
})

export const postApiAdminApiTokensHandler = defineHandler({
  json: CreateApiTokenSchemaSchema,
  response: ApiTokenSchemaSchema,
})

export const getApiAdminApiTokensNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: ApiTokensSchemaSchema,
})

export const putApiAdminApiTokensTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  json: UpdateApiTokenSchemaSchema,
})

export const deleteApiAdminApiTokensTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
})

export const getApiAdminUserAdminInactiveHandler = defineHandler({
  response: InactiveUsersSchemaSchema,
})

export const postApiAdminUserAdminInactiveDeleteHandler = defineHandler({ json: IdsSchemaSchema })

export const deleteApiAdminUserAdminInactiveDeleteHandler = defineHandler({})

export const postApiAdminUserAdminValidatePasswordHandler = defineHandler({
  json: PasswordSchemaSchema,
})

export const postApiAdminUserAdminIdChangePasswordHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PasswordSchemaSchema,
})

export const postApiAdminUserAdminResetPasswordHandler = defineHandler({
  json: IdSchemaSchema,
  response: ResetPasswordSchemaSchema,
})

export const getApiAdminUserAdminHandler = defineHandler({ response: UsersSchemaSchema })

export const postApiAdminUserAdminHandler = defineHandler({
  json: CreateUserSchemaSchema,
  response: CreateUserResponseSchemaSchema,
})

export const getApiAdminUserAdminSearchHandler = defineHandler({
  query: z.object({ q: z.string().exactOptional() }),
  response: UsersSearchSchemaSchema,
})

export const getApiAdminUserAdminAccessHandler = defineHandler({
  response: UsersGroupsBaseSchemaSchema,
})

export const getApiAdminUserAdminAdminCountHandler = defineHandler({
  response: AdminCountSchemaSchema,
})

export const getApiAdminUserAdminIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: UserSchemaSchema,
})

export const putApiAdminUserAdminIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: UpdateUserSchemaSchema,
  response: CreateUserResponseSchemaSchema,
})

export const deleteApiAdminUserAdminIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const deleteApiAdminUserAdminScimUsersHandler = defineHandler({})

export const postApiAdminFeedbackHandler = defineHandler({
  json: FeedbackCreateSchemaSchema,
  response: FeedbackResponseSchemaSchema,
})

export const putApiAdminFeedbackIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: FeedbackUpdateSchemaSchema,
  response: FeedbackResponseSchemaSchema,
})

export const getApiAdminProjectsProjectIdOverviewHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  response: ProjectOverviewSchemaSchema,
})

export const getApiAdminProjectsProjectIdDoraHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  response: ProjectDoraMetricsSchemaSchema,
})

export const getApiAdminProjectsProjectIdApplicationsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['first_app'] })
      .exactOptional(),
    offset: z
      .string()
      .meta({ examples: ['50'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['50'] })
      .exactOptional(),
    sortBy: z
      .string()
      .meta({ examples: ['type'] })
      .exactOptional(),
    sortOrder: z
      .string()
      .meta({ examples: ['desc'] })
      .exactOptional(),
  }),
  response: ProjectApplicationsSchemaSchema,
})

export const getApiAdminProjectsProjectIdFlagCreatorsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  response: ProjectFlagCreatorsSchemaSchema,
})

export const getApiAdminProjectsProjectIdSdksOutdatedHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  response: OutdatedSdksSchemaSchema,
})

export const getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    response: FeatureEnvironmentSchemaSchema,
  })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOffHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
  })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOnHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
  })

export const postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOnHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), environment: z.string() }),
    json: BulkToggleFeaturesSchemaSchema,
  })

export const postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOffHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), environment: z.string() }),
    json: BulkToggleFeaturesSchemaSchema,
  })

export const getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    response: FeatureStrategySchemaSchema,
  })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    json: CreateFeatureStrategySchemaSchema,
    response: FeatureStrategySchemaSchema,
  })

export const getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      featureName: z.string(),
      environment: z.string(),
      strategyId: z.string(),
    }),
    response: FeatureStrategySchemaSchema,
  })

export const putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      featureName: z.string(),
      environment: z.string(),
      strategyId: z.string(),
    }),
    json: UpdateFeatureStrategySchemaSchema,
    response: FeatureStrategySchemaSchema,
  })

export const deleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      featureName: z.string(),
      environment: z.string(),
      strategyId: z.string(),
    }),
  })

export const patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler =
  defineHandler({
    param: z.object({
      projectId: z.string(),
      featureName: z.string(),
      environment: z.string(),
      strategyId: z.string(),
    }),
    json: PatchesSchemaSchema,
    response: FeatureStrategySchemaSchema,
  })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesSetSortOrderHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    json: SetStrategySortOrderSchemaSchema,
  })

export const getApiAdminProjectsProjectIdFeaturesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  query: z.object({ view: z.literal('core').exactOptional() }),
  response: ProjectFeaturesSchemaSchema,
})

export const postApiAdminProjectsProjectIdFeaturesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: CreateFeatureSchemaSchema,
  response: FeatureSchemaSchema,
})

export const postApiAdminProjectsProjectIdFeaturesFeatureNameCloneHandler = defineHandler({
  param: z.object({ projectId: z.string(), featureName: z.string() }),
  json: CloneFeatureSchemaSchema,
  response: FeatureSchemaSchema,
})

export const getApiAdminProjectsProjectIdFeaturesFeatureNameHandler = defineHandler({
  param: z.object({ projectId: z.string(), featureName: z.string() }),
  response: FeatureSchemaSchema,
})

export const putApiAdminProjectsProjectIdFeaturesFeatureNameHandler = defineHandler({
  param: z.object({ projectId: z.string(), featureName: z.string() }),
  json: UpdateFeatureSchemaSchema,
  response: FeatureSchemaSchema,
})

export const deleteApiAdminProjectsProjectIdFeaturesFeatureNameHandler = defineHandler({
  param: z.object({ projectId: z.string(), featureName: z.string() }),
})

export const patchApiAdminProjectsProjectIdFeaturesFeatureNameHandler = defineHandler({
  param: z.object({ projectId: z.string(), featureName: z.string() }),
  json: PatchesSchemaSchema,
  response: FeatureSchemaSchema,
})

export const postApiAdminProjectsProjectIdStaleHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: BatchStaleSchemaSchema,
})

export const putApiAdminProjectsProjectIdTagsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: TagsBulkAddSchemaSchema,
})

export const postApiAdminProjectsProjectIdFeaturesChildDependenciesHandler = defineHandler({
  param: z.object({ projectId: z.string(), child: z.string() }),
  json: CreateDependentFeatureSchemaSchema,
})

export const deleteApiAdminProjectsProjectIdFeaturesChildDependenciesHandler = defineHandler({
  param: z.object({ projectId: z.string(), child: z.string() }),
})

export const deleteApiAdminProjectsProjectIdFeaturesChildDependenciesParentHandler = defineHandler({
  param: z.object({ projectId: z.string(), child: z.string(), parent: z.string() }),
})

export const getApiAdminProjectsProjectIdFeaturesChildParentsHandler = defineHandler({
  param: z.object({ projectId: z.string(), child: z.string() }),
  response: ParentFeatureOptionsSchemaSchema,
})

export const getApiAdminProjectsProjectIdFeaturesParentParentVariantsHandler = defineHandler({
  param: z.object({ projectId: z.string(), parent: z.string() }),
  response: ParentVariantOptionsSchemaSchema,
})

export const getApiAdminProjectsProjectIdDependenciesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  response: DependenciesExistSchemaSchema,
})

export const postApiAdminProjectsProjectIdEnvironmentsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: ProjectEnvironmentSchemaSchema,
})

export const deleteApiAdminProjectsProjectIdEnvironmentsEnvironmentHandler = defineHandler({
  param: z.object({ projectId: z.string(), environment: z.string() }),
})

export const postApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategyHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), environment: z.string() }),
    json: CreateFeatureStrategySchemaSchema,
    response: CreateFeatureStrategySchemaSchema,
  })

export const getApiAdminProjectsProjectIdHealthReportHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  response: HealthReportSchemaSchema,
})

export const getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    response: FeatureVariantsSchemaSchema,
  })

export const putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    json: VariantsSchemaSchema,
    response: FeatureVariantsSchemaSchema,
  })

export const patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), featureName: z.string(), environment: z.string() }),
    json: PatchesSchemaSchema,
    response: FeatureVariantsSchemaSchema,
  })

export const putApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatchHandler = defineHandler({
  param: z.object({ projectId: z.string(), featureName: z.string() }),
  json: PushVariantsSchemaSchema,
  response: FeatureVariantsSchemaSchema,
})

export const getApiAdminProjectsProjectIdApiTokensHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  response: ApiTokensSchemaSchema,
})

export const postApiAdminProjectsProjectIdApiTokensHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: CreateProjectApiTokenSchemaSchema,
  response: ApiTokenSchemaSchema,
})

export const deleteApiAdminProjectsProjectIdApiTokensTokenHandler = defineHandler({
  param: z.object({ projectId: z.string(), token: z.string() }),
})

export const postApiAdminProjectsProjectIdDeleteHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: BatchFeaturesSchemaSchema,
})

export const postApiAdminProjectsProjectIdReviveHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: BatchFeaturesSchemaSchema,
})

export const postApiAdminProjectsProjectIdArchiveValidateHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: BatchFeaturesSchemaSchema,
  response: ValidateArchiveFeaturesSchemaSchema,
})

export const postApiAdminProjectsProjectIdArchiveHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: BatchFeaturesSchemaSchema,
})

export const getApiAdminProjectsProjectIdInsightsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  response: ProjectInsightsSchemaSchema,
})

export const getApiAdminProjectsProjectIdStatusHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  response: ProjectStatusSchemaSchema,
})

export const getApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleHandler = defineHandler({
  param: z.object({ projectId: z.string(), featureName: z.string() }),
  response: FeatureLifecycleSchemaSchema,
})

export const postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleCompleteHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), featureName: z.string() }),
    json: FeatureLifecycleCompletedSchemaSchema,
  })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncompleteHandler =
  defineHandler({ param: z.object({ projectId: z.string(), featureName: z.string() }) })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameLinkHandler = defineHandler({
  param: z.object({ projectId: z.string(), featureName: z.string() }),
  json: LinkSchemaSchema,
})

export const putApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), featureName: z.string(), linkId: z.string() }),
  json: LinkSchemaSchema,
})

export const deleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), featureName: z.string(), linkId: z.string() }),
})

export const getApiAdminProjectsProjectIdContextHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  query: z.object({
    include: z
      .string()
      .meta({ examples: ['project'] })
      .exactOptional(),
  }),
  response: ContextFieldsSchemaSchema,
})

export const postApiAdminProjectsProjectIdContextHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: CreateContextFieldSchemaSchema,
  response: ContextFieldSchemaSchema,
})

export const getApiAdminProjectsProjectIdContextContextFieldHandler = defineHandler({
  param: z.object({ projectId: z.string(), contextField: z.string() }),
  response: ContextFieldSchemaSchema,
})

export const putApiAdminProjectsProjectIdContextContextFieldHandler = defineHandler({
  param: z.object({ projectId: z.string(), contextField: z.string() }),
  json: UpdateContextFieldSchemaSchema,
})

export const deleteApiAdminProjectsProjectIdContextContextFieldHandler = defineHandler({
  param: z.object({ projectId: z.string(), contextField: z.string() }),
})

export const getApiAdminProjectsProjectIdContextContextFieldStrategiesHandler = defineHandler({
  param: z.object({ projectId: z.string(), contextField: z.string() }),
  response: ContextFieldStrategiesSchemaSchema,
})

export const postApiAdminProjectsProjectIdContextContextFieldLegalValuesHandler = defineHandler({
  param: z.object({ projectId: z.string(), contextField: z.string() }),
  json: LegalValueSchemaSchema,
})

export const deleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValueHandler =
  defineHandler({
    param: z.object({ projectId: z.string(), contextField: z.string(), legalValue: z.string() }),
  })

export const postApiAdminProjectsProjectIdContextValidateHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: NameSchemaSchema,
})

export const getApiAdminProjectsProjectIdAddonsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  response: AddonsSchemaSchema,
})

export const postApiAdminProjectsProjectIdAddonsHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  json: AddonCreateUpdateSchemaSchema,
  response: AddonSchemaSchema,
})

export const putApiAdminProjectsProjectIdAddonsIdHandler = defineHandler({
  param: z.object({ projectId: z.string(), id: z.string() }),
  json: AddonCreateUpdateSchemaSchema,
  response: AddonSchemaSchema,
})

export const getApiAdminLifecycleCountHandler = defineHandler({
  response: FeatureLifecycleCountSchemaSchema,
})

export const getApiAdminPersonalDashboardHandler = defineHandler({
  response: PersonalDashboardSchemaSchema,
})

export const getApiAdminPersonalDashboardProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  response: PersonalDashboardProjectDetailsSchemaSchema,
})

export const getApiAdminEnvironmentsHandler = defineHandler({ response: EnvironmentsSchemaSchema })

export const getApiAdminEnvironmentsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: EnvironmentSchemaSchema,
})

export const getApiAdminEnvironmentsProjectProjectIdHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
  response: EnvironmentsProjectSchemaSchema,
})

export const putApiAdminEnvironmentsSortOrderHandler = defineHandler({
  json: SortOrderSchemaSchema,
})

export const postApiAdminEnvironmentsNameOnHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const postApiAdminEnvironmentsNameOffHandler = defineHandler({
  param: z.object({ name: z.string() }),
})

export const postApiAdminSplashIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SplashResponseSchemaSchema,
})

export const postApiAdminConstraintsValidateHandler = defineHandler({
  json: ConstraintSchemaSchema,
})

export const getApiAdminInviteLinkTokensHandler = defineHandler({
  response: PublicSignupTokensSchemaSchema,
})

export const postApiAdminInviteLinkTokensHandler = defineHandler({
  json: PublicSignupTokenCreateSchemaSchema,
  response: PublicSignupTokenSchemaSchema,
})

export const getApiAdminInviteLinkTokensTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  response: PublicSignupTokenSchemaSchema,
})

export const putApiAdminInviteLinkTokensTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  json: PublicSignupTokenUpdateSchemaSchema,
  response: PublicSignupTokenSchemaSchema,
})

export const getApiAdminInstanceAdminStatisticsCsvHandler = defineHandler({})

export const getApiAdminInstanceAdminStatisticsHandler = defineHandler({
  response: InstanceAdminStatsSchemaSchema,
})

export const postApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesHandler = defineHandler({
  param: z.object({ projectId: z.string(), featureName: z.string() }),
})

export const deleteApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesHandler = defineHandler({
  param: z.object({ projectId: z.string(), featureName: z.string() }),
})

export const postApiAdminProjectsProjectIdFavoritesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const deleteApiAdminProjectsProjectIdFavoritesHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const postApiAdminSegmentsValidateHandler = defineHandler({ json: NameSchemaSchema })

export const getApiAdminSegmentsStrategiesStrategyIdHandler = defineHandler({
  param: z.object({ strategyId: z.string() }),
  response: SegmentsSchemaSchema,
})

export const postApiAdminSegmentsStrategiesHandler = defineHandler({
  json: UpdateFeatureStrategySegmentsSchemaSchema,
  response: UpdateFeatureStrategySegmentsSchemaSchema,
})

export const getApiAdminSegmentsIdStrategiesHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: SegmentStrategiesSchemaSchema,
})

export const getApiAdminSegmentsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AdminSegmentSchemaSchema,
})

export const putApiAdminSegmentsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: UpsertSegmentSchemaSchema,
})

export const deleteApiAdminSegmentsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getApiAdminSegmentsHandler = defineHandler({ response: SegmentsSchemaSchema })

export const postApiAdminSegmentsHandler = defineHandler({
  json: UpsertSegmentSchemaSchema,
  response: AdminSegmentSchemaSchema,
})

export const getApiAdminMaintenanceHandler = defineHandler({ response: MaintenanceSchemaSchema })

export const postApiAdminMaintenanceHandler = defineHandler({ json: ToggleMaintenanceSchemaSchema })

export const getApiAdminTelemetrySettingsHandler = defineHandler({
  response: TelemetrySettingsSchemaSchema,
})

export const getApiAdminSearchFeaturesHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['feature_a'] })
      .exactOptional(),
    project: z
      .string()
      .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
      .meta({ examples: ['IS:default'] })
      .exactOptional(),
    state: z
      .string()
      .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
      .meta({ examples: ['IS:active'] })
      .exactOptional(),
    lifecycle: z
      .string()
      .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
      .meta({ examples: ['IS:initial'] })
      .exactOptional(),
    type: z
      .string()
      .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
      .meta({ examples: ['IS:release'] })
      .exactOptional(),
    createdBy: z
      .string()
      .regex(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
      .meta({ examples: ['IS:1'] })
      .exactOptional(),
    tag: z
      .string()
      .regex(
        /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):([^:,]+:.+?)(,\s*[^:,]+:.+?)*$/,
      )
      .meta({ examples: ['INCLUDE:simple:my_tag'] })
      .exactOptional(),
    segment: z
      .string()
      .regex(
        /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):(.*?)(,([a-zA-Z0-9_]+))*$/,
      )
      .meta({ examples: ['INCLUDE:pro-users'] })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: ['production:enabled'] })),
      )
      .exactOptional(),
    offset: z
      .string()
      .meta({ examples: ['50'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['50'] })
      .exactOptional(),
    sortBy: z
      .string()
      .meta({ examples: ['type'] })
      .exactOptional(),
    sortOrder: z
      .enum(['asc', 'desc'])
      .meta({ examples: ['desc'] })
      .exactOptional(),
    favoritesFirst: z
      .string()
      .meta({ examples: ['true'] })
      .exactOptional(),
    archived: z
      .string()
      .regex(/^IS:(true|false)$/)
      .meta({ examples: ['IS:true'] })
      .exactOptional(),
    favorite: z
      .string()
      .regex(/^(IS|IS_ANY_OF):(true|false)(,(true|false))*$/)
      .meta({ examples: ['IS:true'] })
      .exactOptional(),
    createdAt: z
      .string()
      .regex(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/)
      .meta({ examples: ['IS_ON_OR_AFTER:2023-01-28'] })
      .exactOptional(),
    lastSeenAt: z
      .string()
      .regex(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/)
      .meta({ examples: ['IS_ON_OR_AFTER:2023-01-28'] })
      .exactOptional(),
  }),
  response: SearchFeaturesSchemaSchema,
})

export const getApiAdminSearchEventsHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .meta({ examples: ['admin@example.com'] })
      .exactOptional(),
    id: z
      .string()
      .regex(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)
      .meta({ examples: ['IS:123'] })
      .exactOptional(),
    groupId: z
      .string()
      .regex(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/)
      .meta({ examples: ['IS:123'] })
      .exactOptional(),
    feature: z
      .string()
      .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
      .meta({ examples: ['IS:myfeature'] })
      .exactOptional(),
    project: z
      .string()
      .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
      .meta({ examples: ['IS:default'] })
      .exactOptional(),
    type: z
      .string()
      .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
      .meta({ examples: ['IS:change-added'] })
      .exactOptional(),
    createdBy: z
      .string()
      .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
      .meta({ examples: ['IS:2'] })
      .exactOptional(),
    from: z
      .string()
      .regex(/^(IS):\d{4}-\d{2}-\d{2}$/)
      .meta({ examples: ['IS:2024-01-01'] })
      .exactOptional(),
    to: z
      .string()
      .regex(/^(IS):\d{4}-\d{2}-\d{2}$/)
      .meta({ examples: ['IS:2024-01-31'] })
      .exactOptional(),
    offset: z
      .string()
      .default('0')
      .meta({ examples: ['50'] })
      .exactOptional(),
    limit: z
      .string()
      .default('50')
      .meta({ examples: ['50'] })
      .exactOptional(),
    environment: z
      .string()
      .regex(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/)
      .meta({ examples: ['IS:production'] })
      .exactOptional(),
  }),
  response: EventSearchResponseSchemaSchema,
})

export const getApiAdminFlagCreatorsHandler = defineHandler({
  query: z.object({
    q: z
      .string()
      .meta({ examples: ['ali'] })
      .exactOptional(),
    offset: z
      .string()
      .meta({ examples: ['50'] })
      .exactOptional(),
    limit: z
      .string()
      .meta({ examples: ['50'] })
      .exactOptional(),
  }),
  response: FlagCreatorsSchemaSchema,
})

export const postApiAdminRecordUiErrorHandler = defineHandler({ json: RecordUiErrorSchemaSchema })

export const getApiClientFeaturesFeatureNameHandler = defineHandler({
  param: z.object({ featureName: z.string() }),
  response: ClientFeatureSchemaSchema,
})

export const getApiClientFeaturesHandler = defineHandler({ response: ClientFeaturesSchemaSchema })

export const postApiClientMetricsHandler = defineHandler({ json: ClientMetricsSchemaSchema })

export const postApiClientMetricsBulkHandler = defineHandler({ json: BulkMetricsSchemaSchema })

export const postApiClientRegisterHandler = defineHandler({ json: ClientApplicationSchemaSchema })

export const getApiFrontendHandler = defineHandler({ response: FrontendApiFeaturesSchemaSchema })

export const postApiFrontendHandler = defineHandler({
  json: FrontendApiFeaturesPostSchemaSchema,
  response: FrontendApiFeaturesSchemaSchema,
})

export const postApiFrontendClientMetricsHandler = defineHandler({
  json: ClientMetricsSchemaSchema,
})

export const postApiFrontendClientRegisterHandler = defineHandler({
  json: FrontendApiClientSchemaSchema,
})

export const getReadyHandler = defineHandler({ response: ReadyCheckSchemaSchema })

export const getHealthHandler = defineHandler({ response: HealthCheckSchemaSchema })

export const getInviteTokenValidateHandler = defineHandler({
  param: z.object({ token: z.string() }),
})

export const postInviteTokenSignupHandler = defineHandler({
  param: z.object({ token: z.string() }),
  json: CreateInvitedUserSchemaSchema,
  response: UserSchemaSchema,
})

export const postAuthSimpleLoginHandler = defineHandler({
  json: LoginSchemaSchema,
  response: UserSchemaSchema,
})

export const getAuthResetValidateHandler = defineHandler({ response: TokenUserSchemaSchema })

export const postAuthResetPasswordHandler = defineHandler({ json: ChangePasswordSchemaSchema })

export const postAuthResetValidatePasswordHandler = defineHandler({
  json: ValidatePasswordSchemaSchema,
})

export const postAuthResetPasswordEmailHandler = defineHandler({ json: EmailSchemaSchema })

export const postEdgeValidateHandler = defineHandler({
  json: TokenStringListSchemaSchema,
  response: ValidatedEdgeTokensSchemaSchema,
})

export const postEdgeIssueTokenHandler = defineHandler({
  json: EdgeEnvironmentProjectsListSchemaSchema,
  response: ValidatedEdgeTokensSchemaSchema,
})
