import * as v from 'valibot'

export const AddonCreateUpdateSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      provider: v.pipe(
        v.string(),
        v.description(
          'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
        ),
        v.metadata({ examples: ['webhook'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A description of the addon.'),
          v.metadata({
            examples: [
              'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
            ],
          }),
        ),
      ),
      enabled: v.pipe(v.boolean(), v.description('Whether the addon should be enabled or not.')),
      parameters: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
        ),
        v.metadata({ examples: [{ url: 'http://localhost:4242/webhook' }] }),
      ),
      events: v.pipe(
        v.array(v.string()),
        v.description('The event types that will trigger this specific addon.'),
        v.metadata({ examples: [['feature-created', 'feature-updated']] }),
      ),
      projects: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
          ),
          v.metadata({ examples: [['new-landing-project', 'signups-v2']] }),
        ),
      ),
      environments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
          ),
          v.metadata({ examples: [['development', 'production']] }),
        ),
      ),
    }),
    v.description(
      'Data required to create or update an [Unleash addon](https://docs.getunleash.io/integrate) instance.',
    ),
  ),
  v.metadata({ ref: 'addonCreateUpdateSchema' }),
)

export type AddonCreateUpdateSchema = v.InferOutput<typeof AddonCreateUpdateSchemaSchema>

export const AddonParameterSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the parameter as it is used in code. References to this parameter should use this value.',
        ),
        v.metadata({ examples: ['emojiIcon'] }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The name of the parameter as it is shown to the end user in the Admin UI.'),
        v.metadata({ examples: ['Emoji Icon'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The type of the parameter. Corresponds roughly to [HTML `input` field types](https://developer.mozilla.org/docs/Web/HTML/Element/Input#input_types). Multi-line input fields are indicated as `textfield` (equivalent to the HTML `textarea` tag). Collections of user-defined key-value pairs are indicated as `keyvaluepairs`.',
        ),
        v.metadata({ examples: ['text'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A description of the parameter. This should explain to the end user what the parameter is used for.',
          ),
          v.metadata({
            examples: [
              'The emoji_icon to use when posting messages to slack. Defaults to ":unleash:".',
            ],
          }),
        ),
      ),
      placeholder: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The default value for this parameter. This value is used if no other value is provided.',
          ),
          v.metadata({ examples: [':unleash:'] }),
        ),
      ),
      required: v.pipe(
        v.boolean(),
        v.description(
          'Whether this parameter is required or not. If a parameter is required, you must give it a value when you create the addon. If it is not required it can be left out. It may receive a default value in those cases. Parameters of type `keyvaluepairs` ignore this attribute.',
        ),
        v.metadata({ examples: [false] }),
      ),
      sensitive: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether this parameter is **sensitive** or not. Unleash will not return sensitive parameters to API requests. It will instead use a number of asterisks to indicate that a value is set, e.g. "******". The number of asterisks does not correlate to the parameter\'s value. Parameters of type `keyvaluepairs` ignore this attribute.',
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
    v.description('An addon parameter definition.'),
  ),
  v.metadata({ ref: 'addonParameterSchema' }),
)

export type AddonParameterSchema = v.InferOutput<typeof AddonParameterSchemaSchema>

export const AddonSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description("The addon's unique identifier."),
        v.metadata({ examples: [27] }),
      ),
      provider: v.pipe(
        v.string(),
        v.description('The addon provider, such as "webhook" or "slack".'),
        v.metadata({ examples: ['webhook'] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('A description of the addon. `null` if no description exists.'),
        v.metadata({
          examples: [
            'This addon posts updates to our internal feature tracking system whenever a feature is created or updated.',
          ],
        }),
      ),
      enabled: v.pipe(v.boolean(), v.description('Whether the addon is enabled or not.')),
      parameters: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose.',
        ),
        v.metadata({ examples: [{ url: 'http://localhost:4242/webhook' }] }),
      ),
      events: v.pipe(
        v.array(v.string()),
        v.description('The event types that trigger this specific addon.'),
        v.metadata({ examples: [['feature-created', 'feature-updated']] }),
      ),
      projects: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The projects that this addon listens to events from. An empty list means it listens to events from **all** projects.',
          ),
          v.metadata({ examples: [['new-landing-project', 'signups-v2']] }),
        ),
      ),
      environments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The list of environments that this addon listens to events from. An empty list means it listens to events from **all** environments.',
          ),
          v.metadata({ examples: [['development', 'production']] }),
        ),
      ),
    }),
    v.description(
      "An [addon](https://docs.getunleash.io/integrate) instance description. Contains data about what kind of provider it uses, whether it's enabled or not, what events it listens for, and more.",
    ),
  ),
  v.metadata({ ref: 'addonSchema' }),
)

export type AddonSchema = v.InferOutput<typeof AddonSchemaSchema>

export const TagTypeSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('The name of the tag type.'),
        v.metadata({ examples: ['color'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('The description of the tag type.'),
          v.metadata({ examples: ['A tag type for describing the color of a tag.'] }),
        ),
      ),
      icon: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The icon of the tag type.'),
          v.metadata({ examples: ['not-really-used'] }),
        ),
      ),
      color: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
          v.description('The hexadecimal color code for the tag type.'),
          v.metadata({ examples: ['#FFFFFF'] }),
        ),
      ),
    }),
    v.description('A tag type.'),
  ),
  v.metadata({ ref: 'tagTypeSchema' }),
)

export type TagTypeSchema = v.InferOutput<typeof TagTypeSchemaSchema>

export const AddonTypeSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description(
          "The name of the addon type. When creating new addons, this goes in the payload's `type` field.",
        ),
        v.metadata({ examples: ['my-app'] }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description("The addon type's name as it should be displayed in the admin UI."),
        v.metadata({ examples: ['App for Unleash'] }),
      ),
      documentationUrl: v.pipe(
        v.string(),
        v.description('A URL to where you can find more information about using this addon type.'),
        v.metadata({ examples: ['https://docs.getunleash.io/integrate/'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('A description of the addon type.'),
        v.metadata({ examples: ['The Unleash App for X.'] }),
      ),
      howTo: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A long description of how to use this addon type. This will be displayed on the top of configuration page. Can contain markdown.',
          ),
          v.metadata({
            examples: [
              'This is **how you use** this addon type...\n  - Step 1\n  - Step 2\n  - Step 3',
            ],
          }),
        ),
      ),
      tagTypes: v.optional(
        v.pipe(
          v.array(TagTypeSchemaSchema),
          v.description(
            'A list of [Unleash tag types](https://docs.getunleash.io/concepts/feature-flags#tags) that this addon uses. These tags will be added to the Unleash instance when an addon of this type is created.',
          ),
          v.metadata({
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
      ),
      parameters: v.optional(
        v.pipe(
          v.array(AddonParameterSchemaSchema),
          v.description(
            "The addon provider's parameters. Use these to configure an addon of this provider type. Items with `required: true` must be provided.",
          ),
          v.metadata({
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
                  description:
                    'The emoji_icon to use when posting messages. Defaults to ":unleash:".',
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
      ),
      events: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'All the [event types](https://docs.getunleash.io/concepts/events#event-types) that are available for this addon provider.',
          ),
          v.metadata({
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
      ),
      installation: v.optional(
        v.pipe(
          v.strictObject({
            url: v.pipe(
              v.string(),
              v.description(
                'A URL to where the addon configuration should redirect to install addons of this type.',
              ),
              v.metadata({ examples: ['https://app-for-install.getunleash.io/install'] }),
            ),
            title: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The title of the installation configuration. This will be displayed to the user when installing addons of this type.',
                ),
                v.metadata({ examples: ['App for Unleash installation'] }),
              ),
            ),
            helpText: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The help text of the installation configuration. This will be displayed to the user when installing addons of this type.',
                ),
                v.metadata({
                  examples: [
                    'Clicking the Install button will send you to Addon to initiate the installation procedure for the Unleash App for App for your workspace',
                  ],
                }),
              ),
            ),
          }),
          v.description('The installation configuration for this addon type.'),
        ),
      ),
      serverInstallation: v.optional(
        v.pipe(
          v.strictObject({
            path: v.pipe(
              v.string(),
              v.description(
                "The path of the installation, relative to `/api/admin/integrations`. On a project's integrations page the button adds the project as a `project` query parameter.",
              ),
              v.metadata({ examples: ['github/app-manifest'] }),
            ),
            title: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The title of the installation. This will be displayed to the user when installing addons of this type.',
                ),
                v.metadata({ examples: ['Create a GitHub App'] }),
              ),
            ),
            helpText: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The help text of the installation. This will be displayed to the user when installing addons of this type.',
                ),
                v.metadata({
                  examples: ['Fill in the organization below, then click Install & connect.'],
                }),
              ),
            ),
          }),
          v.description(
            "This is an experimental property. It may change or be removed as we work on it. Please don't depend on it yet. An installation that Unleash handles itself: the install button opens `path` in the same tab, with the non-sensitive parameters filled in the form as `parameters[name]` query parameters.",
          ),
        ),
      ),
      fixedEvents: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "This is an experimental property. It may change or be removed as we work on it. Please don't depend on it yet. Whether every addon of this type listens to all of its `events`. Hides filter from the form.",
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      environmentIndependent: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            "This is an experimental property. It may change or be removed as we work on it. Please don't depend on it yet. Whether the events of this addon type are independent of environments, so that no environment filter is offered.",
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      alerts: v.optional(
        v.pipe(
          v.array(
            v.strictObject({
              type: v.pipe(
                v.picklist(['success', 'info', 'warning', 'error']),
                v.description('The type of alert. This determines the color of the alert.'),
                v.metadata({ examples: ['info'] }),
              ),
              text: v.pipe(
                v.string(),
                v.description('The text of the alert. This is what will be displayed to the user.'),
                v.metadata({
                  examples: ['Please ensure you have the Unleash App for X installed.'],
                }),
              ),
              link: v.optional(
                v.pipe(
                  v.strictObject({
                    url: v.pipe(
                      v.string(),
                      v.description('The URL of the link.'),
                      v.metadata({ examples: ['https://docs.getunleash.io/integrate/slack-app'] }),
                    ),
                    title: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('The display title of the link.'),
                        v.metadata({
                          examples: [
                            'Read these instructions to migrate to new Slack App smoothly.',
                          ],
                        }),
                      ),
                    ),
                  }),
                  v.description('An optional link to display at the end of the alert text.'),
                ),
              ),
            }),
          ),
          v.description(
            'A list of alerts to display to the user when installing addons of this type.',
          ),
        ),
      ),
      deprecated: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'This should be used to inform the user that this addon type is deprecated and should not be used. Deprecated addons will show a badge with this information on the UI.',
          ),
          v.metadata({
            examples: ['This integration is deprecated. Please try the new integration instead.'],
          }),
        ),
      ),
    }),
    v.description(
      'An addon provider. Defines a specific addon type and what the end user must configure when creating a new addon of that type.',
    ),
  ),
  v.metadata({ ref: 'addonTypeSchema' }),
)

export type AddonTypeSchema = v.InferOutput<typeof AddonTypeSchemaSchema>

export const AddonsSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      addons: v.pipe(
        v.array(AddonSchemaSchema),
        v.description('All the addons that exist on this instance of Unleash.'),
      ),
      providers: v.pipe(
        v.array(AddonTypeSchemaSchema),
        v.description(
          'A list of  all available addon providers, along with their parameters and descriptions.',
        ),
        v.metadata({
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
                    description:
                      '(Optional) The Authorization header to use. Not used if left blank.',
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
      ),
    }),
    v.description(
      'An object containing two things:\n1. A list of all [addons](https://docs.getunleash.io/integrate) defined on this Unleash instance\n2. A list of all addon providers defined on this instance',
    ),
  ),
  v.metadata({ ref: 'addonsSchema' }),
)

export type AddonsSchema = v.InferOutput<typeof AddonsSchemaSchema>

export const AdminCountSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      password: v.pipe(
        v.number(),
        v.description('Total number of admins that have a password set.'),
      ),
      noPassword: v.pipe(
        v.number(),
        v.description(
          'Total number of admins that do not have a password set. May be SSO, but may also be users that did not set a password yet.',
        ),
      ),
      service: v.pipe(
        v.number(),
        v.description('Total number of service accounts that have the admin root role.'),
      ),
    }),
    v.description('Contains total admin counts for an Unleash instance.'),
  ),
  v.metadata({ ref: 'adminCountSchema' }),
)

export type AdminCountSchema = v.InferOutput<typeof AdminCountSchemaSchema>

export const AdminFeaturesQuerySchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        tag: v.pipe(
          v.array(v.pipe(v.string(), v.regex(/\w+:\w+/))),
          v.description('Used to filter by tags. For each entry, a TAGTYPE:TAGVALUE is expected'),
          v.metadata({ examples: [['simple:mytag']] }),
        ),
        namePrefix: v.pipe(
          v.string(),
          v.description('A case-insensitive prefix filter for the names of feature flags'),
          v.metadata({ examples: ['demo.part1'] }),
        ),
      }),
    ),
    v.description('Query parameters used to modify the list of features returned.'),
  ),
  v.metadata({ ref: 'adminFeaturesQuerySchema' }),
)

export type AdminFeaturesQuerySchema = v.InferOutput<typeof AdminFeaturesQuerySchemaSchema>

export const ConstraintSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      contextName: v.pipe(
        v.string(),
        v.description('The name of the context field that this constraint should apply to.'),
        v.metadata({ examples: ['appName'] }),
      ),
      operator: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The operator to use when evaluating this constraint. For more information about the various operators, refer to [the strategy constraint operator documentation](https://docs.getunleash.io/concepts/activation-strategies#constraint-operators).',
        ),
        v.metadata({ examples: ['IN'] }),
      ),
      caseInsensitive: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether the operator should be case sensitive or not. Defaults to `false` (being case sensitive).',
        ),
      ),
      inverted: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether the result should be negated or not. If `true`, will turn a `true` result into a `false` result and vice versa.',
        ),
      ),
      values: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The context values that should be used for constraint evaluation. Use this property instead of `value` for properties that accept multiple values.',
          ),
          v.metadata({ examples: [['my-app', 'my-other-app']] }),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The context value that should be used for constraint evaluation. Use this property instead of `values` for properties that only accept single values.',
          ),
          v.metadata({ examples: ['my-app'] }),
        ),
      ),
    }),
    v.description(
      'A strategy constraint. For more information, refer to [the strategy constraint reference documentation](https://docs.getunleash.io/concepts/activation-strategies#constraints)',
    ),
  ),
  v.metadata({ ref: 'constraintSchema' }),
)

export type ConstraintSchema = v.InferOutput<typeof ConstraintSchemaSchema>

export const AdminSegmentSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The ID of this segment'),
        v.metadata({ examples: [2] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of this segment'),
        v.metadata({ examples: ['ios-users'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The description for this segment'),
          v.metadata({ examples: ['IOS users segment'] }),
        ),
      ),
      constraints: v.pipe(
        v.array(ConstraintSchemaSchema),
        v.description('The list of constraints that are used in this segment'),
      ),
      usedInFeatures: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'The number of feature flags that use this segment. The number also includes the any flags with pending change requests that would add this segment.',
          ),
          v.metadata({ examples: [3] }),
        ),
      ),
      usedInProjects: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description(
            'The number of projects that use this segment. The number includes any projects with pending change requests that would add this segment.',
          ),
          v.metadata({ examples: [2] }),
        ),
      ),
      project: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The project the segment belongs to. Only present if the segment is a project-specific segment.',
          ),
          v.metadata({ examples: ['red-vista'] }),
        ),
      ),
      createdBy: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description("The creator's email or username"),
          v.metadata({ examples: ['someone@example.com'] }),
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the segment was created'),
        v.metadata({ examples: ['2023-04-12T11:13:31.960Z'] }),
      ),
    }),
    v.description('A description of a [segment](https://docs.getunleash.io/concepts/segments)'),
  ),
  v.metadata({ ref: 'adminSegmentSchema' }),
)

export type AdminSegmentSchema = v.InferOutput<typeof AdminSegmentSchemaSchema>

export const SdkFlatContextSchemaSchema = v.pipe(
  v.pipe(
    v.looseObject({
      appName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The name of the application.'),
        v.metadata({ examples: ['My cool application.'] }),
      ),
      currentTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
          ),
          v.metadata({ examples: ['2022-07-05T12:56:41+02:00'] }),
        ),
      ),
      environment: v.optional(
        v.pipe(
          v.string(),
          v.description('The environment the app is running in.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      remoteAddress: v.optional(
        v.pipe(
          v.string(),
          v.description("The app's IP address"),
          v.metadata({ examples: ['192.168.1.1'] }),
        ),
      ),
      sessionId: v.optional(
        v.pipe(
          v.string(),
          v.description('An identifier for the current session'),
          v.metadata({ examples: ['b65e7b23-fec0-4814-a129-0e9861ef18fc'] }),
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.description('An identifier for the current user'),
          v.metadata({ examples: ['username@provider.com'] }),
        ),
      ),
    }),
    v.description('The Unleash context with flattened properties'),
  ),
  v.metadata({ ref: 'sdkFlatContextSchema' }),
)

export type SdkFlatContextSchema = v.InferOutput<typeof SdkFlatContextSchemaSchema>

export const OverrideSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      contextName: v.pipe(
        v.string(),
        v.description('The name of the context field used to determine overrides'),
        v.metadata({ examples: ['userId'] }),
      ),
      values: v.pipe(
        v.array(v.string()),
        v.description('Which values that should be overriden'),
        v.metadata({ examples: [['red', 'blue']] }),
      ),
    }),
    v.description(
      'An override for deciding which variant should be assigned to a user based on the context name',
    ),
  ),
  v.metadata({ ref: 'overrideSchema' }),
)

export type OverrideSchema = v.InferOutput<typeof OverrideSchemaSchema>

export const VariantSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('The variants name. Is unique for this feature flag'),
        v.metadata({ examples: ['blue_group'] }),
      ),
      weight: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(1000)),
        v.description(
          'The weight is the likelihood of any one user getting this variant. It is a number between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
        ),
      ),
      weightType: v.optional(
        v.pipe(
          v.picklist(['variable', 'fix']),
          v.description(
            'Set to fix if this variant must have exactly the weight allocated to it. If the type is variable, the weight will adjust so that the total weight of all variants adds up to 1000',
          ),
          v.metadata({ examples: ['variable'] }),
        ),
      ),
      stickiness: v.optional(
        v.pipe(
          v.string(),
          v.description(
            '[Stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) is how Unleash guarantees that the same user gets the same variant every time',
          ),
          v.metadata({ examples: ['custom.context.field'] }),
        ),
      ),
      payload: v.optional(
        v.pipe(
          v.strictObject({
            type: v.pipe(
              v.picklist(['json', 'csv', 'string', 'number']),
              v.description(
                'The type of the value. Commonly used types are string, number, json and csv.',
              ),
            ),
            value: v.pipe(v.string(), v.description('The actual value of payload')),
          }),
          v.description('Extra data configured for this variant'),
          v.metadata({ examples: [{ type: 'json', value: '{"color": "red"}' }] }),
        ),
      ),
      overrides: v.optional(
        v.pipe(
          v.array(OverrideSchemaSchema),
          v.description(
            'Overrides assigning specific variants to specific users. The weighting system automatically assigns users to specific groups for you, but any overrides in this list will take precedence.',
          ),
        ),
      ),
    }),
    v.description(
      'A variant allows for further separation of users into segments. See [our excellent documentation](https://docs.getunleash.io/concepts/feature-flag-variants#what-are-variants) for a more detailed description',
    ),
  ),
  v.metadata({ ref: 'variantSchema' }),
)

export type VariantSchema = v.InferOutput<typeof VariantSchemaSchema>

export const PlaygroundConstraintSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      contextName: v.pipe(
        v.string(),
        v.description('The name of the context field that this constraint should apply to.'),
        v.metadata({ examples: ['appName'] }),
      ),
      operator: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The operator to use when evaluating this constraint. For more information about the various operators, refer to [the strategy constraint operator documentation](https://docs.getunleash.io/concepts/activation-strategies#constraint-operators).',
        ),
        v.metadata({ examples: ['IN'] }),
      ),
      caseInsensitive: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether the operator should be case sensitive or not. Defaults to `false` (being case sensitive).',
        ),
      ),
      inverted: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether the result should be negated or not. If `true`, will turn a `true` result into a `false` result and vice versa.',
        ),
      ),
      values: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The context values that should be used for constraint evaluation. Use this property instead of `value` for properties that accept multiple values.',
          ),
          v.metadata({ examples: [['my-app', 'my-other-app']] }),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The context value that should be used for constraint evaluation. Use this property instead of `values` for properties that only accept single values.',
          ),
          v.metadata({ examples: ['my-app'] }),
        ),
      ),
      result: v.pipe(v.boolean(), v.description('Whether this was evaluated as true or false.')),
    }),
    v.description(
      'A strategy constraint. For more information, refer to [the strategy constraint reference documentation](https://docs.getunleash.io/concepts/activation-strategies#constraints)',
    ),
  ),
  v.metadata({ ref: 'playgroundConstraintSchema' }),
)

export type PlaygroundConstraintSchema = v.InferOutput<typeof PlaygroundConstraintSchemaSchema>

export const PlaygroundSegmentSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description("The segment's id.")),
      name: v.pipe(
        v.string(),
        v.description('The name of the segment.'),
        v.metadata({ examples: ['segment A'] }),
      ),
      result: v.pipe(v.boolean(), v.description('Whether this was evaluated as true or false.')),
      constraints: v.pipe(
        v.array(PlaygroundConstraintSchemaSchema),
        v.description('The list of constraints in this segment.'),
      ),
    }),
    v.description('The evaluated result of a segment as used by the Playground.'),
  ),
  v.metadata({ ref: 'playgroundSegmentSchema' }),
)

export type PlaygroundSegmentSchema = v.InferOutput<typeof PlaygroundSegmentSchemaSchema>

export const ParametersSchemaSchema = v.pipe(
  v.pipe(v.record(v.string(), v.string()), v.description('A list of parameters for a strategy')),
  v.metadata({ ref: 'parametersSchema' }),
)

export type ParametersSchema = v.InferOutput<typeof ParametersSchemaSchema>

export const PlaygroundStrategySchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(v.string(), v.description("The strategy's name.")),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description("Description of the feature's purpose."),
          v.metadata({ examples: ['Beta rollout'] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description("The strategy's id."),
        v.metadata({ examples: ['3AECCF7E-FF82-4174-8287-8EBE06079A50'] }),
      ),
      result: v.pipe(
        v.union([
          v.strictObject({
            evaluationStatus: v.pipe(
              v.picklist(['incomplete', 'unevaluated']),
              v.description(
                "Signals that this strategy could not be evaluated. This is most likely because you're using a custom strategy that Unleash doesn't know about. The `unevaluated` result is also returned if the strategy is disabled.",
              ),
            ),
            enabled: v.pipe(
              v.union([v.literal(false), v.literal('unknown')]),
              v.description(
                "Whether this strategy resolves to `false` or if it might resolve to `true`. Because Unleash can't evaluate the strategy, it can't say for certain whether it will be `true`, but if you have failing constraints or segments, it _can_ determine that your strategy would be `false`.",
              ),
            ),
          }),
          v.strictObject({
            evaluationStatus: v.pipe(
              v.literal('complete'),
              v.description('Signals that this strategy was evaluated successfully.'),
            ),
            enabled: v.pipe(
              v.boolean(),
              v.description('Whether this strategy evaluates to true or not.'),
            ),
            variant: v.optional(
              v.pipe(
                v.nullable(
                  v.strictObject({
                    name: v.pipe(
                      v.string(),
                      v.description(
                        "The variant's name. If there is no variant or if the toggle is disabled, this will be `disabled`",
                      ),
                      v.metadata({ examples: ['red-variant'] }),
                    ),
                    enabled: v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
                      ),
                    ),
                    payload: v.optional(
                      v.pipe(
                        v.strictObject({
                          type: v.pipe(
                            v.picklist(['json', 'csv', 'string', 'number']),
                            v.description('The format of the payload.'),
                          ),
                          value: v.pipe(
                            v.string(),
                            v.description('The payload value stringified.'),
                            v.metadata({ examples: ['{"property": "value"}'] }),
                          ),
                        }),
                        v.description('An optional payload attached to the variant.'),
                      ),
                    ),
                  }),
                ),
                v.description(
                  "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of the feature's defined variants.",
                ),
                v.metadata({ examples: [{ name: 'green', enabled: true }] }),
              ),
            ),
            variants: v.optional(
              v.pipe(v.array(VariantSchemaSchema), v.description('The feature variants.')),
            ),
          }),
        ]),
        v.description(
          "The strategy's evaluation result. If the strategy is a custom strategy that Unleash can't evaluate, `evaluationStatus` will be `unknown`. Otherwise, it will be `true` or `false`",
        ),
      ),
      disabled: v.pipe(
        v.nullable(v.boolean()),
        v.description("The strategy's status. Disabled strategies are not evaluated"),
        v.metadata({ examples: [false] }),
      ),
      segments: v.pipe(
        v.array(PlaygroundSegmentSchemaSchema),
        v.description("The strategy's segments and their evaluation results."),
      ),
      constraints: v.pipe(
        v.array(PlaygroundConstraintSchemaSchema),
        v.description("The strategy's constraints and their evaluation results."),
      ),
      parameters: v.pipe(
        ParametersSchemaSchema,
        v.description("The strategy's constraints and their evaluation results."),
        v.metadata({ examples: [{ myParam1: 'param value' }] }),
      ),
      links: v.pipe(
        v.object({
          edit: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '/projects/some-project/features/some-feature/strategies/edit?environmentId=some-env&strategyId= 3AECCF7E-FF82-4174-8287-8EBE06079A50',
              ],
            }),
          ),
        }),
        v.description('A set of links to actions you can perform on this strategy'),
      ),
    }),
    v.description('An evaluated feature flag strategy as used by the Playground'),
  ),
  v.metadata({ ref: 'playgroundStrategySchema' }),
)

export type PlaygroundStrategySchema = v.InferOutput<typeof PlaygroundStrategySchemaSchema>

export const AdvancedPlaygroundEnvironmentFeatureSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description("The feature's name."),
        v.metadata({ examples: ['my-feature'] }),
      ),
      environment: v.pipe(
        v.string(),
        v.description("The feature's environment."),
        v.metadata({ examples: ['development'] }),
      ),
      context: v.pipe(
        SdkFlatContextSchemaSchema,
        v.description('The context to use when evaluating flags'),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('The ID of the project that contains this feature.'),
        v.metadata({ examples: ['my-project'] }),
      ),
      strategies: v.pipe(
        v.strictObject({
          result: v.pipe(
            v.union([v.boolean(), v.literal('unknown')]),
            v.description(
              "The cumulative results of all the feature's strategies. Can be `true`,\n                                  `false`, or `unknown`.\n                                  This property will only be `unknown`\n                                  if one or more of the strategies can't be fully evaluated and the rest of the strategies\n                                  all resolve to `false`.",
            ),
          ),
          data: v.pipe(
            v.array(PlaygroundStrategySchemaSchema),
            v.description('The strategies that apply to this feature.'),
          ),
        }),
        v.description("Feature's applicable strategies and cumulative results of the strategies"),
      ),
      isEnabledInCurrentEnvironment: v.pipe(
        v.boolean(),
        v.description(
          'Whether the feature is active and would be evaluated in the provided environment in a normal SDK context.',
        ),
      ),
      isEnabled: v.pipe(
        v.boolean(),
        v.description(
          "Whether this feature is enabled or not in the current environment.\n                          If a feature can't be fully evaluated (that is, `strategies.result` is `unknown`),\n                          this will be `false` to align with how client SDKs treat unresolved feature states.",
        ),
        v.metadata({ examples: [true] }),
      ),
      variant: v.pipe(
        v.nullable(
          v.strictObject({
            name: v.pipe(
              v.string(),
              v.description(
                "The variant's name. If there is no variant or if the flag is disabled, this will be `disabled`",
              ),
              v.metadata({ examples: ['red-variant'] }),
            ),
            enabled: v.pipe(
              v.boolean(),
              v.description(
                "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
              ),
            ),
            payload: v.optional(
              v.pipe(
                v.strictObject({
                  type: v.pipe(v.string(), v.description('The format of the payload.')),
                  value: v.pipe(
                    v.string(),
                    v.description('The payload value stringified.'),
                    v.metadata({ examples: ['{"property": "value"}'] }),
                  ),
                }),
                v.description('An optional payload attached to the variant.'),
              ),
            ),
            feature_enabled: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the feature is enabled or not. If the feature is disabled, this property will be `false`',
                ),
              ),
            ),
          }),
        ),
        v.description(
          "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of the feature's defined variants.",
        ),
        v.metadata({ examples: [{ name: 'green', enabled: true }] }),
      ),
      variants: v.pipe(v.array(VariantSchemaSchema), v.description('The feature variants.')),
    }),
    v.description('A simplified feature flag model intended for the Unleash playground.'),
  ),
  v.metadata({ ref: 'advancedPlaygroundEnvironmentFeatureSchema' }),
)

export type AdvancedPlaygroundEnvironmentFeatureSchema = v.InferOutput<
  typeof AdvancedPlaygroundEnvironmentFeatureSchemaSchema
>

export const AdvancedPlaygroundFeatureSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description("The feature's name."),
        v.metadata({ examples: ['my-feature'] }),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('The ID of the project that contains this feature.'),
        v.metadata({ examples: ['my-project'] }),
      ),
      environments: v.pipe(
        v.record(v.string(), v.array(AdvancedPlaygroundEnvironmentFeatureSchemaSchema)),
        v.description('The lists of features that have been evaluated grouped by environment.'),
      ),
    }),
    v.description('A simplified feature flag model intended for the Unleash playground.'),
  ),
  v.metadata({ ref: 'advancedPlaygroundFeatureSchema' }),
)

export type AdvancedPlaygroundFeatureSchema = v.InferOutput<
  typeof AdvancedPlaygroundFeatureSchemaSchema
>

export const SdkContextSchemaSchema = v.pipe(
  v.pipe(
    v.looseObject({
      appName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The name of the application.'),
        v.metadata({ examples: ['My cool application.'] }),
      ),
      currentTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
          ),
          v.metadata({ examples: ['2022-07-05T12:56:41+02:00'] }),
        ),
      ),
      environment: v.optional(
        v.pipe(
          v.string(),
          v.description('The environment the app is running in.'),
          v.metadata({ deprecated: true }),
        ),
      ),
      properties: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Additional Unleash context properties'),
          v.metadata({ examples: [{ customContextField: 'this is one!', otherCustomField: '3' }] }),
        ),
      ),
      remoteAddress: v.optional(
        v.pipe(
          v.string(),
          v.description("The app's IP address"),
          v.metadata({ examples: ['192.168.1.1'] }),
        ),
      ),
      sessionId: v.optional(
        v.pipe(
          v.string(),
          v.description('An identifier for the current session'),
          v.metadata({ examples: ['b65e7b23-fec0-4814-a129-0e9861ef18fc'] }),
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.description('An identifier for the current user'),
          v.metadata({ examples: ['username@provider.com'] }),
        ),
      ),
    }),
    v.description('The Unleash context as modeled in client SDKs'),
  ),
  v.metadata({ ref: 'sdkContextSchema' }),
)

export type SdkContextSchema = v.InferOutput<typeof SdkContextSchemaSchema>

export const AdvancedPlaygroundRequestSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      environments: v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9~_.-]+$/), v.minCodePoints(1))),
          v.minLength(1),
        ),
        v.description('The environments to evaluate toggles in.'),
        v.metadata({ examples: [['development', 'production']] }),
      ),
      projects: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.array(v.string()),
              v.description('A list of projects to check for toggles in.'),
              v.metadata({ examples: [['my-project']] }),
            ),
            v.pipe(v.literal('*'), v.description('Check toggles in all projects.')),
          ]),
          v.description('A list of projects to check for toggles in.'),
        ),
      ),
      context: SdkContextSchemaSchema,
    }),
    v.description(
      'Data for the playground API to evaluate toggles in advanced mode with environment and context multi selection',
    ),
  ),
  v.metadata({ ref: 'advancedPlaygroundRequestSchema' }),
)

export type AdvancedPlaygroundRequestSchema = v.InferOutput<
  typeof AdvancedPlaygroundRequestSchemaSchema
>

export const AdvancedPlaygroundResponseSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      input: v.pipe(
        AdvancedPlaygroundRequestSchemaSchema,
        v.description('The given input used to evaluate the features.'),
      ),
      features: v.pipe(
        v.array(AdvancedPlaygroundFeatureSchemaSchema),
        v.description('The list of features that have been evaluated.'),
      ),
      warnings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              invalidContextProperties: v.pipe(
                v.array(v.string()),
                v.description(
                  'A list of top-level context properties that were provided as input that are not valid due to being the wrong type.',
                ),
              ),
            }),
          ),
          v.description('Warnings that occurred during evaluation.'),
        ),
      ),
    }),
    v.description('The state of all features given the provided input.'),
  ),
  v.metadata({ ref: 'advancedPlaygroundResponseSchema' }),
)

export type AdvancedPlaygroundResponseSchema = v.InferOutput<
  typeof AdvancedPlaygroundResponseSchemaSchema
>

export const ApiTokenSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      appName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The immutable appName of the explicitly associated Application, when configured.',
          ),
          v.metadata({ examples: ['checkout-service'] }),
        ),
      ),
      secret: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The token used for authentication.'),
          v.metadata({ examples: ['project:environment.xyzrandomstring'] }),
        ),
      ),
      tokenName: v.pipe(
        v.string(),
        v.description('A unique name for this particular token'),
        v.metadata({ examples: ['some-user'] }),
      ),
      type: v.pipe(
        v.picklist(['client', 'admin', 'frontend', 'backend']),
        v.description('The type of API token'),
        v.metadata({ examples: ['client'] }),
      ),
      environment: v.pipe(
        v.optional(v.string(), 'development'),
        v.description('The environment the token has access to.'),
        v.metadata({ examples: ['development'] }),
      ),
      project: v.optional(
        v.pipe(
          v.string(),
          v.description('The project this token belongs to.'),
          v.metadata({ examples: ['developerexperience'] }),
        ),
      ),
      projects: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of projects this token has access to. If the token has access to specific projects they will be listed here. If the token has access to all projects it will be represented as `[*]`',
        ),
        v.metadata({ examples: [['developerexperience', 'enterprisegrowth']] }),
      ),
      expiresAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            "The token's expiration date. NULL if the token doesn't have an expiration set.",
          ),
          v.metadata({ examples: ['2023-04-19T08:15:14.000Z'] }),
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the token was created.'),
        v.metadata({ examples: ['2023-04-19T08:15:14.000Z'] }),
      ),
      seenAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'When the token was last seen/used to authenticate with. NULL if the token has not yet been used for authentication.',
          ),
          v.metadata({ examples: ['2023-04-19T08:15:14.000Z'] }),
        ),
      ),
      alias: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            "Alias is no longer in active use and will often be NULL. It's kept around as a way of allowing old proxy tokens created with the old metadata format to keep working.",
          ),
          v.metadata({ examples: ['randomid-or-some-alias'] }),
        ),
      ),
      secure: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'True if using the new api token format. This means copy token will no longer work',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
    v.description(
      'An overview of an [Unleash API token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys).',
    ),
  ),
  v.metadata({ ref: 'apiTokenSchema' }),
)

export type ApiTokenSchema = v.InferOutput<typeof ApiTokenSchemaSchema>

export const ApiTokensSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      tokens: v.pipe(v.array(ApiTokenSchemaSchema), v.description('A list of Unleash API tokens.')),
    }),
    v.description(
      'An object with [Unleash API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys)',
    ),
  ),
  v.metadata({ ref: 'apiTokensSchema' }),
)

export type ApiTokensSchema = v.InferOutput<typeof ApiTokensSchemaSchema>

export const ApplicationCreatedSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      appName: v.pipe(
        v.string(),
        v.description('The name SDKs report and tokens link to.'),
        v.metadata({ examples: ['checkout-service'] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('What the application does.'),
        v.metadata({ examples: ['Payment and basket service'] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the application was created.'),
        v.metadata({ examples: ['2026-11-20T09:12:00.000Z'] }),
      ),
    }),
    v.description('An application that was created in Unleash.'),
  ),
  v.metadata({ ref: 'applicationCreatedSchema' }),
)

export type ApplicationCreatedSchema = v.InferOutput<typeof ApplicationCreatedSchemaSchema>

export const ApplicationEnvironmentInstancesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      instances: v.pipe(
        v.array(
          v.strictObject({
            instanceId: v.pipe(
              v.string(),
              v.description(
                'A unique identifier identifying the instance of the application running the SDK. Often changes based on execution environment. For instance: two pods in Kubernetes will have two different instanceIds',
              ),
              v.metadata({ examples: ['b77f3d13-5f48-4a7b-a3f4-a449b97ce43a'] }),
            ),
            sdkVersion: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
                ),
                v.metadata({ examples: ['unleash-client-java:7.0.0'] }),
              ),
            ),
            clientIp: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'An IP address identifying the instance of the application running the SDK',
                ),
                v.metadata({ examples: ['192.168.0.1'] }),
              ),
            ),
            lastSeen: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The last time the application environment instance was seen'),
                v.metadata({ examples: ['2023-04-19T08:15:14.000Z'] }),
              ),
            ),
          }),
        ),
        v.description('A list of instances'),
      ),
    }),
    v.description(
      'Data about an application environment instances that are connected to Unleash via an SDK.',
    ),
  ),
  v.metadata({ ref: 'applicationEnvironmentInstancesSchema' }),
)

export type ApplicationEnvironmentInstancesSchema = v.InferOutput<
  typeof ApplicationEnvironmentInstancesSchemaSchema
>

export const ApplicationEnvironmentIssuesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      missingFeatures: v.pipe(
        v.array(v.string()),
        v.description('The list of features that are missing in Unleash'),
        v.metadata({ examples: [['feature1', 'feature2']] }),
      ),
      outdatedSdks: v.pipe(
        v.array(v.string()),
        v.description('The list of used SDKs that are outdated'),
        v.metadata({ examples: [['unleash-client-node:5.4.0', 'unleash-client-node:5.3.0']] }),
      ),
    }),
    v.description('This list of issues that might be wrong with the application'),
  ),
  v.metadata({ ref: 'applicationEnvironmentIssuesSchema' }),
)

export type ApplicationEnvironmentIssuesSchema = v.InferOutput<
  typeof ApplicationEnvironmentIssuesSchemaSchema
>

export const ApplicationOverviewEnvironmentSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('Name of the application environment'),
        v.metadata({ examples: ['production'] }),
      ),
      instanceCount: v.pipe(
        v.number(),
        v.description('The number of instances of the application environment'),
        v.metadata({ examples: [5] }),
      ),
      sdks: v.pipe(
        v.array(v.string()),
        v.description('SDKs used in the application environment'),
        v.metadata({ examples: [['unleash-client-node:5.4.0', 'unleash-client-node:5.3.0']] }),
      ),
      frontendSdks: v.pipe(
        v.array(v.string()),
        v.description('Frontend SDKs used in the application environment'),
        v.metadata({ examples: [['unleash-client-js:3.7.5']] }),
      ),
      backendSdks: v.pipe(
        v.array(v.string()),
        v.description('Backend SDKs used in the application environment'),
        v.metadata({ examples: [['unleash-client-node:5.4.0']] }),
      ),
      lastSeen: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The last time the application environment was seen'),
        v.metadata({ examples: ['2023-04-19T08:15:14.000Z'] }),
      ),
      issues: v.pipe(
        ApplicationEnvironmentIssuesSchemaSchema,
        v.description('This list of issues that might be wrong with the application'),
      ),
    }),
    v.description('Data about an application environment'),
  ),
  v.metadata({ ref: 'applicationOverviewEnvironmentSchema' }),
)

export type ApplicationOverviewEnvironmentSchema = v.InferOutput<
  typeof ApplicationOverviewEnvironmentSchemaSchema
>

export const ApplicationOverviewIssuesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      missingStrategies: v.pipe(
        v.array(v.string()),
        v.description('The list of strategies that are missing from Unleash'),
        v.metadata({ examples: [['feature1', 'feature2']] }),
      ),
    }),
    v.description('This list of issues that might be wrong with the application'),
  ),
  v.metadata({ ref: 'applicationOverviewIssuesSchema' }),
)

export type ApplicationOverviewIssuesSchema = v.InferOutput<
  typeof ApplicationOverviewIssuesSchemaSchema
>

export const ApplicationOverviewSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      projects: v.pipe(
        v.array(v.string()),
        v.description('The list of projects the application has been using.'),
        v.metadata({ examples: [['default', 'payment']] }),
      ),
      featureCount: v.pipe(
        v.number(),
        v.description('The number of features the application has been using.'),
        v.metadata({ examples: [5] }),
      ),
      environments: v.pipe(
        v.array(ApplicationOverviewEnvironmentSchemaSchema),
        v.description('The list of environments the application has been using.'),
      ),
      issues: v.pipe(
        ApplicationOverviewIssuesSchemaSchema,
        v.description('This list of issues that might be wrong with the application'),
      ),
    }),
    v.description("Data about an application that's connected to Unleash via an SDK."),
  ),
  v.metadata({ ref: 'applicationOverviewSchema' }),
)

export type ApplicationOverviewSchema = v.InferOutput<typeof ApplicationOverviewSchemaSchema>

export const ApplicationUsageSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      project: v.pipe(
        v.string(),
        v.description('Name of the project'),
        v.metadata({ examples: ['main-project'] }),
      ),
      environments: v.pipe(
        v.array(v.string()),
        v.description('Which environments have been accessed in this project.'),
        v.metadata({ examples: [['development', 'production']] }),
      ),
    }),
    v.description('Data about an project that have been used by applications.'),
  ),
  v.metadata({ ref: 'applicationUsageSchema' }),
)

export type ApplicationUsageSchema = v.InferOutput<typeof ApplicationUsageSchemaSchema>

export const ApplicationSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      appName: v.pipe(
        v.string(),
        v.description('Name of the application'),
        v.metadata({ examples: ['accounting'] }),
      ),
      sdkVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Which SDK and version the application reporting uses. Typically represented as `<identifier>:<version>`',
          ),
          v.metadata({ examples: ['unleash-client-java:8.0.0'] }),
        ),
      ),
      strategies: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Which [strategies](https://docs.getunleash.io/concepts#activation-strategies) the application has loaded. Useful when trying to figure out if your [custom strategy](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) has been loaded in the SDK',
          ),
          v.metadata({ examples: [['standard', 'gradualRollout', 'mySpecialCustomStrategy']] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Extra information added about the application reporting the metrics. Only present if added via the Unleash Admin interface',
          ),
          v.metadata({ examples: ['Application for reporting page visits'] }),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A link to reference the application reporting the metrics. Could for instance be a GitHub link to the repository of the application',
          ),
          v.metadata({ examples: ['https://github.com/Unleash/unleash-proxy-client-js'] }),
        ),
      ),
      color: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The CSS color that is used to color the application's entry in the application list",
          ),
          v.metadata({ examples: ['red'] }),
        ),
      ),
      icon: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "An URL to an icon file to be used for the applications's entry in the application list",
          ),
          v.metadata({ examples: ['https://github.com/favicon.ico'] }),
        ),
      ),
      usage: v.optional(
        v.pipe(
          v.array(ApplicationUsageSchemaSchema),
          v.description('The list of projects the application has been using.'),
        ),
      ),
    }),
    v.description("Data about an application that's connected to Unleash via an SDK."),
  ),
  v.metadata({ ref: 'applicationSchema' }),
)

export type ApplicationSchema = v.InferOutput<typeof ApplicationSchemaSchema>

export const ApplicationsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      total: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of project applications.'),
        v.metadata({ examples: [50] }),
      ),
      applications: v.pipe(
        v.array(ApplicationSchemaSchema),
        v.description('The list of applications that have connected to this Unleash instance.'),
      ),
    }),
    v.description(
      'An object containing a list of applications that have connected to Unleash via an SDK.',
    ),
  ),
  v.metadata({ ref: 'applicationsSchema' }),
)

export type ApplicationsSchema = v.InferOutput<typeof ApplicationsSchemaSchema>

export const BatchFeaturesSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      features: v.pipe(
        v.array(v.string()),
        v.description('List of feature flag names'),
        v.metadata({ examples: [['my-feature-4', 'my-feature-5', 'my-feature-6']] }),
      ),
    }),
    v.description('A list of feature flag names for batch operations'),
  ),
  v.metadata({ ref: 'batchFeaturesSchema' }),
)

export type BatchFeaturesSchema = v.InferOutput<typeof BatchFeaturesSchemaSchema>

export const BatchStaleSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      features: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('A feature name'),
            v.metadata({ examples: ['my-feature-5'] }),
          ),
        ),
        v.description('A list of features to mark as (not) stale'),
        v.metadata({ examples: [['my-feature-1', 'my-feature-2', 'my-feature-3']] }),
      ),
      stale: v.pipe(
        v.boolean(),
        v.description(
          'Whether the list of features should be marked as stale or not stale. If `true`, the features will be marked as stale. If `false`, the features will be marked as not stale.',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description(
      'A list of features to operate on and whether they should be marked as stale or as not stale.',
    ),
  ),
  v.metadata({ ref: 'batchStaleSchema' }),
)

export type BatchStaleSchema = v.InferOutput<typeof BatchStaleSchemaSchema>

export const DateSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'An [RFC-3339](https://www.rfc-editor.org/rfc/rfc3339.html)-compliant timestamp.',
        ),
        v.metadata({ examples: ['2023-07-27T11:23:44Z'] }),
      ),
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('A [UNIX timestamp](https://en.wikipedia.org/wiki/Unix_time).'),
        v.metadata({ examples: [1690449593] }),
      ),
    ]),
    v.description(
      'A representation of a date. Either as a date-time string or as a UNIX timestamp.',
    ),
  ),
  v.metadata({ ref: 'dateSchema' }),
)

export type DateSchema = v.InferOutput<typeof DateSchemaSchema>

export const BulkRegistrationSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      connectVia: v.optional(
        v.pipe(
          v.array(v.object({ appName: v.string(), instanceId: v.string() })),
          v.description(
            'A list of applications this app registration has been registered through. If connected directly to Unleash, this is an empty list. \n This can be used in later visualizations to tell how many levels of proxy or Edge instances our SDKs have connected through',
          ),
          v.metadata({ examples: [[{ appName: 'unleash-edge', instanceId: 'edge-pod-bghzv5' }]] }),
        ),
      ),
      appName: v.pipe(
        v.string(),
        v.description('The name of the application that is evaluating toggles'),
        v.metadata({ examples: ['Ingress load balancer'] }),
      ),
      environment: v.pipe(
        v.string(),
        v.description('Which environment the application is running in'),
        v.metadata({ examples: ['development'] }),
      ),
      instanceId: v.pipe(
        v.string(),
        v.description(
          'A [(somewhat) unique identifier](https://docs.getunleash.io/sdks/node#advanced-usage) for the application',
        ),
        v.metadata({ examples: ['application-name-dacb1234'] }),
      ),
      interval: v.optional(
        v.pipe(
          v.number(),
          v.description('How often (in seconds) the application refreshes its features'),
          v.metadata({ examples: [10] }),
        ),
      ),
      started: v.optional(
        v.pipe(
          DateSchemaSchema,
          v.description('The application started at'),
          v.metadata({ examples: ['1952-03-11T12:00:00.000Z'] }),
        ),
      ),
      strategies: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'Enabled [strategies](https://docs.getunleash.io/concepts/activation-strategies) in the application',
          ),
          v.metadata({ examples: [['standard', 'gradualRollout']] }),
        ),
      ),
      projects: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('The list of projects used in the application'),
          v.metadata({ examples: [['projectA', 'projectB']] }),
        ),
      ),
      sdkVersion: v.optional(
        v.pipe(
          v.string(),
          v.description('The version the sdk is running. Typically <client>:<version>'),
          v.metadata({ examples: ['unleash-client-java:8.0.0'] }),
        ),
      ),
      sdkType: v.optional(
        v.pipe(
          v.nullable(v.picklist(['frontend', 'backend'])),
          v.description('The sdk type'),
          v.metadata({ examples: ['backend'] }),
        ),
      ),
      sdkFlavor: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider), forwarded by Edge so adoption of the integration can be tracked alongside sdkVersion.',
          ),
          v.metadata({ examples: ['unleash-openfeature-node-provider'] }),
        ),
      ),
      sdkFlavorVersion: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(32)),
          v.description('The version of the integration identified by sdkFlavor.'),
          v.metadata({ examples: ['1.0.1'] }),
        ),
      ),
    }),
    v.description(
      "An application registration. Defines the format POSTed by our backend SDKs when they're starting up",
    ),
  ),
  v.metadata({ ref: 'bulkRegistrationSchema' }),
)

export type BulkRegistrationSchema = v.InferOutput<typeof BulkRegistrationSchemaSchema>

export const ClientMetricsEnvSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      featureName: v.pipe(
        v.string(),
        v.description('Name of the feature checked by the SDK'),
        v.metadata({ examples: ['my.special.feature'] }),
      ),
      appName: v.pipe(
        v.string(),
        v.description('The name of the application the SDK is being used in'),
        v.metadata({ examples: ['accounting'] }),
      ),
      environment: v.pipe(
        v.string(),
        v.description('Which environment the SDK is being used in'),
        v.metadata({ examples: ['development'] }),
      ),
      timestamp: v.optional(
        v.pipe(
          DateSchemaSchema,
          v.description(
            'The start of the time window these metrics are valid for. The window is 1 hour wide',
          ),
          v.metadata({ examples: ['1926-05-08T12:00:00.000Z'] }),
        ),
      ),
      yes: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('How many times the toggle evaluated to true'),
          v.metadata({ examples: [974] }),
        ),
      ),
      no: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('How many times the toggle evaluated to false'),
          v.metadata({ examples: [50] }),
        ),
      ),
      variants: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('How many times each variant was returned'),
          v.metadata({ examples: [{ variantA: 15, variantB: 25, variantC: 5 }] }),
        ),
      ),
    }),
    v.description('Used for reporting feature evaluation results from SDKs'),
  ),
  v.metadata({ ref: 'clientMetricsEnvSchema' }),
)

export type ClientMetricsEnvSchema = v.InferOutput<typeof ClientMetricsEnvSchemaSchema>

export const ImpactMetricsSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of the impact metric'),
          v.metadata({ examples: ['my-counter'] }),
        ),
        help: v.pipe(
          v.string(),
          v.description('Human-readable description of what the metric measures'),
          v.metadata({ examples: ['Counts the number of operations'] }),
        ),
        type: v.pipe(
          v.picklist(['counter', 'gauge']),
          v.description('Type of the metric'),
          v.metadata({ examples: ['counter'] }),
        ),
        samples: v.pipe(
          v.array(
            v.pipe(
              v.object({
                value: v.pipe(
                  v.number(),
                  v.description('The value of the metric sample'),
                  v.metadata({ examples: [10] }),
                ),
                labels: v.optional(
                  v.pipe(
                    v.record(v.string(), v.union([v.string(), v.number()])),
                    v.description('Optional labels for the metric sample'),
                    v.metadata({
                      examples: [{ application: 'my-app', environment: 'production' }],
                    }),
                  ),
                ),
              }),
              v.description('A sample of a numeric metric with a value and optional labels'),
            ),
          ),
          v.description('Samples of the numeric metric'),
        ),
      }),
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of the impact metric'),
          v.metadata({ examples: ['my-histogram'] }),
        ),
        help: v.pipe(
          v.string(),
          v.description('Human-readable description of what the metric measures'),
          v.metadata({ examples: ['Measures request duration'] }),
        ),
        type: v.pipe(
          v.literal('histogram'),
          v.description('Type of the metric'),
          v.metadata({ examples: ['histogram'] }),
        ),
        samples: v.pipe(
          v.array(
            v.pipe(
              v.object({
                count: v.pipe(
                  v.number(),
                  v.description('Total count of observations'),
                  v.metadata({ examples: [100] }),
                ),
                sum: v.pipe(
                  v.number(),
                  v.description('Sum of all observed values'),
                  v.metadata({ examples: [1500] }),
                ),
                buckets: v.pipe(
                  v.array(
                    v.object({
                      le: v.pipe(
                        v.union([v.number(), v.literal('+Inf')]),
                        v.description('Upper bound of the bucket'),
                        v.metadata({ examples: [0.5] }),
                      ),
                      count: v.pipe(
                        v.number(),
                        v.description('Count of observations in this bucket'),
                        v.metadata({ examples: [30] }),
                      ),
                    }),
                  ),
                  v.description('Histogram buckets'),
                ),
                labels: v.optional(
                  v.pipe(
                    v.record(v.string(), v.union([v.string(), v.number()])),
                    v.description('Optional labels for the metric sample'),
                    v.metadata({
                      examples: [{ application: 'my-app', environment: 'production' }],
                    }),
                  ),
                ),
              }),
              v.description(
                'A sample of a histogram metric with count, sum, buckets and optional labels',
              ),
            ),
          ),
          v.description('Samples of the histogram metric'),
        ),
      }),
    ]),
    v.description('Used for reporting impact metrics from SDKs'),
  ),
  v.metadata({ ref: 'impactMetricsSchema' }),
)

export type ImpactMetricsSchema = v.InferOutput<typeof ImpactMetricsSchemaSchema>

export const BulkMetricsSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      applications: v.pipe(
        v.array(BulkRegistrationSchemaSchema),
        v.description('A list of applications registered by an Unleash SDK'),
      ),
      metrics: v.pipe(
        v.array(ClientMetricsEnvSchemaSchema),
        v.description(
          'a list of client usage metrics registered by downstream providers. (Typically Unleash Edge)',
        ),
      ),
      impactMetrics: v.optional(
        v.pipe(
          v.array(ImpactMetricsSchemaSchema),
          v.description(
            'a list of custom impact metrics registered by downstream providers. (Typically Unleash Edge)',
          ),
        ),
      ),
      seenTokens: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of API tokens observed by downstream providers. (Typically Unleash Edge)',
          ),
        ),
      ),
    }),
    v.description(
      'A batch of metrics accumulated by Edge (or other compatible applications). Includes both application registrations as well usage metrics from clients',
    ),
  ),
  v.metadata({ ref: 'bulkMetricsSchema' }),
)

export type BulkMetricsSchema = v.InferOutput<typeof BulkMetricsSchemaSchema>

export const BulkToggleFeaturesSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      features: v.pipe(
        v.array(v.pipe(v.string(), v.description('The feature name we want to toggle'))),
        v.description('The features that we want to bulk toggle'),
        v.metadata({ examples: [['feature-a', 'feature-b']] }),
      ),
    }),
    v.description('The feature list used for bulk toggle operations'),
  ),
  v.metadata({ ref: 'bulkToggleFeaturesSchema' }),
)

export type BulkToggleFeaturesSchema = v.InferOutput<typeof BulkToggleFeaturesSchemaSchema>

export const ChangePasswordSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      token: v.pipe(
        v.string(),
        v.description(
          'A reset token used to validate that the user is allowed to change the password.',
        ),
        v.metadata({ examples: ['$2a$15$QzeW/y5/MEppCWVEkoX5euejobYOLSd4We21LQjjKlWH9l2I3wCke'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description('The new password for the user'),
        v.metadata({ examples: ['correct horse battery staple'] }),
      ),
    }),
    v.description('Change password as long as the token is a valid token'),
  ),
  v.metadata({ ref: 'changePasswordSchema' }),
)

export type ChangePasswordSchema = v.InferOutput<typeof ChangePasswordSchemaSchema>

export const ClientApplicationSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      appName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'An identifier for the app that uses the sdk, should be static across SDK restarts',
        ),
        v.metadata({ examples: ['example-app'] }),
      ),
      instanceId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A unique identifier identifying the instance of the application running the SDK. Often changes based on execution environment. For instance: two pods in Kubernetes will have two different instanceIds',
          ),
          v.metadata({ examples: ['b77f3d13-5f48-4a7b-a3f4-a449b97ce43a'] }),
        ),
      ),
      sdkVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
          ),
          v.metadata({ examples: ['unleash-client-java:7.0.0'] }),
        ),
      ),
      platformName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The platform the application is running on. For languages that compile to binaries, this can be omitted',
          ),
          v.metadata({ examples: ['.NET Core'] }),
        ),
      ),
      platformVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The version of the platform the application is running on. Languages that compile to binaries, this is expected to be the compiler version used to assemble the binary.',
          ),
          v.metadata({ examples: ['3.1'] }),
        ),
      ),
      yggdrasilVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The semantic version of the Yggdrasil engine used by the client. If the client is using a native engine this can be omitted.',
          ),
          v.metadata({ examples: ['1.0.0'] }),
        ),
      ),
      specVersion: v.optional(
        v.pipe(
          v.string(),
          v.description('The version of the Unleash client specification the client supports'),
          v.metadata({ examples: ['3.0.0'] }),
        ),
      ),
      sdkFlavor: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider). Sent so adoption of the integration can be tracked alongside sdkVersion.',
          ),
          v.metadata({ examples: ['unleash-openfeature-node-provider'] }),
        ),
      ),
      sdkFlavorVersion: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(32)),
          v.description(
            'The version of the integration identified by sdk flavor, that has been built on top of an Unleash SDK',
          ),
          v.metadata({ examples: ['1.0.1'] }),
        ),
      ),
      interval: v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('How often (in seconds) does the client refresh its toggles'),
        v.metadata({ examples: [10] }),
      ),
      started: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.number(),
        ]),
        v.description('Either an RFC-3339 timestamp or a unix timestamp in seconds'),
        v.metadata({ examples: ['2023-06-13T16:35:00.000Z'] }),
      ),
      strategies: v.pipe(
        v.array(v.string()),
        v.description('Which strategies the SDKs runtime knows about'),
        v.metadata({ examples: [['default', 'gradualRollout', 'remoteAddress']] }),
      ),
    }),
    v.description('A client application is an instance of one of our SDKs'),
  ),
  v.metadata({ ref: 'clientApplicationSchema' }),
)

export type ClientApplicationSchema = v.InferOutput<typeof ClientApplicationSchemaSchema>

export const StrategyVariantSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('The variant name. Must be unique for this feature flag'),
        v.metadata({ examples: ['blue_group'] }),
      ),
      weight: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
        v.description(
          'The weight is the likelihood of any one user getting this variant. It is an integer between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
        ),
      ),
      weightType: v.pipe(
        v.picklist(['variable', 'fix']),
        v.description(
          'Set to `fix` if this variant must have exactly the weight allocated to it. If the type is `variable`, the weight will adjust so that the total weight of all variants adds up to 1000. Refer to the [variant weight documentation](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight).',
        ),
        v.metadata({ examples: ['fix'] }),
      ),
      stickiness: v.pipe(
        v.string(),
        v.description(
          'The [stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) to use for distribution of this variant. Stickiness is how Unleash guarantees that the same user gets the same variant every time',
        ),
        v.metadata({ examples: ['custom.context.field'] }),
      ),
      payload: v.optional(
        v.pipe(
          v.object({
            type: v.pipe(
              v.picklist(['json', 'csv', 'string', 'number']),
              v.description(
                'The type of the value. Commonly used types are string, number, json and csv.',
              ),
            ),
            value: v.pipe(v.string(), v.description('The actual value of payload')),
          }),
          v.description('Extra data configured for this variant'),
          v.metadata({ examples: [{ type: 'json', value: '{"color": "red"}' }] }),
        ),
      ),
    }),
    v.description(
      'Strategy variants allow you to attach any data to strategies instead of only returning `true`/`false`. Strategy variants take precedence over environment-level variants.',
    ),
  ),
  v.metadata({ ref: 'strategyVariantSchema' }),
)

export type StrategyVariantSchema = v.InferOutput<typeof StrategyVariantSchemaSchema>

export const FeatureStrategySchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('A uuid for the feature strategy'),
          v.metadata({ examples: ['6b5157cb-343a-41e7-bfa3-7b4ec3044840'] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name or type of strategy'),
        v.metadata({ examples: ['flexibleRollout'] }),
      ),
      title: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A descriptive title for the strategy'),
          v.metadata({ examples: ['Gradual Rollout 25-Prod'] }),
        ),
      ),
      disabled: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      featureName: v.optional(
        v.pipe(
          v.string(),
          v.description('The name or feature the strategy is attached to'),
          v.metadata({ examples: ['myAwesomeFeature'] }),
        ),
      ),
      sortOrder: v.optional(
        v.pipe(
          v.number(),
          v.description('The order of the strategy in the list'),
          v.metadata({ examples: [9999] }),
        ),
      ),
      segments: v.optional(
        v.pipe(
          v.array(v.number()),
          v.description('A list of segment ids attached to the strategy'),
          v.metadata({ examples: [[1, 2]] }),
        ),
      ),
      constraints: v.optional(
        v.pipe(
          v.array(ConstraintSchemaSchema),
          v.description(
            'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
          ),
        ),
      ),
      variants: v.optional(
        v.pipe(v.array(StrategyVariantSchemaSchema), v.description('Strategy level variants')),
      ),
      parameters: v.optional(ParametersSchemaSchema),
    }),
    v.description('A single activation strategy configuration schema for a feature'),
  ),
  v.metadata({ ref: 'featureStrategySchema' }),
)

export type FeatureStrategySchema = v.InferOutput<typeof FeatureStrategySchemaSchema>

export const DependentFeatureSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      feature: v.pipe(
        v.string(),
        v.description('The name of the feature we depend on.'),
        v.metadata({ examples: ['parent_feature'] }),
      ),
      enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the parent feature should be enabled. When `false` variants are ignored. `true` by default.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      variants: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The list of variants the parent feature should resolve to. Leave empty when you only want to check the `enabled` status.',
          ),
          v.metadata({ examples: [['variantA', 'variantB']] }),
        ),
      ),
    }),
    v.description('Feature dependency on a parent feature in read model'),
  ),
  v.metadata({ ref: 'dependentFeatureSchema' }),
)

export type DependentFeatureSchema = v.InferOutput<typeof DependentFeatureSchemaSchema>

export const ClientFeatureSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('The unique name of a feature flag. Is validated to be URL safe on creation'),
        v.metadata({ examples: ['new.payment.flow.stripe'] }),
      ),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'What kind of feature flag is this. Refer to the documentation on [feature flag types](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types) for more information',
          ),
          v.metadata({ examples: ['release'] }),
        ),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether the feature flag is enabled for the current API key or not. This is ANDed with the evaluation results of the strategies list, so if this is false, the evaluation result will always be false',
        ),
        v.metadata({ examples: [true] }),
      ),
      impressionData: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Set to true if SDKs should trigger [impression events](https://docs.getunleash.io/concepts/impression-data) when this flag is evaluated',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      project: v.optional(
        v.pipe(
          v.string(),
          v.description('Which project this feature flag belongs to'),
          v.metadata({ examples: ['new.payment.flow'] }),
        ),
      ),
      strategies: v.optional(
        v.pipe(
          v.array(FeatureStrategySchemaSchema),
          v.description(
            'Evaluation strategies for this flag. Each entry in this list will be evaluated and ORed together',
          ),
        ),
      ),
      variants: v.optional(
        v.pipe(
          v.nullable(v.array(VariantSchemaSchema)),
          v.description(
            '[Variants](https://docs.getunleash.io/concepts/feature-flag-variants#what-are-variants) configured for this flag',
          ),
        ),
      ),
      dependencies: v.optional(
        v.pipe(
          v.array(DependentFeatureSchemaSchema),
          v.description('Feature dependencies for this flag'),
        ),
      ),
    }),
    v.description('Feature flag configuration used by SDKs to evaluate state of a flag'),
  ),
  v.metadata({ ref: 'clientFeatureSchema' }),
)

export type ClientFeatureSchema = v.InferOutput<typeof ClientFeatureSchemaSchema>

export const ClientSegmentSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(v.number(), v.description("The segment's id.")),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the segment.'),
          v.metadata({ examples: ['segment A'] }),
        ),
      ),
      constraints: v.pipe(
        v.array(ConstraintSchemaSchema),
        v.description('List of constraints that determine which users are part of the segment'),
      ),
    }),
    v.description('Represents a client API segment of users defined by a set of constraints.'),
  ),
  v.metadata({ ref: 'clientSegmentSchema' }),
)

export type ClientSegmentSchema = v.InferOutput<typeof ClientSegmentSchemaSchema>

export const ClientFeaturesDeltaSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      events: v.pipe(
        v.array(
          v.union([
            v.object({
              eventId: v.number(),
              type: v.literal('feature-updated'),
              feature: ClientFeatureSchemaSchema,
            }),
            v.object({
              eventId: v.number(),
              type: v.literal('feature-removed'),
              featureName: v.string(),
              project: v.string(),
            }),
            v.object({
              eventId: v.number(),
              type: v.literal('segment-updated'),
              segment: ClientSegmentSchemaSchema,
            }),
            v.object({
              eventId: v.number(),
              type: v.literal('segment-removed'),
              segmentId: v.number(),
            }),
            v.object({
              eventId: v.number(),
              type: v.literal('hydration'),
              features: v.array(ClientFeatureSchemaSchema),
              segments: v.array(ClientSegmentSchemaSchema),
            }),
          ]),
        ),
        v.description('A list of delta events.'),
      ),
    }),
    v.description('Schema for delta updates of feature configurations.'),
  ),
  v.metadata({ ref: 'clientFeaturesDeltaSchema' }),
)

export type ClientFeaturesDeltaSchema = v.InferOutput<typeof ClientFeaturesDeltaSchemaSchema>

export const ClientFeaturesQuerySchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        tag: v.pipe(
          v.array(v.array(v.string())),
          v.description('Features tagged with one of these tags are included'),
          v.metadata({ examples: [[['simple:payment', 'simple:stripejourney']]] }),
        ),
        project: v.pipe(
          v.array(v.string()),
          v.description(
            'Features that are part of these projects are included in this response. This is now handled by API tokens and was marked as deprecated in v5',
          ),
          v.metadata({ examples: [['new.payment.flow']], deprecated: true }),
        ),
        namePrefix: v.pipe(
          v.string(),
          v.description(
            'Features are filtered to only include features whose name starts with this prefix',
          ),
          v.metadata({ examples: ['payment'] }),
        ),
        environment: v.pipe(
          v.string(),
          v.description(
            'Strategies for the feature flag configured for this environment are included. This is now handled by API tokens and was marked as deprecated in v5',
          ),
          v.metadata({ deprecated: true }),
        ),
        inlineSegmentConstraints: v.pipe(
          v.boolean(),
          v.description(
            'Set to true if requesting client does not support Unleash-Client-Specification 4.2.2 or newer. Modern SDKs will have this set to false, since they will be able to merge constraints and segments themselves',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    v.description('Query parameters active for a client features request'),
  ),
  v.metadata({ ref: 'clientFeaturesQuerySchema' }),
)

export type ClientFeaturesQuerySchema = v.InferOutput<typeof ClientFeaturesQuerySchemaSchema>

export const ClientFeaturesSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      version: v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description(
          'A version number for the format used in the response. Most Unleash instances now return version 2, which includes segments as a separate array',
        ),
        v.metadata({ examples: [2] }),
      ),
      features: v.pipe(
        v.array(ClientFeatureSchemaSchema),
        v.description('A list of feature flags with their configuration'),
      ),
      segments: v.optional(
        v.pipe(
          v.array(ClientSegmentSchemaSchema),
          v.description(
            'A list of [Segments](https://docs.getunleash.io/concepts/segments) configured for this Unleash instance',
          ),
        ),
      ),
      query: v.optional(
        v.pipe(
          ClientFeaturesQuerySchemaSchema,
          v.description(
            'A summary of filters and parameters sent to the endpoint. Used by the server to build the features and segments response',
          ),
        ),
      ),
    }),
    v.description('Configuration data for backend SDKs for evaluating feature flags.'),
  ),
  v.metadata({ ref: 'clientFeaturesSchema' }),
)

export type ClientFeaturesSchema = v.InferOutput<typeof ClientFeaturesSchemaSchema>

export const ClientMetricsSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      appName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('The name of the application that is evaluating toggles'),
        v.metadata({ examples: ['insurance-selector'] }),
      ),
      instanceId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A [(somewhat) unique identifier](https://docs.getunleash.io/sdks/node#advanced-usage) for the application',
          ),
          v.metadata({ examples: ['application-name-dacb1234'] }),
        ),
      ),
      sdkVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
          ),
          v.metadata({ examples: ['unleash-client-java:7.0.0'] }),
        ),
      ),
      platformName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The platform the application is running on. For languages that compile to binaries, this can be omitted',
          ),
          v.metadata({ examples: ['.NET Core'] }),
        ),
      ),
      platformVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The version of the platform the application is running on. Languages that compile to binaries, this is expected to be the compiler version used to assemble the binary.',
          ),
          v.metadata({ examples: ['3.1'] }),
        ),
      ),
      yggdrasilVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The semantic version of the Yggdrasil engine used by the client. If the client is using a native engine this can be omitted.',
          ),
          v.metadata({ examples: ['1.0.0'] }),
        ),
      ),
      specVersion: v.optional(
        v.pipe(
          v.string(),
          v.description('The version of the Unleash client specification the client supports'),
          v.metadata({ examples: ['3.0.0'] }),
        ),
      ),
      sdkFlavor: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description(
            'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider). Sent so adoption of the integration can be tracked alongside sdkVersion.',
          ),
          v.metadata({ examples: ['unleash-openfeature-node-provider'] }),
        ),
      ),
      sdkFlavorVersion: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(32)),
          v.description(
            'The version of the integration identified by sdk flavor, that has been built on top of an Unleash SDK',
          ),
          v.metadata({ examples: ['1.0.1'] }),
        ),
      ),
      bucket: v.optional(
        v.pipe(
          v.nullable(
            v.object({
              start: v.pipe(
                DateSchemaSchema,
                v.description(
                  'The start of the time window these metrics are valid for. The window is usually 1 hour wide',
                ),
                v.metadata({ examples: ['1926-05-08T12:00:00.000Z'] }),
              ),
              stop: v.pipe(
                DateSchemaSchema,
                v.description(
                  'The end of the time window these metrics are valid for. The window is 1 hour wide',
                ),
                v.metadata({ examples: ['1926-05-08T13:00:00.000Z'] }),
              ),
              toggles: v.pipe(
                v.record(
                  v.string(),
                  v.partial(
                    v.object({
                      yes: v.pipe(
                        v.pipe(v.number(), v.minValue(0)),
                        v.description('How many times the toggle evaluated to true'),
                        v.metadata({ examples: [974] }),
                      ),
                      no: v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0)),
                        v.description('How many times the toggle evaluated to false'),
                        v.metadata({ examples: [50] }),
                      ),
                      variants: v.pipe(
                        v.nullable(
                          v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))),
                        ),
                        v.description(
                          'An object describing how many times each variant was returned. Variant names are used as properties, and the number of times they were exposed is the corresponding value (i.e. `{ [variantName]: number }`).',
                        ),
                        v.metadata({ examples: [{ variantA: 15, variantB: 25, variantC: 5 }] }),
                      ),
                    }),
                  ),
                ),
                v.description('an object containing feature names with yes/no plus variant usage'),
                v.metadata({
                  examples: [
                    {
                      myCoolToggle: { yes: 25, no: 42, variants: { blue: 6, green: 15, red: 46 } },
                      myOtherToggle: { yes: 0, no: 100 },
                    },
                  ],
                }),
              ),
            }),
          ),
          v.description(
            'Holds all metrics gathered over a window of time. Typically 1 hour wide. May be omitted or null when the request only carries impact metrics.',
          ),
        ),
      ),
    }),
    v.description('Client usage metrics, accumulated in buckets of hour by hour by default'),
  ),
  v.metadata({ ref: 'clientMetricsSchema' }),
)

export type ClientMetricsSchema = v.InferOutput<typeof ClientMetricsSchemaSchema>

export const CloneFeatureSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the new feature'),
        v.metadata({ examples: ['new-feature'] }),
      ),
      replaceGroupId: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether to use the new feature name as its group ID or not. Group ID is used for calculating [stickiness](https://docs.getunleash.io/concepts/stickiness#calculation). Defaults to true.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
    v.description('Copy of a feature with a new name'),
  ),
  v.metadata({ ref: 'cloneFeatureSchema' }),
)

export type CloneFeatureSchema = v.InferOutput<typeof CloneFeatureSchemaSchema>

export const LegalValueSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      value: v.pipe(
        v.string(),
        v.description('The valid value'),
        v.metadata({ examples: ['#c154c1'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Describes this specific legal value'),
          v.metadata({ examples: ['Deep fuchsia'] }),
        ),
      ),
    }),
    v.description(
      'Describes a legal value. Typically used to limit possible values for contextFields or strategy properties',
    ),
  ),
  v.metadata({ ref: 'legalValueSchema' }),
)

export type LegalValueSchema = v.InferOutput<typeof LegalValueSchemaSchema>

export const ContextFieldSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('The name of the context field'),
        v.metadata({ examples: ['userId'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The description of the context field.'),
          v.metadata({ examples: ['Used to uniquely identify users'] }),
        ),
      ),
      stickiness: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Does this context field support being used for [stickiness](https://docs.getunleash.io/concepts/stickiness) calculations',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      sortOrder: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Used when sorting a list of context fields. Is also used as a tiebreaker if a list of context fields is sorted alphabetically.',
          ),
          v.metadata({ examples: [900] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When this context field was created'),
          v.metadata({ examples: ['2023-06-29T10:19:00.000Z'] }),
        ),
      ),
      usedInFeatures: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('Number of projects where this context field is used in'),
          v.metadata({ examples: [3] }),
        ),
      ),
      usedInProjects: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('Number of projects where this context field is used in'),
          v.metadata({ examples: [2] }),
        ),
      ),
      legalValues: v.optional(
        v.pipe(
          v.array(LegalValueSchemaSchema),
          v.description(
            'Allowed values for this context field schema. Can be used to narrow down accepted input',
          ),
        ),
      ),
      project: v.optional(
        v.pipe(
          v.string(),
          v.description('The project this context field belongs to (if it is project-specific)'),
          v.metadata({ examples: ['my-project'] }),
        ),
      ),
    }),
    v.description(
      'A representation of a [context field](https://docs.getunleash.io/concepts/unleash-context).',
    ),
  ),
  v.metadata({ ref: 'contextFieldSchema' }),
)

export type ContextFieldSchema = v.InferOutput<typeof ContextFieldSchemaSchema>

export const ContextFieldStrategiesSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      strategies: v.pipe(
        v.array(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the strategy.'),
              v.metadata({ examples: ['433ae8d9-dd69-4ad0-bc46-414aedbe9c55'] }),
            ),
            featureName: v.pipe(
              v.string(),
              v.description('The name of the feature that contains this strategy.'),
              v.metadata({ examples: ['best-feature'] }),
            ),
            projectId: v.pipe(
              v.string(),
              v.description('The ID of the project that contains this feature.'),
            ),
            environment: v.pipe(
              v.string(),
              v.description('The ID of the environment where this strategy is in.'),
            ),
            strategyName: v.pipe(v.string(), v.description('The name of the strategy.')),
          }),
        ),
        v.description('List of strategies using the context field'),
      ),
    }),
    v.description('A wrapper object containing all strategies that use a specific context field'),
  ),
  v.metadata({ ref: 'contextFieldStrategiesSchema' }),
)

export type ContextFieldStrategiesSchema = v.InferOutput<typeof ContextFieldStrategiesSchemaSchema>

export const ContextFieldsSchemaSchema = v.pipe(
  v.pipe(v.array(ContextFieldSchemaSchema), v.description('A list of context fields')),
  v.metadata({ ref: 'contextFieldsSchema' }),
)

export type ContextFieldsSchema = v.InferOutput<typeof ContextFieldsSchemaSchema>

export const CreateApiTokenSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({
        expiresAt: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time when this token should expire.'),
            v.metadata({ examples: ['2023-07-04T11:26:24+02:00'] }),
          ),
        ),
        type: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([Cc][Ll][Ii][Ee][Nn][Tt]|[Bb][Aa][Cc][Kk][Ee][Nn][Dd]|[Ff][Rr][Oo][Nn][Tt][Ee][Nn][Dd])$/,
            ),
          ),
          v.description(
            'A client or frontend token. Must be one of the strings "client" (deprecated), "backend" (preferred over "client") or "frontend" (not case sensitive).',
          ),
          v.metadata({ examples: ['frontend'] }),
        ),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The environment that the token should be valid for. Defaults to "default"',
            ),
            v.metadata({ examples: ['development'] }),
          ),
        ),
        project: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The project that the token should be valid for. Defaults to "*" meaning every project. This property is mutually incompatible with the `projects` property. If you specify one, you cannot specify the other.',
            ),
            v.metadata({ examples: ['project-851'] }),
          ),
        ),
        projects: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of projects that the token should be valid for. This property is mutually incompatible with the `project` property. If you specify one, you cannot specify the other.',
            ),
            v.metadata({ examples: [['project-851', 'project-852']] }),
          ),
        ),
        tokenName: v.pipe(
          v.string(),
          v.description('The name of the token.'),
          v.metadata({ examples: ['token-64522'] }),
        ),
        appName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.metadata({ examples: ['checkout-service'] }),
          ),
        ),
      }),
    ]),
    v.description(
      'The data required to create an [Unleash API token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys).',
    ),
  ),
  v.metadata({ ref: 'createApiTokenSchema' }),
)

export type CreateApiTokenSchema = v.InferOutput<typeof CreateApiTokenSchemaSchema>

export const CreateApplicationRequestSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      appName: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9][A-Za-z0-9._~-]*$/), v.maxCodePoints(255)),
        v.description(
          'The name SDKs report and tokens link to. It can never change. Letters, digits, `.`, `_`, `~` and `-`, starting with a letter or digit.',
        ),
        v.metadata({ examples: ['checkout-service'] }),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('What the application does.'),
          v.metadata({ examples: ['Payment and basket service'] }),
        ),
      ),
    }),
    v.description('An application to create before any SDK reports it.'),
  ),
  v.metadata({ ref: 'createApplicationRequestSchema' }),
)

export type CreateApplicationRequestSchema = v.InferOutput<
  typeof CreateApplicationRequestSchemaSchema
>

export const CreateApplicationSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        strategies: v.pipe(
          v.array(v.string()),
          v.description(
            'Which [strategies](https://docs.getunleash.io/concepts#activation-strategies) the application has loaded. Useful when trying to figure out if your [custom strategy](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) has been loaded in the SDK',
          ),
          v.metadata({ examples: [['standard', 'gradualRollout', 'mySpecialCustomStrategy']] }),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'A link to reference the application reporting the metrics. Could for instance be a GitHub link to the repository of the application',
          ),
          v.metadata({ examples: ['https://github.com/Unleash/unleash-proxy-client-js'] }),
        ),
        color: v.pipe(
          v.string(),
          v.description(
            "Css color to be used to color the application's entry in the application list",
          ),
          v.metadata({ examples: ['red'] }),
        ),
        icon: v.pipe(
          v.string(),
          v.description(
            "An URL to an icon file to be used for the applications's entry in the application list",
          ),
          v.metadata({ examples: ['https://github.com/favicon.ico'] }),
        ),
      }),
    ),
    v.description('Reported application information from Unleash SDKs'),
  ),
  v.metadata({ ref: 'createApplicationSchema' }),
)

export type CreateApplicationSchema = v.InferOutput<typeof CreateApplicationSchemaSchema>

export const CreateContextFieldSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A description of the context field'),
          v.metadata({ examples: ["The user's subscription tier"] }),
        ),
      ),
      stickiness: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      sortOrder: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'How this context field should be sorted if no other sort order is selected',
          ),
          v.metadata({ examples: [2] }),
        ),
      ),
      legalValues: v.optional(
        v.pipe(
          v.array(LegalValueSchemaSchema),
          v.description('A list of allowed values for this context field'),
          v.metadata({
            examples: [[{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }]],
          }),
        ),
      ),
      project: v.optional(
        v.pipe(
          v.string(),
          v.description('The project this context field belongs to (if it is project-specific)'),
          v.metadata({ examples: ['my-project'] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the context field.'),
        v.metadata({ examples: ['subscriptionTier'] }),
      ),
    }),
    v.description('Data used to create a context field configuration.'),
  ),
  v.metadata({ ref: 'createContextFieldSchema' }),
)

export type CreateContextFieldSchema = v.InferOutput<typeof CreateContextFieldSchemaSchema>

export const CreateDependentFeatureSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      feature: v.pipe(
        v.string(),
        v.description('The name of the feature we depend on.'),
        v.metadata({ examples: ['parent_feature'] }),
      ),
      enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the parent feature should be enabled. When `false` variants are ignored. `true` by default.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      variants: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'The list of variants the parent feature should resolve to. Leave empty when you only want to check the `enabled` status.',
          ),
          v.metadata({ examples: [['variantA', 'variantB']] }),
        ),
      ),
    }),
    v.description('Feature dependency on a parent feature in write model'),
  ),
  v.metadata({ ref: 'createDependentFeatureSchema' }),
)

export type CreateDependentFeatureSchema = v.InferOutput<typeof CreateDependentFeatureSchemaSchema>

export const CreateFeatureNamingPatternSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      pattern: v.pipe(
        v.nullable(v.string()),
        v.description(
          'A JavaScript regular expression pattern, without the start and end delimiters. Optional flags are not allowed.',
        ),
        v.metadata({ examples: ['^[A-Za-z]+\\.[A-Za-z]+\\.[A-Za-z0-9-]+$'] }),
      ),
      example: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'An example of a feature name that matches the pattern. Must itself match the pattern supplied.',
          ),
          v.metadata({ examples: ['dx.feature.1-135'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'A description of the pattern in a human-readable format. Will be shown to users when they create a new feature flag.',
          ),
          v.metadata({
            examples: [
              '<project>.<featureName>.<ticket>\n\nThe flag name should contain the project name, the feature name, and the ticket number, each separated by a dot.',
            ],
          }),
        ),
      ),
    }),
    v.description('Create a feature naming pattern'),
  ),
  v.metadata({ ref: 'createFeatureNamingPatternSchema' }),
)

export type CreateFeatureNamingPatternSchema = v.InferOutput<
  typeof CreateFeatureNamingPatternSchemaSchema
>

export const TagSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      value: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
        v.description('The value of the tag.'),
        v.metadata({ examples: ['a-tag-value'] }),
      ),
      type: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
        v.description(
          'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
        ),
        v.metadata({ examples: ['simple'] }),
      ),
      color: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
          v.description('The hexadecimal color code for the tag type.'),
          v.metadata({ examples: ['#FFFFFF'] }),
        ),
      ),
    }),
    v.description(
      'Representation of a [tag](https://docs.getunleash.io/concepts/feature-flags#tags)',
    ),
  ),
  v.metadata({ ref: 'tagSchema' }),
)

export type TagSchema = v.InferOutput<typeof TagSchemaSchema>

export const CreateFeatureSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Unique feature name'),
        v.metadata({ examples: ['disable-comments'] }),
      ),
      type: v.optional(
        v.pipe(
          v.picklist([
            'experiment',
            'kill-switch',
            'release',
            'operational',
            'permission',
            'sunset',
          ]),
          v.description(
            "The feature flag's [type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types). One of experiment, kill-switch, release, operational, permission, or sunset",
          ),
          v.metadata({ examples: ['release'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Detailed description of the feature'),
          v.metadata({
            examples: ['Controls disabling of the comments section in case of an incident'],
          }),
        ),
      ),
      impressionData: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      tags: v.optional(
        v.pipe(v.array(TagSchemaSchema), v.description('Tags to add to the feature.')),
      ),
    }),
    v.description('Data used to create a new feature flag.'),
  ),
  v.metadata({ ref: 'createFeatureSchema' }),
)

export type CreateFeatureSchema = v.InferOutput<typeof CreateFeatureSchemaSchema>

export const CreateStrategyVariantSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The variant name. Must be unique for this feature flag'),
        v.metadata({ examples: ['blue_group'] }),
      ),
      weight: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
        v.description(
          'The weight is the likelihood of any one user getting this variant. It is an integer between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
        ),
      ),
      weightType: v.pipe(
        v.picklist(['variable', 'fix']),
        v.description(
          'Set to `fix` if this variant must have exactly the weight allocated to it. If the type is `variable`, the weight will adjust so that the total weight of all variants adds up to 1000. Refer to the [variant weight documentation](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight).',
        ),
        v.metadata({ examples: ['fix'] }),
      ),
      stickiness: v.pipe(
        v.string(),
        v.description(
          'The [stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) to use for distribution of this variant. Stickiness is how Unleash guarantees that the same user gets the same variant every time',
        ),
        v.metadata({ examples: ['custom.context.field'] }),
      ),
      payload: v.optional(
        v.pipe(
          v.object({
            type: v.pipe(
              v.picklist(['json', 'csv', 'string', 'number']),
              v.description(
                'The type of the value. Commonly used types are string, number, json and csv.',
              ),
            ),
            value: v.pipe(v.string(), v.description('The actual value of payload')),
          }),
          v.description('Extra data configured for this variant'),
          v.metadata({ examples: [{ type: 'json', value: '{"color": "red"}' }] }),
        ),
      ),
    }),
    v.description(
      'Strategy variants allow you to attach any data to strategies instead of only returning `true`/`false`. Strategy variants take precedence over environment-level variants.',
    ),
  ),
  v.metadata({ ref: 'createStrategyVariantSchema' }),
)

export type CreateStrategyVariantSchema = v.InferOutput<typeof CreateStrategyVariantSchemaSchema>

export const CreateFeatureStrategySchemaSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the strategy type'),
        v.metadata({ examples: ['flexibleRollout'] }),
      ),
      title: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A descriptive title for the strategy'),
          v.metadata({ examples: ['Gradual Rollout 25-Prod'] }),
        ),
      ),
      disabled: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      sortOrder: v.optional(
        v.pipe(
          v.number(),
          v.description('The order of the strategy in the list'),
          v.metadata({ examples: [9999] }),
        ),
      ),
      constraints: v.optional(
        v.pipe(
          v.array(ConstraintSchemaSchema),
          v.description(
            'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
          ),
          v.metadata({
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
      ),
      variants: v.optional(
        v.pipe(
          v.array(CreateStrategyVariantSchemaSchema),
          v.description('Strategy level variants'),
        ),
      ),
      parameters: v.optional(
        v.pipe(
          ParametersSchemaSchema,
          v.description('An object containing the parameters for the strategy'),
          v.metadata({
            examples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
          }),
        ),
      ),
      segments: v.optional(
        v.pipe(
          v.array(v.number()),
          v.description('Ids of segments to use for this strategy'),
          v.metadata({ examples: [[1, 2]] }),
        ),
      ),
    }),
    v.description('Create a strategy configuration in a feature'),
  ),
  v.metadata({ ref: 'createFeatureStrategySchema' }),
)

export type CreateFeatureStrategySchema = v.InferOutput<typeof CreateFeatureStrategySchemaSchema>

export const CreateGroupSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the group'),
        v.metadata({ examples: ['DX team'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A custom description of the group'),
          v.metadata({ examples: ['Current members of the DX squad'] }),
        ),
      ),
      mappingsSSO: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of SSO groups that should map to this Unleash group'),
          v.metadata({ examples: [['SSOGroup1', 'SSOGroup2']] }),
        ),
      ),
      rootRole: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description(
            'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      users: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.object({
                user: v.pipe(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(0)),
                      v.description('The user id'),
                      v.metadata({ examples: [123] }),
                    ),
                  }),
                  v.description('A minimal user object'),
                ),
              }),
              v.description('A minimal user object'),
            ),
          ),
          v.description('A list of users belonging to this group'),
        ),
      ),
    }),
    v.description('A detailed information about a user group'),
  ),
  v.metadata({ ref: 'createGroupSchema' }),
)

export type CreateGroupSchema = v.InferOutput<typeof CreateGroupSchemaSchema>

export const CreateInvitedUserSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      username: v.optional(
        v.pipe(
          v.string(),
          v.description("The user's username. Must be unique if provided."),
          v.metadata({ examples: ['Hunter'] }),
        ),
      ),
      email: v.pipe(
        v.string(),
        v.description("The invited user's email address"),
        v.metadata({ examples: ['hunter@example.com'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("The user's name"),
        v.metadata({ examples: ['Hunter Burgan'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description("The user's password"),
        v.metadata({ examples: ['hunter2'] }),
      ),
    }),
    v.description('Data used to create a user that has been invited to Unleash.'),
  ),
  v.metadata({ ref: 'createInvitedUserSchema' }),
)

export type CreateInvitedUserSchema = v.InferOutput<typeof CreateInvitedUserSchemaSchema>

export const CreatePatSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.pipe(
        v.string(),
        v.description("The PAT's description."),
        v.metadata({ examples: ['user:xyzrandomstring'] }),
      ),
      expiresAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("The PAT's expiration date."),
        v.metadata({ examples: ['2023-04-19T08:15:14.000Z'] }),
      ),
    }),
    v.description(
      'Describes the properties required to create a [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PAT. PATs are automatically scoped to the authenticated user.',
    ),
  ),
  v.metadata({ ref: 'createPatSchema' }),
)

export type CreatePatSchema = v.InferOutput<typeof CreatePatSchemaSchema>

export const CreateProjectApiTokenSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([Cc][Ll][Ii][Ee][Nn][Tt]|[Bb][Aa][Cc][Kk][Ee][Nn][Dd]|[Ff][Rr][Oo][Nn][Tt][Ee][Nn][Dd])$/,
          ),
        ),
        v.description(
          'A client or frontend token. Must be one of the strings "client" (deprecated), "backend" (preferred over "client") or "frontend" (not case sensitive).',
        ),
        v.metadata({ examples: ['frontend'] }),
      ),
      environment: v.pipe(
        v.optional(v.string(), 'default'),
        v.description('The environment that the token should be valid for. Defaults to "default".'),
        v.metadata({ examples: ['development'] }),
      ),
      expiresAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time when the token should expire. The date should be in ISO 8601 format.',
          ),
          v.metadata({ examples: ['2023-10-01T00:00:00Z'] }),
        ),
      ),
      tokenName: v.pipe(
        v.string(),
        v.description('A unique name for this particular token'),
        v.metadata({ examples: ['some-user'] }),
      ),
    }),
    v.description(
      'The schema for creating a project API token. This schema is used to create a new project API token.',
    ),
  ),
  v.metadata({ ref: 'createProjectApiTokenSchema' }),
)

export type CreateProjectApiTokenSchema = v.InferOutput<typeof CreateProjectApiTokenSchemaSchema>

export const CreateStrategySchemaSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the strategy type. Must be unique.'),
        v.metadata({ examples: ['my-custom-strategy'] }),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description('The title of the strategy'),
          v.metadata({ examples: ['My awesome strategy'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A description of the strategy type.'),
          v.metadata({ examples: ['Enable the feature for users who have not logged in before.'] }),
        ),
      ),
      editable: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the strategy type is editable or not. Defaults to `true`.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      deprecated: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the strategy type is deprecated or not. Defaults to `false`.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      parameters: v.pipe(
        v.array(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The name of the parameter'),
              v.metadata({ examples: ['Rollout percentage'] }),
            ),
            type: v.pipe(
              v.picklist(['string', 'percentage', 'list', 'number', 'boolean']),
              v.description(
                'The [type of the parameter](https://docs.getunleash.io/concepts/activation-strategies#parameters)',
              ),
              v.metadata({ examples: ['percentage'] }),
            ),
            description: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A description of this strategy parameter. Use this to indicate to the users what the parameter does.',
                ),
                v.metadata({ examples: ['How many percent of users should see this feature?'] }),
              ),
            ),
            required: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether this parameter must be configured when using the strategy. Defaults to `false`',
                ),
                v.metadata({ examples: [false] }),
              ),
            ),
          }),
        ),
        v.description(
          'The parameter list lets you pass arguments to your custom activation strategy. These will be made available to your custom strategy implementation.',
        ),
      ),
    }),
    v.description(
      'The data required to create a strategy type. Refer to the docs on [custom strategy types](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) for more information.',
    ),
  ),
  v.metadata({ ref: 'createStrategySchema' }),
)

export type CreateStrategySchema = v.InferOutput<typeof CreateStrategySchemaSchema>

export const CreateTagSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      value: v.pipe(
        v.pipe(v.string(), v.regex(/^\s*\S.{0,48}\S\s*$/)),
        v.description(
          'The value of the tag. The value must be between 2 and 50 characters long. Leading and trailing whitespace is ignored and will be trimmed before saving the tag value.',
        ),
        v.metadata({ examples: ['a-tag-value'] }),
      ),
      type: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(50)),
        v.description(
          'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
        ),
        v.metadata({ examples: ['simple'] }),
      ),
      color: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
          v.description('The hexadecimal color code for the tag type.'),
          v.metadata({ examples: ['#FFFFFF'] }),
        ),
      ),
    }),
    v.description(
      'Data used to create a new [tag](https://docs.getunleash.io/concepts/feature-flags#tags)',
    ),
  ),
  v.metadata({ ref: 'createTagSchema' }),
)

export type CreateTagSchema = v.InferOutput<typeof CreateTagSchemaSchema>

export const CreateUserResponseSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The user id'),
        v.metadata({ examples: [123] }),
      ),
      name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Name of the user'),
          v.metadata({ examples: ['User'] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description('Email of the user'),
          v.metadata({ examples: ['user@example.com'] }),
        ),
      ),
      username: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A unique username for the user'),
          v.metadata({ examples: ['hunter'] }),
        ),
      ),
      imageUrl: v.optional(
        v.pipe(
          v.string(),
          v.description('URL used for the user profile image'),
          v.metadata({ examples: ['https://example.com/242x200.png'] }),
        ),
      ),
      inviteLink: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If the user is actively inviting other users, this is the link that can be shared with other users',
          ),
          v.metadata({ examples: ['http://localhost:4242/invite-link/some-secret'] }),
        ),
      ),
      loginAttempts: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('How many unsuccessful attempts at logging in has the user made'),
          v.metadata({ examples: [3] }),
        ),
      ),
      emailSent: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Is the welcome email sent to the user or not'),
          v.metadata({ examples: [false] }),
        ),
      ),
      rootRole: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.metadata({ examples: [1] })),
            v.pipe(
              v.picklist(['Admin', 'Editor', 'Viewer', 'Owner', 'Member', 'Reader']),
              v.metadata({ examples: ['Admin'] }),
            ),
          ]),
          v.description(
            'Which [root role](https://docs.getunleash.io/concepts/rbac#predefined-roles) this user is assigned. Usually a numeric role ID, but can be a string when returning newly created user with an explicit string role.',
          ),
        ),
      ),
      seenAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The last time this user logged in'),
          v.metadata({ examples: ['2023-06-30T11:42:00.345Z'] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The user was created at this time'),
          v.metadata({ examples: ['2023-06-30T11:41:00.123Z'] }),
        ),
      ),
      accountType: v.optional(
        v.pipe(
          v.picklist(['User', 'Service Account']),
          v.description('A user is either an actual User or a Service Account'),
          v.metadata({ examples: ['User'] }),
        ),
      ),
      permissions: v.optional(v.pipe(v.array(v.string()), v.description('Deprecated'))),
      scimId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The SCIM ID of the user, only present if managed by SCIM'),
          v.metadata({ examples: ['01HTMEXAMPLESCIMID7SWWGHN6'] }),
        ),
      ),
      seatType: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The seat type of this user'),
          v.metadata({ examples: ['Regular'] }),
        ),
      ),
      companyRole: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The role of the user within the company.'),
          v.metadata({ examples: ['Developer'] }),
        ),
      ),
      productUpdatesEmailConsent: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether the user has consented to receive product update emails.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      activeSessions: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Count of active browser sessions for this user'),
          v.metadata({ examples: [2] }),
        ),
      ),
      deletedSessions: v.optional(
        v.pipe(
          v.number(),
          v.description('Experimental. The number of deleted browser sessions after last login'),
          v.metadata({ examples: [1] }),
        ),
      ),
    }),
    v.description('An Unleash user after creation'),
  ),
  v.metadata({ ref: 'createUserResponseSchema' }),
)

export type CreateUserResponseSchema = v.InferOutput<typeof CreateUserResponseSchemaSchema>

export const CreateUserSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      username: v.optional(
        v.pipe(
          v.string(),
          v.description("The user's username. Must be provided if email is not provided."),
          v.metadata({ examples: ['hunter'] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description("The user's email address. Must be provided if username is not provided."),
          v.metadata({ examples: ['user@example.com'] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description("The user's name (not the user's username)."),
          v.metadata({ examples: ['Sam Seawright'] }),
        ),
      ),
      password: v.optional(
        v.pipe(
          v.string(),
          v.description('Password for the user'),
          v.metadata({ examples: ['k!5As3HquUrQ'] }),
        ),
      ),
      rootRole: v.pipe(
        v.union([
          v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.metadata({ examples: [1] })),
          v.pipe(
            v.picklist(['Admin', 'Editor', 'Viewer', 'Owner', 'Member', 'Reader']),
            v.metadata({ examples: ['Admin'] }),
          ),
        ]),
        v.description(
          "The role to assign to the user. Can be either the role's ID or its unique name.",
        ),
      ),
      sendEmail: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether to send a welcome email with a login link to the user or not. Defaults to `true`.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
    }),
    v.description(
      'The payload must contain at least one of the name and email properties, though which one is up to you. For the user to be able to log in to the system, the user must have an email.',
    ),
  ),
  v.metadata({ ref: 'createUserSchema' }),
)

export type CreateUserSchema = v.InferOutput<typeof CreateUserSchemaSchema>

export const DependenciesExistSchemaSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description('`true` when any dependencies exist, `false` when no dependencies exist.'),
  ),
  v.metadata({ ref: 'dependenciesExistSchema' }),
)

export type DependenciesExistSchema = v.InferOutput<typeof DependenciesExistSchemaSchema>

export const DoraFeaturesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(v.string(), v.description('The name of a feature flag')),
      timeToProduction: v.pipe(
        v.number(),
        v.description('The average number of days it takes a feature flag to get into production'),
      ),
    }),
    v.description('The representation of a dora time to production feature metric'),
  ),
  v.metadata({ ref: 'doraFeaturesSchema' }),
)

export type DoraFeaturesSchema = v.InferOutput<typeof DoraFeaturesSchemaSchema>

export const EdgeEnvironmentProjectsListSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      tokens: v.pipe(
        v.array(
          v.pipe(
            v.strictObject({
              environment: v.pipe(
                v.string(),
                v.description('The name of an existing environment'),
                v.metadata({ examples: ['development'] }),
              ),
              projects: v.pipe(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['default'] }))),
                v.description(
                  "The list of projects Edge wants access to, or '*' for a wildcard token",
                ),
              ),
            }),
            v.description('A list of requested environment -> projects tuples.'),
          ),
        ),
        v.description('A list of requested api tokens.'),
      ),
    }),
    v.description('Schema to request api tokens for a list of environment -> projects tuples'),
  ),
  v.metadata({ ref: 'edgeEnvironmentProjectsListSchema' }),
)

export type EdgeEnvironmentProjectsListSchema = v.InferOutput<
  typeof EdgeEnvironmentProjectsListSchemaSchema
>

export const EdgeTokenSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      projects: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of projects this token has access to. If the token has access to specific projects they will be listed here. If the token has access to all projects it will be represented as [`*`]',
        ),
        v.metadata({ examples: [['developerexperience', 'enterprisegrowth']] }),
      ),
      environment: v.pipe(
        v.string(),
        v.description('The environment this token as access to'),
        v.metadata({ examples: ['development'] }),
      ),
      type: v.pipe(
        v.picklist(['client', 'admin', 'frontend', 'backend']),
        v.description(
          "The [API token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys)'s **type**. Unleash supports three different types of API tokens ([ADMIN](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#admin-tokens), [CLIENT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#backend-tokens), [FRONTEND](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#frontend-tokens)). They all have varying access, so when validating a token it's important to know what kind you're dealing with",
        ),
        v.metadata({ examples: ['client'] }),
      ),
      token: v.pipe(
        v.string(),
        v.description(
          'The actual token value. [Unleash API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys) are comprised of three parts. <project(s)>:<environment>.randomcharacters',
        ),
        v.metadata({
          examples: ['*:development.5c806b5320c88cf27e81f3e9b97dab298a77d5879316e3c2d806206b'],
        }),
      ),
    }),
    v.description(
      'A representation of a client token, limiting access to [CLIENT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#backend-tokens) (used by serverside SDKs) or [FRONTEND](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#frontend-tokens) (used by proxy SDKs)',
    ),
  ),
  v.metadata({ ref: 'edgeTokenSchema' }),
)

export type EdgeTokenSchema = v.InferOutput<typeof EdgeTokenSchemaSchema>

export const EmailSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      email: v.pipe(
        v.string(),
        v.description('The email address'),
        v.metadata({ examples: ['test@example.com'] }),
      ),
    }),
    v.description(
      'Represents the email of a user. Used to send email communication (reset password, welcome mail etc)',
    ),
  ),
  v.metadata({ ref: 'emailSchema' }),
)

export type EmailSchema = v.InferOutput<typeof EmailSchemaSchema>

export const EnvironmentProjectSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('The name of the environment'),
        v.metadata({ examples: ['development'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types).',
        ),
        v.metadata({ examples: ['production'] }),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('`true` if the environment is enabled for the project, otherwise `false`'),
        v.metadata({ examples: [true] }),
      ),
      protected: v.pipe(
        v.boolean(),
        v.description(
          '`true` if the environment is protected, otherwise `false`. A *protected* environment can not be deleted.',
        ),
        v.metadata({ examples: [false] }),
      ),
      sortOrder: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Priority of the environment in a list of environments, the lower the value, the higher up in the list the environment will appear',
        ),
        v.metadata({ examples: [1] }),
      ),
      projectApiTokenCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'The number of client and front-end API tokens that have access to this project',
          ),
          v.metadata({ examples: [5] }),
        ),
      ),
      projectEnabledToggleCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of features enabled in this environment for this project'),
          v.metadata({ examples: [7] }),
        ),
      ),
      defaultStrategy: v.optional(
        v.pipe(
          FeatureStrategySchemaSchema,
          v.description(
            'The strategy configuration to add when enabling a feature environment by default',
          ),
        ),
      ),
      visible: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the environment can be enabled for feature flags in the project',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      requiredApprovals: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'Experimental field. The number of approvals required before a change request can be applied in this environment.',
          ),
          v.metadata({ examples: [3] }),
        ),
      ),
    }),
    v.description("Describes a project's configuration in a given environment."),
  ),
  v.metadata({ ref: 'environmentProjectSchema' }),
)

export type EnvironmentProjectSchema = v.InferOutput<typeof EnvironmentProjectSchemaSchema>

export const EnvironmentSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('The name of the environment'),
        v.metadata({ examples: ['my-dev-env'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types).',
        ),
        v.metadata({ examples: ['development'] }),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('`true` if the environment is enabled for the project, otherwise `false`.'),
        v.metadata({ examples: [true] }),
      ),
      protected: v.pipe(
        v.boolean(),
        v.description(
          '`true` if the environment is protected, otherwise `false`. A *protected* environment can not be deleted.',
        ),
        v.metadata({ examples: [true] }),
      ),
      sortOrder: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Priority of the environment in a list of environments, the lower the value, the higher up in the list the environment will appear. Needs to be an integer',
        ),
        v.metadata({ examples: [3] }),
      ),
      projectCount: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('The number of projects with this environment'),
          v.metadata({ examples: [10] }),
        ),
      ),
      apiTokenCount: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('The number of API tokens for the project environment'),
          v.metadata({ examples: [6] }),
        ),
      ),
      enabledToggleCount: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('The number of enabled toggles for the project environment'),
          v.metadata({ examples: [10] }),
        ),
      ),
      requiredApprovals: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'Experimental field. The number of approvals required before a change request can be applied in this environment.',
          ),
          v.metadata({ examples: [3] }),
        ),
      ),
    }),
    v.description('A definition of the project environment'),
  ),
  v.metadata({ ref: 'environmentSchema' }),
)

export type EnvironmentSchema = v.InferOutput<typeof EnvironmentSchemaSchema>

export const EnvironmentsProjectSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Version of the environments schema'),
        v.metadata({ examples: [1] }),
      ),
      environments: v.pipe(
        v.array(EnvironmentProjectSchemaSchema),
        v.description('List of environments'),
      ),
    }),
    v.description('Environments defined for a given project'),
  ),
  v.metadata({ ref: 'environmentsProjectSchema' }),
)

export type EnvironmentsProjectSchema = v.InferOutput<typeof EnvironmentsProjectSchemaSchema>

export const EnvironmentsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Version of the environments schema'),
        v.metadata({ examples: [1] }),
      ),
      environments: v.pipe(v.array(EnvironmentSchemaSchema), v.description('List of environments')),
    }),
    v.description('A versioned list of environments'),
  ),
  v.metadata({ ref: 'environmentsSchema' }),
)

export type EnvironmentsSchema = v.InferOutput<typeof EnvironmentsSchemaSchema>

export const EventCreatorsSchemaSchema = v.pipe(
  v.pipe(
    v.array(
      v.strictObject({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The user id.'),
          v.metadata({ examples: [50] }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
          ),
          v.metadata({ examples: ['User'] }),
        ),
      }),
    ),
    v.description('A list of event creators'),
  ),
  v.metadata({ ref: 'eventCreatorsSchema' }),
)

export type EventCreatorsSchema = v.InferOutput<typeof EventCreatorsSchemaSchema>

export const EventSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The ID of the event. An increasing natural number.'),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time the event happened as a RFC 3339-conformant timestamp.'),
        v.metadata({ examples: ['2023-07-05T12:56:00.000Z'] }),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'What [type](https://docs.getunleash.io/concepts/events#event-types) of event this is',
        ),
        v.metadata({ examples: ['feature-created'] }),
      ),
      createdBy: v.pipe(
        v.string(),
        v.description('Which user created this event'),
        v.metadata({ examples: ['johndoe'] }),
      ),
      createdByUserId: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description('The is of the user that created this event'),
          v.metadata({ examples: [1337] }),
        ),
      ),
      environment: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The feature flag environment the event relates to, if applicable.'),
          v.metadata({ examples: ['development'] }),
        ),
      ),
      project: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The project the event relates to, if applicable.'),
          v.metadata({ examples: ['default'] }),
        ),
      ),
      featureName: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The name of the feature flag the event relates to, if applicable.'),
          v.metadata({ examples: ['my.first.feature'] }),
        ),
      ),
      data: v.optional(
        v.pipe(
          v.nullable(v.object({})),
          v.description(
            'Extra associated data related to the event, such as feature flag state, segment configuration, etc., if applicable.',
          ),
          v.metadata({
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
          }),
        ),
      ),
      preData: v.optional(
        v.pipe(
          v.nullable(v.object({})),
          v.description("Data relating to the previous state of the event's subject."),
          v.metadata({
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
          }),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.nullable(v.array(TagSchemaSchema)),
          v.description('Any tags related to the event, if applicable.'),
        ),
      ),
      label: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The concise, human-readable name of the event.'),
        ),
      ),
      summary: v.optional(
        v.pipe(v.nullable(v.string()), v.description('A markdown-formatted summary of the event.')),
      ),
      ip: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The IP address of the user that created the event. Only available in Enterprise.',
          ),
          v.metadata({ examples: ['192.168.1.1'] }),
        ),
      ),
      groupType: v.optional(
        v.pipe(
          v.string(),
          v.description('The type of transaction group this event belongs to, if applicable.'),
          v.metadata({ examples: ['change-request'] }),
        ),
      ),
      groupId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The unique identifier for the transaction group this event belongs to, if applicable.',
          ),
          v.metadata({ examples: ['01HQVX5K8P9EXAMPLE123456'] }),
        ),
      ),
    }),
    v.description('An event describing something happening in the system'),
  ),
  v.metadata({ ref: 'eventSchema' }),
)

export type EventSchema = v.InferOutput<typeof EventSchemaSchema>

export const EventSearchResponseSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      events: v.pipe(v.array(EventSchemaSchema), v.description('The list of events')),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The total count of events'),
        v.metadata({ examples: [842] }),
      ),
    }),
    v.description('A list of events that have been registered by the system'),
  ),
  v.metadata({ ref: 'eventSearchResponseSchema' }),
)

export type EventSearchResponseSchema = v.InferOutput<typeof EventSearchResponseSchemaSchema>

export const EventsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.literal(1),
        v.description(
          'The api version of this response. A natural increasing number. Only increases if format changes',
        ),
        v.metadata({ examples: [1] }),
      ),
      events: v.pipe(v.array(EventSchemaSchema), v.description('The list of events')),
      totalEvents: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The total count of events'),
          v.metadata({ examples: [842] }),
        ),
      ),
    }),
    v.description('A list of events that has happened in the system'),
  ),
  v.metadata({ ref: 'eventsSchema' }),
)

export type EventsSchema = v.InferOutput<typeof EventsSchemaSchema>

export const ExportQuerySchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({
        environment: v.pipe(
          v.string(),
          v.description('The environment to export from'),
          v.metadata({ examples: ['development'] }),
        ),
        downloadFile: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to return a downloadable file'),
            v.metadata({ examples: [true] }),
          ),
        ),
        features: v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1))),
          v.description(
            'Selects features to export by name. If the list is empty all features are returned.',
          ),
          v.metadata({ examples: [['MyAwesomeFeature']] }),
        ),
      }),
      v.object({
        environment: v.pipe(
          v.string(),
          v.description('The environment to export from'),
          v.metadata({ examples: ['development'] }),
        ),
        downloadFile: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to return a downloadable file'),
            v.metadata({ examples: [true] }),
          ),
        ),
        tag: v.pipe(
          v.string(),
          v.description('Selects features to export by tag.'),
          v.metadata({ examples: ['release'] }),
        ),
      }),
      v.object({
        environment: v.pipe(
          v.string(),
          v.description('The environment to export from'),
          v.metadata({ examples: ['development'] }),
        ),
        downloadFile: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to return a downloadable file'),
            v.metadata({ examples: [true] }),
          ),
        ),
        project: v.pipe(
          v.string(),
          v.description(
            'Selects project to export the features from. Used when no tags or features are provided.',
          ),
          v.metadata({ examples: ['my-project'] }),
        ),
      }),
    ]),
    v.description('Available query parameters for  the deprecated export/import functionality.'),
  ),
  v.metadata({ ref: 'exportQuerySchema' }),
)

export type ExportQuerySchema = v.InferOutput<typeof ExportQuerySchemaSchema>

export const ReleasePlanMilestoneStrategySchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description("The milestone strategy's ID. Milestone strategy IDs are ulids."),
        v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
      ),
      milestoneId: v.pipe(
        v.string(),
        v.description('The ID of the milestone that this strategy belongs to.'),
        v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'] }),
      ),
      sortOrder: v.pipe(
        v.number(),
        v.description('The order of the strategy in the list'),
        v.metadata({ examples: [9999] }),
      ),
      title: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A descriptive title for the strategy'),
          v.metadata({ examples: ['Gradual Rollout 25-Prod'] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the strategy type'),
        v.metadata({ examples: ['flexibleRollout'] }),
      ),
      strategyName: v.pipe(
        v.string(),
        v.description('The name of the strategy type'),
        v.metadata({ examples: ['flexibleRollout'], deprecated: true }),
      ),
      parameters: v.optional(
        v.pipe(
          ParametersSchemaSchema,
          v.description('An object containing the parameters for the strategy'),
          v.metadata({
            examples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
          }),
        ),
      ),
      constraints: v.optional(
        v.pipe(
          v.array(ConstraintSchemaSchema),
          v.description(
            'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
          ),
          v.metadata({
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
      ),
      variants: v.optional(
        v.pipe(
          v.array(CreateStrategyVariantSchemaSchema),
          v.description('Strategy level variants'),
        ),
      ),
      segments: v.optional(
        v.pipe(
          v.array(v.number()),
          v.description('Ids of segments to use for this strategy'),
          v.metadata({ examples: [[1, 2]] }),
        ),
      ),
      disabled: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
    }),
    v.description('Schema representing the creation of a release plan milestone strategy.'),
  ),
  v.metadata({ ref: 'releasePlanMilestoneStrategySchema' }),
)

export type ReleasePlanMilestoneStrategySchema = v.InferOutput<
  typeof ReleasePlanMilestoneStrategySchemaSchema
>

export const ReleasePlanMilestoneSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description("The milestone's ID. Milestone IDs are ulids."),
        v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the milestone.'),
        v.metadata({ examples: ['My milestone'] }),
      ),
      sortOrder: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The order of the milestone in the release plan.'),
        v.metadata({ examples: [1] }),
      ),
      releasePlanDefinitionId: v.pipe(
        v.string(),
        v.description('The ID of the release plan/template that this milestone belongs to.'),
        v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'] }),
      ),
      startedAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time when the milestone was started.'),
          v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
        ),
      ),
      transitionCondition: v.optional(
        v.pipe(
          v.nullable(v.object({})),
          v.description('The condition configuration for the transition.'),
        ),
      ),
      progressionExecutedAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time when the milestone progression was executed.'),
          v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
        ),
      ),
      pausedAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time when the milestone was paused.'),
          v.metadata({ examples: ['2024-01-01T00:00:00.000Z'] }),
        ),
      ),
      strategies: v.optional(
        v.pipe(
          v.array(ReleasePlanMilestoneStrategySchemaSchema),
          v.description('A list of strategies that are attached to this milestone.'),
        ),
      ),
    }),
    v.description('Schema representing the creation of a release plan milestone.'),
  ),
  v.metadata({ ref: 'releasePlanMilestoneSchema' }),
)

export type ReleasePlanMilestoneSchema = v.InferOutput<typeof ReleasePlanMilestoneSchemaSchema>

export const SafeguardTriggerConditionSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      operator: v.pipe(
        v.picklist(['>', '<']),
        v.description('The comparison operator for the threshold check.'),
        v.metadata({ examples: ['>'] }),
      ),
      threshold: v.pipe(
        v.number(),
        v.description('The threshold value to compare against.'),
        v.metadata({ examples: [100] }),
      ),
    }),
    v.description('The condition that triggers the safeguard.'),
  ),
  v.metadata({ ref: 'safeguardTriggerConditionSchema' }),
)

export type SafeguardTriggerConditionSchema = v.InferOutput<
  typeof SafeguardTriggerConditionSchemaSchema
>

export const ReleasePlanSafeguardSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('The unique ULID identifier for this safeguard'),
        v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'] }),
      ),
      action: v.pipe(
        v.strictObject({
          type: v.pipe(
            v.string(),
            v.description('The type of action to perform.'),
            v.metadata({ examples: ['pauseReleasePlanProgressions'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description('The ID of the release plan this safeguard applies to.'),
            v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'] }),
          ),
        }),
        v.description('The action to take when the safeguard is triggered.'),
      ),
      triggerCondition: v.pipe(
        SafeguardTriggerConditionSchemaSchema,
        v.description('The condition that triggers the safeguard.'),
      ),
      impactMetric: v.pipe(
        v.strictObject({
          id: v.pipe(
            v.string(),
            v.description('The unique identifier for this impact metric'),
            v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'] }),
          ),
          metricName: v.pipe(
            v.string(),
            v.description(
              'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
            ),
            v.metadata({ examples: ['unleash_counter_feature_toggle_usage_total'] }),
          ),
          timeRange: v.pipe(
            v.picklist(['hour', 'day', 'week', 'month']),
            v.description('The time range for the metric data.'),
            v.metadata({ examples: ['day'] }),
          ),
          aggregationMode: v.pipe(
            v.picklist(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50']),
            v.description('The aggregation mode for the metric data.'),
            v.metadata({ examples: ['rps'] }),
          ),
          labelSelectors: v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description('The selected labels and their values for filtering the metric data.'),
            v.metadata({ examples: [{ environment: ['development'], project: ['default'] }] }),
          ),
          source: v.optional(
            v.pipe(
              v.picklist(['internal', 'external']),
              v.description(
                'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
              ),
              v.metadata({ examples: ['internal'] }),
            ),
          ),
        }),
        v.description('The metric configuration used to evaluate the safeguard condition.'),
      ),
    }),
    v.description('A safeguard configuration for a release plan.'),
  ),
  v.metadata({ ref: 'releasePlanSafeguardSchema' }),
)

export type ReleasePlanSafeguardSchema = v.InferOutput<typeof ReleasePlanSafeguardSchemaSchema>

export const ReleasePlanSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description("The release plan/template's ID. Release template IDs are ulids."),
        v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'] }),
      ),
      discriminator: v.pipe(
        v.literal('plan'),
        v.description('A field to distinguish between release plans and release templates.'),
        v.metadata({ examples: ['plan'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the release template.'),
        v.metadata({ examples: ['My release plan'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A description of the release template.'),
          v.metadata({ examples: ['This is my release plan'] }),
        ),
      ),
      featureName: v.pipe(
        v.string(),
        v.description('The name of the feature that uses this release plan.'),
        v.metadata({ examples: ['my-feature'] }),
      ),
      environment: v.pipe(
        v.string(),
        v.description('The environment that this release plan is for.'),
        v.metadata({ examples: ['production'] }),
      ),
      createdByUserId: v.pipe(
        v.number(),
        v.description('Release template: The ID of the user who created this template.'),
        v.metadata({ examples: [53] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time that the release template was created.'),
        v.metadata({ examples: ['2022-01-01T00:00:00Z'] }),
      ),
      activeMilestoneId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The ID of the currently active milestone in this release plan.'),
          v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'] }),
        ),
      ),
      milestones: v.pipe(
        v.array(ReleasePlanMilestoneSchemaSchema),
        v.description('A list of the milestones in this release template.'),
      ),
      releasePlanTemplateId: v.pipe(
        v.string(),
        v.description('The ID of the release plan template that this release plan is based on.'),
        v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'] }),
      ),
      safeguards: v.optional(
        v.pipe(
          v.array(ReleasePlanSafeguardSchemaSchema),
          v.description('An array of safeguards configured for this release plan.'),
        ),
      ),
    }),
    v.description('Schema representing the creation of a release plan.'),
  ),
  v.metadata({ ref: 'releasePlanSchema' }),
)

export type ReleasePlanSchema = v.InferOutput<typeof ReleasePlanSchemaSchema>

export const FeatureEnvironmentSafeguardSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('The unique ULID identifier for this safeguard'),
        v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'] }),
      ),
      action: v.pipe(
        v.strictObject({
          type: v.pipe(
            v.string(),
            v.description('The type of action to perform.'),
            v.metadata({ examples: ['disableFeatureEnvironment'] }),
          ),
          featureName: v.pipe(
            v.string(),
            v.description('The feature flag name this safeguard applies to.'),
          ),
          environment: v.pipe(
            v.string(),
            v.description('The environment this safeguard applies to.'),
          ),
          project: v.pipe(v.string(), v.description('The project this safeguard applies to.')),
        }),
        v.description('Disable a feature in an environment when triggered.'),
      ),
      triggerCondition: v.pipe(
        SafeguardTriggerConditionSchemaSchema,
        v.description('The condition that triggers the safeguard.'),
      ),
      impactMetric: v.pipe(
        v.strictObject({
          id: v.pipe(
            v.string(),
            v.description('The unique identifier for this impact metric'),
            v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'] }),
          ),
          metricName: v.pipe(
            v.string(),
            v.description(
              'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
            ),
            v.metadata({ examples: ['unleash_counter_feature_toggle_usage_total'] }),
          ),
          timeRange: v.pipe(
            v.picklist(['hour', 'day', 'week', 'month']),
            v.description('The time range for the metric data.'),
            v.metadata({ examples: ['day'] }),
          ),
          aggregationMode: v.pipe(
            v.picklist(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50']),
            v.description('The aggregation mode for the metric data.'),
            v.metadata({ examples: ['rps'] }),
          ),
          labelSelectors: v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description('The selected labels and their values for filtering the metric data.'),
            v.metadata({ examples: [{ environment: ['development'], project: ['default'] }] }),
          ),
          source: v.optional(
            v.pipe(
              v.picklist(['internal', 'external']),
              v.description(
                'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
              ),
              v.metadata({ examples: ['internal'] }),
            ),
          ),
        }),
        v.description('The metric configuration used to evaluate the safeguard condition.'),
      ),
    }),
    v.description('A safeguard configuration for a feature environment.'),
  ),
  v.metadata({ ref: 'featureEnvironmentSafeguardSchema' }),
)

export type FeatureEnvironmentSafeguardSchema = v.InferOutput<
  typeof FeatureEnvironmentSafeguardSchemaSchema
>

export const FeatureEnvironmentSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('The name of the environment'),
        v.metadata({ examples: ['my-dev-env'] }),
      ),
      featureName: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the feature'),
          v.metadata({ examples: ['disable-comments'] }),
        ),
      ),
      environment: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the environment'),
          v.metadata({ examples: ['development'] }),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description('The type of the environment'),
          v.metadata({ examples: ['development'] }),
        ),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('`true` if the feature is enabled for the environment, otherwise `false`.'),
        v.metadata({ examples: [true] }),
      ),
      sortOrder: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The sort order of the feature environment in the feature environments list',
          ),
          v.metadata({ examples: [3] }),
        ),
      ),
      variantCount: v.optional(v.pipe(v.number(), v.description('The number of defined variants'))),
      strategies: v.optional(
        v.pipe(
          v.array(FeatureStrategySchemaSchema),
          v.description('A list of activation strategies for the feature environment'),
        ),
      ),
      variants: v.optional(
        v.pipe(
          v.array(VariantSchemaSchema),
          v.description('A list of variants for the feature environment'),
        ),
      ),
      changeRequestIds: v.optional(
        v.pipe(
          v.array(v.number()),
          v.description(
            'Experimental. A list of change request identifiers for actionable change requests that are not Cancelled, Rejected or Approved.',
          ),
        ),
      ),
      milestoneName: v.optional(
        v.pipe(
          v.string(),
          v.description('Experimental: The name of the currently active release plan milestone'),
          v.metadata({ examples: ['Phase One'] }),
        ),
      ),
      milestoneOrder: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Experimental: The zero-indexed order of currently active milestone in the list of all release plan milestones',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      totalMilestones: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Experimental: The total number of milestones in the feature environment release plan',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      lastSeenAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date when metrics where last collected for the feature environment'),
          v.metadata({ examples: ['2023-01-28T16:21:39.975Z'] }),
        ),
      ),
      hasStrategies: v.optional(
        v.pipe(v.boolean(), v.description('Whether the feature has any strategies defined.')),
      ),
      hasEnabledStrategies: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the feature has any enabled strategies defined.'),
        ),
      ),
      releasePlans: v.optional(
        v.pipe(
          v.array(ReleasePlanSchemaSchema),
          v.description('Release plans for this feature environment'),
        ),
      ),
      safeguards: v.optional(
        v.pipe(
          v.array(FeatureEnvironmentSafeguardSchemaSchema),
          v.description('Safeguards for this feature environment'),
        ),
      ),
      yes: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('How many times the feature evaluated to true (enabled)'),
          v.metadata({ examples: [974] }),
        ),
      ),
      no: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('How many times the feature evaluated to false (disabled)'),
          v.metadata({ examples: [50] }),
        ),
      ),
    }),
    v.description('A detailed description of the feature environment'),
  ),
  v.metadata({ ref: 'featureEnvironmentSchema' }),
)

export type FeatureEnvironmentSchema = v.InferOutput<typeof FeatureEnvironmentSchemaSchema>

export const FeatureSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('Unique feature name'),
        v.metadata({ examples: ['disable-comments'] }),
      ),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
          ),
          v.metadata({ examples: ['kill-switch'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Detailed description of the feature'),
          v.metadata({
            examples: ['Controls disabling of the comments section in case of an incident'],
          }),
        ),
      ),
      archived: v.optional(
        v.pipe(
          v.boolean(),
          v.description('`true` if the feature is archived'),
          v.metadata({ examples: [true] }),
        ),
      ),
      project: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of the project the feature belongs to'),
          v.metadata({ examples: ['dx-squad'] }),
        ),
      ),
      enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('`true` if the feature is enabled, otherwise `false`.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      stale: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      favorite: v.optional(
        v.pipe(
          v.boolean(),
          v.description('`true` if the feature was favorited, otherwise `false`.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      impressionData: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date the feature was created'),
          v.metadata({ examples: ['2023-01-28T15:21:39.975Z'] }),
        ),
      ),
      createdBy: v.optional(
        v.pipe(
          v.strictObject({
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The user id'),
              v.metadata({ examples: [123] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('Name of the user'),
              v.metadata({ examples: ['User'] }),
            ),
            imageUrl: v.pipe(
              v.string(),
              v.description('URL used for the user profile image'),
              v.metadata({ examples: ['https://example.com/242x200.png'] }),
            ),
          }),
          v.description('User who created the feature flag'),
        ),
      ),
      archivedAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date the feature was archived'),
          v.metadata({ examples: ['2023-01-29T15:21:39.975Z'] }),
        ),
      ),
      environments: v.optional(
        v.pipe(
          v.array(FeatureEnvironmentSchemaSchema),
          v.description('The list of environments where the feature can be used'),
        ),
      ),
      tags: v.optional(
        v.pipe(v.nullable(v.array(TagSchemaSchema)), v.description('The list of feature tags')),
      ),
      children: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['some-feature'] }))),
          v.description(
            'The list of child feature names. This is an experimental field and may change.',
          ),
        ),
      ),
      lifecycle: v.optional(
        v.pipe(
          v.strictObject({
            stage: v.pipe(
              v.picklist(['initial', 'pre-live', 'live', 'completed', 'archived']),
              v.description('The name of the current lifecycle stage'),
              v.metadata({ examples: ['initial'] }),
            ),
            status: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
                ),
                v.metadata({ examples: ['kept'] }),
              ),
            ),
            enteredStageAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the feature entered this stage'),
              v.metadata({ examples: ['2023-01-28T15:21:39.975Z'] }),
            ),
          }),
          v.description('Current lifecycle stage of the feature'),
        ),
      ),
      dependencies: v.optional(
        v.pipe(
          v.array(
            v.strictObject({
              feature: v.pipe(
                v.string(),
                v.description('The name of the parent feature'),
                v.metadata({ examples: ['some-feature'] }),
              ),
              enabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Whether the parent feature is enabled or not'),
                  v.metadata({ examples: [true] }),
                ),
              ),
              variants: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(v.string(), v.metadata({ examples: ['some-feature-blue-variant'] })),
                  ),
                  v.description(
                    'The list of variants the parent feature should resolve to. Only valid when feature is enabled.',
                  ),
                ),
              ),
            }),
          ),
          v.description(
            'The list of parent dependencies. This is an experimental field and may change.',
          ),
        ),
      ),
      collaborators: v.optional(
        v.pipe(
          v.object({
            users: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description("The user's id"),
                      v.metadata({ examples: [123] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description(
                        "The user's name, username, or email (prioritized in that order). If none of those are present, this property will be set to the string `unknown`",
                      ),
                      v.metadata({ examples: ['User'] }),
                    ),
                    imageUrl: v.pipe(
                      v.string(),
                      v.description("The URL to the user's profile image"),
                      v.metadata({ examples: ['https://example.com/242x200.png'] }),
                    ),
                  }),
                  v.description('A simple representation of a user.'),
                ),
              ),
              v.description(
                'Users who have made any changes to this feature flags. The list is sorted in reverse chronological order (most recent changes first)',
              ),
            ),
          }),
          v.description(
            'Information related to users who have made changes to this feature flage.',
          ),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.array(
            v.strictObject({
              id: v.pipe(
                v.string(),
                v.description('The id of the link'),
                v.metadata({ examples: ['01JTJNCJ5XVP2KPJFA03YRBZCA'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description('The URL the feature is linked to'),
                v.metadata({ examples: ['https://github.com/search?q=cleanupReminder&type=code'] }),
              ),
              title: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('The description of the link'),
                  v.metadata({ examples: ['Github cleanup'] }),
                ),
              ),
              feature: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The name of the feature this link belongs to'),
                  v.metadata({ examples: ['disable-comments'] }),
                ),
              ),
            }),
          ),
          v.description('The list of links. This is an experimental field and may change.'),
        ),
      ),
      payloadSchema: v.optional(
        v.pipe(
          v.any(),
          v.description(
            'The JSON Schema document, draft 2020-12, that describes the variant payloads of the flag. Absent when the flag has none. Only present on Unleash Enterprise. This is an experimental field and may change.',
          ),
        ),
      ),
      lifetimeDays: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'The lifetime of this flag in days. If the value is `0`, the flag is expected to be permanent. Absent when the flag uses the lifetime of its feature type. This is an experimental field and may change.',
          ),
          v.metadata({ examples: [40] }),
        ),
      ),
      expectedLifetimeEndsAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date the flag is expected to reach the end of its lifetime. `null` if the flag is permanent. This is an experimental field and may change.',
          ),
          v.metadata({ examples: ['2026-11-16T14:34:12.123Z'] }),
        ),
      ),
    }),
    v.description('A feature flag definition'),
  ),
  v.metadata({ ref: 'featureSchema' }),
)

export type FeatureSchema = v.InferOutput<typeof FeatureSchemaSchema>

export const FeatureTagSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      featureName: v.pipe(
        v.string(),
        v.description('The name of the feature this tag is applied to'),
        v.metadata({ examples: ['my-feature'] }),
      ),
      tagType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
          ),
          v.metadata({ examples: ['simple'] }),
        ),
      ),
      tagValue: v.pipe(
        v.string(),
        v.description('The value of the tag'),
        v.metadata({ examples: ['my-tag'] }),
      ),
      createdByUserId: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description('The id of the user who created this tag'),
          v.metadata({ examples: [1] }),
        ),
      ),
    }),
    v.description('Describes a tag applied to a feature'),
  ),
  v.metadata({ ref: 'featureTagSchema' }),
)

export type FeatureTagSchema = v.InferOutput<typeof FeatureTagSchemaSchema>

export const FeatureDependenciesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      feature: v.pipe(
        v.string(),
        v.description('The name of the child feature.'),
        v.metadata({ examples: ['child_feature'] }),
      ),
      dependencies: v.pipe(
        v.array(DependentFeatureSchemaSchema),
        v.description('List of parent features for the child feature'),
      ),
    }),
    v.description('Feature dependency connection between a child feature and its dependencies'),
  ),
  v.metadata({ ref: 'featureDependenciesSchema' }),
)

export type FeatureDependenciesSchema = v.InferOutput<typeof FeatureDependenciesSchemaSchema>

export const LinkSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      url: v.pipe(
        v.string(),
        v.description('The URL the feature is linked to'),
        v.metadata({ examples: ['https://github.com/search?q=cleanupReminder&type=code'] }),
      ),
      title: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The description of the link'),
          v.metadata({ examples: ['Github cleanup'] }),
        ),
      ),
    }),
    v.description('The link to any URL related to the feature'),
  ),
  v.metadata({ ref: 'linkSchema' }),
)

export type LinkSchema = v.InferOutput<typeof LinkSchemaSchema>

export const FeatureLinksSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      feature: v.pipe(
        v.string(),
        v.description('The name of the child feature.'),
        v.metadata({ examples: ['child_feature'] }),
      ),
      links: v.pipe(v.array(LinkSchemaSchema), v.description('List of feature links')),
    }),
    v.description('A list of links for a feature'),
  ),
  v.metadata({ ref: 'featureLinksSchema' }),
)

export type FeatureLinksSchema = v.InferOutput<typeof FeatureLinksSchemaSchema>

export const ExportResultSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      features: v.pipe(
        v.array(FeatureSchemaSchema),
        v.description('All the exported features.'),
        v.metadata({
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
      ),
      featureStrategies: v.pipe(
        v.array(FeatureStrategySchemaSchema),
        v.description(
          'All strategy instances that are used by the exported features in the `features` list.',
        ),
        v.metadata({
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
      ),
      featureEnvironments: v.optional(
        v.pipe(
          v.array(FeatureEnvironmentSchemaSchema),
          v.description(
            'Environment-specific configuration for all the features in the `features` list. Includes data such as whether the feature is enabled in the selected export environment, whether there are any variants assigned, etc.',
          ),
          v.metadata({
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
      ),
      contextFields: v.optional(
        v.pipe(
          v.array(ContextFieldSchemaSchema),
          v.description(
            'A list of all the context fields that are in use by any of the strategies in the `featureStrategies` list.',
          ),
          v.metadata({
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
      ),
      featureTags: v.optional(
        v.pipe(
          v.array(FeatureTagSchemaSchema),
          v.description(
            'A list of all the tags that have been applied to any of the features in the `features` list.',
          ),
          v.metadata({
            examples: [[{ featureName: 'my-feature', tagType: 'simple', tagValue: 'user-facing' }]],
          }),
        ),
      ),
      segments: v.optional(
        v.pipe(
          v.array(v.strictObject({ id: v.number(), name: v.string() })),
          v.description(
            'A list of all the segments that are used by the strategies in the `featureStrategies` list.',
          ),
          v.metadata({ examples: [[{ id: 1, name: 'new-segment-name' }]] }),
        ),
      ),
      tagTypes: v.pipe(
        v.array(TagTypeSchemaSchema),
        v.description('A list of all of the tag types that are used in the `featureTags` list.'),
        v.metadata({
          examples: [
            [{ name: 'simple', description: 'Used to simplify filtering of features', icon: '#' }],
          ],
        }),
      ),
      dependencies: v.optional(
        v.pipe(
          v.array(FeatureDependenciesSchemaSchema),
          v.description('A list of all the dependencies for features in `features` list.'),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.array(FeatureLinksSchemaSchema),
          v.description('A list of links for features in `features` list.'),
        ),
      ),
    }),
    v.description(
      'The result of the export operation, providing you with the feature flag definitions, strategy definitions and the rest of the elements relevant to the features (tags, environments etc.)',
    ),
  ),
  v.metadata({ ref: 'exportResultSchema' }),
)

export type ExportResultSchema = v.InferOutput<typeof ExportResultSchemaSchema>

export const FeatureEnvironmentMetricsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      featureName: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the feature'),
          v.metadata({ examples: ['my.special.feature'] }),
        ),
      ),
      appName: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the application the SDK is being used in'),
          v.metadata({ examples: ['accounting'] }),
        ),
      ),
      environment: v.pipe(
        v.string(),
        v.description('Which environment the SDK is being used in'),
        v.metadata({ examples: ['development'] }),
      ),
      timestamp: v.pipe(
        DateSchemaSchema,
        v.description(
          'The start of the time window these metrics are valid for. The window is usually 1 hour wide',
        ),
        v.metadata({ examples: ['1926-05-08T12:00:00.000Z'] }),
      ),
      yes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('How many times the toggle evaluated to true'),
        v.metadata({ examples: [974] }),
      ),
      no: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('How many times the toggle evaluated to false'),
        v.metadata({ examples: [50] }),
      ),
      variants: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.number(), v.integer(), v.minValue(0))),
          v.description('How many times each variant was returned'),
          v.metadata({ examples: [{ variantA: 15, variantB: 25, variantC: 5 }] }),
        ),
      ),
    }),
    v.description(
      'How many times `feautreName` was evaluated to `true` (yes) and `false` (no) for `appName` in `environmnet`',
    ),
  ),
  v.metadata({ ref: 'featureEnvironmentMetricsSchema' }),
)

export type FeatureEnvironmentMetricsSchema = v.InferOutput<
  typeof FeatureEnvironmentMetricsSchemaSchema
>

export const FeatureEnvironmentTotalUsageSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      environment: v.pipe(
        v.string(),
        v.description('The environment the metrics were recorded in'),
        v.metadata({ examples: ['development'] }),
      ),
      yes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('How many times the flag evaluated to true'),
        v.metadata({ examples: [974] }),
      ),
      no: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('How many times the flag evaluated to false'),
        v.metadata({ examples: [50] }),
      ),
    }),
    v.description(
      'How many times the feature flag was evaluated to `true` (yes) and `false` (no) in an environment, accumulated over the metrics retention period',
    ),
  ),
  v.metadata({ ref: 'featureEnvironmentTotalUsageSchema' }),
)

export type FeatureEnvironmentTotalUsageSchema = v.InferOutput<
  typeof FeatureEnvironmentTotalUsageSchemaSchema
>

export const FeatureEventsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.optional(
        v.pipe(
          v.literal(1),
          v.description('An API versioning number'),
          v.metadata({ examples: [1] }),
        ),
      ),
      toggleName: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the feature flag these events relate to'),
          v.metadata({ examples: ['my.first.feature.flag'] }),
        ),
      ),
      events: v.pipe(v.array(EventSchemaSchema), v.description('The list of events')),
      totalEvents: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('How many events are there for this feature flag'),
          v.metadata({ examples: [13] }),
        ),
      ),
    }),
    v.description('One or more events happening to a specific feature flag'),
  ),
  v.metadata({ ref: 'featureEventsSchema' }),
)

export type FeatureEventsSchema = v.InferOutput<typeof FeatureEventsSchemaSchema>

export const FeatureLifecycleCompletedSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      status: v.pipe(
        v.picklist(['kept', 'discarded']),
        v.description('The status of the feature after it has been marked as completed'),
        v.metadata({ examples: ['kept'] }),
      ),
      statusValue: v.optional(
        v.pipe(
          v.string(),
          v.description('The metadata value passed in together with status'),
          v.metadata({ examples: ['variant1'] }),
        ),
      ),
    }),
    v.description('A feature that has been marked as completed'),
  ),
  v.metadata({ ref: 'featureLifecycleCompletedSchema' }),
)

export type FeatureLifecycleCompletedSchema = v.InferOutput<
  typeof FeatureLifecycleCompletedSchemaSchema
>

export const FeatureLifecycleCountSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      initial: v.pipe(
        v.number(),
        v.description('Number of features in the initial stage'),
        v.metadata({ examples: [1] }),
      ),
      preLive: v.pipe(
        v.number(),
        v.description('Number of features in the pre-live stage'),
        v.metadata({ examples: [1] }),
      ),
      live: v.pipe(
        v.number(),
        v.description('Number of features in the live stage'),
        v.metadata({ examples: [1] }),
      ),
      completed: v.pipe(
        v.number(),
        v.description('Number of features in the completed stage'),
        v.metadata({ examples: [1] }),
      ),
      archived: v.pipe(
        v.number(),
        v.description('Number of features in the archived stage'),
        v.metadata({ examples: [1] }),
      ),
    }),
    v.description('A number features in each of the lifecycle stages'),
  ),
  v.metadata({ ref: 'featureLifecycleCountSchema' }),
)

export type FeatureLifecycleCountSchema = v.InferOutput<typeof FeatureLifecycleCountSchemaSchema>

export const FeatureLifecycleSchemaSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.strictObject({
          stage: v.pipe(
            v.picklist(['initial', 'pre-live', 'live', 'completed', 'archived']),
            v.description('The name of the lifecycle stage that got recorded for a given feature'),
            v.metadata({ examples: ['initial'] }),
          ),
          status: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
              ),
              v.metadata({ examples: ['kept'] }),
            ),
          ),
          enteredStageAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date when the feature entered a given stage'),
            v.metadata({ examples: ['2023-01-28T16:21:39.975Z'] }),
          ),
        }),
        v.description('The lifecycle stage of the feature'),
      ),
    ),
    v.description('A list of lifecycle stages for a given feature'),
  ),
  v.metadata({ ref: 'featureLifecycleSchema' }),
)

export type FeatureLifecycleSchema = v.InferOutput<typeof FeatureLifecycleSchemaSchema>

export const FeatureMetricsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The version of this schema'),
      ),
      maturity: v.pipe(
        v.string(),
        v.description('The maturity level of this API (alpha, beta, stable, deprecated)'),
        v.metadata({ examples: ['stable'] }),
      ),
      data: v.pipe(
        v.array(FeatureEnvironmentMetricsSchemaSchema),
        v.description('Metrics gathered per environment'),
      ),
    }),
    v.description('A batch of feature metrics'),
  ),
  v.metadata({ ref: 'featureMetricsSchema' }),
)

export type FeatureMetricsSchema = v.InferOutput<typeof FeatureMetricsSchemaSchema>

export const FeatureSearchEnvironmentSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('The name of the environment'),
        v.metadata({ examples: ['my-dev-env'] }),
      ),
      featureName: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the feature'),
          v.metadata({ examples: ['disable-comments'] }),
        ),
      ),
      environment: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the environment'),
          v.metadata({ examples: ['development'] }),
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the environment'),
        v.metadata({ examples: ['development'] }),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('`true` if the feature is enabled for the environment, otherwise `false`.'),
        v.metadata({ examples: [true] }),
      ),
      sortOrder: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The sort order of the feature environment in the feature environments list',
          ),
          v.metadata({ examples: [3] }),
        ),
      ),
      variantCount: v.optional(v.pipe(v.number(), v.description('The number of defined variants'))),
      strategies: v.optional(
        v.pipe(
          v.array(FeatureStrategySchemaSchema),
          v.description('A list of activation strategies for the feature environment'),
        ),
      ),
      variants: v.optional(
        v.pipe(
          v.array(VariantSchemaSchema),
          v.description('A list of variants for the feature environment'),
        ),
      ),
      changeRequestIds: v.optional(
        v.pipe(
          v.array(v.number()),
          v.description(
            'Experimental. A list of change request identifiers for actionable change requests that are not Cancelled, Rejected or Approved.',
          ),
        ),
      ),
      milestoneName: v.optional(
        v.pipe(
          v.string(),
          v.description('Experimental: The name of the currently active release plan milestone'),
          v.metadata({ examples: ['Phase One'] }),
        ),
      ),
      milestoneOrder: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Experimental: The zero-indexed order of currently active milestone in the list of all release plan milestones',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      totalMilestones: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Experimental: The total number of milestones in the feature environment release plan',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      lastSeenAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date when metrics where last collected for the feature environment'),
          v.metadata({ examples: ['2023-01-28T16:21:39.975Z'] }),
        ),
      ),
      hasStrategies: v.optional(
        v.pipe(v.boolean(), v.description('Whether the feature has any strategies defined.')),
      ),
      hasEnabledStrategies: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the feature has any enabled strategies defined.'),
        ),
      ),
      releasePlans: v.optional(
        v.pipe(
          v.array(ReleasePlanSchemaSchema),
          v.description('Release plans for this feature environment'),
        ),
      ),
      safeguards: v.optional(
        v.pipe(
          v.array(FeatureEnvironmentSafeguardSchemaSchema),
          v.description('Safeguards for this feature environment'),
        ),
      ),
      yes: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('How many times the toggle evaluated to true in last hour bucket'),
          v.metadata({ examples: [974] }),
        ),
      ),
      no: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('How many times the toggle evaluated to false in last hour bucket'),
          v.metadata({ examples: [50] }),
        ),
      ),
    }),
    v.description('A detailed description of the feature environment'),
  ),
  v.metadata({ ref: 'featureSearchEnvironmentSchema' }),
)

export type FeatureSearchEnvironmentSchema = v.InferOutput<
  typeof FeatureSearchEnvironmentSchemaSchema
>

export const FeatureSearchResponseSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('Unique feature name'),
        v.metadata({ examples: ['disable-comments'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
        ),
        v.metadata({ examples: ['kill-switch'] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('Detailed description of the feature'),
        v.metadata({
          examples: ['Controls disabling of the comments section in case of an incident'],
        }),
      ),
      dependencyType: v.pipe(
        v.nullable(v.picklist(['parent', 'child'])),
        v.description(
          "The type of dependency. 'parent' means that the feature is a parent feature, 'child' means that the feature is a child feature.",
        ),
        v.metadata({ examples: ['parent'] }),
      ),
      project: v.pipe(
        v.string(),
        v.description('Name of the project the feature belongs to'),
        v.metadata({ examples: ['dx-squad'] }),
      ),
      stale: v.pipe(
        v.boolean(),
        v.description(
          '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
        ),
        v.metadata({ examples: [false] }),
      ),
      favorite: v.pipe(
        v.boolean(),
        v.description('`true` if the feature was favorited, otherwise `false`.'),
        v.metadata({ examples: [true] }),
      ),
      impressionData: v.pipe(
        v.boolean(),
        v.description(
          '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
        ),
        v.metadata({ examples: [false] }),
      ),
      createdAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The date the feature was created'),
        v.metadata({ examples: ['2023-01-28T15:21:39.975Z'] }),
      ),
      archivedAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The date the feature was archived'),
        v.metadata({ examples: ['2023-01-29T15:21:39.975Z'] }),
      ),
      environments: v.pipe(
        v.array(FeatureSearchEnvironmentSchemaSchema),
        v.description('The list of environments where the feature can be used'),
      ),
      segments: v.pipe(
        v.array(v.string()),
        v.description('The list of segments the feature is enabled for.'),
        v.metadata({ examples: [['pro-users', 'main-segment']] }),
      ),
      tags: v.optional(
        v.pipe(v.nullable(v.array(TagSchemaSchema)), v.description('The list of feature tags')),
      ),
      lifecycle: v.optional(
        v.pipe(
          v.strictObject({
            stage: v.pipe(
              v.picklist(['initial', 'pre-live', 'live', 'completed', 'archived']),
              v.description('The name of the current lifecycle stage'),
              v.metadata({ examples: ['initial'] }),
            ),
            status: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
                ),
                v.metadata({ examples: ['kept'] }),
              ),
            ),
            enteredStageAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the feature entered this stage'),
              v.metadata({ examples: ['2023-01-28T15:21:39.975Z'] }),
            ),
          }),
          v.description('Current lifecycle stage of the feature'),
        ),
      ),
      createdBy: v.pipe(
        v.strictObject({
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The user id'),
            v.metadata({ examples: [123] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of the user'),
            v.metadata({ examples: ['User'] }),
          ),
          imageUrl: v.pipe(
            v.string(),
            v.description('URL used for the user profile image'),
            v.metadata({ examples: ['https://example.com/242x200.png'] }),
          ),
        }),
        v.description('User who created the feature flag'),
      ),
    }),
    v.description('A feature flag definition'),
  ),
  v.metadata({ ref: 'featureSearchResponseSchema' }),
)

export type FeatureSearchResponseSchema = v.InferOutput<typeof FeatureSearchResponseSchemaSchema>

export const FeatureStrategySegmentSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      segmentId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the segment'),
        v.metadata({ examples: [2] }),
      ),
      featureStrategyId: v.pipe(
        v.string(),
        v.description('The ID of the strategy'),
        v.metadata({ examples: ['e2caa08f-30c4-4aa3-b955-54ca9e93dc13'] }),
      ),
    }),
    v.description('An object containing a segment identifier and a strategy identifier.'),
  ),
  v.metadata({ ref: 'featureStrategySegmentSchema' }),
)

export type FeatureStrategySegmentSchema = v.InferOutput<typeof FeatureStrategySegmentSchemaSchema>

export const FeatureTypeCountSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.pipe(
        v.string(),
        v.description(
          'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
        ),
        v.metadata({ examples: ['kill-switch'] }),
      ),
      count: v.pipe(
        v.number(),
        v.description('Number of feature flags of this type'),
        v.metadata({ examples: [1] }),
      ),
    }),
    v.description('A count of feature flags of a specific type'),
  ),
  v.metadata({ ref: 'featureTypeCountSchema' }),
)

export type FeatureTypeCountSchema = v.InferOutput<typeof FeatureTypeCountSchemaSchema>

export const FeatureTypeSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('The identifier of this feature flag type.'),
        v.metadata({ examples: ['kill-switch'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The display name of this feature flag type.'),
        v.metadata({ examples: ['Kill switch'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('A description of what this feature flag type is intended to be used for.'),
        v.metadata({
          examples: [
            'Kill switch feature flags are used to quickly turn on or off critical functionality in your system.',
          ],
        }),
      ),
      lifetimeDays: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'How many days it takes before a feature flag of this type is flagged as [potentially stale](https://docs.getunleash.io/concepts/technical-debt#stale-and-potentially-stale-toggles) by Unleash. If this value is `null`, Unleash will never mark it as potentially stale.',
        ),
        v.metadata({ examples: [40] }),
      ),
    }),
    v.description(
      'A [feature flag type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types).',
    ),
  ),
  v.metadata({ ref: 'featureTypeSchema' }),
)

export type FeatureTypeSchema = v.InferOutput<typeof FeatureTypeSchemaSchema>

export const FeatureTypesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.literal(1),
        v.description(
          'The schema version used to describe the feature flag types listed in the `types` property.',
        ),
        v.metadata({ examples: [1] }),
      ),
      types: v.pipe(
        v.array(FeatureTypeSchemaSchema),
        v.description('The list of feature flag types.'),
        v.metadata({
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
                description:
                  'Permission feature flags are used to control permissions in your system.',
                lifetimeDays: null,
              },
            ],
          ],
        }),
      ),
    }),
    v.description(
      'A list of [feature flag types](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types) and the schema version used to represent those feature types.',
    ),
  ),
  v.metadata({ ref: 'featureTypesSchema' }),
)

export type FeatureTypesSchema = v.InferOutput<typeof FeatureTypesSchemaSchema>

export const FeatureUsageSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The version of this schema'),
      ),
      maturity: v.pipe(
        v.string(),
        v.description('The maturity level of this API (alpha, beta, stable, deprecated)'),
        v.metadata({ examples: ['stable'] }),
      ),
      featureName: v.pipe(
        v.string(),
        v.description('The name of the feature'),
        v.metadata({ examples: ['my.special.feature'] }),
      ),
      lastHourUsage: v.pipe(
        v.array(FeatureEnvironmentMetricsSchemaSchema),
        v.description(
          'Last hour statistics. Accumulated per feature per environment. Contains counts for evaluations to true (yes) and to false (no)',
        ),
      ),
      totalUsage: v.optional(
        v.pipe(
          v.array(FeatureEnvironmentTotalUsageSchemaSchema),
          v.description(
            'Total usage per environment, accumulated over the metrics retention period and sorted by environment name.',
          ),
        ),
      ),
      seenApplications: v.pipe(
        v.array(v.string()),
        v.description('A list of applications seen using this feature'),
        v.metadata({ examples: [['accounting', 'billing', 'booking']] }),
      ),
    }),
    v.description(
      'How many applications have seen this feature flag, as well as how this feature was evaluated the last hour',
    ),
  ),
  v.metadata({ ref: 'featureUsageSchema' }),
)

export type FeatureUsageSchema = v.InferOutput<typeof FeatureUsageSchemaSchema>

export const FeatureVariantsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The version of the feature variants schema.'),
        v.metadata({ examples: [1] }),
      ),
      variants: v.pipe(
        v.array(VariantSchemaSchema),
        v.description('All variants defined for a specific feature flag.'),
      ),
    }),
    v.description('A versioned collection of feature flag variants.'),
  ),
  v.metadata({ ref: 'featureVariantsSchema' }),
)

export type FeatureVariantsSchema = v.InferOutput<typeof FeatureVariantsSchemaSchema>

export const FeedbackCreateSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      neverShow: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '`true` if the user has asked never to see this feedback questionnaire again. Defaults to `false`.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      feedbackId: v.pipe(
        v.string(),
        v.description('The name of the feedback session'),
        v.metadata({ examples: ['pnps'] }),
      ),
    }),
    v.description('User feedback information to be created.'),
  ),
  v.metadata({ ref: 'feedbackCreateSchema' }),
)

export type FeedbackCreateSchema = v.InferOutput<typeof FeedbackCreateSchemaSchema>

export const FeedbackResponseSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        userId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the user that gave the feedback.'),
          v.metadata({ examples: [2] }),
        ),
        neverShow: v.pipe(
          v.boolean(),
          v.description(
            '`true` if the user has asked never to see this feedback questionnaire again.',
          ),
          v.metadata({ examples: [false] }),
        ),
        given: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When this feedback was given'),
          v.metadata({ examples: ['2023-07-06T08:29:21.282Z'] }),
        ),
        feedbackId: v.pipe(
          v.string(),
          v.description('The name of the feedback session'),
          v.metadata({ examples: ['pnps'] }),
        ),
      }),
    ),
    v.description('User feedback information about a particular feedback item.'),
  ),
  v.metadata({ ref: 'feedbackResponseSchema' }),
)

export type FeedbackResponseSchema = v.InferOutput<typeof FeedbackResponseSchemaSchema>

export const FeedbackUpdateSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        userId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the user that gave the feedback.'),
          v.metadata({ examples: [2] }),
        ),
        neverShow: v.pipe(
          v.boolean(),
          v.description(
            '`true` if the user has asked never to see this feedback questionnaire again.',
          ),
          v.metadata({ examples: [false] }),
        ),
        given: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When this feedback was given'),
          v.metadata({ examples: ['2023-07-06T08:29:21.282Z'] }),
        ),
      }),
    ),
    v.description('User feedback information to be updated.'),
  ),
  v.metadata({ ref: 'feedbackUpdateSchema' }),
)

export type FeedbackUpdateSchema = v.InferOutput<typeof FeedbackUpdateSchemaSchema>

export const FlagCreatorsSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of flag creators matching the search and access filters.'),
        v.metadata({ examples: [50] }),
      ),
      flagCreators: v.pipe(
        v.array(
          v.strictObject({
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The user id.'),
              v.metadata({ examples: [50] }),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
              ),
              v.metadata({ examples: ['User'] }),
            ),
          }),
        ),
        v.description('The flag creators returned in the current page.'),
      ),
    }),
    v.description('A paginated list of users who have created flags across accessible projects.'),
  ),
  v.metadata({ ref: 'flagCreatorsSchema' }),
)

export type FlagCreatorsSchema = v.InferOutput<typeof FlagCreatorsSchemaSchema>

export const FrontendApiClientSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      appName: v.pipe(v.string(), v.description('Name of the application using Unleash')),
      instanceId: v.optional(
        v.pipe(
          v.string(),
          v.description('Instance id for this application (typically hostname, podId or similar)'),
        ),
      ),
      sdkVersion: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional field that describes the sdk version (name:version)'),
        ),
      ),
      environment: v.optional(
        v.pipe(
          v.string(),
          v.description('deprecated'),
          v.metadata({ examples: ['development'], deprecated: true }),
        ),
      ),
      interval: v.pipe(
        v.number(),
        v.description(
          'At which interval, in milliseconds, will this client be expected to send metrics',
        ),
      ),
      started: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.number(),
        ]),
        v.description('When this client started. Should be reported as ISO8601 time.'),
      ),
      strategies: v.pipe(
        v.array(v.string()),
        v.description('List of strategies implemented by this application'),
      ),
    }),
    v.description('Frontend SDK client registration information'),
  ),
  v.metadata({ ref: 'frontendApiClientSchema' }),
)

export type FrontendApiClientSchema = v.InferOutput<typeof FrontendApiClientSchemaSchema>

export const FrontendApiFeatureSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('Unique feature name.'),
        v.metadata({ examples: ['disable-comments'] }),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('Always set to `true`.'),
        v.metadata({ examples: [true] }),
      ),
      impressionData: v.pipe(
        v.boolean(),
        v.description(
          '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
        ),
        v.metadata({ examples: [false] }),
      ),
      variant: v.optional(
        v.pipe(
          v.strictObject({
            name: v.pipe(
              v.string(),
              v.description('The variants name. Is unique for this feature flag'),
              v.metadata({ examples: ['blue_group'] }),
            ),
            enabled: v.pipe(
              v.boolean(),
              v.description('Whether the variant is enabled or not.'),
              v.metadata({ examples: [true] }),
            ),
            payload: v.optional(
              v.pipe(
                v.strictObject({
                  type: v.pipe(
                    v.picklist(['json', 'csv', 'string', 'number']),
                    v.description('The format of the payload.'),
                  ),
                  value: v.pipe(v.string(), v.description('The payload value stringified.')),
                }),
                v.description('Extra data configured for this variant'),
                v.metadata({ examples: [{ type: 'json', value: '{"color": "red"}' }] }),
              ),
            ),
            feature_enabled: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Whether the feature is enabled or not.'),
                v.metadata({ examples: [true] }),
              ),
            ),
            featureEnabled: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Use `feature_enabled` instead.'),
                v.metadata({ examples: [true], deprecated: true }),
              ),
            ),
          }),
          v.description('Variant details'),
        ),
      ),
    }),
    v.description('Frontend API feature'),
  ),
  v.metadata({ ref: 'frontendApiFeatureSchema' }),
)

export type FrontendApiFeatureSchema = v.InferOutput<typeof FrontendApiFeatureSchemaSchema>

export const FrontendApiFeaturesPostSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        context: v.pipe(
          v.partial(
            v.looseObject({
              appName: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.description('The name of the application.'),
                v.metadata({ examples: ['My cool application.'] }),
              ),
              currentTime: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
                ),
                v.metadata({ examples: ['2022-07-05T12:56:41+02:00'] }),
              ),
              environment: v.pipe(
                v.string(),
                v.description('The environment the app is running in.'),
                v.metadata({ deprecated: true }),
              ),
              properties: v.pipe(
                v.record(v.string(), v.string()),
                v.description('Additional Unleash context properties'),
                v.metadata({
                  examples: [{ customContextField: 'this is one!', otherCustomField: '3' }],
                }),
              ),
              remoteAddress: v.pipe(
                v.string(),
                v.description("The app's IP address"),
                v.metadata({ examples: ['192.168.1.1'] }),
              ),
              sessionId: v.pipe(
                v.string(),
                v.description('An identifier for the current session'),
                v.metadata({ examples: ['b65e7b23-fec0-4814-a129-0e9861ef18fc'] }),
              ),
              userId: v.pipe(
                v.string(),
                v.description('An identifier for the current user'),
                v.metadata({ examples: ['username@provider.com'] }),
              ),
            }),
          ),
          v.description('The Unleash context.'),
        ),
      }),
    ),
    v.description('The Unleash frontend API POST request body.'),
  ),
  v.metadata({ ref: 'frontendApiFeaturesPostSchema' }),
)

export type FrontendApiFeaturesPostSchema = v.InferOutput<
  typeof FrontendApiFeaturesPostSchemaSchema
>

export const FrontendApiFeaturesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      toggles: v.pipe(
        v.array(FrontendApiFeatureSchemaSchema),
        v.description('The actual features returned to the Frontend SDK'),
      ),
    }),
    v.description('Frontend SDK features list'),
  ),
  v.metadata({ ref: 'frontendApiFeaturesSchema' }),
)

export type FrontendApiFeaturesSchema = v.InferOutput<typeof FrontendApiFeaturesSchemaSchema>

export const GroupItemSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The group id'),
          v.metadata({ examples: [1] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the group'),
        v.metadata({ examples: ['DX team'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A custom description of the group'),
          v.metadata({ examples: ['Current members of the DX squad'] }),
        ),
      ),
      mappingsSSO: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of SSO groups that should map to this Unleash group'),
          v.metadata({ examples: [['SSOGroup1', 'SSOGroup2']] }),
        ),
      ),
      rootRole: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description(
            'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      scimId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The SCIM ID of the group, only present if managed by SCIM'),
          v.metadata({ examples: ['01HTMEXAMPLESCIMID7SWWGHN7'] }),
        ),
      ),
    }),
    v.description('A detailed information about a user group'),
  ),
  v.metadata({ ref: 'groupItemSchema' }),
)

export type GroupItemSchema = v.InferOutput<typeof GroupItemSchemaSchema>

export const UserSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The user id'),
        v.metadata({ examples: [123] }),
      ),
      name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Name of the user'),
          v.metadata({ examples: ['User'] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description('Email of the user'),
          v.metadata({ examples: ['user@example.com'] }),
        ),
      ),
      username: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A unique username for the user'),
          v.metadata({ examples: ['hunter'] }),
        ),
      ),
      imageUrl: v.optional(
        v.pipe(
          v.string(),
          v.description('URL used for the user profile image'),
          v.metadata({ examples: ['https://example.com/242x200.png'] }),
        ),
      ),
      inviteLink: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'If the user is actively inviting other users, this is the link that can be shared with other users',
          ),
          v.metadata({ examples: ['http://localhost:4242/invite-link/some-secret'] }),
        ),
      ),
      loginAttempts: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('How many unsuccessful attempts at logging in has the user made'),
          v.metadata({ examples: [3] }),
        ),
      ),
      emailSent: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Is the welcome email sent to the user or not'),
          v.metadata({ examples: [false] }),
        ),
      ),
      rootRole: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Which [root role](https://docs.getunleash.io/concepts/rbac#predefined-roles) this user is assigned',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      seenAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The last time this user logged in'),
          v.metadata({ examples: ['2023-06-30T11:42:00.345Z'] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The user was created at this time'),
          v.metadata({ examples: ['2023-06-30T11:41:00.123Z'] }),
        ),
      ),
      accountType: v.optional(
        v.pipe(
          v.picklist(['User', 'Service Account']),
          v.description('A user is either an actual User or a Service Account'),
          v.metadata({ examples: ['User'] }),
        ),
      ),
      permissions: v.optional(v.pipe(v.array(v.string()), v.description('Deprecated'))),
      scimId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The SCIM ID of the user, only present if managed by SCIM'),
          v.metadata({ examples: ['01HTMEXAMPLESCIMID7SWWGHN6'] }),
        ),
      ),
      seatType: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The seat type of this user'),
          v.metadata({ examples: ['Regular'] }),
        ),
      ),
      companyRole: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The role of the user within the company.'),
          v.metadata({ examples: ['Developer'] }),
        ),
      ),
      productUpdatesEmailConsent: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether the user has consented to receive product update emails.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      activeSessions: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Count of active browser sessions for this user'),
          v.metadata({ examples: [2] }),
        ),
      ),
      deletedSessions: v.optional(
        v.pipe(
          v.number(),
          v.description('Experimental. The number of deleted browser sessions after last login'),
          v.metadata({ examples: [1] }),
        ),
      ),
    }),
    v.description('An Unleash user'),
  ),
  v.metadata({ ref: 'userSchema' }),
)

export type UserSchema = v.InferOutput<typeof UserSchemaSchema>

export const GroupUserModelSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      joinedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date when the user joined the group'),
          v.metadata({ examples: ['2023-06-30T11:41:00.123Z'] }),
        ),
      ),
      createdBy: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The username of the user who added this user to this group'),
          v.metadata({ examples: ['admin'] }),
        ),
      ),
      user: UserSchemaSchema,
    }),
    v.description('Details for a single user belonging to a group'),
  ),
  v.metadata({ ref: 'groupUserModelSchema' }),
)

export type GroupUserModelSchema = v.InferOutput<typeof GroupUserModelSchemaSchema>

export const GroupSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The group id'),
          v.metadata({ examples: [1] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the group'),
        v.metadata({ examples: ['DX team'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A custom description of the group'),
          v.metadata({ examples: ['Current members of the DX squad'] }),
        ),
      ),
      mappingsSSO: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of SSO groups that should map to this Unleash group'),
          v.metadata({ examples: [['SSOGroup1', 'SSOGroup2']] }),
        ),
      ),
      rootRole: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description(
            'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      createdBy: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A user who created this group'),
          v.metadata({ examples: ['admin'] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When was this group created'),
          v.metadata({ examples: ['2023-06-30T11:41:00.123Z'] }),
        ),
      ),
      users: v.optional(
        v.pipe(
          v.array(GroupUserModelSchemaSchema),
          v.description('A list of users belonging to this group'),
        ),
      ),
      projects: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of projects where this group is used'),
          v.metadata({ examples: [['default', 'my-project']] }),
        ),
      ),
      userCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of users that belong to this group'),
          v.metadata({ examples: [1] }),
        ),
      ),
      scimId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The SCIM ID of the group, only present if managed by SCIM'),
          v.metadata({ examples: ['01HTMEXAMPLESCIMID7SWWGHN7'] }),
        ),
      ),
    }),
    v.description('A detailed information about a user group'),
  ),
  v.metadata({ ref: 'groupSchema' }),
)

export type GroupSchema = v.InferOutput<typeof GroupSchemaSchema>

export const GroupWriteResponseSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The group id'),
          v.metadata({ examples: [1] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the group'),
        v.metadata({ examples: ['DX team'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A custom description of the group'),
          v.metadata({ examples: ['Current members of the DX squad'] }),
        ),
      ),
      mappingsSSO: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of SSO groups that should map to this Unleash group'),
          v.metadata({ examples: [['SSOGroup1', 'SSOGroup2']] }),
        ),
      ),
      rootRole: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description(
            'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      createdBy: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A user who created this group'),
          v.metadata({ examples: ['admin'] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When was this group created'),
          v.metadata({ examples: ['2023-06-30T11:41:00.123Z'] }),
        ),
      ),
      projects: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of projects where this group is used'),
          v.metadata({ examples: [['default', 'my-project']] }),
        ),
      ),
      userCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of users that belong to this group'),
          v.metadata({ examples: [1] }),
        ),
      ),
      scimId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The SCIM ID of the group, only present if managed by SCIM'),
          v.metadata({ examples: ['01HTMEXAMPLESCIMID7SWWGHN7'] }),
        ),
      ),
    }),
    v.description(
      'A user group returned after create or update. User membership is intentionally omitted; fetch the group resource when membership details are needed.',
    ),
  ),
  v.metadata({ ref: 'groupWriteResponseSchema' }),
)

export type GroupWriteResponseSchema = v.InferOutput<typeof GroupWriteResponseSchemaSchema>

export const GroupsSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        groups: v.pipe(v.array(GroupSchemaSchema), v.description('A list of groups')),
      }),
    ),
    v.description('A list of [user groups](https://docs.getunleash.io/concepts/rbac#user-groups)'),
  ),
  v.metadata({ ref: 'groupsSchema' }),
)

export type GroupsSchema = v.InferOutput<typeof GroupsSchemaSchema>

export const HealthCheckSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      health: v.pipe(
        v.picklist(['GOOD', 'BAD']),
        v.description(
          'The state this Unleash instance is in. GOOD if the server is up and running. It never returns BAD, if the server is unhealthy you will get an unsuccessful http response.',
        ),
        v.metadata({ examples: ['GOOD'] }),
      ),
    }),
    v.description(
      'Used by service orchestrators to decide whether this Unleash instance should be marked as healthy or unhealthy',
    ),
  ),
  v.metadata({ ref: 'healthCheckSchema' }),
)

export type HealthCheckSchema = v.InferOutput<typeof HealthCheckSchemaSchema>

export const ProjectEnvironmentSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      environment: v.pipe(
        v.string(),
        v.description('The environment to add to the project'),
        v.metadata({ examples: ['development'] }),
      ),
      changeRequestsEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether change requests should be enabled or for this environment on the project or not',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      defaultStrategy: v.optional(
        v.pipe(
          CreateFeatureStrategySchemaSchema,
          v.description('A default strategy to create for this environment on the project.'),
        ),
      ),
    }),
    v.description(
      'Add an environment to a project, optionally also sets if change requests are enabled for this environment on the project',
    ),
  ),
  v.metadata({ ref: 'projectEnvironmentSchema' }),
)

export type ProjectEnvironmentSchema = v.InferOutput<typeof ProjectEnvironmentSchemaSchema>

export const ProjectStatsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      avgTimeToProdCurrentWindow: v.pipe(
        v.number(),
        v.description(
          'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
        ),
        v.metadata({ examples: [10] }),
      ),
      createdCurrentWindow: v.pipe(
        v.number(),
        v.description('The number of feature flags created during the current window'),
        v.metadata({ examples: [15] }),
      ),
      createdPastWindow: v.pipe(
        v.number(),
        v.description('The number of feature flags created during the previous window'),
        v.metadata({ examples: [15] }),
      ),
      archivedCurrentWindow: v.pipe(
        v.number(),
        v.description('The number of feature flags that were archived during the current window'),
        v.metadata({ examples: [5] }),
      ),
      archivedPastWindow: v.pipe(
        v.number(),
        v.description('The number of feature flags that were archived during the previous window'),
        v.metadata({ examples: [5] }),
      ),
      projectActivityCurrentWindow: v.pipe(
        v.number(),
        v.description('The number of project events that occurred during the current window'),
        v.metadata({ examples: [100] }),
      ),
      projectActivityPastWindow: v.pipe(
        v.number(),
        v.description('The number of project events that occurred during the previous window'),
        v.metadata({ examples: [100] }),
      ),
      projectMembersAddedCurrentWindow: v.pipe(
        v.number(),
        v.description(
          'The number of members that were added to the project during the current window',
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
    v.description(
      'Statistics for a project, including the average time to production, number of features created, the project activity and more.\n\nStats are divided into current and previous **windows**.\n- The **current window** is the past 30 days.\n- The **previous window** is the 30 days **before** the current window (from 60 to 30 days ago)',
    ),
  ),
  v.metadata({ ref: 'projectStatsSchema' }),
)

export type ProjectStatsSchema = v.InferOutput<typeof ProjectStatsSchemaSchema>

export const HealthOverviewSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The project overview version.'),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("The project's name"),
        v.metadata({ examples: ['enterprisegrowth'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description("The project's description"),
          v.metadata({ examples: ['The project for all things enterprisegrowth'] }),
        ),
      ),
      defaultStickiness: v.pipe(
        v.string(),
        v.description(
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        ),
        v.metadata({ examples: ['userId'] }),
      ),
      mode: v.pipe(
        v.picklist(['open', 'protected', 'private']),
        v.description(
          "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
        ),
        v.metadata({ examples: ['open'] }),
      ),
      featureLimit: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description(
            'A limit on the number of features allowed in the project. Null if no limit.',
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      members: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The number of users/members in the project.'),
        v.metadata({ examples: [5] }),
      ),
      health: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Use `technicalDebt` instead.'),
        v.metadata({ examples: [95], deprecated: true }),
      ),
      technicalDebt: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description(
          "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
        ),
        v.metadata({ examples: [25] }),
      ),
      environments: v.pipe(
        v.array(ProjectEnvironmentSchemaSchema),
        v.description(
          'An array containing the names of all the environments configured for the project.',
        ),
      ),
      features: v.pipe(
        v.array(FeatureSchemaSchema),
        v.description(
          'An array containing an overview of all the features of the project and their individual status',
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the project was last updated.'),
          v.metadata({ examples: ['2023-04-19T08:15:14.000Z'] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the project was last updated.'),
          v.metadata({ examples: ['2023-04-19T08:15:14.000Z'] }),
        ),
      ),
      favorite: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if the project has been marked as a favorite by the current user requesting the project health overview.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      stats: v.optional(v.pipe(ProjectStatsSchemaSchema, v.description('Project statistics'))),
      featureNaming: v.optional(CreateFeatureNamingPatternSchemaSchema),
    }),
    v.description(
      "An overview of a project's stats and its health as described in the documentation on [technical debt](https://docs.getunleash.io/concepts/technical-debt)",
    ),
  ),
  v.metadata({ ref: 'healthOverviewSchema' }),
)

export type HealthOverviewSchema = v.InferOutput<typeof HealthOverviewSchemaSchema>

export const HealthReportSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The project overview version.'),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(
        v.string(),
        v.description("The project's name"),
        v.metadata({ examples: ['enterprisegrowth'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description("The project's description"),
          v.metadata({ examples: ['The project for all things enterprisegrowth'] }),
        ),
      ),
      defaultStickiness: v.pipe(
        v.string(),
        v.description(
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        ),
        v.metadata({ examples: ['userId'] }),
      ),
      mode: v.pipe(
        v.picklist(['open', 'protected', 'private']),
        v.description(
          "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
        ),
        v.metadata({ examples: ['open'] }),
      ),
      featureLimit: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description(
            'A limit on the number of features allowed in the project. Null if no limit.',
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      members: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The number of users/members in the project.'),
        v.metadata({ examples: [5] }),
      ),
      health: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Use `technicalDebt` instead.'),
        v.metadata({ examples: [95], deprecated: true }),
      ),
      technicalDebt: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
        v.description(
          "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
        ),
        v.metadata({ examples: [25] }),
      ),
      environments: v.pipe(
        v.array(ProjectEnvironmentSchemaSchema),
        v.description(
          'An array containing the names of all the environments configured for the project.',
        ),
      ),
      features: v.pipe(
        v.array(FeatureSchemaSchema),
        v.description(
          'An array containing an overview of all the features of the project and their individual status',
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the project was last updated.'),
          v.metadata({ examples: ['2023-04-19T08:15:14.000Z'] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the project was last updated.'),
          v.metadata({ examples: ['2023-04-19T08:15:14.000Z'] }),
        ),
      ),
      favorite: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates if the project has been marked as a favorite by the current user requesting the project health overview.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      stats: v.optional(v.pipe(ProjectStatsSchemaSchema, v.description('Project statistics'))),
      featureNaming: v.optional(CreateFeatureNamingPatternSchemaSchema),
      potentiallyStaleCount: v.pipe(
        v.number(),
        v.description('The number of potentially stale feature flags.'),
        v.metadata({ examples: [5] }),
      ),
      activeCount: v.pipe(
        v.number(),
        v.description('The number of active feature flags.'),
        v.metadata({ examples: [2] }),
      ),
      staleCount: v.pipe(
        v.number(),
        v.description('The number of stale feature flags.'),
        v.metadata({ examples: [10] }),
      ),
    }),
    v.description(
      'A report of the current health of the requested project, with datapoints like counters of currently active, stale, and potentially stale feature flags.',
    ),
  ),
  v.metadata({ ref: 'healthReportSchema' }),
)

export type HealthReportSchema = v.InferOutput<typeof HealthReportSchemaSchema>

export const IdSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('User email'),
        v.metadata({ examples: ['user@example.com'] }),
      ),
    }),
    v.description('Email id used for password reset'),
  ),
  v.metadata({ ref: 'idSchema' }),
)

export type IdSchema = v.InferOutput<typeof IdSchemaSchema>

export const IdsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      ids: v.pipe(
        v.array(v.pipe(v.number(), v.minValue(0))),
        v.description('Ids, for instance userid'),
        v.metadata({ examples: [[12, 212]] }),
      ),
    }),
    v.description('Used for bulk deleting multiple ids'),
  ),
  v.metadata({ ref: 'idsSchema' }),
)

export type IdsSchema = v.InferOutput<typeof IdsSchemaSchema>

export const ImportTogglesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      project: v.pipe(
        v.string(),
        v.description('The exported [project](https://docs.getunleash.io/concepts/projects)'),
        v.metadata({ examples: ['My awesome project'] }),
      ),
      environment: v.pipe(
        v.string(),
        v.description(
          'The exported [environment](https://docs.getunleash.io/concepts/environments)',
        ),
        v.metadata({ examples: ['development'] }),
      ),
      data: ExportResultSchemaSchema,
    }),
    v.description(
      'The result of the export operation for a project and environment, used at import',
    ),
  ),
  v.metadata({ ref: 'importTogglesSchema' }),
)

export type ImportTogglesSchema = v.InferOutput<typeof ImportTogglesSchemaSchema>

export const ImportTogglesValidateItemSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      message: v.pipe(
        v.string(),
        v.description('The validation error message'),
        v.metadata({
          examples: [
            'You cannot import a feature that already exist in other projects. You already have the following features defined outside of project default:',
          ],
        }),
      ),
      affectedItems: v.pipe(
        v.array(v.string()),
        v.description('The items affected by this error message '),
        v.metadata({ examples: [['some-feature-a', 'some-feature-b']] }),
      ),
    }),
    v.description('A description of an error or warning pertaining to a feature flag import job.'),
  ),
  v.metadata({ ref: 'importTogglesValidateItemSchema' }),
)

export type ImportTogglesValidateItemSchema = v.InferOutput<
  typeof ImportTogglesValidateItemSchemaSchema
>

export const ImportTogglesValidateSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      errors: v.pipe(
        v.array(ImportTogglesValidateItemSchemaSchema),
        v.description(
          'A list of errors that prevent the provided data from being successfully imported.',
        ),
        v.metadata({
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
      ),
      warnings: v.pipe(
        v.array(ImportTogglesValidateItemSchemaSchema),
        v.description('A list of warnings related to the provided data.'),
        v.metadata({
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
      ),
      permissions: v.optional(
        v.pipe(
          v.array(ImportTogglesValidateItemSchemaSchema),
          v.description(
            'Any additional permissions required to import the data. If the list is empty, you require no additional permissions beyond what your user already has.',
          ),
          v.metadata({ examples: [[]] }),
        ),
      ),
    }),
    v.description(
      'An object containing [feature import](https://docs.getunleash.io/concepts/import-export) validation results.',
    ),
  ),
  v.metadata({ ref: 'importTogglesValidateSchema' }),
)

export type ImportTogglesValidateSchema = v.InferOutput<typeof ImportTogglesValidateSchemaSchema>

export const InactiveUserSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The user id'),
        v.metadata({ examples: [123] }),
      ),
      name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Name of the user'),
          v.metadata({ examples: ['Ned Ryerson'] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description('Email of the user'),
          v.metadata({ examples: ['user@example.com'] }),
        ),
      ),
      username: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A unique username for the user'),
          v.metadata({ examples: ['nedryerson'] }),
        ),
      ),
      seenAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The last time this user logged in'),
          v.metadata({ examples: ['2024-01-25T11:42:00.345Z'] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The user was created at this time'),
          v.metadata({ examples: ['2023-12-31T23:59:59.999Z'] }),
        ),
      ),
      patSeenAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description("The last time this user's PAT token (if any) was used"),
          v.metadata({ examples: ['2024-01-01T23:59:59.999Z'] }),
        ),
      ),
    }),
    v.description('A Unleash user that has been flagged as inactive'),
  ),
  v.metadata({ ref: 'inactiveUserSchema' }),
)

export type InactiveUserSchema = v.InferOutput<typeof InactiveUserSchemaSchema>

export const InactiveUsersSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The version of this schema. Used to keep track of compatibility'),
        v.metadata({ examples: [1] }),
      ),
      inactiveUsers: v.pipe(
        v.array(InactiveUserSchemaSchema),
        v.description('The list of users that are flagged as inactive'),
      ),
      totalInactiveUsers: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of inactive users'),
        v.metadata({ examples: [10] }),
      ),
    }),
    v.description('A list of users that has been flagged as inactive'),
  ),
  v.metadata({ ref: 'inactiveUsersSchema' }),
)

export type InactiveUsersSchema = v.InferOutput<typeof InactiveUsersSchemaSchema>

export const InstanceAdminStatsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      instanceId: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for this instance. Generated by the database migration scripts at first run. Typically a UUID.',
        ),
        v.metadata({ examples: ['ed3861ae-78f9-4e8c-8e57-b57efc15f82b'] }),
      ),
      timestamp: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When these statistics were produced'),
          v.metadata({ examples: ['2023-06-12T12:25:06Z'] }),
        ),
      ),
      versionOSS: v.optional(
        v.pipe(
          v.string(),
          v.description('The version of Unleash OSS that is bundled in this instance'),
          v.metadata({ examples: ['5.1.7'] }),
        ),
      ),
      versionEnterprise: v.optional(
        v.pipe(
          v.string(),
          v.description('The version of Unleash Enterprise that is bundled in this instance'),
          v.metadata({ examples: ['5.1.7'] }),
        ),
      ),
      users: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of users this instance has'),
          v.metadata({ examples: [8] }),
        ),
      ),
      previousDayMetricsBucketsCount: v.optional(
        v.pipe(
          v.partial(
            v.object({
              enabledCount: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description(
                  'The number of enabled/disabled metrics buckets recorded in the previous day',
                ),
                v.metadata({ examples: [10] }),
              ),
              variantCount: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('The number of variant metrics buckets recorded in the previous day'),
                v.metadata({ examples: [10] }),
              ),
            }),
          ),
          v.description(
            'The number client metrics buckets records recorded in the previous day. # features * # apps * # envs * # hours with metrics',
          ),
        ),
      ),
      activeUsers: v.optional(
        v.pipe(
          v.partial(
            v.object({
              last7: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('The number of active users in the last 7 days'),
                v.metadata({ examples: [5] }),
              ),
              last30: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('The number of active users in the last 30 days'),
                v.metadata({ examples: [10] }),
              ),
              last60: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('The number of active users in the last 60 days'),
                v.metadata({ examples: [12] }),
              ),
              last90: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('The number of active users in the last 90 days'),
                v.metadata({ examples: [15] }),
              ),
            }),
          ),
          v.description('The number of active users in the last 7, 30 and 90 days'),
        ),
      ),
      licensedUsers: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'The number of users who had access to Unleash within the last 30 days, including those who may have been deleted during this period.',
          ),
          v.metadata({ examples: [10] }),
        ),
      ),
      productionChanges: v.optional(
        v.pipe(
          v.partial(
            v.object({
              last30: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('The number of changes in production in the last 30 days'),
                v.metadata({ examples: [10] }),
              ),
              last60: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('The number of changes in production in the last 60 days'),
                v.metadata({ examples: [12] }),
              ),
              last90: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('The number of changes in production in the last 90 days'),
                v.metadata({ examples: [15] }),
              ),
            }),
          ),
          v.description(
            'The number of changes to the production environment in the last 30, 60 and 90 days',
          ),
        ),
      ),
      featureToggles: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of feature-toggles this instance has'),
          v.metadata({ examples: [47] }),
        ),
      ),
      projects: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of projects defined in this instance.'),
          v.metadata({ examples: [3] }),
        ),
      ),
      contextFields: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of context fields defined in this instance.'),
          v.metadata({ examples: [7] }),
        ),
      ),
      roles: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of roles defined in this instance'),
          v.metadata({ examples: [5] }),
        ),
      ),
      groups: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of groups defined in this instance'),
          v.metadata({ examples: [12] }),
        ),
      ),
      environments: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of environments defined in this instance'),
          v.metadata({ examples: [3] }),
        ),
      ),
      segments: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of segments defined in this instance'),
          v.metadata({ examples: [19] }),
        ),
      ),
      strategies: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of strategies defined in this instance'),
          v.metadata({ examples: [8] }),
        ),
      ),
      SAMLenabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether or not SAML authentication is enabled for this instance'),
          v.metadata({ examples: [false] }),
        ),
      ),
      OIDCenabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether or not OIDC authentication is enabled for this instance'),
          v.metadata({ examples: [true] }),
        ),
      ),
      clientApps: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  range: v.pipe(
                    v.picklist(['allTime', '30d', '7d']),
                    v.description('A description of a time range'),
                    v.metadata({ examples: ['30d'] }),
                  ),
                  count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The number of client applications that have been observed in this period',
                    ),
                    v.metadata({ examples: [1] }),
                  ),
                }),
              ),
              v.description(
                'An entry describing how many client applications has been observed over the defined range',
              ),
            ),
          ),
          v.description(
            'A count of connected applications in the last week, last month and all time since last restart',
          ),
        ),
      ),
      featureExports: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of export operations on this instance'),
          v.metadata({ examples: [0] }),
        ),
      ),
      featureImports: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of import operations on this instance'),
          v.metadata({ examples: [0] }),
        ),
      ),
      apiTokens: v.optional(
        v.pipe(
          v.partial(
            v.object({
              admin: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('The number of admin tokens.'),
                v.metadata({ examples: [5] }),
              ),
              client: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('The number of client tokens.'),
                v.metadata({ examples: [5] }),
              ),
              frontend: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('The number of frontend tokens.'),
                v.metadata({ examples: [5] }),
              ),
            }),
          ),
          v.description('The number of API tokens in Unleash, split by type'),
        ),
      ),
      maxEnvironmentStrategies: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'The highest number of strategies used on a single feature flag in a single environment.',
          ),
          v.metadata({ examples: [3] }),
        ),
      ),
      maxConstraints: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The highest number of constraints used on a single strategy.'),
          v.metadata({ examples: [4] }),
        ),
      ),
      maxConstraintValues: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The highest number of constraint values used on a single constraint.'),
          v.metadata({ examples: [17] }),
        ),
      ),
      releaseTemplates: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of release templates in this instance'),
          v.metadata({ examples: [2] }),
        ),
      ),
      releasePlans: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of release plans in this instance'),
          v.metadata({ examples: [1] }),
        ),
      ),
      edgeInstanceUsage: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.number(), v.minValue(0))),
          v.description(
            'The average number of edge instances, per month, in the last 12 months, rounded to 3 decimal places',
          ),
          v.metadata({ examples: [{ '2025-09': 2.25, '2025-08': 1.75, '2024-10': 0.45 }] }),
        ),
      ),
      readOnlyUsers: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of ReadOnly users in this instance'),
          v.metadata({ examples: [1] }),
        ),
      ),
      sum: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A SHA-256 checksum of the instance statistics to be used to verify that the data in this object has not been tampered with',
          ),
          v.metadata({
            examples: ['b023323477abb1eb145bebf3cdb30a1c2063e3edc1f7ae474ed8ed6c80de9a3b'],
          }),
        ),
      ),
    }),
    v.description(
      'Information about an instance and statistics about usage of various features of Unleash',
    ),
  ),
  v.metadata({ ref: 'instanceAdminStatsSchema' }),
)

export type InstanceAdminStatsSchema = v.InferOutput<typeof InstanceAdminStatsSchemaSchema>

export const IntegrationEventSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description(
          "The integration event's ID. Integration event IDs are incrementing integers. In other words, a more recently created integration event will always have a higher ID than an older one. This ID is represented as a string since it is a BigInt.",
        ),
        v.metadata({ examples: ['7'] }),
      ),
      integrationId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the integration that the integration event belongs to.'),
        v.metadata({ examples: [42] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time of when the integration event was created. In other words, the date and time of when the integration handled the event.',
        ),
        v.metadata({ examples: ['2023-12-27T13:37:00+01:00'] }),
      ),
      state: v.pipe(
        v.picklist(['success', 'failed', 'successWithErrors']),
        v.description(
          'The state of the integration event. Can be one of `success`, `failed` or `successWithErrors`.',
        ),
        v.metadata({ examples: ['failed'] }),
      ),
      stateDetails: v.pipe(
        v.string(),
        v.description('Details about the state of the integration event.'),
        v.metadata({ examples: ['Status code: 429 - Rate limit reached.'] }),
      ),
      event: v.pipe(
        EventSchemaSchema,
        v.description('The event that triggered this integration event.'),
      ),
      details: v.pipe(
        v.object({}),
        v.description(
          'Detailed information about the integration event. The contents vary depending on the type of integration and the specific details.',
        ),
        v.metadata({
          examples: [
            {
              message: '*user@yourcompany.com* created a new *slack-app* integration configuration',
              channels: ['engineering', 'unleash-updates'],
            },
          ],
        }),
      ),
    }),
    v.description('An object describing an integration event.'),
  ),
  v.metadata({ ref: 'integrationEventSchema' }),
)

export type IntegrationEventSchema = v.InferOutput<typeof IntegrationEventSchemaSchema>

export const IntegrationEventsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      integrationEvents: v.pipe(
        v.array(IntegrationEventSchemaSchema),
        v.description('A list of integration events.'),
      ),
    }),
    v.description('A response model with a list of integration events.'),
  ),
  v.metadata({ ref: 'integrationEventsSchema' }),
)

export type IntegrationEventsSchema = v.InferOutput<typeof IntegrationEventsSchemaSchema>

export const LoginSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      username: v.pipe(
        v.string(),
        v.description('The username trying to log in'),
        v.metadata({ examples: ['user'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description('The password of the user trying to log in'),
        v.metadata({ examples: ['hunter2'] }),
      ),
    }),
    v.description('A username/password login request'),
  ),
  v.metadata({ ref: 'loginSchema' }),
)

export type LoginSchema = v.InferOutput<typeof LoginSchemaSchema>

export const MaintenanceSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether maintenance mode is enabled or not.'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description("The current state of Unleash's maintenance mode feature."),
  ),
  v.metadata({ ref: 'maintenanceSchema' }),
)

export type MaintenanceSchema = v.InferOutput<typeof MaintenanceSchemaSchema>

export const PermissionSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      permission: v.pipe(
        v.string(),
        v.description(
          '[Project](https://docs.getunleash.io/concepts/rbac#project-level-permissions) or [environment](https://docs.getunleash.io/concepts/rbac#environment-level-permissions) permission name',
        ),
        v.metadata({ examples: ['UPDATE_FEATURE_STRATEGY'] }),
      ),
      project: v.optional(
        v.pipe(
          v.string(),
          v.description('The project this permission applies to'),
          v.metadata({ examples: ['my-project'] }),
        ),
      ),
      environment: v.optional(
        v.pipe(
          v.string(),
          v.description('The environment this permission applies to'),
          v.metadata({ examples: ['development'] }),
        ),
      ),
    }),
    v.description('Project and environment permissions'),
  ),
  v.metadata({ ref: 'permissionSchema' }),
)

export type PermissionSchema = v.InferOutput<typeof PermissionSchemaSchema>

export const MeSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      user: UserSchemaSchema,
      permissions: v.pipe(
        v.array(PermissionSchemaSchema),
        v.description('User permissions for projects and environments'),
      ),
      feedback: v.pipe(
        v.array(FeedbackResponseSchemaSchema),
        v.description('User feedback information'),
      ),
      splash: v.pipe(
        v.record(v.string(), v.boolean()),
        v.description('Splash screen configuration'),
      ),
    }),
    v.description('Detailed user information'),
  ),
  v.metadata({ ref: 'meSchema' }),
)

export type MeSchema = v.InferOutput<typeof MeSchemaSchema>

export const MetricQuerySchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      metricName: v.pipe(
        v.string(),
        v.description(
          'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
        ),
        v.metadata({ examples: ['unleash_counter_feature_toggle_usage_total'] }),
      ),
      timeRange: v.pipe(
        v.picklist(['hour', 'day', 'week', 'month']),
        v.description('The time range for the metric data.'),
        v.metadata({ examples: ['day'] }),
      ),
      aggregationMode: v.pipe(
        v.picklist(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50']),
        v.description('The aggregation mode for the metric data.'),
        v.metadata({ examples: ['rps'] }),
      ),
      labelSelectors: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description('The selected labels and their values for filtering the metric data.'),
        v.metadata({ examples: [{ environment: ['development'], project: ['default'] }] }),
      ),
      source: v.optional(
        v.pipe(
          v.picklist(['internal', 'external']),
          v.description(
            'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
          ),
          v.metadata({ examples: ['internal'] }),
        ),
      ),
    }),
    v.description('Common metric query configuration for selecting and filtering metric data.'),
  ),
  v.metadata({ ref: 'metricQuerySchema' }),
)

export type MetricQuerySchema = v.InferOutput<typeof MetricQuerySchemaSchema>

export const NameSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('The name of the represented object.'),
        v.metadata({ examples: ['betaUser'] }),
      ),
    }),
    v.description('An object with a name'),
  ),
  v.metadata({ ref: 'nameSchema' }),
)

export type NameSchema = v.InferOutput<typeof NameSchemaSchema>

export const OnboardingStatusSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.strictObject({
        status: v.pipe(
          v.picklist(['onboarding-started', 'sdk-connected', 'onboarded']),
          v.metadata({ examples: ['onboarding-started'] }),
        ),
      }),
      v.strictObject({
        status: v.pipe(
          v.literal('first-flag-created'),
          v.metadata({ examples: ['first-flag-created'] }),
        ),
        feature: v.pipe(
          v.string(),
          v.description('The name of the feature flag'),
          v.metadata({ examples: ['my-feature-flag'] }),
        ),
      }),
    ]),
    v.description('The current onboarding status of a project.'),
    v.metadata({ examples: [{ status: 'first-flag-created', feature: 'my-feature-flag' }] }),
  ),
  v.metadata({ ref: 'onboardingStatusSchema' }),
)

export type OnboardingStatusSchema = v.InferOutput<typeof OnboardingStatusSchemaSchema>

export const OutdatedSdksSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      sdks: v.pipe(
        v.array(
          v.strictObject({
            sdkVersion: v.pipe(
              v.string(),
              v.description(
                'An outdated SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
              ),
              v.metadata({ examples: ['unleash-client-java:7.0.0'] }),
            ),
            applications: v.pipe(
              v.array(
                v.pipe(
                  v.string(),
                  v.description('Name of the application'),
                  v.metadata({ examples: ['accounting'] }),
                ),
              ),
              v.description('A list of applications using the SDK version'),
            ),
          }),
        ),
        v.description('A list of SDKs'),
      ),
    }),
    v.description('Data about outdated SDKs that should be upgraded.'),
  ),
  v.metadata({ ref: 'outdatedSdksSchema' }),
)

export type OutdatedSdksSchema = v.InferOutput<typeof OutdatedSdksSchemaSchema>

export const ParentFeatureOptionsSchemaSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description(
      'A list of parent feature names available for a given child feature. Features that have their own parents are excluded.',
    ),
  ),
  v.metadata({ ref: 'parentFeatureOptionsSchema' }),
)

export type ParentFeatureOptionsSchema = v.InferOutput<typeof ParentFeatureOptionsSchemaSchema>

export const ParentVariantOptionsSchemaSchema = v.pipe(
  v.pipe(
    v.array(v.string()),
    v.description(
      'A list of parent variant names available for a given parent feature. This list includes strategy variants and feature environment variants.',
    ),
  ),
  v.metadata({ ref: 'parentVariantOptionsSchema' }),
)

export type ParentVariantOptionsSchema = v.InferOutput<typeof ParentVariantOptionsSchemaSchema>

export const PasswordSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      password: v.pipe(
        v.string(),
        v.description('The new password to change or validate.'),
        v.metadata({ examples: ['k!5As3HquUrQ'] }),
      ),
      oldPassword: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The old password the user is changing. This field is for the non-admin users changing their own password.',
          ),
          v.metadata({ examples: ['Oldk!5As3HquUrQ'] }),
        ),
      ),
      confirmPassword: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The confirmation of the new password. This field is for the non-admin users changing their own password.',
          ),
          v.metadata({ examples: ['k!5As3HquUrQ'] }),
        ),
      ),
    }),
    v.description('Fields used to create new password or update old password'),
  ),
  v.metadata({ ref: 'passwordSchema' }),
)

export type PasswordSchema = v.InferOutput<typeof PasswordSchemaSchema>

export const PatSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          "The PAT's ID. PAT IDs are incrementing integers. In other words, a more recently created PAT will always have a higher ID than an older one.",
        ),
        v.metadata({ examples: [1] }),
      ),
      secret: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The token used for authentication. It is automatically generated by Unleash when the PAT is created and that is the only time this property is returned.',
          ),
          v.metadata({ examples: ['user:xyzrandomstring'] }),
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time of when the PAT was created.'),
        v.metadata({ examples: ['2023-04-19T08:15:14.000Z'] }),
      ),
      seenAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'When the PAT was last seen/used to authenticate with. `null` if it has not been used yet.',
          ),
          v.metadata({ examples: ['2023-04-19T08:15:14.000Z'] }),
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the user this PAT belongs to.'),
          v.metadata({ examples: [1337] }),
        ),
      ),
      expiryWarning: v.optional(
        v.pipe(
          v.picklist(['expires-soon', 'expired']),
          v.description(
            'A warning about the expiration of this PAT, absent when there is nothing to warn about. `expires-soon` means the PAT is past the middle of its lifetime and expires within one of the configured `tokenExpiryNotificationDays` lead times; `expired` means it is no longer usable.',
          ),
          v.metadata({ examples: ['expires-soon'] }),
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description("The PAT's description."),
        v.metadata({ examples: ['user:xyzrandomstring'] }),
      ),
      expiresAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("The PAT's expiration date."),
        v.metadata({ examples: ['2023-04-19T08:15:14.000Z'] }),
      ),
    }),
    v.description(
      'Describes a [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PAT. PATs are automatically scoped to the authenticated user.',
    ),
  ),
  v.metadata({ ref: 'patSchema' }),
)

export type PatSchema = v.InferOutput<typeof PatSchemaSchema>

export const PatchSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      path: v.pipe(
        v.string(),
        v.description('The path to the property to operate on'),
        v.metadata({ examples: ['/type'] }),
      ),
      op: v.pipe(
        v.picklist(['add', 'remove', 'replace', 'copy', 'move', 'test']),
        v.description('The kind of operation to perform'),
        v.metadata({ examples: ['replace'] }),
      ),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description('The target to move or copy from, if performing one of those operations'),
          v.metadata({ examples: ['/type'] }),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.any(),
          v.description('The value to add or replace, if performing one of those operations'),
          v.metadata({ examples: ['kill-switch'] }),
        ),
      ),
    }),
    v.description('A [JSON patch](https://www.rfc-editor.org/rfc/rfc6902) operation description'),
  ),
  v.metadata({ ref: 'patchSchema' }),
)

export type PatchSchema = v.InferOutput<typeof PatchSchemaSchema>

export const PatchesSchemaSchema = v.pipe(
  v.pipe(v.array(PatchSchemaSchema), v.description('A list of patches')),
  v.metadata({ ref: 'patchesSchema' }),
)

export type PatchesSchema = v.InferOutput<typeof PatchesSchemaSchema>

export const PatsSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ pats: v.pipe(v.array(PatSchemaSchema), v.description('A collection of PATs.')) }),
    ),
    v.description(
      'Contains a collection of [personal access tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PATs. PATs are automatically scoped to the authenticated user.',
    ),
  ),
  v.metadata({ ref: 'patsSchema' }),
)

export type PatsSchema = v.InferOutput<typeof PatsSchemaSchema>

export const PersonalDashboardProjectDetailsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      insights: v.pipe(
        v.strictObject({
          avgHealthCurrentWindow: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description("The project's average health score over the last 4 weeks"),
            v.metadata({ examples: [80] }),
          ),
          avgHealthPastWindow: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description("The project's average health score over the previous 4-week window"),
            v.metadata({ examples: [70] }),
          ),
          totalFlags: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The current number of non-archived flags'),
            v.metadata({ examples: [100] }),
          ),
          activeFlags: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The number of active flags that are not stale or potentially stale'),
            v.metadata({ examples: [98] }),
          ),
          staleFlags: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The current number of flags that have been manually marked as stale'),
            v.metadata({ examples: [0] }),
          ),
          potentiallyStaleFlags: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The number of potentially stale flags as calculated by Unleash'),
            v.metadata({ examples: [2] }),
          ),
          health: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Use `technicalDebt` instead.'),
            v.metadata({ examples: [80], deprecated: true }),
          ),
          technicalDebt: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
            v.description(
              "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
            ),
            v.metadata({ examples: [25] }),
          ),
        }),
        v.description(
          'Insights for the project, including flag data and project health information.',
        ),
      ),
      onboardingStatus: OnboardingStatusSchemaSchema,
      latestEvents: v.pipe(
        v.array(
          v.pipe(
            v.strictObject({
              id: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('The ID of the event.'),
              ),
              summary: v.pipe(
                v.nullable(v.string()),
                v.description('**[Experimental]** A markdown-formatted summary of the event.'),
              ),
              createdBy: v.pipe(
                v.string(),
                v.description('Which user created this event'),
                v.metadata({ examples: ['johndoe'] }),
              ),
              createdByImageUrl: v.pipe(
                v.string(),
                v.description('URL used for the user profile image of the event author'),
                v.metadata({ examples: ['https://example.com/242x200.png'] }),
              ),
              createdAt: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('When the event was recorded'),
                v.metadata({ examples: ['2021-09-01T12:00:00Z'] }),
              ),
            }),
            v.description('An event summary'),
          ),
        ),
        v.description('The latest events for the project.'),
      ),
      owners: v.pipe(
        v.union([
          v.pipe(
            v.array(
              v.union([
                v.object({
                  ownerType: v.literal('user'),
                  name: v.pipe(v.string(), v.metadata({ examples: ['User Name'] })),
                  imageUrl: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.metadata({ examples: ['https://example.com/image.jpg'] }),
                    ),
                  ),
                  email: v.optional(
                    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['user@example.com'] })),
                  ),
                }),
                v.object({
                  ownerType: v.literal('group'),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Group Name'] })),
                }),
              ]),
            ),
            v.minLength(1),
          ),
          v.pipe(v.array(v.object({ ownerType: v.literal('system') })), v.length(1)),
        ]),
        v.description(
          'The users and/or groups that have the "owner" role in this project. If no such users or groups exist, the list will contain the "system" owner instead.',
        ),
      ),
      roles: v.pipe(
        v.array(
          v.pipe(
            v.strictObject({
              name: v.pipe(
                v.string(),
                v.description('The name of the role'),
                v.metadata({ examples: ['Owner'] }),
              ),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The id of the role'),
                v.metadata({ examples: [4] }),
              ),
              type: v.pipe(
                v.picklist(['custom', 'project']),
                v.description('The type of the role'),
                v.metadata({ examples: ['project'] }),
              ),
            }),
            v.description('An Unleash role.'),
          ),
        ),
        v.description('The list of roles that the user has in this project.'),
      ),
    }),
    v.description('Project details in personal dashboard'),
  ),
  v.metadata({ ref: 'personalDashboardProjectDetailsSchema' }),
)

export type PersonalDashboardProjectDetailsSchema = v.InferOutput<
  typeof PersonalDashboardProjectDetailsSchemaSchema
>

export const PersonalDashboardSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      admins: v.pipe(
        v.array(
          v.object({
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The user ID.'),
              v.metadata({ examples: [1] }),
            ),
            name: v.optional(
              v.pipe(
                v.string(),
                v.description("The user's name."),
                v.metadata({ examples: ['Ash Ketchum'] }),
              ),
            ),
            username: v.optional(
              v.pipe(
                v.string(),
                v.description("The user's username."),
                v.metadata({ examples: ['pokémaster13'] }),
              ),
            ),
            imageUrl: v.optional(
              v.pipe(v.string(), v.metadata({ examples: ['https://example.com/peek-at-you.jpg'] })),
            ),
            email: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user@example.com'] }))),
          }),
        ),
        v.description('Users with the admin role in Unleash.'),
      ),
      projectOwners: v.pipe(
        v.array(
          v.object({
            ownerType: v.pipe(
              v.literal('user'),
              v.description('The type of the owner; will always be `user`.'),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                "The name displayed for the user. Can be the user's name, username, or email, depending on what they have provided.",
              ),
              v.metadata({ examples: ['User Name'] }),
            ),
            imageUrl: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description("The URL of the user's profile image."),
                v.metadata({ examples: ['https://example.com/image.jpg'] }),
              ),
            ),
            email: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description("The user's email address."),
                v.metadata({ examples: ['user@example.com'] }),
              ),
            ),
          }),
        ),
        v.description(
          'Users with the project owner role in Unleash. Only contains owners of projects that are visible to the user.',
        ),
      ),
      projects: v.pipe(
        v.array(
          v.strictObject({
            id: v.pipe(
              v.string(),
              v.description('The id of the project'),
              v.metadata({ examples: ['my-project-id'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('The name of the project'),
              v.metadata({ examples: ['My Project'] }),
            ),
            health: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description('Use `technicalDebt` instead.'),
              v.metadata({ examples: [50], deprecated: true }),
            ),
            technicalDebt: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
              v.description(
                "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
              ),
              v.metadata({ examples: [25] }),
            ),
            memberCount: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description('The number of members this project has'),
              v.metadata({ examples: [4] }),
            ),
            featureCount: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description('The number of features this project has'),
              v.metadata({ examples: [10] }),
            ),
          }),
        ),
        v.description(
          'A list of projects that a user participates in with any role e.g. member or owner or any custom role',
        ),
      ),
      flags: v.pipe(
        v.array(
          v.strictObject({
            name: v.pipe(
              v.string(),
              v.description('The name of the flag'),
              v.metadata({ examples: ['my-flag'] }),
            ),
            project: v.pipe(
              v.string(),
              v.description('The id of the feature project'),
              v.metadata({ examples: ['my-project-id'] }),
            ),
            type: v.pipe(
              v.string(),
              v.description('The type of the feature flag'),
              v.metadata({ examples: ['release'] }),
            ),
          }),
        ),
        v.description('A list of flags a user created or favorited'),
      ),
    }),
    v.description('Project and flags relevant to the user'),
  ),
  v.metadata({ ref: 'personalDashboardSchema' }),
)

export type PersonalDashboardSchema = v.InferOutput<typeof PersonalDashboardSchemaSchema>

export const PlaygroundFeatureRequestSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      environment: v.pipe(
        v.string(),
        v.description('The environment to evaluate the feature flag in.'),
        v.metadata({ examples: ['development'] }),
      ),
      context: SdkContextSchemaSchema,
    }),
    v.description('Data for the playground API to evaluate a single feature flag'),
  ),
  v.metadata({ ref: 'playgroundFeatureRequestSchema' }),
)

export type PlaygroundFeatureRequestSchema = v.InferOutput<
  typeof PlaygroundFeatureRequestSchemaSchema
>

export const PlaygroundFeatureSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description("The feature's name."),
        v.metadata({ examples: ['my-feature'] }),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('The ID of the project that contains this feature.'),
        v.metadata({ examples: ['my-project'] }),
      ),
      strategies: v.pipe(
        v.strictObject({
          result: v.pipe(
            v.union([v.boolean(), v.literal('unknown')]),
            v.description(
              "The cumulative results of all the feature's strategies. Can be `true`,\n                                  `false`, or `unknown`.\n                                  This property will only be `unknown`\n                                  if one or more of the strategies can't be fully evaluated and the rest of the strategies\n                                  all resolve to `false`.",
            ),
          ),
          data: v.pipe(
            v.array(PlaygroundStrategySchemaSchema),
            v.description('The strategies that apply to this feature.'),
          ),
        }),
        v.description(
          "The feature's applicable strategies and cumulative results of the strategies",
        ),
      ),
      hasUnsatisfiedDependency: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the feature has a parent dependency that is not satisfied'),
        ),
      ),
      isEnabledInCurrentEnvironment: v.pipe(
        v.boolean(),
        v.description(
          'Whether the feature is active and would be evaluated in the provided environment in a normal SDK context.',
        ),
      ),
      isEnabled: v.pipe(
        v.boolean(),
        v.description(
          "Whether this feature is enabled or not in the current environment.\n                          If a feature can't be fully evaluated (that is, `strategies.result` is `unknown`),\n                          this will be `false` to align with how client SDKs treat unresolved feature states.",
        ),
        v.metadata({ examples: [true] }),
      ),
      variant: v.pipe(
        v.nullable(
          v.strictObject({
            name: v.pipe(
              v.string(),
              v.description(
                "The variant's name. If there is no variant or if the flag is disabled, this will be `disabled`",
              ),
              v.metadata({ examples: ['red-variant'] }),
            ),
            enabled: v.pipe(
              v.boolean(),
              v.description(
                "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
              ),
            ),
            payload: v.optional(
              v.pipe(
                v.strictObject({
                  type: v.pipe(v.string(), v.description('The format of the payload.')),
                  value: v.pipe(
                    v.string(),
                    v.description('The payload value stringified.'),
                    v.metadata({ examples: ['{"property": "value"}'] }),
                  ),
                }),
                v.description('An optional payload attached to the variant.'),
              ),
            ),
            feature_enabled: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Use `featureEnabled` instead.'),
                v.metadata({ examples: [true] }),
              ),
            ),
            featureEnabled: v.optional(
              v.pipe(
                v.boolean(),
                v.description('Whether the feature is enabled or not.'),
                v.metadata({ examples: [true], deprecated: true }),
              ),
            ),
          }),
        ),
        v.description(
          "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of thefeature's defined variants.",
        ),
        v.metadata({ examples: [{ name: 'green', enabled: true }] }),
      ),
      variants: v.pipe(v.array(VariantSchemaSchema), v.description('The feature variants.')),
    }),
    v.description('A simplified feature flag model intended for the Unleash playground.'),
  ),
  v.metadata({ ref: 'playgroundFeatureSchema' }),
)

export type PlaygroundFeatureSchema = v.InferOutput<typeof PlaygroundFeatureSchemaSchema>

export const PlaygroundFeatureResponseSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      input: v.pipe(
        PlaygroundFeatureRequestSchemaSchema,
        v.description('The given input used to evaluate the feature.'),
      ),
      feature: v.pipe(PlaygroundFeatureSchemaSchema, v.description('The evaluated feature.')),
    }),
    v.description('The state of a single feature given the provided input.'),
  ),
  v.metadata({ ref: 'playgroundFeatureResponseSchema' }),
)

export type PlaygroundFeatureResponseSchema = v.InferOutput<
  typeof PlaygroundFeatureResponseSchemaSchema
>

export const PlaygroundRequestSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      environment: v.pipe(
        v.string(),
        v.description('The environment to evaluate feature flags in.'),
        v.metadata({ examples: ['development'] }),
      ),
      projects: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.array(v.string()),
              v.description('A list of projects to check for feature flags in.'),
              v.metadata({ examples: [['my-project']] }),
            ),
            v.pipe(v.literal('*'), v.description('Check feature flags in all projects.')),
          ]),
          v.description('A list of projects to check for feature flags in.'),
        ),
      ),
      context: SdkContextSchemaSchema,
    }),
    v.description('Data for the playground API to evaluate feature flags'),
  ),
  v.metadata({ ref: 'playgroundRequestSchema' }),
)

export type PlaygroundRequestSchema = v.InferOutput<typeof PlaygroundRequestSchemaSchema>

export const PlaygroundResponseSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      input: v.pipe(
        PlaygroundRequestSchemaSchema,
        v.description('The given input used to evaluate the features.'),
      ),
      features: v.pipe(
        v.array(PlaygroundFeatureSchemaSchema),
        v.description('The list of features that have been evaluated.'),
      ),
    }),
    v.description('The state of all features given the provided input.'),
  ),
  v.metadata({ ref: 'playgroundResponseSchema' }),
)

export type PlaygroundResponseSchema = v.InferOutput<typeof PlaygroundResponseSchemaSchema>

export const RoleSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The role id'),
        v.metadata({ examples: [9] }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'A role can either be a global root role (applies to all projects) or a project role',
        ),
        v.metadata({ examples: ['root'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the role'),
        v.metadata({ examples: ['Editor'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description("A more detailed description of the role and what use it's intended for"),
          v.metadata({
            examples: [
              'Users with the editor role have access to most features in Unleash but can not manage users and roles in the global scope. Editors will be added as project owners when creating projects and get superuser rights within the context of these projects. Users with the editor role will also get access to most permissions on the default project by default.',
            ],
          }),
        ),
      ),
      project: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('What project the role belongs to'),
          v.metadata({ examples: ['default'] }),
        ),
      ),
    }),
    v.description(
      'A role holds permissions to allow Unleash to decide what actions a role holder is allowed to perform',
    ),
  ),
  v.metadata({ ref: 'roleSchema' }),
)

export type RoleSchema = v.InferOutput<typeof RoleSchemaSchema>

export const ProfileSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      rootRole: RoleSchemaSchema,
      projects: v.pipe(
        v.array(v.string()),
        v.description('Which projects this user is a member of'),
        v.metadata({ examples: [['my-projectA', 'my-projectB']] }),
      ),
      groups: v.pipe(
        v.array(GroupItemSchemaSchema),
        v.description('Experimental: Which groups this user is a member of'),
        v.metadata({ examples: [[]] }),
      ),
      subscriptions: v.pipe(
        v.array(v.string()),
        v.description('Which email subscriptions this user is subscribed to'),
        v.metadata({ examples: [['productivity-report']] }),
      ),
      features: v.pipe(
        v.array(FeatureSchemaSchema),
        v.description('Deprecated, always returns empty array'),
        v.metadata({ examples: [[]] }),
      ),
      canChangePassword: v.pipe(
        v.boolean(),
        v.description('Whether the current user has a local password that can be changed.'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description('User profile overview'),
  ),
  v.metadata({ ref: 'profileSchema' }),
)

export type ProfileSchema = v.InferOutput<typeof ProfileSchemaSchema>

export const ProjectActivitySchemaSchema = v.pipe(
  v.pipe(
    v.array(
      v.strictObject({
        date: v.pipe(
          v.string(),
          v.description('Activity date'),
          v.metadata({ examples: ['2022-12-14'] }),
        ),
        count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Activity count'),
        ),
      }),
    ),
    v.description(
      'An array of project activity information. Each item contains a date and the total number of activities for that date.',
    ),
  ),
  v.metadata({ ref: 'projectActivitySchema' }),
)

export type ProjectActivitySchema = v.InferOutput<typeof ProjectActivitySchemaSchema>

export const ProjectApplicationSdkSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('Name of the SDK package that the application is using.'),
        v.metadata({ examples: ['unleash-client-node'] }),
      ),
      versions: v.pipe(
        v.array(v.string()),
        v.description('The versions of the SDK that the application is using.'),
        v.metadata({ examples: [['4.1.1']] }),
      ),
    }),
    v.description('A project application instance SDK.'),
  ),
  v.metadata({ ref: 'projectApplicationSdkSchema' }),
)

export type ProjectApplicationSdkSchema = v.InferOutput<typeof ProjectApplicationSdkSchemaSchema>

export const ProjectApplicationSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the application that is using the SDK. This is the same as the appName in the SDK configuration.',
        ),
      ),
      environments: v.pipe(
        v.array(v.string()),
        v.description(
          'The environments that the application is using. This is the same as the environment in the SDK configuration.',
        ),
        v.metadata({ examples: [['development', 'production']] }),
      ),
      instances: v.pipe(
        v.array(v.string()),
        v.description('The instances of the application that are using the SDK.'),
        v.metadata({ examples: [['prod-b4ca', 'prod-ac8a']] }),
      ),
      sdks: v.pipe(
        v.array(ProjectApplicationSdkSchemaSchema),
        v.description('The SDKs that the application is using.'),
      ),
    }),
    v.description('A project application instance.'),
  ),
  v.metadata({ ref: 'projectApplicationSchema' }),
)

export type ProjectApplicationSchema = v.InferOutput<typeof ProjectApplicationSchemaSchema>

export const ProjectApplicationsSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of project applications.'),
        v.metadata({ examples: [50] }),
      ),
      applications: v.pipe(
        v.array(ProjectApplicationSchemaSchema),
        v.description('All applications defined for a specific project.'),
      ),
    }),
    v.description('A list of project applications'),
  ),
  v.metadata({ ref: 'projectApplicationsSchema' }),
)

export type ProjectApplicationsSchema = v.InferOutput<typeof ProjectApplicationsSchemaSchema>

export const ProjectDoraMetricsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      projectAverage: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The average time it takes a feature flag to be enabled in production. The measurement unit is days.',
          ),
        ),
      ),
      features: v.pipe(
        v.array(DoraFeaturesSchemaSchema),
        v.description(
          'An array of objects containing feature flag name and timeToProduction values. The measurement unit of timeToProduction is days.',
        ),
      ),
    }),
    v.description('A projects dora metrics'),
  ),
  v.metadata({ ref: 'projectDoraMetricsSchema' }),
)

export type ProjectDoraMetricsSchema = v.InferOutput<typeof ProjectDoraMetricsSchemaSchema>

export const ProjectFeatureEnvironmentSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('The name of the environment'),
        v.metadata({ examples: ['my-dev-env'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the environment'),
        v.metadata({ examples: ['development'] }),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description('`true` if the feature is enabled for the environment, otherwise `false`.'),
        v.metadata({ examples: [true] }),
      ),
      sortOrder: v.pipe(
        v.number(),
        v.description('The sort order of the feature environment in the feature environments list'),
        v.metadata({ examples: [3] }),
      ),
      variantCount: v.pipe(v.number(), v.description('The number of defined variants')),
      lastSeenAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The date when metrics where last collected for the feature environment'),
        v.metadata({ examples: ['2023-01-28T16:21:39.975Z'] }),
      ),
      hasStrategies: v.optional(
        v.pipe(v.boolean(), v.description('Whether the feature has any strategies defined.')),
      ),
      hasEnabledStrategies: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the feature has any enabled strategies defined.'),
        ),
      ),
    }),
    v.description('A detailed description of the feature environment'),
  ),
  v.metadata({ ref: 'projectFeatureEnvironmentSchema' }),
)

export type ProjectFeatureEnvironmentSchema = v.InferOutput<
  typeof ProjectFeatureEnvironmentSchemaSchema
>

export const ProjectFeatureSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('Unique feature name'),
        v.metadata({ examples: ['disable-comments'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
        ),
        v.metadata({ examples: ['kill-switch'] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('Detailed description of the feature'),
        v.metadata({
          examples: ['Controls disabling of the comments section in case of an incident'],
        }),
      ),
      stale: v.pipe(
        v.boolean(),
        v.description(
          '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
        ),
        v.metadata({ examples: [false] }),
      ),
      favorite: v.pipe(
        v.boolean(),
        v.description('`true` if the feature was favorited, otherwise `false`.'),
        v.metadata({ examples: [true] }),
      ),
      impressionData: v.pipe(
        v.boolean(),
        v.description(
          '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
        ),
        v.metadata({ examples: [false] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date the feature was created'),
        v.metadata({ examples: ['2023-01-28T15:21:39.975Z'] }),
      ),
      environments: v.pipe(
        v.array(ProjectFeatureEnvironmentSchemaSchema),
        v.description('The list of environments where the feature can be used'),
      ),
      tags: v.optional(
        v.pipe(v.nullable(v.array(TagSchemaSchema)), v.description('The list of feature tags')),
      ),
    }),
    v.description('A project feature flag definition'),
  ),
  v.metadata({ ref: 'projectFeatureSchema' }),
)

export type ProjectFeatureSchema = v.InferOutput<typeof ProjectFeatureSchemaSchema>

export const ProjectFeaturesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("The version of the feature's schema"),
      ),
      features: v.pipe(v.array(ProjectFeatureSchemaSchema), v.description('A list of features')),
    }),
    v.description('A list of features in a project'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'projectFeaturesSchema' }),
)

export type ProjectFeaturesSchema = v.InferOutput<typeof ProjectFeaturesSchemaSchema>

export const ProjectFlagCreatorsSchemaSchema = v.pipe(
  v.pipe(
    v.array(
      v.strictObject({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The user id.'),
          v.metadata({ examples: [50] }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
          ),
          v.metadata({ examples: ['User'] }),
        ),
      }),
    ),
    v.description('A list of project flag creators'),
  ),
  v.metadata({ ref: 'projectFlagCreatorsSchema' }),
)

export type ProjectFlagCreatorsSchema = v.InferOutput<typeof ProjectFlagCreatorsSchemaSchema>

export const ProjectInsightsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      stats: v.pipe(ProjectStatsSchemaSchema, v.description('Project statistics')),
      health: v.pipe(
        v.object({
          rating: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
            ),
            v.metadata({ examples: [95] }),
          ),
          activeCount: v.pipe(
            v.number(),
            v.description('The number of active feature flags.'),
            v.metadata({ examples: [12] }),
          ),
          potentiallyStaleCount: v.pipe(
            v.number(),
            v.description('The number of potentially stale feature flags.'),
            v.metadata({ examples: [5] }),
          ),
          staleCount: v.pipe(
            v.number(),
            v.description('The number of stale feature flags.'),
            v.metadata({ examples: [10] }),
          ),
        }),
        v.description('Use `technicalDebt` instead. Summary of the project health'),
        v.metadata({ deprecated: true }),
      ),
      technicalDebt: v.pipe(
        v.object({
          rating: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
            v.description(
              "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
            ),
            v.metadata({ examples: [25] }),
          ),
          activeCount: v.pipe(
            v.number(),
            v.description('The number of active feature flags.'),
            v.metadata({ examples: [12] }),
          ),
          potentiallyStaleCount: v.pipe(
            v.number(),
            v.description('The number of potentially stale feature flags.'),
            v.metadata({ examples: [5] }),
          ),
          staleCount: v.pipe(
            v.number(),
            v.description('The number of stale feature flags.'),
            v.metadata({ examples: [10] }),
          ),
        }),
        v.description('Summary of the projects technical debt'),
      ),
      leadTime: v.pipe(ProjectDoraMetricsSchemaSchema, v.description('Lead time (DORA) metrics')),
      featureTypeCounts: v.pipe(
        v.array(FeatureTypeCountSchemaSchema),
        v.description('The number of features of each type'),
      ),
      members: v.pipe(
        v.object({
          currentMembers: v.pipe(
            v.number(),
            v.description('The number of total project members'),
            v.metadata({ examples: [10] }),
          ),
          change: v.pipe(
            v.number(),
            v.description(
              'The change in the number of project members compared to the previous month',
            ),
            v.metadata({ examples: [10] }),
          ),
        }),
        v.description('Active/inactive users summary'),
      ),
    }),
    v.description(
      'A high-level overview of a project insights. It contains information such as project statistics, overall health, types of flags, members overview, change requests overview.',
    ),
  ),
  v.metadata({ ref: 'projectInsightsSchema' }),
)

export type ProjectInsightsSchema = v.InferOutput<typeof ProjectInsightsSchemaSchema>

export const ProjectLinkTemplateSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      title: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The title of the link.'),
          v.metadata({ examples: ['Code search'] }),
        ),
      ),
      urlTemplate: v.pipe(
        v.string(),
        v.description(
          'The URL to use as a template. Can contain {{project}} or {{feature}} as placeholders.',
        ),
        v.metadata({
          examples: [
            'https://github.com/search?type=code&q=repo%3AUnleash%2F{{project}}+{{feature}}',
          ],
        }),
      ),
    }),
    v.description('A template for a link that can be automatically added to new feature flags.'),
  ),
  v.metadata({ ref: 'projectLinkTemplateSchema' }),
)

export type ProjectLinkTemplateSchema = v.InferOutput<typeof ProjectLinkTemplateSchemaSchema>

export const ProjectOverviewSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      stats: v.optional(v.pipe(ProjectStatsSchemaSchema, v.description('Project statistics'))),
      version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The schema version used to describe the project overview'),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of this project'),
        v.metadata({ examples: ['dx-squad'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Additional information about the project'),
          v.metadata({ examples: ['DX squad feature release'] }),
        ),
      ),
      defaultStickiness: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
          ),
          v.metadata({ examples: ['userId'] }),
        ),
      ),
      mode: v.optional(
        v.pipe(
          v.picklist(['open', 'protected', 'private']),
          v.description(
            "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
          ),
          v.metadata({ examples: ['open'] }),
        ),
      ),
      featureLimit: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description(
            'A limit on the number of features allowed in the project. Null if no limit.',
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      featureNaming: v.optional(CreateFeatureNamingPatternSchemaSchema),
      linkTemplates: v.optional(
        v.pipe(
          v.array(ProjectLinkTemplateSchemaSchema),
          v.description(
            'A list of templates for links that will be automatically added to new feature flags.',
          ),
        ),
      ),
      members: v.optional(
        v.pipe(
          v.number(),
          v.description('The number of members this project has'),
          v.metadata({ examples: [4] }),
        ),
      ),
      health: v.optional(
        v.pipe(
          v.number(),
          v.description('Use `technicalDebt` instead.'),
          v.metadata({ examples: [50], deprecated: true }),
        ),
      ),
      technicalDebt: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
          v.description(
            "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
          ),
          v.metadata({ examples: [25] }),
        ),
      ),
      environments: v.optional(
        v.pipe(
          v.array(ProjectEnvironmentSchemaSchema),
          v.description('The environments that are enabled for this project'),
          v.metadata({
            examples: [
              [
                { environment: 'development' },
                {
                  environment: 'production',
                  defaultStrategy: {
                    name: 'flexibleRollout',
                    constraints: [],
                    parameters: {
                      rollout: '50',
                      stickiness: 'customAppName',
                      groupId: 'stickyFlag',
                    },
                  },
                },
              ],
            ],
          }),
        ),
      ),
      featureTypeCounts: v.optional(
        v.pipe(
          v.array(FeatureTypeCountSchemaSchema),
          v.description('The number of features of each type that are in this project'),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the project was last updated.'),
          v.metadata({ examples: ['2023-02-10T08:36:35.262Z'] }),
        ),
      ),
      archivedAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the project was archived.'),
          v.metadata({ examples: ['2023-02-10T08:36:35.262Z'] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the project was created.'),
          v.metadata({ examples: ['2023-02-10T08:36:35.262Z'] }),
        ),
      ),
      favorite: v.optional(
        v.pipe(
          v.boolean(),
          v.description('`true` if the project was favorited, otherwise `false`.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      onboardingStatus: OnboardingStatusSchemaSchema,
    }),
    v.description(
      'A high-level overview of a project. It contains information such as project statistics, the name of the project, what members and what features it contains, etc.',
    ),
  ),
  v.metadata({ ref: 'projectOverviewSchema' }),
)

export type ProjectOverviewSchema = v.InferOutput<typeof ProjectOverviewSchemaSchema>

export const ProjectSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('The id of this project'),
        v.metadata({ examples: ['dx-squad'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of this project'),
        v.metadata({ examples: ['DX-Squad'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Additional information about the project'),
          v.metadata({ examples: ['DX squad feature release'], deprecated: true }),
        ),
      ),
      health: v.optional(
        v.pipe(
          v.number(),
          v.description("An indicator of the project's health on a scale from 0 to 100"),
          v.metadata({ examples: [50], deprecated: true }),
        ),
      ),
      technicalDebt: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
          v.description(
            "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
          ),
          v.metadata({ examples: [25], deprecated: true }),
        ),
      ),
      featureCount: v.optional(
        v.pipe(
          v.number(),
          v.description('The number of features this project has'),
          v.metadata({ examples: [10] }),
        ),
      ),
      staleFeatureCount: v.optional(
        v.pipe(
          v.number(),
          v.description('The number of stale features this project has'),
          v.metadata({ examples: [10], deprecated: true }),
        ),
      ),
      potentiallyStaleFeatureCount: v.optional(
        v.pipe(
          v.number(),
          v.description('The number of potentially stale features this project has'),
          v.metadata({ examples: [10], deprecated: true }),
        ),
      ),
      memberCount: v.optional(
        v.pipe(
          v.number(),
          v.description('The number of members this project has'),
          v.metadata({ examples: [4] }),
        ),
      ),
      cleanupCount: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The number of features in this project that have completed their lifecycle and are ready for cleanup',
          ),
          v.metadata({ examples: [3] }),
        ),
      ),
      onboardingStatus: v.optional(OnboardingStatusSchemaSchema),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When this project was created.'),
          v.metadata({ examples: ['2023-07-27T12:12:28Z'] }),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When this project was last updated.'),
          v.metadata({ examples: ['2023-07-28T12:12:28Z'], deprecated: true }),
        ),
      ),
      lastUpdatedAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When this project was last updated.'),
          v.metadata({ examples: ['2023-07-28T12:12:28Z'] }),
        ),
      ),
      archivedAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When this project was archived.'),
          v.metadata({ examples: ['2023-07-28T12:12:28Z'] }),
        ),
      ),
      favorite: v.optional(
        v.pipe(
          v.boolean(),
          v.description('`true` if the project was favorited, otherwise `false`.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      mode: v.optional(
        v.pipe(
          v.picklist(['open', 'protected', 'private']),
          v.description(
            "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
          ),
          v.metadata({ examples: ['open'] }),
        ),
      ),
      defaultStickiness: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
          ),
          v.metadata({ examples: ['userId'], deprecated: true }),
        ),
      ),
      avgTimeToProduction: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
          ),
          v.metadata({ examples: [10], deprecated: true }),
        ),
      ),
      lastReportedFlagUsage: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'Across all flags in your project this is the last time usage metrics where reported from connected applications.',
          ),
          v.metadata({ examples: ['2023-07-28T12:12:28Z'] }),
        ),
      ),
      owners: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.array(
                v.union([
                  v.object({
                    ownerType: v.literal('user'),
                    name: v.pipe(v.string(), v.metadata({ examples: ['User Name'] })),
                    imageUrl: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.metadata({ examples: ['https://example.com/image.jpg'] }),
                      ),
                    ),
                    email: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.metadata({ examples: ['user@example.com'] }),
                      ),
                    ),
                  }),
                  v.object({
                    ownerType: v.literal('group'),
                    name: v.pipe(v.string(), v.metadata({ examples: ['Group Name'] })),
                  }),
                ]),
              ),
              v.minLength(1),
            ),
            v.pipe(v.array(v.object({ ownerType: v.literal('system') })), v.length(1)),
          ]),
          v.description(
            'The users and/or groups that have the "owner" role in this project. If no such users or groups exist, the list will contain the "system" owner instead.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
    }),
    v.description('A definition of the project used for projects listing purposes'),
  ),
  v.metadata({ ref: 'projectSchema' }),
)

export type ProjectSchema = v.InferOutput<typeof ProjectSchemaSchema>

export const ProjectStatusSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      activityCountByDate: v.pipe(
        ProjectActivitySchemaSchema,
        v.description(
          'Array of activity records with date and count, representing the project’s daily activity statistics.',
        ),
      ),
      health: v.pipe(
        v.strictObject({
          current: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              "The project's current health score, based on the ratio of healthy flags to stale and potentially stale flags.",
            ),
            v.metadata({ examples: [100] }),
          ),
        }),
        v.description("Information about the project's health rating"),
      ),
      technicalDebt: v.pipe(
        v.strictObject({
          current: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
            v.description(
              "The project's current health score, based on the ratio of healthy flags to stale and potentially stale flags.",
            ),
            v.metadata({ examples: [100] }),
          ),
        }),
        v.description("Information about the project's health rating"),
      ),
      resources: v.pipe(
        v.strictObject({
          apiTokens: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The number of API tokens created specifically for this project.'),
          ),
          members: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'The number of users who have been granted roles in this project. Does not include users who have access via groups.',
            ),
          ),
          segments: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The number of segments that are scoped to this project.'),
          ),
        }),
        v.description('Key resources within the project'),
      ),
      staleFlags: v.pipe(
        v.strictObject({
          total: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              'The total number of flags in this project that are stale or potentially stale.',
            ),
          ),
        }),
        v.description('Information on stale and potentially stale flags in this project.'),
      ),
      lifecycleSummary: v.pipe(
        v.strictObject({
          initial: v.pipe(
            v.strictObject({
              averageDays: v.pipe(
                v.nullable(v.number()),
                v.description(
                  "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
                ),
                v.metadata({ examples: [5] }),
              ),
              currentFlags: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of feature flags currently in a stage in this project.'),
                v.metadata({ examples: [10] }),
              ),
            }),
            v.description('Statistics on feature flags in a given stage in this project.'),
          ),
          preLive: v.pipe(
            v.strictObject({
              averageDays: v.pipe(
                v.nullable(v.number()),
                v.description(
                  "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
                ),
                v.metadata({ examples: [5] }),
              ),
              currentFlags: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of feature flags currently in a stage in this project.'),
                v.metadata({ examples: [10] }),
              ),
            }),
            v.description('Statistics on feature flags in a given stage in this project.'),
          ),
          live: v.pipe(
            v.strictObject({
              averageDays: v.pipe(
                v.nullable(v.number()),
                v.description(
                  "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
                ),
                v.metadata({ examples: [5] }),
              ),
              currentFlags: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of feature flags currently in a stage in this project.'),
                v.metadata({ examples: [10] }),
              ),
            }),
            v.description('Statistics on feature flags in a given stage in this project.'),
          ),
          completed: v.pipe(
            v.strictObject({
              averageDays: v.pipe(
                v.nullable(v.number()),
                v.description(
                  "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
                ),
                v.metadata({ examples: [5] }),
              ),
              currentFlags: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of feature flags currently in a stage in this project.'),
                v.metadata({ examples: [10] }),
              ),
            }),
            v.description('Statistics on feature flags in a given stage in this project.'),
          ),
          archived: v.pipe(
            v.strictObject({
              currentFlags: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The number of archived feature flags in this project. If a flag is deleted permanently, it will no longer be counted as part of this statistic.',
                ),
                v.metadata({ examples: [10] }),
              ),
              last30Days: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The number of flags in this project that have been changed over the last 30 days.',
                ),
                v.metadata({ examples: [5] }),
              ),
            }),
            v.description('Information on archived flags in this project.'),
          ),
        }),
        v.description('Feature flag lifecycle statistics for this project.'),
      ),
    }),
    v.description(
      'Schema representing the overall status of a project, including an array of activity records. Each record in the activity array contains a date and a count, providing a snapshot of the project’s activity level over time.',
    ),
  ),
  v.metadata({ ref: 'projectStatusSchema' }),
)

export type ProjectStatusSchema = v.InferOutput<typeof ProjectStatusSchemaSchema>

export const ProjectsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The schema version used to represent the project data.'),
        v.metadata({ examples: [1] }),
      ),
      projects: v.pipe(
        v.array(ProjectSchemaSchema),
        v.description('A list of projects in the Unleash instance'),
      ),
    }),
    v.description('An overview of all the projects in the Unleash instance'),
  ),
  v.metadata({ ref: 'projectsSchema' }),
)

export type ProjectsSchema = v.InferOutput<typeof ProjectsSchemaSchema>

export const PublicSignupTokenCreateSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(v.string(), v.description("The token's name.")),
      expiresAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("The token's expiration date."),
      ),
    }),
    v.description(
      'Used for creating a [public invite link](https://docs.getunleash.io/concepts/public-signup#public-sign-up-tokens)',
    ),
  ),
  v.metadata({ ref: 'publicSignupTokenCreateSchema' }),
)

export type PublicSignupTokenCreateSchema = v.InferOutput<
  typeof PublicSignupTokenCreateSchemaSchema
>

export const PublicSignupTokenSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      secret: v.pipe(
        v.string(),
        v.description(
          'The actual value of the token. This is the part that is used by Unleash to create an invite link',
        ),
        v.metadata({ examples: ['a3c84b25409ea8ca1782ef17f94a42fc'] }),
      ),
      url: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The public signup link for the token. Users who follow this link will be taken to a signup page where they can create an Unleash user.',
        ),
        v.metadata({
          examples: [
            'https://sandbox.getunleash.io/enterprise/new-user?invite=a3c84b25409ea8ca1782ef17f94a42fc',
          ],
        }),
      ),
      name: v.pipe(
        v.string(),
        v.description("The token's name. Only for displaying in the UI"),
        v.metadata({ examples: ['Invite public viewers'] }),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether the token is active. This property will always be `false` for a token that has expired.',
        ),
        v.metadata({ examples: [true] }),
      ),
      expiresAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The time when the token will expire.'),
        v.metadata({ examples: ['2023-04-12T11:13:31.960Z'] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the token was created.'),
        v.metadata({ examples: ['2023-04-12T11:13:31.960Z'] }),
      ),
      createdBy: v.pipe(
        v.nullable(v.string()),
        v.description("The creator's email or username"),
        v.metadata({ examples: ['someone@example.com'] }),
      ),
      users: v.optional(
        v.pipe(
          v.nullable(v.array(UserSchemaSchema)),
          v.description('Array of users that have signed up using the token.'),
        ),
      ),
      role: v.pipe(
        RoleSchemaSchema,
        v.description('Users who sign up using this token will be given this role.'),
      ),
    }),
    v.description(
      'Used for transporting a [public invite link](https://docs.getunleash.io/concepts/public-signup#public-sign-up-tokens)',
    ),
  ),
  v.metadata({ ref: 'publicSignupTokenSchema' }),
)

export type PublicSignupTokenSchema = v.InferOutput<typeof PublicSignupTokenSchemaSchema>

export const PublicSignupTokenUpdateSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        expiresAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description("The token's expiration date."),
          v.metadata({ examples: ['2023-04-11T15:46:56Z'] }),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description('Whether the token is active or not.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    v.description(
      "Used by Unleash for updating a token's expiration date or, when deleting the invite link, it's status",
    ),
  ),
  v.metadata({ ref: 'publicSignupTokenUpdateSchema' }),
)

export type PublicSignupTokenUpdateSchema = v.InferOutput<
  typeof PublicSignupTokenUpdateSchemaSchema
>

export const PublicSignupTokensSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      tokens: v.pipe(
        v.array(PublicSignupTokenSchemaSchema),
        v.description('An array of all the public signup tokens'),
        v.metadata({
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
      ),
    }),
    v.description('A wrapper object containing all the public signup tokens'),
  ),
  v.metadata({ ref: 'publicSignupTokensSchema' }),
)

export type PublicSignupTokensSchema = v.InferOutput<typeof PublicSignupTokensSchemaSchema>

export const PushVariantsSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        variants: v.pipe(
          v.array(VariantSchemaSchema),
          v.description('The variants to write to the provided environments'),
        ),
        environments: v.pipe(
          v.array(v.string()),
          v.description('The enviromnents to write the provided variants to'),
        ),
      }),
    ),
    v.description('Data used when copying variants into a new environment.'),
  ),
  v.metadata({ ref: 'pushVariantsSchema' }),
)

export type PushVariantsSchema = v.InferOutput<typeof PushVariantsSchemaSchema>

export const ReadyCheckSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      health: v.pipe(
        v.literal('GOOD'),
        v.description(
          'The readiness state this Unleash instance is in. GOOD if the server is up and running. If the server is unhealthy you will get an unsuccessful http response.',
        ),
        v.metadata({ examples: ['GOOD'] }),
      ),
    }),
    v.description(
      'Used by service orchestrators to decide whether this Unleash instance should be considered ready to serve requests.',
    ),
  ),
  v.metadata({ ref: 'readyCheckSchema' }),
)

export type ReadyCheckSchema = v.InferOutput<typeof ReadyCheckSchemaSchema>

export const RecordUiErrorSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      errorMessage: v.pipe(v.string(), v.description('The error message')),
      errorStack: v.optional(v.pipe(v.string(), v.description('The stack trace of the error'))),
    }),
    v.description('An object representing an error from the UI'),
  ),
  v.metadata({ ref: 'recordUiErrorSchema' }),
)

export type RecordUiErrorSchema = v.InferOutput<typeof RecordUiErrorSchemaSchema>

export const ReleasePlanTemplateIdSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      templateId: v.pipe(
        v.string(),
        v.description("The release plan template's ID. Release template IDs are ulids."),
        v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'] }),
      ),
    }),
    v.description(
      'Schema for creating a release plan for a feature flag environment by copying and applying the configuration from a release plan template.',
    ),
  ),
  v.metadata({ ref: 'releasePlanTemplateIdSchema' }),
)

export type ReleasePlanTemplateIdSchema = v.InferOutput<typeof ReleasePlanTemplateIdSchemaSchema>

export const ReleasePlanTemplateSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description("The release plan/template's ID. Release template IDs are ulids."),
        v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'] }),
      ),
      discriminator: v.pipe(
        v.literal('template'),
        v.description('A field to distinguish between release plans and release templates.'),
        v.metadata({ examples: ['template'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the release template.'),
        v.metadata({ examples: ['My release plan'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A description of the release template.'),
          v.metadata({ examples: ['This is my release plan'] }),
        ),
      ),
      project: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The project this release template belongs to. `null` for global release templates available in all projects.',
          ),
          v.metadata({ examples: ['my-project'] }),
        ),
      ),
      createdByUserId: v.pipe(
        v.number(),
        v.description('Release template: The ID of the user who created this template.'),
        v.metadata({ examples: [53] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time that the release template was created.'),
        v.metadata({ examples: ['2022-01-01T00:00:00Z'] }),
      ),
      milestones: v.optional(
        v.pipe(
          v.array(ReleasePlanMilestoneSchemaSchema),
          v.description('A list of the milestones in this release template.'),
        ),
      ),
      archivedAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time that the release template was archived.'),
          v.metadata({ examples: ['2022-01-01T00:00:00Z'] }),
        ),
      ),
    }),
    v.description('Schema representing the creation of a release template.'),
  ),
  v.metadata({ ref: 'releasePlanTemplateSchema' }),
)

export type ReleasePlanTemplateSchema = v.InferOutput<typeof ReleasePlanTemplateSchemaSchema>

export const ReleasePlanTemplatesSchemaSchema = v.pipe(
  v.pipe(
    v.array(ReleasePlanTemplateSchemaSchema),
    v.description('A collection of release plan templates'),
  ),
  v.metadata({ ref: 'releasePlanTemplatesSchema' }),
)

export type ReleasePlanTemplatesSchema = v.InferOutput<typeof ReleasePlanTemplatesSchemaSchema>

export const ReleasePlansSchemaSchema = v.pipe(
  v.pipe(v.array(ReleasePlanSchemaSchema), v.description('A collection of release plans')),
  v.metadata({ ref: 'releasePlansSchema' }),
)

export type ReleasePlansSchema = v.InferOutput<typeof ReleasePlansSchemaSchema>

export const RenameTagSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      value: v.pipe(
        v.pipe(v.string(), v.regex(/^\s*\S.{0,48}\S\s*$/)),
        v.description(
          'The new value of the tag. The value must be between 2 and 50 characters long. If the value already exists for the same tag type, the two tags are merged. Leading and trailing whitespace is ignored and will be trimmed before saving the tag value.',
        ),
        v.metadata({ examples: ['a-new-tag-value'] }),
      ),
    }),
    v.description(
      'The new value for an existing [tag](https://docs.getunleash.io/concepts/feature-flags#tags)',
    ),
  ),
  v.metadata({ ref: 'renameTagSchema' }),
)

export type RenameTagSchema = v.InferOutput<typeof RenameTagSchemaSchema>

export const RequestsPerSecondSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.pipe(
          v.picklist(['success', 'failure']),
          v.description('Whether the query against prometheus succeeded or failed'),
          v.metadata({ examples: ['success'] }),
        ),
        data: v.pipe(
          v.partial(
            v.object({
              resultType: v.pipe(
                v.picklist(['matrix', 'vector', 'scalar', 'string']),
                v.description('Prometheus compatible result type.'),
                v.metadata({ examples: ['vector'] }),
              ),
              result: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        metric: v.pipe(
                          v.partial(
                            v.object({
                              appName: v.pipe(
                                v.string(),
                                v.description('Name of the application this metric relates to'),
                                v.metadata({ examples: ['mySdk'] }),
                              ),
                              endpoint: v.pipe(
                                v.string(),
                                v.description('Which endpoint has been accessed'),
                                v.metadata({ examples: ['/api/frontend'] }),
                              ),
                            }),
                          ),
                          v.description('A key value set representing the metric'),
                        ),
                        values: v.pipe(
                          v.array(
                            v.pipe(
                              v.array(
                                v.union([
                                  v.pipe(
                                    v.string(),
                                    v.description('An identifier for the line in the graph'),
                                  ),
                                  v.pipe(
                                    v.number(),
                                    v.description('The number of requests at this point in time'),
                                  ),
                                ]),
                              ),
                              v.description(
                                'Either the x axis represented as a number or the y axis represented as a string',
                              ),
                            ),
                          ),
                          v.description(
                            'An array of arrays. Each element of the array is an array of size 2 consisting of the 2 axis for the graph: in position zero the x axis represented as a number and position one the y axis represented as string',
                          ),
                        ),
                      }),
                    ),
                    v.description('A representation of a single metric to build a line in a graph'),
                  ),
                ),
                v.description(
                  'An array of values per metric. Each one represents a line in the graph labeled by its metric name',
                ),
              ),
            }),
          ),
          v.description('The query result from prometheus'),
        ),
      }),
    ),
    v.description('Statistics for usage of Unleash, formatted so it can easily be used in a graph'),
  ),
  v.metadata({ ref: 'requestsPerSecondSchema' }),
)

export type RequestsPerSecondSchema = v.InferOutput<typeof RequestsPerSecondSchemaSchema>

export const RequestsPerSecondSegmentedSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clientMetrics: RequestsPerSecondSchemaSchema,
        adminMetrics: RequestsPerSecondSchemaSchema,
      }),
    ),
    v.description('Get usage metrics separated by client and admin paths'),
  ),
  v.metadata({ ref: 'requestsPerSecondSegmentedSchema' }),
)

export type RequestsPerSecondSegmentedSchema = v.InferOutput<
  typeof RequestsPerSecondSegmentedSchemaSchema
>

export const ResetPasswordSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      resetPasswordUrl: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('A URL pointing to a location where the user can reset their password'),
        v.metadata({ examples: ['https://unleash.reset.com'] }),
      ),
    }),
    v.description('Data used to provide users a way to reset their passwords.'),
  ),
  v.metadata({ ref: 'resetPasswordSchema' }),
)

export type ResetPasswordSchema = v.InferOutput<typeof ResetPasswordSchemaSchema>

export const ResourceLimitsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      segmentValues: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of values per segment allowed.'),
        v.metadata({ examples: [10] }),
      ),
      strategySegments: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of strategy segments allowed.'),
        v.metadata({ examples: [10] }),
      ),
      actionSetActions: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of actions per action set allowed.'),
        v.metadata({ examples: [10] }),
      ),
      actionSetsPerProject: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of action set definitions per project allowed.'),
        v.metadata({ examples: [10] }),
      ),
      actionSetFilters: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of filters per action set allowed.'),
        v.metadata({ examples: [10] }),
      ),
      actionSetFilterValues: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of filter values inside an action set allowed.'),
        v.metadata({ examples: [10] }),
      ),
      signalEndpoints: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of signal endpoints allowed.'),
        v.metadata({ examples: [10] }),
      ),
      signalTokensPerEndpoint: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of signal tokens per endpoint allowed.'),
        v.metadata({ examples: [10] }),
      ),
      featureEnvironmentStrategies: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of feature environment strategies allowed.'),
        v.metadata({ examples: [30] }),
      ),
      constraintValues: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of values for a single constraint.'),
        v.metadata({ examples: [250] }),
      ),
      constraints: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of constraints in a single strategy.'),
        v.metadata({ examples: [30] }),
      ),
      environments: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The maximum number of environments allowed.'),
        v.metadata({ examples: [50] }),
      ),
      apiTokens: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'The maximum number of SDK and admin API tokens you can have at the same time. This limit applies only to backend and frontend SDK tokens and to admin tokens. Personal access tokens are not subject to this limit. The limit applies to the total number of tokens across all projects in your organization.',
        ),
        v.metadata({ examples: [2000] }),
      ),
      projects: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The maximum number of projects allowed.'),
        v.metadata({ examples: [500] }),
      ),
      segments: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of segments allowed.'),
        v.metadata({ examples: [300] }),
      ),
      featureFlags: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'The maximum number of feature flags you can have at the same time. Archived flags do not count towards this limit.',
        ),
        v.metadata({ examples: [5000] }),
      ),
      releaseTemplates: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The maximum number of release templates allowed.'),
        v.metadata({ examples: [5] }),
      ),
      readOnlyUsers: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The maximum number of read-only users allowed.'),
          v.metadata({ examples: [50] }),
        ),
      ),
    }),
    v.description('A map of resource names and their limits.'),
  ),
  v.metadata({ ref: 'resourceLimitsSchema' }),
)

export type ResourceLimitsSchema = v.InferOutput<typeof ResourceLimitsSchemaSchema>

export const RolesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The version of the role schema used'),
        v.metadata({ examples: [1] }),
      ),
      roles: v.pipe(v.array(RoleSchemaSchema), v.description('A list of roles')),
    }),
    v.description('A list of roles'),
  ),
  v.metadata({ ref: 'rolesSchema' }),
)

export type RolesSchema = v.InferOutput<typeof RolesSchemaSchema>

export const SearchFeaturesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      features: v.pipe(
        v.array(FeatureSearchResponseSchemaSchema),
        v.description(
          'The full list of features in this project matching search and filter criteria.',
        ),
      ),
      total: v.optional(
        v.pipe(
          v.number(),
          v.description('Total count of the features matching search and filter criteria'),
          v.metadata({ examples: [10] }),
        ),
      ),
    }),
    v.description('A list of features matching search and filter criteria.'),
  ),
  v.metadata({ ref: 'searchFeaturesSchema' }),
)

export type SearchFeaturesSchema = v.InferOutput<typeof SearchFeaturesSchemaSchema>

export const SegmentSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(v.number(), v.description("The segment's id.")),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the segment.'),
          v.metadata({ examples: ['segment A'] }),
        ),
      ),
      constraints: v.pipe(
        v.array(ConstraintSchemaSchema),
        v.description('List of constraints that determine which users are part of the segment'),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The description of the segment.'),
          v.metadata({ examples: ['Segment A description'] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time the segment was created as a RFC 3339-conformant timestamp.'),
          v.metadata({ examples: ['2023-07-05T12:56:00.000Z'] }),
        ),
      ),
      createdBy: v.optional(
        v.pipe(
          v.string(),
          v.description('Which user created this segment'),
          v.metadata({ examples: ['johndoe'] }),
        ),
      ),
      project: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The project the segment relates to, if applicable.'),
          v.metadata({ examples: ['default'] }),
        ),
      ),
    }),
    v.description('Represents a segment of users defined by a set of constraints.'),
  ),
  v.metadata({ ref: 'segmentSchema' }),
)

export type SegmentSchema = v.InferOutput<typeof SegmentSchemaSchema>

export const SegmentStrategiesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      strategies: v.pipe(
        v.array(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the strategy'),
              v.metadata({ examples: ['e465c813-cffb-4232-b184-82b1d6fe9d3d'] }),
            ),
            featureName: v.pipe(
              v.string(),
              v.description('The name of the feature flag that this strategy belongs to.'),
              v.metadata({ examples: ['new-signup-flow'] }),
            ),
            projectId: v.pipe(
              v.string(),
              v.description('The ID of the project that the strategy belongs to.'),
              v.metadata({ examples: ['red-vista'] }),
            ),
            environment: v.pipe(
              v.string(),
              v.description('The ID of the environment that the strategy belongs to.'),
              v.metadata({ examples: ['development'] }),
            ),
            strategyName: v.pipe(
              v.string(),
              v.description("The name of the strategy's type."),
              v.metadata({ examples: ['flexibleRollout'] }),
            ),
          }),
        ),
        v.description('The list of strategies'),
      ),
      changeRequestStrategies: v.optional(
        v.pipe(
          v.array(
            v.object({
              id: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The ID of the strategy. Not present on new strategies that haven't been added to the feature flag yet.",
                  ),
                  v.metadata({ examples: ['e465c813-cffb-4232-b184-82b1d6fe9d3d'] }),
                ),
              ),
              featureName: v.pipe(
                v.string(),
                v.description('The name of the feature flag that this strategy belongs to.'),
                v.metadata({ examples: ['new-signup-flow'] }),
              ),
              projectId: v.pipe(
                v.string(),
                v.description('The ID of the project that the strategy belongs to.'),
                v.metadata({ examples: ['red-vista'] }),
              ),
              environment: v.pipe(
                v.string(),
                v.description('The ID of the environment that the strategy belongs to.'),
                v.metadata({ examples: ['development'] }),
              ),
              strategyName: v.pipe(
                v.string(),
                v.description("The name of the strategy's type."),
                v.metadata({ examples: ['flexibleRollout'] }),
              ),
            }),
          ),
          v.description('A list of strategies that use this segment in active change requests.'),
        ),
      ),
    }),
    v.description('A collection of strategies belonging to a specified segment.'),
  ),
  v.metadata({ ref: 'segmentStrategiesSchema' }),
)

export type SegmentStrategiesSchema = v.InferOutput<typeof SegmentStrategiesSchemaSchema>

export const SegmentsSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        segments: v.pipe(v.array(AdminSegmentSchemaSchema), v.description('A list of segments')),
      }),
    ),
    v.description(
      'Data containing a list of [segments](https://docs.getunleash.io/concepts/segments)',
    ),
  ),
  v.metadata({ ref: 'segmentsSchema' }),
)

export type SegmentsSchema = v.InferOutput<typeof SegmentsSchemaSchema>

export const SessionKeepAliveSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        expiresInMs: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'Milliseconds until the session ends, whichever of the idle window and the maximum age runs out first. Reporting activity moves the idle one; nothing moves the maximum age, which is counted down whether or not an idle window is configured.',
          ),
          v.metadata({ examples: [900000] }),
        ),
      }),
    ),
    v.description(
      'What is left of the calling session, as a duration rather than a point in time, so that a wrong clock on the caller cannot matter.',
    ),
  ),
  v.metadata({ ref: 'sessionKeepAliveSchema' }),
)

export type SessionKeepAliveSchema = v.InferOutput<typeof SessionKeepAliveSchemaSchema>

export const SetCorsSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        frontendApiOrigins: v.pipe(
          v.array(v.string()),
          v.description('The list of origins that the front-end API should accept requests from.'),
          v.metadata({ examples: [['*']] }),
        ),
      }),
    ),
    v.description('Unleash CORS configuration.'),
  ),
  v.metadata({ ref: 'setCorsSchema' }),
)

export type SetCorsSchema = v.InferOutput<typeof SetCorsSchemaSchema>

export const SetStrategySortOrderSchemaSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.strictObject({
          id: v.pipe(
            v.string(),
            v.description('The ID of the strategy'),
            v.metadata({ examples: ['9c40958a-daac-400e-98fb-3bb438567008'] }),
          ),
          sortOrder: v.pipe(
            v.number(),
            v.description('The new sort order of the strategy'),
            v.metadata({ examples: [1] }),
          ),
        }),
        v.description('A strategy with its new sort order'),
      ),
    ),
    v.description('An array of strategies with their new sort order'),
  ),
  v.metadata({ ref: 'setStrategySortOrderSchema' }),
)

export type SetStrategySortOrderSchema = v.InferOutput<typeof SetStrategySortOrderSchemaSchema>

export const SignupDataSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        shouldSetPassword: v.pipe(
          v.boolean(),
          v.description('Whether the user should set a password as part of the signup process.'),
          v.metadata({ examples: [false] }),
        ),
        name: v.pipe(
          v.string(),
          v.description("The user's name."),
          v.metadata({ examples: ['Mark Scout'] }),
        ),
        companyRole: v.pipe(
          v.string(),
          v.description('The role of the user within the company.'),
          v.metadata({ examples: ['Developer'] }),
        ),
        companyName: v.pipe(
          v.string(),
          v.description('The name of the company.'),
          v.metadata({ examples: ['Lumon Industries'] }),
        ),
        companyIsNA: v.pipe(
          v.boolean(),
          v.description('Whether the company is based in North America.'),
          v.metadata({ examples: [true] }),
        ),
        productUpdatesEmailConsent: v.pipe(
          v.boolean(),
          v.description('Whether the user has consented to receive product update emails.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    v.description('An object describing the user and company signup data.'),
  ),
  v.metadata({ ref: 'signupDataSchema' }),
)

export type SignupDataSchema = v.InferOutput<typeof SignupDataSchemaSchema>

export const SortOrderSchemaSchema = v.pipe(
  v.pipe(
    v.record(
      v.string(),
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Sort order for the object whose ID is the key used for this property.'),
        v.metadata({ examples: [6] }),
      ),
    ),
    v.description('A map of object IDs and their corresponding sort orders.'),
  ),
  v.metadata({ ref: 'sortOrderSchema' }),
)

export type SortOrderSchema = v.InferOutput<typeof SortOrderSchemaSchema>

export const SplashRequestSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      userId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the user that was shown the splash screen.'),
        v.metadata({ examples: [1] }),
      ),
      splashId: v.pipe(
        v.string(),
        v.description('The ID of the splash screen that was shown.'),
        v.metadata({ examples: ['new-splash-screen'] }),
      ),
    }),
    v.description('Data related to a user having seen a splash screen.'),
  ),
  v.metadata({ ref: 'splashRequestSchema' }),
)

export type SplashRequestSchema = v.InferOutput<typeof SplashRequestSchemaSchema>

export const SplashResponseSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      userId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the user that was shown the splash screen.'),
        v.metadata({ examples: [1] }),
      ),
      splashId: v.pipe(
        v.string(),
        v.description('The ID of the splash screen that was shown.'),
        v.metadata({ examples: ['new-splash-screen'] }),
      ),
      seen: v.pipe(
        v.boolean(),
        v.description('Indicates whether the user has seen the splash screen or not.'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description('Data related to a user having seen a splash screen.'),
  ),
  v.metadata({ ref: 'splashResponseSchema' }),
)

export type SplashResponseSchema = v.InferOutput<typeof SplashResponseSchemaSchema>

export const StrategySchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      title: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('An optional title for the strategy'),
          v.metadata({ examples: ['GradualRollout - Prod25'] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name (type) of the strategy'),
        v.metadata({ examples: ['flexibleRollout'] }),
      ),
      displayName: v.pipe(
        v.nullable(v.string()),
        v.description('A human friendly name for the strategy'),
        v.metadata({ examples: ['Gradual Rollout'] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('A short description of the strategy'),
        v.metadata({ examples: ['Gradual rollout to logged in users'] }),
      ),
      editable: v.pipe(
        v.boolean(),
        v.description(
          'Whether the strategy can be edited or not. Strategies bundled with Unleash cannot be edited.',
        ),
        v.metadata({ examples: [true] }),
      ),
      deprecated: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: [true] })),
      parameters: v.pipe(
        v.array(
          v.partial(
            v.strictObject({
              name: v.pipe(v.string(), v.metadata({ examples: ['percentage'] })),
              type: v.pipe(v.string(), v.metadata({ examples: ['percentage'] })),
              description: v.pipe(
                v.string(),
                v.metadata({ examples: ['Gradual rollout to logged in users'] }),
              ),
              required: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            }),
          ),
        ),
        v.description('A list of relevant parameters for each strategy'),
      ),
    }),
    v.description(
      'The [activation strategy](https://docs.getunleash.io/concepts/activation-strategies) schema',
    ),
  ),
  v.metadata({ ref: 'strategySchema' }),
)

export type StrategySchema = v.InferOutput<typeof StrategySchemaSchema>

export const StrategiesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.literal(1),
        v.description('Version of the strategies schema'),
        v.metadata({ examples: [1] }),
      ),
      strategies: v.pipe(v.array(StrategySchemaSchema), v.description('List of strategies')),
    }),
    v.description('List of strategies'),
  ),
  v.metadata({ ref: 'strategiesSchema' }),
)

export type StrategiesSchema = v.InferOutput<typeof StrategiesSchemaSchema>

export const SubmitSignupDataSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        name: v.pipe(
          v.string(),
          v.description("The user's name."),
          v.metadata({ examples: ['Mark Scout'] }),
        ),
        companyRole: v.pipe(
          v.string(),
          v.description('The role of the user within the company.'),
          v.metadata({ examples: ['Developer'] }),
        ),
        companyName: v.pipe(
          v.string(),
          v.description('The name of the company.'),
          v.metadata({ examples: ['Lumon Industries'] }),
        ),
        companyIsNA: v.pipe(
          v.boolean(),
          v.description('Whether the company is based in North America.'),
          v.metadata({ examples: [true] }),
        ),
        productUpdatesEmailConsent: v.pipe(
          v.boolean(),
          v.description('Whether the user has consented to receive product update emails.'),
          v.metadata({ examples: [true] }),
        ),
        hearAboutUs: v.pipe(
          v.string(),
          v.description('How the user heard about Unleash.'),
          v.metadata({ examples: ['Search Engine (Google, Bing, etc.)'] }),
        ),
        password: v.pipe(
          v.string(),
          v.description("The user's new password."),
          v.metadata({ examples: ['k!5As3HquUrQ'] }),
        ),
      }),
    ),
    v.description('An object describing the user and company signup data submission.'),
  ),
  v.metadata({ ref: 'submitSignupDataSchema' }),
)

export type SubmitSignupDataSchema = v.InferOutput<typeof SubmitSignupDataSchemaSchema>

export const TagTypeWithUsageSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('The name of the tag type.'),
        v.metadata({ examples: ['color'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('The description of the tag type.'),
          v.metadata({ examples: ['A tag type for describing the color of a tag.'] }),
        ),
      ),
      icon: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The icon of the tag type.'),
          v.metadata({ examples: ['not-really-used'] }),
        ),
      ),
      color: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
          v.description('The hexadecimal color code for the tag type.'),
          v.metadata({ examples: ['#FFFFFF'] }),
        ),
      ),
      valueCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The number of values of this tag type.'),
          v.metadata({ examples: [12] }),
        ),
      ),
      usedInProjects: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'The number of projects with at least one flag, active or archived, tagged with this tag type.',
          ),
          v.metadata({ examples: [4] }),
        ),
      ),
    }),
    v.description('A tag type with how widely it is used.'),
  ),
  v.metadata({ ref: 'tagTypeWithUsageSchema' }),
)

export type TagTypeWithUsageSchema = v.InferOutput<typeof TagTypeWithUsageSchemaSchema>

export const TagTypesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The version of the schema used to model the tag types.'),
        v.metadata({ examples: [1] }),
      ),
      tagTypes: v.pipe(
        v.array(TagTypeWithUsageSchemaSchema),
        v.description('The list of tag types.'),
      ),
    }),
    v.description(
      'A list of tag types with a version number representing the schema used to model the tag types.',
    ),
  ),
  v.metadata({ ref: 'tagTypesSchema' }),
)

export type TagTypesSchema = v.InferOutput<typeof TagTypesSchemaSchema>

export const TagValuesUsageSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The maximum number of values in this page.'),
        v.metadata({ examples: [50] }),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The number of values skipped before this page.'),
        v.metadata({ examples: [0] }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The number of values of this tag type.'),
        v.metadata({ examples: [12] }),
      ),
      tagValues: v.pipe(
        v.array(
          v.strictObject({
            value: v.pipe(
              v.string(),
              v.description('The tag value.'),
              v.metadata({ examples: ['payments'] }),
            ),
            usedInActiveFeatures: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description(
                'The number of active flags with this tag, in projects the user can access.',
              ),
              v.metadata({ examples: [3] }),
            ),
            usedInArchivedFeatures: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description(
                'The number of archived flags with this tag, in projects the user can access.',
              ),
              v.metadata({ examples: [1] }),
            ),
          }),
        ),
        v.description('The tag values in this page, sorted by value.'),
      ),
    }),
    v.description('A page of the values of a tag type, with how many flags use each value.'),
  ),
  v.metadata({ ref: 'tagValuesUsageSchema' }),
)

export type TagValuesUsageSchema = v.InferOutput<typeof TagValuesUsageSchemaSchema>

export const TagWithVersionSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The version of the schema used to model the tag.'),
        v.metadata({ examples: [1] }),
      ),
      tag: TagSchemaSchema,
    }),
    v.description('A tag with a version number representing the schema used to model the tag.'),
  ),
  v.metadata({ ref: 'tagWithVersionSchema' }),
)

export type TagWithVersionSchema = v.InferOutput<typeof TagWithVersionSchemaSchema>

export const UpdateTagsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      addedTags: v.pipe(v.array(TagSchemaSchema), v.description('Tags to add to the feature.')),
      removedTags: v.pipe(
        v.array(TagSchemaSchema),
        v.description('Tags to remove from the feature.'),
      ),
    }),
    v.description(
      "Represents a set of changes to a feature's tags, such as adding or removing tags.",
    ),
    v.metadata({
      examples: [
        {
          addedTags: [{ value: 'tag-to-add', type: 'simple' }],
          removedTags: [{ value: 'tag-to-remove', type: 'simple' }],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'updateTagsSchema' }),
)

export type UpdateTagsSchema = v.InferOutput<typeof UpdateTagsSchemaSchema>

export const TagsBulkAddSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      features: v.pipe(
        v.array(v.pipe(v.string(), v.minCodePoints(1))),
        v.description('The list of features that will be affected by the tag changes.'),
      ),
      tags: v.pipe(
        UpdateTagsSchemaSchema,
        v.description('The tag changes to be applied to the features.'),
      ),
    }),
    v.description('Represents tag changes to be applied to a list of features.'),
  ),
  v.metadata({ ref: 'tagsBulkAddSchema' }),
)

export type TagsBulkAddSchema = v.InferOutput<typeof TagsBulkAddSchemaSchema>

export const TagsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The version of the schema used to model the tags.'),
      ),
      tags: v.pipe(v.array(TagSchemaSchema), v.description('A list of tags.')),
    }),
    v.description('A list of tags with a version number'),
  ),
  v.metadata({ ref: 'tagsSchema' }),
)

export type TagsSchema = v.InferOutput<typeof TagsSchemaSchema>

export const TelemetrySettingsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      versionInfoCollectionEnabled: v.pipe(
        v.boolean(),
        v.description('Whether collection of version info is enabled/active.'),
        v.metadata({ examples: [true] }),
      ),
      featureInfoCollectionEnabled: v.pipe(
        v.boolean(),
        v.description('Whether collection of feature usage metrics is enabled/active.'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description(
      'Contains information about which settings are configured for version info collection and feature usage collection.',
    ),
  ),
  v.metadata({ ref: 'telemetrySettingsSchema' }),
)

export type TelemetrySettingsSchema = v.InferOutput<typeof TelemetrySettingsSchemaSchema>

export const ToggleMaintenanceSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          '`true` if you want to activate maintenance mode, `false` if you want to deactivate it.',
        ),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description('Data used when to activate or deactivate maintenance mode for Unleash.'),
  ),
  v.metadata({ ref: 'toggleMaintenanceSchema' }),
)

export type ToggleMaintenanceSchema = v.InferOutput<typeof ToggleMaintenanceSchemaSchema>

export const TokenStringListSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      tokens: v.pipe(
        v.array(v.string()),
        v.description('Tokens that we want to get access information about'),
        v.metadata({
          examples: [['aproject:development.randomstring', '[]:production.randomstring']],
        }),
      ),
    }),
    v.description('A list of unleash tokens to validate against known tokens'),
  ),
  v.metadata({ ref: 'tokenStringListSchema' }),
)

export type TokenStringListSchema = v.InferOutput<typeof TokenStringListSchemaSchema>

export const TokenUserSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The user id'),
        v.metadata({ examples: [7] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the user'),
          v.metadata({ examples: ['Test McTest'] }),
        ),
      ),
      email: v.pipe(
        v.string(),
        v.description('The email of the user'),
        v.metadata({ examples: ['test@example.com'] }),
      ),
      token: v.pipe(
        v.string(),
        v.description('A token uniquely identifying a user'),
        v.metadata({ examples: ['user:xyzrandomstring'] }),
      ),
      createdBy: v.pipe(
        v.nullable(v.string()),
        v.description('A username or email identifying which user created this token'),
        v.metadata({ examples: ['admin@example.com'] }),
      ),
      role: RoleSchemaSchema,
    }),
    v.description('A user identified by a token'),
  ),
  v.metadata({ ref: 'tokenUserSchema' }),
)

export type TokenUserSchema = v.InferOutput<typeof TokenUserSchemaSchema>

export const TransitionConditionSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.strictObject({
          type: v.optional(
            v.pipe(
              v.literal('time'),
              v.description(
                'Discriminator for time-based transitions. Omitting it means time-based.',
              ),
              v.metadata({ examples: ['time'] }),
            ),
          ),
          intervalMinutes: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('The interval in minutes before transitioning'),
            v.metadata({ examples: [30] }),
          ),
        }),
        v.description('Transition after a fixed amount of time from milestone start'),
      ),
      v.pipe(
        v.strictObject({
          type: v.pipe(
            v.literal('exposure'),
            v.description('Discriminator for exposure-based transitions'),
            v.metadata({ examples: ['exposure'] }),
          ),
          minimumExposures: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description(
              'The total number of enabled evaluations of the feature required before transitioning',
            ),
            v.metadata({ examples: [1000] }),
          ),
        }),
        v.description(
          'Transition once the feature has been exposed (evaluated as enabled) enough times in total',
        ),
      ),
    ]),
    v.description('A transition condition for milestone progression'),
    v.metadata({ examples: [{ type: 'time', intervalMinutes: 30 }] }),
  ),
  v.metadata({ ref: 'transitionConditionSchema' }),
)

export type TransitionConditionSchema = v.InferOutput<typeof TransitionConditionSchemaSchema>

export const VariantFlagSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        name: v.pipe(
          v.string(),
          v.description('The name of the variant. Will always be disabled if `enabled` is false.'),
          v.metadata({ examples: ['blue'] }),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description('Whether the variant is enabled or not.'),
          v.metadata({ examples: [true] }),
        ),
        payload: v.pipe(
          v.partial(
            v.strictObject({
              type: v.pipe(
                v.picklist(['string', 'json', 'csv', 'number']),
                v.description('The type of data contained.'),
                v.metadata({ examples: ['json'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('The actual associated data'),
                v.metadata({ examples: ['{ "starter": "squirtle" }'] }),
              ),
            }),
          ),
          v.description('Additional data associated with this variant.'),
        ),
        feature_enabled: v.pipe(
          v.boolean(),
          v.description('Whether the feature is enabled or not.'),
          v.metadata({ examples: [true] }),
        ),
        featureEnabled: v.pipe(
          v.boolean(),
          v.description('Use `feature_enabled` instead.'),
          v.metadata({ examples: [true], deprecated: true }),
        ),
      }),
    ),
    v.description('A representation of an evaluated Unleash feature variant.'),
  ),
  v.metadata({ ref: 'variantFlagSchema' }),
)

export type VariantFlagSchema = v.InferOutput<typeof VariantFlagSchemaSchema>

export const VersionSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      current: v.pipe(
        v.partial(
          v.strictObject({
            oss: v.pipe(
              v.string(),
              v.description(
                'The OSS version used when building this Unleash instance, represented as a git revision belonging to the [main Unleash git repo](https://github.com/Unleash/unleash/)',
              ),
              v.metadata({ examples: ['5.3.0-main'] }),
            ),
            enterprise: v.pipe(
              v.string(),
              v.description(
                'The Enterpris version of Unleash used to build this instance, represented as a git revision belonging to the [Unleash Enterprise](https://github.com/ivarconr/unleash-enterprise) repository. Will be an empty string if no enterprise version was used,',
              ),
              v.metadata({ examples: ['5.3.0-main+2105.45ed03c9'] }),
            ),
          }),
        ),
        v.description('The current version of Unleash.'),
      ),
      latest: v.pipe(
        v.partial(
          v.strictObject({
            oss: v.pipe(
              v.string(),
              v.description('The latest available OSS version of Unleash'),
              v.metadata({ examples: ['5.1.5'] }),
            ),
            enterprise: v.pipe(
              v.string(),
              v.description('The latest available Enterprise version of Unleash'),
              v.metadata({ examples: ['5.1.5'] }),
            ),
          }),
        ),
        v.description(
          'Information about the latest available Unleash releases. Will be an empty object if no data is available.',
        ),
      ),
      isLatest: v.pipe(
        v.boolean(),
        v.description(
          'Whether the Unleash server is running the latest release (`true`) or if there are updates available (`false`)',
        ),
        v.metadata({ examples: [true] }),
      ),
      instanceId: v.optional(
        v.pipe(
          v.string(),
          v.description('The instance identifier of the Unleash instance'),
          v.metadata({ examples: ['0d652a82-43db-4144-8e02-864b0b030710'] }),
        ),
      ),
      buildDate: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The date and time of when this Unleash instance version was built'),
          v.metadata({ examples: ['2023-06-30T11:41:00.123Z'] }),
        ),
      ),
    }),
    v.description('Detailed information about an Unleash version'),
  ),
  v.metadata({ ref: 'versionSchema' }),
)

export type VersionSchema = v.InferOutput<typeof VersionSchemaSchema>

export const UiConfigSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      slogan: v.optional(
        v.pipe(
          v.string(),
          v.description('The slogan to display in the UI footer.'),
          v.metadata({ examples: ['The enterprise-ready feature flag service.'] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of this Unleash instance. Used to build the text in the footer.'),
          v.metadata({ examples: ['Unleash enterprise'] }),
        ),
      ),
      version: v.pipe(
        v.string(),
        v.description('The current version of Unleash'),
        v.metadata({ examples: ['5.3.0-main'] }),
      ),
      environment: v.optional(
        v.pipe(
          v.string(),
          v.description('What kind of Unleash instance it is: Enterprise, Pro, or Open source'),
          v.metadata({ examples: ['Enterprise'] }),
        ),
      ),
      billing: v.optional(
        v.pipe(
          v.picklist(['subscription', 'pay-as-you-go']),
          v.description('The billing model in use for this Unleash instance.'),
          v.metadata({ examples: ['subscription'] }),
        ),
      ),
      edgeUrl: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL of the Unleash Edge instance.'),
          v.metadata({ examples: ['https://yourcompany.edge.getunleash.io'] }),
        ),
      ),
      unleashUrl: v.pipe(
        v.string(),
        v.description('The URL of the Unleash instance.'),
        v.metadata({ examples: ['https://unleash.mycompany.com/enterprise'] }),
      ),
      logRocketAppId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The LogRocket app ID used to initialize session replay in the admin UI. Only used when the `logRocketEnabled` flag is on.',
          ),
          v.metadata({ examples: ['1knhci/unleash-sandbox'] }),
        ),
      ),
      hubspotPortalId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The HubSpot portal ID. Currently used to load the customer support chat widget when the `hubspotChatEnabled` flag is on and the instance is a PAYG trial; may be reused by future HubSpot integrations.',
          ),
          v.metadata({ examples: ['1234567'] }),
        ),
      ),
      baseUriPath: v.pipe(
        v.string(),
        v.description('The base URI path at which this Unleash instance is listening.'),
        v.metadata({ examples: ['/enterprise'] }),
      ),
      feedbackUriPath: v.optional(
        v.pipe(
          v.string(),
          v.description('The URI path at which the feedback endpoint is listening.'),
          v.metadata({ examples: ['/feedback'] }),
        ),
      ),
      sessionKeepAliveIntervalSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'How often the admin UI should report that the user is still active, in seconds. `0` means it should not: either the instance has no idle timeout or the feature is off.',
          ),
          v.metadata({ examples: [60] }),
        ),
      ),
      disablePasswordAuth: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether password authentication should be disabled or not.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      emailEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this instance can send out emails or not.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      maintenanceMode: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether maintenance mode is currently active or not.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      resourceLimits: v.optional(
        v.pipe(
          ResourceLimitsSchemaSchema,
          v.description('A map of resource names and their limits.'),
          v.metadata({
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
          }),
        ),
      ),
      prometheusAPIAvailable: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether a Prometheus API is available.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      impactMetrics: v.optional(
        v.pipe(
          v.picklist(['disabled', 'unconfigured', 'external', 'internal', 'full']),
          v.description(
            'Impact metrics availability for this instance. `disabled` when the killswitch is on; `unconfigured` when no source is set up yet; `internal`/`external`/`full` depending on which data sources are available.',
          ),
          v.metadata({ examples: ['internal'] }),
        ),
      ),
      frontendApiOrigins: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('The list of origins that the front-end API should accept requests from.'),
          v.metadata({ examples: [['*']] }),
        ),
      ),
      flags: v.optional(
        v.pipe(
          v.record(v.string(), v.union([v.boolean(), VariantFlagSchemaSchema])),
          v.description(
            'Additional (largely experimental) features that are enabled in this Unleash instance.',
          ),
          v.metadata({
            examples: [
              { messageBanner: { name: 'disabled', enabled: false }, featuresExportImport: true },
            ],
          }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.array(v.object({})),
          v.description('Relevant links to use in the UI.'),
          v.metadata({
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
      ),
      authenticationType: v.optional(
        v.pipe(
          v.picklist(['open-source', 'demo', 'enterprise', 'hosted', 'custom', 'none']),
          v.description('The type of authentication enabled for this Unleash instance'),
          v.metadata({ examples: ['enterprise'] }),
        ),
      ),
      versionInfo: VersionSchemaSchema,
      oidcConfiguredThroughEnv: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the OIDC configuration is set through environment variables or not.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      samlConfiguredThroughEnv: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the SAML configuration is set through environment variables or not.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      maxSessionsCount: v.optional(
        v.pipe(
          v.number(),
          v.description('The maximum number of sessions that a user has.'),
          v.metadata({ examples: [10] }),
        ),
      ),
      unleashContext: v.optional(
        v.pipe(
          v.object({}),
          v.description('The context object used to configure the Unleash instance.'),
        ),
      ),
      storiesPageEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the internal `/_stories` component gallery route is enabled. Controlled by the `ENABLE_STORIES_PAGE` environment variable.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
    }),
    v.description('A collection of properties used to configure the Unleash Admin UI.'),
  ),
  v.metadata({ ref: 'uiConfigSchema' }),
)

export type UiConfigSchema = v.InferOutput<typeof UiConfigSchemaSchema>

export const UnknownFlagSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('The name of the unknown flag.'),
        v.metadata({ examples: ['my-unknown-flag'] }),
      ),
      lastSeenAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the unknown flag was last reported.'),
        v.metadata({ examples: ['2023-10-01T12:00:00Z'] }),
      ),
      lastEventAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time when the last event for the unknown flag name occurred, if any.',
          ),
          v.metadata({ examples: ['2023-10-01T12:00:00Z'] }),
        ),
      ),
      reports: v.optional(
        v.pipe(
          v.array(
            v.strictObject({
              appName: v.pipe(
                v.string(),
                v.description('The name of the application that reported the unknown flag.'),
                v.metadata({ examples: ['my-app'] }),
              ),
              environments: v.pipe(
                v.array(
                  v.strictObject({
                    environment: v.pipe(
                      v.string(),
                      v.description('The environment in which the unknown flag was reported.'),
                      v.metadata({ examples: ['production'] }),
                    ),
                    seenAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The date and time when the unknown flag was last seen in this environment.',
                      ),
                      v.metadata({ examples: ['2023-10-01T12:00:00Z'] }),
                    ),
                  }),
                ),
                v.description(
                  'The list of environments where this application reported the unknown flag.',
                ),
              ),
            }),
          ),
          v.description('The list of reports for this unknown flag.'),
        ),
      ),
    }),
    v.description('An unknown flag report'),
  ),
  v.metadata({ ref: 'unknownFlagSchema' }),
)

export type UnknownFlagSchema = v.InferOutput<typeof UnknownFlagSchemaSchema>

export const UnknownFlagsResponseSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      unknownFlags: v.pipe(
        v.array(UnknownFlagSchemaSchema),
        v.description('The list of recently reported unknown flags.'),
      ),
    }),
    v.description('A list of unknown flag reports'),
  ),
  v.metadata({ ref: 'unknownFlagsResponseSchema' }),
)

export type UnknownFlagsResponseSchema = v.InferOutput<typeof UnknownFlagsResponseSchemaSchema>

export const UpdateApiTokenSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      expiresAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The new time when this token should expire.'),
        v.metadata({ examples: ['2023-09-04T11:26:24+02:00'] }),
      ),
    }),
    v.description('An object with fields to updated for a given API token.'),
  ),
  v.metadata({ ref: 'updateApiTokenSchema' }),
)

export type UpdateApiTokenSchema = v.InferOutput<typeof UpdateApiTokenSchemaSchema>

export const UpdateContextFieldSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('A description of the context field'),
          v.metadata({ examples: ["The user's subscription tier"] }),
        ),
        stickiness: v.pipe(
          v.boolean(),
          v.description(
            '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
          ),
          v.metadata({ examples: [false] }),
        ),
        sortOrder: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'How this context field should be sorted if no other sort order is selected',
          ),
          v.metadata({ examples: [2] }),
        ),
        legalValues: v.pipe(
          v.array(LegalValueSchemaSchema),
          v.description('A list of allowed values for this context field'),
          v.metadata({
            examples: [[{ value: 'gold' }, { value: 'silver' }, { value: 'crystal' }]],
          }),
        ),
        project: v.pipe(
          v.string(),
          v.description('The project this context field belongs to (if it is project-specific)'),
          v.metadata({ examples: ['my-project'] }),
        ),
      }),
    ),
    v.description('Data to update an existing context field configuration.'),
  ),
  v.metadata({ ref: 'updateContextFieldSchema' }),
)

export type UpdateContextFieldSchema = v.InferOutput<typeof UpdateContextFieldSchemaSchema>

export const UpdateFeatureSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('Detailed description of the feature'),
          v.metadata({
            examples: ['Controls disabling of the comments section in case of an incident'],
          }),
        ),
        type: v.pipe(
          v.picklist([
            'experiment',
            'kill-switch',
            'release',
            'operational',
            'permission',
            'sunset',
          ]),
          v.description(
            'Type of the flag e.g. experiment, kill-switch, release, operational, permission, sunset',
          ),
          v.metadata({ examples: ['kill-switch'] }),
        ),
        stale: v.pipe(
          v.boolean(),
          v.description('`true` if the feature is archived'),
          v.metadata({ examples: [true] }),
        ),
        archived: v.pipe(
          v.boolean(),
          v.description(
            'If `true` the feature flag will be moved to the [archive](https://docs.getunleash.io/concepts/feature-flags#archive-a-feature-flag) with a property `archivedAt` set to current time',
          ),
          v.metadata({ examples: [true] }),
        ),
        impressionData: v.pipe(
          v.boolean(),
          v.description('`true` if the impression data collection is enabled for the feature'),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    v.description('Data used for updating a feature flag'),
  ),
  v.metadata({ ref: 'updateFeatureSchema' }),
)

export type UpdateFeatureSchema = v.InferOutput<typeof UpdateFeatureSchemaSchema>

export const UpdateFeatureStrategySchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            "The name of the strategy type. This property is deprecated and the ability to change a strategy's type will be removed in a future release.",
          ),
          v.metadata({ deprecated: true }),
        ),
        sortOrder: v.pipe(
          v.number(),
          v.description(
            'The order of the strategy in the list in feature environment configuration',
          ),
        ),
        constraints: v.pipe(
          v.array(ConstraintSchemaSchema),
          v.description(
            'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
          ),
        ),
        title: v.pipe(
          v.nullable(v.string()),
          v.description('A descriptive title for the strategy'),
          v.metadata({ examples: ['Gradual Rollout 25-Prod'] }),
        ),
        disabled: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'A toggle to disable the strategy. defaults to true. Disabled strategies are not evaluated or returned to the SDKs',
          ),
          v.metadata({ examples: [false] }),
        ),
        variants: v.pipe(
          v.array(StrategyVariantSchemaSchema),
          v.description('Strategy level variants'),
        ),
        segments: v.pipe(
          v.array(v.number()),
          v.description('A list of segment ids attached to the strategy'),
          v.metadata({ examples: [[1, 2]] }),
        ),
        parameters: ParametersSchemaSchema,
      }),
    ),
    v.description('Update a strategy configuration in a feature'),
  ),
  v.metadata({ ref: 'updateFeatureStrategySchema' }),
)

export type UpdateFeatureStrategySchema = v.InferOutput<typeof UpdateFeatureStrategySchemaSchema>

export const UpdateFeatureStrategySegmentsSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      projectId: v.pipe(
        v.string(),
        v.description('The ID of the project that the strategy belongs to.'),
        v.metadata({ examples: ['red-vista'] }),
      ),
      strategyId: v.pipe(
        v.string(),
        v.description('The ID of the strategy to update segments for.'),
        v.metadata({ examples: ['15d1e20b-6310-4e17-a0c2-9fb84de3053a'] }),
      ),
      environmentId: v.pipe(
        v.string(),
        v.description('The ID of the strategy environment.'),
        v.metadata({ examples: ['development'] }),
      ),
      segmentIds: v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(0))),
        v.description(
          'The new list of segments (IDs) to use for this strategy. Any segments not in this list will be removed from the strategy.',
        ),
        v.metadata({ examples: [[1, 5, 6]] }),
      ),
    }),
    v.description('Data required to update segments for a strategy.'),
  ),
  v.metadata({ ref: 'updateFeatureStrategySegmentsSchema' }),
)

export type UpdateFeatureStrategySegmentsSchema = v.InferOutput<
  typeof UpdateFeatureStrategySegmentsSchemaSchema
>

export const UpdateFeatureTypeLifetimeSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      lifetimeDays: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
        v.description(
          'The new lifetime (in days) that you want to assign to the feature flag type. If the value is `null` or `0`, then the feature flags of that type will never be marked as potentially stale. Otherwise, they will be considered potentially stale after the number of days indicated by this property.',
        ),
        v.metadata({ examples: [7] }),
      ),
    }),
    v.description(
      'Data used when updating the lifetime of a [feature flag type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types).',
    ),
  ),
  v.metadata({ ref: 'updateFeatureTypeLifetimeSchema' }),
)

export type UpdateFeatureTypeLifetimeSchema = v.InferOutput<
  typeof UpdateFeatureTypeLifetimeSchemaSchema
>

export const UpdateStrategySchemaSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A description of the strategy type.'),
          v.metadata({ examples: ['Enable the feature for users who have not logged in before.'] }),
        ),
      ),
      parameters: v.pipe(
        v.array(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The name of the parameter'),
              v.metadata({ examples: ['Rollout percentage'] }),
            ),
            type: v.pipe(
              v.picklist(['string', 'percentage', 'list', 'number', 'boolean']),
              v.description(
                'The [type of the parameter](https://docs.getunleash.io/concepts/activation-strategies#parameters)',
              ),
              v.metadata({ examples: ['percentage'] }),
            ),
            description: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A description of this strategy parameter. Use this to indicate to the users what the parameter does.',
                ),
                v.metadata({ examples: ['How many percent of users should see this feature?'] }),
              ),
            ),
            required: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether this parameter must be configured when using the strategy. Defaults to `false`',
                ),
                v.metadata({ examples: [false] }),
              ),
            ),
          }),
        ),
        v.description(
          'The parameter list lets you pass arguments to your custom activation strategy. These will be made available to your custom strategy implementation.',
        ),
      ),
    }),
    v.description('The data required to update a strategy type.'),
  ),
  v.metadata({ ref: 'updateStrategySchema' }),
)

export type UpdateStrategySchema = v.InferOutput<typeof UpdateStrategySchemaSchema>

export const UpdateTagTypeSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('The description of the tag type.'),
          v.metadata({ examples: ['A tag type for describing the color of a tag.'] }),
        ),
        icon: v.pipe(
          v.string(),
          v.description('The icon of the tag type.'),
          v.metadata({ examples: ['not-really-used'] }),
        ),
        color: v.pipe(
          v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
          v.description('The hexadecimal color code for the tag type.'),
          v.metadata({ examples: ['#FFFFFF'] }),
        ),
      }),
    ),
    v.description('The request body for updating a tag type.'),
  ),
  v.metadata({ ref: 'updateTagTypeSchema' }),
)

export type UpdateTagTypeSchema = v.InferOutput<typeof UpdateTagTypeSchemaSchema>

export const UpdateUserSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(
          v.string(),
          v.description("The user's email address. Must be provided if username is not provided."),
          v.metadata({ examples: ['user@example.com'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description("The user's name (not the user's username)."),
          v.metadata({ examples: ['Sam Seawright'] }),
        ),
        rootRole: v.pipe(
          v.union([
            v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.metadata({ examples: [1] })),
            v.pipe(
              v.picklist(['Admin', 'Editor', 'Viewer', 'Owner', 'Member', 'Reader']),
              v.metadata({ examples: ['Admin'] }),
            ),
          ]),
          v.description(
            "The role to assign to the user. Can be either the role's ID or its unique name.",
          ),
        ),
      }),
    ),
    v.description('All fields that can be directly changed for the user'),
  ),
  v.metadata({ ref: 'updateUserSchema' }),
)

export type UpdateUserSchema = v.InferOutput<typeof UpdateUserSchemaSchema>

export const UpsertSegmentSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the segment'),
        v.metadata({ examples: ['beta-users'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A description of what the segment is for'),
          v.metadata({ examples: ['Users willing to help us test and build new features.'] }),
        ),
      ),
      project: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The project the segment belongs to if any.'),
          v.metadata({ examples: ['red-vista'] }),
        ),
      ),
      constraints: v.pipe(
        v.array(ConstraintSchemaSchema),
        v.description('The list of constraints that make up this segment'),
      ),
    }),
    v.description('Data used to create or update a segment'),
  ),
  v.metadata({ ref: 'upsertSegmentSchema' }),
)

export type UpsertSegmentSchema = v.InferOutput<typeof UpsertSegmentSchemaSchema>

export const UserAccessOverviewSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      overview: v.pipe(
        v.strictObject({
          root: v.pipe(
            v.array(
              v.strictObject({
                id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The ID of the permission'),
                  v.metadata({ examples: [1] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the permission'),
                  v.metadata({ examples: ['CREATE_FEATURE_STRATEGY'] }),
                ),
                displayName: v.pipe(
                  v.string(),
                  v.description('The display name of the permission'),
                  v.metadata({ examples: ['Create activation strategies'] }),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('The type of the permission'),
                  v.metadata({ examples: ['environment'] }),
                ),
                environment: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description('The environment that the permission applies to'),
                    v.metadata({ examples: ['dev'] }),
                  ),
                ),
                hasPermission: v.pipe(
                  v.boolean(),
                  v.description('Whether the user has this permission'),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description('The list of root permissions'),
          ),
          groups: v.pipe(
            v.array(GroupItemSchemaSchema),
            v.description('Experimental: The list of groups the user is in'),
          ),
          project: v.pipe(
            v.array(
              v.strictObject({
                id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The ID of the permission'),
                  v.metadata({ examples: [1] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the permission'),
                  v.metadata({ examples: ['CREATE_FEATURE_STRATEGY'] }),
                ),
                displayName: v.pipe(
                  v.string(),
                  v.description('The display name of the permission'),
                  v.metadata({ examples: ['Create activation strategies'] }),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('The type of the permission'),
                  v.metadata({ examples: ['environment'] }),
                ),
                environment: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description('The environment that the permission applies to'),
                    v.metadata({ examples: ['dev'] }),
                  ),
                ),
                hasPermission: v.pipe(
                  v.boolean(),
                  v.description('Whether the user has this permission'),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description('The list of project permissions'),
          ),
          environment: v.pipe(
            v.array(
              v.strictObject({
                id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The ID of the permission'),
                  v.metadata({ examples: [1] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the permission'),
                  v.metadata({ examples: ['CREATE_FEATURE_STRATEGY'] }),
                ),
                displayName: v.pipe(
                  v.string(),
                  v.description('The display name of the permission'),
                  v.metadata({ examples: ['Create activation strategies'] }),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('The type of the permission'),
                  v.metadata({ examples: ['environment'] }),
                ),
                environment: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description('The environment that the permission applies to'),
                    v.metadata({ examples: ['dev'] }),
                  ),
                ),
                hasPermission: v.pipe(
                  v.boolean(),
                  v.description('Whether the user has this permission'),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description('The list of environment permissions'),
          ),
        }),
        v.description('The access overview (list of permissions) for the user'),
      ),
      user: v.pipe(UserSchemaSchema, v.description('The user that this access overview is for')),
      rootRole: v.pipe(
        RoleSchemaSchema,
        v.description('The name of the root role that this user has'),
      ),
      projectRoles: v.pipe(
        v.array(
          v.strictObject({
            id: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description('The role id'),
              v.metadata({ examples: [9] }),
            ),
            type: v.pipe(
              v.string(),
              v.description(
                'A role can either be a global root role (applies to all projects) or a project role',
              ),
              v.metadata({ examples: ['root'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('The name of the role'),
              v.metadata({ examples: ['Editor'] }),
            ),
            description: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "A more detailed description of the role and what use it's intended for",
                ),
                v.metadata({
                  examples: [
                    'Users with the editor role have access to most features in Unleash but can not manage users and roles in the global scope. Editors will be added as project owners when creating projects and get superuser rights within the context of these projects. Users with the editor role will also get access to most permissions on the default project by default.',
                  ],
                }),
              ),
            ),
            project: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('What project the role belongs to'),
                v.metadata({ examples: ['default'] }),
              ),
            ),
            permissions: v.pipe(
              v.array(
                v.strictObject({
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The ID of the permission'),
                    v.metadata({ examples: [1] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the permission'),
                    v.metadata({ examples: ['CREATE_FEATURE_STRATEGY'] }),
                  ),
                  displayName: v.pipe(
                    v.string(),
                    v.description('The display name of the permission'),
                    v.metadata({ examples: ['Create activation strategies'] }),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description('The type of the permission'),
                    v.metadata({ examples: ['environment'] }),
                  ),
                  environment: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description('The environment that the permission applies to'),
                      v.metadata({ examples: ['dev'] }),
                    ),
                  ),
                }),
              ),
              v.description('The permissions that this role has'),
            ),
          }),
        ),
        v.description('The list of project roles that this user has in the selected project'),
      ),
    }),
    v.description('Describes the access overview (list of permissions and metadata) for a user.'),
  ),
  v.metadata({ ref: 'userAccessOverviewSchema' }),
)

export type UserAccessOverviewSchema = v.InferOutput<typeof UserAccessOverviewSchemaSchema>

export const UserRecentFlagSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('Unique feature name'),
        v.metadata({ examples: ['disable-comments'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
        ),
        v.metadata({ examples: ['kill-switch'] }),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('Detailed description of the feature'),
        v.metadata({
          examples: ['Controls disabling of the comments section in case of an incident'],
        }),
      ),
      dependencyType: v.pipe(
        v.nullable(v.picklist(['parent', 'child'])),
        v.description(
          "The type of dependency. 'parent' means that the feature is a parent feature, 'child' means that the feature is a child feature.",
        ),
        v.metadata({ examples: ['parent'] }),
      ),
      project: v.pipe(
        v.string(),
        v.description('Name of the project the feature belongs to'),
        v.metadata({ examples: ['dx-squad'] }),
      ),
      stale: v.pipe(
        v.boolean(),
        v.description(
          '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
        ),
        v.metadata({ examples: [false] }),
      ),
      favorite: v.pipe(
        v.boolean(),
        v.description('`true` if the feature was favorited, otherwise `false`.'),
        v.metadata({ examples: [true] }),
      ),
      impressionData: v.pipe(
        v.boolean(),
        v.description(
          '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
        ),
        v.metadata({ examples: [false] }),
      ),
      createdAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The date the feature was created'),
        v.metadata({ examples: ['2023-01-28T15:21:39.975Z'] }),
      ),
      archivedAt: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The date the feature was archived'),
        v.metadata({ examples: ['2023-01-29T15:21:39.975Z'] }),
      ),
      environments: v.pipe(
        v.array(FeatureSearchEnvironmentSchemaSchema),
        v.description('The list of environments where the feature can be used'),
      ),
      segments: v.pipe(
        v.array(v.string()),
        v.description('The list of segments the feature is enabled for.'),
        v.metadata({ examples: [['pro-users', 'main-segment']] }),
      ),
      tags: v.optional(
        v.pipe(v.nullable(v.array(TagSchemaSchema)), v.description('The list of feature tags')),
      ),
      lifecycle: v.optional(
        v.pipe(
          v.strictObject({
            stage: v.pipe(
              v.picklist(['initial', 'pre-live', 'live', 'completed', 'archived']),
              v.description('The name of the current lifecycle stage'),
              v.metadata({ examples: ['initial'] }),
            ),
            status: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
                ),
                v.metadata({ examples: ['kept'] }),
              ),
            ),
            enteredStageAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the feature entered this stage'),
              v.metadata({ examples: ['2023-01-28T15:21:39.975Z'] }),
            ),
          }),
          v.description('Current lifecycle stage of the feature'),
        ),
      ),
      createdBy: v.pipe(
        v.strictObject({
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The user id'),
            v.metadata({ examples: [123] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Name of the user'),
            v.metadata({ examples: ['User'] }),
          ),
          imageUrl: v.pipe(
            v.string(),
            v.description('URL used for the user profile image'),
            v.metadata({ examples: ['https://example.com/242x200.png'] }),
          ),
        }),
        v.description('User who created the feature flag'),
      ),
      userLastUpdatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the current user created or last changed this flag.'),
        v.metadata({ examples: ['2026-11-09T12:00:00.000Z'] }),
      ),
    }),
    v.description('A flag the current user recently worked on.'),
  ),
  v.metadata({ ref: 'userRecentFlagSchema' }),
)

export type UserRecentFlagSchema = v.InferOutput<typeof UserRecentFlagSchemaSchema>

export const UserRecentFlagsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      flags: v.pipe(
        v.array(UserRecentFlagSchemaSchema),
        v.description('The page of flags the current user most recently worked on.'),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The maximum number of flags returned in this page.'),
        v.metadata({ examples: [100] }),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The number of flags skipped before this page.'),
        v.metadata({ examples: [0] }),
      ),
    }),
    v.description('Flags the current user interacted with, most recent first.'),
  ),
  v.metadata({ ref: 'userRecentFlagsSchema' }),
)

export type UserRecentFlagsSchema = v.InferOutput<typeof UserRecentFlagsSchemaSchema>

export const UserSettingSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      value: v.pipe(
        v.any(),
        v.description('Any JSON value. `null` marks the setting as removed.'),
        v.metadata({ examples: ['dark'] }),
      ),
      expiresAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the setting expires. Left out when it never expires.'),
          v.metadata({ examples: ['2026-12-01T12:00:00.000Z'] }),
        ),
      ),
    }),
    v.description('One setting of the current user.'),
  ),
  v.metadata({ ref: 'userSettingSchema' }),
)

export type UserSettingSchema = v.InferOutput<typeof UserSettingSchemaSchema>

export const UserSettingsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      settings: v.pipe(
        v.record(v.string(), UserSettingSchemaSchema),
        v.description('Settings by key. Keys are free-form and chosen by the client.'),
        v.metadata({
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
      ),
    }),
    v.description('Settings of the current user, such as UI preferences.'),
  ),
  v.metadata({ ref: 'userSettingsSchema' }),
)

export type UserSettingsSchema = v.InferOutput<typeof UserSettingsSchemaSchema>

export const UsersGroupsBaseSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        groups: v.pipe(
          v.array(GroupSchemaSchema),
          v.description('A list of user groups and their configuration.'),
          v.metadata({
            examples: [
              [{ id: 1, name: 'unleash-e2e-7095756699593281', userCount: 1, rootRole: null }],
            ],
          }),
        ),
        users: v.pipe(
          v.array(UserSchemaSchema),
          v.description('A list of users.'),
          v.metadata({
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
      }),
    ),
    v.description('An overview of user groups and users.'),
  ),
  v.metadata({ ref: 'usersGroupsBaseSchema' }),
)

export type UsersGroupsBaseSchema = v.InferOutput<typeof UsersGroupsBaseSchemaSchema>

export const UsersSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      users: v.pipe(
        v.array(UserSchemaSchema),
        v.description('A list of users in the Unleash instance.'),
      ),
      rootRoles: v.optional(
        v.pipe(
          v.array(RoleSchemaSchema),
          v.description(
            'A list of [root roles](https://docs.getunleash.io/concepts/rbac#predefined-roles) in the Unleash instance.',
          ),
        ),
      ),
    }),
    v.description('Users and root roles'),
  ),
  v.metadata({ ref: 'usersSchema' }),
)

export type UsersSchema = v.InferOutput<typeof UsersSchemaSchema>

export const UsersSearchSchemaSchema = v.pipe(
  v.pipe(v.array(UserSchemaSchema), v.description('A list of users')),
  v.metadata({ ref: 'usersSearchSchema' }),
)

export type UsersSearchSchema = v.InferOutput<typeof UsersSearchSchemaSchema>

export const ValidateArchiveFeaturesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      parentsWithChildFeatures: v.pipe(
        v.array(v.string()),
        v.description(
          'List of parent features that would orphan child features that are not part of the archive operation',
        ),
        v.metadata({ examples: [['my-feature-4', 'my-feature-5', 'my-feature-6']] }),
      ),
      hasDeletedDependencies: v.pipe(
        v.boolean(),
        v.description('Whether any dependencies will be deleted as part of archive'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description('Validation details for features archive operation'),
  ),
  v.metadata({ ref: 'validateArchiveFeaturesSchema' }),
)

export type ValidateArchiveFeaturesSchema = v.InferOutput<
  typeof ValidateArchiveFeaturesSchemaSchema
>

export const ValidateFeatureSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The feature name to validate.'),
        v.metadata({ examples: ['my-feature-3'] }),
      ),
      projectId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The id of the project that the feature flag will belong to. If the target project has a feature naming pattern defined, the name will be validated against that pattern.',
          ),
          v.metadata({ examples: ['project-y'] }),
        ),
      ),
    }),
    v.description("Data used to validate a feature flag's name."),
  ),
  v.metadata({ ref: 'validateFeatureSchema' }),
)

export type ValidateFeatureSchema = v.InferOutput<typeof ValidateFeatureSchemaSchema>

export const ValidatePasswordSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      password: v.pipe(
        v.string(),
        v.description('The password to validate'),
        v.metadata({ examples: ['hunter2'] }),
      ),
    }),
    v.description(
      'Used to validate passwords obeying [Unleash password guidelines](https://docs.getunleash.io/using-unleash/deploy/configuring-unleash#securing-unleash)',
    ),
  ),
  v.metadata({ ref: 'validatePasswordSchema' }),
)

export type ValidatePasswordSchema = v.InferOutput<typeof ValidatePasswordSchemaSchema>

export const ValidateTagTypeSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      valid: v.pipe(
        v.boolean(),
        v.description('Whether or not the tag type is valid.'),
        v.metadata({ examples: [true] }),
      ),
      tagType: TagTypeSchemaSchema,
    }),
    v.description('The result of validating a tag type.'),
  ),
  v.metadata({ ref: 'validateTagTypeSchema' }),
)

export type ValidateTagTypeSchema = v.InferOutput<typeof ValidateTagTypeSchemaSchema>

export const ValidatedEdgeTokensSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      tokens: v.pipe(
        v.array(EdgeTokenSchemaSchema),
        v.description(
          'The list of Unleash token objects. Each object contains the token itself and some additional metadata.',
        ),
      ),
    }),
    v.description('A object containing a list of valid Unleash tokens.'),
  ),
  v.metadata({ ref: 'validatedEdgeTokensSchema' }),
)

export type ValidatedEdgeTokensSchema = v.InferOutput<typeof ValidatedEdgeTokensSchemaSchema>

export const VariantsSchemaSchema = v.pipe(
  v.pipe(v.array(VariantSchemaSchema), v.description('A list of variants')),
  v.metadata({ ref: 'variantsSchema' }),
)

export type VariantsSchema = v.InferOutput<typeof VariantsSchemaSchema>

export const ActionableChangeRequestsSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The number of actionable change requests in the project.'),
      ),
    }),
    v.description('Data related to actionable change requests in a project.'),
  ),
  v.metadata({ ref: 'actionableChangeRequestsSchema' }),
)

export type ActionableChangeRequestsSchema = v.InferOutput<
  typeof ActionableChangeRequestsSchemaSchema
>

export const AdminPermissionSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The identifier for this permission'),
        v.metadata({ examples: [3] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of this permission'),
        v.metadata({ examples: ['UPDATE_FEATURE'] }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The name to display in listings of permissions'),
        v.metadata({ examples: ['Update feature flags'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'What level this permission applies to. Either root, project or the name of the environment it applies to',
        ),
        v.metadata({ examples: ['project'] }),
      ),
      environment: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Which environment this permission applies to'),
          v.metadata({ examples: ['development'] }),
        ),
      ),
    }),
    v.description('Describes a single permission'),
  ),
  v.metadata({ ref: 'adminPermissionSchema' }),
)

export type AdminPermissionSchema = v.InferOutput<typeof AdminPermissionSchemaSchema>

export const AdminPermissionsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      permissions: v.pipe(
        v.strictObject({
          root: v.optional(
            v.pipe(
              v.array(AdminPermissionSchemaSchema),
              v.description(
                'Permissions available at the root level, i.e. not connected to any specific project or environment',
              ),
            ),
          ),
          project: v.pipe(
            v.array(AdminPermissionSchemaSchema),
            v.description('Permissions available at the project level'),
          ),
          environments: v.pipe(
            v.array(
              v.strictObject({
                name: v.pipe(
                  v.string(),
                  v.description('The name of the environment'),
                  v.metadata({ examples: ['development'] }),
                ),
                permissions: v.pipe(
                  v.array(AdminPermissionSchemaSchema),
                  v.description('Permissions available for this environment'),
                ),
              }),
            ),
            v.description('A list of environments with available permissions per environment'),
          ),
        }),
        v.description(
          'Returns permissions available at all three levels (root|project|environment)',
        ),
      ),
      version: v.pipe(
        v.union([v.literal(1), v.literal(2)]),
        v.description(
          'The api version of this response. A natural increasing number. Only increases if format changes',
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
    v.description('What kind of permissions are available'),
  ),
  v.metadata({ ref: 'adminPermissionsSchema' }),
)

export type AdminPermissionsSchema = v.InferOutput<typeof AdminPermissionsSchemaSchema>

export const ChangeProjectSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      newProjectId: v.pipe(
        v.string(),
        v.description('The project to move the feature flag to.'),
        v.metadata({ examples: ['newProject'] }),
      ),
    }),
    v.description('Data required to move a feature flag to a project.'),
  ),
  v.metadata({ ref: 'changeProjectSchema' }),
)

export type ChangeProjectSchema = v.InferOutput<typeof ChangeProjectSchemaSchema>

export const CloneEnvironmentSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the new cloned environment, this cannot be changed later'),
        v.metadata({ examples: ['development'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Updates the type of environment (i.e. development or production).'),
        v.metadata({ examples: ['development'] }),
      ),
      projects: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of projects that should be included in the cloned environment.'),
        ),
      ),
      clonePermissions: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Copies the RBAC permissions from the source environment if true. Defaults to true',
          ),
        ),
      ),
    }),
    v.description('Data used to clone an environment.'),
  ),
  v.metadata({ ref: 'cloneEnvironmentSchema' }),
)

export type CloneEnvironmentSchema = v.InferOutput<typeof CloneEnvironmentSchemaSchema>

export const CreateEnvironmentSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9~_.-]+$/)),
        v.description(
          'The name of the environment. Must be a URL-friendly string according to [RFC 3968, section 2.3](https://www.rfc-editor.org/rfc/rfc3986#section-2.3)',
        ),
      ),
      type: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types) you would like to create. Unleash officially recognizes the following values:\n- `development`\n- `test`\n- `preproduction`\n- `production`\n\nIf you pass a string that is not one of the recognized values, Unleash will accept it, but it will carry no special semantics.',
        ),
      ),
      enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Newly created environments are enabled by default. Set this property to `false` to create the environment in a disabled state.',
          ),
        ),
      ),
      sortOrder: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Defines where in the list of environments to place this environment. The list uses an ascending sort, so lower numbers are shown first. You can change this value later.',
          ),
        ),
      ),
      requiredApprovals: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'Experimental field. The number of approvals required before a change request can be applied in this environment.',
          ),
          v.metadata({ examples: [3] }),
        ),
      ),
    }),
    v.description(
      'Data required to create a new [environment](https://docs.getunleash.io/concepts/environments)',
    ),
  ),
  v.metadata({ ref: 'createEnvironmentSchema' }),
)

export type CreateEnvironmentSchema = v.InferOutput<typeof CreateEnvironmentSchemaSchema>

export const CreateProjectSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9_~.-]*/)),
          v.description(
            "The project's identifier. If this property is not present or is an empty string, Unleash will generate the project id automatically. This property is deprecated.",
          ),
          v.metadata({ examples: ['pet-shop'], deprecated: true }),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^(?!\s*$).+/)),
        v.description(
          "The project's name. The name must contain at least one non-whitespace character.",
        ),
        v.metadata({ examples: ['Pet shop'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description("The project's description."),
          v.metadata({ examples: ['This project contains features related to the new pet shop.'] }),
        ),
      ),
      mode: v.pipe(
        v.optional(v.picklist(['open', 'protected', 'private']), 'open'),
        v.description('A mode of the project affecting what actions are possible in this project'),
        v.metadata({ examples: ['open'] }),
      ),
      defaultStickiness: v.pipe(
        v.optional(v.string(), 'default'),
        v.description(
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        ),
        v.metadata({ examples: ['userId'] }),
      ),
      environments: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['production'] }))),
          v.description(
            'A list of environments that should be enabled for this project. If this property is missing, Unleash will default to enabling all non-deprecated environments for the project. An empty list will result in no environment enabled for the project.',
          ),
          v.metadata({ examples: [['production', 'development']] }),
        ),
      ),
      changeRequestEnvironments: v.optional(
        v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the environment to configure change requests for.'),
                v.metadata({ examples: ['production'] }),
              ),
              requiredApprovals: v.pipe(
                v.optional(v.pipe(v.number(), v.integer()), 1),
                v.description(
                  'The number of approvals required for a change request to be fully approved and ready to applied in this environment. If no value is provided, it will be set to the default number, which is 1. Values will be clamped to between 1 and 10 inclusive.',
                ),
                v.metadata({ examples: [3] }),
              ),
            }),
          ),
          v.description(
            'A list of environments that should have change requests enabled. If the list includes environments not in the `environments` list, they will still have change requests enabled.',
          ),
        ),
      ),
    }),
    v.description(
      'Data used to create a new [project](https://docs.getunleash.io/concepts/projects).',
    ),
  ),
  v.metadata({ ref: 'createProjectSchema' }),
)

export type CreateProjectSchema = v.InferOutput<typeof CreateProjectSchemaSchema>

export const CreateRoleWithPermissionsSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the custom role'),
          v.metadata({ examples: ['external-contributors'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A more detailed description of the custom role and what use it's intended for",
            ),
            v.metadata({
              examples: [
                'Users with external-contributors role have limited access to most features in Unleash',
              ],
            }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['root-custom', 'custom']),
            v.description(
              '[Custom root roles](https://docs.getunleash.io/concepts/rbac#custom-root-roles) (type=root-custom) are root roles with a custom set of permissions. [Custom project roles](https://docs.getunleash.io/concepts/rbac#custom-project-roles) (type=custom) contain a specific set of permissions for project resources.',
            ),
            v.metadata({ examples: ['root-custom'] }),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.array(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The name of the permission'),
                  v.metadata({ examples: ['CREATE_PROJECT'] }),
                ),
                environment: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The environments of the permission if the permission is environment specific',
                    ),
                    v.metadata({ examples: ['development'] }),
                  ),
                ),
              }),
            ),
            v.description('A list of permissions assigned to this role'),
          ),
        ),
      }),
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the custom role'),
          v.metadata({ examples: ['external-contributors'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A more detailed description of the custom role and what use it's intended for",
            ),
            v.metadata({
              examples: [
                'Users with external-contributors role have limited access to most features in Unleash',
              ],
            }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.literal('custom'),
            v.description(
              '[Custom project roles](https://docs.getunleash.io/concepts/rbac#custom-project-roles) contain a specific set of permissions for project resources.',
            ),
            v.metadata({ examples: ['custom'] }),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.array(
              v.object({
                id: v.pipe(
                  v.number(),
                  v.description('The id of the permission'),
                  v.metadata({ examples: [2] }),
                ),
                name: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The name of the permission'),
                    v.metadata({ examples: ['CREATE_PROJECT'] }),
                  ),
                ),
                environment: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The environments of the permission if the permission is environment specific',
                    ),
                    v.metadata({ examples: ['development'] }),
                  ),
                ),
              }),
            ),
            v.description('A list of permissions assigned to this role'),
          ),
        ),
      }),
    ]),
    v.description(
      'A write model for the custom role and permissions to allow Unleash to decide what actions a role holder is allowed to perform',
    ),
  ),
  v.metadata({ ref: 'createRoleWithPermissionsSchema' }),
)

export type CreateRoleWithPermissionsSchema = v.InferOutput<
  typeof CreateRoleWithPermissionsSchemaSchema
>

export const InvoicesSchemaSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.strictObject({
          amountFormatted: v.pipe(
            v.string(),
            v.description('A formatted representation of the amount due.'),
            v.metadata({ examples: ['€ 123.00'] }),
          ),
          paid: v.pipe(
            v.boolean(),
            v.description('`true` if the invoice has been paid, `false` if it has not.'),
            v.metadata({ examples: [true] }),
          ),
          status: v.pipe(
            v.string(),
            v.description('The current status of the invoice'),
            v.metadata({ examples: ['pending'] }),
          ),
          dueDate: v.optional(
            v.pipe(
              v.string(),
              v.description('When the invoice is due'),
              v.metadata({ examples: ['2018-11-13'] }),
            ),
          ),
          invoiceURL: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('A URL pointing to where the invoice can be found.'),
            v.metadata({ examples: ['https://invoice.url'] }),
          ),
          invoicePDF: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('A link to a PDF-version of the invoice.'),
            v.metadata({ examples: ['https://invoice.url/pdf'] }),
          ),
        }),
        v.description('Data describing an invoice'),
      ),
    ),
    v.description('A list of invoices'),
  ),
  v.metadata({ ref: 'invoicesSchema' }),
)

export type InvoicesSchema = v.InferOutput<typeof InvoicesSchemaSchema>

export const OidcSettingsSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({
        enabled: v.pipe(
          v.literal(true),
          v.description('Whether to enable or disable OpenID Connect for this instance'),
          v.metadata({ examples: [true] }),
        ),
        discoverUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
            ),
            v.metadata({
              examples: ['https://myoidchost.azure.com/.well-known/openid-configuration'],
            }),
          ),
        ),
        clientId: v.pipe(
          v.string(),
          v.description('The OIDC client ID of this application.'),
          v.metadata({ examples: ['FB87266D-CDDB-4BCF-BB1F-8392FD0EDC1B'] }),
        ),
        secret: v.pipe(
          v.string(),
          v.description('Shared secret from OpenID server. Used to authenticate login requests'),
          v.metadata({ examples: ['qjcVfeFjEfoYAF3AEsX2IMUWYuUzAbXO'] }),
        ),
        autoCreate: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Auto create users based on email addresses from login tokens'),
          ),
        ),
        enableSingleSignOut: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
            ),
          ),
        ),
        defaultRootRole: v.optional(
          v.pipe(
            v.picklist(['Viewer', 'Editor', 'Admin']),
            v.description(
              '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
            ),
          ),
        ),
        defaultRootRoleId: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        emailDomains: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
            ),
            v.metadata({ examples: ['getunleash.io,getunleash.ai'] }),
          ),
        ),
        acrValues: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
            ),
            v.metadata({ examples: ['urn:okta:loa:2fa:any phr'] }),
          ),
        ),
        idTokenSigningAlgorithm: v.optional(
          v.pipe(
            v.picklist(['RS256', 'RS384', 'RS512']),
            v.description(
              'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
            ),
            v.metadata({ examples: ['RS256'] }),
          ),
        ),
        enableGroupSyncing: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        groupJsonPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
            ),
            v.metadata({ examples: ['groups'] }),
          ),
        ),
        addGroupsScope: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When enabled Unleash will also request the 'groups' scope as part of the login request.",
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        enablePkce: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        extraScopes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
            ),
            v.metadata({ examples: ['custom_scope1 custom_scope2'] }),
          ),
        ),
      }),
      v.partial(
        v.object({
          enabled: v.pipe(
            v.literal(false),
            v.description('Whether to enable or disable OpenID Connect for this instance'),
            v.metadata({ examples: [false] }),
          ),
          discoverUrl: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
            ),
            v.metadata({
              examples: ['https://myoidchost.azure.com/.well-known/openid-configuration'],
            }),
          ),
          clientId: v.pipe(
            v.string(),
            v.description('The OIDC client ID of this application.'),
            v.metadata({ examples: ['FB87266D-CDDB-4BCF-BB1F-8392FD0EDC1B'] }),
          ),
          secret: v.pipe(
            v.string(),
            v.description('Shared secret from OpenID server. Used to authenticate login requests'),
            v.metadata({ examples: ['qjcVfeFjEfoYAF3AEsX2IMUWYuUzAbXO'] }),
          ),
          autoCreate: v.pipe(
            v.boolean(),
            v.description('Auto create users based on email addresses from login tokens'),
          ),
          enableSingleSignOut: v.pipe(
            v.boolean(),
            v.description(
              'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
            ),
          ),
          defaultRootRole: v.pipe(
            v.picklist(['Viewer', 'Editor', 'Admin']),
            v.description(
              '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
            ),
          ),
          defaultRootRoleId: v.pipe(
            v.number(),
            v.description(
              'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
            ),
            v.metadata({ examples: [2] }),
          ),
          emailDomains: v.pipe(
            v.string(),
            v.description(
              'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
            ),
            v.metadata({ examples: ['getunleash.io,getunleash.ai'] }),
          ),
          acrValues: v.pipe(
            v.string(),
            v.description(
              'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
            ),
            v.metadata({ examples: ['urn:okta:loa:2fa:any phr'] }),
          ),
          idTokenSigningAlgorithm: v.pipe(
            v.picklist(['RS256', 'RS384', 'RS512']),
            v.description(
              'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
            ),
            v.metadata({ examples: ['RS256'] }),
          ),
          enableGroupSyncing: v.pipe(
            v.boolean(),
            v.description(
              'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
            ),
            v.metadata({ examples: [false] }),
          ),
          groupJsonPath: v.pipe(
            v.string(),
            v.description(
              'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
            ),
            v.metadata({ examples: ['groups'] }),
          ),
          addGroupsScope: v.pipe(
            v.boolean(),
            v.description(
              "When enabled Unleash will also request the 'groups' scope as part of the login request.",
            ),
            v.metadata({ examples: [false] }),
          ),
          enablePkce: v.pipe(
            v.boolean(),
            v.description(
              'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
            ),
            v.metadata({ examples: [false] }),
          ),
          extraScopes: v.pipe(
            v.string(),
            v.description(
              'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
            ),
            v.metadata({ examples: ['custom_scope1 custom_scope2'] }),
          ),
        }),
      ),
    ]),
    v.description('Settings for configuring OpenID Connect as a login provider for Unleash'),
  ),
  v.metadata({ ref: 'oidcSettingsSchema' }),
)

export type OidcSettingsSchema = v.InferOutput<typeof OidcSettingsSchemaSchema>

export const PasswordAuthSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        disabled: v.pipe(
          v.boolean(),
          v.description('Is username/password authentication disabled'),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    v.description('Does the server allow username/password authentication'),
  ),
  v.metadata({ ref: 'passwordAuthSchema' }),
)

export type PasswordAuthSchema = v.InferOutput<typeof PasswordAuthSchemaSchema>

export const UserWithProjectRoleSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      isAPI: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether this user is authenticated through Unleash tokens or logged in with a session',
          ),
          v.metadata({ examples: [false], deprecated: true }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the user'),
          v.metadata({ examples: ['Hunter Burgan'] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description("The user's email address"),
          v.metadata({ examples: ['hunter@hunter.com'] }),
        ),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description("The user's ID in the Unleash system"),
        v.metadata({ examples: [1] }),
      ),
      imageUrl: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description("A URL pointing to the user's image."),
        ),
      ),
      addedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When this user was added to the project'),
          v.metadata({ examples: ['2023-08-01T14:35:16Z'] }),
        ),
      ),
      roleId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The ID of the role this user has in the given project'),
          v.metadata({ examples: [5] }),
        ),
      ),
      roles: v.optional(
        v.pipe(
          v.array(
            v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.metadata({ examples: [5] })),
          ),
          v.description('A list of roles this user has in the given project'),
        ),
      ),
    }),
    v.description('Data about a user including their project role'),
  ),
  v.metadata({ ref: 'userWithProjectRoleSchema' }),
)

export type UserWithProjectRoleSchema = v.InferOutput<typeof UserWithProjectRoleSchemaSchema>

export const ProjectUsersSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      users: v.pipe(
        v.array(UserWithProjectRoleSchemaSchema),
        v.description('A list of users with access to this project and their role within it.'),
      ),
      roles: v.pipe(
        v.array(RoleSchemaSchema),
        v.description('A list of roles that are available for this project'),
      ),
    }),
    v.description('An overview of users and available roles within a project.'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'projectUsersSchema' }),
)

export type ProjectUsersSchema = v.InferOutput<typeof ProjectUsersSchemaSchema>

export const ProjectAccessConfigurationSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      roles: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('The id of the role.'),
                v.metadata({ examples: [1] }),
              ),
              groups: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description('A list of group ids that will be assigned this role'),
                v.metadata({ examples: [[1, 2, 3]] }),
              ),
              users: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description('A list of user ids that will be assigned this role'),
                v.metadata({ examples: [[1, 2, 3]] }),
              ),
            }),
          ),
        ),
        v.description('A list of roles that are available within this project.'),
      ),
    }),
    v.description(
      'An object describing roles for a project and what users and groups are part of that role.',
    ),
  ),
  v.metadata({ ref: 'projectAccessConfigurationSchema' }),
)

export type ProjectAccessConfigurationSchema = v.InferOutput<
  typeof ProjectAccessConfigurationSchemaSchema
>

export const GroupWithProjectRoleSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the group'),
          v.metadata({ examples: ['DX team'] }),
        ),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description("The group's ID in the Unleash system"),
        v.metadata({ examples: [1] }),
      ),
      addedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When this group was added to the project'),
          v.metadata({ examples: ['2023-08-01T14:35:16Z'] }),
        ),
      ),
      roleId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('The ID of the role this group has in the given project'),
          v.metadata({ examples: [5] }),
        ),
      ),
      roles: v.optional(
        v.pipe(
          v.array(
            v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.metadata({ examples: [5] })),
          ),
          v.description('A list of roles this user has in the given project'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A custom description of the group'),
          v.metadata({ examples: ['Current members of the DX squad'] }),
        ),
      ),
      mappingsSSO: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('A list of SSO groups that should map to this Unleash group'),
          v.metadata({ examples: [['SSOGroup1', 'SSOGroup2']] }),
        ),
      ),
      rootRole: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description(
            'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      createdBy: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A user who created this group'),
          v.metadata({ examples: ['admin'] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When was this group created'),
          v.metadata({ examples: ['2023-06-30T11:41:00.123Z'] }),
        ),
      ),
      users: v.optional(
        v.pipe(
          v.array(GroupUserModelSchemaSchema),
          v.description('A list of users belonging to this group'),
        ),
      ),
      scimId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The SCIM ID of the group, only present if managed by SCIM'),
          v.metadata({ examples: ['01HTMEXAMPLESCIMID7SWWGHN7'] }),
        ),
      ),
    }),
    v.description('Data about a group including their project role'),
  ),
  v.metadata({ ref: 'groupWithProjectRoleSchema' }),
)

export type GroupWithProjectRoleSchema = v.InferOutput<typeof GroupWithProjectRoleSchemaSchema>

export const ProjectAccessSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      groups: v.pipe(
        v.array(GroupWithProjectRoleSchemaSchema),
        v.description('A list of groups that have access to this project'),
      ),
      users: v.pipe(
        v.array(UserWithProjectRoleSchemaSchema),
        v.description('A list of users and their roles within this project'),
      ),
      roles: v.pipe(
        v.array(RoleSchemaSchema),
        v.description('A list of roles that are available within this project.'),
      ),
    }),
    v.description('An object describing access permissions for a given project.'),
  ),
  v.metadata({ ref: 'projectAccessSchema' }),
)

export type ProjectAccessSchema = v.InferOutput<typeof ProjectAccessSchemaSchema>

export const ProjectAddAccessSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      roles: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('A role ID'),
            v.metadata({ examples: [5] }),
          ),
        ),
        v.description('A list of role IDs'),
      ),
      groups: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('A group ID'),
            v.metadata({ examples: [5] }),
          ),
        ),
        v.description('A list of group IDs'),
      ),
      users: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('A user ID'),
            v.metadata({ examples: [5] }),
          ),
        ),
        v.description('A list of user IDs'),
      ),
    }),
    v.description(
      'An object containing a collection of roles, a collection of groups and a collection of users.',
    ),
  ),
  v.metadata({ ref: 'projectAddAccessSchema' }),
)

export type ProjectAddAccessSchema = v.InferOutput<typeof ProjectAddAccessSchemaSchema>

export const ProjectCreatedSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9_~.-]+/)),
        v.description("The project's identifier."),
        v.metadata({ examples: ['pet-shop'] }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description("The project's name."),
        v.metadata({ examples: ['Pet shop'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description("The project's description."),
          v.metadata({ examples: ['This project contains features related to the new pet shop.'] }),
        ),
      ),
      featureLimit: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'A limit on the number of features allowed in the project. `null` if no limit.',
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      mode: v.optional(
        v.pipe(
          v.picklist(['open', 'protected', 'private']),
          v.description(
            'A mode of the project affecting what actions are possible in this project',
          ),
          v.metadata({ examples: ['open'] }),
        ),
      ),
      defaultStickiness: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
          ),
          v.metadata({ examples: ['userId'] }),
        ),
      ),
      environments: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('The environments enabled for the project.'),
          v.metadata({ examples: [['production', 'staging']] }),
        ),
      ),
      changeRequestEnvironments: v.optional(
        v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description(
                  'The name of the environment this change request configuration applies to.',
                ),
                v.metadata({ examples: ['production'] }),
              ),
              requiredApprovals: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
                v.description(
                  'The number of approvals required for a change request to be fully approved and ready to applied in this environment. If no value is provided, it will be set to the default number, which is 1. The value must be greater than or equal to 1.',
                ),
                v.metadata({ examples: [3] }),
              ),
            }),
          ),
          v.description('The list of environments that have change requests enabled.'),
        ),
      ),
    }),
    v.description('Details about the newly created project.'),
  ),
  v.metadata({ ref: 'projectCreatedSchema' }),
)

export type ProjectCreatedSchema = v.InferOutput<typeof ProjectCreatedSchemaSchema>

export const ProjectRoleSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      project: v.pipe(
        v.string(),
        v.description('The id of the project user and group count are counted for.'),
        v.metadata({ examples: ['project-a'] }),
      ),
      role: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Id of the role the user and group count are counted for.'),
          v.metadata({ examples: [3] }),
        ),
      ),
      userCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Number of users mapped to this project.'),
          v.metadata({ examples: [1] }),
        ),
      ),
      serviceAccountCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Number of service accounts mapped to this project.'),
          v.metadata({ examples: [1] }),
        ),
      ),
      groupCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description('Number of groups mapped to this project.'),
          v.metadata({ examples: [1] }),
        ),
      ),
    }),
    v.description(
      'An overview of how many users and groups are mapped to the specified project with the specified role.',
    ),
  ),
  v.metadata({ ref: 'projectRoleSchema' }),
)

export type ProjectRoleSchema = v.InferOutput<typeof ProjectRoleSchemaSchema>

export const ProjectRoleUsageSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        projects: v.pipe(
          v.array(ProjectRoleSchemaSchema),
          v.description(
            'A collection of projects with counts of users and groups mapped to them with specified roles.',
          ),
        ),
      }),
    ),
    v.description(
      'A collection of projects with counts of users and groups mapped to them with specified roles.',
    ),
  ),
  v.metadata({ ref: 'projectRoleUsageSchema' }),
)

export type ProjectRoleUsageSchema = v.InferOutput<typeof ProjectRoleUsageSchemaSchema>

export const RoleWithPermissionsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(v.number(), v.description('The role id'), v.metadata({ examples: [9] })),
      type: v.pipe(
        v.string(),
        v.description(
          'A role can either be a global `root` role, or a `project` role or a `custom` project role or a custom global `root-custom` role',
        ),
        v.metadata({ examples: ['root'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the role'),
        v.metadata({ examples: ['Editor'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description("A more detailed description of the role and what use it's intended for"),
          v.metadata({
            examples: [
              'Users with the editor role have access to most features in Unleash but can not manage users and roles in the global scope. Editors will be added as project owners when creating projects and get superuser rights within the context of these projects. Users with the editor role will also get access to most permissions on the default project by default.',
            ],
          }),
        ),
      ),
      permissions: v.pipe(
        v.array(AdminPermissionSchemaSchema),
        v.description('A list of permissions assigned to this role'),
      ),
    }),
    v.description(
      'A read model for the role and permissions to allow Unleash to decide what actions a role holder is allowed to perform',
    ),
  ),
  v.metadata({ ref: 'roleWithPermissionsSchema' }),
)

export type RoleWithPermissionsSchema = v.InferOutput<typeof RoleWithPermissionsSchemaSchema>

export const RoleWithVersionSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The version of this schema'),
        v.metadata({ examples: [1] }),
      ),
      roles: v.pipe(RoleSchemaSchema, v.description('A single role')),
    }),
    v.description('A single user role received after creation or update of a role'),
  ),
  v.metadata({ ref: 'roleWithVersionSchema' }),
)

export type RoleWithVersionSchema = v.InferOutput<typeof RoleWithVersionSchemaSchema>

export const RolesWithVersionSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The version of this schema'),
        v.metadata({ examples: [1] }),
      ),
      roles: v.pipe(v.array(RoleSchemaSchema), v.description('A list of roles')),
    }),
    v.description('A collection of user roles'),
  ),
  v.metadata({ ref: 'rolesWithVersionSchema' }),
)

export type RolesWithVersionSchema = v.InferOutput<typeof RolesWithVersionSchemaSchema>

export const SamlSettingsSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({
        enabled: v.optional(
          v.pipe(
            v.literal(true),
            v.description('Whether to enable or disable SAML 2.0 for this instance'),
            v.metadata({ examples: [true] }),
          ),
        ),
        entityId: v.pipe(
          v.string(),
          v.description('The SAML 2.0 entity ID'),
          v.metadata({ examples: ['http://localhost:8080/auth/realms/master'] }),
        ),
        signOnUrl: v.pipe(
          v.string(),
          v.description('Which URL to use for Single Sign On'),
          v.metadata({ examples: ['http://localhost:8080/auth/realms/master/protocol/saml'] }),
        ),
        certificate: v.pipe(
          v.string(),
          v.description('The X509 certificate used to validate requests'),
          v.metadata({
            examples: [
              'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
            ],
          }),
        ),
        signOutUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('Which URL to use for Single Sign Out'),
            v.metadata({ examples: ['http://localhost:8080/auth/realms/master/protocol/saml'] }),
          ),
        ),
        spCertificate: v.optional(
          v.pipe(
            v.string(),
            v.description('Signing certificate for sign out requests'),
            v.metadata({
              examples: [
                'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
              ],
            }),
          ),
        ),
        autoCreate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        emailDomains: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma separated list of email domains that Unleash will auto create user accounts for.',
            ),
            v.metadata({ examples: ['getunleash.io,unleash-hosted.com'] }),
          ),
        ),
        defaultRootRole: v.optional(
          v.pipe(
            v.picklist(['Viewer', 'Editor', 'Admin']),
            v.description('Assign this root role to auto created users'),
            v.metadata({ examples: ['Editor'] }),
          ),
        ),
        defaultRootRoleId: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        enableGroupSyncing: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        groupJsonPath: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
            ),
            v.metadata({ examples: ['groups'] }),
          ),
        ),
      }),
      v.partial(
        v.object({
          enabled: v.pipe(
            v.literal(false),
            v.description('Whether to enable or disable SAML 2.0 for this instance'),
            v.metadata({ examples: [false] }),
          ),
          entityId: v.pipe(
            v.string(),
            v.description('The SAML 2.0 entity ID'),
            v.metadata({ examples: ['http://localhost:8080/auth/realms/master'] }),
          ),
          signOnUrl: v.pipe(
            v.string(),
            v.description('Which URL to use for Single Sign On'),
            v.metadata({ examples: ['http://localhost:8080/auth/realms/master/protocol/saml'] }),
          ),
          certificate: v.pipe(
            v.string(),
            v.description('The X509 certificate used to validate requests'),
            v.metadata({
              examples: [
                'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
              ],
            }),
          ),
          signOutUrl: v.pipe(
            v.string(),
            v.description('Which URL to use for Single Sign Out'),
            v.metadata({ examples: ['http://localhost:8080/auth/realms/master/protocol/saml'] }),
          ),
          spCertificate: v.pipe(
            v.string(),
            v.description('Signing certificate for sign out requests'),
            v.metadata({
              examples: [
                'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
              ],
            }),
          ),
          autoCreate: v.pipe(
            v.boolean(),
            v.description(
              'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
            ),
            v.metadata({ examples: [true] }),
          ),
          emailDomains: v.pipe(
            v.string(),
            v.description(
              'A comma separated list of email domains that Unleash will auto create user accounts for.',
            ),
            v.metadata({ examples: ['getunleash.io,unleash-hosted.com'] }),
          ),
          defaultRootRole: v.pipe(
            v.picklist(['Viewer', 'Editor', 'Admin']),
            v.description('Assign this root role to auto created users'),
            v.metadata({ examples: ['Editor'] }),
          ),
          defaultRootRoleId: v.pipe(
            v.number(),
            v.description(
              'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
            ),
            v.metadata({ examples: [2] }),
          ),
          enableGroupSyncing: v.pipe(
            v.boolean(),
            v.description(
              'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
            ),
            v.metadata({ examples: [false] }),
          ),
          groupJsonPath: v.pipe(
            v.string(),
            v.description(
              'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
            ),
            v.metadata({ examples: ['groups'] }),
          ),
        }),
      ),
    ]),
    v.description('Settings used to authenticate via SAML'),
  ),
  v.metadata({ ref: 'samlSettingsSchema' }),
)

export type SamlSettingsSchema = v.InferOutput<typeof SamlSettingsSchemaSchema>

export const UpdateMilestoneStrategySchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sortOrder: v.pipe(
          v.number(),
          v.description(
            'The order of the strategy in the list in feature environment configuration',
          ),
        ),
        constraints: v.pipe(
          v.array(ConstraintSchemaSchema),
          v.description(
            'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
          ),
        ),
        title: v.pipe(
          v.nullable(v.string()),
          v.description('A descriptive title for the strategy'),
          v.metadata({ examples: ['Gradual Rollout 25-Prod'] }),
        ),
        disabled: v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'A toggle to disable the strategy. defaults to true. Disabled strategies are not evaluated or returned to the SDKs',
          ),
          v.metadata({ examples: [false] }),
        ),
        variants: v.pipe(
          v.array(StrategyVariantSchemaSchema),
          v.description('Strategy level variants'),
        ),
        segments: v.pipe(
          v.array(v.number()),
          v.description('A list of segment ids attached to the strategy'),
          v.metadata({ examples: [[1, 2]] }),
        ),
        parameters: ParametersSchemaSchema,
      }),
    ),
    v.description('Update a milestone strategy configuration for a feature flag'),
  ),
  v.metadata({ ref: 'updateMilestoneStrategySchema' }),
)

export type UpdateMilestoneStrategySchema = v.InferOutput<
  typeof UpdateMilestoneStrategySchemaSchema
>

export const CreateSafeguardSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      impactMetric: v.pipe(
        v.object({
          metricName: v.pipe(
            v.string(),
            v.description(
              'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
            ),
            v.metadata({ examples: ['unleash_counter_feature_toggle_usage_total'] }),
          ),
          timeRange: v.pipe(
            v.picklist(['hour', 'day', 'week', 'month']),
            v.description('The time range for the metric data.'),
            v.metadata({ examples: ['day'] }),
          ),
          aggregationMode: v.pipe(
            v.picklist(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50']),
            v.description('The aggregation mode for the metric data.'),
            v.metadata({ examples: ['rps'] }),
          ),
          labelSelectors: v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description('The selected labels and their values for filtering the metric data.'),
            v.metadata({ examples: [{ environment: ['development'], project: ['default'] }] }),
          ),
          source: v.optional(
            v.pipe(
              v.picklist(['internal', 'external']),
              v.description(
                'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
              ),
              v.metadata({ examples: ['internal'] }),
            ),
          ),
        }),
        v.description('Metric configuration that should be evaluated for the safeguard.'),
      ),
      triggerCondition: v.pipe(
        SafeguardTriggerConditionSchemaSchema,
        v.description('The condition that triggers the safeguard.'),
      ),
    }),
    v.description('Request body to create a safeguard with metric-based alert condition.'),
  ),
  v.metadata({ ref: 'createSafeguardSchema' }),
)

export type CreateSafeguardSchema = v.InferOutput<typeof CreateSafeguardSchemaSchema>

export const ChangeRequestCreateSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({
        action: v.pipe(v.literal('updateSegment'), v.description('The name of this action.')),
        payload: UpsertSegmentSchemaSchema,
      }),
      v.object({
        action: v.pipe(v.literal('deleteSegment'), v.description('The name of this action.')),
        payload: v.pipe(
          v.object({
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The ID of the segment to delete.'),
              v.metadata({ examples: [1] }),
            ),
          }),
          v.description('Required data to delete a segment.'),
        ),
      }),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('updateEnabled'), v.description('The name of this action.')),
          payload: v.object({
            enabled: v.pipe(
              v.boolean(),
              v.description('The new state of the feature.'),
              v.metadata({ examples: [true] }),
            ),
            shouldActivateDisabledStrategies: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
                ),
                v.metadata({ examples: [true] }),
              ),
            ),
          }),
        }),
        v.description('Update the enabled state for a feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('addStrategy'), v.description('The name of this action.')),
          payload: CreateFeatureStrategySchemaSchema,
        }),
        v.description('Add a strategy to the feature'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('updateMilestoneStrategy'),
            v.description('The name of this action.'),
          ),
          payload: UpdateMilestoneStrategySchemaSchema,
        }),
        v.description('Update a milestone strategy belonging to this feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('updateStrategy'), v.description('The name of this action.')),
          payload: UpdateFeatureStrategySchemaSchema,
        }),
        v.description('Update a strategy belonging to this feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('deleteStrategy'), v.description('The name of this action.')),
          payload: v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the strategy to update.'),
              v.metadata({ examples: ['0103487d-8788-4cda-af59-0a68642dbc5a'] }),
            ),
          }),
        }),
        v.description('Delete a strategy from this feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('archiveFeature'), v.description('The name of this action.')),
        }),
        v.description('Archive a feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('patchVariant'), v.description('The name of this action.')),
          payload: v.object({ variants: v.array(VariantSchemaSchema) }),
        }),
        v.description('Update variants for this feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('reorderStrategy'), v.description('The name of this action.')),
          payload: SetStrategySortOrderSchemaSchema,
        }),
        v.description('Reorder strategies for this feature'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('addDependency'), v.description('The name of this action.')),
          payload: CreateDependentFeatureSchemaSchema,
        }),
        v.description('Add a parent feature dependency.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('deleteDependency'), v.description('The name of this action.')),
        }),
        v.description('Remove a parent feature dependency or all dependencies if no payload.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('addReleasePlan'), v.description('The name of this action.')),
          payload: ReleasePlanTemplateIdSchemaSchema,
        }),
        v.description('Add a release plan to this feature environment.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('startMilestone'), v.description('The name of this action.')),
          payload: v.pipe(
            v.object({
              milestoneId: v.pipe(
                v.string(),
                v.description('The ID of the milestone to start. This ID is an ulid'),
                v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
              ),
              planId: v.pipe(
                v.string(),
                v.description('The ID of the release plan. This ID is an ulid'),
                v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
              ),
            }),
            v.description('The ID of the release plan and which of its milestones to start.'),
          ),
        }),
        v.description('Start milestone of feature environment release plan.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('deleteReleasePlan'), v.description('The name of this action.')),
          payload: v.pipe(
            v.object({
              planId: v.pipe(
                v.string(),
                v.description('The Id of the release plan. This id is an ulid'),
                v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
              ),
            }),
            v.description('The Id of the release plan to remove.'),
          ),
        }),
        v.description('Remove a release plan from feature environment.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('changeMilestoneProgression'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            sourceMilestone: v.pipe(
              v.string(),
              v.description('The ID of the source milestone'),
              v.metadata({ examples: ['01K7NXD655W7R89659K58RE07A'] }),
            ),
            targetMilestone: v.pipe(
              v.string(),
              v.description('The ID of the target milestone'),
              v.metadata({ examples: ['11K7NXD655W7R89659K58RE07B'] }),
            ),
            transitionCondition: v.pipe(
              TransitionConditionSchemaSchema,
              v.description('The condition configuration for the transition'),
            ),
          }),
        }),
        v.description('Create or update milestone progression from one milestone to another.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('deleteMilestoneProgression'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            sourceMilestone: v.pipe(
              v.string(),
              v.description('The ID of the source milestone with progression to delete.'),
              v.metadata({ examples: ['01K7NXD655W7R89659K58RE07A'] }),
            ),
          }),
        }),
        v.description('Delete milestone progression.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('resumeMilestoneProgression'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            planId: v.pipe(
              v.string(),
              v.description("The release plan's unique identifier (ULID format)"),
              v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
            ),
          }),
        }),
        v.description('Resume paused milestone progressions for a release plan.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('changeReleasePlanSafeguard'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            planId: v.pipe(
              v.string(),
              v.description('The ID of the release plan. This ID is an ulid'),
              v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
            ),
            safeguard: CreateSafeguardSchemaSchema,
          }),
        }),
        v.description('Create or update a safeguard for a release plan.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('deleteReleasePlanSafeguard'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            planId: v.pipe(
              v.string(),
              v.description('The ID of the release plan. This ID is an ulid'),
              v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
            ),
            safeguardId: v.pipe(
              v.string(),
              v.description('The ID of the safeguard to delete.'),
              v.metadata({ examples: ['01K7NXD655W7R89659K58RE07A'] }),
            ),
          }),
        }),
        v.description('Delete a safeguard from a release plan.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('changeFeatureEnvSafeguard'),
            v.description('The name of this action.'),
          ),
          payload: v.object({ safeguard: CreateSafeguardSchemaSchema }),
        }),
        v.description('Create or update a safeguard for a feature environment.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('deleteFeatureEnvSafeguard'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            safeguardId: v.pipe(
              v.string(),
              v.description('The ID of the safeguard to delete.'),
              v.metadata({ examples: ['01K7NXD655W7R89659K58RE07A'] }),
            ),
          }),
        }),
        v.description('Delete a safeguard from a feature environment.'),
      ),
    ]),
    v.description(
      'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single feature or segment change.',
    ),
  ),
  v.metadata({ ref: 'changeRequestCreateSchema' }),
)

export type ChangeRequestCreateSchema = v.InferOutput<typeof ChangeRequestCreateSchemaSchema>

export const ChangeRequestOneOrManyCreateSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({
        action: v.pipe(v.literal('updateSegment'), v.description('The name of this action.')),
        payload: UpsertSegmentSchemaSchema,
      }),
      v.object({
        action: v.pipe(v.literal('deleteSegment'), v.description('The name of this action.')),
        payload: v.pipe(
          v.object({
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The ID of the segment to delete.'),
              v.metadata({ examples: [1] }),
            ),
          }),
          v.description('Required data to delete a segment.'),
        ),
      }),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('updateEnabled'), v.description('The name of this action.')),
          payload: v.object({
            enabled: v.pipe(
              v.boolean(),
              v.description('The new state of the feature.'),
              v.metadata({ examples: [true] }),
            ),
            shouldActivateDisabledStrategies: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
                ),
                v.metadata({ examples: [true] }),
              ),
            ),
          }),
        }),
        v.description('Update the enabled state for a feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('addStrategy'), v.description('The name of this action.')),
          payload: CreateFeatureStrategySchemaSchema,
        }),
        v.description('Add a strategy to the feature'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('updateMilestoneStrategy'),
            v.description('The name of this action.'),
          ),
          payload: UpdateMilestoneStrategySchemaSchema,
        }),
        v.description('Update a milestone strategy belonging to this feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('updateStrategy'), v.description('The name of this action.')),
          payload: UpdateFeatureStrategySchemaSchema,
        }),
        v.description('Update a strategy belonging to this feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('deleteStrategy'), v.description('The name of this action.')),
          payload: v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the strategy to update.'),
              v.metadata({ examples: ['0103487d-8788-4cda-af59-0a68642dbc5a'] }),
            ),
          }),
        }),
        v.description('Delete a strategy from this feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('archiveFeature'), v.description('The name of this action.')),
        }),
        v.description('Archive a feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('patchVariant'), v.description('The name of this action.')),
          payload: v.object({ variants: v.array(VariantSchemaSchema) }),
        }),
        v.description('Update variants for this feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('reorderStrategy'), v.description('The name of this action.')),
          payload: SetStrategySortOrderSchemaSchema,
        }),
        v.description('Reorder strategies for this feature'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('addDependency'), v.description('The name of this action.')),
          payload: CreateDependentFeatureSchemaSchema,
        }),
        v.description('Add a parent feature dependency.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('deleteDependency'), v.description('The name of this action.')),
        }),
        v.description('Remove a parent feature dependency or all dependencies if no payload.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('addReleasePlan'), v.description('The name of this action.')),
          payload: ReleasePlanTemplateIdSchemaSchema,
        }),
        v.description('Add a release plan to this feature environment.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('startMilestone'), v.description('The name of this action.')),
          payload: v.pipe(
            v.object({
              milestoneId: v.pipe(
                v.string(),
                v.description('The ID of the milestone to start. This ID is an ulid'),
                v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
              ),
              planId: v.pipe(
                v.string(),
                v.description('The ID of the release plan. This ID is an ulid'),
                v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
              ),
            }),
            v.description('The ID of the release plan and which of its milestones to start.'),
          ),
        }),
        v.description('Start milestone of feature environment release plan.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('deleteReleasePlan'), v.description('The name of this action.')),
          payload: v.pipe(
            v.object({
              planId: v.pipe(
                v.string(),
                v.description('The Id of the release plan. This id is an ulid'),
                v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
              ),
            }),
            v.description('The Id of the release plan to remove.'),
          ),
        }),
        v.description('Remove a release plan from feature environment.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('changeMilestoneProgression'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            sourceMilestone: v.pipe(
              v.string(),
              v.description('The ID of the source milestone'),
              v.metadata({ examples: ['01K7NXD655W7R89659K58RE07A'] }),
            ),
            targetMilestone: v.pipe(
              v.string(),
              v.description('The ID of the target milestone'),
              v.metadata({ examples: ['11K7NXD655W7R89659K58RE07B'] }),
            ),
            transitionCondition: v.pipe(
              TransitionConditionSchemaSchema,
              v.description('The condition configuration for the transition'),
            ),
          }),
        }),
        v.description('Create or update milestone progression from one milestone to another.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('deleteMilestoneProgression'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            sourceMilestone: v.pipe(
              v.string(),
              v.description('The ID of the source milestone with progression to delete.'),
              v.metadata({ examples: ['01K7NXD655W7R89659K58RE07A'] }),
            ),
          }),
        }),
        v.description('Delete milestone progression.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('resumeMilestoneProgression'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            planId: v.pipe(
              v.string(),
              v.description("The release plan's unique identifier (ULID format)"),
              v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
            ),
          }),
        }),
        v.description('Resume paused milestone progressions for a release plan.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('changeReleasePlanSafeguard'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            planId: v.pipe(
              v.string(),
              v.description('The ID of the release plan. This ID is an ulid'),
              v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
            ),
            safeguard: CreateSafeguardSchemaSchema,
          }),
        }),
        v.description('Create or update a safeguard for a release plan.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('deleteReleasePlanSafeguard'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            planId: v.pipe(
              v.string(),
              v.description('The ID of the release plan. This ID is an ulid'),
              v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
            ),
            safeguardId: v.pipe(
              v.string(),
              v.description('The ID of the safeguard to delete.'),
              v.metadata({ examples: ['01K7NXD655W7R89659K58RE07A'] }),
            ),
          }),
        }),
        v.description('Delete a safeguard from a release plan.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('changeFeatureEnvSafeguard'),
            v.description('The name of this action.'),
          ),
          payload: v.object({ safeguard: CreateSafeguardSchemaSchema }),
        }),
        v.description('Create or update a safeguard for a feature environment.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('deleteFeatureEnvSafeguard'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            safeguardId: v.pipe(
              v.string(),
              v.description('The ID of the safeguard to delete.'),
              v.metadata({ examples: ['01K7NXD655W7R89659K58RE07A'] }),
            ),
          }),
        }),
        v.description('Delete a safeguard from a feature environment.'),
      ),
      v.array(ChangeRequestCreateSchemaSchema),
    ]),
    v.description('Either a single change or a list of changes to create a change request from.'),
  ),
  v.metadata({ ref: 'changeRequestOneOrManyCreateSchema' }),
)

export type ChangeRequestOneOrManyCreateSchema = v.InferOutput<
  typeof ChangeRequestOneOrManyCreateSchemaSchema
>

export const ChangeRequestChangeSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.number(),
        v.description('The ID of this change.'),
        v.metadata({ examples: [33] }),
      ),
      action: v.pipe(
        v.string(),
        v.description('The kind of action that the change contains information about.'),
        v.metadata({ examples: ['updateStrategy'] }),
      ),
      conflict: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A description of the conflict caused by this change. Only present if there are any conflicts.',
          ),
          v.metadata({ examples: ['Strategy has been deleted'] }),
        ),
      ),
      payload: v.optional(
        v.pipe(
          v.union([
            v.string(),
            v.boolean(),
            v.object({}),
            v.number(),
            SetStrategySortOrderSchemaSchema,
          ]),
          v.description('The data required to perform this action.'),
        ),
      ),
      createdBy: v.optional(
        v.pipe(
          v.partial(
            v.object({
              username: v.pipe(v.nullable(v.string()), v.description("The user's username.")),
              imageUrl: v.pipe(
                v.nullable(v.pipe(v.string(), v.url())),
                v.description("The URL where the user's image can be found."),
              ),
            }),
          ),
          v.description('The user who created this change.'),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When this change was suggested'),
          v.metadata({ examples: ['2023-07-31T13:22:03+02:00'] }),
        ),
      ),
      scheduleConflicts: v.optional(
        v.pipe(
          v.object({
            changeRequests: v.pipe(
              v.array(
                v.object({
                  id: v.pipe(v.number(), v.description('The ID of the change request.')),
                  title: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The title of the change request, if any. Only present if there is a title.',
                      ),
                    ),
                  ),
                }),
              ),
              v.description(
                'The list of scheduled change requests that would cause conflict with this change.',
              ),
            ),
          }),
          v.description(
            'Information about scheduled change requests that would casue conflicts with this change if applied.',
          ),
        ),
      ),
    }),
    v.description(
      'A change request change, containing info about the type of change and the specific changes.',
    ),
  ),
  v.metadata({ ref: 'changeRequestChangeSchema' }),
)

export type ChangeRequestChangeSchema = v.InferOutput<typeof ChangeRequestChangeSchemaSchema>

export const ChangeRequestDefaultChangeSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      action: v.pipe(
        v.string(),
        v.description('The kind of action this is.'),
        v.metadata({ examples: ['addStrategy'] }),
      ),
      payload: v.pipe(
        v.object({}),
        v.description('The necessary data to perform this change.'),
        v.metadata({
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
      ),
    }),
    v.description(
      'A description of a default change that will be applied with the change request to prevent invalid states.\n\nDefault changes are changes that are applied in addition to explicit user-specified changes when a change request is applied. Any default changes are applied in the background and are not a real part of the change request.',
    ),
  ),
  v.metadata({ ref: 'changeRequestDefaultChangeSchema' }),
)

export type ChangeRequestDefaultChangeSchema = v.InferOutput<
  typeof ChangeRequestDefaultChangeSchemaSchema
>

export const ChangeRequestFeatureSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('The name of the feature'),
        v.metadata({ examples: ['my-feature'] }),
      ),
      conflict: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string describing the conflicts related to this change. Only present if there are any conflicts on the feature level.',
          ),
          v.metadata({ examples: ['Feature has been archived'] }),
        ),
      ),
      changes: v.pipe(
        v.array(ChangeRequestChangeSchemaSchema),
        v.description(
          'List of changes inside change request. This list may be empty when listing all change requests for a project.',
        ),
      ),
      defaultChange: v.optional(ChangeRequestDefaultChangeSchemaSchema),
    }),
    v.description('A feature and all its suggested changes.'),
  ),
  v.metadata({ ref: 'changeRequestFeatureSchema' }),
)

export type ChangeRequestFeatureSchema = v.InferOutput<typeof ChangeRequestFeatureSchemaSchema>

export const ChangeRequestCreateFeatureSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('updateEnabled'), v.description('The name of this action.')),
          payload: v.object({
            enabled: v.pipe(
              v.boolean(),
              v.description('The new state of the feature.'),
              v.metadata({ examples: [true] }),
            ),
            shouldActivateDisabledStrategies: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
                ),
                v.metadata({ examples: [true] }),
              ),
            ),
          }),
        }),
        v.description('Update the enabled state for a feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('addStrategy'), v.description('The name of this action.')),
          payload: CreateFeatureStrategySchemaSchema,
        }),
        v.description('Add a strategy to the feature'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('updateMilestoneStrategy'),
            v.description('The name of this action.'),
          ),
          payload: UpdateMilestoneStrategySchemaSchema,
        }),
        v.description('Update a milestone strategy belonging to this feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('updateStrategy'), v.description('The name of this action.')),
          payload: UpdateFeatureStrategySchemaSchema,
        }),
        v.description('Update a strategy belonging to this feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('deleteStrategy'), v.description('The name of this action.')),
          payload: v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the strategy to update.'),
              v.metadata({ examples: ['0103487d-8788-4cda-af59-0a68642dbc5a'] }),
            ),
          }),
        }),
        v.description('Delete a strategy from this feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('archiveFeature'), v.description('The name of this action.')),
        }),
        v.description('Archive a feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('patchVariant'), v.description('The name of this action.')),
          payload: v.object({ variants: v.array(VariantSchemaSchema) }),
        }),
        v.description('Update variants for this feature.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('reorderStrategy'), v.description('The name of this action.')),
          payload: SetStrategySortOrderSchemaSchema,
        }),
        v.description('Reorder strategies for this feature'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('addDependency'), v.description('The name of this action.')),
          payload: CreateDependentFeatureSchemaSchema,
        }),
        v.description('Add a parent feature dependency.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('deleteDependency'), v.description('The name of this action.')),
        }),
        v.description('Remove a parent feature dependency or all dependencies if no payload.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('addReleasePlan'), v.description('The name of this action.')),
          payload: ReleasePlanTemplateIdSchemaSchema,
        }),
        v.description('Add a release plan to this feature environment.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('startMilestone'), v.description('The name of this action.')),
          payload: v.pipe(
            v.object({
              milestoneId: v.pipe(
                v.string(),
                v.description('The ID of the milestone to start. This ID is an ulid'),
                v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
              ),
              planId: v.pipe(
                v.string(),
                v.description('The ID of the release plan. This ID is an ulid'),
                v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
              ),
            }),
            v.description('The ID of the release plan and which of its milestones to start.'),
          ),
        }),
        v.description('Start milestone of feature environment release plan.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(v.literal('deleteReleasePlan'), v.description('The name of this action.')),
          payload: v.pipe(
            v.object({
              planId: v.pipe(
                v.string(),
                v.description('The Id of the release plan. This id is an ulid'),
                v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
              ),
            }),
            v.description('The Id of the release plan to remove.'),
          ),
        }),
        v.description('Remove a release plan from feature environment.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('changeMilestoneProgression'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            sourceMilestone: v.pipe(
              v.string(),
              v.description('The ID of the source milestone'),
              v.metadata({ examples: ['01K7NXD655W7R89659K58RE07A'] }),
            ),
            targetMilestone: v.pipe(
              v.string(),
              v.description('The ID of the target milestone'),
              v.metadata({ examples: ['11K7NXD655W7R89659K58RE07B'] }),
            ),
            transitionCondition: v.pipe(
              TransitionConditionSchemaSchema,
              v.description('The condition configuration for the transition'),
            ),
          }),
        }),
        v.description('Create or update milestone progression from one milestone to another.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('deleteMilestoneProgression'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            sourceMilestone: v.pipe(
              v.string(),
              v.description('The ID of the source milestone with progression to delete.'),
              v.metadata({ examples: ['01K7NXD655W7R89659K58RE07A'] }),
            ),
          }),
        }),
        v.description('Delete milestone progression.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('resumeMilestoneProgression'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            planId: v.pipe(
              v.string(),
              v.description("The release plan's unique identifier (ULID format)"),
              v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
            ),
          }),
        }),
        v.description('Resume paused milestone progressions for a release plan.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('changeReleasePlanSafeguard'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            planId: v.pipe(
              v.string(),
              v.description('The ID of the release plan. This ID is an ulid'),
              v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
            ),
            safeguard: CreateSafeguardSchemaSchema,
          }),
        }),
        v.description('Create or update a safeguard for a release plan.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('deleteReleasePlanSafeguard'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            planId: v.pipe(
              v.string(),
              v.description('The ID of the release plan. This ID is an ulid'),
              v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
            ),
            safeguardId: v.pipe(
              v.string(),
              v.description('The ID of the safeguard to delete.'),
              v.metadata({ examples: ['01K7NXD655W7R89659K58RE07A'] }),
            ),
          }),
        }),
        v.description('Delete a safeguard from a release plan.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('changeFeatureEnvSafeguard'),
            v.description('The name of this action.'),
          ),
          payload: v.object({ safeguard: CreateSafeguardSchemaSchema }),
        }),
        v.description('Create or update a safeguard for a feature environment.'),
      ),
      v.pipe(
        v.object({
          feature: v.pipe(
            v.string(),
            v.description('The name of the feature that this change applies to.'),
            v.metadata({ examples: ['my-best-feature'] }),
          ),
          action: v.pipe(
            v.literal('deleteFeatureEnvSafeguard'),
            v.description('The name of this action.'),
          ),
          payload: v.object({
            safeguardId: v.pipe(
              v.string(),
              v.description('The ID of the safeguard to delete.'),
              v.metadata({ examples: ['01K7NXD655W7R89659K58RE07A'] }),
            ),
          }),
        }),
        v.description('Delete a safeguard from a feature environment.'),
      ),
    ]),
    v.description(
      'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single feature change.',
    ),
  ),
  v.metadata({ ref: 'changeRequestCreateFeatureSchema' }),
)

export type ChangeRequestCreateFeatureSchema = v.InferOutput<
  typeof ChangeRequestCreateFeatureSchemaSchema
>

export const ChangeRequestCreateSegmentSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({
        action: v.pipe(v.literal('updateSegment'), v.description('The name of this action.')),
        payload: UpsertSegmentSchemaSchema,
      }),
      v.object({
        action: v.pipe(v.literal('deleteSegment'), v.description('The name of this action.')),
        payload: v.pipe(
          v.object({
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The ID of the segment to delete.'),
              v.metadata({ examples: [1] }),
            ),
          }),
          v.description('Required data to delete a segment.'),
        ),
      }),
    ]),
    v.description(
      'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single segment change.',
    ),
  ),
  v.metadata({ ref: 'changeRequestCreateSegmentSchema' }),
)

export type ChangeRequestCreateSegmentSchema = v.InferOutput<
  typeof ChangeRequestCreateSegmentSchemaSchema
>

export const ChangeRequestApprovalSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      createdBy: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.number(),
              v.description('The ID of the user who gave this approval.'),
              v.metadata({ examples: [33] }),
            ),
            username: v.pipe(
              v.string(),
              v.description("The approving user's username."),
              v.metadata({ examples: ['unleash-user'] }),
            ),
            imageUrl: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description("The URL where the user's image can be found."),
            ),
          }),
        ),
        v.description('Information about the user who gave this approval.'),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the approval was given.'),
        v.metadata({ examples: ['2022-12-12T12:13:24.218Z'] }),
      ),
    }),
    v.description(
      'Information about a [change request](https://docs.getunleash.io/concepts/change-requests) approval.',
    ),
  ),
  v.metadata({ ref: 'changeRequestApprovalSchema' }),
)

export type ChangeRequestApprovalSchema = v.InferOutput<typeof ChangeRequestApprovalSchemaSchema>

export const ChangeRequestEnvironmentConfigSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      environment: v.pipe(
        v.string(),
        v.description('The environment that this configuration applies to.'),
        v.metadata({ examples: ['my-dev-environment'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description(
          'The [type of the environment](https://docs.getunleash.io/concepts/environments#environment-types) listed in `environment`.',
        ),
        v.metadata({ examples: ['development'] }),
      ),
      changeRequestEnabled: v.pipe(
        v.boolean(),
        v.description('`true` if this environment has change requests enabled, otherwise `false`.'),
        v.metadata({ examples: [true] }),
      ),
      requiredApprovals: v.pipe(
        v.nullable(v.number()),
        v.description(
          'The number of approvals that are required for a change request to be fully approved and ready to be applied in this environment.',
        ),
        v.metadata({ examples: [2] }),
      ),
    }),
    v.description(
      'The [change request](https://docs.getunleash.io/concepts/change-requests) configuration for a specific environment.',
    ),
  ),
  v.metadata({ ref: 'changeRequestEnvironmentConfigSchema' }),
)

export type ChangeRequestEnvironmentConfigSchema = v.InferOutput<
  typeof ChangeRequestEnvironmentConfigSchemaSchema
>

export const ChangeRequestConfigSchemaSchema = v.pipe(
  v.pipe(
    v.array(ChangeRequestEnvironmentConfigSchemaSchema),
    v.description(
      'A list of environment-specific [change request](https://docs.getunleash.io/concepts/change-requests) configurations.',
    ),
  ),
  v.metadata({ ref: 'changeRequestConfigSchema' }),
)

export type ChangeRequestConfigSchema = v.InferOutput<typeof ChangeRequestConfigSchemaSchema>

export const ChangeRequestAddCommentSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      text: v.pipe(
        v.string(),
        v.description('The content of the comment.'),
        v.metadata({ examples: ['This is a comment'] }),
      ),
    }),
    v.description(
      'Data used to add a comment to a [change request](https://docs.getunleash.io/concepts/change-requests).',
    ),
  ),
  v.metadata({ ref: 'changeRequestAddCommentSchema' }),
)

export type ChangeRequestAddCommentSchema = v.InferOutput<
  typeof ChangeRequestAddCommentSchemaSchema
>

export const ChangeRequestCommentSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.optional(
        v.pipe(
          v.number(),
          v.description("The comment's ID. Unique per change request."),
          v.metadata({ examples: [33] }),
        ),
      ),
      text: v.pipe(
        v.string(),
        v.description('The content of the comment.'),
        v.metadata({ examples: ['This is a comment'] }),
      ),
      createdBy: v.pipe(
        v.partial(
          v.object({
            username: v.pipe(
              v.nullable(v.string()),
              v.description("The user's username."),
              v.metadata({ examples: ['unleash-user'] }),
            ),
            imageUrl: v.pipe(
              v.nullable(v.pipe(v.string(), v.url())),
              v.description("The URL where the user's image can be found."),
            ),
          }),
        ),
        v.description('Information about the user who posted the comment'),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the comment was made.'),
        v.metadata({ examples: ['2022-12-12T12:13:24.218Z'] }),
      ),
    }),
    v.description(
      'A comment belonging to a [change request](https://docs.getunleash.io/concepts/change-requests).',
    ),
  ),
  v.metadata({ ref: 'changeRequestCommentSchema' }),
)

export type ChangeRequestCommentSchema = v.InferOutput<typeof ChangeRequestCommentSchemaSchema>

export const UpdateChangeRequestEnvironmentConfigSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      changeRequestsEnabled: v.pipe(
        v.boolean(),
        v.description('`true` if change requests should be enabled, otherwise `false`.'),
      ),
      requiredApprovals: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description(
            'The number of approvals required before a change request can be applied in this environment.',
          ),
          v.metadata({ examples: [3] }),
        ),
      ),
    }),
    v.description('Data used to update change request in an environment'),
  ),
  v.metadata({ ref: 'updateChangeRequestEnvironmentConfigSchema' }),
)

export type UpdateChangeRequestEnvironmentConfigSchema = v.InferOutput<
  typeof UpdateChangeRequestEnvironmentConfigSchemaSchema
>

export const ChangeRequestSegmentChangeSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.number(),
        v.description('The ID of this change.'),
        v.metadata({ examples: [33] }),
      ),
      action: v.pipe(
        v.string(),
        v.description('The kind of action that the change contains information about.'),
        v.metadata({ examples: ['updateStrategy'] }),
      ),
      conflict: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A description of the conflict caused by this change. Only present if there are any conflicts.',
          ),
          v.metadata({ examples: ['Strategy has been deleted'] }),
        ),
      ),
      payload: v.pipe(
        v.union([
          v.string(),
          v.boolean(),
          v.object({}),
          v.number(),
          SetStrategySortOrderSchemaSchema,
        ]),
        v.description('The data required to perform this action.'),
      ),
      createdBy: v.optional(
        v.pipe(
          v.partial(
            v.object({
              username: v.pipe(v.nullable(v.string()), v.description("The user's username.")),
              imageUrl: v.pipe(
                v.nullable(v.pipe(v.string(), v.url())),
                v.description("The URL where the user's image can be found."),
              ),
            }),
          ),
          v.description('The user who created this change.'),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When this change was suggested'),
          v.metadata({ examples: ['2023-07-31T13:22:03+02:00'] }),
        ),
      ),
      scheduleConflicts: v.optional(
        v.pipe(
          v.object({
            changeRequests: v.pipe(
              v.array(
                v.object({
                  id: v.pipe(v.number(), v.description('The ID of the change request.')),
                  title: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The title of the change request, if any. Only present if there is a title.',
                      ),
                    ),
                  ),
                }),
              ),
              v.description(
                'The list of scheduled change requests that would cause conflict with this change.',
              ),
            ),
          }),
          v.description(
            'Information about scheduled change requests that would casue conflicts with this change if applied.',
          ),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The current name of the segment'),
        v.metadata({ examples: ['beta-users'] }),
      ),
    }),
    v.description(
      'A change request segment change, containing info about the type of segment change and the specific changes.',
    ),
  ),
  v.metadata({ ref: 'changeRequestSegmentChangeSchema' }),
)

export type ChangeRequestSegmentChangeSchema = v.InferOutput<
  typeof ChangeRequestSegmentChangeSchemaSchema
>

export const ChangeRequestSetApproversSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      reviewers: v.pipe(
        v.array(
          v.pipe(
            v.number(),
            v.description('The ids of users to request approval from.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        v.description(
          'An array of user ids to request approval from. This will replace the current approvers.',
        ),
      ),
    }),
    v.description(
      "Data used to update a [change request](https://docs.getunleash.io/concepts/change-requests)'s requested approvers.",
    ),
  ),
  v.metadata({ ref: 'changeRequestSetApproversSchema' }),
)

export type ChangeRequestSetApproversSchema = v.InferOutput<
  typeof ChangeRequestSetApproversSchemaSchema
>

export const ChangeRequestScheduleSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.pipe(
        v.strictObject({
          scheduledAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When this change request will be applied.'),
            v.metadata({ examples: ['2023-07-31T13:33:02Z'] }),
          ),
          status: v.pipe(
            v.literal('pending'),
            v.description('The status of the schedule.'),
            v.metadata({ examples: ['pending'] }),
          ),
        }),
        v.description('A pending schedule for a change request.'),
      ),
      v.pipe(
        v.strictObject({
          scheduledAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When Unleash last attempted to apply this change request.'),
            v.metadata({ examples: ['2023-07-31T13:33:02Z'] }),
          ),
          status: v.pipe(
            v.literal('failed'),
            v.description('The status of the schedule.'),
            v.metadata({ examples: ['failed'] }),
          ),
          reason: v.pipe(
            v.string(),
            v.description('The reason the scheduled failed to apply.'),
            v.metadata({ examples: ['conflicts'] }),
          ),
          failureReason: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'The reason the scheduled failed to apply. Deprecated in favor of the `reason` property.',
              ),
              v.metadata({ examples: ['conflicts'], deprecated: true }),
            ),
          ),
        }),
        v.description('A failed schedule for a change request.'),
      ),
      v.pipe(
        v.strictObject({
          scheduledAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'When Unleash would have attempted to apply this change request if the schedule was not suspended.',
            ),
            v.metadata({ examples: ['2023-07-31T13:33:02Z'] }),
          ),
          status: v.pipe(
            v.literal('suspended'),
            v.description('The status of the schedule.'),
            v.metadata({ examples: ['suspended'] }),
          ),
          reason: v.pipe(
            v.string(),
            v.description('Why the schedule was suspended.'),
            v.metadata({
              examples: [
                'The user who scheduled this change request (user id: 123) has been deleted from this Unleash instance.',
              ],
            }),
          ),
        }),
        v.description('A suspended schedule for a change request.'),
      ),
    ]),
    v.description(
      "A schedule for a change request's application. The schedule can either be pending, failed, or suspended. The schedule will always contain the state of the schedule and the last scheduled time, but other data varies between the different states.",
    ),
  ),
  v.metadata({ ref: 'changeRequestScheduleSchema' }),
)

export type ChangeRequestScheduleSchema = v.InferOutput<typeof ChangeRequestScheduleSchemaSchema>

export const ChangeRequestSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.strictObject({
        id: v.pipe(
          v.number(),
          v.description("This change requests's ID."),
          v.metadata({ examples: [3] }),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description("A title describing the change request's content."),
            v.metadata({ examples: ['Increasing gradual rollout'] }),
          ),
        ),
        environment: v.pipe(
          v.string(),
          v.description('The environment in which the changes should be applied.'),
          v.metadata({ examples: ['development'] }),
        ),
        minApprovals: v.pipe(
          v.number(),
          v.description(
            'The minimum number of approvals required before this change request can be applied.',
          ),
          v.metadata({ examples: [2] }),
        ),
        project: v.pipe(
          v.string(),
          v.description('The project this change request belongs to.'),
          v.metadata({ examples: ['unleash-project'] }),
        ),
        features: v.pipe(
          v.array(ChangeRequestFeatureSchemaSchema),
          v.description(
            'The list of features and their changes that relate to this change request.',
          ),
        ),
        segments: v.pipe(
          v.array(ChangeRequestSegmentChangeSchemaSchema),
          v.description(
            'The list of segments and their changes that relate to this change request.',
          ),
        ),
        approvals: v.optional(
          v.pipe(
            v.array(ChangeRequestApprovalSchemaSchema),
            v.description('A list of approvals that this change request has received.'),
          ),
        ),
        rejections: v.optional(
          v.pipe(
            v.array(ChangeRequestApprovalSchemaSchema),
            v.description('A list of rejections that this change request has received. '),
          ),
        ),
        comments: v.optional(
          v.pipe(
            v.array(ChangeRequestCommentSchemaSchema),
            v.description('All comments that have been made on this change request.'),
          ),
        ),
        createdBy: v.pipe(
          v.partial(
            v.object({
              username: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Hunter'] })),
              imageUrl: v.pipe(
                v.nullable(v.pipe(v.string(), v.url())),
                v.description("The URL of the user's profile image."),
              ),
            }),
          ),
          v.description('The user who created this change request.'),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When this change request was created.'),
          v.metadata({ examples: ['2023-07-31T13:33:02Z'] }),
        ),
        stateTimestamps: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2023-08-01T10:15:30Z'] }),
            ),
          ),
          v.description(
            'A mapping of each state this change request has entered to the most recent time when it entered that state. If a change request has entered the same state multiple times, only the most recent timestamp will be included.',
          ),
          v.metadata({
            examples: [
              {
                Draft: '2023-07-31T13:33:02Z',
                'In review': '2023-08-01T10:15:30Z',
                Approved: '2023-08-02T09:01:00Z',
              },
            ],
          }),
        ),
        state: v.pipe(
          v.picklist(['Draft', 'In review', 'Approved', 'Applied', 'Cancelled', 'Rejected']),
          v.description('The current state of the change request.'),
        ),
      }),
      v.strictObject({
        id: v.pipe(
          v.number(),
          v.description("This change requests's ID."),
          v.metadata({ examples: [3] }),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description("A title describing the change request's content."),
            v.metadata({ examples: ['Increasing gradual rollout'] }),
          ),
        ),
        environment: v.pipe(
          v.string(),
          v.description('The environment in which the changes should be applied.'),
          v.metadata({ examples: ['development'] }),
        ),
        minApprovals: v.pipe(
          v.number(),
          v.description(
            'The minimum number of approvals required before this change request can be applied.',
          ),
          v.metadata({ examples: [2] }),
        ),
        project: v.pipe(
          v.string(),
          v.description('The project this change request belongs to.'),
          v.metadata({ examples: ['unleash-project'] }),
        ),
        features: v.pipe(
          v.array(ChangeRequestFeatureSchemaSchema),
          v.description(
            'The list of features and their changes that relate to this change request.',
          ),
        ),
        segments: v.pipe(
          v.array(ChangeRequestSegmentChangeSchemaSchema),
          v.description(
            'The list of segments and their changes that relate to this change request.',
          ),
        ),
        approvals: v.optional(
          v.pipe(
            v.array(ChangeRequestApprovalSchemaSchema),
            v.description('A list of approvals that this change request has received.'),
          ),
        ),
        rejections: v.optional(
          v.pipe(
            v.array(ChangeRequestApprovalSchemaSchema),
            v.description('A list of rejections that this change request has received. '),
          ),
        ),
        comments: v.optional(
          v.pipe(
            v.array(ChangeRequestCommentSchemaSchema),
            v.description('All comments that have been made on this change request.'),
          ),
        ),
        createdBy: v.pipe(
          v.partial(
            v.object({
              username: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Hunter'] })),
              imageUrl: v.pipe(
                v.nullable(v.pipe(v.string(), v.url())),
                v.description("The URL of the user's profile image."),
              ),
            }),
          ),
          v.description('The user who created this change request.'),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When this change request was created.'),
          v.metadata({ examples: ['2023-07-31T13:33:02Z'] }),
        ),
        stateTimestamps: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2023-08-01T10:15:30Z'] }),
            ),
          ),
          v.description(
            'A mapping of each state this change request has entered to the most recent time when it entered that state. If a change request has entered the same state multiple times, only the most recent timestamp will be included.',
          ),
          v.metadata({
            examples: [
              {
                Draft: '2023-07-31T13:33:02Z',
                'In review': '2023-08-01T10:15:30Z',
                Approved: '2023-08-02T09:01:00Z',
              },
            ],
          }),
        ),
        state: v.pipe(
          v.literal('Scheduled'),
          v.description('The current state of the change request.'),
        ),
        schedule: ChangeRequestScheduleSchemaSchema,
      }),
    ]),
    v.description('A [change request](https://docs.getunleash.io/concepts/change-requests)'),
  ),
  v.metadata({ ref: 'changeRequestSchema' }),
)

export type ChangeRequestSchema = v.InferOutput<typeof ChangeRequestSchemaSchema>

export const ChangeRequestSearchItemSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.strictObject({
        id: v.pipe(
          v.number(),
          v.description('Unique identifier for the change request.'),
          v.metadata({ examples: [1368] }),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Title of the change request. Only present if a custom title is set for this change request.',
            ),
            v.metadata({ examples: ['Increase rollout to 65%'] }),
          ),
        ),
        environment: v.pipe(
          v.string(),
          v.description('Environment where the change request applies.'),
          v.metadata({ examples: ['production'] }),
        ),
        project: v.pipe(
          v.string(),
          v.description('Project ID where the change request belongs.'),
          v.metadata({ examples: ['dx'] }),
        ),
        createdBy: v.pipe(
          v.strictObject({
            id: v.pipe(
              v.number(),
              v.description('Unique identifier of the user.'),
              v.metadata({ examples: [42] }),
            ),
            username: v.optional(
              v.pipe(
                v.string(),
                v.description('Username of the user.'),
                v.metadata({ examples: ['Tymek Czech'] }),
              ),
            ),
            imageUrl: v.optional(
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Avatar image URL for the user.'),
                v.metadata({
                  examples: [
                    'https://gravatar.com/avatar/8f5a1ce5f210eb56f8d9a2ba1a5940c224c916d5e91159d4036fb46cc6d059dd?s=42&d=retro&r=g',
                  ],
                }),
              ),
            ),
          }),
          v.description('User who created the change request.'),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date and time when the change request was created.'),
          v.metadata({ examples: ['2025-04-30T13:04:48.482Z'] }),
        ),
        features: v.pipe(
          v.array(v.string()),
          v.description('List of feature names affected by this change request.'),
          v.metadata({ examples: [['feature-a', 'feature-b']] }),
        ),
        segments: v.pipe(
          v.array(v.string()),
          v.description('List of segment names affected by this change request.'),
          v.metadata({ examples: [['segment-a', 'segment-b']] }),
        ),
        state: v.pipe(
          v.picklist(['Draft', 'Approved', 'In review', 'Applied', 'Rejected', 'Cancelled']),
          v.description('The current state of the change request.'),
          v.metadata({ examples: ['Applied'] }),
        ),
      }),
      v.strictObject({
        id: v.pipe(
          v.number(),
          v.description('Unique identifier for the change request.'),
          v.metadata({ examples: [1368] }),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Title of the change request. Only present if a custom title is set for this change request.',
            ),
            v.metadata({ examples: ['Increase rollout to 65%'] }),
          ),
        ),
        environment: v.pipe(
          v.string(),
          v.description('Environment where the change request applies.'),
          v.metadata({ examples: ['production'] }),
        ),
        project: v.pipe(
          v.string(),
          v.description('Project ID where the change request belongs.'),
          v.metadata({ examples: ['dx'] }),
        ),
        createdBy: v.pipe(
          v.strictObject({
            id: v.pipe(
              v.number(),
              v.description('Unique identifier of the user.'),
              v.metadata({ examples: [42] }),
            ),
            username: v.optional(
              v.pipe(
                v.string(),
                v.description('Username of the user.'),
                v.metadata({ examples: ['Tymek Czech'] }),
              ),
            ),
            imageUrl: v.optional(
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Avatar image URL for the user.'),
                v.metadata({
                  examples: [
                    'https://gravatar.com/avatar/8f5a1ce5f210eb56f8d9a2ba1a5940c224c916d5e91159d4036fb46cc6d059dd?s=42&d=retro&r=g',
                  ],
                }),
              ),
            ),
          }),
          v.description('User who created the change request.'),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date and time when the change request was created.'),
          v.metadata({ examples: ['2025-04-30T13:04:48.482Z'] }),
        ),
        features: v.pipe(
          v.array(v.string()),
          v.description('List of feature names affected by this change request.'),
          v.metadata({ examples: [['feature-a', 'feature-b']] }),
        ),
        segments: v.pipe(
          v.array(v.string()),
          v.description('List of segment names affected by this change request.'),
          v.metadata({ examples: [['segment-a', 'segment-b']] }),
        ),
        state: v.pipe(
          v.literal('Scheduled'),
          v.description('The current state of the change request.'),
          v.metadata({ examples: ['Scheduled'] }),
        ),
        schedule: ChangeRequestScheduleSchemaSchema,
      }),
    ]),
    v.description('A single change request item in search results.'),
  ),
  v.metadata({ ref: 'changeRequestSearchItemSchema' }),
)

export type ChangeRequestSearchItemSchema = v.InferOutput<
  typeof ChangeRequestSearchItemSchemaSchema
>

export const ChangeRequestSearchResponseSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      changeRequests: v.pipe(
        v.array(ChangeRequestSearchItemSchemaSchema),
        v.description('List of change requests matching the search criteria.'),
      ),
      total: v.pipe(
        v.number(),
        v.description('Total number of change requests matching the search criteria.'),
        v.metadata({ examples: [42] }),
      ),
    }),
    v.description('Response containing a list of change requests and total count.'),
  ),
  v.metadata({ ref: 'changeRequestSearchResponseSchema' }),
)

export type ChangeRequestSearchResponseSchema = v.InferOutput<
  typeof ChangeRequestSearchResponseSchemaSchema
>

export const ChangeRequestsCountSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      total: v.pipe(
        v.number(),
        v.description('The number of total change requests in this project'),
        v.metadata({ examples: [10] }),
      ),
      applied: v.pipe(
        v.number(),
        v.description('The number of applied change requests'),
        v.metadata({ examples: [5] }),
      ),
      rejected: v.pipe(
        v.number(),
        v.description('The number of rejected change requests'),
        v.metadata({ examples: [2] }),
      ),
      reviewRequired: v.pipe(
        v.number(),
        v.description('The number of change requests awaiting the review'),
        v.metadata({ examples: [2] }),
      ),
      approved: v.pipe(
        v.number(),
        v.description('The number of approved change requests'),
        v.metadata({ examples: [1] }),
      ),
      scheduled: v.pipe(
        v.number(),
        v.description('The number of scheduled change requests'),
        v.metadata({ examples: [1] }),
      ),
    }),
    v.description(
      'Count of change requests in different stages of the [process](https://docs.getunleash.io/concepts/change-requests#change-request-flow).',
    ),
  ),
  v.metadata({ ref: 'changeRequestsCountSchema' }),
)

export type ChangeRequestsCountSchema = v.InferOutput<typeof ChangeRequestsCountSchemaSchema>

export const ChangeRequestsSchemaSchema = v.pipe(
  v.pipe(
    v.array(
      v.pipe(
        v.union([
          v.strictObject({
            id: v.pipe(
              v.number(),
              v.description("This change requests's ID."),
              v.metadata({ examples: [3] }),
            ),
            title: v.optional(
              v.pipe(
                v.string(),
                v.description("A title describing the change request's content."),
                v.metadata({ examples: ['Increasing gradual rollout'] }),
              ),
            ),
            environment: v.pipe(
              v.string(),
              v.description('The environment in which the changes should be applied.'),
              v.metadata({ examples: ['development'] }),
            ),
            minApprovals: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The minimum number of approvals required before this change request can be applied.',
                ),
                v.metadata({ examples: [2], deprecated: true }),
              ),
            ),
            project: v.pipe(
              v.string(),
              v.description('The project this change request belongs to.'),
              v.metadata({ examples: ['unleash-project'] }),
            ),
            features: v.pipe(
              v.array(ChangeRequestFeatureSchemaSchema),
              v.description(
                'The list of features and their changes that relate to this change request.',
              ),
            ),
            segments: v.pipe(
              v.array(ChangeRequestSegmentChangeSchemaSchema),
              v.description(
                'The list of segments and their changes that relate to this change request.',
              ),
            ),
            approvals: v.optional(
              v.pipe(
                v.array(ChangeRequestApprovalSchemaSchema),
                v.description('A list of approvals that this change request has received.'),
                v.metadata({ deprecated: true }),
              ),
            ),
            rejections: v.optional(
              v.pipe(
                v.array(ChangeRequestApprovalSchemaSchema),
                v.description('A list of rejections that this change request has received. '),
                v.metadata({ deprecated: true }),
              ),
            ),
            comments: v.optional(
              v.pipe(
                v.array(ChangeRequestCommentSchemaSchema),
                v.description('All comments that have been made on this change request.'),
                v.metadata({ deprecated: true }),
              ),
            ),
            createdBy: v.pipe(
              v.partial(
                v.object({
                  username: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Hunter'] })),
                  imageUrl: v.pipe(
                    v.nullable(v.pipe(v.string(), v.url())),
                    v.description("The URL of the user's profile image."),
                  ),
                }),
              ),
              v.description('The user who created this change request.'),
            ),
            createdAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When this change request was created.'),
              v.metadata({ examples: ['2023-07-31T13:33:02Z'] }),
            ),
            state: v.pipe(
              v.picklist(['Draft', 'In review', 'Approved', 'Applied', 'Cancelled', 'Rejected']),
              v.description('The current state of the change request.'),
            ),
          }),
          v.strictObject({
            id: v.pipe(
              v.number(),
              v.description("This change requests's ID."),
              v.metadata({ examples: [3] }),
            ),
            title: v.optional(
              v.pipe(
                v.string(),
                v.description("A title describing the change request's content."),
                v.metadata({ examples: ['Increasing gradual rollout'] }),
              ),
            ),
            environment: v.pipe(
              v.string(),
              v.description('The environment in which the changes should be applied.'),
              v.metadata({ examples: ['development'] }),
            ),
            minApprovals: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The minimum number of approvals required before this change request can be applied.',
                ),
                v.metadata({ examples: [2], deprecated: true }),
              ),
            ),
            project: v.pipe(
              v.string(),
              v.description('The project this change request belongs to.'),
              v.metadata({ examples: ['unleash-project'] }),
            ),
            features: v.pipe(
              v.array(ChangeRequestFeatureSchemaSchema),
              v.description(
                'The list of features and their changes that relate to this change request.',
              ),
            ),
            segments: v.pipe(
              v.array(ChangeRequestSegmentChangeSchemaSchema),
              v.description(
                'The list of segments and their changes that relate to this change request.',
              ),
            ),
            approvals: v.optional(
              v.pipe(
                v.array(ChangeRequestApprovalSchemaSchema),
                v.description('A list of approvals that this change request has received.'),
                v.metadata({ deprecated: true }),
              ),
            ),
            rejections: v.optional(
              v.pipe(
                v.array(ChangeRequestApprovalSchemaSchema),
                v.description('A list of rejections that this change request has received. '),
                v.metadata({ deprecated: true }),
              ),
            ),
            comments: v.optional(
              v.pipe(
                v.array(ChangeRequestCommentSchemaSchema),
                v.description('All comments that have been made on this change request.'),
                v.metadata({ deprecated: true }),
              ),
            ),
            createdBy: v.pipe(
              v.partial(
                v.object({
                  username: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Hunter'] })),
                  imageUrl: v.pipe(
                    v.nullable(v.pipe(v.string(), v.url())),
                    v.description("The URL of the user's profile image."),
                  ),
                }),
              ),
              v.description('The user who created this change request.'),
            ),
            createdAt: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When this change request was created.'),
              v.metadata({ examples: ['2023-07-31T13:33:02Z'] }),
            ),
            state: v.pipe(
              v.literal('Scheduled'),
              v.description('The current state of the change request.'),
            ),
            schedule: ChangeRequestScheduleSchemaSchema,
          }),
        ]),
        v.description('A simplified change request overview'),
      ),
    ),
    v.description('A list of change requests'),
  ),
  v.metadata({ ref: 'changeRequestsSchema' }),
)

export type ChangeRequestsSchema = v.InferOutput<typeof ChangeRequestsSchemaSchema>

export const ChangeRequestUpdateTitleSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      title: v.pipe(
        v.string(),
        v.description('The new title to use for this change request.'),
        v.metadata({ examples: ['Increasing gradual rollout'] }),
      ),
    }),
    v.description(
      "Data used to update a [change request](https://docs.getunleash.io/concepts/change-requests)'s title.",
    ),
  ),
  v.metadata({ ref: 'changeRequestUpdateTitleSchema' }),
)

export type ChangeRequestUpdateTitleSchema = v.InferOutput<
  typeof ChangeRequestUpdateTitleSchemaSchema
>

export const ScheduledChangeRequestViewModelSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(v.number(), v.description('The change request id'), v.metadata({ examples: [1] })),
      environment: v.pipe(
        v.string(),
        v.description('The environment of the change request'),
        v.metadata({ examples: ['production'] }),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description('The change request title'),
          v.metadata({ examples: ['My awesome change'] }),
        ),
      ),
    }),
    v.description(
      'A change request view model, used in the UI to identify change requests in conflict',
    ),
  ),
  v.metadata({ ref: 'scheduledChangeRequestViewModelSchema' }),
)

export type ScheduledChangeRequestViewModelSchema = v.InferOutput<
  typeof ScheduledChangeRequestViewModelSchemaSchema
>

export const ChangeRequestScheduledQueryParamsSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        feature: v.pipe(
          v.union([
            v.pipe(v.array(v.string()), v.metadata({ examples: [['myFeature1', 'myFeature2']] })),
            v.pipe(v.string(), v.metadata({ examples: ['myFeature'] })),
          ]),
          v.description('The name of one or more feature flags.'),
        ),
        strategyId: v.pipe(
          v.union([
            v.pipe(
              v.array(v.string()),
              v.metadata({ examples: [['976ecee6-7629-4d5d-96dd-859c2cb15b89']] }),
            ),
            v.pipe(v.string(), v.metadata({ examples: ['976ecee6-7629-4d5d-96dd-859c2cb15b89'] })),
          ]),
          v.description('One or more strategy IDs.'),
        ),
        variantForFlag: v.pipe(
          v.union([
            v.pipe(v.array(v.string()), v.metadata({ examples: [['MyFeature1', 'MyFeature2']] })),
            v.pipe(v.string(), v.metadata({ examples: ['MyFeature1'] })),
          ]),
          v.description(
            "One or more features whose variants have been changed in a scheduled change request. This applies to flag-level variants. For changes to strategy variants, use the `strategyId` query parameter with the relevant strategy's ID.",
          ),
        ),
      }),
    ),
    v.description(
      'Query parameters used to modify the list of scheduled change requests returned. For each parameter you add, the list will add any scheduled change requests matching that parameter.',
    ),
  ),
  v.metadata({ ref: 'changeRequestScheduledQueryParamsSchema' }),
)

export type ChangeRequestScheduledQueryParamsSchema = v.InferOutput<
  typeof ChangeRequestScheduledQueryParamsSchemaSchema
>

export const ChangeRequestScheduledResultSchemaSchema = v.pipe(
  v.pipe(
    v.array(ScheduledChangeRequestViewModelSchemaSchema),
    v.description('A list of scheduled change request view models'),
  ),
  v.metadata({ ref: 'changeRequestScheduledResultSchema' }),
)

export type ChangeRequestScheduledResultSchema = v.InferOutput<
  typeof ChangeRequestScheduledResultSchemaSchema
>

export const UpdateEnvironmentSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        type: v.pipe(
          v.string(),
          v.description('Updates the type of environment (i.e. development or production).'),
        ),
        sortOrder: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Changes the sort order of this environment.'),
        ),
        requiredApprovals: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
          v.description(
            'Experimental field. The number of approvals required before a change request can be applied in this environment.',
          ),
          v.metadata({ examples: [3] }),
        ),
      }),
    ),
    v.description(
      'Data used to update an [environment](https://docs.getunleash.io/concepts/environments).',
    ),
  ),
  v.metadata({ ref: 'updateEnvironmentSchema' }),
)

export type UpdateEnvironmentSchema = v.InferOutput<typeof UpdateEnvironmentSchemaSchema>

export const UpdateProjectSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^(?!\s*$).+/)),
        v.description(
          'The new name of the project. The name must contain at least one non-whitespace character.',
        ),
        v.metadata({ examples: ['my-renamed-project'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A new description for the project'),
          v.metadata({ examples: ['Anything related to the new UI'] }),
        ),
      ),
      mode: v.optional(
        v.pipe(
          v.picklist(['open', 'protected', 'private']),
          v.description(
            'A mode of the project affecting what actions are possible in this project',
          ),
          v.metadata({ examples: ['open'] }),
        ),
      ),
      defaultStickiness: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
          ),
          v.metadata({ examples: ['userId'] }),
        ),
      ),
    }),
    v.description('Data used to update a [project](https://docs.getunleash.io/concepts/projects)'),
  ),
  v.metadata({ ref: 'updateProjectSchema' }),
)

export type UpdateProjectSchema = v.InferOutput<typeof UpdateProjectSchemaSchema>

export const UpdateProjectEnterpriseSettingsSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        mode: v.pipe(
          v.picklist(['open', 'protected', 'private']),
          v.description(
            'A mode of the project affecting what actions are possible in this project',
          ),
          v.metadata({ examples: ['open'] }),
        ),
        featureNaming: CreateFeatureNamingPatternSchemaSchema,
        linkTemplates: v.pipe(
          v.array(ProjectLinkTemplateSchemaSchema),
          v.description(
            'A list of link templates that can be automatically added to new feature flags.',
          ),
        ),
      }),
    ),
    v.description(
      'Data used to update a [project](https://docs.getunleash.io/concepts/projects) settings',
    ),
  ),
  v.metadata({ ref: 'updateProjectEnterpriseSettingsSchema' }),
)

export type UpdateProjectEnterpriseSettingsSchema = v.InferOutput<
  typeof UpdateProjectEnterpriseSettingsSchemaSchema
>

export const ValidateProjectSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The project ID to validate'),
        v.metadata({ examples: ['new-project-id'] }),
      ),
    }),
    v.description('Data used to validate a project ID'),
  ),
  v.metadata({ ref: 'validateProjectSchema' }),
)

export type ValidateProjectSchema = v.InferOutput<typeof ValidateProjectSchemaSchema>

export const ProjectSettingsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      defaultStickiness: v.pipe(
        v.nullable(v.picklist(['default', 'sessionId', 'userId', 'random'])),
        v.description(
          'The [default stickiness for this project](https://docs.getunleash.io/concepts/stickiness#project-default-stickiness)',
        ),
      ),
      mode: v.pipe(
        v.nullable(v.picklist(['open', 'protected'])),
        v.description(
          "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode).",
        ),
      ),
    }),
    v.description('Project settings for a given project'),
  ),
  v.metadata({ ref: 'projectSettingsSchema' }),
)

export type ProjectSettingsSchema = v.InferOutput<typeof ProjectSettingsSchemaSchema>

export const ChangeRequestStateSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.object({
        state: v.pipe(
          v.picklist(['Draft', 'In review', 'Approved', 'Applied', 'Cancelled', 'Rejected']),
          v.description('The new desired state for the change request'),
        ),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Any comments accompanying the state changed. Used when sending a draft to review.',
            ),
            v.metadata({ examples: ['This is a comment for my change request'] }),
          ),
        ),
      }),
      v.object({
        state: v.pipe(
          v.literal('Scheduled'),
          v.description('The new desired state for the change request'),
        ),
        scheduledAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time at which the change request should be applied.'),
        ),
        comment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Any comments accompanying the state changed. Used when sending a draft to review.',
            ),
            v.metadata({ examples: ['This is a comment for my change request'] }),
          ),
        ),
      }),
    ]),
    v.description(
      'Data used to update the state of a [change request](https://docs.getunleash.io/concepts/change-requests).',
    ),
  ),
  v.metadata({ ref: 'changeRequestStateSchema' }),
)

export type ChangeRequestStateSchema = v.InferOutput<typeof ChangeRequestStateSchemaSchema>

export const ServiceAccountSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.number(),
        v.description('The service account id'),
        v.metadata({ examples: [54321] }),
      ),
      isAPI: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Deprecated: for internal use only, should not be exposed through the API'),
          v.metadata({ examples: [false], deprecated: true }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the service account'),
          v.metadata({ examples: ['My Service Account'] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description("Deprecated: service accounts don't have emails associated with them"),
          v.metadata({ examples: ['noemail@getunleash.io'], deprecated: true }),
        ),
      ),
      username: v.optional(
        v.pipe(
          v.string(),
          v.description('The service account username'),
          v.metadata({ examples: ['my-service-account'] }),
        ),
      ),
      imageUrl: v.optional(
        v.pipe(
          v.string(),
          v.description('The service account image url'),
          v.metadata({ examples: ['https://example.com/my-service-account.png'] }),
        ),
      ),
      inviteLink: v.optional(
        v.pipe(
          v.string(),
          v.description('Deprecated: service accounts cannot be invited via an invitation link'),
          v.metadata({ examples: ['https://example.com/invite-link'], deprecated: true }),
        ),
      ),
      loginAttempts: v.optional(
        v.pipe(
          v.number(),
          v.description('Deprecated: service accounts cannot log in to Unleash'),
          v.metadata({ examples: [0], deprecated: true }),
        ),
      ),
      emailSent: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Deprecated: internal use only'),
          v.metadata({ examples: [false], deprecated: true }),
        ),
      ),
      rootRole: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The root role id associated with the service account'),
          v.metadata({ examples: [1] }),
        ),
      ),
      seenAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            "Deprecated. This property is always `null`. To find out when a service account was last seen, check its `tokens` list and refer to each token's `lastSeen` property instead.",
          ),
          v.metadata({ examples: [null], deprecated: true }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The service account creation date'),
          v.metadata({ examples: ['2021-01-01T00:00:00.000Z'] }),
        ),
      ),
      tokens: v.optional(
        v.pipe(
          v.array(PatSchemaSchema),
          v.description('The list of tokens associated with the service account'),
        ),
      ),
    }),
    v.description(
      'Represents a [service account](https://docs.getunleash.io/concepts/service-accounts). Service accounts are used to let systems interact with the Unleash API.',
    ),
  ),
  v.metadata({ ref: 'serviceAccountSchema' }),
)

export type ServiceAccountSchema = v.InferOutput<typeof ServiceAccountSchemaSchema>

export const ServiceAccountsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      serviceAccounts: v.pipe(
        v.array(ServiceAccountSchemaSchema),
        v.description('A list of service accounts'),
      ),
      rootRoles: v.optional(
        v.pipe(
          v.array(RoleSchemaSchema),
          v.description(
            'A list of root roles that are referenced from service account objects in the `serviceAccounts` list',
          ),
        ),
      ),
    }),
    v.description(
      'Represents a list of service accounts, and includes a list of root roles they reference',
    ),
  ),
  v.metadata({ ref: 'serviceAccountsSchema' }),
)

export type ServiceAccountsSchema = v.InferOutput<typeof ServiceAccountsSchemaSchema>

export const CreateServiceAccountSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      username: v.pipe(
        v.string(),
        v.description('The username of the service account'),
        v.metadata({ examples: ['service-account-1'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the service account'),
        v.metadata({ examples: ['Service Account 1'] }),
      ),
      rootRole: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the root role for the service account'),
        v.metadata({ examples: [1] }),
      ),
    }),
    v.description('Describes the properties required to create a new service account'),
  ),
  v.metadata({ ref: 'createServiceAccountSchema' }),
)

export type CreateServiceAccountSchema = v.InferOutput<typeof CreateServiceAccountSchemaSchema>

export const UpdateServiceAccountSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        name: v.pipe(
          v.string(),
          v.description('The name of the service account'),
          v.metadata({ examples: ['Service Account 1'] }),
        ),
        rootRole: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The id of the root role for the service account'),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    v.description('Describes the properties required to update a service account'),
  ),
  v.metadata({ ref: 'updateServiceAccountSchema' }),
)

export type UpdateServiceAccountSchema = v.InferOutput<typeof UpdateServiceAccountSchemaSchema>

export const NotificationsSchemaSchema = v.pipe(
  v.pipe(
    v.array(
      v.strictObject({
        id: v.pipe(
          v.number(),
          v.description('The id of this notification'),
          v.metadata({ examples: [1] }),
        ),
        message: v.pipe(
          v.string(),
          v.description('The actual notification message'),
          v.metadata({ examples: ['Your change request got approved'] }),
        ),
        link: v.pipe(
          v.string(),
          v.description('The link to change request or feature flag the notification refers to'),
          v.metadata({ examples: ['/myunleash/projects/myproject/change-requests/46'] }),
        ),
        notificationType: v.pipe(
          v.picklist(['change-request', 'toggle']),
          v.description('The type of the notification used e.g. for the graphical hints'),
        ),
        createdBy: v.partial(
          v.strictObject({
            username: v.pipe(
              v.nullable(v.string()),
              v.description('The name of the user who triggered the notification'),
              v.metadata({ examples: ['Jane Smith'] }),
            ),
            imageUrl: v.pipe(
              v.nullable(v.string()),
              v.description('The avatar url of the user who triggered the notification'),
              v.metadata({
                examples: [
                  'https://gravatar.com/avatar/758f27d1f066779a62a65665242b8780107df403509a62a9e8a5924df5469f68?s=42&d=retro&r=g',
                ],
              }),
            ),
          }),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the notification was created'),
          v.metadata({ examples: ['2022-12-02T13:17:12.445Z'] }),
        ),
        readAt: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'The date and time when the notification was read or marked as read, otherwise `null`',
          ),
          v.metadata({ examples: ['2022-12-02T13:17:12.445Z'] }),
        ),
      }),
    ),
    v.description('A list of [notifications](https://docs.getunleash.io/api/get-notifications)'),
  ),
  v.metadata({ ref: 'notificationsSchema' }),
)

export type NotificationsSchema = v.InferOutput<typeof NotificationsSchemaSchema>

export const MarkNotificationsAsReadSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      notifications: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('A notification ID'),
            v.metadata({ examples: [5] }),
          ),
        ),
        v.description('A list of IDs belonging to the notifications you want to mark as read.'),
      ),
    }),
    v.description('Data used to mark notifications as being read'),
  ),
  v.metadata({ ref: 'markNotificationsAsReadSchema' }),
)

export type MarkNotificationsAsReadSchema = v.InferOutput<
  typeof MarkNotificationsAsReadSchemaSchema
>

export const LoginEventSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          "The event's ID. Event IDs are incrementing integers. In other words, a more recent event will always have a higher ID than an older event.",
        ),
        v.metadata({ examples: [13] }),
      ),
      username: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The username of the user that attempted to log in. Will return "Incorrectly configured provider" when attempting to log in using a misconfigured provider.',
          ),
          v.metadata({ examples: ['admin'] }),
        ),
      ),
      auth_type: v.optional(
        v.pipe(
          v.string(),
          v.description('The authentication type used to log in.'),
          v.metadata({ examples: ['simple'] }),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.picklist(['login', 'logout']),
          v.description(
            'The type of event. `login` for sign-in attempts and `logout` for sign-outs.',
          ),
          v.metadata({ examples: ['login'] }),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time of when the login was attempted.'),
          v.metadata({ examples: ['2023-03-01T12:04:26.061Z'] }),
        ),
      ),
      successful: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the login was successful or not.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      ip: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The IP address of the client that attempted to log in.'),
          v.metadata({ examples: ['::ffff:127.0.0.1'] }),
        ),
      ),
      user_agent: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The raw `User-Agent` header sent by the client, up to 512 chars. Opt-in; absent when not enabled or for clients that send no `User-Agent`.',
          ),
          v.metadata({
            examples: [
              'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
            ],
          }),
        ),
      ),
      failure_reason: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The reason for the login failure. This property is only present if the login was unsuccessful.',
          ),
          v.metadata({ examples: ['No user found'] }),
        ),
      ),
    }),
    v.description('A model representing a single login event.'),
  ),
  v.metadata({ ref: 'loginEventSchema' }),
)

export type LoginEventSchema = v.InferOutput<typeof LoginEventSchemaSchema>

export const LoginHistorySchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      events: v.pipe(v.array(LoginEventSchemaSchema), v.description('A list of login events')),
    }),
    v.description('A response model with a list of login events.'),
  ),
  v.metadata({ ref: 'loginHistorySchema' }),
)

export type LoginHistorySchema = v.InferOutput<typeof LoginHistorySchemaSchema>

export const UserSessionSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description(
          'An opaque, non-reversible identifier for the session. Use this value to revoke the session; the underlying session id is never exposed.',
        ),
        v.metadata({
          examples: ['e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'],
        }),
      ),
      userId: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('The id of the user the session belongs to.'),
          v.metadata({ examples: [13] }),
        ),
      ),
      username: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The username or email of the user.'),
          v.metadata({ examples: ['admin'] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The email of the user, if known.'),
          v.metadata({ examples: ['admin@example.com'] }),
        ),
      ),
      ip: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The IP address the session was first seen from. May be null for sessions created before IP capture was enabled.',
          ),
          v.metadata({ examples: ['::ffff:127.0.0.1'] }),
        ),
      ),
      browser: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The browser the session was started from, derived from the User-Agent. May be null when unknown or not captured.',
          ),
          v.metadata({ examples: ['Chrome'] }),
        ),
      ),
      deviceType: v.optional(
        v.pipe(
          v.nullable(v.picklist(['desktop', 'mobile', 'tablet'])),
          v.description(
            'The high-level device type the session was started from, derived from the User-Agent. May be null when unknown or not captured.',
          ),
          v.metadata({ examples: ['desktop'] }),
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the session was created.'),
        v.metadata({ examples: ['2023-03-01T12:04:26.061Z'] }),
      ),
      expiredAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the session expires, if known.'),
          v.metadata({ examples: ['2023-03-03T12:04:26.061Z'] }),
        ),
      ),
      current: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether this is the session of the user making the request. Revoking it will log the caller out.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
    }),
    v.description('A model representing a single active user session.'),
  ),
  v.metadata({ ref: 'userSessionSchema' }),
)

export type UserSessionSchema = v.InferOutput<typeof UserSessionSchemaSchema>

export const UserSessionsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      sessions: v.pipe(
        v.array(UserSessionSchemaSchema),
        v.description('A list of active user sessions'),
      ),
    }),
    v.description('A response model with a list of active user sessions.'),
  ),
  v.metadata({ ref: 'userSessionsSchema' }),
)

export type UserSessionsSchema = v.InferOutput<typeof UserSessionsSchemaSchema>

export const UserAccessSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      userId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The identifier for the user'),
        v.metadata({ examples: [3] }),
      ),
      createdAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the user was created'),
          v.metadata({ examples: ['2023-03-01T12:04:26.061Z'] }),
        ),
      ),
      userName: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The name of the user'),
          v.metadata({ examples: ['SomeUser'] }),
        ),
      ),
      lastSeen: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The last time the user logged in'),
          v.metadata({ examples: ['2023-03-01T12:04:26.061Z'] }),
        ),
      ),
      accessibleProjects: v.pipe(
        v.array(v.string()),
        v.description('A list of project ids that this user has access to'),
        v.metadata({ examples: [['default', 'project2']] }),
      ),
      groups: v.pipe(
        v.array(v.string()),
        v.description('A list of group names that this user is a member of'),
        v.metadata({ examples: [['group1', 'group2']] }),
      ),
      rootRole: v.pipe(
        v.string(),
        v.description('The name of the root role that this user has'),
        v.metadata({ examples: ['ADMIN'] }),
      ),
      userEmail: v.pipe(
        v.string(),
        v.description('The email address of the user'),
        v.metadata({ examples: ['some-user@example.com'] }),
      ),
    }),
    v.description('Describes a single set of access for a user'),
  ),
  v.metadata({ ref: 'userAccessSchema' }),
)

export type UserAccessSchema = v.InferOutput<typeof UserAccessSchemaSchema>

export const AccessOverviewSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        overview: v.pipe(
          v.array(UserAccessSchemaSchema),
          v.description('A list of user access details'),
        ),
      }),
    ),
    v.description(
      'Data containing an overview of all the projects and groups users have access to',
    ),
  ),
  v.metadata({ ref: 'accessOverviewSchema' }),
)

export type AccessOverviewSchema = v.InferOutput<typeof AccessOverviewSchemaSchema>

export const CreateBannerSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      message: v.pipe(
        v.string(),
        v.description('The message to display to all users. Supports markdown.'),
        v.metadata({
          examples: ['**Reminder to everyone**: Maintenance is scheduled for *2337-12-27*.'],
        }),
      ),
      enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the banner should be displayed currently. If not specified, defaults to true.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      variant: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The variant of the banner. One of "info", "warning", "error", or "success". If not specified, defaults to "info".',
          ),
          v.metadata({ examples: ['info'] }),
        ),
      ),
      sticky: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the banner should be sticky on the screen. If not specified, defaults to `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      icon: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The icon to display on the banner. Can be one of https://fonts.google.com/icons. If not specified, this will be the default icon for the variant. If "none", no icon will be displayed.',
          ),
          v.metadata({ examples: ['build'] }),
        ),
      ),
      link: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The link to display on the banner. Can either be an absolute or a relative link (e.g. absolute: "https://example.com" or relative: "/admin/service-accounts"). If "dialog", will display a dialog when clicked. If not specified, no link will be displayed.',
          ),
          v.metadata({ examples: ['dialog'] }),
        ),
      ),
      linkText: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The text to display on the link. If not specified, will be displayed as "More info".',
          ),
          v.metadata({ examples: ['Learn more'] }),
        ),
      ),
      dialogTitle: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The title to display on the dialog. If not specified, this will be the same as `linkText`.',
          ),
          v.metadata({ examples: ['Learn more about it here'] }),
        ),
      ),
      dialog: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The markdown to display on the dialog. If not specified, no dialog will be displayed.',
          ),
          v.metadata({
            examples: [
              '# Information\n\nMaintenance is **scheduled**.\n\n## More details\n\nThis is an example dialog that supports Markdown.',
            ],
          }),
        ),
      ),
    }),
    v.description('Describes the properties required to create or update a banner.'),
  ),
  v.metadata({ ref: 'createBannerSchema' }),
)

export type CreateBannerSchema = v.InferOutput<typeof CreateBannerSchemaSchema>

export const BannerSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          "The banner's ID. Banner IDs are incrementing integers. In other words, a more recently created banner will always have a higher ID than an older one.",
        ),
        v.metadata({ examples: [7] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('The message to display to all users. Supports markdown.'),
        v.metadata({
          examples: ['**Reminder to everyone**: Maintenance is scheduled for *2337-12-27*.'],
        }),
      ),
      enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the banner should be displayed currently. If not specified, defaults to true.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      variant: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The variant of the banner. One of "info", "warning", "error", or "success". If not specified, defaults to "info".',
          ),
          v.metadata({ examples: ['info'] }),
        ),
      ),
      sticky: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the banner should be sticky on the screen. If not specified, defaults to `false`.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      icon: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The icon to display on the banner. Can be one of https://fonts.google.com/icons. If not specified, this will be the default icon for the variant. If "none", no icon will be displayed.',
          ),
          v.metadata({ examples: ['build'] }),
        ),
      ),
      link: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The link to display on the banner. Can either be an absolute or a relative link (e.g. absolute: "https://example.com" or relative: "/admin/service-accounts"). If "dialog", will display a dialog when clicked. If not specified, no link will be displayed.',
          ),
          v.metadata({ examples: ['dialog'] }),
        ),
      ),
      linkText: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The text to display on the link. If not specified, will be displayed as "More info".',
          ),
          v.metadata({ examples: ['Learn more'] }),
        ),
      ),
      dialogTitle: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The title to display on the dialog. If not specified, this will be the same as `linkText`.',
          ),
          v.metadata({ examples: ['Learn more about it here'] }),
        ),
      ),
      dialog: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'The markdown to display on the dialog. If not specified, no dialog will be displayed.',
          ),
          v.metadata({
            examples: [
              '# Information\n\nMaintenance is **scheduled**.\n\n## More details\n\nThis is an example dialog that supports Markdown.',
            ],
          }),
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time of when the banner was created.'),
        v.metadata({ examples: ['2023-12-27T13:37:00+01:00'] }),
      ),
    }),
    v.description('An object describing a banner to be displayed to all users.'),
  ),
  v.metadata({ ref: 'bannerSchema' }),
)

export type BannerSchema = v.InferOutput<typeof BannerSchemaSchema>

export const BannersSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      banners: v.pipe(v.array(BannerSchemaSchema), v.description('A list of banners.')),
    }),
    v.description('A response model with a list of banners.'),
  ),
  v.metadata({ ref: 'bannersSchema' }),
)

export type BannersSchema = v.InferOutput<typeof BannersSchemaSchema>

export const CreateSignalEndpointSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      enabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the signal endpoint is currently enabled. If not specified, defaults to true.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The signal endpoint name. Must be URL-safe.'),
        v.metadata({ examples: ['cpu-over-90'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A more detailed description of the signal endpoint and its intended use.'),
          v.metadata({ examples: ['Notifies when CPU usage is over 90%.'] }),
        ),
      ),
    }),
    v.description('Describes the properties required to create or update a signal endpoint.'),
  ),
  v.metadata({ ref: 'createSignalEndpointSchema' }),
)

export type CreateSignalEndpointSchema = v.InferOutput<typeof CreateSignalEndpointSchemaSchema>

export const SignalEndpointTokenSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          "The signal endpoint token's ID. Signal endpoint token IDs are incrementing integers. In other words, a more recently created signal endpoint token will always have a higher ID than an older one.",
        ),
        v.metadata({ examples: [7] }),
      ),
      token: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The token used for authentication. It is automatically generated by Unleash when the token is created and that is the only time this property is returned.',
          ),
          v.metadata({ examples: ['signal_xyzrandomstring'] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The signal endpoint token name.'),
        v.metadata({ examples: ['My external app #1'] }),
      ),
      signalEndpointId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The signal endpoint ID that this token belongs to.'),
        v.metadata({ examples: [1337] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time of when the signal endpoint token was created.'),
        v.metadata({ examples: ['2023-12-27T13:37:00+01:00'] }),
      ),
      createdByUserId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the user that created this signal endpoint token.'),
        v.metadata({ examples: [1337] }),
      ),
    }),
    v.description('An object describing a signal endpoint token.'),
  ),
  v.metadata({ ref: 'signalEndpointTokenSchema' }),
)

export type SignalEndpointTokenSchema = v.InferOutput<typeof SignalEndpointTokenSchemaSchema>

export const SignalEndpointSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          "The signal endpoint's ID. Signal endpoint IDs are incrementing integers. In other words, a more recently created signal endpoint will always have a higher ID than an older one.",
        ),
        v.metadata({ examples: [7] }),
      ),
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether the signal endpoint is currently enabled. If not specified, defaults to true.',
        ),
        v.metadata({ examples: [true] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The signal endpoint name. Must be URL-safe.'),
        v.metadata({ examples: ['cpu-over-90'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A more detailed description of the signal endpoint and its intended use.'),
          v.metadata({ examples: ['Notifies when CPU usage is over 90%.'] }),
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time of when the signal endpoint was created.'),
        v.metadata({ examples: ['2023-12-27T13:37:00+01:00'] }),
      ),
      createdByUserId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the user that created this signal endpoint.'),
        v.metadata({ examples: [1337] }),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The full URL that should be used to call the signal endpoint. This property is only returned for newly created or updated signal endpoints.',
          ),
          v.metadata({
            examples: ['https://app.unleash-hosted.com/my-instance/signal-endpoint/cpu-over-90'],
          }),
        ),
      ),
      tokens: v.optional(
        v.pipe(
          v.array(SignalEndpointTokenSchemaSchema),
          v.description('The list of tokens associated with the signal endpoint.'),
        ),
      ),
    }),
    v.description('An object describing a signal endpoint.'),
  ),
  v.metadata({ ref: 'signalEndpointSchema' }),
)

export type SignalEndpointSchema = v.InferOutput<typeof SignalEndpointSchemaSchema>

export const SignalEndpointsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      signalEndpoints: v.pipe(
        v.array(SignalEndpointSchemaSchema),
        v.description('A list of signal endpoints.'),
      ),
    }),
    v.description('A response model with a list of signal endpoints.'),
  ),
  v.metadata({ ref: 'signalEndpointsSchema' }),
)

export type SignalEndpointsSchema = v.InferOutput<typeof SignalEndpointsSchemaSchema>

export const CreateSignalEndpointTokenSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The signal endpoint token name.'),
        v.metadata({ examples: ['My external app #1'] }),
      ),
    }),
    v.description('Describes the properties required to create or update a signal endpoint token.'),
  ),
  v.metadata({ ref: 'createSignalEndpointTokenSchema' }),
)

export type CreateSignalEndpointTokenSchema = v.InferOutput<
  typeof CreateSignalEndpointTokenSchemaSchema
>

export const SignalEndpointTokensSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      signalEndpointTokens: v.pipe(
        v.array(SignalEndpointTokenSchemaSchema),
        v.description('A list of signal endpoint tokens.'),
      ),
    }),
    v.description('A response model with a list of signal endpoint tokens.'),
  ),
  v.metadata({ ref: 'signalEndpointTokensSchema' }),
)

export type SignalEndpointTokensSchema = v.InferOutput<typeof SignalEndpointTokensSchemaSchema>

export const FeedbackSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.number(),
        v.description('The unique identifier of the feedback.'),
        v.metadata({ examples: [123] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the feedback was provided.'),
        v.metadata({ examples: ['2022-12-12T12:13:24.218Z'] }),
      ),
      category: v.pipe(
        v.string(),
        v.description('The category of the feedback.'),
        v.metadata({ examples: ['UI/UX'] }),
      ),
      userType: v.pipe(
        v.nullable(v.string()),
        v.description('The type of user providing the feedback.'),
        v.metadata({ examples: ['developer'] }),
      ),
      difficultyScore: v.pipe(
        v.nullable(v.number()),
        v.description('A score indicating the difficulty experienced by the user.'),
        v.metadata({ examples: [5] }),
      ),
      positive: v.pipe(
        v.nullable(v.string()),
        v.description('This field is for users to mention what they liked.'),
        v.metadata({ examples: ['Easy to navigate.'] }),
      ),
      areasForImprovement: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Details aspects of the service or product that could benefit from enhancements or modifications. Aids in pinpointing areas needing attention for improvement.',
        ),
        v.metadata({ examples: ['Slow response time.'] }),
      ),
    }),
    v.description('Schema representing feedback information.'),
  ),
  v.metadata({ ref: 'feedbackSchema' }),
)

export type FeedbackSchema = v.InferOutput<typeof FeedbackSchemaSchema>

export const FeedbackListSchemaSchema = v.pipe(
  v.pipe(v.array(FeedbackSchemaSchema), v.description('A list of feedback items.')),
  v.metadata({ ref: 'feedbackListSchema' }),
)

export type FeedbackListSchema = v.InferOutput<typeof FeedbackListSchemaSchema>

export const ProvideFeedbackSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      category: v.pipe(
        v.string(),
        v.description('The category of the feedback.'),
        v.metadata({ examples: ['UI/UX'] }),
      ),
      userType: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The type of user providing the feedback.'),
          v.metadata({ examples: ['developer'] }),
        ),
      ),
      difficultyScore: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description('A score indicating the difficulty experienced by the user.'),
          v.metadata({ examples: [5] }),
        ),
      ),
      positive: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('This field is for users to mention what they liked.'),
          v.metadata({ examples: ['Easy to navigate.'] }),
        ),
      ),
      areasForImprovement: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Details aspects of the service or product that could benefit from enhancements or modifications. Aids in pinpointing areas needing attention for improvement.',
          ),
          v.metadata({ examples: ['Slow response time.'] }),
        ),
      ),
    }),
    v.description('Schema representing the creation of feedback information.'),
  ),
  v.metadata({ ref: 'provideFeedbackSchema' }),
)

export type ProvideFeedbackSchema = v.InferOutput<typeof ProvideFeedbackSchemaSchema>

export const LicenseUpdateSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({ token: v.pipe(v.string(), v.description('The actual license token.')) }),
    v.description('A model representing a set license token.'),
  ),
  v.metadata({ ref: 'licenseUpdateSchema' }),
)

export type LicenseUpdateSchema = v.InferOutput<typeof LicenseUpdateSchemaSchema>

export const LicenseReadSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      token: v.optional(v.pipe(v.string(), v.description('The actual license token.'))),
      isValid: v.pipe(v.boolean(), v.description('Whether the license is valid or not.')),
      customer: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Name of the customer that owns the license. This is the name of the company that purchased the license.',
          ),
        ),
      ),
      type: v.optional(v.pipe(v.string(), v.description('Type of license.'))),
      instanceName: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of the Unleash instance where this license is valid.'),
        ),
      ),
      instanceId: v.optional(
        v.pipe(
          v.string(),
          v.description('Identifier of the Unleash instance where this license is valid.'),
        ),
      ),
      plan: v.optional(v.pipe(v.string(), v.description('Name of plan that the license is for.'))),
      resources: v.optional(
        v.pipe(
          v.partial(
            v.strictObject({
              seats: v.pipe(v.number(), v.description('Number of seats in the license.')),
              releaseTemplates: v.pipe(
                v.number(),
                v.description('Number of release templates in the license.'),
              ),
              edgeInstances: v.pipe(
                v.number(),
                v.description('Number of Edge instances in the license.'),
              ),
              readOnlyUsers: v.pipe(
                v.number(),
                v.description('Number of read-only users in the license.'),
              ),
            }),
          ),
          v.description('The resources available in the license.'),
        ),
      ),
      expireAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date when the license expires.'),
          v.metadata({ examples: ['2023-07-31T13:33:02Z'] }),
        ),
      ),
      issuedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Date when the license was issued.'),
          v.metadata({ examples: ['2023-07-31T13:33:02Z'] }),
        ),
      ),
    }),
    v.description('A model representing a license response.'),
  ),
  v.metadata({ ref: 'licenseReadSchema' }),
)

export type LicenseReadSchema = v.InferOutput<typeof LicenseReadSchemaSchema>

export const LicenseCheckSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      isValid: v.pipe(
        v.boolean(),
        v.description('Whether or not the current Unleash license is considered valid'),
      ),
      message: v.optional(
        v.pipe(
          v.string(),
          v.description('Message describing the current state of the Unleash license'),
          v.metadata({ examples: ['Your license expired 3 days ago'] }),
        ),
      ),
      messageType: v.optional(
        v.pipe(
          v.picklist(['info', 'warning', 'error']),
          v.description('Type of messages, whether it is an informative or a warning'),
          v.metadata({ examples: ['info'] }),
        ),
      ),
    }),
    v.description('A model representing a license check response.'),
  ),
  v.metadata({ ref: 'licenseCheckSchema' }),
)

export type LicenseCheckSchema = v.InferOutput<typeof LicenseCheckSchemaSchema>

export const EdgeLicenseStateSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      edgeLicenseState: v.pipe(
        v.picklist(['Valid', 'Invalid', 'Expired']),
        v.description('State of the current Enterprise Edge license'),
      ),
    }),
    v.description('A model representing the Edge license state response.'),
  ),
  v.metadata({ ref: 'edgeLicenseStateSchema' }),
)

export type EdgeLicenseStateSchema = v.InferOutput<typeof EdgeLicenseStateSchemaSchema>

export const GithubRepositoriesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      repositories: v.pipe(
        v.array(v.string()),
        v.description('Names of the repositories the GitHub App installation can access.'),
        v.metadata({ examples: [['unleash', 'unleash-client-node']] }),
      ),
    }),
    v.description('The GitHub repositories the GitHub integration can access.'),
  ),
  v.metadata({ ref: 'githubRepositoriesSchema' }),
)

export type GithubRepositoriesSchema = v.InferOutput<typeof GithubRepositoriesSchemaSchema>

export const LicensedUserSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date associated with the licensed users count.'),
        v.metadata({ examples: ['2024-10-01T00:00:00.000Z'] }),
      ),
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The count of licensed users on the given date.'),
        v.metadata({ examples: [100] }),
      ),
    }),
    v.description('A schema representing a single licensed user data point.'),
  ),
  v.metadata({ ref: 'licensedUserSchema' }),
)

export type LicensedUserSchema = v.InferOutput<typeof LicensedUserSchemaSchema>

export const LicensedUsersSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      seatCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'The total number of licensed seats currently available for this Unleash instance.',
        ),
        v.metadata({ examples: [25] }),
      ),
      licensedUsers: v.pipe(
        v.object({
          history: v.pipe(
            v.array(LicensedUserSchemaSchema),
            v.description('A monthly history of licensed user counts.'),
          ),
          current: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('The current number of licenses in use.'),
            v.metadata({ examples: [25] }),
          ),
        }),
        v.description('An object containing historical and current licensed user data.'),
      ),
    }),
    v.description('A response model representing user license data.'),
  ),
  v.metadata({ ref: 'licensedUsersSchema' }),
)

export type LicensedUsersSchema = v.InferOutput<typeof LicensedUsersSchemaSchema>

export const SignalSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
        ),
        v.metadata({ examples: [7] }),
      ),
      payload: v.optional(
        v.pipe(
          v.object({}),
          v.description('The payload of the signal.'),
          v.metadata({ examples: [{ cpu: 92, memory: 85 }] }),
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time of when the signal was created.'),
        v.metadata({ examples: ['2023-12-27T13:37:00+01:00'] }),
      ),
      source: v.pipe(
        v.literal('signal-endpoint'),
        v.description(
          'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
        ),
        v.metadata({ examples: ['signal-endpoint'] }),
      ),
      sourceId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
        ),
        v.metadata({ examples: [1337] }),
      ),
      createdBySourceTokenId: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'The ID of the source token that created this signal. Only present if the signal was created by a signal endpoint.',
          ),
          v.metadata({ examples: [1337] }),
        ),
      ),
    }),
    v.description('An object describing a signal.'),
  ),
  v.metadata({ ref: 'signalSchema' }),
)

export type SignalSchema = v.InferOutput<typeof SignalSchemaSchema>

export const SignalsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      signals: v.pipe(v.array(SignalSchemaSchema), v.description('A list of signals.')),
    }),
    v.description('A response model with a list of signals.'),
  ),
  v.metadata({ ref: 'signalsSchema' }),
)

export type SignalsSchema = v.InferOutput<typeof SignalsSchemaSchema>

export const CreateActionSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      action: v.pipe(
        v.string(),
        v.description('The name of the action to execute'),
        v.metadata({ examples: ['disable-feature'] }),
      ),
      sortOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The order in which the action should be executed'),
        v.metadata({ examples: [1] }),
      ),
      executionParams: v.pipe(
        v.optional(v.any(), {}),
        v.description('A map of parameters to pass to the action'),
        v.metadata({ examples: [{ featureName: 'my-feature' }] }),
      ),
    }),
    v.description('Represents a single action'),
  ),
  v.metadata({ ref: 'createActionSchema' }),
)

export type CreateActionSchema = v.InferOutput<typeof CreateActionSchemaSchema>

export const CreateActionsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('The name of the action set'),
        v.metadata({ examples: ['Disable new features'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The description of the action set'),
          v.metadata({ examples: ['Disables new features when error rate is above threshold'] }),
        ),
      ),
      actorId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The id of the service account that will execute the action'),
        v.metadata({ examples: [12] }),
      ),
      enabled: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether this action set is enabled or not'),
        v.metadata({ examples: [true] }),
      ),
      actions: v.pipe(
        v.array(CreateActionSchemaSchema),
        v.description(
          'The list of actions to execute in sequential order when the action set is triggered',
        ),
      ),
      match: v.pipe(
        v.strictObject({
          source: v.pipe(
            v.literal('signal-endpoint'),
            v.description('Match the source of the signal'),
            v.metadata({ examples: ['signal-endpoint'] }),
          ),
          sourceId: v.pipe(
            v.number(),
            v.description('Match the source id of the signal'),
            v.metadata({ examples: [123] }),
          ),
          payload: v.pipe(
            v.any(),
            v.description('Match the payload of the signal'),
            v.metadata({ examples: [{ type: 'error-rate-above-threshold' }] }),
          ),
        }),
        v.description('Defines a matching rule for the signal that will trigger the action set'),
      ),
    }),
    v.description('An action set defines actions that Unleash performs when a signal is matched.'),
  ),
  v.metadata({ ref: 'createActionsSchema' }),
)

export type CreateActionsSchema = v.InferOutput<typeof CreateActionsSchemaSchema>

export const ActionSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The id of the action set'),
        v.metadata({ examples: [1] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time of when the action was created.'),
        v.metadata({ examples: ['2023-12-27T13:37:00+01:00'] }),
      ),
      createdByUserId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of user that created this action set'),
        v.metadata({ examples: [1] }),
      ),
      action: v.pipe(
        v.string(),
        v.description('The name of the action to execute'),
        v.metadata({ examples: ['disable-feature'] }),
      ),
      sortOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The order in which the action should be executed'),
        v.metadata({ examples: [1] }),
      ),
      executionParams: v.pipe(
        v.optional(v.any(), {}),
        v.description('A map of parameters to pass to the action'),
        v.metadata({ examples: [{ featureName: 'my-feature' }] }),
      ),
    }),
    v.description('Represents a single action response'),
  ),
  v.metadata({ ref: 'actionSchema' }),
)

export type ActionSchema = v.InferOutput<typeof ActionSchemaSchema>

export const ActionsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The ID of the action set.'),
        v.metadata({ examples: [1] }),
      ),
      project: v.pipe(
        v.string(),
        v.description('The project that this action set belongs to.'),
        v.metadata({ examples: ['default'] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time of when the action set was created.'),
        v.metadata({ examples: ['2023-12-27T13:37:00+01:00'] }),
      ),
      createdByUserId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the user that created this action set.'),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the action set'),
        v.metadata({ examples: ['Disable new features'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The description of the action set'),
          v.metadata({ examples: ['Disables new features when error rate is above threshold'] }),
        ),
      ),
      actorId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The id of the service account that will execute the action'),
        v.metadata({ examples: [12] }),
      ),
      enabled: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether this action set is enabled or not'),
        v.metadata({ examples: [true] }),
      ),
      actions: v.pipe(
        v.array(ActionSchemaSchema),
        v.description(
          'The list of actions to execute in sequential order when the action set is triggered.',
        ),
      ),
      match: v.pipe(
        v.strictObject({
          source: v.pipe(
            v.literal('signal-endpoint'),
            v.description('Match the source of the signal'),
            v.metadata({ examples: ['signal-endpoint'] }),
          ),
          sourceId: v.pipe(
            v.number(),
            v.description('Match the source id of the signal'),
            v.metadata({ examples: [123] }),
          ),
          payload: v.pipe(
            v.any(),
            v.description('Match the payload of the signal'),
            v.metadata({ examples: [{ type: 'error-rate-above-threshold' }] }),
          ),
        }),
        v.description('Defines a matching rule for the signal that will trigger the action set'),
      ),
    }),
    v.description('A response model with an identifiable action set.'),
  ),
  v.metadata({ ref: 'actionsSchema' }),
)

export type ActionsSchema = v.InferOutput<typeof ActionsSchemaSchema>

export const ActionsListSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      actions: v.pipe(v.array(ActionsSchemaSchema), v.description('A list of action sets.')),
    }),
    v.description('A response model with a list of action sets.'),
  ),
  v.metadata({ ref: 'actionsListSchema' }),
)

export type ActionsListSchema = v.InferOutput<typeof ActionsListSchemaSchema>

export const InstanceInsightsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      userTrends: v.pipe(
        v.array(
          v.strictObject({
            date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'A UTC date when the stats were captured. Time is the very end of a given day.',
              ),
              v.metadata({ examples: ['2024-01-12T23:59:59.999Z'] }),
            ),
            total: v.pipe(
              v.number(),
              v.description('The number of actual Unleash users on a particular day'),
              v.metadata({ examples: [100] }),
            ),
            active: v.pipe(
              v.number(),
              v.description('The number of active Unleash users on a particular day'),
              v.metadata({ examples: [98] }),
            ),
            inactive: v.pipe(
              v.number(),
              v.description('The number of inactive Unleash users on a particular day'),
              v.metadata({ examples: [2] }),
            ),
          }),
        ),
        v.description('How number of users changed over time'),
      ),
      flagTrends: v.pipe(
        v.array(
          v.strictObject({
            date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'A UTC date when the stats were captured. Time is the very end of a given day.',
              ),
              v.metadata({ examples: ['2024-01-12T23:59:59.999Z'] }),
            ),
            total: v.pipe(
              v.number(),
              v.description('The number of all flags on a particular day'),
              v.metadata({ examples: [100] }),
            ),
            active: v.pipe(
              v.number(),
              v.description('The number of active flags on a particular day'),
              v.metadata({ examples: [98] }),
            ),
            stale: v.pipe(
              v.number(),
              v.description('The number of user marked stale flags on a particular day'),
              v.metadata({ examples: [0] }),
            ),
            potentiallyStale: v.pipe(
              v.number(),
              v.description(
                'The number of time calculated potentially stale flags on a particular day',
              ),
              v.metadata({ examples: [2] }),
            ),
          }),
        ),
        v.description('How number of flags changed over time'),
      ),
      projectFlagTrends: v.pipe(
        v.array(
          v.strictObject({
            week: v.pipe(
              v.string(),
              v.description('Year and week in a given year for which the stats were calculated'),
              v.metadata({ examples: ['2024-40'] }),
            ),
            project: v.pipe(
              v.string(),
              v.description('Project id of the project the flag trends belong to'),
              v.metadata({ examples: ['default'] }),
            ),
            health: v.pipe(
              v.number(),
              v.description('Use `technicalDebt` instead.'),
              v.metadata({ examples: [50], deprecated: true }),
            ),
            technicalDebt: v.optional(
              v.pipe(
                v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
                v.description(
                  "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt) on a scale from 0 to 100",
                ),
                v.metadata({ examples: [20] }),
              ),
            ),
            timeToProduction: v.optional(
              v.pipe(
                v.number(),
                v.description(
                  'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
                ),
                v.metadata({ examples: [10] }),
              ),
            ),
            date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'A UTC date when the stats were captured. Time is the very end of a given day.',
              ),
              v.metadata({ examples: ['2024-01-12T23:59:59.999Z'] }),
            ),
            total: v.pipe(
              v.number(),
              v.description('The number of all flags on a particular day'),
              v.metadata({ examples: [100] }),
            ),
            active: v.pipe(
              v.number(),
              v.description('The number of active flags on a particular day'),
              v.metadata({ examples: [98] }),
            ),
            stale: v.pipe(
              v.number(),
              v.description('The number of user marked stale flags on a particular day'),
              v.metadata({ examples: [0] }),
            ),
            potentiallyStale: v.pipe(
              v.number(),
              v.description(
                'The number of time calculated potentially stale flags on a particular day',
              ),
              v.metadata({ examples: [2] }),
            ),
            users: v.optional(
              v.pipe(
                v.number(),
                v.description('The number of users who have access to the project'),
                v.metadata({ examples: [30] }),
              ),
            ),
          }),
        ),
        v.description('How number of flags per project changed over time'),
      ),
      metricsSummaryTrends: v.pipe(
        v.array(
          v.strictObject({
            week: v.pipe(
              v.string(),
              v.description(
                'Year and week in a given year for which the metrics summary was calculated',
              ),
              v.metadata({ examples: ['2024-01'] }),
            ),
            date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'A UTC date when metrics summary was captured. Time is the very end of a given day.',
              ),
              v.metadata({ examples: ['2024-01-12T23:59:59.999Z'] }),
            ),
            project: v.pipe(
              v.string(),
              v.description('Project id of the project the impressions summary belong to'),
              v.metadata({ examples: ['default'] }),
            ),
            totalRequests: v.pipe(
              v.number(),
              v.description('Total number of times all project flags were requested '),
              v.metadata({ examples: [50] }),
            ),
            totalYes: v.pipe(
              v.number(),
              v.description(
                'Total number of times all project flags were exposed across all environments',
              ),
              v.metadata({ examples: [50] }),
            ),
            totalNo: v.pipe(
              v.number(),
              v.description(
                'Total number of times all project flags were not exposed across all environments',
              ),
              v.metadata({ examples: [50] }),
            ),
            totalApps: v.pipe(
              v.number(),
              v.description('Total number of applications the impression data belong to'),
              v.metadata({ examples: [50] }),
            ),
            totalFlags: v.pipe(
              v.number(),
              v.description('Total number of flags the impression data belong to'),
              v.metadata({ examples: [50] }),
            ),
            totalEnvironments: v.pipe(
              v.number(),
              v.description('Total number of environments the impression data belong to'),
              v.metadata({ examples: [50] }),
            ),
          }),
        ),
        v.description('How metrics data per project changed over time'),
      ),
      environmentTypeTrends: v.pipe(
        v.array(
          v.strictObject({
            date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'A UTC date when the stats were captured. Time is the very end of a given day.',
              ),
              v.metadata({ examples: ['2024-01-12T23:59:59.999Z'] }),
            ),
            week: v.pipe(
              v.string(),
              v.description('Year and week in a given year for which the stats were calculated'),
              v.metadata({ examples: ['2024-01'] }),
            ),
            environmentType: v.pipe(
              v.string(),
              v.description('Environment type the data belongs too'),
              v.metadata({ examples: ['production'] }),
            ),
            totalUpdates: v.pipe(
              v.number(),
              v.description(
                'Total number of times configuration has been updated in the environment type ',
              ),
              v.metadata({ examples: [50] }),
            ),
          }),
        ),
        v.description('How updates per environment type changed over time'),
      ),
      lifecycleTrends: v.pipe(
        v.array(
          v.strictObject({
            week: v.pipe(
              v.string(),
              v.description('Year and week in a given year for which the stats were calculated'),
              v.metadata({ examples: ['2024-15'] }),
            ),
            date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'A UTC date when the stats were captured. Time is the very end of a given week.',
              ),
              v.metadata({ examples: ['2024-04-12T23:59:59.999Z'] }),
            ),
            newProductionFlags: v.pipe(
              v.number(),
              v.description('Number of flags that entered production during this week'),
              v.metadata({ examples: [5] }),
            ),
            project: v.pipe(
              v.string(),
              v.description('Project id that the flags belong to'),
              v.metadata({ examples: ['default'] }),
            ),
          }),
        ),
        v.description('Weekly count of new flags entering production'),
      ),
      creationArchiveTrends: v.pipe(
        v.array(
          v.strictObject({
            week: v.pipe(
              v.string(),
              v.description('Year and week in a given year for which the stats were calculated'),
              v.metadata({ examples: ['2024-15'] }),
            ),
            date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description(
                'A UTC date when the stats were captured. Time is the very end of a given week.',
              ),
              v.metadata({ examples: ['2024-04-12T23:59:59.999Z'] }),
            ),
            project: v.pipe(
              v.string(),
              v.description('Project id that the flags belong to'),
              v.metadata({ examples: ['default'] }),
            ),
            createdFlags: v.pipe(
              v.record(v.string(), v.pipe(v.number(), v.minValue(0))),
              v.description('Count of newly created flags by flag type'),
              v.metadata({ examples: [{ experiment: 5, release: 2, operational: 1 }] }),
            ),
            archivedFlags: v.pipe(
              v.pipe(v.number(), v.minValue(0)),
              v.description('Total count of archived flags during this week'),
              v.metadata({ examples: [3] }),
            ),
          }),
        ),
        v.description('Weekly count of created vs archived flags by project and flag type'),
      ),
    }),
    v.description(
      "A summary of this Unleash instance's usage statistics, including user and flag counts, and trends over time.",
    ),
  ),
  v.metadata({ ref: 'instanceInsightsSchema' }),
)

export type InstanceInsightsSchema = v.InferOutput<typeof InstanceInsightsSchemaSchema>

export const LifecycleTrendsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      lifecycleTrends: v.pipe(
        v.strictObject({
          develop: v.strictObject({
            totalFlags: v.pipe(v.number(), v.metadata({ examples: [35] })),
            medianDaysInCurrentStage: v.pipe(v.number(), v.metadata({ examples: [28] })),
            medianDaysHistorically: v.pipe(v.number(), v.metadata({ examples: [25] })),
            categories: v.strictObject({
              experimental: v.strictObject({
                flagsOlderThanWeek: v.pipe(v.number(), v.metadata({ examples: [15] })),
                newFlagsThisWeek: v.pipe(v.number(), v.metadata({ examples: [13] })),
              }),
              release: v.strictObject({
                flagsOlderThanWeek: v.pipe(v.number(), v.metadata({ examples: [13] })),
                newFlagsThisWeek: v.pipe(v.number(), v.metadata({ examples: [0] })),
              }),
              permanent: v.strictObject({
                flagsOlderThanWeek: v.pipe(v.number(), v.metadata({ examples: [7] })),
                newFlagsThisWeek: v.pipe(v.number(), v.metadata({ examples: [0] })),
              }),
            }),
          }),
          production: v.strictObject({
            totalFlags: v.pipe(v.number(), v.metadata({ examples: [10] })),
            medianDaysInCurrentStage: v.pipe(v.number(), v.metadata({ examples: [14] })),
            medianDaysHistorically: v.pipe(v.number(), v.metadata({ examples: [12] })),
            categories: v.strictObject({
              experimental: v.strictObject({
                flagsOlderThanWeek: v.pipe(v.number(), v.metadata({ examples: [2] })),
                newFlagsThisWeek: v.pipe(v.number(), v.metadata({ examples: [5] })),
              }),
              release: v.strictObject({
                flagsOlderThanWeek: v.pipe(v.number(), v.metadata({ examples: [2] })),
                newFlagsThisWeek: v.pipe(v.number(), v.metadata({ examples: [1] })),
              }),
              permanent: v.strictObject({
                flagsOlderThanWeek: v.pipe(v.number(), v.metadata({ examples: [3] })),
                newFlagsThisWeek: v.pipe(v.number(), v.metadata({ examples: [0] })),
              }),
            }),
          }),
          cleanup: v.strictObject({
            totalFlags: v.pipe(v.number(), v.metadata({ examples: [5] })),
            medianDaysInCurrentStage: v.pipe(v.number(), v.metadata({ examples: [16] })),
            medianDaysHistorically: v.pipe(v.number(), v.metadata({ examples: [18] })),
            categories: v.strictObject({
              experimental: v.strictObject({
                flagsOlderThanWeek: v.pipe(v.number(), v.metadata({ examples: [0] })),
                newFlagsThisWeek: v.pipe(v.number(), v.metadata({ examples: [3] })),
              }),
              release: v.strictObject({
                flagsOlderThanWeek: v.pipe(v.number(), v.metadata({ examples: [0] })),
                newFlagsThisWeek: v.pipe(v.number(), v.metadata({ examples: [1] })),
              }),
              permanent: v.strictObject({
                flagsOlderThanWeek: v.pipe(v.number(), v.metadata({ examples: [1] })),
                newFlagsThisWeek: v.pipe(v.number(), v.metadata({ examples: [0] })),
              }),
            }),
          }),
        }),
        v.description('Aggregated view of feature flag lifecycle across environments'),
      ),
    }),
    v.description('Aggregated view of feature flag lifecycle trends across environments'),
  ),
  v.metadata({ ref: 'lifecycleTrendsSchema' }),
)

export type LifecycleTrendsSchema = v.InferOutput<typeof LifecycleTrendsSchemaSchema>

export const SignalEndpointSignalSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
          ),
          v.metadata({ examples: [7] }),
        ),
      ),
      payload: v.optional(
        v.pipe(
          v.object({}),
          v.description('The payload of the signal.'),
          v.metadata({ examples: [{ cpu: 92, memory: 85 }] }),
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time of when the signal was created.'),
        v.metadata({ examples: ['2023-12-27T13:37:00+01:00'] }),
      ),
      source: v.pipe(
        v.literal('signal-endpoint'),
        v.description(
          'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
        ),
        v.metadata({ examples: ['signal-endpoint'] }),
      ),
      sourceId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
        ),
        v.metadata({ examples: [1337] }),
      ),
      tokenName: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The name of the token used to register this signal.'),
          v.metadata({ examples: ['signal-endpoint-token'] }),
        ),
      ),
    }),
    v.description('An object describing a signal originated from a signal endpoint.'),
  ),
  v.metadata({ ref: 'signalEndpointSignalSchema' }),
)

export type SignalEndpointSignalSchema = v.InferOutput<typeof SignalEndpointSignalSchemaSchema>

export const SignalEndpointSignalsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      signalEndpointSignals: v.pipe(
        v.array(SignalEndpointSignalSchemaSchema),
        v.description('A list of signals originated from a signals endpoint.'),
      ),
    }),
    v.description('A response model with a list of signals originated from a signals endpoint.'),
  ),
  v.metadata({ ref: 'signalEndpointSignalsSchema' }),
)

export type SignalEndpointSignalsSchema = v.InferOutput<typeof SignalEndpointSignalsSchemaSchema>

export const ActionEventSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The id of the action set'),
        v.metadata({ examples: [1] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time of when the action was created.'),
        v.metadata({ examples: ['2023-12-27T13:37:00+01:00'] }),
      ),
      createdByUserId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of user that created this action set'),
        v.metadata({ examples: [1] }),
      ),
      action: v.pipe(
        v.string(),
        v.description('The name of the action to execute'),
        v.metadata({ examples: ['disable-feature'] }),
      ),
      sortOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The order in which the action should be executed'),
        v.metadata({ examples: [1] }),
      ),
      executionParams: v.pipe(
        v.optional(v.any(), {}),
        v.description('A map of parameters to pass to the action'),
        v.metadata({ examples: [{ featureName: 'my-feature' }] }),
      ),
      state: v.pipe(
        v.picklist(['not started', 'started', 'success', 'failed']),
        v.description(
          'The state of the action. Can be one of `not started`, `started`, `success`, or `failed`.',
        ),
      ),
      details: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The details of the action event, if any.')),
      ),
    }),
    v.description('An object describing an action event.'),
  ),
  v.metadata({ ref: 'actionEventSchema' }),
)

export type ActionEventSchema = v.InferOutput<typeof ActionEventSchemaSchema>

export const ActionSetEventSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          "The action set event's ID. Action set event IDs are incrementing integers. In other words, a more recently created action set event will always have a higher ID than an older one.",
        ),
        v.metadata({ examples: [7] }),
      ),
      actionSetId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the action set that the action set event belongs to.'),
        v.metadata({ examples: [42] }),
      ),
      signalId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the signal that triggered this action set event.'),
        v.metadata({ examples: [1337] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time of when the action set event was created. In other words, the date and time of when the action set started executing.',
        ),
        v.metadata({ examples: ['2023-12-27T13:37:00+01:00'] }),
      ),
      state: v.pipe(
        v.picklist(['started', 'success', 'failed']),
        v.description(
          'The state of the action set event. Can be one of `started`, `success`, or `failed`.',
        ),
        v.metadata({ examples: ['started'] }),
      ),
      signal: v.pipe(
        SignalSchemaSchema,
        v.description('The signal that triggered this action set event.'),
      ),
      actionSet: v.pipe(
        v.strictObject({
          id: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('The ID of the action set.'),
            v.metadata({ examples: [1] }),
          ),
          project: v.pipe(
            v.string(),
            v.description('The project that this action set belongs to.'),
            v.metadata({ examples: ['default'] }),
          ),
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time of when the action set was created.'),
            v.metadata({ examples: ['2023-12-27T13:37:00+01:00'] }),
          ),
          createdByUserId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ID of the user that created this action set.'),
            v.metadata({ examples: [1] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the action set'),
            v.metadata({ examples: ['Disable new features'] }),
          ),
          description: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('The description of the action set'),
              v.metadata({
                examples: ['Disables new features when error rate is above threshold'],
              }),
            ),
          ),
          actorId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('The id of the service account that will execute the action'),
            v.metadata({ examples: [12] }),
          ),
          enabled: v.pipe(
            v.optional(v.boolean(), true),
            v.description('Whether this action set is enabled or not'),
            v.metadata({ examples: [true] }),
          ),
          actions: v.pipe(
            v.array(ActionEventSchemaSchema),
            v.description(
              'The list of actions executed in sequential order when the action set was triggered, decorated with the individual action states.',
            ),
          ),
          match: v.pipe(
            v.strictObject({
              source: v.pipe(
                v.literal('signal-endpoint'),
                v.description('Match the source of the signal'),
                v.metadata({ examples: ['signal-endpoint'] }),
              ),
              sourceId: v.pipe(
                v.number(),
                v.description('Match the source id of the signal'),
                v.metadata({ examples: [123] }),
              ),
              payload: v.pipe(
                v.any(),
                v.description('Match the payload of the signal'),
                v.metadata({ examples: [{ type: 'error-rate-above-threshold' }] }),
              ),
            }),
            v.description(
              'Defines a matching rule for the signal that will trigger the action set',
            ),
          ),
        }),
        v.description(
          'The action set this action set event belongs to, where the individual actions are decorated with the respective action states.',
        ),
      ),
    }),
    v.description('An object describing an action event.'),
  ),
  v.metadata({ ref: 'actionSetEventSchema' }),
)

export type ActionSetEventSchema = v.InferOutput<typeof ActionSetEventSchemaSchema>

export const ActionSetEventsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      actionSetEvents: v.pipe(
        v.array(ActionSetEventSchemaSchema),
        v.description('A list of action set events.'),
      ),
    }),
    v.description('A response model with a list of action set events.'),
  ),
  v.metadata({ ref: 'actionSetEventsSchema' }),
)

export type ActionSetEventsSchema = v.InferOutput<typeof ActionSetEventsSchemaSchema>

export const ActionDefinitionParameterSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.picklist(['project', 'environment', 'featureName', 'tag']),
        v.description('The name of the parameter.'),
        v.metadata({ examples: ['project'] }),
      ),
      label: v.pipe(
        v.string(),
        v.description('The label of the parameter.'),
        v.metadata({ examples: ['Param name'] }),
      ),
      type: v.pipe(
        v.picklist(['select', 'hidden']),
        v.description('The parameter type.'),
        v.metadata({ examples: ['select'] }),
      ),
      optional: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether the parameter is optional.'),
        v.metadata({ examples: [true] }),
      ),
      options: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['default'] }))),
          v.description('Lists of options to be used for the parameter.'),
        ),
      ),
    }),
    v.description('Defines a parameter for an action.'),
  ),
  v.metadata({ ref: 'actionDefinitionParameterSchema' }),
)

export type ActionDefinitionParameterSchema = v.InferOutput<
  typeof ActionDefinitionParameterSchemaSchema
>

export const ActionDefinitionSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      label: v.pipe(
        v.string(),
        v.description('The label of the action.'),
        v.metadata({ examples: ['Enable a feature'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('A description for the action.'),
        v.metadata({ examples: ['Enable a feature flag in a specific environment.'] }),
      ),
      category: v.pipe(
        v.string(),
        v.description('The category of the action.'),
        v.metadata({ examples: ['Feature flags'] }),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description('The permissions required to perform the action.'),
        v.metadata({ examples: [['UPDATE_FEATURE']] }),
      ),
      parameters: v.pipe(
        v.array(ActionDefinitionParameterSchemaSchema),
        v.description('The parameters required to perform the action.'),
      ),
    }),
    v.description('Configuration of a single action and its parameters.'),
  ),
  v.metadata({ ref: 'actionDefinitionSchema' }),
)

export type ActionDefinitionSchema = v.InferOutput<typeof ActionDefinitionSchemaSchema>

export const ActionDefinitionsConfigSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        TOGGLE_FEATURE_ON: ActionDefinitionSchemaSchema,
        TOGGLE_FEATURE_OFF: ActionDefinitionSchemaSchema,
        TOGGLE_FEATURES_ON_BY_TAG: ActionDefinitionSchemaSchema,
        TOGGLE_FEATURES_OFF_BY_TAG: ActionDefinitionSchemaSchema,
      }),
    ),
    v.description('Configuration of different actions and their parameters.'),
  ),
  v.metadata({ ref: 'actionDefinitionsConfigSchema' }),
)

export type ActionDefinitionsConfigSchema = v.InferOutput<
  typeof ActionDefinitionsConfigSchemaSchema
>

export const ToggleFeatureActionSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      project: v.pipe(v.string(), v.description('The project where the feature is located')),
      environment: v.pipe(v.string(), v.description('The environment we want to target')),
      featureName: v.pipe(v.string(), v.description('The name of the feature we want to target')),
    }),
    v.description('Input data required for the action'),
  ),
  v.metadata({ ref: 'toggleFeatureActionSchema' }),
)

export type ToggleFeatureActionSchema = v.InferOutput<typeof ToggleFeatureActionSchemaSchema>

export const ToggleFeaturesByTagActionSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      project: v.pipe(
        v.string(),
        v.description('The project where the feature is located'),
        v.metadata({ examples: ['default'] }),
      ),
      environment: v.pipe(
        v.string(),
        v.description('The environment we want to target'),
        v.metadata({ examples: ['development'] }),
      ),
      tag: v.pipe(
        v.string(),
        v.description(
          'The tag we want to target, in the following format: `[TAG_TYPE]:[TAG_VALUE]`',
        ),
        v.metadata({ examples: ['simple:tag'] }),
      ),
    }),
    v.description('Input data required for the action'),
  ),
  v.metadata({ ref: 'toggleFeaturesByTagActionSchema' }),
)

export type ToggleFeaturesByTagActionSchema = v.InferOutput<
  typeof ToggleFeaturesByTagActionSchemaSchema
>

export const TrafficUsageApiDataSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      days: v.pipe(
        v.array(
          v.object({
            day: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The day of the period for which the usage is recorded'),
              v.metadata({ examples: ['2023-04-19T00:00:00.000Z'] }),
            ),
            trafficTypes: v.pipe(
              v.array(
                v.object({
                  group: v.pipe(
                    v.string(),
                    v.description('The traffic group'),
                    v.metadata({ examples: ['successful-requests'] }),
                  ),
                  count: v.pipe(
                    v.number(),
                    v.description('The number of requests'),
                    v.metadata({ examples: [100] }),
                  ),
                }),
              ),
              v.description('Contains the recorded data usage for each type of traffic group'),
            ),
          }),
        ),
        v.description(
          'An array containing each day in the selected period that has data usage recorded',
        ),
      ),
      apiPath: v.pipe(
        v.string(),
        v.description('The path of the API that the recorded data usage is for'),
        v.metadata({ examples: ['/api/client/features'] }),
      ),
    }),
    v.description(
      'Contains the recorded data usage for each API path, segmented by day and type of traffic',
    ),
  ),
  v.metadata({ ref: 'trafficUsageApiDataSchema' }),
)

export type TrafficUsageApiDataSchema = v.InferOutput<typeof TrafficUsageApiDataSchemaSchema>

export const TrafficUsageApiMonthlyDataSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      months: v.pipe(
        v.array(
          v.strictObject({
            month: v.pipe(
              v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}$/)),
              v.description('The month this data usage is recorded for'),
              v.metadata({ examples: ['2023-04'] }),
            ),
            trafficTypes: v.pipe(
              v.array(
                v.strictObject({
                  group: v.pipe(
                    v.string(),
                    v.description('The traffic group'),
                    v.metadata({ examples: ['successful-requests'] }),
                  ),
                  count: v.pipe(
                    v.number(),
                    v.description('The number of requests'),
                    v.metadata({ examples: [100] }),
                  ),
                }),
              ),
              v.description('Contains the recorded data usage for each type of traffic group'),
            ),
          }),
        ),
        v.description(
          'An array containing each month in the selected range that has data usage recorded',
        ),
      ),
      apiPath: v.pipe(
        v.string(),
        v.description('The path of the API that the recorded data usage is for'),
        v.metadata({ examples: ['/api/client/features'] }),
      ),
    }),
    v.description(
      'Contains the recorded data usage for each API path, segmented by month and type of traffic',
    ),
  ),
  v.metadata({ ref: 'trafficUsageApiMonthlyDataSchema' }),
)

export type TrafficUsageApiMonthlyDataSchema = v.InferOutput<
  typeof TrafficUsageApiMonthlyDataSchemaSchema
>

export const TrafficUsageDataSegmentedCombinedSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      grouping: v.pipe(
        v.picklist(['monthly', 'daily']),
        v.description('Whether the data is aggregated by month or by day.'),
        v.metadata({ examples: ['monthly'] }),
      ),
      dateRange: v.pipe(
        v.strictObject({
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The start of the dateRange'),
            v.metadata({ examples: ['2023-04-01'] }),
          ),
          to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The end of the dateRange'),
            v.metadata({ examples: ['2023-04-30'] }),
          ),
        }),
        v.description(
          'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
        ),
      ),
      apiData: v.pipe(
        v.array(
          v.strictObject({
            apiPath: v.pipe(
              v.string(),
              v.description('The API path'),
              v.metadata({ examples: ['/api/client'] }),
            ),
            dataPoints: v.pipe(
              v.array(
                v.strictObject({
                  period: v.pipe(
                    v.pipe(v.string(), v.regex(/^\d{4}-\d{2}(-\d{2})?$/)),
                    v.description(
                      'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
                    ),
                    v.metadata({ examples: ['2023-04-01'] }),
                  ),
                  trafficTypes: v.pipe(
                    v.array(
                      v.strictObject({
                        group: v.pipe(
                          v.string(),
                          v.description('The type of traffic'),
                          v.metadata({ examples: ['successful-requests'] }),
                        ),
                        count: v.pipe(
                          v.pipe(v.number(), v.integer(), v.minValue(0)),
                          v.description('The number of requests'),
                          v.metadata({ examples: [42] }),
                        ),
                      }),
                    ),
                    v.description('The recorded traffic types for the data point'),
                  ),
                }),
              ),
              v.description('The recorded data points for the API path'),
            ),
          }),
        ),
        v.description('Contains the recorded daily/monthly data usage for each API path'),
      ),
    }),
    v.description(
      'Contains the recorded data usage for each API path, segmented by day/month and type of traffic',
    ),
  ),
  v.metadata({ ref: 'trafficUsageDataSegmentedCombinedSchema' }),
)

export type TrafficUsageDataSegmentedCombinedSchema = v.InferOutput<
  typeof TrafficUsageDataSegmentedCombinedSchemaSchema
>

export const MeteredConnectionsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      grouping: v.pipe(
        v.picklist(['monthly', 'daily']),
        v.description('Whether the data is aggregated by month or by day.'),
        v.metadata({ examples: ['monthly'] }),
      ),
      dateRange: v.pipe(
        v.strictObject({
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The start of the dateRange'),
            v.metadata({ examples: ['2023-04-01'] }),
          ),
          to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The end of the dateRange'),
            v.metadata({ examples: ['2023-04-30'] }),
          ),
        }),
        v.description(
          'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
        ),
      ),
      apiData: v.pipe(
        v.array(
          v.strictObject({
            meteredGroup: v.pipe(
              v.string(),
              v.description(
                'The metered group representing charging unit in the organization using Unleash',
              ),
              v.metadata({ examples: ['default'] }),
            ),
            dataPoints: v.pipe(
              v.array(
                v.strictObject({
                  period: v.pipe(
                    v.pipe(v.string(), v.regex(/^\d{4}-\d{2}(-\d{2})?$/)),
                    v.description(
                      'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
                    ),
                    v.metadata({ examples: ['2023-04-01'] }),
                  ),
                  connections: v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description(
                      'Number of connections. 1 connection = 7200 backend SDK requests per day',
                    ),
                    v.metadata({ examples: [10.5] }),
                  ),
                }),
              ),
              v.description('The recorded data points for the metered group'),
            ),
          }),
        ),
        v.description('Contains the recorded daily/monthly connections for each metered group'),
      ),
    }),
    v.description('Contains the recorded metered groups connections segmented by day/month'),
  ),
  v.metadata({ ref: 'meteredConnectionsSchema' }),
)

export type MeteredConnectionsSchema = v.InferOutput<typeof MeteredConnectionsSchemaSchema>

export const MeteredRequestsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      grouping: v.pipe(
        v.picklist(['monthly', 'daily']),
        v.description('Whether the data is aggregated by month or by day.'),
        v.metadata({ examples: ['monthly'] }),
      ),
      dateRange: v.pipe(
        v.strictObject({
          from: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The start of the dateRange'),
            v.metadata({ examples: ['2023-04-01'] }),
          ),
          to: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The end of the dateRange'),
            v.metadata({ examples: ['2023-04-30'] }),
          ),
        }),
        v.description(
          'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
        ),
      ),
      apiData: v.pipe(
        v.array(
          v.strictObject({
            meteredGroup: v.pipe(
              v.string(),
              v.description(
                'The metered group representing charging unit in the organization using Unleash',
              ),
              v.metadata({ examples: ['default'] }),
            ),
            dataPoints: v.pipe(
              v.array(
                v.strictObject({
                  period: v.pipe(
                    v.pipe(v.string(), v.regex(/^\d{4}-\d{2}(-\d{2})?$/)),
                    v.description(
                      'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
                    ),
                    v.metadata({ examples: ['2023-04-01'] }),
                  ),
                  requests: v.pipe(
                    v.pipe(v.number(), v.minValue(0)),
                    v.description('Number of requests'),
                    v.metadata({ examples: [1200] }),
                  ),
                }),
              ),
              v.description('The recorded data points for the metered group'),
            ),
          }),
        ),
        v.description('Contains the recorded daily/monthly requests for each metered group'),
      ),
    }),
    v.description('Contains the recorded metered groups requests segmented by day/month'),
  ),
  v.metadata({ ref: 'meteredRequestsSchema' }),
)

export type MeteredRequestsSchema = v.InferOutput<typeof MeteredRequestsSchemaSchema>

export const ScimSettingsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether SCIM provisioning is currently enabled.'),
        v.metadata({ examples: [true] }),
      ),
      hasToken: v.pipe(
        v.boolean(),
        v.description('Whether a SCIM provisioning API token is currently set.'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description('An object describing settings for SCIM provisioning.'),
  ),
  v.metadata({ ref: 'scimSettingsSchema' }),
)

export type ScimSettingsSchema = v.InferOutput<typeof ScimSettingsSchemaSchema>

export const SetScimSettingsSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether SCIM provisioning is currently enabled.'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.description('An object describing settings for SCIM provisioning.'),
  ),
  v.metadata({ ref: 'setScimSettingsSchema' }),
)

export type SetScimSettingsSchema = v.InferOutput<typeof SetScimSettingsSchemaSchema>

export const RemoteMcpSettingsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether the remote MCP server is currently enabled.'),
      ),
      feedbackOptIn: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Experimental: Whether the instance has opted in to sharing remote MCP usage feedback with Unleash. If not set, it defaults to `true` (opted in).',
          ),
        ),
      ),
    }),
    v.description('An object describing the remote MCP server settings.'),
  ),
  v.metadata({ ref: 'remoteMcpSettingsSchema' }),
)

export type RemoteMcpSettingsSchema = v.InferOutput<typeof RemoteMcpSettingsSchemaSchema>

export const UpsertPayloadSchemaSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      schema: v.pipe(
        v.record(v.string(), v.any()),
        v.description('A JSON Schema document, draft 2020-12.'),
        v.metadata({
          examples: [
            { type: 'object', properties: { model: { type: 'string' } }, required: ['model'] },
          ],
        }),
      ),
    }),
    v.description('The schema that the variant payloads of a feature flag have to match.'),
  ),
  v.metadata({ ref: 'upsertPayloadSchemaSchema' }),
)

export type UpsertPayloadSchemaSchema = v.InferOutput<typeof UpsertPayloadSchemaSchemaSchema>

export const ValidateVariantPayloadsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      payloads: v.pipe(
        v.pipe(
          v.array(
            v.strictObject({
              variantName: v.pipe(
                v.string(),
                v.description('The name of the variant the payload belongs to.'),
                v.metadata({ examples: ['blue'] }),
              ),
              value: v.pipe(
                v.string(),
                v.description('The json payload of the variant, as text.'),
                v.metadata({ examples: ['{"model":"gpt-5"}'] }),
              ),
            }),
          ),
          v.maxLength(100),
        ),
        v.description('The json variant payloads to validate, at most 100 per request.'),
      ),
    }),
    v.description('The json variant payloads you are about to save to a feature flag.'),
  ),
  v.metadata({ ref: 'validateVariantPayloadsSchema' }),
)

export type ValidateVariantPayloadsSchema = v.InferOutput<
  typeof ValidateVariantPayloadsSchemaSchema
>

export const VariantPayloadsValidationSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      nonMatchingPayloads: v.pipe(
        v.array(
          v.strictObject({
            variantName: v.pipe(v.string(), v.metadata({ examples: ['blue'] })),
            value: v.pipe(
              v.string(),
              v.description('The payload as it was sent.'),
              v.metadata({ examples: ['{"color":1}'] }),
            ),
            error: v.pipe(
              v.string(),
              v.description(
                'Why the payload is not accepted: it is not valid JSON, or it does not match the schema.',
              ),
              v.metadata({ examples: ['data/color must be string'] }),
            ),
          }),
        ),
        v.description(
          'Every payload that is not accepted, with the reason. Empty when all payloads are accepted.',
        ),
      ),
    }),
    v.description(
      'The result of validating json variant payloads you are about to save against the payload schema of a feature flag.',
    ),
  ),
  v.metadata({ ref: 'variantPayloadsValidationSchema' }),
)

export type VariantPayloadsValidationSchema = v.InferOutput<
  typeof VariantPayloadsValidationSchemaSchema
>

export const PayloadSchemaValidationSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      nonMatchingPayloads: v.pipe(
        v.array(
          v.strictObject({
            source: v.pipe(
              v.strictObject({
                kind: v.picklist(['strategy', 'changeRequest', 'releasePlan']),
                id: v.pipe(
                  v.string(),
                  v.description(
                    'The strategy id, the change request id, or the milestone strategy id, depending on the kind.',
                  ),
                  v.metadata({ examples: ['01JYJ7V6A6WJ2XM3Z7Q5S1K9RT'] }),
                ),
              }),
              v.description(
                'Where the payload is stored: a strategy of the flag, a pending change request, or a milestone strategy of a release plan on the flag.',
              ),
            ),
            variantName: v.pipe(v.string(), v.metadata({ examples: ['blue'] })),
            value: v.pipe(
              v.string(),
              v.description('The stored json payload.'),
              v.metadata({ examples: ['{"color":1}'] }),
            ),
            error: v.pipe(
              v.string(),
              v.description('Why the payload does not match the schema.'),
              v.metadata({ examples: ['data/color must be string'] }),
            ),
          }),
        ),
        v.description(
          'Every stored json variant payload that does not match the schema, with the reason and where the payload is stored. Empty when the schema can be saved.',
        ),
      ),
    }),
    v.description(
      'The result of validating a payload schema you are about to set against the stored json variant payloads of a feature flag.',
    ),
  ),
  v.metadata({ ref: 'payloadSchemaValidationSchema' }),
)

export type PayloadSchemaValidationSchema = v.InferOutput<
  typeof PayloadSchemaValidationSchemaSchema
>

type InferredPayloadSchemaPropertySchemaType = {
  type?:
    | (
        | 'boolean'
        | 'integer'
        | 'number'
        | 'string'
        | 'object'
        | 'array'
        | ('boolean' | 'integer' | 'number' | 'string' | 'object' | 'array' | 'null')[]
      )
    | undefined
  properties?: { [key: string]: InferredPayloadSchemaPropertySchemaType } | undefined
  required?: string[] | undefined
  items?: InferredPayloadSchemaPropertySchemaType | undefined
  format?: 'date-time' | 'uuid' | 'email' | 'uri' | undefined
  enum?: (string | null)[] | undefined
  default?: (string | number | boolean) | undefined
}

export const InferredPayloadSchemaPropertySchemaSchema: v.GenericSchema<InferredPayloadSchemaPropertySchemaType> =
  v.pipe(
    v.pipe(
      v.partial(
        v.strictObject({
          type: v.pipe(
            v.union([
              v.picklist(['boolean', 'integer', 'number', 'string', 'object', 'array']),
              v.pipe(
                v.array(
                  v.picklist(['boolean', 'integer', 'number', 'string', 'object', 'array', 'null']),
                ),
                v.length(2),
              ),
            ]),
            v.description(
              'The JSON type of the value. A pair of a type and `null` when some payloads have `null` there.',
            ),
            v.metadata({ examples: [['string', 'null']] }),
          ),
          properties: v.pipe(
            v.record(
              v.string(),
              v.lazy(() => InferredPayloadSchemaPropertySchemaSchema),
            ),
            v.description('The schemas of the properties of an object value, by property name.'),
          ),
          required: v.pipe(
            v.array(v.string()),
            v.description(
              'The properties of an object value that every stored payload has with a non-null value.',
            ),
            v.metadata({ examples: [['color']] }),
          ),
          items: v.pipe(
            v.lazy(() => InferredPayloadSchemaPropertySchemaSchema),
            v.description('The schema of the items of an array value.'),
          ),
          format: v.pipe(
            v.picklist(['date-time', 'uuid', 'email', 'uri']),
            v.description(
              'The format of a string value. Present when every stored string value there has it.',
            ),
            v.metadata({ examples: ['date-time'] }),
          ),
          enum: v.pipe(
            v.array(v.nullable(v.string())),
            v.description(
              'The values a string value is limited to. Present when the stored payloads repeat a few short values there. Includes `null` when the value is nullable.',
            ),
            v.metadata({ examples: [['eu', 'us']] }),
          ),
          default: v.pipe(
            v.union([v.string(), v.number(), v.boolean()]),
            v.description(
              'The value every stored payload has there. Present only on values the payload is required to have.',
            ),
            v.metadata({ examples: ['blue'] }),
          ),
        }),
      ),
      v.description(
        'A JSON Schema, draft 2020-12, inferred for one value in the json variant payloads stored for a feature flag. Empty when the stored payloads hold values of different types there, so any value matches.',
      ),
    ),
    v.metadata({ ref: 'inferredPayloadSchemaPropertySchema' }),
  )

export type InferredPayloadSchemaPropertySchema = v.InferOutput<
  typeof InferredPayloadSchemaPropertySchemaSchema
>

export const InferredPayloadSchemaSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      schema: v.pipe(
        v.strictObject({
          type: v.optional(
            v.pipe(
              v.picklist(['object', 'array']),
              v.description(
                'The JSON type of the payloads. Absent when the flag has no stored json variant payloads, or some are objects and others are arrays, so any of them matches.',
              ),
            ),
          ),
          properties: v.optional(
            v.pipe(
              v.record(v.string(), InferredPayloadSchemaPropertySchemaSchema),
              v.description(
                'The schemas of the properties of object payloads, by property name. Absent when the flag has no stored json object payloads.',
              ),
            ),
          ),
          required: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'The properties that every stored object payload has with a non-null value. Absent when the flag has no stored json object payloads.',
              ),
              v.metadata({ examples: [['color']] }),
            ),
          ),
          items: v.optional(
            v.pipe(
              InferredPayloadSchemaPropertySchemaSchema,
              v.description(
                'The schema of the items of array payloads. Absent when the stored items are of different types, or there are none, so any item matches.',
              ),
            ),
          ),
          examples: v.pipe(
            v.array(v.union([v.any(), v.array(v.any())])),
            v.description('Every distinct stored json variant payload.'),
            v.metadata({ examples: [[{ color: 'blue' }, { color: 'red' }]] }),
          ),
        }),
        v.description(
          'A JSON Schema document, draft 2020-12, that every stored json variant payload matches.',
        ),
        v.metadata({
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
      ),
    }),
    v.description(
      'A payload schema inferred from the json variant payloads stored for a feature flag.',
    ),
  ),
  v.metadata({ ref: 'inferredPayloadSchemaSchema' }),
)

export type InferredPayloadSchemaSchema = v.InferOutput<typeof InferredPayloadSchemaSchemaSchema>

export const ScimTokenSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      token: v.pipe(
        v.string(),
        v.description(
          'The token used for SCIM API authentication. Can be revoked at a later stage by generating a new one.',
        ),
        v.metadata({ examples: ['xyzrandomstring'] }),
      ),
    }),
    v.description('An object describing a SCIM provisioning API token.'),
  ),
  v.metadata({ ref: 'scimTokenSchema' }),
)

export type ScimTokenSchema = v.InferOutput<typeof ScimTokenSchemaSchema>

export const ChangeRequestPlaygroundRequestSchemaSchema = v.pipe(
  v.pipe(
    v.object({ context: SdkContextSchemaSchema }),
    v.description(
      'Data for the playground API to evaluate flags with change request applied in preview mode',
    ),
  ),
  v.metadata({ ref: 'changeRequestPlaygroundRequestSchema' }),
)

export type ChangeRequestPlaygroundRequestSchema = v.InferOutput<
  typeof ChangeRequestPlaygroundRequestSchemaSchema
>

export const SamlSettingsResponseSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enabled: v.pipe(
          v.literal(true),
          v.description('Whether to enable or disable SAML 2.0 for this instance'),
          v.metadata({ examples: [true] }),
        ),
        entityId: v.pipe(
          v.string(),
          v.description('The SAML 2.0 entity ID'),
          v.metadata({ examples: ['http://localhost:8080/auth/realms/master'] }),
        ),
        signOnUrl: v.pipe(
          v.string(),
          v.description('Which URL to use for Single Sign On'),
          v.metadata({ examples: ['http://localhost:8080/auth/realms/master/protocol/saml'] }),
        ),
        certificate: v.pipe(
          v.string(),
          v.description('The X509 certificate used to validate requests'),
          v.metadata({
            examples: [
              'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
            ],
          }),
        ),
        signOutUrl: v.pipe(
          v.string(),
          v.description('Which URL to use for Single Sign Out'),
          v.metadata({ examples: ['http://localhost:8080/auth/realms/master/protocol/saml'] }),
        ),
        spCertificate: v.pipe(
          v.string(),
          v.description('Signing certificate for sign out requests'),
          v.metadata({
            examples: [
              'MIIE/zCCBGgCAg4CMA0GCSqGSIb3DQEBBQUAMIGbMQswCQYDVQQGEwJKUDEOMAwG\nA1UECBMFVG9reW8xEDAOBgNVBAcTB0NodW8ta3UxETAPBgNVBAoTCEZyYW5rNERE\nMRgwFgYDVQQLEw9XZWJDZXJ0IFN1cHBvcnQxGDAWBgNVBAMTD0ZyYW5rNEREIFdl\nYiBDQTEjMCEGCSqGSIb3DQEJARYUc3VwcG9ydEBmcmFuazRkZC5jb20wHhcNMTIw\nODIyMDcyNzIyWhcNMTcwODIxMDcyNzIyWjBKMQswCQYDVQQGEwJKUDEOMAwGA1UE\nCAwFVG9reW8xETAPBgNVBAoMCEZyYW5rNEREMRgwFgYDVQQDDA93d3cuZXhhbXBs\nZS5jb20wggNHMIICOQYHKoZIzjgEATCCAiwCggEBAMbmu6uSdZWRxnO5PteARz5I\nnrdM7vJadzJcY9Spf0cAhUDWyINCrUDn8h8QjbMiAxd+E7v5N85TbfvrW+/g7lYa\ne7DB0uX02Rw29yoK+TE/znNTNq6HdPn/H4ll77uJqpkWgQwXgAQ3qDKRv96QaTfr\nfSXYRxG9NvKzUBs9S7Woby7K6Pgh7/EmgeiOHKSX49XD+ihvkFRSFdeL5qV5hzDf\nepfk8Ghl0cyK9jpM/yKlRuUUkP1pSMwUrCrptyRpqqXmam0UfFuFhMT2SJyNTyo2\nSfnyZb78lbYcVLJQLJA+O3l469eOH3Odv/Pq7bvOstBKg96Q7imz5t0honf63EMC\nIQCw7FeY0QQbxWYy+MI8/0m2kiRzIruA8RUPcEs4il1mwwKCAQB4W3QLepQRTWhR\n69Xv+fC5JLEDyngw9KEalKorlg6o4Z9hASMbFMwECjlXZCxKd/NFjUMbtPcrMCoa\n/KuaqRvHLs2bqe94X5VR4lWCv0SgOunKBj58jnVuN/OkkLu4cSZQ/jia/yPkdcMv\nw8ZjF7zjPXGVhh9XC0QU9ipVfrreGaBSN+0zODKY5TyQI84FsZFZNetOTIT0HT2S\nfIDRGYaL/0xMfQx070Z07cdTTuibzJHVr38qjKqEDiwAUyjXVdE+GJ15ZD4d56Ef\n0qgRpzDmuvUjOtv1t8Hr2O2HTABqRMtAKZsLEVPjwnpKpcStixfg0uIPGVIKbej4\nFzHHpO6bA4IBBgACggEBAJNRaaTFe253sOVm/JmUgsO1QB5GI5hOEWLpC8KHxgwn\nnf/GQUaJLrN8TT4hXgJM2CdvdAkY6et1HpT6BUoz1cYTgsE3ToIsbH3SzPJvU7jz\ncPOvY1jQv+xVBrU8Ydw2D8pydbAcw/L6JZnGpFBqeHa1iFAQc0B8ToXEgxnmGAdP\nIOAKAHX0S4m6CrP5fKwYbmzu8WuWO4bRqvX7QJofrs2RaGFESulw0VrMFffJ/guf\nHTvhDaMW7TSCKo1tBZK9SdEbWCQN2stnfnRSyZFQ+v02oyQtLg+3vSuCx4PS9DM9\n/Uh3r9JDDH3GveUMbqw8Dmy6WH9iV3oOJt8aVF8F4CMwDQYJKoZIhvcNAQEFBQAD\ngYEAbxDoJM8vKVfhltpfG3YXmBKnoGb2UpdKpcjmxMt1/yX8lWJaRBwUDeiDqjVC\nJGi9gXO2SDAtXl7GI1cXTs/l7QlmoTmnc6kDwqk3pl6jC72rQH3E/Fpg7hBkSWL9\n3V1dbLU5id63lVD8sUEULyfWFGk3L+Uka5oiSsxwZhdIb/Q=\n',
            ],
          }),
        ),
        autoCreate: v.pipe(
          v.boolean(),
          v.description(
            'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
          ),
          v.metadata({ examples: [true] }),
        ),
        emailDomains: v.pipe(
          v.string(),
          v.description(
            'A comma separated list of email domains that Unleash will auto create user accounts for.',
          ),
          v.metadata({ examples: ['getunleash.io,unleash-hosted.com'] }),
        ),
        defaultRootRole: v.pipe(
          v.picklist(['Viewer', 'Editor', 'Admin']),
          v.description('Assign this root role to auto created users'),
          v.metadata({ examples: ['Editor'] }),
        ),
        defaultRootRoleId: v.pipe(
          v.number(),
          v.description(
            'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
          ),
          v.metadata({ examples: [2] }),
        ),
        enableGroupSyncing: v.pipe(
          v.boolean(),
          v.description(
            'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
          ),
          v.metadata({ examples: [false] }),
        ),
        groupJsonPath: v.pipe(
          v.string(),
          v.description(
            'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
          ),
          v.metadata({ examples: ['groups'] }),
        ),
      }),
    ),
    v.description('Response for SAML settings'),
  ),
  v.metadata({ ref: 'samlSettingsResponseSchema' }),
)

export type SamlSettingsResponseSchema = v.InferOutput<typeof SamlSettingsResponseSchemaSchema>

export const OidcSettingsResponseSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enabled: v.pipe(
          v.literal(true),
          v.description('Whether to enable or disable OpenID Connect for this instance'),
          v.metadata({ examples: [true] }),
        ),
        discoverUrl: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
          ),
          v.metadata({
            examples: ['https://myoidchost.azure.com/.well-known/openid-configuration'],
          }),
        ),
        clientId: v.pipe(
          v.string(),
          v.description('The OIDC client ID of this application.'),
          v.metadata({ examples: ['FB87266D-CDDB-4BCF-BB1F-8392FD0EDC1B'] }),
        ),
        secret: v.pipe(
          v.string(),
          v.description('Shared secret from OpenID server. Used to authenticate login requests'),
          v.metadata({ examples: ['qjcVfeFjEfoYAF3AEsX2IMUWYuUzAbXO'] }),
        ),
        autoCreate: v.pipe(
          v.boolean(),
          v.description('Auto create users based on email addresses from login tokens'),
        ),
        enableSingleSignOut: v.pipe(
          v.boolean(),
          v.description(
            'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
          ),
        ),
        defaultRootRole: v.pipe(
          v.picklist(['Viewer', 'Editor', 'Admin']),
          v.description(
            '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
          ),
        ),
        defaultRootRoleId: v.pipe(
          v.number(),
          v.description(
            'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
          ),
          v.metadata({ examples: [2] }),
        ),
        emailDomains: v.pipe(
          v.string(),
          v.description(
            'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
          ),
          v.metadata({ examples: ['getunleash.io,getunleash.ai'] }),
        ),
        acrValues: v.pipe(
          v.string(),
          v.description(
            'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
          ),
          v.metadata({ examples: ['urn:okta:loa:2fa:any phr'] }),
        ),
        idTokenSigningAlgorithm: v.pipe(
          v.picklist(['RS256', 'RS384', 'RS512']),
          v.description(
            'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
          ),
          v.metadata({ examples: ['RS256'] }),
        ),
        enableGroupSyncing: v.pipe(
          v.boolean(),
          v.description(
            'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
          ),
          v.metadata({ examples: [false] }),
        ),
        groupJsonPath: v.pipe(
          v.string(),
          v.description(
            'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
          ),
          v.metadata({ examples: ['groups'] }),
        ),
        addGroupsScope: v.pipe(
          v.boolean(),
          v.description(
            "When enabled Unleash will also request the 'groups' scope as part of the login request.",
          ),
          v.metadata({ examples: [false] }),
        ),
        enablePkce: v.pipe(
          v.boolean(),
          v.description(
            'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
          ),
          v.metadata({ examples: [false] }),
        ),
        extraScopes: v.pipe(
          v.string(),
          v.description(
            'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
          ),
          v.metadata({ examples: ['custom_scope1 custom_scope2'] }),
        ),
      }),
    ),
    v.description('Response for OpenID Connect settings'),
  ),
  v.metadata({ ref: 'oidcSettingsResponseSchema' }),
)

export type OidcSettingsResponseSchema = v.InferOutput<typeof OidcSettingsResponseSchemaSchema>

export const SignalQuerySignalSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
        ),
        v.metadata({ examples: [7] }),
      ),
      payload: v.optional(
        v.pipe(
          v.object({}),
          v.description('The payload of the signal.'),
          v.metadata({ examples: [{ cpu: 92, memory: 85 }] }),
        ),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time of when the signal was created.'),
        v.metadata({ examples: ['2023-12-27T13:37:00+01:00'] }),
      ),
      source: v.pipe(
        v.literal('signal-endpoint'),
        v.description(
          'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
        ),
        v.metadata({ examples: ['signal-endpoint'] }),
      ),
      sourceId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
        ),
        v.metadata({ examples: [1337] }),
      ),
      tokenName: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The name of the token used to register this signal.'),
          v.metadata({ examples: ['signal-endpoint-token'] }),
        ),
      ),
      sourceName: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The name of the source that registered this signal.'),
          v.metadata({ examples: ['cpu-over-90'] }),
        ),
      ),
      sourceDescription: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A more detailed description of the source that registered this signal.'),
          v.metadata({ examples: ['Notifies when CPU usage is over 90%.'] }),
        ),
      ),
    }),
    v.description('An object describing a signal enriched with source data.'),
  ),
  v.metadata({ ref: 'signalQuerySignalSchema' }),
)

export type SignalQuerySignalSchema = v.InferOutput<typeof SignalQuerySignalSchemaSchema>

export const SignalQueryResponseSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      signals: v.pipe(v.array(SignalQuerySignalSchemaSchema), v.description('The list of signals')),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The total count of signals'),
        v.metadata({ examples: [842] }),
      ),
    }),
    v.description('A list of signals that have been registered by the system'),
  ),
  v.metadata({ ref: 'signalQueryResponseSchema' }),
)

export type SignalQueryResponseSchema = v.InferOutput<typeof SignalQueryResponseSchemaSchema>

export const CreateReleasePlanMilestoneStrategySchemaSchema = v.pipe(
  v.pipe(
    v.looseObject({
      sortOrder: v.pipe(
        v.number(),
        v.description('The order of the strategy in the list'),
        v.metadata({ examples: [9999] }),
      ),
      title: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A descriptive title for the strategy'),
          v.metadata({ examples: ['Gradual Rollout 25-Prod'] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the strategy type'),
          v.metadata({ examples: ['flexibleRollout'] }),
        ),
      ),
      strategyName: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the strategy type'),
          v.metadata({ examples: ['flexibleRollout'], deprecated: true }),
        ),
      ),
      parameters: v.optional(
        v.pipe(
          ParametersSchemaSchema,
          v.description('An object containing the parameters for the strategy'),
          v.metadata({
            examples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
          }),
        ),
      ),
      constraints: v.optional(
        v.pipe(
          v.array(ConstraintSchemaSchema),
          v.description(
            'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
          ),
          v.metadata({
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
      ),
      variants: v.optional(
        v.pipe(
          v.array(CreateStrategyVariantSchemaSchema),
          v.description('Strategy level variants'),
        ),
      ),
      segments: v.optional(
        v.pipe(
          v.array(v.number()),
          v.description('Ids of segments to use for this strategy'),
          v.metadata({ examples: [[1, 2]] }),
        ),
      ),
    }),
    v.description('Schema representing the creation of a release plan milestone strategy.'),
  ),
  v.metadata({ ref: 'createReleasePlanMilestoneStrategySchema' }),
)

export type CreateReleasePlanMilestoneStrategySchema = v.InferOutput<
  typeof CreateReleasePlanMilestoneStrategySchemaSchema
>

export const CreateReleasePlanMilestoneSchemaSchema = v.pipe(
  v.pipe(
    v.looseObject({
      name: v.pipe(
        v.string(),
        v.description('The name of the milestone.'),
        v.metadata({ examples: ['My milestone'] }),
      ),
      sortOrder: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The order of the milestone in the release plan.'),
        v.metadata({ examples: [1] }),
      ),
      strategies: v.optional(
        v.pipe(
          v.array(CreateReleasePlanMilestoneStrategySchemaSchema),
          v.description('A list of strategies that are attached to this milestone.'),
        ),
      ),
      transitionCondition: v.optional(
        v.pipe(
          v.union([
            v.pipe(
              v.strictObject({
                type: v.optional(
                  v.pipe(
                    v.literal('time'),
                    v.description(
                      'Discriminator for time-based transitions. Omitting it means time-based.',
                    ),
                    v.metadata({ examples: ['time'] }),
                  ),
                ),
                intervalMinutes: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(1)),
                  v.description('The interval in minutes before transitioning'),
                  v.metadata({ examples: [30] }),
                ),
              }),
              v.description('Transition after a fixed amount of time from milestone start'),
            ),
            v.pipe(
              v.strictObject({
                type: v.pipe(
                  v.literal('exposure'),
                  v.description('Discriminator for exposure-based transitions'),
                  v.metadata({ examples: ['exposure'] }),
                ),
                minimumExposures: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(1)),
                  v.description(
                    'The total number of enabled evaluations of the feature required before transitioning',
                  ),
                  v.metadata({ examples: [1000] }),
                ),
              }),
              v.description(
                'Transition once the feature has been exposed (evaluated as enabled) enough times in total',
              ),
            ),
          ]),
          v.description(
            'When set, release plans created from this template automatically progress from this milestone to the next one once the condition is met.',
          ),
        ),
      ),
    }),
    v.description('Schema representing the creation of a release plan milestone.'),
  ),
  v.metadata({ ref: 'createReleasePlanMilestoneSchema' }),
)

export type CreateReleasePlanMilestoneSchema = v.InferOutput<
  typeof CreateReleasePlanMilestoneSchemaSchema
>

export const CreateReleasePlanTemplateSchemaSchema = v.pipe(
  v.pipe(
    v.looseObject({
      name: v.pipe(
        v.string(),
        v.description('The name of the release template.'),
        v.metadata({ examples: ['My release plan'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A description of the release template.'),
          v.metadata({ examples: ['This is my release plan'] }),
        ),
      ),
      milestones: v.optional(
        v.pipe(
          v.array(CreateReleasePlanMilestoneSchemaSchema),
          v.description('A list of the milestones in this release template.'),
        ),
      ),
    }),
    v.description('Schema representing the creation of a release template.'),
  ),
  v.metadata({ ref: 'createReleasePlanTemplateSchema' }),
)

export type CreateReleasePlanTemplateSchema = v.InferOutput<
  typeof CreateReleasePlanTemplateSchemaSchema
>

export const UpdateReleasePlanTemplateSchemaSchema = v.pipe(
  v.pipe(
    v.looseObject({
      name: v.pipe(
        v.string(),
        v.description('The name of the release template.'),
        v.metadata({ examples: ['My release plan'] }),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A description of the release template.'),
          v.metadata({ examples: ['This is my release plan'] }),
        ),
      ),
      milestones: v.optional(
        v.pipe(
          v.nullable(v.array(CreateReleasePlanMilestoneSchemaSchema)),
          v.description('A list of the milestones in this release template.'),
        ),
      ),
    }),
    v.description('Schema representing the update of a release template.'),
  ),
  v.metadata({ ref: 'updateReleasePlanTemplateSchema' }),
)

export type UpdateReleasePlanTemplateSchema = v.InferOutput<
  typeof UpdateReleasePlanTemplateSchemaSchema
>

export const ReplaceReleasePlanMilestoneStrategySchemaSchema = v.pipe(
  v.pipe(
    v.looseObject({
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the strategy type'),
          v.metadata({ examples: ['flexibleRollout'] }),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A descriptive title for the strategy'),
          v.metadata({ examples: ['Gradual Rollout 25-Prod'] }),
        ),
      ),
      sortOrder: v.pipe(
        v.number(),
        v.description('The order of the strategy in the list'),
        v.metadata({ examples: [9999] }),
      ),
      constraints: v.optional(
        v.pipe(
          v.array(ConstraintSchemaSchema),
          v.description(
            'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
          ),
          v.metadata({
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
      ),
      variants: v.optional(
        v.pipe(
          v.array(CreateStrategyVariantSchemaSchema),
          v.description('Strategy level variants'),
        ),
      ),
      parameters: v.optional(
        v.pipe(
          ParametersSchemaSchema,
          v.description('An object containing the parameters for the strategy'),
          v.metadata({
            examples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
          }),
        ),
      ),
      segments: v.optional(
        v.pipe(
          v.array(v.number()),
          v.description('Ids of segments to use for this strategy'),
          v.metadata({ examples: [[1, 2]] }),
        ),
      ),
      strategyName: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the strategy type'),
          v.metadata({ examples: ['flexibleRollout'], deprecated: true }),
        ),
      ),
    }),
    v.description(
      'A replacement strategy supplied when updating a milestone. The parent milestone supplies the milestoneId.',
    ),
  ),
  v.metadata({ ref: 'replaceReleasePlanMilestoneStrategySchema' }),
)

export type ReplaceReleasePlanMilestoneStrategySchema = v.InferOutput<
  typeof ReplaceReleasePlanMilestoneStrategySchemaSchema
>

export const UpdateReleasePlanMilestoneSchemaSchema = v.pipe(
  v.pipe(
    v.looseObject({
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the milestone.'),
          v.metadata({ examples: ['My milestone'] }),
        ),
      ),
      sortOrder: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The order of the milestone in the release plan.'),
          v.metadata({ examples: [1] }),
        ),
      ),
      releasePlanDefinitionId: v.pipe(
        v.string(),
        v.description('The ID of the release plan/template that this milestone belongs to.'),
        v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW2'] }),
      ),
      strategies: v.optional(
        v.pipe(
          v.array(ReplaceReleasePlanMilestoneStrategySchemaSchema),
          v.description('A list of strategies that are attached to this milestone.'),
        ),
      ),
    }),
    v.description('Schema representing the update of a release plan milestone.'),
  ),
  v.metadata({ ref: 'updateReleasePlanMilestoneSchema' }),
)

export type UpdateReleasePlanMilestoneSchema = v.InferOutput<
  typeof UpdateReleasePlanMilestoneSchemaSchema
>

export const UpdateReleasePlanMilestoneStrategySchemaSchema = v.pipe(
  v.pipe(
    v.looseObject({
      id: v.optional(
        v.pipe(
          v.string(),
          v.description("The milestone strategy's ID. Milestone strategy IDs are ulids."),
          v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW3'] }),
        ),
      ),
      milestoneId: v.pipe(
        v.string(),
        v.description('The ID of the milestone that this strategy belongs to.'),
        v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'] }),
      ),
      sortOrder: v.pipe(
        v.number(),
        v.description('The order of the strategy in the list'),
        v.metadata({ examples: [9999] }),
      ),
      title: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('A descriptive title for the strategy'),
          v.metadata({ examples: ['Gradual Rollout 25-Prod'] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the strategy type'),
          v.metadata({ examples: ['flexibleRollout'] }),
        ),
      ),
      strategyName: v.optional(
        v.pipe(
          v.string(),
          v.description('Deprecated alias for name. Use name instead.'),
          v.metadata({ examples: ['flexibleRollout'], deprecated: true }),
        ),
      ),
      parameters: v.optional(
        v.pipe(
          ParametersSchemaSchema,
          v.description('An object containing the parameters for the strategy'),
          v.metadata({
            examples: [{ groupId: 'some_new', rollout: '25', stickiness: 'sessionId' }],
          }),
        ),
      ),
      constraints: v.optional(
        v.pipe(
          v.array(ConstraintSchemaSchema),
          v.description(
            'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
          ),
          v.metadata({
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
      ),
      variants: v.optional(
        v.pipe(
          v.array(CreateStrategyVariantSchemaSchema),
          v.description('Strategy level variants'),
        ),
      ),
      segments: v.optional(
        v.pipe(
          v.array(v.number()),
          v.description('Ids of segments to use for this strategy'),
          v.metadata({ examples: [[1, 2]] }),
        ),
      ),
    }),
    v.description('Schema representing the update of a release plan milestone.'),
  ),
  v.metadata({ ref: 'updateReleasePlanMilestoneStrategySchema' }),
)

export type UpdateReleasePlanMilestoneStrategySchema = v.InferOutput<
  typeof UpdateReleasePlanMilestoneStrategySchemaSchema
>

export const EdgeEndpointTrafficSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        requests200: v.pipe(
          v.pipe(v.number(), v.minValue(0)),
          v.description('Number of 20x requests'),
        ),
        requests304: v.pipe(
          v.pipe(v.number(), v.minValue(0)),
          v.description('Number of 30x requests'),
        ),
      }),
    ),
    v.description('Represents traffic data for a single endpoint in Edge'),
  ),
  v.metadata({ ref: 'edgeEndpointTrafficSchema' }),
)

export type EdgeEndpointTrafficSchema = v.InferOutput<typeof EdgeEndpointTrafficSchemaSchema>

export const EdgeProcessMetricsSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      cpuUsage: v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('CPU usage, in seconds, since start of process.'),
        v.metadata({ examples: [54.54] }),
      ),
      memoryUsage: v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('Current process_resident_memory (in bytes) usage.'),
        v.metadata({ examples: [34000432] }),
      ),
    }),
    v.description('Represents Edge instance resource usage data.'),
  ),
  v.metadata({ ref: 'edgeProcessMetricsSchema' }),
)

export type EdgeProcessMetricsSchema = v.InferOutput<typeof EdgeProcessMetricsSchemaSchema>

export const EdgeLatencyMetricsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      avg: v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('Average time per request in milliseconds.'),
      ),
      count: v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('Total number of requests made.'),
      ),
      p99: v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('99% of requests finished within this amount of milliseconds.'),
        v.metadata({ examples: [34.5] }),
      ),
    }),
    v.description('Representing latency for an Edge operation.'),
  ),
  v.metadata({ ref: 'edgeLatencyMetricsSchema' }),
)

export type EdgeLatencyMetricsSchema = v.InferOutput<typeof EdgeLatencyMetricsSchemaSchema>

export const EdgeInstanceTrafficSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      get: v.pipe(
        v.record(v.string(), v.nullable(EdgeLatencyMetricsSchemaSchema)),
        v.description('A map containing GET requests.'),
      ),
      post: v.pipe(
        v.record(v.string(), v.nullable(EdgeLatencyMetricsSchemaSchema)),
        v.description('A map containing POST requests.'),
      ),
      accessDenied: v.pipe(
        v.record(v.string(), v.nullable(EdgeLatencyMetricsSchemaSchema)),
        v.description('A map containing requests that were denied.'),
      ),
      cachedResponses: v.pipe(
        v.record(v.string(), v.nullable(EdgeLatencyMetricsSchemaSchema)),
        v.description('A map containing requests that had cached responses.'),
      ),
    }),
    v.description(
      'Represents requests to the Edge instance (/api/client/features, /api/frontend, etc.)',
    ),
  ),
  v.metadata({ ref: 'edgeInstanceTrafficSchema' }),
)

export type EdgeInstanceTrafficSchema = v.InferOutput<typeof EdgeInstanceTrafficSchemaSchema>

export const EdgeUpstreamLatencySchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      features: EdgeLatencyMetricsSchemaSchema,
      metrics: EdgeLatencyMetricsSchemaSchema,
      edge: EdgeLatencyMetricsSchemaSchema,
    }),
    v.description(
      'Latencies for upstream actions from Edge (downloading/syncing new features, uploading metrics, uploading instance data)',
    ),
  ),
  v.metadata({ ref: 'edgeUpstreamLatencySchema' }),
)

export type EdgeUpstreamLatencySchema = v.InferOutput<typeof EdgeUpstreamLatencySchemaSchema>

export const EdgeRequestStatsSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        '/api/client/features': v.pipe(
          EdgeEndpointTrafficSchemaSchema,
          v.description('20x and 30x requests to the client features endpoint'),
        ),
        '/api/frontend': v.pipe(
          EdgeEndpointTrafficSchemaSchema,
          v.description('Traffic to the frontend endpoint'),
        ),
        '/api/proxy': v.pipe(
          EdgeEndpointTrafficSchemaSchema,
          v.description(
            'Traffic to the proxy endpoint (proxy endpoint is deprecated, use /api/frontend instead)',
          ),
        ),
        '/api/client/metrics': v.pipe(
          EdgeEndpointTrafficSchemaSchema,
          v.description('Traffic to Edge Metrics (from SDKs)'),
        ),
        '/api/client/metrics/bulk': v.pipe(
          EdgeEndpointTrafficSchemaSchema,
          v.description('Traffic to Edge Metrics (from other Edge instances)'),
        ),
        '/api/client/metrics/edge': v.pipe(
          EdgeEndpointTrafficSchemaSchema,
          v.description('Traffic to Edge Metrics (from other Edge instances)'),
        ),
      }),
    ),
    v.description('Represents Edge traffic data.'),
  ),
  v.metadata({ ref: 'edgeRequestStatsSchema' }),
)

export type EdgeRequestStatsSchema = v.InferOutput<typeof EdgeRequestStatsSchemaSchema>

export const ConsumptionDataPointSchemaSchema = v.pipe(
  v.object({
    interval: v.pipe(
      v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(2)),
      v.description('Time interval in milliseconds [start, end].'),
      v.metadata({ examples: [[0, 15000]] }),
    ),
    requests: v.pipe(v.number(), v.description('Number of requests in this interval')),
  }),
  v.metadata({ ref: 'consumptionDataPointSchema' }),
)

export type ConsumptionDataPointSchema = v.InferOutput<typeof ConsumptionDataPointSchemaSchema>

export const MeteredGroupConsumptionSchemaSchema = v.pipe(
  v.object({
    meteredGroup: v.pipe(
      v.string(),
      v.description('Name of the metered group'),
      v.metadata({ examples: ['default'] }),
    ),
    dataPoints: v.pipe(
      v.array(ConsumptionDataPointSchemaSchema),
      v.description('Array of consumption data points'),
    ),
  }),
  v.metadata({ ref: 'meteredGroupConsumptionSchema' }),
)

export type MeteredGroupConsumptionSchema = v.InferOutput<
  typeof MeteredGroupConsumptionSchemaSchema
>

export const ConnectionConsumptionSchemaSchema = v.pipe(
  v.object({
    features: v.pipe(
      v.array(MeteredGroupConsumptionSchemaSchema),
      v.description('Feature consumption data points'),
    ),
    metrics: v.pipe(
      v.array(MeteredGroupConsumptionSchemaSchema),
      v.description('Metrics consumption data points'),
    ),
  }),
  v.metadata({ ref: 'connectionConsumptionSchema' }),
)

export type ConnectionConsumptionSchema = v.InferOutput<typeof ConnectionConsumptionSchemaSchema>

export const RequestConsumptionSchemaSchema = v.pipe(
  v.array(
    v.object({
      meteredGroup: v.pipe(
        v.string(),
        v.description('Name of the metered group'),
        v.metadata({ examples: ['default'] }),
      ),
      requests: v.pipe(
        v.number(),
        v.description('Total number of requests for this metered group'),
        v.metadata({ examples: [10000] }),
      ),
    }),
  ),
  v.metadata({ ref: 'requestConsumptionSchema' }),
)

export type RequestConsumptionSchema = v.InferOutput<typeof RequestConsumptionSchemaSchema>

export const EdgeApiKeyRevisionIdSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      environment: v.pipe(
        v.string(),
        v.description('The Unleash Environment this apiKey is synced for'),
      ),
      projects: v.pipe(
        v.array(v.string()),
        v.description('The list of projects this key is valid for or * if valid for all projects'),
      ),
      revisionId: v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description("The revision id of Edge's last successful sync of this key"),
      ),
      lastUpdated: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The timestamp of the last successful sync of this key'),
        ),
      ),
    }),
    v.description('Represents Edge sync state of api keys'),
  ),
  v.metadata({ ref: 'edgeApiKeyRevisionIdSchema' }),
)

export type EdgeApiKeyRevisionIdSchema = v.InferOutput<typeof EdgeApiKeyRevisionIdSchemaSchema>

type EdgeInstanceDataSchemaType = {
  identifier: string
  appName: string
  region?: (string | null) | undefined
  edgeVersion: string
  processMetrics?: v.InferOutput<typeof EdgeProcessMetricsSchemaSchema> | undefined
  started: string
  traffic: v.InferOutput<typeof EdgeInstanceTrafficSchemaSchema>
  latencyUpstream: v.InferOutput<typeof EdgeUpstreamLatencySchemaSchema>
  enricherMetrics?:
    | ({
        traffic: v.InferOutput<typeof EdgeLatencyMetricsSchemaSchema>
        errors: number
        timeouts: number
      } | null)
    | undefined
  connectedStreamingClients: number
  connectedEdges: EdgeInstanceDataSchemaType[]
  requestsSinceLastReport?: v.InferOutput<typeof EdgeRequestStatsSchemaSchema> | undefined
  connectionConsumptionSinceLastReport?:
    | v.InferOutput<typeof ConnectionConsumptionSchemaSchema>
    | undefined
  requestConsumptionSinceLastReport?:
    | v.InferOutput<typeof RequestConsumptionSchemaSchema>
    | undefined
  hosting?: 'hosted' | 'self-hosted' | 'enterprise-self-hosted' | undefined
  apiKeyRevisionIds?: (v.InferOutput<typeof EdgeApiKeyRevisionIdSchemaSchema>[] | null) | undefined
}

export const EdgeInstanceDataSchemaSchema: v.GenericSchema<EdgeInstanceDataSchemaType> = v.pipe(
  v.pipe(
    v.object({
      identifier: v.pipe(
        v.string(),
        v.description(
          'The ID of the Edge process, typically a ULID. Newly generated for each restart of the instance.',
        ),
        v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
      ),
      appName: v.pipe(
        v.string(),
        v.description(
          'The name of the application, configured by the user, typically persistent across restarts of Edge.',
        ),
        v.metadata({ examples: ['unleash-edge-us-east-1'] }),
      ),
      region: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'Which region the Edge instance is running in. Set to AWS_REGION by default (if present).',
          ),
          v.metadata({ examples: ['us-east-1'] }),
        ),
      ),
      edgeVersion: v.pipe(
        v.string(),
        v.description('Which version (semver) of Edge is the Edge instance running.'),
        v.metadata({ examples: ['19.6.3'] }),
      ),
      processMetrics: v.optional(v.nullable(EdgeProcessMetricsSchemaSchema)),
      started: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('RFC3339 timestamp for when the Edge instance was started.'),
      ),
      traffic: EdgeInstanceTrafficSchemaSchema,
      latencyUpstream: EdgeUpstreamLatencySchemaSchema,
      enricherMetrics: v.optional(
        v.pipe(
          v.nullable(
            v.strictObject({
              traffic: EdgeLatencyMetricsSchemaSchema,
              errors: v.pipe(v.number(), v.integer(), v.minValue(0)),
              timeouts: v.pipe(v.number(), v.integer(), v.minValue(0)),
            }),
          ),
          v.description('Context enrichment request latency, errors, and timeouts.'),
        ),
      ),
      connectedStreamingClients: v.pipe(
        v.pipe(v.number(), v.minValue(0)),
        v.description('How many streaming clients are connected to the Edge instance.'),
      ),
      connectedEdges: v.pipe(
        v.array(v.lazy(() => EdgeInstanceDataSchemaSchema)),
        v.description('A list of Edge instances connected to the Edge instance.'),
      ),
      requestsSinceLastReport: v.optional(
        v.pipe(
          EdgeRequestStatsSchemaSchema,
          v.description(
            "Requests made to edge's endpoints since last report. Meant to be used for billing purposes.",
          ),
        ),
      ),
      connectionConsumptionSinceLastReport: v.optional(
        v.pipe(
          ConnectionConsumptionSchemaSchema,
          v.description(
            'Connection consumption data since last report, including features and metrics consumption. Used for long-lived backend SDKs with backend controlled number of instances.',
          ),
        ),
      ),
      requestConsumptionSinceLastReport: v.optional(
        v.pipe(
          RequestConsumptionSchemaSchema,
          v.description(
            'Request consumption data since last report, grouped by metered group. Used for frontend SDKs with unpredictable and potentially large number of user devices running those SDKs.',
          ),
        ),
      ),
      hosting: v.optional(
        v.pipe(
          v.picklist(['hosted', 'self-hosted', 'enterprise-self-hosted']),
          v.description(
            'A marker that tells Unleash whether this Edge instance is self-hosted, enterprise self-hosted, or hosted by Unleash.',
          ),
        ),
      ),
      apiKeyRevisionIds: v.optional(
        v.pipe(
          v.nullable(v.array(EdgeApiKeyRevisionIdSchemaSchema)),
          v.description(
            'List of API keys (represented by their environment and projects) and revision ids to make it easier to track sync state of edge',
          ),
        ),
      ),
    }),
    v.description('Represents Edge instance observability data.'),
  ),
  v.metadata({ ref: 'edgeInstanceDataSchema' }),
)

export type EdgeInstanceDataSchema = v.InferOutput<typeof EdgeInstanceDataSchemaSchema>

export const CdnApiTokenSchemaSchema = v.pipe(
  v.pipe(
    v.object({
      tokenName: v.pipe(
        v.string(),
        v.description('The name of the token.'),
        v.metadata({ examples: ['token-64522'] }),
      ),
      project: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The project that the token should be valid for. Defaults to "*" meaning every project.',
          ),
          v.metadata({ examples: ['project-851'] }),
        ),
      ),
      environment: v.pipe(
        v.string(),
        v.description('The environment that the token should be valid for.'),
        v.metadata({ examples: ['development'] }),
      ),
      expiresAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('The time when this token should expire.'),
          v.metadata({ examples: ['2023-07-04T11:26:24+02:00'] }),
        ),
      ),
    }),
    v.description('The data required to create an CDN API token.'),
  ),
  v.metadata({ ref: 'cdnApiTokenSchema' }),
)

export type CdnApiTokenSchema = v.InferOutput<typeof CdnApiTokenSchemaSchema>

export const CdnApiTokensSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tokens: v.pipe(v.array(CdnApiTokenSchemaSchema), v.description('List of tokens for CDN')),
      }),
    ),
    v.description('List of CDN tokens.'),
  ),
  v.metadata({ ref: 'cdnApiTokensSchema' }),
)

export type CdnApiTokensSchema = v.InferOutput<typeof CdnApiTokensSchemaSchema>

export const ChangeRequestReviewerSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.number(),
        v.description('Id of the user available to review'),
        v.metadata({ examples: [23] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('The email of the approving user'),
        v.metadata({ examples: ['email@example.com'] }),
      ),
      username: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The username of the approving user'),
          v.metadata({ examples: ['unleash-user'] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The name of the approving user'),
          v.metadata({ examples: ['Reviewer Approver'] }),
        ),
      ),
      imageUrl: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.url())),
          v.description("The URL where the user's image can be found."),
        ),
      ),
    }),
    v.description('Information about a user available to review a change request'),
  ),
  v.metadata({ ref: 'changeRequestReviewerSchema' }),
)

export type ChangeRequestReviewerSchema = v.InferOutput<typeof ChangeRequestReviewerSchemaSchema>

export const ChangeRequestAvailableReviewersSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      reviewers: v.pipe(
        v.array(ChangeRequestReviewerSchemaSchema),
        v.description('a list of reviewers'),
      ),
    }),
    v.description('A list of users available to review a change request.'),
  ),
  v.metadata({ ref: 'changeRequestAvailableReviewersSchema' }),
)

export type ChangeRequestAvailableReviewersSchema = v.InferOutput<
  typeof ChangeRequestAvailableReviewersSchemaSchema
>

export const AvailableImpactMetricsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      metrics: v.pipe(
        v.array(
          v.strictObject({
            name: v.pipe(
              v.string(),
              v.description('The metric name.'),
              v.metadata({ examples: ['http_requests_total'] }),
            ),
            help: v.pipe(
              v.string(),
              v.description('The help text for the metric.'),
              v.metadata({ examples: ['Total number of HTTP requests.'] }),
            ),
            displayName: v.pipe(
              v.string(),
              v.description('A human-readable display name.'),
              v.metadata({ examples: ['HTTP Requests Total'] }),
            ),
            source: v.pipe(
              v.picklist(['internal', 'external']),
              v.description('Whether this metric comes from an internal or external source.'),
              v.metadata({ examples: ['internal'] }),
            ),
          }),
        ),
        v.description('The list of available impact metrics.'),
      ),
    }),
    v.description('Response containing the available impact metrics and their metadata.'),
  ),
  v.metadata({ ref: 'availableImpactMetricsSchema' }),
)

export type AvailableImpactMetricsSchema = v.InferOutput<typeof AvailableImpactMetricsSchemaSchema>

export const ImpactMetricsDataSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      start: v.pipe(
        v.string(),
        v.description('The start of the queried time range as a Unix epoch timestamp in seconds.'),
        v.metadata({ examples: ['1712745600'] }),
      ),
      end: v.pipe(
        v.string(),
        v.description('The end of the queried time range as a Unix epoch timestamp in seconds.'),
        v.metadata({ examples: ['1712832000'] }),
      ),
      step: v.pipe(
        v.string(),
        v.description('The step interval between data points.'),
        v.metadata({ examples: ['15m'] }),
      ),
      series: v.pipe(
        v.array(
          v.strictObject({
            metric: v.pipe(
              v.record(v.string(), v.string()),
              v.description('Label key-value pairs identifying this series.'),
            ),
            data: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.union([
                        v.pipe(v.number(), v.description('Unix timestamp in seconds.')),
                        v.pipe(v.string(), v.description('Metric value as a string.')),
                      ]),
                    ),
                    v.length(2),
                  ),
                  v.description(
                    'A [timestamp, value] tuple. The first element is a Unix timestamp (number), the second is the metric value (string).',
                  ),
                ),
              ),
              v.description(
                'Array of [timestamp, value] data points. Timestamps are Unix epoch seconds; values are strings.',
              ),
            ),
          }),
        ),
        v.description('Array of time series results.'),
      ),
      labels: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description('Available label values for the queried metric, keyed by label name.'),
      ),
      debug: v.optional(
        v.pipe(
          v.partial(
            v.object({
              query: v.pipe(v.string(), v.description('The PromQL query that was executed.')),
              metricType: v.pipe(v.string(), v.description('The resolved metric type.')),
              isTruncated: v.pipe(
                v.boolean(),
                v.description('Whether the series data was truncated due to limits.'),
              ),
            }),
          ),
          v.description(
            'Internal debug information. This field is not part of the public API and may be removed without notice.',
          ),
        ),
      ),
    }),
    v.description('Response containing time series data from a metrics source.'),
  ),
  v.metadata({ ref: 'impactMetricsDataSchema' }),
)

export type ImpactMetricsDataSchema = v.InferOutput<typeof ImpactMetricsDataSchemaSchema>

export const ImpactMetricsConfigSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description(
          'The unique ULID identifier for this impact metric configuration. Generated automatically if not provided.',
        ),
        v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
      ),
      metricName: v.pipe(
        v.string(),
        v.description(
          'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
        ),
        v.metadata({ examples: ['unleash_counter_feature_toggle_usage_total'] }),
      ),
      timeRange: v.pipe(
        v.picklist(['hour', 'day', 'week', 'month']),
        v.description('The time range for the metric data.'),
        v.metadata({ examples: ['day'] }),
      ),
      aggregationMode: v.pipe(
        v.picklist(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50']),
        v.description('The aggregation mode for the metric data.'),
        v.metadata({ examples: ['rps'] }),
      ),
      labelSelectors: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description('The selected labels and their values for filtering the metric data.'),
        v.metadata({ examples: [{ environment: ['development'], project: ['default'] }] }),
      ),
      source: v.optional(
        v.pipe(
          v.picklist(['internal', 'external']),
          v.description('The Prometheus data source for this metric. Defaults to internal.'),
          v.metadata({ examples: ['internal'] }),
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('The human readable display name of the impact metric'),
        v.metadata({ examples: ['feature_toggle_usage_total'] }),
      ),
      yAxisMin: v.pipe(
        v.picklist(['auto', 'zero']),
        v.description('Whether the chart should begin at zero on the y-axis.'),
        v.metadata({ examples: ['auto'] }),
      ),
      step: v.optional(
        v.pipe(
          v.nullable(v.picklist(['1m', '15m', '3h', '1d'])),
          v.description(
            'The step interval for querying metrics data. This is automatically calculated from the timeRange and stored when the metric is created or updated.',
          ),
          v.metadata({ examples: ['15m'] }),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional title for the impact metric chart.'),
          v.metadata({ examples: ['Feature Toggle Usage'] }),
        ),
      ),
      mode: v.optional(
        v.pipe(
          v.picklist(['read', 'write']),
          v.description(
            'The access mode for this impact metric configuration: "read" when referenced by a safeguard, "write" otherwise.',
          ),
          v.metadata({ examples: ['write'] }),
        ),
      ),
    }),
    v.description('Describes the configuration for a single impact metric chart.'),
  ),
  v.metadata({ ref: 'impactMetricsConfigSchema' }),
)

export type ImpactMetricsConfigSchema = v.InferOutput<typeof ImpactMetricsConfigSchemaSchema>

export const ImpactMetricsConfigListSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      configs: v.pipe(
        v.array(ImpactMetricsConfigSchemaSchema),
        v.description('The list of impact metrics configurations.'),
      ),
    }),
    v.description('A list of impact metrics configurations for a feature flag.'),
  ),
  v.metadata({ ref: 'impactMetricsConfigListSchema' }),
)

export type ImpactMetricsConfigListSchema = v.InferOutput<
  typeof ImpactMetricsConfigListSchemaSchema
>

export const CreateImpactMetricsConfigSchemaSchema = v.pipe(
  v.pipe(
    v.looseObject({
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The unique ULID identifier for this impact metric configuration. Generated automatically if not provided.',
          ),
          v.metadata({ examples: ['01ARZ3NDEKTSV4RRFFQ69G5FAV'] }),
        ),
      ),
      metricName: v.pipe(
        v.string(),
        v.description(
          'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
        ),
        v.metadata({ examples: ['unleash_counter_feature_toggle_usage_total'] }),
      ),
      timeRange: v.pipe(
        v.picklist(['hour', 'day', 'week', 'month']),
        v.description('The time range for the metric data.'),
        v.metadata({ examples: ['day'] }),
      ),
      yAxisMin: v.pipe(
        v.picklist(['auto', 'zero']),
        v.description('Whether the chart should begin at zero on the y-axis.'),
        v.metadata({ examples: ['auto'] }),
      ),
      aggregationMode: v.pipe(
        v.picklist(['rps', 'count', 'avg', 'sum', 'p95', 'p99', 'p50']),
        v.description('The aggregation mode for the metric data.'),
        v.metadata({ examples: ['rps'] }),
      ),
      labelSelectors: v.pipe(
        v.record(v.string(), v.array(v.string())),
        v.description('The selected labels and their values for filtering the metric data.'),
        v.metadata({ examples: [{ environment: ['development'], project: ['default'] }] }),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional title for the impact metric chart.'),
          v.metadata({ examples: ['Feature Toggle Usage'] }),
        ),
      ),
      source: v.optional(
        v.pipe(
          v.picklist(['internal', 'external']),
          v.description('The Prometheus data source for this metric. Defaults to internal.'),
          v.metadata({ examples: ['internal'] }),
        ),
      ),
    }),
    v.description('Describes the configuration for a single impact metric chart.'),
  ),
  v.metadata({ ref: 'createImpactMetricsConfigSchema' }),
)

export type CreateImpactMetricsConfigSchema = v.InferOutput<
  typeof CreateImpactMetricsConfigSchemaSchema
>

export const RegisterImpactMetricSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z_:][a-zA-Z0-9_:]*$/), v.maxCodePoints(200)),
        v.description(
          'The metric name. Must start with a letter or underscore and contain only alphanumerics, underscores or colons.',
        ),
        v.metadata({ examples: ['checkout_completions'] }),
      ),
      type: v.pipe(
        v.picklist(['counter', 'gauge', 'histogram']),
        v.description('The type of metric to register.'),
        v.metadata({ examples: ['counter'] }),
      ),
    }),
    v.description('Describes a new impact metric to register with a zero initial value.'),
  ),
  v.metadata({ ref: 'registerImpactMetricSchema' }),
)

export type RegisterImpactMetricSchema = v.InferOutput<typeof RegisterImpactMetricSchemaSchema>

export const ExternalImpactMetricsSourceSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether the external impact-metrics source is active. When `true`, `url` must be a valid non-empty URL.',
        ),
        v.metadata({ examples: [true] }),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Base URL of the external impact-metrics source. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests. Required (non-empty, valid URL) when `enabled` is true; an empty string is discarded when `enabled` is false.',
          ),
          v.metadata({ examples: ['https://metrics.example.com'] }),
        ),
      ),
    }),
    v.description(
      'Configuration for connecting to an external impact-metrics source (any Prometheus-compatible endpoint). A valid URL must be supplied whenever `enabled` is true, including when re-enabling after a previous disable.',
    ),
    v.metadata({ examples: [{ enabled: true, url: 'https://metrics.example.com' }] }),
  ),
  v.metadata({ ref: 'externalImpactMetricsSourceSchema' }),
)

export type ExternalImpactMetricsSourceSchema = v.InferOutput<
  typeof ExternalImpactMetricsSourceSchemaSchema
>

export const SetExternalImpactMetricsSourceSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether the external impact-metrics source is active. When `true`, `url` must be a valid non-empty URL.',
        ),
        v.metadata({ examples: [true] }),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Base URL of the external impact-metrics source. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests. Required (non-empty, valid URL) when `enabled` is true; an empty string is discarded when `enabled` is false.',
          ),
          v.metadata({ examples: ['https://metrics.example.com'] }),
        ),
      ),
    }),
    v.description(
      'Configuration for connecting to an external impact-metrics source (any Prometheus-compatible endpoint). A valid URL must be supplied whenever `enabled` is true, including when re-enabling after a previous disable.',
    ),
    v.metadata({ examples: [{ enabled: true, url: 'https://metrics.example.com' }] }),
  ),
  v.metadata({ ref: 'setExternalImpactMetricsSourceSchema' }),
)

export type SetExternalImpactMetricsSourceSchema = v.InferOutput<
  typeof SetExternalImpactMetricsSourceSchemaSchema
>

export const ValidateExternalImpactMetricsSourceSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      url: v.pipe(
        v.string(),
        v.description(
          'Base URL of the external impact-metrics source to test. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests.',
        ),
        v.metadata({ examples: ['https://metrics.example.com'] }),
      ),
    }),
    v.description(
      'Request body for validating an external impact-metrics source URL. The URL is checked on the fly and is not persisted.',
    ),
    v.metadata({ examples: [{ url: 'https://metrics.example.com' }] }),
  ),
  v.metadata({ ref: 'validateExternalImpactMetricsSourceSchema' }),
)

export type ValidateExternalImpactMetricsSourceSchema = v.InferOutput<
  typeof ValidateExternalImpactMetricsSourceSchemaSchema
>

export const ValidateExternalImpactMetricsSourceResultSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      metrics: v.pipe(
        v.array(v.string()),
        v.description(
          'List of metric names discovered at the supplied URL. Empty when the URL could not be validated.',
        ),
        v.metadata({ examples: [['http_requests_total', 'process_cpu_seconds_total']] }),
      ),
      error: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Human-readable explanation of why the URL could not be validated. Omitted on success.',
          ),
          v.metadata({ examples: ['External source returned HTTP 401'] }),
        ),
      ),
    }),
    v.description(
      'Result of validating an external impact-metrics source URL. The endpoint always returns 200; failures are reported in the `error` field while `metrics` is empty.',
    ),
  ),
  v.metadata({ ref: 'validateExternalImpactMetricsSourceResultSchema' }),
)

export type ValidateExternalImpactMetricsSourceResultSchema = v.InferOutput<
  typeof ValidateExternalImpactMetricsSourceResultSchemaSchema
>

export const DetailedInvoicesLineSchemaSchema = v.pipe(
  v.strictObject({
    description: v.pipe(
      v.string(),
      v.description('Description of the line item'),
      v.metadata({ examples: ['1 x Unleash PAYG Seat (at $75.00 / month)'] }),
    ),
    quantity: v.pipe(
      v.number(),
      v.description('Quantity of the item'),
      v.metadata({ examples: [1] }),
    ),
    totalAmount: v.optional(
      v.pipe(
        v.number(),
        v.description('Total amount for this line item in minor currency units'),
        v.metadata({ examples: [7500] }),
      ),
    ),
    currency: v.pipe(v.string(), v.description('Currency code'), v.metadata({ examples: ['usd'] })),
    lookupKey: v.pipe(
      v.string(),
      v.description('Lookup key identifying the product/pricing'),
      v.metadata({ examples: ['auth_app_payg_seat'] }),
    ),
    startDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Optional start date for the metered period'),
        v.metadata({ examples: ['2025-11-01T00:00:00.000Z'] }),
      ),
    ),
    endDate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Optional end date for the metered period'),
        v.metadata({ examples: ['2025-11-30T23:59:59.999Z'] }),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.number(),
        v.description('Optional limit associated with the line item'),
        v.metadata({ examples: [5] }),
      ),
    ),
    consumption: v.optional(
      v.pipe(
        v.number(),
        v.description('Optional consumption associated with the line item'),
        v.metadata({ examples: [0] }),
      ),
    ),
    unitPrice: v.optional(
      v.pipe(
        v.number(),
        v.description('Unit price for the line item'),
        v.metadata({ examples: [0.05] }),
      ),
    ),
  }),
  v.metadata({ ref: 'detailedInvoicesLineSchema' }),
)

export type DetailedInvoicesLineSchema = v.InferOutput<typeof DetailedInvoicesLineSchemaSchema>

export const DetailedInvoicesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      planPrice: v.optional(
        v.pipe(v.number(), v.description('The plan price'), v.metadata({ examples: [50] })),
      ),
      planCurrency: v.optional(
        v.pipe(
          v.string(),
          v.description('The currency code for the plan price'),
          v.metadata({ examples: ['usd'] }),
        ),
      ),
      invoices: v.pipe(
        v.array(
          v.strictObject({
            invoiceDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the invoice was created'),
              v.metadata({ examples: ['2025-11-01T00:00:00.000Z'] }),
            ),
            dueDate: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('When the invoice is due'),
                v.metadata({ examples: ['2025-11-13T00:00:00.000Z'] }),
              ),
            ),
            periodStart: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Start of the billing period the invoice covers'),
                v.metadata({ examples: ['2025-11-01T00:00:00.000Z'] }),
              ),
            ),
            periodEnd: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('End of the billing period the invoice covers'),
                v.metadata({ examples: ['2025-12-01T00:00:00.000Z'] }),
              ),
            ),
            status: v.pipe(
              v.string(),
              v.description('The current status of the invoice'),
              v.metadata({ examples: ['upcoming'] }),
            ),
            totalAmount: v.pipe(
              v.number(),
              v.description('Total amount for the invoice'),
              v.metadata({ examples: [80] }),
            ),
            subtotal: v.pipe(
              v.number(),
              v.description('Subtotal amount for the invoice'),
              v.metadata({ examples: [70] }),
            ),
            currency: v.pipe(
              v.string(),
              v.description('The currency code for the invoice'),
              v.metadata({ examples: ['usd'] }),
            ),
            taxAmount: v.pipe(
              v.number(),
              v.description('Tax amount for the invoice'),
              v.metadata({ examples: [10] }),
            ),
            taxPercentage: v.pipe(
              v.number(),
              v.description('Tax percentage for the invoice'),
              v.metadata({ examples: [10] }),
            ),
            invoiceURL: v.optional(
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('A URL pointing to where the invoice can be found.'),
                v.metadata({ examples: ['https://invoice.stripe.com/i/acct_.../test_...?'] }),
              ),
            ),
            invoicePDF: v.optional(
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('A link to a PDF-version of the invoice.'),
                v.metadata({
                  examples: ['https://pay.stripe.com/invoice/acct_.../test_.../pdf?s=ap'],
                }),
              ),
            ),
            monthText: v.pipe(
              v.string(),
              v.description('Human-readable month label for the invoice period'),
              v.metadata({ examples: ['November 2025'] }),
            ),
            mainLines: v.pipe(
              v.array(DetailedInvoicesLineSchemaSchema),
              v.description('Primary line items (packages, seats, etc.)'),
            ),
            usageLines: v.pipe(
              v.array(DetailedInvoicesLineSchemaSchema),
              v.description('Usage line items (traffic, consumption usage, overages)'),
            ),
          }),
        ),
        v.description('List of invoices with their line items'),
      ),
    }),
    v.description('Detailed invoices response with nested line items'),
  ),
  v.metadata({ ref: 'detailedInvoicesSchema' }),
)

export type DetailedInvoicesSchema = v.InferOutput<typeof DetailedInvoicesSchemaSchema>

export const MilestoneProgressionSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      sourceMilestone: v.pipe(
        v.string(),
        v.description('The ID of the source milestone'),
        v.metadata({ examples: ['milestone-1'] }),
      ),
      targetMilestone: v.pipe(
        v.string(),
        v.description('The ID of the target milestone'),
        v.metadata({ examples: ['milestone-2'] }),
      ),
      transitionCondition: v.pipe(
        TransitionConditionSchemaSchema,
        v.description('The condition that triggers the transition'),
      ),
    }),
    v.description('A milestone progression configuration'),
  ),
  v.metadata({ ref: 'milestoneProgressionSchema' }),
)

export type MilestoneProgressionSchema = v.InferOutput<typeof MilestoneProgressionSchemaSchema>

export const ChangeMilestoneProgressionSchemaSchema = v.pipe(
  v.pipe(
    v.looseObject({
      targetMilestone: v.pipe(
        v.string(),
        v.description('The ID of the target milestone'),
        v.metadata({ examples: ['11K7NXD655W7R89659K58RE07B'] }),
      ),
      transitionCondition: v.pipe(
        TransitionConditionSchemaSchema,
        v.description('The condition configuration for the transition'),
      ),
    }),
    v.description('Request body to create or update a milestone progression'),
  ),
  v.metadata({ ref: 'changeMilestoneProgressionSchema' }),
)

export type ChangeMilestoneProgressionSchema = v.InferOutput<
  typeof ChangeMilestoneProgressionSchemaSchema
>

export const ApproveUserAccessRequestSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      rootRole: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the root role to assign to the new user.'),
        v.metadata({ examples: [2] }),
      ),
    }),
    v.description('The data required to approve a user access request.'),
  ),
  v.metadata({ ref: 'approveUserAccessRequestSchema' }),
)

export type ApproveUserAccessRequestSchema = v.InferOutput<
  typeof ApproveUserAccessRequestSchemaSchema
>

export const UserAccessRequestSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('The unique ULID identifier for this user access request.'),
        v.metadata({ examples: ['01JB9GGTGQYEQ9D40R17T3YVW1'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('The email address of the user requesting access.'),
        v.metadata({ examples: ['rocky@planet-erid.com'] }),
      ),
      requestedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time of when the user access was requested.'),
        v.metadata({ examples: ['2023-12-27T13:37:00+01:00'] }),
      ),
      imageUrl: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL of the user profile image generated based on the email address.'),
          v.metadata({ examples: ['https://www.gravatar.com/avatar/abc123'] }),
        ),
      ),
    }),
    v.description('An object describing a user access request.'),
  ),
  v.metadata({ ref: 'userAccessRequestSchema' }),
)

export type UserAccessRequestSchema = v.InferOutput<typeof UserAccessRequestSchemaSchema>

export const UserAccessRequestsSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      userAccessRequests: v.pipe(
        v.array(UserAccessRequestSchemaSchema),
        v.description('A list of user access requests.'),
      ),
    }),
    v.description('A response model with a list of user access requests.'),
  ),
  v.metadata({ ref: 'userAccessRequestsSchema' }),
)

export type UserAccessRequestsSchema = v.InferOutput<typeof UserAccessRequestsSchemaSchema>

export const UserAccessLogEntrySchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      user: v.pipe(
        v.strictObject({
          id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the user.'),
            v.metadata({ examples: [123] }),
          ),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description('The name of the user.'),
              v.metadata({ examples: ['John Doe'] }),
            ),
          ),
          username: v.optional(
            v.pipe(
              v.string(),
              v.description('The username of the user.'),
              v.metadata({ examples: ['john'] }),
            ),
          ),
          email: v.optional(
            v.pipe(
              v.string(),
              v.description('The email of the user.'),
              v.metadata({ examples: ['john.doe@example.com'] }),
            ),
          ),
          imageUrl: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The URL of the user profile image, derived from their email (a Gravatar).',
              ),
              v.metadata({
                examples: ['https://gravatar.com/avatar/21232f297a57a5a743894a0e4a801fc3'],
              }),
            ),
          ),
          rootRole: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The id of the user root role — their current role for active users, or the role they held at removal for removed users. Resolve it against the `rootRoles` list on the response.',
              ),
              v.metadata({ examples: [1] }),
            ),
          ),
        }),
        v.description(
          'The user this entry describes. Mirrors the identity fields of an Unleash user so it can be rendered like any other user reference.',
        ),
      ),
      status: v.pipe(
        v.picklist(['added', 'removed']),
        v.description('Whether the user is currently added to the instance, or has been removed.'),
        v.metadata({ examples: ['added'] }),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the user was added to the instance.'),
          v.metadata({ examples: ['2023-12-31T23:59:59.999Z'] }),
        ),
      ),
      removedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'When the user was removed from the instance. Omitted if the user is still active.',
          ),
          v.metadata({ examples: ['2024-01-25T11:42:00.345Z'] }),
        ),
      ),
      performedBy: v.optional(
        v.pipe(
          v.strictObject({
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The id of the acting user.'),
              v.metadata({ examples: [1] }),
            ),
            name: v.optional(
              v.pipe(
                v.string(),
                v.description('The name of the acting user.'),
                v.metadata({ examples: ['John Doe'] }),
              ),
            ),
            imageUrl: v.optional(
              v.pipe(
                v.string(),
                v.description('The profile image URL of the acting user.'),
                v.metadata({
                  examples: ['https://gravatar.com/avatar/21232f297a57a5a743894a0e4a801fc3'],
                }),
              ),
            ),
          }),
          v.description(
            'The user who performed the most recent action on this user (the removal if removed, otherwise the creation). Omitted when the actor is unknown.',
          ),
        ),
      ),
    }),
    v.description(
      'A single user access log entry: when a user was added to and/or removed from the Unleash instance, the role they held, and who performed the action.',
    ),
  ),
  v.metadata({ ref: 'userAccessLogEntrySchema' }),
)

export type UserAccessLogEntrySchema = v.InferOutput<typeof UserAccessLogEntrySchemaSchema>

export const UserAccessLogSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      items: v.pipe(
        v.array(UserAccessLogEntrySchemaSchema),
        v.description('The list of user access log entries.'),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The total number of user access log entries.'),
        v.metadata({ examples: [0] }),
      ),
    }),
    v.description(
      'A paginated list of user access log entries derived from the audit event stream.',
    ),
  ),
  v.metadata({ ref: 'userAccessLogSchema' }),
)

export type UserAccessLogSchema = v.InferOutput<typeof UserAccessLogSchemaSchema>

export const SurveyAnswersSchemaSchema = v.pipe(
  v.pipe(
    v.record(
      v.string(),
      v.union([
        v.number(),
        v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(200))), v.maxLength(20)),
        v.pipe(v.string(), v.maxCodePoints(2000)),
      ]),
    ),
    v.description(
      'Answers keyed by question id of at most 255 characters. Free text is a string, a rating is a number and a multiple choice is a list of strings.',
    ),
    v.metadata({ examples: [{ satisfaction: 4, why: 'Fast', areas: ['Speed'] }] }),
  ),
  v.metadata({ ref: 'surveyAnswersSchema' }),
)

export type SurveyAnswersSchema = v.InferOutput<typeof SurveyAnswersSchemaSchema>

export const CreateSurveyResponseSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      surveyVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'The version of the survey the answers were given to, so responses stay comparable when questions change.',
        ),
        v.metadata({ examples: [1] }),
      ),
      environmentId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('The environment the survey was answered in.'),
        v.metadata({ examples: ['production'] }),
      ),
      respondentId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Identifies the respondent across responses.'),
          v.metadata({ examples: ['8c4b2f1e'] }),
        ),
      ),
      answers: SurveyAnswersSchemaSchema,
    }),
    v.description('A response to a survey.'),
  ),
  v.metadata({ ref: 'createSurveyResponseSchema' }),
)

export type CreateSurveyResponseSchema = v.InferOutput<typeof CreateSurveyResponseSchemaSchema>

export const SurveyQuestionSchemaSchema = v.pipe(
  v.pipe(
    v.union([
      v.strictObject({
        id: v.pipe(
          v.string(),
          v.description('Identifies the question. Answers are keyed by it.'),
          v.metadata({ examples: ['ease'] }),
        ),
        prompt: v.pipe(
          v.string(),
          v.description('The question shown to the respondent.'),
          v.metadata({ examples: ['How easy was it?'] }),
        ),
        required: v.pipe(
          v.boolean(),
          v.description('Whether the respondent must answer the question.'),
          v.metadata({ examples: [true] }),
        ),
        type: v.pipe(v.literal('free-text'), v.metadata({ examples: ['free-text'] })),
      }),
      v.strictObject({
        id: v.pipe(
          v.string(),
          v.description('Identifies the question. Answers are keyed by it.'),
          v.metadata({ examples: ['ease'] }),
        ),
        prompt: v.pipe(
          v.string(),
          v.description('The question shown to the respondent.'),
          v.metadata({ examples: ['How easy was it?'] }),
        ),
        required: v.pipe(
          v.boolean(),
          v.description('Whether the respondent must answer the question.'),
          v.metadata({ examples: [true] }),
        ),
        type: v.pipe(v.literal('rating'), v.metadata({ examples: ['rating'] })),
        scale: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(10)),
          v.description('The highest rating a respondent can give.'),
          v.metadata({ examples: [5] }),
        ),
      }),
      v.strictObject({
        id: v.pipe(
          v.string(),
          v.description('Identifies the question. Answers are keyed by it.'),
          v.metadata({ examples: ['ease'] }),
        ),
        prompt: v.pipe(
          v.string(),
          v.description('The question shown to the respondent.'),
          v.metadata({ examples: ['How easy was it?'] }),
        ),
        required: v.pipe(
          v.boolean(),
          v.description('Whether the respondent must answer the question.'),
          v.metadata({ examples: [true] }),
        ),
        type: v.pipe(v.literal('multi-choice'), v.metadata({ examples: ['multi-choice'] })),
        options: v.pipe(
          v.pipe(
            v.array(v.pipe(v.string(), v.minCodePoints(1))),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description('The options a respondent can choose from.'),
          v.metadata({ examples: [['Developer', 'PM', 'Other']] }),
        ),
      }),
    ]),
    v.description(
      'A question of a survey. Free text is answered with a string, a rating with a number from 1 to the scale and a multiple choice with a list of the options.',
    ),
    v.metadata({
      examples: [
        { id: 'ease', type: 'rating', prompt: 'How easy was it?', required: true, scale: 5 },
      ],
    }),
  ),
  v.metadata({ ref: 'surveyQuestionSchema' }),
)

export type SurveyQuestionSchema = v.InferOutput<typeof SurveyQuestionSchemaSchema>

export const SurveyResponseSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('The id of the response.'),
        v.metadata({ examples: ['01JA8Z3K2M4N5P6Q7R8S9T0V1W'] }),
      ),
      surveyVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          'The version of the survey the answers were given to. Questions may have changed since.',
        ),
        v.metadata({ examples: [1] }),
      ),
      respondentId: v.pipe(
        v.nullable(v.string()),
        v.description('Identifies the respondent across responses. Null for anonymous responses.'),
        v.metadata({ examples: ['8c4b2f1e'] }),
      ),
      answers: SurveyAnswersSchemaSchema,
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the response was submitted.'),
        v.metadata({ examples: ['2026-10-14T15:20:11.000Z'] }),
      ),
    }),
    v.description('A submitted response to a survey.'),
  ),
  v.metadata({ ref: 'surveyResponseSchema' }),
)

export type SurveyResponseSchema = v.InferOutput<typeof SurveyResponseSchemaSchema>

export const SurveyResponsesPageSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The number of responses matching the filters, across all pages.'),
        v.metadata({ examples: [120] }),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The applied number of matching responses skipped.'),
        v.metadata({ examples: [0] }),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The applied maximum number of responses returned.'),
        v.metadata({ examples: [50] }),
      ),
      responses: v.pipe(
        v.array(SurveyResponseSchemaSchema),
        v.description('The responses in this page, newest first.'),
      ),
    }),
    v.description('The requested page of the responses matching the filters.'),
  ),
  v.metadata({ ref: 'surveyResponsesPageSchema' }),
)

export type SurveyResponsesPageSchema = v.InferOutput<typeof SurveyResponsesPageSchemaSchema>

export const SurveyResponsesSchemaSchema = v.pipe(
  v.pipe(
    v.strictObject({
      surveyName: v.pipe(
        v.string(),
        v.description('The name of the flag that delivers the survey.'),
        v.metadata({ examples: ['survey-flag-creation'] }),
      ),
      project: v.pipe(
        v.string(),
        v.description('The project of the flag that delivers the survey.'),
        v.metadata({ examples: ['default'] }),
      ),
      archived: v.pipe(
        v.boolean(),
        v.description('Whether the flag that delivers the survey is archived.'),
        v.metadata({ examples: [false] }),
      ),
      survey: v.pipe(
        v.nullable(
          v.strictObject({
            title: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The title of the survey. Null when the survey definition does not set one.',
              ),
              v.metadata({ examples: ['How was creating your flag?'] }),
            ),
            description: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The description of the survey. Null when the survey definition does not set one.',
              ),
              v.metadata({ examples: ['Three quick questions.'] }),
            ),
            questions: v.pipe(
              v.array(SurveyQuestionSchemaSchema),
              v.description('The current questions of the survey.'),
            ),
          }),
        ),
        v.description(
          'The current definition of the survey, read from the variant payload of the flag. Null when no strategy variant holds a valid survey definition.',
        ),
      ),
      page: SurveyResponsesPageSchemaSchema,
    }),
    v.description(
      'A survey with its current questions and its responses matching the filters, newest first.',
    ),
  ),
  v.metadata({ ref: 'surveyResponsesSchema' }),
)

export type SurveyResponsesSchema = v.InferOutput<typeof SurveyResponsesSchemaSchema>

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
