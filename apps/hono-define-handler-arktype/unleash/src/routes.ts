import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AddonCreateUpdateSchemaSchema = type({
  provider: type('string').describe(
    'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
  ),
  'description?': type('string').describe('A description of the addon.'),
  enabled: type('boolean').describe('Whether the addon should be enabled or not.'),
  parameters: type({ '[string]': 'unknown' }).describe(
    'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
  ),
  events: type('string[]').describe('The event types that will trigger this specific addon.'),
  'projects?': type('string[]').describe(
    'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
  ),
  'environments?': type('string[]').describe(
    'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
  ),
}).describe(
  'Data required to create or update an [Unleash addon](https://docs.getunleash.io/integrate) instance.',
)

export type AddonCreateUpdateSchema = typeof AddonCreateUpdateSchemaSchema.infer

export const AddonParameterSchemaSchema = type({
  name: type('string').describe(
    'The name of the parameter as it is used in code. References to this parameter should use this value.',
  ),
  displayName: type('string').describe(
    'The name of the parameter as it is shown to the end user in the Admin UI.',
  ),
  type: type('string').describe(
    'The type of the parameter. Corresponds roughly to [HTML `input` field types](https://developer.mozilla.org/docs/Web/HTML/Element/Input#input_types). Multi-line input fields are indicated as `textfield` (equivalent to the HTML `textarea` tag). Collections of user-defined key-value pairs are indicated as `keyvaluepairs`.',
  ),
  'description?': type('string').describe(
    'A description of the parameter. This should explain to the end user what the parameter is used for.',
  ),
  'placeholder?': type('string').describe(
    'The default value for this parameter. This value is used if no other value is provided.',
  ),
  required: type('boolean').describe(
    'Whether this parameter is required or not. If a parameter is required, you must give it a value when you create the addon. If it is not required it can be left out. It may receive a default value in those cases. Parameters of type `keyvaluepairs` ignore this attribute.',
  ),
  sensitive: type('boolean').describe(
    'Indicates whether this parameter is **sensitive** or not. Unleash will not return sensitive parameters to API requests. It will instead use a number of asterisks to indicate that a value is set, e.g. "******". The number of asterisks does not correlate to the parameter\'s value. Parameters of type `keyvaluepairs` ignore this attribute.',
  ),
  '+': 'reject',
}).describe('An addon parameter definition.')

export type AddonParameterSchema = typeof AddonParameterSchemaSchema.infer

export const AddonSchemaSchema = type({
  id: type('number.integer >= 1').describe("The addon's unique identifier."),
  provider: type('string').describe('The addon provider, such as "webhook" or "slack".'),
  description: type('string | null').describe(
    'A description of the addon. `null` if no description exists.',
  ),
  enabled: type('boolean').describe('Whether the addon is enabled or not.'),
  parameters: type({ '[string]': 'unknown' }).describe(
    'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose.',
  ),
  events: type('string[]').describe('The event types that trigger this specific addon.'),
  'projects?': type('string[]').describe(
    'The projects that this addon listens to events from. An empty list means it listens to events from **all** projects.',
  ),
  'environments?': type('string[]').describe(
    'The list of environments that this addon listens to events from. An empty list means it listens to events from **all** environments.',
  ),
}).describe(
  "An [addon](https://docs.getunleash.io/integrate) instance description. Contains data about what kind of provider it uses, whether it's enabled or not, what events it listens for, and more.",
)

export type AddonSchema = typeof AddonSchemaSchema.infer

export const TagTypeSchemaSchema = type({
  name: type('string').describe('The name of the tag type.'),
  'description?': type('string').describe('The description of the tag type.'),
  'icon?': type('string | null').describe('The icon of the tag type.'),
  'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
    .or('null')
    .describe('The hexadecimal color code for the tag type.'),
  '+': 'reject',
}).describe('A tag type.')

export type TagTypeSchema = typeof TagTypeSchemaSchema.infer

export const AddonTypeSchemaSchema = type({
  name: type('string').describe(
    "The name of the addon type. When creating new addons, this goes in the payload's `type` field.",
  ),
  displayName: type('string').describe(
    "The addon type's name as it should be displayed in the admin UI.",
  ),
  documentationUrl: type('string').describe(
    'A URL to where you can find more information about using this addon type.',
  ),
  description: type('string').describe('A description of the addon type.'),
  'howTo?': type('string').describe(
    'A long description of how to use this addon type. This will be displayed on the top of configuration page. Can contain markdown.',
  ),
  'tagTypes?': type(TagTypeSchemaSchema)
    .array()
    .describe(
      'A list of [Unleash tag types](https://docs.getunleash.io/concepts/feature-flags#tags) that this addon uses. These tags will be added to the Unleash instance when an addon of this type is created.',
    ),
  'parameters?': type(AddonParameterSchemaSchema)
    .array()
    .describe(
      "The addon provider's parameters. Use these to configure an addon of this provider type. Items with `required: true` must be provided.",
    ),
  'events?': type('string[]').describe(
    'All the [event types](https://docs.getunleash.io/concepts/events#event-types) that are available for this addon provider.',
  ),
  'installation?': type({
    url: type('string').describe(
      'A URL to where the addon configuration should redirect to install addons of this type.',
    ),
    'title?': type('string').describe(
      'The title of the installation configuration. This will be displayed to the user when installing addons of this type.',
    ),
    'helpText?': type('string').describe(
      'The help text of the installation configuration. This will be displayed to the user when installing addons of this type.',
    ),
    '+': 'reject',
  }).describe('The installation configuration for this addon type.'),
  'serverInstallation?': type({
    path: type('string').describe(
      "The path of the installation, relative to `/api/admin/integrations`. On a project's integrations page the button adds the project as a `project` query parameter.",
    ),
    'title?': type('string').describe(
      'The title of the installation. This will be displayed to the user when installing addons of this type.',
    ),
    'helpText?': type('string').describe(
      'The help text of the installation. This will be displayed to the user when installing addons of this type.',
    ),
    '+': 'reject',
  }).describe(
    "This is an experimental property. It may change or be removed as we work on it. Please don't depend on it yet. An installation that Unleash handles itself: the install button opens `path` in the same tab, with the non-sensitive parameters filled in the form as `parameters[name]` query parameters.",
  ),
  'fixedEvents?': type('boolean').describe(
    "This is an experimental property. It may change or be removed as we work on it. Please don't depend on it yet. Whether every addon of this type listens to all of its `events`. Hides filter from the form.",
  ),
  'environmentIndependent?': type('boolean').describe(
    "This is an experimental property. It may change or be removed as we work on it. Please don't depend on it yet. Whether the events of this addon type are independent of environments, so that no environment filter is offered.",
  ),
  'alerts?': type(
    type({
      type: type("'success' | 'info' | 'warning' | 'error'").describe(
        'The type of alert. This determines the color of the alert.',
      ),
      text: type('string').describe(
        'The text of the alert. This is what will be displayed to the user.',
      ),
      'link?': type({
        url: type('string').describe('The URL of the link.'),
        'title?': type('string | null').describe('The display title of the link.'),
        '+': 'reject',
      }).describe('An optional link to display at the end of the alert text.'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('A list of alerts to display to the user when installing addons of this type.'),
  'deprecated?': type('string').describe(
    'This should be used to inform the user that this addon type is deprecated and should not be used. Deprecated addons will show a badge with this information on the UI.',
  ),
  '+': 'reject',
}).describe(
  'An addon provider. Defines a specific addon type and what the end user must configure when creating a new addon of that type.',
)

export type AddonTypeSchema = typeof AddonTypeSchemaSchema.infer

export const AddonsSchemaSchema = type({
  addons: type(AddonSchemaSchema)
    .array()
    .describe('All the addons that exist on this instance of Unleash.'),
  providers: type(AddonTypeSchemaSchema)
    .array()
    .describe(
      'A list of  all available addon providers, along with their parameters and descriptions.',
    ),
}).describe(
  'An object containing two things:\n1. A list of all [addons](https://docs.getunleash.io/integrate) defined on this Unleash instance\n2. A list of all addon providers defined on this instance',
)

export type AddonsSchema = typeof AddonsSchemaSchema.infer

export const AdminCountSchemaSchema = type({
  password: type('number').describe('Total number of admins that have a password set.'),
  noPassword: type('number').describe(
    'Total number of admins that do not have a password set. May be SSO, but may also be users that did not set a password yet.',
  ),
  service: type('number').describe(
    'Total number of service accounts that have the admin root role.',
  ),
  '+': 'reject',
}).describe('Contains total admin counts for an Unleash instance.')

export type AdminCountSchema = typeof AdminCountSchemaSchema.infer

export const AdminFeaturesQuerySchemaSchema = type({
  'tag?': type(type('string').and(/\w+:\w+/))
    .array()
    .describe('Used to filter by tags. For each entry, a TAGTYPE:TAGVALUE is expected'),
  'namePrefix?': type('string').describe(
    'A case-insensitive prefix filter for the names of feature flags',
  ),
  '+': 'reject',
}).describe('Query parameters used to modify the list of features returned.')

export type AdminFeaturesQuerySchema = typeof AdminFeaturesQuerySchemaSchema.infer

export const ConstraintSchemaSchema = type({
  contextName: type('string').describe(
    'The name of the context field that this constraint should apply to.',
  ),
  operator: type
    .enumerated(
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
    )
    .describe(
      'The operator to use when evaluating this constraint. For more information about the various operators, refer to [the strategy constraint operator documentation](https://docs.getunleash.io/concepts/activation-strategies#constraint-operators).',
    ),
  'caseInsensitive?': type('boolean').describe(
    'Whether the operator should be case sensitive or not. Defaults to `false` (being case sensitive).',
  ),
  'inverted?': type('boolean').describe(
    'Whether the result should be negated or not. If `true`, will turn a `true` result into a `false` result and vice versa.',
  ),
  'values?': type('string[]').describe(
    'The context values that should be used for constraint evaluation. Use this property instead of `value` for properties that accept multiple values.',
  ),
  'value?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The context value that should be used for constraint evaluation. Use this property instead of `values` for properties that only accept single values.',
    ),
  '+': 'reject',
}).describe(
  'A strategy constraint. For more information, refer to [the strategy constraint reference documentation](https://docs.getunleash.io/concepts/activation-strategies#constraints)',
)

export type ConstraintSchema = typeof ConstraintSchemaSchema.infer

export const AdminSegmentSchemaSchema = type({
  id: type('number.integer >= 0').describe('The ID of this segment'),
  name: type('string').describe('The name of this segment'),
  'description?': type('string | null').describe('The description for this segment'),
  constraints: type(ConstraintSchemaSchema)
    .array()
    .describe('The list of constraints that are used in this segment'),
  'usedInFeatures?': type('number.integer >= 0 | null').describe(
    'The number of feature flags that use this segment. The number also includes the any flags with pending change requests that would add this segment.',
  ),
  'usedInProjects?': type('number.integer >= 0 | null').describe(
    'The number of projects that use this segment. The number includes any projects with pending change requests that would add this segment.',
  ),
  'project?': type('string | null').describe(
    'The project the segment belongs to. Only present if the segment is a project-specific segment.',
  ),
  'createdBy?': type('string | null').describe("The creator's email or username"),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the segment was created'),
  '+': 'reject',
}).describe('A description of a [segment](https://docs.getunleash.io/concepts/segments)')

export type AdminSegmentSchema = typeof AdminSegmentSchemaSchema.infer

export const SdkFlatContextSchemaSchema = type({
  appName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the application.'),
  'currentTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
  ),
  'environment?': type('string').describe('The environment the app is running in.'),
  'remoteAddress?': type('string').describe("The app's IP address"),
  'sessionId?': type('string').describe('An identifier for the current session'),
  'userId?': type('string').describe('An identifier for the current user'),
  '+': 'delete',
}).describe('The Unleash context with flattened properties')

export type SdkFlatContextSchema = typeof SdkFlatContextSchemaSchema.infer

export const OverrideSchemaSchema = type({
  contextName: type('string').describe('The name of the context field used to determine overrides'),
  values: type('string[]').describe('Which values that should be overriden'),
  '+': 'reject',
}).describe(
  'An override for deciding which variant should be assigned to a user based on the context name',
)

export type OverrideSchema = typeof OverrideSchemaSchema.infer

export const VariantSchemaSchema = type({
  name: type('string').describe('The variants name. Is unique for this feature flag'),
  weight: type('number >= 0 & number <= 1000').describe(
    'The weight is the likelihood of any one user getting this variant. It is a number between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
  ),
  'weightType?': type("'variable' | 'fix'").describe(
    'Set to fix if this variant must have exactly the weight allocated to it. If the type is variable, the weight will adjust so that the total weight of all variants adds up to 1000',
  ),
  'stickiness?': type('string').describe(
    '[Stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) is how Unleash guarantees that the same user gets the same variant every time',
  ),
  'payload?': type({
    type: type("'json' | 'csv' | 'string' | 'number'").describe(
      'The type of the value. Commonly used types are string, number, json and csv.',
    ),
    value: type('string').describe('The actual value of payload'),
    '+': 'reject',
  }).describe('Extra data configured for this variant'),
  'overrides?': type(OverrideSchemaSchema)
    .array()
    .describe(
      'Overrides assigning specific variants to specific users. The weighting system automatically assigns users to specific groups for you, but any overrides in this list will take precedence.',
    ),
  '+': 'reject',
}).describe(
  'A variant allows for further separation of users into segments. See [our excellent documentation](https://docs.getunleash.io/concepts/feature-flag-variants#what-are-variants) for a more detailed description',
)

export type VariantSchema = typeof VariantSchemaSchema.infer

export const PlaygroundConstraintSchemaSchema = type({
  contextName: type('string').describe(
    'The name of the context field that this constraint should apply to.',
  ),
  operator: type
    .enumerated(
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
    )
    .describe(
      'The operator to use when evaluating this constraint. For more information about the various operators, refer to [the strategy constraint operator documentation](https://docs.getunleash.io/concepts/activation-strategies#constraint-operators).',
    ),
  'caseInsensitive?': type('boolean').describe(
    'Whether the operator should be case sensitive or not. Defaults to `false` (being case sensitive).',
  ),
  'inverted?': type('boolean').describe(
    'Whether the result should be negated or not. If `true`, will turn a `true` result into a `false` result and vice versa.',
  ),
  'values?': type('string[]').describe(
    'The context values that should be used for constraint evaluation. Use this property instead of `value` for properties that accept multiple values.',
  ),
  'value?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The context value that should be used for constraint evaluation. Use this property instead of `values` for properties that only accept single values.',
    ),
  result: type('boolean').describe('Whether this was evaluated as true or false.'),
  '+': 'reject',
}).describe(
  'A strategy constraint. For more information, refer to [the strategy constraint reference documentation](https://docs.getunleash.io/concepts/activation-strategies#constraints)',
)

export type PlaygroundConstraintSchema = typeof PlaygroundConstraintSchemaSchema.infer

export const PlaygroundSegmentSchemaSchema = type({
  id: type('number.integer').describe("The segment's id."),
  name: type('string').describe('The name of the segment.'),
  result: type('boolean').describe('Whether this was evaluated as true or false.'),
  constraints: type(PlaygroundConstraintSchemaSchema)
    .array()
    .describe('The list of constraints in this segment.'),
  '+': 'reject',
}).describe('The evaluated result of a segment as used by the Playground.')

export type PlaygroundSegmentSchema = typeof PlaygroundSegmentSchemaSchema.infer

export const ParametersSchemaSchema = type({ '[string]': 'string' }).describe(
  'A list of parameters for a strategy',
)

export type ParametersSchema = typeof ParametersSchemaSchema.infer

export const PlaygroundStrategySchemaSchema = type({
  name: type('string').describe("The strategy's name."),
  'title?': type('string').describe("Description of the feature's purpose."),
  id: type('string').describe("The strategy's id."),
  result: type(
    type({
      evaluationStatus: type("'incomplete' | 'unevaluated'").describe(
        "Signals that this strategy could not be evaluated. This is most likely because you're using a custom strategy that Unleash doesn't know about. The `unevaluated` result is also returned if the strategy is disabled.",
      ),
      enabled: type("false | 'unknown'").describe(
        "Whether this strategy resolves to `false` or if it might resolve to `true`. Because Unleash can't evaluate the strategy, it can't say for certain whether it will be `true`, but if you have failing constraints or segments, it _can_ determine that your strategy would be `false`.",
      ),
      '+': 'reject',
    }),
  )
    .or(
      type({
        evaluationStatus: type("'complete'").describe(
          'Signals that this strategy was evaluated successfully.',
        ),
        enabled: type('boolean').describe('Whether this strategy evaluates to true or not.'),
        'variant?': type(
          type({
            name: type('string').describe(
              "The variant's name. If there is no variant or if the toggle is disabled, this will be `disabled`",
            ),
            enabled: type('boolean').describe(
              "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
            ),
            'payload?': type({
              type: type("'json' | 'csv' | 'string' | 'number'").describe(
                'The format of the payload.',
              ),
              value: type('string').describe('The payload value stringified.'),
              '+': 'reject',
            }).describe('An optional payload attached to the variant.'),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe(
            "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of the feature's defined variants.",
          ),
        'variants?': type(VariantSchemaSchema).array().describe('The feature variants.'),
        '+': 'reject',
      }),
    )
    .describe(
      "The strategy's evaluation result. If the strategy is a custom strategy that Unleash can't evaluate, `evaluationStatus` will be `unknown`. Otherwise, it will be `true` or `false`",
    ),
  disabled: type('boolean | null').describe(
    "The strategy's status. Disabled strategies are not evaluated",
  ),
  segments: type(PlaygroundSegmentSchemaSchema)
    .array()
    .describe("The strategy's segments and their evaluation results."),
  constraints: type(PlaygroundConstraintSchemaSchema)
    .array()
    .describe("The strategy's constraints and their evaluation results."),
  parameters: ParametersSchemaSchema.describe(
    "The strategy's constraints and their evaluation results.",
  ),
  links: type({ edit: 'string' }).describe(
    'A set of links to actions you can perform on this strategy',
  ),
  '+': 'reject',
}).describe('An evaluated feature flag strategy as used by the Playground')

export type PlaygroundStrategySchema = typeof PlaygroundStrategySchemaSchema.infer

export const AdvancedPlaygroundEnvironmentFeatureSchemaSchema = type({
  name: type('string').describe("The feature's name."),
  environment: type('string').describe("The feature's environment."),
  context: SdkFlatContextSchemaSchema.describe('The context to use when evaluating flags'),
  projectId: type('string').describe('The ID of the project that contains this feature.'),
  strategies: type({
    result: type("boolean | 'unknown'").describe(
      "The cumulative results of all the feature's strategies. Can be `true`,\n                                  `false`, or `unknown`.\n                                  This property will only be `unknown`\n                                  if one or more of the strategies can't be fully evaluated and the rest of the strategies\n                                  all resolve to `false`.",
    ),
    data: type(PlaygroundStrategySchemaSchema)
      .array()
      .describe('The strategies that apply to this feature.'),
    '+': 'reject',
  }).describe("Feature's applicable strategies and cumulative results of the strategies"),
  isEnabledInCurrentEnvironment: type('boolean').describe(
    'Whether the feature is active and would be evaluated in the provided environment in a normal SDK context.',
  ),
  isEnabled: type('boolean').describe(
    "Whether this feature is enabled or not in the current environment.\n                          If a feature can't be fully evaluated (that is, `strategies.result` is `unknown`),\n                          this will be `false` to align with how client SDKs treat unresolved feature states.",
  ),
  variant: type(
    type({
      name: type('string').describe(
        "The variant's name. If there is no variant or if the flag is disabled, this will be `disabled`",
      ),
      enabled: type('boolean').describe(
        "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
      ),
      'payload?': type({
        type: type('string').describe('The format of the payload.'),
        value: type('string').describe('The payload value stringified.'),
        '+': 'reject',
      }).describe('An optional payload attached to the variant.'),
      'feature_enabled?': type('boolean').describe(
        'Whether the feature is enabled or not. If the feature is disabled, this property will be `false`',
      ),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe(
      "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of the feature's defined variants.",
    ),
  variants: type(VariantSchemaSchema).array().describe('The feature variants.'),
  '+': 'reject',
}).describe('A simplified feature flag model intended for the Unleash playground.')

export type AdvancedPlaygroundEnvironmentFeatureSchema =
  typeof AdvancedPlaygroundEnvironmentFeatureSchemaSchema.infer

export const AdvancedPlaygroundFeatureSchemaSchema = type({
  name: type('string').describe("The feature's name."),
  projectId: type('string').describe('The ID of the project that contains this feature.'),
  environments: type({
    '[string]': type(AdvancedPlaygroundEnvironmentFeatureSchemaSchema).array(),
  }).describe('The lists of features that have been evaluated grouped by environment.'),
  '+': 'reject',
}).describe('A simplified feature flag model intended for the Unleash playground.')

export type AdvancedPlaygroundFeatureSchema = typeof AdvancedPlaygroundFeatureSchemaSchema.infer

export const SdkContextSchemaSchema = type({
  appName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the application.'),
  'currentTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
  ),
  'environment?': type('string').describe('The environment the app is running in.'),
  'properties?': type({ '[string]': 'string' }).describe('Additional Unleash context properties'),
  'remoteAddress?': type('string').describe("The app's IP address"),
  'sessionId?': type('string').describe('An identifier for the current session'),
  'userId?': type('string').describe('An identifier for the current user'),
  '+': 'delete',
}).describe('The Unleash context as modeled in client SDKs')

export type SdkContextSchema = typeof SdkContextSchemaSchema.infer

export const AdvancedPlaygroundRequestSchemaSchema = type({
  environments: type(
    type(
      type('string')
        .and(/^[a-zA-Z0-9~_.-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe('The environments to evaluate toggles in.'),
  'projects?': type(type('string[]').describe('A list of projects to check for toggles in.'))
    .or(type("'*'").describe('Check toggles in all projects.'))
    .describe('A list of projects to check for toggles in.'),
  context: SdkContextSchemaSchema,
}).describe(
  'Data for the playground API to evaluate toggles in advanced mode with environment and context multi selection',
)

export type AdvancedPlaygroundRequestSchema = typeof AdvancedPlaygroundRequestSchemaSchema.infer

export const AdvancedPlaygroundResponseSchemaSchema = type({
  input: AdvancedPlaygroundRequestSchemaSchema.describe(
    'The given input used to evaluate the features.',
  ),
  features: type(AdvancedPlaygroundFeatureSchemaSchema)
    .array()
    .describe('The list of features that have been evaluated.'),
  'warnings?': type({
    'invalidContextProperties?': type('string[]').describe(
      'A list of top-level context properties that were provided as input that are not valid due to being the wrong type.',
    ),
  }).describe('Warnings that occurred during evaluation.'),
  '+': 'reject',
}).describe('The state of all features given the provided input.')

export type AdvancedPlaygroundResponseSchema = typeof AdvancedPlaygroundResponseSchemaSchema.infer

export const ApiTokenSchemaSchema = type({
  'appName?': type('string').describe(
    'The immutable appName of the explicitly associated Application, when configured.',
  ),
  'secret?': type('string | null').describe('The token used for authentication.'),
  tokenName: type('string').describe('A unique name for this particular token'),
  type: type("'client' | 'admin' | 'frontend' | 'backend'").describe('The type of API token'),
  'environment?': type('string').describe('The environment the token has access to.'),
  'project?': type('string').describe('The project this token belongs to.'),
  projects: type('string[]').describe(
    'The list of projects this token has access to. If the token has access to specific projects they will be listed here. If the token has access to all projects it will be represented as `[*]`',
  ),
  'expiresAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe("The token's expiration date. NULL if the token doesn't have an expiration set."),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the token was created.'),
  'seenAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the token was last seen/used to authenticate with. NULL if the token has not yet been used for authentication.',
    ),
  'alias?': type('string | null').describe(
    "Alias is no longer in active use and will often be NULL. It's kept around as a way of allowing old proxy tokens created with the old metadata format to keep working.",
  ),
  'secure?': type('boolean | null').describe(
    'True if using the new api token format. This means copy token will no longer work',
  ),
  '+': 'reject',
}).describe(
  'An overview of an [Unleash API token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys).',
)

export type ApiTokenSchema = typeof ApiTokenSchemaSchema.infer

export const ApiTokensSchemaSchema = type({
  tokens: type(ApiTokenSchemaSchema).array().describe('A list of Unleash API tokens.'),
  '+': 'reject',
}).describe(
  'An object with [Unleash API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys)',
)

export type ApiTokensSchema = typeof ApiTokensSchemaSchema.infer

export const ApplicationCreatedSchemaSchema = type({
  appName: type('string').describe('The name SDKs report and tokens link to.'),
  description: type('string | null').describe('What the application does.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the application was created.'),
  '+': 'reject',
}).describe('An application that was created in Unleash.')

export type ApplicationCreatedSchema = typeof ApplicationCreatedSchemaSchema.infer

export const ApplicationEnvironmentInstancesSchemaSchema = type({
  instances: type(
    type({
      instanceId: type('string').describe(
        'A unique identifier identifying the instance of the application running the SDK. Often changes based on execution environment. For instance: two pods in Kubernetes will have two different instanceIds',
      ),
      'sdkVersion?': type('string | null').describe(
        'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
      ),
      'clientIp?': type('string | null').describe(
        'An IP address identifying the instance of the application running the SDK',
      ),
      'lastSeen?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The last time the application environment instance was seen'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('A list of instances'),
  '+': 'reject',
}).describe(
  'Data about an application environment instances that are connected to Unleash via an SDK.',
)

export type ApplicationEnvironmentInstancesSchema =
  typeof ApplicationEnvironmentInstancesSchemaSchema.infer

export const ApplicationEnvironmentIssuesSchemaSchema = type({
  missingFeatures: type('string[]').describe('The list of features that are missing in Unleash'),
  outdatedSdks: type('string[]').describe('The list of used SDKs that are outdated'),
  '+': 'reject',
}).describe('This list of issues that might be wrong with the application')

export type ApplicationEnvironmentIssuesSchema =
  typeof ApplicationEnvironmentIssuesSchemaSchema.infer

export const ApplicationOverviewEnvironmentSchemaSchema = type({
  name: type('string').describe('Name of the application environment'),
  instanceCount: type('number').describe('The number of instances of the application environment'),
  sdks: type('string[]').describe('SDKs used in the application environment'),
  frontendSdks: type('string[]').describe('Frontend SDKs used in the application environment'),
  backendSdks: type('string[]').describe('Backend SDKs used in the application environment'),
  lastSeen: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The last time the application environment was seen'),
  issues: ApplicationEnvironmentIssuesSchemaSchema.describe(
    'This list of issues that might be wrong with the application',
  ),
  '+': 'reject',
}).describe('Data about an application environment')

export type ApplicationOverviewEnvironmentSchema =
  typeof ApplicationOverviewEnvironmentSchemaSchema.infer

export const ApplicationOverviewIssuesSchemaSchema = type({
  missingStrategies: type('string[]').describe(
    'The list of strategies that are missing from Unleash',
  ),
  '+': 'reject',
}).describe('This list of issues that might be wrong with the application')

export type ApplicationOverviewIssuesSchema = typeof ApplicationOverviewIssuesSchemaSchema.infer

export const ApplicationOverviewSchemaSchema = type({
  projects: type('string[]').describe('The list of projects the application has been using.'),
  featureCount: type('number').describe('The number of features the application has been using.'),
  environments: type(ApplicationOverviewEnvironmentSchemaSchema)
    .array()
    .describe('The list of environments the application has been using.'),
  issues: ApplicationOverviewIssuesSchemaSchema.describe(
    'This list of issues that might be wrong with the application',
  ),
  '+': 'reject',
}).describe("Data about an application that's connected to Unleash via an SDK.")

export type ApplicationOverviewSchema = typeof ApplicationOverviewSchemaSchema.infer

export const ApplicationUsageSchemaSchema = type({
  project: type('string').describe('Name of the project'),
  environments: type('string[]').describe('Which environments have been accessed in this project.'),
  '+': 'reject',
}).describe('Data about an project that have been used by applications.')

export type ApplicationUsageSchema = typeof ApplicationUsageSchemaSchema.infer

export const ApplicationSchemaSchema = type({
  appName: type('string').describe('Name of the application'),
  'sdkVersion?': type('string').describe(
    'Which SDK and version the application reporting uses. Typically represented as `<identifier>:<version>`',
  ),
  'strategies?': type('string[]').describe(
    'Which [strategies](https://docs.getunleash.io/concepts#activation-strategies) the application has loaded. Useful when trying to figure out if your [custom strategy](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) has been loaded in the SDK',
  ),
  'description?': type('string').describe(
    'Extra information added about the application reporting the metrics. Only present if added via the Unleash Admin interface',
  ),
  'url?': type('string').describe(
    'A link to reference the application reporting the metrics. Could for instance be a GitHub link to the repository of the application',
  ),
  'color?': type('string').describe(
    "The CSS color that is used to color the application's entry in the application list",
  ),
  'icon?': type('string').describe(
    "An URL to an icon file to be used for the applications's entry in the application list",
  ),
  'usage?': type(ApplicationUsageSchemaSchema)
    .array()
    .describe('The list of projects the application has been using.'),
  '+': 'reject',
}).describe("Data about an application that's connected to Unleash via an SDK.")

export type ApplicationSchema = typeof ApplicationSchemaSchema.infer

export const ApplicationsSchemaSchema = type({
  total: type('number.integer').describe('The total number of project applications.'),
  applications: type(ApplicationSchemaSchema)
    .array()
    .describe('The list of applications that have connected to this Unleash instance.'),
  '+': 'reject',
}).describe(
  'An object containing a list of applications that have connected to Unleash via an SDK.',
)

export type ApplicationsSchema = typeof ApplicationsSchemaSchema.infer

export const BatchFeaturesSchemaSchema = type({
  features: type('string[]').describe('List of feature flag names'),
}).describe('A list of feature flag names for batch operations')

export type BatchFeaturesSchema = typeof BatchFeaturesSchemaSchema.infer

export const BatchStaleSchemaSchema = type({
  features: type(type('string').describe('A feature name'))
    .array()
    .describe('A list of features to mark as (not) stale'),
  stale: type('boolean').describe(
    'Whether the list of features should be marked as stale or not stale. If `true`, the features will be marked as stale. If `false`, the features will be marked as not stale.',
  ),
}).describe(
  'A list of features to operate on and whether they should be marked as stale or as not stale.',
)

export type BatchStaleSchema = typeof BatchStaleSchemaSchema.infer

export const DateSchemaSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('An [RFC-3339](https://www.rfc-editor.org/rfc/rfc3339.html)-compliant timestamp.'),
)
  .or(
    type('number.integer').describe('A [UNIX timestamp](https://en.wikipedia.org/wiki/Unix_time).'),
  )
  .describe('A representation of a date. Either as a date-time string or as a UNIX timestamp.')

export type DateSchema = typeof DateSchemaSchema.infer

export const BulkRegistrationSchemaSchema = type({
  'connectVia?': type(type({ appName: 'string', instanceId: 'string' }))
    .array()
    .describe(
      'A list of applications this app registration has been registered through. If connected directly to Unleash, this is an empty list. \n This can be used in later visualizations to tell how many levels of proxy or Edge instances our SDKs have connected through',
    ),
  appName: type('string').describe('The name of the application that is evaluating toggles'),
  environment: type('string').describe('Which environment the application is running in'),
  instanceId: type('string').describe(
    'A [(somewhat) unique identifier](https://docs.getunleash.io/sdks/node#advanced-usage) for the application',
  ),
  'interval?': type('number').describe(
    'How often (in seconds) the application refreshes its features',
  ),
  'started?': DateSchemaSchema.describe('The application started at'),
  'strategies?': type('string[]').describe(
    'Enabled [strategies](https://docs.getunleash.io/concepts/activation-strategies) in the application',
  ),
  'projects?': type('string[]').describe('The list of projects used in the application'),
  'sdkVersion?': type('string').describe(
    'The version the sdk is running. Typically <client>:<version>',
  ),
  'sdkType?': type("'frontend' | 'backend' | null").describe('The sdk type'),
  'sdkFlavor?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider), forwarded by Edge so adoption of the integration can be tracked alongside sdkVersion.',
    ),
  'sdkFlavorVersion?': type('string')
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('The version of the integration identified by sdkFlavor.'),
}).describe(
  "An application registration. Defines the format POSTed by our backend SDKs when they're starting up",
)

export type BulkRegistrationSchema = typeof BulkRegistrationSchemaSchema.infer

export const ClientMetricsEnvSchemaSchema = type({
  featureName: type('string').describe('Name of the feature checked by the SDK'),
  appName: type('string').describe('The name of the application the SDK is being used in'),
  environment: type('string').describe('Which environment the SDK is being used in'),
  'timestamp?': DateSchemaSchema.describe(
    'The start of the time window these metrics are valid for. The window is 1 hour wide',
  ),
  'yes?': type('number.integer >= 0').describe('How many times the toggle evaluated to true'),
  'no?': type('number.integer >= 0').describe('How many times the toggle evaluated to false'),
  'variants?': type({ '[string]': 'number.integer >= 0' }).describe(
    'How many times each variant was returned',
  ),
}).describe('Used for reporting feature evaluation results from SDKs')

export type ClientMetricsEnvSchema = typeof ClientMetricsEnvSchemaSchema.infer

export const ImpactMetricsSchemaSchema = type(
  type({
    name: type('string').describe('Name of the impact metric'),
    help: type('string').describe('Human-readable description of what the metric measures'),
    type: type("'counter' | 'gauge'").describe('Type of the metric'),
    samples: type(
      type({
        value: type('number').describe('The value of the metric sample'),
        'labels?': type({ '[string]': 'string | number' }).describe(
          'Optional labels for the metric sample',
        ),
      }).describe('A sample of a numeric metric with a value and optional labels'),
    )
      .array()
      .describe('Samples of the numeric metric'),
  }),
)
  .or(
    type({
      name: type('string').describe('Name of the impact metric'),
      help: type('string').describe('Human-readable description of what the metric measures'),
      type: type("'histogram'").describe('Type of the metric'),
      samples: type(
        type({
          count: type('number').describe('Total count of observations'),
          sum: type('number').describe('Sum of all observed values'),
          buckets: type(
            type({
              le: type("number | '+Inf'").describe('Upper bound of the bucket'),
              count: type('number').describe('Count of observations in this bucket'),
            }),
          )
            .array()
            .describe('Histogram buckets'),
          'labels?': type({ '[string]': 'string | number' }).describe(
            'Optional labels for the metric sample',
          ),
        }).describe('A sample of a histogram metric with count, sum, buckets and optional labels'),
      )
        .array()
        .describe('Samples of the histogram metric'),
    }),
  )
  .describe('Used for reporting impact metrics from SDKs')

export type ImpactMetricsSchema = typeof ImpactMetricsSchemaSchema.infer

export const BulkMetricsSchemaSchema = type({
  applications: type(BulkRegistrationSchemaSchema)
    .array()
    .describe('A list of applications registered by an Unleash SDK'),
  metrics: type(ClientMetricsEnvSchemaSchema)
    .array()
    .describe(
      'a list of client usage metrics registered by downstream providers. (Typically Unleash Edge)',
    ),
  'impactMetrics?': type(ImpactMetricsSchemaSchema)
    .array()
    .describe(
      'a list of custom impact metrics registered by downstream providers. (Typically Unleash Edge)',
    ),
  'seenTokens?': type('string[]').describe(
    'A list of API tokens observed by downstream providers. (Typically Unleash Edge)',
  ),
}).describe(
  'A batch of metrics accumulated by Edge (or other compatible applications). Includes both application registrations as well usage metrics from clients',
)

export type BulkMetricsSchema = typeof BulkMetricsSchemaSchema.infer

export const BulkToggleFeaturesSchemaSchema = type({
  features: type(type('string').describe('The feature name we want to toggle'))
    .array()
    .describe('The features that we want to bulk toggle'),
}).describe('The feature list used for bulk toggle operations')

export type BulkToggleFeaturesSchema = typeof BulkToggleFeaturesSchemaSchema.infer

export const ChangePasswordSchemaSchema = type({
  token: type('string').describe(
    'A reset token used to validate that the user is allowed to change the password.',
  ),
  password: type('string').describe('The new password for the user'),
  '+': 'reject',
}).describe('Change password as long as the token is a valid token')

export type ChangePasswordSchema = typeof ChangePasswordSchemaSchema.infer

export const ClientApplicationSchemaSchema = type({
  appName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('An identifier for the app that uses the sdk, should be static across SDK restarts'),
  'instanceId?': type('string').describe(
    'A unique identifier identifying the instance of the application running the SDK. Often changes based on execution environment. For instance: two pods in Kubernetes will have two different instanceIds',
  ),
  'sdkVersion?': type('string').describe(
    'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
  ),
  'platformName?': type('string').describe(
    'The platform the application is running on. For languages that compile to binaries, this can be omitted',
  ),
  'platformVersion?': type('string').describe(
    'The version of the platform the application is running on. Languages that compile to binaries, this is expected to be the compiler version used to assemble the binary.',
  ),
  'yggdrasilVersion?': type('string').describe(
    'The semantic version of the Yggdrasil engine used by the client. If the client is using a native engine this can be omitted.',
  ),
  'specVersion?': type('string').describe(
    'The version of the Unleash client specification the client supports',
  ),
  'sdkFlavor?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider). Sent so adoption of the integration can be tracked alongside sdkVersion.',
    ),
  'sdkFlavorVersion?': type('string')
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      'The version of the integration identified by sdk flavor, that has been built on top of an Unleash SDK',
    ),
  interval: type('number >= 0').describe(
    'How often (in seconds) does the client refresh its toggles',
  ),
  started: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('number')
    .describe('Either an RFC-3339 timestamp or a unix timestamp in seconds'),
  strategies: type('string[]').describe('Which strategies the SDKs runtime knows about'),
}).describe('A client application is an instance of one of our SDKs')

export type ClientApplicationSchema = typeof ClientApplicationSchemaSchema.infer

export const StrategyVariantSchemaSchema = type({
  name: type('string').describe('The variant name. Must be unique for this feature flag'),
  weight: type('number.integer >= 0 & number.integer <= 1000').describe(
    'The weight is the likelihood of any one user getting this variant. It is an integer between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
  ),
  weightType: type("'variable' | 'fix'").describe(
    'Set to `fix` if this variant must have exactly the weight allocated to it. If the type is `variable`, the weight will adjust so that the total weight of all variants adds up to 1000. Refer to the [variant weight documentation](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight).',
  ),
  stickiness: type('string').describe(
    'The [stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) to use for distribution of this variant. Stickiness is how Unleash guarantees that the same user gets the same variant every time',
  ),
  'payload?': type({
    type: type("'json' | 'csv' | 'string' | 'number'").describe(
      'The type of the value. Commonly used types are string, number, json and csv.',
    ),
    value: type('string').describe('The actual value of payload'),
  }).describe('Extra data configured for this variant'),
  '+': 'reject',
}).describe(
  'Strategy variants allow you to attach any data to strategies instead of only returning `true`/`false`. Strategy variants take precedence over environment-level variants.',
)

export type StrategyVariantSchema = typeof StrategyVariantSchemaSchema.infer

export const FeatureStrategySchemaSchema = type({
  'id?': type('string').describe('A uuid for the feature strategy'),
  name: type('string').describe('The name or type of strategy'),
  'title?': type('string | null').describe('A descriptive title for the strategy'),
  'disabled?': type('boolean | null').describe(
    'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
  ),
  'featureName?': type('string').describe('The name or feature the strategy is attached to'),
  'sortOrder?': type('number').describe('The order of the strategy in the list'),
  'segments?': type('number[]').describe('A list of segment ids attached to the strategy'),
  'constraints?': type(ConstraintSchemaSchema)
    .array()
    .describe(
      'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
    ),
  'variants?': type(StrategyVariantSchemaSchema).array().describe('Strategy level variants'),
  'parameters?': ParametersSchemaSchema,
  '+': 'reject',
}).describe('A single activation strategy configuration schema for a feature')

export type FeatureStrategySchema = typeof FeatureStrategySchemaSchema.infer

export const DependentFeatureSchemaSchema = type({
  feature: type('string').describe('The name of the feature we depend on.'),
  'enabled?': type('boolean').describe(
    'Whether the parent feature should be enabled. When `false` variants are ignored. `true` by default.',
  ),
  'variants?': type('string[]').describe(
    'The list of variants the parent feature should resolve to. Leave empty when you only want to check the `enabled` status.',
  ),
  '+': 'reject',
}).describe('Feature dependency on a parent feature in read model')

export type DependentFeatureSchema = typeof DependentFeatureSchemaSchema.infer

export const ClientFeatureSchemaSchema = type({
  name: type('string').describe(
    'The unique name of a feature flag. Is validated to be URL safe on creation',
  ),
  'type?': type('string').describe(
    'What kind of feature flag is this. Refer to the documentation on [feature flag types](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types) for more information',
  ),
  enabled: type('boolean').describe(
    'Whether the feature flag is enabled for the current API key or not. This is ANDed with the evaluation results of the strategies list, so if this is false, the evaluation result will always be false',
  ),
  'impressionData?': type('boolean | null').describe(
    'Set to true if SDKs should trigger [impression events](https://docs.getunleash.io/concepts/impression-data) when this flag is evaluated',
  ),
  'project?': type('string').describe('Which project this feature flag belongs to'),
  'strategies?': type(FeatureStrategySchemaSchema)
    .array()
    .describe(
      'Evaluation strategies for this flag. Each entry in this list will be evaluated and ORed together',
    ),
  'variants?': type(type(VariantSchemaSchema).array())
    .or('null')
    .describe(
      '[Variants](https://docs.getunleash.io/concepts/feature-flag-variants#what-are-variants) configured for this flag',
    ),
  'dependencies?': type(DependentFeatureSchemaSchema)
    .array()
    .describe('Feature dependencies for this flag'),
  '+': 'reject',
}).describe('Feature flag configuration used by SDKs to evaluate state of a flag')

export type ClientFeatureSchema = typeof ClientFeatureSchemaSchema.infer

export const ClientSegmentSchemaSchema = type({
  id: type('number').describe("The segment's id."),
  'name?': type('string').describe('The name of the segment.'),
  constraints: type(ConstraintSchemaSchema)
    .array()
    .describe('List of constraints that determine which users are part of the segment'),
  '+': 'reject',
}).describe('Represents a client API segment of users defined by a set of constraints.')

export type ClientSegmentSchema = typeof ClientSegmentSchemaSchema.infer

export const ClientFeaturesDeltaSchemaSchema = type({
  events: type(
    type(
      type(
        type(
          type(
            type({
              eventId: 'number',
              type: "'feature-updated'",
              feature: ClientFeatureSchemaSchema,
            }),
          ).or(
            type({
              eventId: 'number',
              type: "'feature-removed'",
              featureName: 'string',
              project: 'string',
            }),
          ),
        ).or(
          type({
            eventId: 'number',
            type: "'segment-updated'",
            segment: ClientSegmentSchemaSchema,
          }),
        ),
      ).or(type({ eventId: 'number', type: "'segment-removed'", segmentId: 'number' })),
    ).or(
      type({
        eventId: 'number',
        type: "'hydration'",
        features: type(ClientFeatureSchemaSchema).array(),
        segments: type(ClientSegmentSchemaSchema).array(),
      }),
    ),
  )
    .array()
    .describe('A list of delta events.'),
}).describe('Schema for delta updates of feature configurations.')

export type ClientFeaturesDeltaSchema = typeof ClientFeaturesDeltaSchemaSchema.infer

export const ClientFeaturesQuerySchemaSchema = type({
  'tag?': type('string[][]').describe('Features tagged with one of these tags are included'),
  'project?': type('string[]').describe(
    'Features that are part of these projects are included in this response. This is now handled by API tokens and was marked as deprecated in v5',
  ),
  'namePrefix?': type('string').describe(
    'Features are filtered to only include features whose name starts with this prefix',
  ),
  'environment?': type('string').describe(
    'Strategies for the feature flag configured for this environment are included. This is now handled by API tokens and was marked as deprecated in v5',
  ),
  'inlineSegmentConstraints?': type('boolean').describe(
    'Set to true if requesting client does not support Unleash-Client-Specification 4.2.2 or newer. Modern SDKs will have this set to false, since they will be able to merge constraints and segments themselves',
  ),
  '+': 'reject',
}).describe('Query parameters active for a client features request')

export type ClientFeaturesQuerySchema = typeof ClientFeaturesQuerySchemaSchema.infer

export const ClientFeaturesSchemaSchema = type({
  version: type('number >= 0').describe(
    'A version number for the format used in the response. Most Unleash instances now return version 2, which includes segments as a separate array',
  ),
  features: type(ClientFeatureSchemaSchema)
    .array()
    .describe('A list of feature flags with their configuration'),
  'segments?': type(ClientSegmentSchemaSchema)
    .array()
    .describe(
      'A list of [Segments](https://docs.getunleash.io/concepts/segments) configured for this Unleash instance',
    ),
  'query?': ClientFeaturesQuerySchemaSchema.describe(
    'A summary of filters and parameters sent to the endpoint. Used by the server to build the features and segments response',
  ),
}).describe('Configuration data for backend SDKs for evaluating feature flags.')

export type ClientFeaturesSchema = typeof ClientFeaturesSchemaSchema.infer

export const ClientMetricsSchemaSchema = type({
  appName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the application that is evaluating toggles'),
  'instanceId?': type('string').describe(
    'A [(somewhat) unique identifier](https://docs.getunleash.io/sdks/node#advanced-usage) for the application',
  ),
  'sdkVersion?': type('string').describe(
    'An SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
  ),
  'platformName?': type('string').describe(
    'The platform the application is running on. For languages that compile to binaries, this can be omitted',
  ),
  'platformVersion?': type('string').describe(
    'The version of the platform the application is running on. Languages that compile to binaries, this is expected to be the compiler version used to assemble the binary.',
  ),
  'yggdrasilVersion?': type('string').describe(
    'The semantic version of the Yggdrasil engine used by the client. If the client is using a native engine this can be omitted.',
  ),
  'specVersion?': type('string').describe(
    'The version of the Unleash client specification the client supports',
  ),
  'sdkFlavor?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'The identifier of an integration built on top of an Unleash SDK (e.g. an OpenFeature provider). Sent so adoption of the integration can be tracked alongside sdkVersion.',
    ),
  'sdkFlavorVersion?': type('string')
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      'The version of the integration identified by sdk flavor, that has been built on top of an Unleash SDK',
    ),
  'bucket?': type(
    type({
      start: DateSchemaSchema.describe(
        'The start of the time window these metrics are valid for. The window is usually 1 hour wide',
      ),
      stop: DateSchemaSchema.describe(
        'The end of the time window these metrics are valid for. The window is 1 hour wide',
      ),
      toggles: type({
        '[string]': type({
          'yes?': type('number >= 0').describe('How many times the toggle evaluated to true'),
          'no?': type('number.integer >= 0').describe(
            'How many times the toggle evaluated to false',
          ),
          'variants?': type(type({ '[string]': 'number.integer >= 0' }))
            .or('null')
            .describe(
              'An object describing how many times each variant was returned. Variant names are used as properties, and the number of times they were exposed is the corresponding value (i.e. `{ [variantName]: number }`).',
            ),
        }),
      }).describe('an object containing feature names with yes/no plus variant usage'),
    }),
  )
    .or('null')
    .describe(
      'Holds all metrics gathered over a window of time. Typically 1 hour wide. May be omitted or null when the request only carries impact metrics.',
    ),
}).describe('Client usage metrics, accumulated in buckets of hour by hour by default')

export type ClientMetricsSchema = typeof ClientMetricsSchemaSchema.infer

export const CloneFeatureSchemaSchema = type({
  name: type('string').describe('The name of the new feature'),
  'replaceGroupId?': type('boolean').describe(
    'Whether to use the new feature name as its group ID or not. Group ID is used for calculating [stickiness](https://docs.getunleash.io/concepts/stickiness#calculation). Defaults to true.',
  ),
}).describe('Copy of a feature with a new name')

export type CloneFeatureSchema = typeof CloneFeatureSchemaSchema.infer

export const LegalValueSchemaSchema = type({
  value: type('string').describe('The valid value'),
  'description?': type('string').describe('Describes this specific legal value'),
  '+': 'reject',
}).describe(
  'Describes a legal value. Typically used to limit possible values for contextFields or strategy properties',
)

export type LegalValueSchema = typeof LegalValueSchemaSchema.infer

export const ContextFieldSchemaSchema = type({
  name: type('string').describe('The name of the context field'),
  'description?': type('string | null').describe('The description of the context field.'),
  'stickiness?': type('boolean').describe(
    'Does this context field support being used for [stickiness](https://docs.getunleash.io/concepts/stickiness) calculations',
  ),
  'sortOrder?': type('number.integer').describe(
    'Used when sorting a list of context fields. Is also used as a tiebreaker if a list of context fields is sorted alphabetically.',
  ),
  'createdAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When this context field was created'),
  'usedInFeatures?': type('number.integer >= 0 | null').describe(
    'Number of projects where this context field is used in',
  ),
  'usedInProjects?': type('number.integer >= 0 | null').describe(
    'Number of projects where this context field is used in',
  ),
  'legalValues?': type(LegalValueSchemaSchema)
    .array()
    .describe(
      'Allowed values for this context field schema. Can be used to narrow down accepted input',
    ),
  'project?': type('string').describe(
    'The project this context field belongs to (if it is project-specific)',
  ),
  '+': 'reject',
}).describe(
  'A representation of a [context field](https://docs.getunleash.io/concepts/unleash-context).',
)

export type ContextFieldSchema = typeof ContextFieldSchemaSchema.infer

export const ContextFieldStrategiesSchemaSchema = type({
  strategies: type(
    type({
      id: type('string').describe('The ID of the strategy.'),
      featureName: type('string').describe('The name of the feature that contains this strategy.'),
      projectId: type('string').describe('The ID of the project that contains this feature.'),
      environment: type('string').describe('The ID of the environment where this strategy is in.'),
      strategyName: type('string').describe('The name of the strategy.'),
    }),
  )
    .array()
    .describe('List of strategies using the context field'),
}).describe('A wrapper object containing all strategies that use a specific context field')

export type ContextFieldStrategiesSchema = typeof ContextFieldStrategiesSchemaSchema.infer

export const ContextFieldsSchemaSchema = type(ContextFieldSchemaSchema)
  .array()
  .describe('A list of context fields')

export type ContextFieldsSchema = typeof ContextFieldsSchemaSchema.infer

export const CreateApiTokenSchemaSchema = type({
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when this token should expire.'),
  type: type('string')
    .and(
      /^([Cc][Ll][Ii][Ee][Nn][Tt]|[Bb][Aa][Cc][Kk][Ee][Nn][Dd]|[Ff][Rr][Oo][Nn][Tt][Ee][Nn][Dd])$/,
    )
    .describe(
      'A client or frontend token. Must be one of the strings "client" (deprecated), "backend" (preferred over "client") or "frontend" (not case sensitive).',
    ),
  'environment?': type('string').describe(
    'The environment that the token should be valid for. Defaults to "default"',
  ),
  'project?': type('string').describe(
    'The project that the token should be valid for. Defaults to "*" meaning every project. This property is mutually incompatible with the `projects` property. If you specify one, you cannot specify the other.',
  ),
  'projects?': type('string[]').describe(
    'A list of projects that the token should be valid for. This property is mutually incompatible with the `project` property. If you specify one, you cannot specify the other.',
  ),
  tokenName: type('string').describe('The name of the token.'),
  'appName?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
}).describe(
  'The data required to create an [Unleash API token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys).',
)

export type CreateApiTokenSchema = typeof CreateApiTokenSchemaSchema.infer

export const CreateApplicationRequestSchemaSchema = type({
  appName: type('string')
    .and(/^[A-Za-z0-9][A-Za-z0-9._~-]*$/)
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The name SDKs report and tokens link to. It can never change. Letters, digits, `.`, `_`, `~` and `-`, starting with a letter or digit.',
    ),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('What the application does.'),
}).describe('An application to create before any SDK reports it.')

export type CreateApplicationRequestSchema = typeof CreateApplicationRequestSchemaSchema.infer

export const CreateApplicationSchemaSchema = type({
  'strategies?': type('string[]').describe(
    'Which [strategies](https://docs.getunleash.io/concepts#activation-strategies) the application has loaded. Useful when trying to figure out if your [custom strategy](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) has been loaded in the SDK',
  ),
  'url?': type('string').describe(
    'A link to reference the application reporting the metrics. Could for instance be a GitHub link to the repository of the application',
  ),
  'color?': type('string').describe(
    "Css color to be used to color the application's entry in the application list",
  ),
  'icon?': type('string').describe(
    "An URL to an icon file to be used for the applications's entry in the application list",
  ),
}).describe('Reported application information from Unleash SDKs')

export type CreateApplicationSchema = typeof CreateApplicationSchemaSchema.infer

export const CreateContextFieldSchemaSchema = type({
  'description?': type('string').describe('A description of the context field'),
  'stickiness?': type('boolean').describe(
    '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
  ),
  'sortOrder?': type('number.integer').describe(
    'How this context field should be sorted if no other sort order is selected',
  ),
  'legalValues?': type(LegalValueSchemaSchema)
    .array()
    .describe('A list of allowed values for this context field'),
  'project?': type('string').describe(
    'The project this context field belongs to (if it is project-specific)',
  ),
  name: type('string').describe('The name of the context field.'),
}).describe('Data used to create a context field configuration.')

export type CreateContextFieldSchema = typeof CreateContextFieldSchemaSchema.infer

export const CreateDependentFeatureSchemaSchema = type({
  feature: type('string').describe('The name of the feature we depend on.'),
  'enabled?': type('boolean').describe(
    'Whether the parent feature should be enabled. When `false` variants are ignored. `true` by default.',
  ),
  'variants?': type('string[]').describe(
    'The list of variants the parent feature should resolve to. Leave empty when you only want to check the `enabled` status.',
  ),
}).describe('Feature dependency on a parent feature in write model')

export type CreateDependentFeatureSchema = typeof CreateDependentFeatureSchemaSchema.infer

export const CreateFeatureNamingPatternSchemaSchema = type({
  pattern: type('string | null').describe(
    'A JavaScript regular expression pattern, without the start and end delimiters. Optional flags are not allowed.',
  ),
  'example?': type('string | null').describe(
    'An example of a feature name that matches the pattern. Must itself match the pattern supplied.',
  ),
  'description?': type('string | null').describe(
    'A description of the pattern in a human-readable format. Will be shown to users when they create a new feature flag.',
  ),
}).describe('Create a feature naming pattern')

export type CreateFeatureNamingPatternSchema = typeof CreateFeatureNamingPatternSchemaSchema.infer

export const TagSchemaSchema = type({
  value: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The value of the tag.'),
  type: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag'),
  'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
    .or('null')
    .describe('The hexadecimal color code for the tag type.'),
  '+': 'reject',
}).describe('Representation of a [tag](https://docs.getunleash.io/concepts/feature-flags#tags)')

export type TagSchema = typeof TagSchemaSchema.infer

export const CreateFeatureSchemaSchema = type({
  name: type('string').describe('Unique feature name'),
  'type?': type(
    "'experiment' | 'kill-switch' | 'release' | 'operational' | 'permission' | 'sunset'",
  ).describe(
    "The feature flag's [type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types). One of experiment, kill-switch, release, operational, permission, or sunset",
  ),
  'description?': type('string | null').describe('Detailed description of the feature'),
  'impressionData?': type('boolean').describe(
    '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
  ),
  'tags?': type(TagSchemaSchema).array().describe('Tags to add to the feature.'),
}).describe('Data used to create a new feature flag.')

export type CreateFeatureSchema = typeof CreateFeatureSchemaSchema.infer

export const CreateStrategyVariantSchemaSchema = type({
  name: type('string').describe('The variant name. Must be unique for this feature flag'),
  weight: type('number.integer >= 0 & number.integer <= 1000').describe(
    'The weight is the likelihood of any one user getting this variant. It is an integer between 0 and 1000. See the section on [variant weights](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight) for more information',
  ),
  weightType: type("'variable' | 'fix'").describe(
    'Set to `fix` if this variant must have exactly the weight allocated to it. If the type is `variable`, the weight will adjust so that the total weight of all variants adds up to 1000. Refer to the [variant weight documentation](https://docs.getunleash.io/concepts/feature-flag-variants#variant-weight).',
  ),
  stickiness: type('string').describe(
    'The [stickiness](https://docs.getunleash.io/concepts/feature-flag-variants#variant-stickiness) to use for distribution of this variant. Stickiness is how Unleash guarantees that the same user gets the same variant every time',
  ),
  'payload?': type({
    type: type("'json' | 'csv' | 'string' | 'number'").describe(
      'The type of the value. Commonly used types are string, number, json and csv.',
    ),
    value: type('string').describe('The actual value of payload'),
  }).describe('Extra data configured for this variant'),
}).describe(
  'Strategy variants allow you to attach any data to strategies instead of only returning `true`/`false`. Strategy variants take precedence over environment-level variants.',
)

export type CreateStrategyVariantSchema = typeof CreateStrategyVariantSchemaSchema.infer

export const CreateFeatureStrategySchemaSchema = type({
  name: type('string').describe('The name of the strategy type'),
  'title?': type('string | null').describe('A descriptive title for the strategy'),
  'disabled?': type('boolean | null').describe(
    'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
  ),
  'sortOrder?': type('number').describe('The order of the strategy in the list'),
  'constraints?': type(ConstraintSchemaSchema)
    .array()
    .describe(
      'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
    ),
  'variants?': type(CreateStrategyVariantSchemaSchema).array().describe('Strategy level variants'),
  'parameters?': ParametersSchemaSchema.describe(
    'An object containing the parameters for the strategy',
  ),
  'segments?': type('number[]').describe('Ids of segments to use for this strategy'),
}).describe('Create a strategy configuration in a feature')

export type CreateFeatureStrategySchema = typeof CreateFeatureStrategySchemaSchema.infer

export const CreateGroupSchemaSchema = type({
  name: type('string').describe('The name of the group'),
  'description?': type('string | null').describe('A custom description of the group'),
  'mappingsSSO?': type('string[]').describe(
    'A list of SSO groups that should map to this Unleash group',
  ),
  'rootRole?': type('number | null').describe(
    'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
  ),
  'users?': type(
    type({
      user: type({ id: type('number.integer >= 0').describe('The user id') }).describe(
        'A minimal user object',
      ),
    }).describe('A minimal user object'),
  )
    .array()
    .describe('A list of users belonging to this group'),
}).describe('A detailed information about a user group')

export type CreateGroupSchema = typeof CreateGroupSchemaSchema.infer

export const CreateInvitedUserSchemaSchema = type({
  'username?': type('string').describe("The user's username. Must be unique if provided."),
  email: type('string').describe("The invited user's email address"),
  name: type('string').describe("The user's name"),
  password: type('string').describe("The user's password"),
  '+': 'reject',
}).describe('Data used to create a user that has been invited to Unleash.')

export type CreateInvitedUserSchema = typeof CreateInvitedUserSchemaSchema.infer

export const CreatePatSchemaSchema = type({
  description: type('string').describe("The PAT's description."),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The PAT's expiration date."),
}).describe(
  'Describes the properties required to create a [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PAT. PATs are automatically scoped to the authenticated user.',
)

export type CreatePatSchema = typeof CreatePatSchemaSchema.infer

export const CreateProjectApiTokenSchemaSchema = type({
  type: type('string')
    .and(
      /^([Cc][Ll][Ii][Ee][Nn][Tt]|[Bb][Aa][Cc][Kk][Ee][Nn][Dd]|[Ff][Rr][Oo][Nn][Tt][Ee][Nn][Dd])$/,
    )
    .describe(
      'A client or frontend token. Must be one of the strings "client" (deprecated), "backend" (preferred over "client") or "frontend" (not case sensitive).',
    ),
  'environment?': type('string').describe(
    'The environment that the token should be valid for. Defaults to "default".',
  ),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the token should expire. The date should be in ISO 8601 format.',
  ),
  tokenName: type('string').describe('A unique name for this particular token'),
}).describe(
  'The schema for creating a project API token. This schema is used to create a new project API token.',
)

export type CreateProjectApiTokenSchema = typeof CreateProjectApiTokenSchemaSchema.infer

export const CreateStrategySchemaSchema = type({
  name: type('string').describe('The name of the strategy type. Must be unique.'),
  'title?': type('string').describe('The title of the strategy'),
  'description?': type('string').describe('A description of the strategy type.'),
  'editable?': type('boolean').describe(
    'Whether the strategy type is editable or not. Defaults to `true`.',
  ),
  'deprecated?': type('boolean').describe(
    'Whether the strategy type is deprecated or not. Defaults to `false`.',
  ),
  parameters: type(
    type({
      name: type('string').describe('The name of the parameter'),
      type: type("'string' | 'percentage' | 'list' | 'number' | 'boolean'").describe(
        'The [type of the parameter](https://docs.getunleash.io/concepts/activation-strategies#parameters)',
      ),
      'description?': type('string').describe(
        'A description of this strategy parameter. Use this to indicate to the users what the parameter does.',
      ),
      'required?': type('boolean').describe(
        'Whether this parameter must be configured when using the strategy. Defaults to `false`',
      ),
    }),
  )
    .array()
    .describe(
      'The parameter list lets you pass arguments to your custom activation strategy. These will be made available to your custom strategy implementation.',
    ),
}).describe(
  'The data required to create a strategy type. Refer to the docs on [custom strategy types](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) for more information.',
)

export type CreateStrategySchema = typeof CreateStrategySchemaSchema.infer

export const CreateTagSchemaSchema = type({
  value: type('string')
    .and(/^\s*\S.{0,48}\S\s*$/)
    .describe(
      'The value of the tag. The value must be between 2 and 50 characters long. Leading and trailing whitespace is ignored and will be trimmed before saving the tag value.',
    ),
  type: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag'),
  'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
    .or('null')
    .describe('The hexadecimal color code for the tag type.'),
  '+': 'reject',
}).describe(
  'Data used to create a new [tag](https://docs.getunleash.io/concepts/feature-flags#tags)',
)

export type CreateTagSchema = typeof CreateTagSchemaSchema.infer

export const CreateUserResponseSchemaSchema = type({
  id: type('number.integer').describe('The user id'),
  'name?': type('string | null').describe('Name of the user'),
  'email?': type('string').describe('Email of the user'),
  'username?': type('string | null').describe('A unique username for the user'),
  'imageUrl?': type('string').describe('URL used for the user profile image'),
  'inviteLink?': type('string').describe(
    'If the user is actively inviting other users, this is the link that can be shared with other users',
  ),
  'loginAttempts?': type('number.integer >= 0').describe(
    'How many unsuccessful attempts at logging in has the user made',
  ),
  'emailSent?': type('boolean').describe('Is the welcome email sent to the user or not'),
  'rootRole?': type(
    "number.integer >= 0 | 'Admin' | 'Editor' | 'Viewer' | 'Owner' | 'Member' | 'Reader'",
  ).describe(
    'Which [root role](https://docs.getunleash.io/concepts/rbac#predefined-roles) this user is assigned. Usually a numeric role ID, but can be a string when returning newly created user with an explicit string role.',
  ),
  'seenAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The last time this user logged in'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The user was created at this time'),
  'accountType?': type("'User' | 'Service Account'").describe(
    'A user is either an actual User or a Service Account',
  ),
  'permissions?': type('string[]').describe('Deprecated'),
  'scimId?': type('string | null').describe(
    'The SCIM ID of the user, only present if managed by SCIM',
  ),
  'seatType?': type('string | null').describe('The seat type of this user'),
  'companyRole?': type('string | null').describe('The role of the user within the company.'),
  'productUpdatesEmailConsent?': type('boolean | null').describe(
    'Whether the user has consented to receive product update emails.',
  ),
  'activeSessions?': type('number.integer | null').describe(
    'Count of active browser sessions for this user',
  ),
  'deletedSessions?': type('number').describe(
    'Experimental. The number of deleted browser sessions after last login',
  ),
  '+': 'reject',
}).describe('An Unleash user after creation')

export type CreateUserResponseSchema = typeof CreateUserResponseSchemaSchema.infer

export const CreateUserSchemaSchema = type({
  'username?': type('string').describe(
    "The user's username. Must be provided if email is not provided.",
  ),
  'email?': type('string').describe(
    "The user's email address. Must be provided if username is not provided.",
  ),
  'name?': type('string').describe("The user's name (not the user's username)."),
  'password?': type('string').describe('Password for the user'),
  rootRole: type(
    "number.integer >= 0 | 'Admin' | 'Editor' | 'Viewer' | 'Owner' | 'Member' | 'Reader'",
  ).describe("The role to assign to the user. Can be either the role's ID or its unique name."),
  'sendEmail?': type('boolean').describe(
    'Whether to send a welcome email with a login link to the user or not. Defaults to `true`.',
  ),
  '+': 'reject',
}).describe(
  'The payload must contain at least one of the name and email properties, though which one is up to you. For the user to be able to log in to the system, the user must have an email.',
)

export type CreateUserSchema = typeof CreateUserSchemaSchema.infer

export const DependenciesExistSchemaSchema = type('boolean').describe(
  '`true` when any dependencies exist, `false` when no dependencies exist.',
)

export type DependenciesExistSchema = typeof DependenciesExistSchemaSchema.infer

export const DoraFeaturesSchemaSchema = type({
  name: type('string').describe('The name of a feature flag'),
  timeToProduction: type('number').describe(
    'The average number of days it takes a feature flag to get into production',
  ),
  '+': 'reject',
}).describe('The representation of a dora time to production feature metric')

export type DoraFeaturesSchema = typeof DoraFeaturesSchemaSchema.infer

export const EdgeEnvironmentProjectsListSchemaSchema = type({
  tokens: type(
    type({
      environment: type('string').describe('The name of an existing environment'),
      projects: type('string[]').describe(
        "The list of projects Edge wants access to, or '*' for a wildcard token",
      ),
      '+': 'reject',
    }).describe('A list of requested environment -> projects tuples.'),
  )
    .array()
    .describe('A list of requested api tokens.'),
}).describe('Schema to request api tokens for a list of environment -> projects tuples')

export type EdgeEnvironmentProjectsListSchema = typeof EdgeEnvironmentProjectsListSchemaSchema.infer

export const EdgeTokenSchemaSchema = type({
  projects: type('string[]').describe(
    'The list of projects this token has access to. If the token has access to specific projects they will be listed here. If the token has access to all projects it will be represented as [`*`]',
  ),
  environment: type('string').describe('The environment this token as access to'),
  type: type("'client' | 'admin' | 'frontend' | 'backend'").describe(
    "The [API token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys)'s **type**. Unleash supports three different types of API tokens ([ADMIN](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#admin-tokens), [CLIENT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#backend-tokens), [FRONTEND](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#frontend-tokens)). They all have varying access, so when validating a token it's important to know what kind you're dealing with",
  ),
  token: type('string').describe(
    'The actual token value. [Unleash API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys) are comprised of three parts. <project(s)>:<environment>.randomcharacters',
  ),
  '+': 'reject',
}).describe(
  'A representation of a client token, limiting access to [CLIENT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#backend-tokens) (used by serverside SDKs) or [FRONTEND](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#frontend-tokens) (used by proxy SDKs)',
)

export type EdgeTokenSchema = typeof EdgeTokenSchemaSchema.infer

export const EmailSchemaSchema = type({
  email: type('string').describe('The email address'),
  '+': 'reject',
}).describe(
  'Represents the email of a user. Used to send email communication (reset password, welcome mail etc)',
)

export type EmailSchema = typeof EmailSchemaSchema.infer

export const EnvironmentProjectSchemaSchema = type({
  name: type('string').describe('The name of the environment'),
  type: type('string').describe(
    'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types).',
  ),
  enabled: type('boolean').describe(
    '`true` if the environment is enabled for the project, otherwise `false`',
  ),
  protected: type('boolean').describe(
    '`true` if the environment is protected, otherwise `false`. A *protected* environment can not be deleted.',
  ),
  sortOrder: type('number.integer').describe(
    'Priority of the environment in a list of environments, the lower the value, the higher up in the list the environment will appear',
  ),
  'projectApiTokenCount?': type('number.integer >= 0').describe(
    'The number of client and front-end API tokens that have access to this project',
  ),
  'projectEnabledToggleCount?': type('number.integer >= 0').describe(
    'The number of features enabled in this environment for this project',
  ),
  'defaultStrategy?': FeatureStrategySchemaSchema.describe(
    'The strategy configuration to add when enabling a feature environment by default',
  ),
  'visible?': type('boolean').describe(
    'Indicates whether the environment can be enabled for feature flags in the project',
  ),
  'requiredApprovals?': type('number.integer >= 1 | null').describe(
    'Experimental field. The number of approvals required before a change request can be applied in this environment.',
  ),
  '+': 'reject',
}).describe("Describes a project's configuration in a given environment.")

export type EnvironmentProjectSchema = typeof EnvironmentProjectSchemaSchema.infer

export const EnvironmentSchemaSchema = type({
  name: type('string').describe('The name of the environment'),
  type: type('string').describe(
    'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types).',
  ),
  enabled: type('boolean').describe(
    '`true` if the environment is enabled for the project, otherwise `false`.',
  ),
  protected: type('boolean').describe(
    '`true` if the environment is protected, otherwise `false`. A *protected* environment can not be deleted.',
  ),
  sortOrder: type('number.integer').describe(
    'Priority of the environment in a list of environments, the lower the value, the higher up in the list the environment will appear. Needs to be an integer',
  ),
  'projectCount?': type('number.integer >= 0 | null').describe(
    'The number of projects with this environment',
  ),
  'apiTokenCount?': type('number.integer >= 0 | null').describe(
    'The number of API tokens for the project environment',
  ),
  'enabledToggleCount?': type('number.integer >= 0 | null').describe(
    'The number of enabled toggles for the project environment',
  ),
  'requiredApprovals?': type('number.integer >= 1 | null').describe(
    'Experimental field. The number of approvals required before a change request can be applied in this environment.',
  ),
  '+': 'reject',
}).describe('A definition of the project environment')

export type EnvironmentSchema = typeof EnvironmentSchemaSchema.infer

export const EnvironmentsProjectSchemaSchema = type({
  version: type('number.integer').describe('Version of the environments schema'),
  environments: type(EnvironmentProjectSchemaSchema).array().describe('List of environments'),
  '+': 'reject',
}).describe('Environments defined for a given project')

export type EnvironmentsProjectSchema = typeof EnvironmentsProjectSchemaSchema.infer

export const EnvironmentsSchemaSchema = type({
  version: type('number.integer').describe('Version of the environments schema'),
  environments: type(EnvironmentSchemaSchema).array().describe('List of environments'),
  '+': 'reject',
}).describe('A versioned list of environments')

export type EnvironmentsSchema = typeof EnvironmentsSchemaSchema.infer

export const EventCreatorsSchemaSchema = type(
  type({
    id: type('number.integer').describe('The user id.'),
    name: type('string').describe(
      "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
    ),
    '+': 'reject',
  }),
)
  .array()
  .describe('A list of event creators')

export type EventCreatorsSchema = typeof EventCreatorsSchemaSchema.infer

export const EventSchemaSchema = type({
  id: type('number.integer >= 1').describe('The ID of the event. An increasing natural number.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the event happened as a RFC 3339-conformant timestamp.'),
  type: type
    .enumerated(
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
    )
    .describe(
      'What [type](https://docs.getunleash.io/concepts/events#event-types) of event this is',
    ),
  createdBy: type('string').describe('Which user created this event'),
  'createdByUserId?': type('number | null').describe('The is of the user that created this event'),
  'environment?': type('string | null').describe(
    'The feature flag environment the event relates to, if applicable.',
  ),
  'project?': type('string | null').describe('The project the event relates to, if applicable.'),
  'featureName?': type('string | null').describe(
    'The name of the feature flag the event relates to, if applicable.',
  ),
  'data?': type(type({}))
    .or('null')
    .describe(
      'Extra associated data related to the event, such as feature flag state, segment configuration, etc., if applicable.',
    ),
  'preData?': type(type({}))
    .or('null')
    .describe("Data relating to the previous state of the event's subject."),
  'tags?': type(type(TagSchemaSchema).array())
    .or('null')
    .describe('Any tags related to the event, if applicable.'),
  'label?': type('string | null').describe('The concise, human-readable name of the event.'),
  'summary?': type('string | null').describe('A markdown-formatted summary of the event.'),
  'ip?': type('string | null').describe(
    'The IP address of the user that created the event. Only available in Enterprise.',
  ),
  'groupType?': type('string').describe(
    'The type of transaction group this event belongs to, if applicable.',
  ),
  'groupId?': type('string').describe(
    'The unique identifier for the transaction group this event belongs to, if applicable.',
  ),
  '+': 'reject',
}).describe('An event describing something happening in the system')

export type EventSchema = typeof EventSchemaSchema.infer

export const EventSearchResponseSchemaSchema = type({
  events: type(EventSchemaSchema).array().describe('The list of events'),
  total: type('number.integer >= 0').describe('The total count of events'),
  '+': 'reject',
}).describe('A list of events that have been registered by the system')

export type EventSearchResponseSchema = typeof EventSearchResponseSchemaSchema.infer

export const EventsSchemaSchema = type({
  version: type('1').describe(
    'The api version of this response. A natural increasing number. Only increases if format changes',
  ),
  events: type(EventSchemaSchema).array().describe('The list of events'),
  'totalEvents?': type('number.integer >= 0').describe('The total count of events'),
  '+': 'reject',
}).describe('A list of events that has happened in the system')

export type EventsSchema = typeof EventsSchemaSchema.infer

export const ExportQuerySchemaSchema = type(
  type(
    type({
      environment: type('string').describe('The environment to export from'),
      'downloadFile?': type('boolean').describe('Whether to return a downloadable file'),
      features: type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .array()
        .describe(
          'Selects features to export by name. If the list is empty all features are returned.',
        ),
    }),
  ).or(
    type({
      environment: type('string').describe('The environment to export from'),
      'downloadFile?': type('boolean').describe('Whether to return a downloadable file'),
      tag: type('string').describe('Selects features to export by tag.'),
    }),
  ),
)
  .or(
    type({
      environment: type('string').describe('The environment to export from'),
      'downloadFile?': type('boolean').describe('Whether to return a downloadable file'),
      project: type('string').describe(
        'Selects project to export the features from. Used when no tags or features are provided.',
      ),
    }),
  )
  .describe('Available query parameters for  the deprecated export/import functionality.')

export type ExportQuerySchema = typeof ExportQuerySchemaSchema.infer

export const ReleasePlanMilestoneStrategySchemaSchema = type({
  id: type('string').describe("The milestone strategy's ID. Milestone strategy IDs are ulids."),
  milestoneId: type('string').describe('The ID of the milestone that this strategy belongs to.'),
  sortOrder: type('number').describe('The order of the strategy in the list'),
  'title?': type('string | null').describe('A descriptive title for the strategy'),
  name: type('string').describe('The name of the strategy type'),
  strategyName: type('string').describe('The name of the strategy type'),
  'parameters?': ParametersSchemaSchema.describe(
    'An object containing the parameters for the strategy',
  ),
  'constraints?': type(ConstraintSchemaSchema)
    .array()
    .describe(
      'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
    ),
  'variants?': type(CreateStrategyVariantSchemaSchema).array().describe('Strategy level variants'),
  'segments?': type('number[]').describe('Ids of segments to use for this strategy'),
  'disabled?': type('boolean | null').describe(
    'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
  ),
  '+': 'reject',
}).describe('Schema representing the creation of a release plan milestone strategy.')

export type ReleasePlanMilestoneStrategySchema =
  typeof ReleasePlanMilestoneStrategySchemaSchema.infer

export const ReleasePlanMilestoneSchemaSchema = type({
  id: type('string').describe("The milestone's ID. Milestone IDs are ulids."),
  name: type('string').describe('The name of the milestone.'),
  sortOrder: type('number.integer').describe('The order of the milestone in the release plan.'),
  releasePlanDefinitionId: type('string').describe(
    'The ID of the release plan/template that this milestone belongs to.',
  ),
  'startedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time when the milestone was started.'),
  'transitionCondition?': type(type({}))
    .or('null')
    .describe('The condition configuration for the transition.'),
  'progressionExecutedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time when the milestone progression was executed.'),
  'pausedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time when the milestone was paused.'),
  'strategies?': type(ReleasePlanMilestoneStrategySchemaSchema)
    .array()
    .describe('A list of strategies that are attached to this milestone.'),
  '+': 'reject',
}).describe('Schema representing the creation of a release plan milestone.')

export type ReleasePlanMilestoneSchema = typeof ReleasePlanMilestoneSchemaSchema.infer

export const SafeguardTriggerConditionSchemaSchema = type({
  operator: type("'>' | '<'").describe('The comparison operator for the threshold check.'),
  threshold: type('number').describe('The threshold value to compare against.'),
  '+': 'reject',
}).describe('The condition that triggers the safeguard.')

export type SafeguardTriggerConditionSchema = typeof SafeguardTriggerConditionSchemaSchema.infer

export const ReleasePlanSafeguardSchemaSchema = type({
  id: type('string').describe('The unique ULID identifier for this safeguard'),
  action: type({
    type: type('string').describe('The type of action to perform.'),
    id: type('string').describe('The ID of the release plan this safeguard applies to.'),
    '+': 'reject',
  }).describe('The action to take when the safeguard is triggered.'),
  triggerCondition: SafeguardTriggerConditionSchemaSchema.describe(
    'The condition that triggers the safeguard.',
  ),
  impactMetric: type({
    id: type('string').describe('The unique identifier for this impact metric'),
    metricName: type('string').describe(
      'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
    ),
    timeRange: type("'hour' | 'day' | 'week' | 'month'").describe(
      'The time range for the metric data.',
    ),
    aggregationMode: type("'rps' | 'count' | 'avg' | 'sum' | 'p95' | 'p99' | 'p50'").describe(
      'The aggregation mode for the metric data.',
    ),
    labelSelectors: type({ '[string]': 'string[]' }).describe(
      'The selected labels and their values for filtering the metric data.',
    ),
    'source?': type("'internal' | 'external'").describe(
      'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
    ),
    '+': 'reject',
  }).describe('The metric configuration used to evaluate the safeguard condition.'),
  '+': 'reject',
}).describe('A safeguard configuration for a release plan.')

export type ReleasePlanSafeguardSchema = typeof ReleasePlanSafeguardSchemaSchema.infer

export const ReleasePlanSchemaSchema = type({
  id: type('string').describe("The release plan/template's ID. Release template IDs are ulids."),
  discriminator: type("'plan'").describe(
    'A field to distinguish between release plans and release templates.',
  ),
  name: type('string').describe('The name of the release template.'),
  'description?': type('string | null').describe('A description of the release template.'),
  featureName: type('string').describe('The name of the feature that uses this release plan.'),
  environment: type('string').describe('The environment that this release plan is for.'),
  createdByUserId: type('number').describe(
    'Release template: The ID of the user who created this template.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the release template was created.'),
  'activeMilestoneId?': type('string | null').describe(
    'The ID of the currently active milestone in this release plan.',
  ),
  milestones: type(ReleasePlanMilestoneSchemaSchema)
    .array()
    .describe('A list of the milestones in this release template.'),
  releasePlanTemplateId: type('string').describe(
    'The ID of the release plan template that this release plan is based on.',
  ),
  'safeguards?': type(ReleasePlanSafeguardSchemaSchema)
    .array()
    .describe('An array of safeguards configured for this release plan.'),
  '+': 'reject',
}).describe('Schema representing the creation of a release plan.')

export type ReleasePlanSchema = typeof ReleasePlanSchemaSchema.infer

export const FeatureEnvironmentSafeguardSchemaSchema = type({
  id: type('string').describe('The unique ULID identifier for this safeguard'),
  action: type({
    type: type('string').describe('The type of action to perform.'),
    featureName: type('string').describe('The feature flag name this safeguard applies to.'),
    environment: type('string').describe('The environment this safeguard applies to.'),
    project: type('string').describe('The project this safeguard applies to.'),
    '+': 'reject',
  }).describe('Disable a feature in an environment when triggered.'),
  triggerCondition: SafeguardTriggerConditionSchemaSchema.describe(
    'The condition that triggers the safeguard.',
  ),
  impactMetric: type({
    id: type('string').describe('The unique identifier for this impact metric'),
    metricName: type('string').describe(
      'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
    ),
    timeRange: type("'hour' | 'day' | 'week' | 'month'").describe(
      'The time range for the metric data.',
    ),
    aggregationMode: type("'rps' | 'count' | 'avg' | 'sum' | 'p95' | 'p99' | 'p50'").describe(
      'The aggregation mode for the metric data.',
    ),
    labelSelectors: type({ '[string]': 'string[]' }).describe(
      'The selected labels and their values for filtering the metric data.',
    ),
    'source?': type("'internal' | 'external'").describe(
      'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
    ),
    '+': 'reject',
  }).describe('The metric configuration used to evaluate the safeguard condition.'),
  '+': 'reject',
}).describe('A safeguard configuration for a feature environment.')

export type FeatureEnvironmentSafeguardSchema = typeof FeatureEnvironmentSafeguardSchemaSchema.infer

export const FeatureEnvironmentSchemaSchema = type({
  name: type('string').describe('The name of the environment'),
  'featureName?': type('string').describe('The name of the feature'),
  'environment?': type('string').describe('The name of the environment'),
  'type?': type('string').describe('The type of the environment'),
  enabled: type('boolean').describe(
    '`true` if the feature is enabled for the environment, otherwise `false`.',
  ),
  'sortOrder?': type('number').describe(
    'The sort order of the feature environment in the feature environments list',
  ),
  'variantCount?': type('number').describe('The number of defined variants'),
  'strategies?': type(FeatureStrategySchemaSchema)
    .array()
    .describe('A list of activation strategies for the feature environment'),
  'variants?': type(VariantSchemaSchema)
    .array()
    .describe('A list of variants for the feature environment'),
  'changeRequestIds?': type('number[]').describe(
    'Experimental. A list of change request identifiers for actionable change requests that are not Cancelled, Rejected or Approved.',
  ),
  'milestoneName?': type('string').describe(
    'Experimental: The name of the currently active release plan milestone',
  ),
  'milestoneOrder?': type('number').describe(
    'Experimental: The zero-indexed order of currently active milestone in the list of all release plan milestones',
  ),
  'totalMilestones?': type('number').describe(
    'Experimental: The total number of milestones in the feature environment release plan',
  ),
  'lastSeenAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date when metrics where last collected for the feature environment'),
  'hasStrategies?': type('boolean').describe('Whether the feature has any strategies defined.'),
  'hasEnabledStrategies?': type('boolean').describe(
    'Whether the feature has any enabled strategies defined.',
  ),
  'releasePlans?': type(ReleasePlanSchemaSchema)
    .array()
    .describe('Release plans for this feature environment'),
  'safeguards?': type(FeatureEnvironmentSafeguardSchemaSchema)
    .array()
    .describe('Safeguards for this feature environment'),
  'yes?': type('number.integer >= 0').describe(
    'How many times the feature evaluated to true (enabled)',
  ),
  'no?': type('number.integer >= 0').describe(
    'How many times the feature evaluated to false (disabled)',
  ),
  '+': 'reject',
}).describe('A detailed description of the feature environment')

export type FeatureEnvironmentSchema = typeof FeatureEnvironmentSchemaSchema.infer

export const FeatureSchemaSchema = type({
  name: type('string').describe('Unique feature name'),
  'type?': type('string').describe(
    'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
  ),
  'description?': type('string | null').describe('Detailed description of the feature'),
  'archived?': type('boolean').describe('`true` if the feature is archived'),
  'project?': type('string').describe('Name of the project the feature belongs to'),
  'enabled?': type('boolean').describe('`true` if the feature is enabled, otherwise `false`.'),
  'stale?': type('boolean').describe(
    '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
  ),
  'favorite?': type('boolean').describe('`true` if the feature was favorited, otherwise `false`.'),
  'impressionData?': type('boolean').describe(
    '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
  ),
  'createdAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date the feature was created'),
  'createdBy?': type({
    id: type('number.integer').describe('The user id'),
    name: type('string').describe('Name of the user'),
    imageUrl: type('string').describe('URL used for the user profile image'),
    '+': 'reject',
  }).describe('User who created the feature flag'),
  'archivedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date the feature was archived'),
  'environments?': type(FeatureEnvironmentSchemaSchema)
    .array()
    .describe('The list of environments where the feature can be used'),
  'tags?': type(type(TagSchemaSchema).array()).or('null').describe('The list of feature tags'),
  'children?': type('string[]').describe(
    'The list of child feature names. This is an experimental field and may change.',
  ),
  'lifecycle?': type({
    stage: type("'initial' | 'pre-live' | 'live' | 'completed' | 'archived'").describe(
      'The name of the current lifecycle stage',
    ),
    'status?': type('string | null').describe(
      'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
    ),
    enteredStageAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When the feature entered this stage'),
    '+': 'reject',
  }).describe('Current lifecycle stage of the feature'),
  'dependencies?': type(
    type({
      feature: type('string').describe('The name of the parent feature'),
      'enabled?': type('boolean').describe('Whether the parent feature is enabled or not'),
      'variants?': type('string[]').describe(
        'The list of variants the parent feature should resolve to. Only valid when feature is enabled.',
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('The list of parent dependencies. This is an experimental field and may change.'),
  'collaborators?': type({
    users: type(
      type({
        id: type('number.integer').describe("The user's id"),
        name: type('string').describe(
          "The user's name, username, or email (prioritized in that order). If none of those are present, this property will be set to the string `unknown`",
        ),
        imageUrl: type('string').describe("The URL to the user's profile image"),
      }).describe('A simple representation of a user.'),
    )
      .array()
      .describe(
        'Users who have made any changes to this feature flags. The list is sorted in reverse chronological order (most recent changes first)',
      ),
  }).describe('Information related to users who have made changes to this feature flage.'),
  'links?': type(
    type({
      id: type('string').describe('The id of the link'),
      url: type('string').describe('The URL the feature is linked to'),
      'title?': type('string | null').describe('The description of the link'),
      'feature?': type('string').describe('The name of the feature this link belongs to'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('The list of links. This is an experimental field and may change.'),
  'payloadSchema?': type('unknown').describe(
    'The JSON Schema document, draft 2020-12, that describes the variant payloads of the flag. Absent when the flag has none. Only present on Unleash Enterprise. This is an experimental field and may change.',
  ),
  'lifetimeDays?': type('number.integer >= 0').describe(
    'The lifetime of this flag in days. If the value is `0`, the flag is expected to be permanent. Absent when the flag uses the lifetime of its feature type. This is an experimental field and may change.',
  ),
  'expectedLifetimeEndsAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The date the flag is expected to reach the end of its lifetime. `null` if the flag is permanent. This is an experimental field and may change.',
    ),
  '+': 'reject',
}).describe('A feature flag definition')

export type FeatureSchema = typeof FeatureSchemaSchema.infer

export const FeatureTagSchemaSchema = type({
  featureName: type('string').describe('The name of the feature this tag is applied to'),
  'tagType?': type('string').describe(
    'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
  ),
  tagValue: type('string').describe('The value of the tag'),
  'createdByUserId?': type('number | null').describe('The id of the user who created this tag'),
  '+': 'reject',
}).describe('Describes a tag applied to a feature')

export type FeatureTagSchema = typeof FeatureTagSchemaSchema.infer

export const FeatureDependenciesSchemaSchema = type({
  feature: type('string').describe('The name of the child feature.'),
  dependencies: type(DependentFeatureSchemaSchema)
    .array()
    .describe('List of parent features for the child feature'),
  '+': 'reject',
}).describe('Feature dependency connection between a child feature and its dependencies')

export type FeatureDependenciesSchema = typeof FeatureDependenciesSchemaSchema.infer

export const LinkSchemaSchema = type({
  url: type('string').describe('The URL the feature is linked to'),
  'title?': type('string | null').describe('The description of the link'),
}).describe('The link to any URL related to the feature')

export type LinkSchema = typeof LinkSchemaSchema.infer

export const FeatureLinksSchemaSchema = type({
  feature: type('string').describe('The name of the child feature.'),
  links: type(LinkSchemaSchema).array().describe('List of feature links'),
  '+': 'reject',
}).describe('A list of links for a feature')

export type FeatureLinksSchema = typeof FeatureLinksSchemaSchema.infer

export const ExportResultSchemaSchema = type({
  features: type(FeatureSchemaSchema).array().describe('All the exported features.'),
  featureStrategies: type(FeatureStrategySchemaSchema)
    .array()
    .describe(
      'All strategy instances that are used by the exported features in the `features` list.',
    ),
  'featureEnvironments?': type(FeatureEnvironmentSchemaSchema)
    .array()
    .describe(
      'Environment-specific configuration for all the features in the `features` list. Includes data such as whether the feature is enabled in the selected export environment, whether there are any variants assigned, etc.',
    ),
  'contextFields?': type(ContextFieldSchemaSchema)
    .array()
    .describe(
      'A list of all the context fields that are in use by any of the strategies in the `featureStrategies` list.',
    ),
  'featureTags?': type(FeatureTagSchemaSchema)
    .array()
    .describe(
      'A list of all the tags that have been applied to any of the features in the `features` list.',
    ),
  'segments?': type(type({ id: 'number', name: 'string', '+': 'reject' }))
    .array()
    .describe(
      'A list of all the segments that are used by the strategies in the `featureStrategies` list.',
    ),
  tagTypes: type(TagTypeSchemaSchema)
    .array()
    .describe('A list of all of the tag types that are used in the `featureTags` list.'),
  'dependencies?': type(FeatureDependenciesSchemaSchema)
    .array()
    .describe('A list of all the dependencies for features in `features` list.'),
  'links?': type(FeatureLinksSchemaSchema)
    .array()
    .describe('A list of links for features in `features` list.'),
  '+': 'reject',
}).describe(
  'The result of the export operation, providing you with the feature flag definitions, strategy definitions and the rest of the elements relevant to the features (tags, environments etc.)',
)

export type ExportResultSchema = typeof ExportResultSchemaSchema.infer

export const FeatureEnvironmentMetricsSchemaSchema = type({
  'featureName?': type('string').describe('The name of the feature'),
  'appName?': type('string').describe('The name of the application the SDK is being used in'),
  environment: type('string').describe('Which environment the SDK is being used in'),
  timestamp: DateSchemaSchema.describe(
    'The start of the time window these metrics are valid for. The window is usually 1 hour wide',
  ),
  yes: type('number.integer >= 0').describe('How many times the toggle evaluated to true'),
  no: type('number.integer >= 0').describe('How many times the toggle evaluated to false'),
  'variants?': type({ '[string]': 'number.integer >= 0' }).describe(
    'How many times each variant was returned',
  ),
  '+': 'reject',
}).describe(
  'How many times `feautreName` was evaluated to `true` (yes) and `false` (no) for `appName` in `environmnet`',
)

export type FeatureEnvironmentMetricsSchema = typeof FeatureEnvironmentMetricsSchemaSchema.infer

export const FeatureEnvironmentTotalUsageSchemaSchema = type({
  environment: type('string').describe('The environment the metrics were recorded in'),
  yes: type('number.integer >= 0').describe('How many times the flag evaluated to true'),
  no: type('number.integer >= 0').describe('How many times the flag evaluated to false'),
  '+': 'reject',
}).describe(
  'How many times the feature flag was evaluated to `true` (yes) and `false` (no) in an environment, accumulated over the metrics retention period',
)

export type FeatureEnvironmentTotalUsageSchema =
  typeof FeatureEnvironmentTotalUsageSchemaSchema.infer

export const FeatureEventsSchemaSchema = type({
  'version?': type('1').describe('An API versioning number'),
  'toggleName?': type('string').describe('The name of the feature flag these events relate to'),
  events: type(EventSchemaSchema).array().describe('The list of events'),
  'totalEvents?': type('number.integer >= 0').describe(
    'How many events are there for this feature flag',
  ),
  '+': 'reject',
}).describe('One or more events happening to a specific feature flag')

export type FeatureEventsSchema = typeof FeatureEventsSchemaSchema.infer

export const FeatureLifecycleCompletedSchemaSchema = type({
  status: type("'kept' | 'discarded'").describe(
    'The status of the feature after it has been marked as completed',
  ),
  'statusValue?': type('string').describe('The metadata value passed in together with status'),
  '+': 'reject',
}).describe('A feature that has been marked as completed')

export type FeatureLifecycleCompletedSchema = typeof FeatureLifecycleCompletedSchemaSchema.infer

export const FeatureLifecycleCountSchemaSchema = type({
  initial: type('number').describe('Number of features in the initial stage'),
  preLive: type('number').describe('Number of features in the pre-live stage'),
  live: type('number').describe('Number of features in the live stage'),
  completed: type('number').describe('Number of features in the completed stage'),
  archived: type('number').describe('Number of features in the archived stage'),
  '+': 'reject',
}).describe('A number features in each of the lifecycle stages')

export type FeatureLifecycleCountSchema = typeof FeatureLifecycleCountSchemaSchema.infer

export const FeatureLifecycleSchemaSchema = type(
  type({
    stage: type("'initial' | 'pre-live' | 'live' | 'completed' | 'archived'").describe(
      'The name of the lifecycle stage that got recorded for a given feature',
    ),
    'status?': type('string').describe(
      'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
    ),
    enteredStageAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date when the feature entered a given stage'),
    '+': 'reject',
  }).describe('The lifecycle stage of the feature'),
)
  .array()
  .describe('A list of lifecycle stages for a given feature')

export type FeatureLifecycleSchema = typeof FeatureLifecycleSchemaSchema.infer

export const FeatureMetricsSchemaSchema = type({
  version: type('number.integer >= 1').describe('The version of this schema'),
  maturity: type('string').describe(
    'The maturity level of this API (alpha, beta, stable, deprecated)',
  ),
  data: type(FeatureEnvironmentMetricsSchemaSchema)
    .array()
    .describe('Metrics gathered per environment'),
  '+': 'reject',
}).describe('A batch of feature metrics')

export type FeatureMetricsSchema = typeof FeatureMetricsSchemaSchema.infer

export const FeatureSearchEnvironmentSchemaSchema = type({
  name: type('string').describe('The name of the environment'),
  'featureName?': type('string').describe('The name of the feature'),
  'environment?': type('string').describe('The name of the environment'),
  type: type('string').describe('The type of the environment'),
  enabled: type('boolean').describe(
    '`true` if the feature is enabled for the environment, otherwise `false`.',
  ),
  'sortOrder?': type('number').describe(
    'The sort order of the feature environment in the feature environments list',
  ),
  'variantCount?': type('number').describe('The number of defined variants'),
  'strategies?': type(FeatureStrategySchemaSchema)
    .array()
    .describe('A list of activation strategies for the feature environment'),
  'variants?': type(VariantSchemaSchema)
    .array()
    .describe('A list of variants for the feature environment'),
  'changeRequestIds?': type('number[]').describe(
    'Experimental. A list of change request identifiers for actionable change requests that are not Cancelled, Rejected or Approved.',
  ),
  'milestoneName?': type('string').describe(
    'Experimental: The name of the currently active release plan milestone',
  ),
  'milestoneOrder?': type('number').describe(
    'Experimental: The zero-indexed order of currently active milestone in the list of all release plan milestones',
  ),
  'totalMilestones?': type('number').describe(
    'Experimental: The total number of milestones in the feature environment release plan',
  ),
  'lastSeenAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date when metrics where last collected for the feature environment'),
  'hasStrategies?': type('boolean').describe('Whether the feature has any strategies defined.'),
  'hasEnabledStrategies?': type('boolean').describe(
    'Whether the feature has any enabled strategies defined.',
  ),
  'releasePlans?': type(ReleasePlanSchemaSchema)
    .array()
    .describe('Release plans for this feature environment'),
  'safeguards?': type(FeatureEnvironmentSafeguardSchemaSchema)
    .array()
    .describe('Safeguards for this feature environment'),
  'yes?': type('number.integer >= 0').describe(
    'How many times the toggle evaluated to true in last hour bucket',
  ),
  'no?': type('number.integer >= 0').describe(
    'How many times the toggle evaluated to false in last hour bucket',
  ),
  '+': 'reject',
}).describe('A detailed description of the feature environment')

export type FeatureSearchEnvironmentSchema = typeof FeatureSearchEnvironmentSchemaSchema.infer

export const FeatureSearchResponseSchemaSchema = type({
  name: type('string').describe('Unique feature name'),
  type: type('string').describe(
    'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
  ),
  description: type('string | null').describe('Detailed description of the feature'),
  dependencyType: type("'parent' | 'child' | null").describe(
    "The type of dependency. 'parent' means that the feature is a parent feature, 'child' means that the feature is a child feature.",
  ),
  project: type('string').describe('Name of the project the feature belongs to'),
  stale: type('boolean').describe(
    '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
  ),
  favorite: type('boolean').describe('`true` if the feature was favorited, otherwise `false`.'),
  impressionData: type('boolean').describe(
    '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
  ),
  createdAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date the feature was created'),
  archivedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date the feature was archived'),
  environments: type(FeatureSearchEnvironmentSchemaSchema)
    .array()
    .describe('The list of environments where the feature can be used'),
  segments: type('string[]').describe('The list of segments the feature is enabled for.'),
  'tags?': type(type(TagSchemaSchema).array()).or('null').describe('The list of feature tags'),
  'lifecycle?': type({
    stage: type("'initial' | 'pre-live' | 'live' | 'completed' | 'archived'").describe(
      'The name of the current lifecycle stage',
    ),
    'status?': type('string | null').describe(
      'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
    ),
    enteredStageAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When the feature entered this stage'),
    '+': 'reject',
  }).describe('Current lifecycle stage of the feature'),
  createdBy: type({
    id: type('number.integer').describe('The user id'),
    name: type('string').describe('Name of the user'),
    imageUrl: type('string').describe('URL used for the user profile image'),
    '+': 'reject',
  }).describe('User who created the feature flag'),
  '+': 'reject',
}).describe('A feature flag definition')

export type FeatureSearchResponseSchema = typeof FeatureSearchResponseSchemaSchema.infer

export const FeatureStrategySegmentSchemaSchema = type({
  segmentId: type('number.integer').describe('The ID of the segment'),
  featureStrategyId: type('string').describe('The ID of the strategy'),
  '+': 'reject',
}).describe('An object containing a segment identifier and a strategy identifier.')

export type FeatureStrategySegmentSchema = typeof FeatureStrategySegmentSchemaSchema.infer

export const FeatureTypeCountSchemaSchema = type({
  type: type('string').describe(
    'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
  ),
  count: type('number').describe('Number of feature flags of this type'),
  '+': 'reject',
}).describe('A count of feature flags of a specific type')

export type FeatureTypeCountSchema = typeof FeatureTypeCountSchemaSchema.infer

export const FeatureTypeSchemaSchema = type({
  id: type('string').describe('The identifier of this feature flag type.'),
  name: type('string').describe('The display name of this feature flag type.'),
  description: type('string').describe(
    'A description of what this feature flag type is intended to be used for.',
  ),
  lifetimeDays: type('number.integer >= 0 | null').describe(
    'How many days it takes before a feature flag of this type is flagged as [potentially stale](https://docs.getunleash.io/concepts/technical-debt#stale-and-potentially-stale-toggles) by Unleash. If this value is `null`, Unleash will never mark it as potentially stale.',
  ),
  '+': 'reject',
}).describe(
  'A [feature flag type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types).',
)

export type FeatureTypeSchema = typeof FeatureTypeSchemaSchema.infer

export const FeatureTypesSchemaSchema = type({
  version: type('1').describe(
    'The schema version used to describe the feature flag types listed in the `types` property.',
  ),
  types: type(FeatureTypeSchemaSchema).array().describe('The list of feature flag types.'),
  '+': 'reject',
}).describe(
  'A list of [feature flag types](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types) and the schema version used to represent those feature types.',
)

export type FeatureTypesSchema = typeof FeatureTypesSchemaSchema.infer

export const FeatureUsageSchemaSchema = type({
  version: type('number.integer >= 1').describe('The version of this schema'),
  maturity: type('string').describe(
    'The maturity level of this API (alpha, beta, stable, deprecated)',
  ),
  featureName: type('string').describe('The name of the feature'),
  lastHourUsage: type(FeatureEnvironmentMetricsSchemaSchema)
    .array()
    .describe(
      'Last hour statistics. Accumulated per feature per environment. Contains counts for evaluations to true (yes) and to false (no)',
    ),
  'totalUsage?': type(FeatureEnvironmentTotalUsageSchemaSchema)
    .array()
    .describe(
      'Total usage per environment, accumulated over the metrics retention period and sorted by environment name.',
    ),
  seenApplications: type('string[]').describe('A list of applications seen using this feature'),
  '+': 'reject',
}).describe(
  'How many applications have seen this feature flag, as well as how this feature was evaluated the last hour',
)

export type FeatureUsageSchema = typeof FeatureUsageSchemaSchema.infer

export const FeatureVariantsSchemaSchema = type({
  version: type('number.integer').describe('The version of the feature variants schema.'),
  variants: type(VariantSchemaSchema)
    .array()
    .describe('All variants defined for a specific feature flag.'),
  '+': 'reject',
}).describe('A versioned collection of feature flag variants.')

export type FeatureVariantsSchema = typeof FeatureVariantsSchemaSchema.infer

export const FeedbackCreateSchemaSchema = type({
  'neverShow?': type('boolean').describe(
    '`true` if the user has asked never to see this feedback questionnaire again. Defaults to `false`.',
  ),
  feedbackId: type('string').describe('The name of the feedback session'),
}).describe('User feedback information to be created.')

export type FeedbackCreateSchema = typeof FeedbackCreateSchemaSchema.infer

export const FeedbackResponseSchemaSchema = type({
  'userId?': type('number.integer').describe('The ID of the user that gave the feedback.'),
  'neverShow?': type('boolean').describe(
    '`true` if the user has asked never to see this feedback questionnaire again.',
  ),
  'given?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When this feedback was given'),
  'feedbackId?': type('string').describe('The name of the feedback session'),
  '+': 'reject',
}).describe('User feedback information about a particular feedback item.')

export type FeedbackResponseSchema = typeof FeedbackResponseSchemaSchema.infer

export const FeedbackUpdateSchemaSchema = type({
  'userId?': type('number.integer').describe('The ID of the user that gave the feedback.'),
  'neverShow?': type('boolean').describe(
    '`true` if the user has asked never to see this feedback questionnaire again.',
  ),
  'given?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When this feedback was given'),
}).describe('User feedback information to be updated.')

export type FeedbackUpdateSchema = typeof FeedbackUpdateSchemaSchema.infer

export const FlagCreatorsSchemaSchema = type({
  total: type('number.integer').describe(
    'The total number of flag creators matching the search and access filters.',
  ),
  flagCreators: type(
    type({
      id: type('number.integer').describe('The user id.'),
      name: type('string').describe(
        "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('The flag creators returned in the current page.'),
}).describe('A paginated list of users who have created flags across accessible projects.')

export type FlagCreatorsSchema = typeof FlagCreatorsSchemaSchema.infer

export const FrontendApiClientSchemaSchema = type({
  appName: type('string').describe('Name of the application using Unleash'),
  'instanceId?': type('string').describe(
    'Instance id for this application (typically hostname, podId or similar)',
  ),
  'sdkVersion?': type('string').describe(
    'Optional field that describes the sdk version (name:version)',
  ),
  'environment?': type('string').describe('deprecated'),
  interval: type('number').describe(
    'At which interval, in milliseconds, will this client be expected to send metrics',
  ),
  started: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('number')
    .describe('When this client started. Should be reported as ISO8601 time.'),
  strategies: type('string[]').describe('List of strategies implemented by this application'),
}).describe('Frontend SDK client registration information')

export type FrontendApiClientSchema = typeof FrontendApiClientSchemaSchema.infer

export const FrontendApiFeatureSchemaSchema = type({
  name: type('string').describe('Unique feature name.'),
  enabled: type('boolean').describe('Always set to `true`.'),
  impressionData: type('boolean').describe(
    '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
  ),
  'variant?': type({
    name: type('string').describe('The variants name. Is unique for this feature flag'),
    enabled: type('boolean').describe('Whether the variant is enabled or not.'),
    'payload?': type({
      type: type("'json' | 'csv' | 'string' | 'number'").describe('The format of the payload.'),
      value: type('string').describe('The payload value stringified.'),
      '+': 'reject',
    }).describe('Extra data configured for this variant'),
    'feature_enabled?': type('boolean').describe('Whether the feature is enabled or not.'),
    'featureEnabled?': type('boolean').describe('Use `feature_enabled` instead.'),
    '+': 'reject',
  }).describe('Variant details'),
  '+': 'reject',
}).describe('Frontend API feature')

export type FrontendApiFeatureSchema = typeof FrontendApiFeatureSchemaSchema.infer

export const FrontendApiFeaturesPostSchemaSchema = type({
  'context?': type({
    'appName?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .describe('The name of the application.'),
    'currentTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'A DateTime (or similar) data class instance or a string in an RFC3339-compatible format. Defaults to the current time if not set by the user.',
    ),
    'environment?': type('string').describe('The environment the app is running in.'),
    'properties?': type({ '[string]': 'string' }).describe('Additional Unleash context properties'),
    'remoteAddress?': type('string').describe("The app's IP address"),
    'sessionId?': type('string').describe('An identifier for the current session'),
    'userId?': type('string').describe('An identifier for the current user'),
    '+': 'delete',
  }).describe('The Unleash context.'),
  '+': 'delete',
}).describe('The Unleash frontend API POST request body.')

export type FrontendApiFeaturesPostSchema = typeof FrontendApiFeaturesPostSchemaSchema.infer

export const FrontendApiFeaturesSchemaSchema = type({
  toggles: type(FrontendApiFeatureSchemaSchema)
    .array()
    .describe('The actual features returned to the Frontend SDK'),
  '+': 'reject',
}).describe('Frontend SDK features list')

export type FrontendApiFeaturesSchema = typeof FrontendApiFeaturesSchemaSchema.infer

export const GroupItemSchemaSchema = type({
  'id?': type('number.integer').describe('The group id'),
  name: type('string').describe('The name of the group'),
  'description?': type('string | null').describe('A custom description of the group'),
  'mappingsSSO?': type('string[]').describe(
    'A list of SSO groups that should map to this Unleash group',
  ),
  'rootRole?': type('number | null').describe(
    'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
  ),
  'scimId?': type('string | null').describe(
    'The SCIM ID of the group, only present if managed by SCIM',
  ),
  '+': 'reject',
}).describe('A detailed information about a user group')

export type GroupItemSchema = typeof GroupItemSchemaSchema.infer

export const UserSchemaSchema = type({
  id: type('number.integer').describe('The user id'),
  'name?': type('string | null').describe('Name of the user'),
  'email?': type('string').describe('Email of the user'),
  'username?': type('string | null').describe('A unique username for the user'),
  'imageUrl?': type('string').describe('URL used for the user profile image'),
  'inviteLink?': type('string').describe(
    'If the user is actively inviting other users, this is the link that can be shared with other users',
  ),
  'loginAttempts?': type('number.integer >= 0').describe(
    'How many unsuccessful attempts at logging in has the user made',
  ),
  'emailSent?': type('boolean').describe('Is the welcome email sent to the user or not'),
  'rootRole?': type('number.integer >= 0').describe(
    'Which [root role](https://docs.getunleash.io/concepts/rbac#predefined-roles) this user is assigned',
  ),
  'seenAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The last time this user logged in'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The user was created at this time'),
  'accountType?': type("'User' | 'Service Account'").describe(
    'A user is either an actual User or a Service Account',
  ),
  'permissions?': type('string[]').describe('Deprecated'),
  'scimId?': type('string | null').describe(
    'The SCIM ID of the user, only present if managed by SCIM',
  ),
  'seatType?': type('string | null').describe('The seat type of this user'),
  'companyRole?': type('string | null').describe('The role of the user within the company.'),
  'productUpdatesEmailConsent?': type('boolean | null').describe(
    'Whether the user has consented to receive product update emails.',
  ),
  'activeSessions?': type('number.integer | null').describe(
    'Count of active browser sessions for this user',
  ),
  'deletedSessions?': type('number').describe(
    'Experimental. The number of deleted browser sessions after last login',
  ),
  '+': 'reject',
}).describe('An Unleash user')

export type UserSchema = typeof UserSchemaSchema.infer

export const GroupUserModelSchemaSchema = type({
  'joinedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date when the user joined the group'),
  'createdBy?': type('string | null').describe(
    'The username of the user who added this user to this group',
  ),
  user: UserSchemaSchema,
  '+': 'reject',
}).describe('Details for a single user belonging to a group')

export type GroupUserModelSchema = typeof GroupUserModelSchemaSchema.infer

export const GroupSchemaSchema = type({
  'id?': type('number.integer').describe('The group id'),
  name: type('string').describe('The name of the group'),
  'description?': type('string | null').describe('A custom description of the group'),
  'mappingsSSO?': type('string[]').describe(
    'A list of SSO groups that should map to this Unleash group',
  ),
  'rootRole?': type('number | null').describe(
    'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
  ),
  'createdBy?': type('string | null').describe('A user who created this group'),
  'createdAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When was this group created'),
  'users?': type(GroupUserModelSchemaSchema)
    .array()
    .describe('A list of users belonging to this group'),
  'projects?': type('string[]').describe('A list of projects where this group is used'),
  'userCount?': type('number.integer >= 0').describe(
    'The number of users that belong to this group',
  ),
  'scimId?': type('string | null').describe(
    'The SCIM ID of the group, only present if managed by SCIM',
  ),
  '+': 'reject',
}).describe('A detailed information about a user group')

export type GroupSchema = typeof GroupSchemaSchema.infer

export const GroupWriteResponseSchemaSchema = type({
  'id?': type('number.integer').describe('The group id'),
  name: type('string').describe('The name of the group'),
  'description?': type('string | null').describe('A custom description of the group'),
  'mappingsSSO?': type('string[]').describe(
    'A list of SSO groups that should map to this Unleash group',
  ),
  'rootRole?': type('number | null').describe(
    'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
  ),
  'createdBy?': type('string | null').describe('A user who created this group'),
  'createdAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When was this group created'),
  'projects?': type('string[]').describe('A list of projects where this group is used'),
  'userCount?': type('number.integer >= 0').describe(
    'The number of users that belong to this group',
  ),
  'scimId?': type('string | null').describe(
    'The SCIM ID of the group, only present if managed by SCIM',
  ),
  '+': 'reject',
}).describe(
  'A user group returned after create or update. User membership is intentionally omitted; fetch the group resource when membership details are needed.',
)

export type GroupWriteResponseSchema = typeof GroupWriteResponseSchemaSchema.infer

export const GroupsSchemaSchema = type({
  'groups?': type(GroupSchemaSchema).array().describe('A list of groups'),
  '+': 'reject',
}).describe('A list of [user groups](https://docs.getunleash.io/concepts/rbac#user-groups)')

export type GroupsSchema = typeof GroupsSchemaSchema.infer

export const HealthCheckSchemaSchema = type({
  health: type("'GOOD' | 'BAD'").describe(
    'The state this Unleash instance is in. GOOD if the server is up and running. It never returns BAD, if the server is unhealthy you will get an unsuccessful http response.',
  ),
  '+': 'reject',
}).describe(
  'Used by service orchestrators to decide whether this Unleash instance should be marked as healthy or unhealthy',
)

export type HealthCheckSchema = typeof HealthCheckSchemaSchema.infer

export const ProjectEnvironmentSchemaSchema = type({
  environment: type('string').describe('The environment to add to the project'),
  'changeRequestsEnabled?': type('boolean').describe(
    'Whether change requests should be enabled or for this environment on the project or not',
  ),
  'defaultStrategy?': CreateFeatureStrategySchemaSchema.describe(
    'A default strategy to create for this environment on the project.',
  ),
  '+': 'reject',
}).describe(
  'Add an environment to a project, optionally also sets if change requests are enabled for this environment on the project',
)

export type ProjectEnvironmentSchema = typeof ProjectEnvironmentSchemaSchema.infer

export const ProjectStatsSchemaSchema = type({
  avgTimeToProdCurrentWindow: type('number').describe(
    'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
  ),
  createdCurrentWindow: type('number').describe(
    'The number of feature flags created during the current window',
  ),
  createdPastWindow: type('number').describe(
    'The number of feature flags created during the previous window',
  ),
  archivedCurrentWindow: type('number').describe(
    'The number of feature flags that were archived during the current window',
  ),
  archivedPastWindow: type('number').describe(
    'The number of feature flags that were archived during the previous window',
  ),
  projectActivityCurrentWindow: type('number').describe(
    'The number of project events that occurred during the current window',
  ),
  projectActivityPastWindow: type('number').describe(
    'The number of project events that occurred during the previous window',
  ),
  projectMembersAddedCurrentWindow: type('number').describe(
    'The number of members that were added to the project during the current window',
  ),
  '+': 'reject',
}).describe(
  'Statistics for a project, including the average time to production, number of features created, the project activity and more.\n\nStats are divided into current and previous **windows**.\n- The **current window** is the past 30 days.\n- The **previous window** is the 30 days **before** the current window (from 60 to 30 days ago)',
)

export type ProjectStatsSchema = typeof ProjectStatsSchemaSchema.infer

export const HealthOverviewSchemaSchema = type({
  version: type('number.integer').describe('The project overview version.'),
  name: type('string').describe("The project's name"),
  'description?': type('string | null').describe("The project's description"),
  defaultStickiness: type('string').describe(
    'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
  ),
  mode: type("'open' | 'protected' | 'private'").describe(
    "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
  ),
  'featureLimit?': type('number | null').describe(
    'A limit on the number of features allowed in the project. Null if no limit.',
  ),
  members: type('number.integer >= 0').describe('The number of users/members in the project.'),
  health: type('number.integer').describe('Use `technicalDebt` instead.'),
  technicalDebt: type('number >= 0 & number <= 100').describe(
    "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
  ),
  environments: type(ProjectEnvironmentSchemaSchema)
    .array()
    .describe('An array containing the names of all the environments configured for the project.'),
  features: type(FeatureSchemaSchema)
    .array()
    .describe(
      'An array containing an overview of all the features of the project and their individual status',
    ),
  'updatedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the project was last updated.'),
  'createdAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the project was last updated.'),
  'favorite?': type('boolean').describe(
    'Indicates if the project has been marked as a favorite by the current user requesting the project health overview.',
  ),
  'stats?': ProjectStatsSchemaSchema.describe('Project statistics'),
  'featureNaming?': CreateFeatureNamingPatternSchemaSchema,
  '+': 'reject',
}).describe(
  "An overview of a project's stats and its health as described in the documentation on [technical debt](https://docs.getunleash.io/concepts/technical-debt)",
)

export type HealthOverviewSchema = typeof HealthOverviewSchemaSchema.infer

export const HealthReportSchemaSchema = type({
  version: type('number.integer').describe('The project overview version.'),
  name: type('string').describe("The project's name"),
  'description?': type('string | null').describe("The project's description"),
  defaultStickiness: type('string').describe(
    'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
  ),
  mode: type("'open' | 'protected' | 'private'").describe(
    "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
  ),
  'featureLimit?': type('number | null').describe(
    'A limit on the number of features allowed in the project. Null if no limit.',
  ),
  members: type('number.integer >= 0').describe('The number of users/members in the project.'),
  health: type('number.integer').describe('Use `technicalDebt` instead.'),
  technicalDebt: type('number >= 0 & number <= 100').describe(
    "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
  ),
  environments: type(ProjectEnvironmentSchemaSchema)
    .array()
    .describe('An array containing the names of all the environments configured for the project.'),
  features: type(FeatureSchemaSchema)
    .array()
    .describe(
      'An array containing an overview of all the features of the project and their individual status',
    ),
  'updatedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the project was last updated.'),
  'createdAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the project was last updated.'),
  'favorite?': type('boolean').describe(
    'Indicates if the project has been marked as a favorite by the current user requesting the project health overview.',
  ),
  'stats?': ProjectStatsSchemaSchema.describe('Project statistics'),
  'featureNaming?': CreateFeatureNamingPatternSchemaSchema,
  potentiallyStaleCount: type('number').describe('The number of potentially stale feature flags.'),
  activeCount: type('number').describe('The number of active feature flags.'),
  staleCount: type('number').describe('The number of stale feature flags.'),
  '+': 'reject',
}).describe(
  'A report of the current health of the requested project, with datapoints like counters of currently active, stale, and potentially stale feature flags.',
)

export type HealthReportSchema = typeof HealthReportSchemaSchema.infer

export const IdSchemaSchema = type({
  id: type('string').describe('User email'),
  '+': 'reject',
}).describe('Email id used for password reset')

export type IdSchema = typeof IdSchemaSchema.infer

export const IdsSchemaSchema = type({
  ids: type('number >= 0[]').describe('Ids, for instance userid'),
  '+': 'reject',
}).describe('Used for bulk deleting multiple ids')

export type IdsSchema = typeof IdsSchemaSchema.infer

export const ImportTogglesSchemaSchema = type({
  project: type('string').describe(
    'The exported [project](https://docs.getunleash.io/concepts/projects)',
  ),
  environment: type('string').describe(
    'The exported [environment](https://docs.getunleash.io/concepts/environments)',
  ),
  data: ExportResultSchemaSchema,
  '+': 'reject',
}).describe('The result of the export operation for a project and environment, used at import')

export type ImportTogglesSchema = typeof ImportTogglesSchemaSchema.infer

export const ImportTogglesValidateItemSchemaSchema = type({
  message: type('string').describe('The validation error message'),
  affectedItems: type('string[]').describe('The items affected by this error message '),
  '+': 'reject',
}).describe('A description of an error or warning pertaining to a feature flag import job.')

export type ImportTogglesValidateItemSchema = typeof ImportTogglesValidateItemSchemaSchema.infer

export const ImportTogglesValidateSchemaSchema = type({
  errors: type(ImportTogglesValidateItemSchemaSchema)
    .array()
    .describe('A list of errors that prevent the provided data from being successfully imported.'),
  warnings: type(ImportTogglesValidateItemSchemaSchema)
    .array()
    .describe('A list of warnings related to the provided data.'),
  'permissions?': type(ImportTogglesValidateItemSchemaSchema)
    .array()
    .describe(
      'Any additional permissions required to import the data. If the list is empty, you require no additional permissions beyond what your user already has.',
    ),
  '+': 'reject',
}).describe(
  'An object containing [feature import](https://docs.getunleash.io/concepts/import-export) validation results.',
)

export type ImportTogglesValidateSchema = typeof ImportTogglesValidateSchemaSchema.infer

export const InactiveUserSchemaSchema = type({
  id: type('number.integer >= 0').describe('The user id'),
  'name?': type('string | null').describe('Name of the user'),
  'email?': type('string').describe('Email of the user'),
  'username?': type('string | null').describe('A unique username for the user'),
  'seenAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The last time this user logged in'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The user was created at this time'),
  'patSeenAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe("The last time this user's PAT token (if any) was used"),
  '+': 'reject',
}).describe('A Unleash user that has been flagged as inactive')

export type InactiveUserSchema = typeof InactiveUserSchemaSchema.infer

export const InactiveUsersSchemaSchema = type({
  version: type('number.integer >= 1').describe(
    'The version of this schema. Used to keep track of compatibility',
  ),
  inactiveUsers: type(InactiveUserSchemaSchema)
    .array()
    .describe('The list of users that are flagged as inactive'),
  totalInactiveUsers: type('number.integer').describe('The total number of inactive users'),
  '+': 'reject',
}).describe('A list of users that has been flagged as inactive')

export type InactiveUsersSchema = typeof InactiveUsersSchemaSchema.infer

export const InstanceAdminStatsSchemaSchema = type({
  instanceId: type('string').describe(
    'A unique identifier for this instance. Generated by the database migration scripts at first run. Typically a UUID.',
  ),
  'timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When these statistics were produced'),
  'versionOSS?': type('string').describe(
    'The version of Unleash OSS that is bundled in this instance',
  ),
  'versionEnterprise?': type('string').describe(
    'The version of Unleash Enterprise that is bundled in this instance',
  ),
  'users?': type('number.integer >= 0').describe('The number of users this instance has'),
  'previousDayMetricsBucketsCount?': type({
    'enabledCount?': type('number.integer >= 0').describe(
      'The number of enabled/disabled metrics buckets recorded in the previous day',
    ),
    'variantCount?': type('number.integer >= 0').describe(
      'The number of variant metrics buckets recorded in the previous day',
    ),
  }).describe(
    'The number client metrics buckets records recorded in the previous day. # features * # apps * # envs * # hours with metrics',
  ),
  'activeUsers?': type({
    'last7?': type('number.integer >= 0').describe('The number of active users in the last 7 days'),
    'last30?': type('number.integer >= 0').describe(
      'The number of active users in the last 30 days',
    ),
    'last60?': type('number.integer >= 0').describe(
      'The number of active users in the last 60 days',
    ),
    'last90?': type('number.integer >= 0').describe(
      'The number of active users in the last 90 days',
    ),
  }).describe('The number of active users in the last 7, 30 and 90 days'),
  'licensedUsers?': type('number.integer >= 0').describe(
    'The number of users who had access to Unleash within the last 30 days, including those who may have been deleted during this period.',
  ),
  'productionChanges?': type({
    'last30?': type('number.integer >= 0').describe(
      'The number of changes in production in the last 30 days',
    ),
    'last60?': type('number.integer >= 0').describe(
      'The number of changes in production in the last 60 days',
    ),
    'last90?': type('number.integer >= 0').describe(
      'The number of changes in production in the last 90 days',
    ),
  }).describe('The number of changes to the production environment in the last 30, 60 and 90 days'),
  'featureToggles?': type('number.integer >= 0').describe(
    'The number of feature-toggles this instance has',
  ),
  'projects?': type('number.integer >= 0').describe(
    'The number of projects defined in this instance.',
  ),
  'contextFields?': type('number.integer >= 0').describe(
    'The number of context fields defined in this instance.',
  ),
  'roles?': type('number.integer >= 0').describe('The number of roles defined in this instance'),
  'groups?': type('number.integer >= 0').describe('The number of groups defined in this instance'),
  'environments?': type('number.integer >= 0').describe(
    'The number of environments defined in this instance',
  ),
  'segments?': type('number.integer >= 0').describe(
    'The number of segments defined in this instance',
  ),
  'strategies?': type('number.integer >= 0').describe(
    'The number of strategies defined in this instance',
  ),
  'SAMLenabled?': type('boolean').describe(
    'Whether or not SAML authentication is enabled for this instance',
  ),
  'OIDCenabled?': type('boolean').describe(
    'Whether or not OIDC authentication is enabled for this instance',
  ),
  'clientApps?': type(
    type({
      'range?': type("'allTime' | '30d' | '7d'").describe('A description of a time range'),
      'count?': type('number.integer').describe(
        'The number of client applications that have been observed in this period',
      ),
    }).describe(
      'An entry describing how many client applications has been observed over the defined range',
    ),
  )
    .array()
    .describe(
      'A count of connected applications in the last week, last month and all time since last restart',
    ),
  'featureExports?': type('number.integer >= 0').describe(
    'The number of export operations on this instance',
  ),
  'featureImports?': type('number.integer >= 0').describe(
    'The number of import operations on this instance',
  ),
  'apiTokens?': type({
    'admin?': type('number.integer >= 0').describe('The number of admin tokens.'),
    'client?': type('number.integer >= 0').describe('The number of client tokens.'),
    'frontend?': type('number.integer >= 0').describe('The number of frontend tokens.'),
  }).describe('The number of API tokens in Unleash, split by type'),
  'maxEnvironmentStrategies?': type('number.integer >= 0').describe(
    'The highest number of strategies used on a single feature flag in a single environment.',
  ),
  'maxConstraints?': type('number.integer >= 0').describe(
    'The highest number of constraints used on a single strategy.',
  ),
  'maxConstraintValues?': type('number.integer >= 0').describe(
    'The highest number of constraint values used on a single constraint.',
  ),
  'releaseTemplates?': type('number.integer >= 0').describe(
    'The number of release templates in this instance',
  ),
  'releasePlans?': type('number.integer >= 0').describe(
    'The number of release plans in this instance',
  ),
  'edgeInstanceUsage?': type({ '[string]': 'number >= 0' }).describe(
    'The average number of edge instances, per month, in the last 12 months, rounded to 3 decimal places',
  ),
  'readOnlyUsers?': type('number.integer >= 0').describe(
    'The number of ReadOnly users in this instance',
  ),
  'sum?': type('string').describe(
    'A SHA-256 checksum of the instance statistics to be used to verify that the data in this object has not been tampered with',
  ),
  '+': 'reject',
}).describe(
  'Information about an instance and statistics about usage of various features of Unleash',
)

export type InstanceAdminStatsSchema = typeof InstanceAdminStatsSchemaSchema.infer

export const IntegrationEventSchemaSchema = type({
  id: type('string')
    .and(/^[0-9]+$/)
    .describe(
      "The integration event's ID. Integration event IDs are incrementing integers. In other words, a more recently created integration event will always have a higher ID than an older one. This ID is represented as a string since it is a BigInt.",
    ),
  integrationId: type('number.integer').describe(
    'The ID of the integration that the integration event belongs to.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time of when the integration event was created. In other words, the date and time of when the integration handled the event.',
  ),
  state: type("'success' | 'failed' | 'successWithErrors'").describe(
    'The state of the integration event. Can be one of `success`, `failed` or `successWithErrors`.',
  ),
  stateDetails: type('string').describe('Details about the state of the integration event.'),
  event: EventSchemaSchema.describe('The event that triggered this integration event.'),
  details: type({}).describe(
    'Detailed information about the integration event. The contents vary depending on the type of integration and the specific details.',
  ),
  '+': 'reject',
}).describe('An object describing an integration event.')

export type IntegrationEventSchema = typeof IntegrationEventSchemaSchema.infer

export const IntegrationEventsSchemaSchema = type({
  integrationEvents: type(IntegrationEventSchemaSchema)
    .array()
    .describe('A list of integration events.'),
  '+': 'reject',
}).describe('A response model with a list of integration events.')

export type IntegrationEventsSchema = typeof IntegrationEventsSchemaSchema.infer

export const LoginSchemaSchema = type({
  username: type('string').describe('The username trying to log in'),
  password: type('string').describe('The password of the user trying to log in'),
  '+': 'reject',
}).describe('A username/password login request')

export type LoginSchema = typeof LoginSchemaSchema.infer

export const MaintenanceSchemaSchema = type({
  enabled: type('boolean').describe('Whether maintenance mode is enabled or not.'),
  '+': 'reject',
}).describe("The current state of Unleash's maintenance mode feature.")

export type MaintenanceSchema = typeof MaintenanceSchemaSchema.infer

export const PermissionSchemaSchema = type({
  permission: type('string').describe(
    '[Project](https://docs.getunleash.io/concepts/rbac#project-level-permissions) or [environment](https://docs.getunleash.io/concepts/rbac#environment-level-permissions) permission name',
  ),
  'project?': type('string').describe('The project this permission applies to'),
  'environment?': type('string').describe('The environment this permission applies to'),
  '+': 'reject',
}).describe('Project and environment permissions')

export type PermissionSchema = typeof PermissionSchemaSchema.infer

export const MeSchemaSchema = type({
  user: UserSchemaSchema,
  permissions: type(PermissionSchemaSchema)
    .array()
    .describe('User permissions for projects and environments'),
  feedback: type(FeedbackResponseSchemaSchema).array().describe('User feedback information'),
  splash: type({ '[string]': 'boolean' }).describe('Splash screen configuration'),
  '+': 'reject',
}).describe('Detailed user information')

export type MeSchema = typeof MeSchemaSchema.infer

export const MetricQuerySchemaSchema = type({
  metricName: type('string').describe(
    'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
  ),
  timeRange: type("'hour' | 'day' | 'week' | 'month'").describe(
    'The time range for the metric data.',
  ),
  aggregationMode: type("'rps' | 'count' | 'avg' | 'sum' | 'p95' | 'p99' | 'p50'").describe(
    'The aggregation mode for the metric data.',
  ),
  labelSelectors: type({ '[string]': 'string[]' }).describe(
    'The selected labels and their values for filtering the metric data.',
  ),
  'source?': type("'internal' | 'external'").describe(
    'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
  ),
  '+': 'reject',
}).describe('Common metric query configuration for selecting and filtering metric data.')

export type MetricQuerySchema = typeof MetricQuerySchemaSchema.infer

export const NameSchemaSchema = type({
  name: type('string').describe('The name of the represented object.'),
  '+': 'reject',
}).describe('An object with a name')

export type NameSchema = typeof NameSchemaSchema.infer

export const OnboardingStatusSchemaSchema = type(
  type({ status: "'onboarding-started' | 'sdk-connected' | 'onboarded'", '+': 'reject' }),
)
  .or(
    type({
      status: "'first-flag-created'",
      feature: type('string').describe('The name of the feature flag'),
      '+': 'reject',
    }),
  )
  .describe('The current onboarding status of a project.')

export type OnboardingStatusSchema = typeof OnboardingStatusSchemaSchema.infer

export const OutdatedSdksSchemaSchema = type({
  sdks: type(
    type({
      sdkVersion: type('string').describe(
        'An outdated SDK version identifier. Usually formatted as "unleash-client-<language>:<version>"',
      ),
      applications: type(type('string').describe('Name of the application'))
        .array()
        .describe('A list of applications using the SDK version'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('A list of SDKs'),
  '+': 'reject',
}).describe('Data about outdated SDKs that should be upgraded.')

export type OutdatedSdksSchema = typeof OutdatedSdksSchemaSchema.infer

export const ParentFeatureOptionsSchemaSchema = type('string[]').describe(
  'A list of parent feature names available for a given child feature. Features that have their own parents are excluded.',
)

export type ParentFeatureOptionsSchema = typeof ParentFeatureOptionsSchemaSchema.infer

export const ParentVariantOptionsSchemaSchema = type('string[]').describe(
  'A list of parent variant names available for a given parent feature. This list includes strategy variants and feature environment variants.',
)

export type ParentVariantOptionsSchema = typeof ParentVariantOptionsSchemaSchema.infer

export const PasswordSchemaSchema = type({
  password: type('string').describe('The new password to change or validate.'),
  'oldPassword?': type('string').describe(
    'The old password the user is changing. This field is for the non-admin users changing their own password.',
  ),
  'confirmPassword?': type('string').describe(
    'The confirmation of the new password. This field is for the non-admin users changing their own password.',
  ),
  '+': 'reject',
}).describe('Fields used to create new password or update old password')

export type PasswordSchema = typeof PasswordSchemaSchema.infer

export const PatSchemaSchema = type({
  id: type('number.integer >= 1').describe(
    "The PAT's ID. PAT IDs are incrementing integers. In other words, a more recently created PAT will always have a higher ID than an older one.",
  ),
  'secret?': type('string').describe(
    'The token used for authentication. It is automatically generated by Unleash when the PAT is created and that is the only time this property is returned.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time of when the PAT was created.'),
  'seenAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'When the PAT was last seen/used to authenticate with. `null` if it has not been used yet.',
    ),
  'userId?': type('number.integer').describe('The ID of the user this PAT belongs to.'),
  'expiryWarning?': type("'expires-soon' | 'expired'").describe(
    'A warning about the expiration of this PAT, absent when there is nothing to warn about. `expires-soon` means the PAT is past the middle of its lifetime and expires within one of the configured `tokenExpiryNotificationDays` lead times; `expired` means it is no longer usable.',
  ),
  description: type('string').describe("The PAT's description."),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The PAT's expiration date."),
}).describe(
  'Describes a [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PAT. PATs are automatically scoped to the authenticated user.',
)

export type PatSchema = typeof PatSchemaSchema.infer

export const PatchSchemaSchema = type({
  path: type('string').describe('The path to the property to operate on'),
  op: type("'add' | 'remove' | 'replace' | 'copy' | 'move' | 'test'").describe(
    'The kind of operation to perform',
  ),
  'from?': type('string').describe(
    'The target to move or copy from, if performing one of those operations',
  ),
  'value?': type('unknown').describe(
    'The value to add or replace, if performing one of those operations',
  ),
}).describe('A [JSON patch](https://www.rfc-editor.org/rfc/rfc6902) operation description')

export type PatchSchema = typeof PatchSchemaSchema.infer

export const PatchesSchemaSchema = type(PatchSchemaSchema).array().describe('A list of patches')

export type PatchesSchema = typeof PatchesSchemaSchema.infer

export const PatsSchemaSchema = type({
  'pats?': type(PatSchemaSchema).array().describe('A collection of PATs.'),
}).describe(
  'Contains a collection of [personal access tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens), or PATs. PATs are automatically scoped to the authenticated user.',
)

export type PatsSchema = typeof PatsSchemaSchema.infer

export const PersonalDashboardProjectDetailsSchemaSchema = type({
  insights: type({
    avgHealthCurrentWindow: type('number.integer >= 0 | null').describe(
      "The project's average health score over the last 4 weeks",
    ),
    avgHealthPastWindow: type('number.integer >= 0 | null').describe(
      "The project's average health score over the previous 4-week window",
    ),
    totalFlags: type('number.integer >= 0').describe('The current number of non-archived flags'),
    activeFlags: type('number.integer >= 0').describe(
      'The number of active flags that are not stale or potentially stale',
    ),
    staleFlags: type('number.integer >= 0').describe(
      'The current number of flags that have been manually marked as stale',
    ),
    potentiallyStaleFlags: type('number.integer >= 0').describe(
      'The number of potentially stale flags as calculated by Unleash',
    ),
    health: type('number.integer >= 0').describe('Use `technicalDebt` instead.'),
    technicalDebt: type('number.integer >= 0 & number.integer <= 100').describe(
      "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
    ),
    '+': 'reject',
  }).describe('Insights for the project, including flag data and project health information.'),
  onboardingStatus: OnboardingStatusSchemaSchema,
  latestEvents: type(
    type({
      id: type('number.integer >= 1').describe('The ID of the event.'),
      summary: type('string | null').describe(
        '**[Experimental]** A markdown-formatted summary of the event.',
      ),
      createdBy: type('string').describe('Which user created this event'),
      createdByImageUrl: type('string').describe(
        'URL used for the user profile image of the event author',
      ),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the event was recorded'),
      '+': 'reject',
    }).describe('An event summary'),
  )
    .array()
    .describe('The latest events for the project.'),
  owners: type(
    type(
      type(
        type(
          type({
            ownerType: "'user'",
            name: 'string',
            'imageUrl?': 'string | null',
            'email?': 'string | null',
          }),
        ).or(type({ ownerType: "'group'", name: 'string' })),
      ).array(),
    ).and(type('unknown[] >= 1')),
  )
    .or(type(type(type({ ownerType: "'system'" })).array()).and(type('unknown[] == 1')))
    .describe(
      'The users and/or groups that have the "owner" role in this project. If no such users or groups exist, the list will contain the "system" owner instead.',
    ),
  roles: type(
    type({
      name: type('string').describe('The name of the role'),
      id: type('number.integer').describe('The id of the role'),
      type: type("'custom' | 'project'").describe('The type of the role'),
      '+': 'reject',
    }).describe('An Unleash role.'),
  )
    .array()
    .describe('The list of roles that the user has in this project.'),
  '+': 'reject',
}).describe('Project details in personal dashboard')

export type PersonalDashboardProjectDetailsSchema =
  typeof PersonalDashboardProjectDetailsSchemaSchema.infer

export const PersonalDashboardSchemaSchema = type({
  admins: type(
    type({
      id: type('number.integer').describe('The user ID.'),
      'name?': type('string').describe("The user's name."),
      'username?': type('string').describe("The user's username."),
      'imageUrl?': 'string',
      'email?': 'string',
    }),
  )
    .array()
    .describe('Users with the admin role in Unleash.'),
  projectOwners: type(
    type({
      ownerType: type("'user'").describe('The type of the owner; will always be `user`.'),
      name: type('string').describe(
        "The name displayed for the user. Can be the user's name, username, or email, depending on what they have provided.",
      ),
      'imageUrl?': type('string | null').describe("The URL of the user's profile image."),
      'email?': type('string | null').describe("The user's email address."),
    }),
  )
    .array()
    .describe(
      'Users with the project owner role in Unleash. Only contains owners of projects that are visible to the user.',
    ),
  projects: type(
    type({
      id: type('string').describe('The id of the project'),
      name: type('string').describe('The name of the project'),
      health: type('number.integer >= 0').describe('Use `technicalDebt` instead.'),
      technicalDebt: type('number.integer >= 0 & number.integer <= 100').describe(
        "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
      ),
      memberCount: type('number.integer >= 0').describe('The number of members this project has'),
      featureCount: type('number.integer >= 0').describe('The number of features this project has'),
      '+': 'reject',
    }),
  )
    .array()
    .describe(
      'A list of projects that a user participates in with any role e.g. member or owner or any custom role',
    ),
  flags: type(
    type({
      name: type('string').describe('The name of the flag'),
      project: type('string').describe('The id of the feature project'),
      type: type('string').describe('The type of the feature flag'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('A list of flags a user created or favorited'),
  '+': 'reject',
}).describe('Project and flags relevant to the user')

export type PersonalDashboardSchema = typeof PersonalDashboardSchemaSchema.infer

export const PlaygroundFeatureRequestSchemaSchema = type({
  environment: type('string').describe('The environment to evaluate the feature flag in.'),
  context: SdkContextSchemaSchema,
}).describe('Data for the playground API to evaluate a single feature flag')

export type PlaygroundFeatureRequestSchema = typeof PlaygroundFeatureRequestSchemaSchema.infer

export const PlaygroundFeatureSchemaSchema = type({
  name: type('string').describe("The feature's name."),
  projectId: type('string').describe('The ID of the project that contains this feature.'),
  strategies: type({
    result: type("boolean | 'unknown'").describe(
      "The cumulative results of all the feature's strategies. Can be `true`,\n                                  `false`, or `unknown`.\n                                  This property will only be `unknown`\n                                  if one or more of the strategies can't be fully evaluated and the rest of the strategies\n                                  all resolve to `false`.",
    ),
    data: type(PlaygroundStrategySchemaSchema)
      .array()
      .describe('The strategies that apply to this feature.'),
    '+': 'reject',
  }).describe("The feature's applicable strategies and cumulative results of the strategies"),
  'hasUnsatisfiedDependency?': type('boolean').describe(
    'Whether the feature has a parent dependency that is not satisfied',
  ),
  isEnabledInCurrentEnvironment: type('boolean').describe(
    'Whether the feature is active and would be evaluated in the provided environment in a normal SDK context.',
  ),
  isEnabled: type('boolean').describe(
    "Whether this feature is enabled or not in the current environment.\n                          If a feature can't be fully evaluated (that is, `strategies.result` is `unknown`),\n                          this will be `false` to align with how client SDKs treat unresolved feature states.",
  ),
  variant: type(
    type({
      name: type('string').describe(
        "The variant's name. If there is no variant or if the flag is disabled, this will be `disabled`",
      ),
      enabled: type('boolean').describe(
        "Whether the variant is enabled or not. If the feature is disabled or if it doesn't have variants, this property will be `false`",
      ),
      'payload?': type({
        type: type('string').describe('The format of the payload.'),
        value: type('string').describe('The payload value stringified.'),
        '+': 'reject',
      }).describe('An optional payload attached to the variant.'),
      'feature_enabled?': type('boolean').describe('Use `featureEnabled` instead.'),
      'featureEnabled?': type('boolean').describe('Whether the feature is enabled or not.'),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe(
      "The feature variant you receive based on the provided context or the _disabled\n                          variant_. If a feature is disabled or doesn't have any\n                          variants, you would get the _disabled variant_.\n                          Otherwise, you'll get one of thefeature's defined variants.",
    ),
  variants: type(VariantSchemaSchema).array().describe('The feature variants.'),
  '+': 'reject',
}).describe('A simplified feature flag model intended for the Unleash playground.')

export type PlaygroundFeatureSchema = typeof PlaygroundFeatureSchemaSchema.infer

export const PlaygroundFeatureResponseSchemaSchema = type({
  input: PlaygroundFeatureRequestSchemaSchema.describe(
    'The given input used to evaluate the feature.',
  ),
  feature: PlaygroundFeatureSchemaSchema.describe('The evaluated feature.'),
  '+': 'reject',
}).describe('The state of a single feature given the provided input.')

export type PlaygroundFeatureResponseSchema = typeof PlaygroundFeatureResponseSchemaSchema.infer

export const PlaygroundRequestSchemaSchema = type({
  environment: type('string').describe('The environment to evaluate feature flags in.'),
  'projects?': type(type('string[]').describe('A list of projects to check for feature flags in.'))
    .or(type("'*'").describe('Check feature flags in all projects.'))
    .describe('A list of projects to check for feature flags in.'),
  context: SdkContextSchemaSchema,
}).describe('Data for the playground API to evaluate feature flags')

export type PlaygroundRequestSchema = typeof PlaygroundRequestSchemaSchema.infer

export const PlaygroundResponseSchemaSchema = type({
  input: PlaygroundRequestSchemaSchema.describe('The given input used to evaluate the features.'),
  features: type(PlaygroundFeatureSchemaSchema)
    .array()
    .describe('The list of features that have been evaluated.'),
  '+': 'reject',
}).describe('The state of all features given the provided input.')

export type PlaygroundResponseSchema = typeof PlaygroundResponseSchemaSchema.infer

export const RoleSchemaSchema = type({
  id: type('number.integer >= 0').describe('The role id'),
  type: type('string').describe(
    'A role can either be a global root role (applies to all projects) or a project role',
  ),
  name: type('string').describe('The name of the role'),
  'description?': type('string').describe(
    "A more detailed description of the role and what use it's intended for",
  ),
  'project?': type('string | null').describe('What project the role belongs to'),
  '+': 'reject',
}).describe(
  'A role holds permissions to allow Unleash to decide what actions a role holder is allowed to perform',
)

export type RoleSchema = typeof RoleSchemaSchema.infer

export const ProfileSchemaSchema = type({
  rootRole: RoleSchemaSchema,
  projects: type('string[]').describe('Which projects this user is a member of'),
  groups: type(GroupItemSchemaSchema)
    .array()
    .describe('Experimental: Which groups this user is a member of'),
  subscriptions: type('string[]').describe('Which email subscriptions this user is subscribed to'),
  features: type(FeatureSchemaSchema).array().describe('Deprecated, always returns empty array'),
  canChangePassword: type('boolean').describe(
    'Whether the current user has a local password that can be changed.',
  ),
  '+': 'reject',
}).describe('User profile overview')

export type ProfileSchema = typeof ProfileSchemaSchema.infer

export const ProjectActivitySchemaSchema = type(
  type({
    date: type('string').describe('Activity date'),
    count: type('number.integer >= 0').describe('Activity count'),
    '+': 'reject',
  }),
)
  .array()
  .describe(
    'An array of project activity information. Each item contains a date and the total number of activities for that date.',
  )

export type ProjectActivitySchema = typeof ProjectActivitySchemaSchema.infer

export const ProjectApplicationSdkSchemaSchema = type({
  name: type('string').describe('Name of the SDK package that the application is using.'),
  versions: type('string[]').describe('The versions of the SDK that the application is using.'),
  '+': 'reject',
}).describe('A project application instance SDK.')

export type ProjectApplicationSdkSchema = typeof ProjectApplicationSdkSchemaSchema.infer

export const ProjectApplicationSchemaSchema = type({
  name: type('string').describe(
    'Name of the application that is using the SDK. This is the same as the appName in the SDK configuration.',
  ),
  environments: type('string[]').describe(
    'The environments that the application is using. This is the same as the environment in the SDK configuration.',
  ),
  instances: type('string[]').describe('The instances of the application that are using the SDK.'),
  sdks: type(ProjectApplicationSdkSchemaSchema)
    .array()
    .describe('The SDKs that the application is using.'),
  '+': 'reject',
}).describe('A project application instance.')

export type ProjectApplicationSchema = typeof ProjectApplicationSchemaSchema.infer

export const ProjectApplicationsSchemaSchema = type({
  total: type('number.integer').describe('The total number of project applications.'),
  applications: type(ProjectApplicationSchemaSchema)
    .array()
    .describe('All applications defined for a specific project.'),
}).describe('A list of project applications')

export type ProjectApplicationsSchema = typeof ProjectApplicationsSchemaSchema.infer

export const ProjectDoraMetricsSchemaSchema = type({
  'projectAverage?': type('number').describe(
    'The average time it takes a feature flag to be enabled in production. The measurement unit is days.',
  ),
  features: type(DoraFeaturesSchemaSchema)
    .array()
    .describe(
      'An array of objects containing feature flag name and timeToProduction values. The measurement unit of timeToProduction is days.',
    ),
  '+': 'reject',
}).describe('A projects dora metrics')

export type ProjectDoraMetricsSchema = typeof ProjectDoraMetricsSchemaSchema.infer

export const ProjectFeatureEnvironmentSchemaSchema = type({
  name: type('string').describe('The name of the environment'),
  type: type('string').describe('The type of the environment'),
  enabled: type('boolean').describe(
    '`true` if the feature is enabled for the environment, otherwise `false`.',
  ),
  sortOrder: type('number').describe(
    'The sort order of the feature environment in the feature environments list',
  ),
  variantCount: type('number').describe('The number of defined variants'),
  lastSeenAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date when metrics where last collected for the feature environment'),
  'hasStrategies?': type('boolean').describe('Whether the feature has any strategies defined.'),
  'hasEnabledStrategies?': type('boolean').describe(
    'Whether the feature has any enabled strategies defined.',
  ),
  '+': 'reject',
}).describe('A detailed description of the feature environment')

export type ProjectFeatureEnvironmentSchema = typeof ProjectFeatureEnvironmentSchemaSchema.infer

export const ProjectFeatureSchemaSchema = type({
  name: type('string').describe('Unique feature name'),
  type: type('string').describe(
    'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
  ),
  description: type('string | null').describe('Detailed description of the feature'),
  stale: type('boolean').describe(
    '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
  ),
  favorite: type('boolean').describe('`true` if the feature was favorited, otherwise `false`.'),
  impressionData: type('boolean').describe(
    '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the feature was created'),
  environments: type(ProjectFeatureEnvironmentSchemaSchema)
    .array()
    .describe('The list of environments where the feature can be used'),
  'tags?': type(type(TagSchemaSchema).array()).or('null').describe('The list of feature tags'),
  '+': 'reject',
}).describe('A project feature flag definition')

export type ProjectFeatureSchema = typeof ProjectFeatureSchemaSchema.infer

export const ProjectFeaturesSchemaSchema = type({
  version: type('number.integer').describe("The version of the feature's schema"),
  features: type(ProjectFeatureSchemaSchema).array().describe('A list of features'),
  '+': 'reject',
}).describe('A list of features in a project')

export type ProjectFeaturesSchema = typeof ProjectFeaturesSchemaSchema.infer

export const ProjectFlagCreatorsSchemaSchema = type(
  type({
    id: type('number.integer').describe('The user id.'),
    name: type('string').describe(
      "Name of the user. If the user has no set name, the API falls back to using the user's username (if they have one) or email (if neither name or username is set).",
    ),
    '+': 'reject',
  }),
)
  .array()
  .describe('A list of project flag creators')

export type ProjectFlagCreatorsSchema = typeof ProjectFlagCreatorsSchemaSchema.infer

export const ProjectInsightsSchemaSchema = type({
  stats: ProjectStatsSchemaSchema.describe('Project statistics'),
  health: type({
    rating: type('number.integer').describe(
      "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
    ),
    activeCount: type('number').describe('The number of active feature flags.'),
    potentiallyStaleCount: type('number').describe(
      'The number of potentially stale feature flags.',
    ),
    staleCount: type('number').describe('The number of stale feature flags.'),
  }).describe('Use `technicalDebt` instead. Summary of the project health'),
  technicalDebt: type({
    rating: type('number.integer >= 0 & number.integer <= 100').describe(
      "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
    ),
    activeCount: type('number').describe('The number of active feature flags.'),
    potentiallyStaleCount: type('number').describe(
      'The number of potentially stale feature flags.',
    ),
    staleCount: type('number').describe('The number of stale feature flags.'),
  }).describe('Summary of the projects technical debt'),
  leadTime: ProjectDoraMetricsSchemaSchema.describe('Lead time (DORA) metrics'),
  featureTypeCounts: type(FeatureTypeCountSchemaSchema)
    .array()
    .describe('The number of features of each type'),
  members: type({
    currentMembers: type('number').describe('The number of total project members'),
    change: type('number').describe(
      'The change in the number of project members compared to the previous month',
    ),
  }).describe('Active/inactive users summary'),
  '+': 'reject',
}).describe(
  'A high-level overview of a project insights. It contains information such as project statistics, overall health, types of flags, members overview, change requests overview.',
)

export type ProjectInsightsSchema = typeof ProjectInsightsSchemaSchema.infer

export const ProjectLinkTemplateSchemaSchema = type({
  'title?': type('string | null').describe('The title of the link.'),
  urlTemplate: type('string').describe(
    'The URL to use as a template. Can contain {{project}} or {{feature}} as placeholders.',
  ),
  '+': 'reject',
}).describe('A template for a link that can be automatically added to new feature flags.')

export type ProjectLinkTemplateSchema = typeof ProjectLinkTemplateSchemaSchema.infer

export const ProjectOverviewSchemaSchema = type({
  'stats?': ProjectStatsSchemaSchema.describe('Project statistics'),
  version: type('number.integer').describe(
    'The schema version used to describe the project overview',
  ),
  name: type('string').describe('The name of this project'),
  'description?': type('string | null').describe('Additional information about the project'),
  'defaultStickiness?': type('string').describe(
    'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
  ),
  'mode?': type("'open' | 'protected' | 'private'").describe(
    "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
  ),
  'featureLimit?': type('number | null').describe(
    'A limit on the number of features allowed in the project. Null if no limit.',
  ),
  'featureNaming?': CreateFeatureNamingPatternSchemaSchema,
  'linkTemplates?': type(ProjectLinkTemplateSchemaSchema)
    .array()
    .describe(
      'A list of templates for links that will be automatically added to new feature flags.',
    ),
  'members?': type('number').describe('The number of members this project has'),
  'health?': type('number').describe('Use `technicalDebt` instead.'),
  'technicalDebt?': type('number >= 0 & number <= 100').describe(
    "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
  ),
  'environments?': type(ProjectEnvironmentSchemaSchema)
    .array()
    .describe('The environments that are enabled for this project'),
  'featureTypeCounts?': type(FeatureTypeCountSchemaSchema)
    .array()
    .describe('The number of features of each type that are in this project'),
  'updatedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the project was last updated.'),
  'archivedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the project was archived.'),
  'createdAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the project was created.'),
  'favorite?': type('boolean').describe('`true` if the project was favorited, otherwise `false`.'),
  onboardingStatus: OnboardingStatusSchemaSchema,
  '+': 'reject',
}).describe(
  'A high-level overview of a project. It contains information such as project statistics, the name of the project, what members and what features it contains, etc.',
)

export type ProjectOverviewSchema = typeof ProjectOverviewSchemaSchema.infer

export const ProjectSchemaSchema = type({
  id: type('string').describe('The id of this project'),
  name: type('string').describe('The name of this project'),
  'description?': type('string | null').describe('Additional information about the project'),
  'health?': type('number').describe(
    "An indicator of the project's health on a scale from 0 to 100",
  ),
  'technicalDebt?': type('number >= 0 & number <= 100').describe(
    "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt#project-status) on a scale from 0 to 100",
  ),
  'featureCount?': type('number').describe('The number of features this project has'),
  'staleFeatureCount?': type('number').describe('The number of stale features this project has'),
  'potentiallyStaleFeatureCount?': type('number').describe(
    'The number of potentially stale features this project has',
  ),
  'memberCount?': type('number').describe('The number of members this project has'),
  'cleanupCount?': type('number').describe(
    'The number of features in this project that have completed their lifecycle and are ready for cleanup',
  ),
  'onboardingStatus?': OnboardingStatusSchemaSchema,
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this project was created.'),
  'updatedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When this project was last updated.'),
  'lastUpdatedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When this project was last updated.'),
  'archivedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When this project was archived.'),
  'favorite?': type('boolean').describe('`true` if the project was favorited, otherwise `false`.'),
  'mode?': type("'open' | 'protected' | 'private'").describe(
    "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode). Determines whether non-project members can submit change requests or not.",
  ),
  'defaultStickiness?': type('string').describe(
    'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
  ),
  'avgTimeToProduction?': type('number').describe(
    'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
  ),
  'lastReportedFlagUsage?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Across all flags in your project this is the last time usage metrics where reported from connected applications.',
    ),
  'owners?': type(
    type(
      type(
        type(
          type({
            ownerType: "'user'",
            name: 'string',
            'imageUrl?': 'string | null',
            'email?': 'string | null',
          }),
        ).or(type({ ownerType: "'group'", name: 'string' })),
      ).array(),
    ).and(type('unknown[] >= 1')),
  )
    .or(type(type(type({ ownerType: "'system'" })).array()).and(type('unknown[] == 1')))
    .describe(
      'The users and/or groups that have the "owner" role in this project. If no such users or groups exist, the list will contain the "system" owner instead.',
    ),
  '+': 'reject',
}).describe('A definition of the project used for projects listing purposes')

export type ProjectSchema = typeof ProjectSchemaSchema.infer

export const ProjectStatusSchemaSchema = type({
  activityCountByDate: ProjectActivitySchemaSchema.describe(
    'Array of activity records with date and count, representing the project’s daily activity statistics.',
  ),
  health: type({
    current: type('number.integer >= 0').describe(
      "The project's current health score, based on the ratio of healthy flags to stale and potentially stale flags.",
    ),
    '+': 'reject',
  }).describe("Information about the project's health rating"),
  technicalDebt: type({
    current: type('number.integer >= 0 & number.integer <= 100').describe(
      "The project's current health score, based on the ratio of healthy flags to stale and potentially stale flags.",
    ),
    '+': 'reject',
  }).describe("Information about the project's health rating"),
  resources: type({
    apiTokens: type('number.integer >= 0').describe(
      'The number of API tokens created specifically for this project.',
    ),
    members: type('number.integer >= 0').describe(
      'The number of users who have been granted roles in this project. Does not include users who have access via groups.',
    ),
    segments: type('number.integer >= 0').describe(
      'The number of segments that are scoped to this project.',
    ),
    '+': 'reject',
  }).describe('Key resources within the project'),
  staleFlags: type({
    total: type('number.integer >= 0').describe(
      'The total number of flags in this project that are stale or potentially stale.',
    ),
    '+': 'reject',
  }).describe('Information on stale and potentially stale flags in this project.'),
  lifecycleSummary: type({
    initial: type({
      averageDays: type('number | null').describe(
        "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
      ),
      currentFlags: type('number.integer').describe(
        'The number of feature flags currently in a stage in this project.',
      ),
      '+': 'reject',
    }).describe('Statistics on feature flags in a given stage in this project.'),
    preLive: type({
      averageDays: type('number | null').describe(
        "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
      ),
      currentFlags: type('number.integer').describe(
        'The number of feature flags currently in a stage in this project.',
      ),
      '+': 'reject',
    }).describe('Statistics on feature flags in a given stage in this project.'),
    live: type({
      averageDays: type('number | null').describe(
        "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
      ),
      currentFlags: type('number.integer').describe(
        'The number of feature flags currently in a stage in this project.',
      ),
      '+': 'reject',
    }).describe('Statistics on feature flags in a given stage in this project.'),
    completed: type({
      averageDays: type('number | null').describe(
        "The average number of days a feature flag remains in a stage in this project. Will be null if Unleash doesn't have any data for this stage yet.",
      ),
      currentFlags: type('number.integer').describe(
        'The number of feature flags currently in a stage in this project.',
      ),
      '+': 'reject',
    }).describe('Statistics on feature flags in a given stage in this project.'),
    archived: type({
      currentFlags: type('number.integer').describe(
        'The number of archived feature flags in this project. If a flag is deleted permanently, it will no longer be counted as part of this statistic.',
      ),
      last30Days: type('number.integer').describe(
        'The number of flags in this project that have been changed over the last 30 days.',
      ),
      '+': 'reject',
    }).describe('Information on archived flags in this project.'),
    '+': 'reject',
  }).describe('Feature flag lifecycle statistics for this project.'),
  '+': 'reject',
}).describe(
  'Schema representing the overall status of a project, including an array of activity records. Each record in the activity array contains a date and a count, providing a snapshot of the project’s activity level over time.',
)

export type ProjectStatusSchema = typeof ProjectStatusSchemaSchema.infer

export const ProjectsSchemaSchema = type({
  version: type('number.integer').describe(
    'The schema version used to represent the project data.',
  ),
  projects: type(ProjectSchemaSchema)
    .array()
    .describe('A list of projects in the Unleash instance'),
  '+': 'reject',
}).describe('An overview of all the projects in the Unleash instance')

export type ProjectsSchema = typeof ProjectsSchemaSchema.infer

export const PublicSignupTokenCreateSchemaSchema = type({
  name: type('string').describe("The token's name."),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The token's expiration date."),
  '+': 'reject',
}).describe(
  'Used for creating a [public invite link](https://docs.getunleash.io/concepts/public-signup#public-sign-up-tokens)',
)

export type PublicSignupTokenCreateSchema = typeof PublicSignupTokenCreateSchemaSchema.infer

export const PublicSignupTokenSchemaSchema = type({
  secret: type('string').describe(
    'The actual value of the token. This is the part that is used by Unleash to create an invite link',
  ),
  url: type('string | null').describe(
    'The public signup link for the token. Users who follow this link will be taken to a signup page where they can create an Unleash user.',
  ),
  name: type('string').describe("The token's name. Only for displaying in the UI"),
  enabled: type('boolean').describe(
    'Whether the token is active. This property will always be `false` for a token that has expired.',
  ),
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the token will expire.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the token was created.'),
  createdBy: type('string | null').describe("The creator's email or username"),
  'users?': type(type(UserSchemaSchema).array())
    .or('null')
    .describe('Array of users that have signed up using the token.'),
  role: RoleSchemaSchema.describe('Users who sign up using this token will be given this role.'),
  '+': 'reject',
}).describe(
  'Used for transporting a [public invite link](https://docs.getunleash.io/concepts/public-signup#public-sign-up-tokens)',
)

export type PublicSignupTokenSchema = typeof PublicSignupTokenSchemaSchema.infer

export const PublicSignupTokenUpdateSchemaSchema = type({
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The token's expiration date."),
  'enabled?': type('boolean').describe('Whether the token is active or not.'),
  '+': 'reject',
}).describe(
  "Used by Unleash for updating a token's expiration date or, when deleting the invite link, it's status",
)

export type PublicSignupTokenUpdateSchema = typeof PublicSignupTokenUpdateSchemaSchema.infer

export const PublicSignupTokensSchemaSchema = type({
  tokens: type(PublicSignupTokenSchemaSchema)
    .array()
    .describe('An array of all the public signup tokens'),
  '+': 'reject',
}).describe('A wrapper object containing all the public signup tokens')

export type PublicSignupTokensSchema = typeof PublicSignupTokensSchemaSchema.infer

export const PushVariantsSchemaSchema = type({
  'variants?': type(VariantSchemaSchema)
    .array()
    .describe('The variants to write to the provided environments'),
  'environments?': type('string[]').describe('The enviromnents to write the provided variants to'),
}).describe('Data used when copying variants into a new environment.')

export type PushVariantsSchema = typeof PushVariantsSchemaSchema.infer

export const ReadyCheckSchemaSchema = type({
  health: type("'GOOD'").describe(
    'The readiness state this Unleash instance is in. GOOD if the server is up and running. If the server is unhealthy you will get an unsuccessful http response.',
  ),
  '+': 'reject',
}).describe(
  'Used by service orchestrators to decide whether this Unleash instance should be considered ready to serve requests.',
)

export type ReadyCheckSchema = typeof ReadyCheckSchemaSchema.infer

export const RecordUiErrorSchemaSchema = type({
  errorMessage: type('string').describe('The error message'),
  'errorStack?': type('string').describe('The stack trace of the error'),
}).describe('An object representing an error from the UI')

export type RecordUiErrorSchema = typeof RecordUiErrorSchemaSchema.infer

export const ReleasePlanTemplateIdSchemaSchema = type({
  templateId: type('string').describe(
    "The release plan template's ID. Release template IDs are ulids.",
  ),
  '+': 'reject',
}).describe(
  'Schema for creating a release plan for a feature flag environment by copying and applying the configuration from a release plan template.',
)

export type ReleasePlanTemplateIdSchema = typeof ReleasePlanTemplateIdSchemaSchema.infer

export const ReleasePlanTemplateSchemaSchema = type({
  id: type('string').describe("The release plan/template's ID. Release template IDs are ulids."),
  discriminator: type("'template'").describe(
    'A field to distinguish between release plans and release templates.',
  ),
  name: type('string').describe('The name of the release template.'),
  'description?': type('string | null').describe('A description of the release template.'),
  'project?': type('string | null').describe(
    'The project this release template belongs to. `null` for global release templates available in all projects.',
  ),
  createdByUserId: type('number').describe(
    'Release template: The ID of the user who created this template.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time that the release template was created.'),
  'milestones?': type(ReleasePlanMilestoneSchemaSchema)
    .array()
    .describe('A list of the milestones in this release template.'),
  'archivedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time that the release template was archived.'),
  '+': 'reject',
}).describe('Schema representing the creation of a release template.')

export type ReleasePlanTemplateSchema = typeof ReleasePlanTemplateSchemaSchema.infer

export const ReleasePlanTemplatesSchemaSchema = type(ReleasePlanTemplateSchemaSchema)
  .array()
  .describe('A collection of release plan templates')

export type ReleasePlanTemplatesSchema = typeof ReleasePlanTemplatesSchemaSchema.infer

export const ReleasePlansSchemaSchema = type(ReleasePlanSchemaSchema)
  .array()
  .describe('A collection of release plans')

export type ReleasePlansSchema = typeof ReleasePlansSchemaSchema.infer

export const RenameTagSchemaSchema = type({
  value: type('string')
    .and(/^\s*\S.{0,48}\S\s*$/)
    .describe(
      'The new value of the tag. The value must be between 2 and 50 characters long. If the value already exists for the same tag type, the two tags are merged. Leading and trailing whitespace is ignored and will be trimmed before saving the tag value.',
    ),
  '+': 'reject',
}).describe(
  'The new value for an existing [tag](https://docs.getunleash.io/concepts/feature-flags#tags)',
)

export type RenameTagSchema = typeof RenameTagSchemaSchema.infer

export const RequestsPerSecondSchemaSchema = type({
  'status?': type("'success' | 'failure'").describe(
    'Whether the query against prometheus succeeded or failed',
  ),
  'data?': type({
    'resultType?': type("'matrix' | 'vector' | 'scalar' | 'string'").describe(
      'Prometheus compatible result type.',
    ),
    'result?': type(
      type({
        'metric?': type({
          'appName?': type('string').describe('Name of the application this metric relates to'),
          'endpoint?': type('string').describe('Which endpoint has been accessed'),
        }).describe('A key value set representing the metric'),
        'values?': type(
          type(
            type(type('string').describe('An identifier for the line in the graph')).or(
              type('number').describe('The number of requests at this point in time'),
            ),
          )
            .array()
            .describe(
              'Either the x axis represented as a number or the y axis represented as a string',
            ),
        )
          .array()
          .describe(
            'An array of arrays. Each element of the array is an array of size 2 consisting of the 2 axis for the graph: in position zero the x axis represented as a number and position one the y axis represented as string',
          ),
      }).describe('A representation of a single metric to build a line in a graph'),
    )
      .array()
      .describe(
        'An array of values per metric. Each one represents a line in the graph labeled by its metric name',
      ),
  }).describe('The query result from prometheus'),
}).describe('Statistics for usage of Unleash, formatted so it can easily be used in a graph')

export type RequestsPerSecondSchema = typeof RequestsPerSecondSchemaSchema.infer

export const RequestsPerSecondSegmentedSchemaSchema = type({
  'clientMetrics?': RequestsPerSecondSchemaSchema,
  'adminMetrics?': RequestsPerSecondSchemaSchema,
}).describe('Get usage metrics separated by client and admin paths')

export type RequestsPerSecondSegmentedSchema = typeof RequestsPerSecondSegmentedSchemaSchema.infer

export const ResetPasswordSchemaSchema = type({
  resetPasswordUrl: type('string.url').describe(
    'A URL pointing to a location where the user can reset their password',
  ),
  '+': 'reject',
}).describe('Data used to provide users a way to reset their passwords.')

export type ResetPasswordSchema = typeof ResetPasswordSchemaSchema.infer

export const ResourceLimitsSchemaSchema = type({
  segmentValues: type('number.integer').describe(
    'The maximum number of values per segment allowed.',
  ),
  strategySegments: type('number.integer').describe(
    'The maximum number of strategy segments allowed.',
  ),
  actionSetActions: type('number.integer').describe(
    'The maximum number of actions per action set allowed.',
  ),
  actionSetsPerProject: type('number.integer').describe(
    'The maximum number of action set definitions per project allowed.',
  ),
  actionSetFilters: type('number.integer').describe(
    'The maximum number of filters per action set allowed.',
  ),
  actionSetFilterValues: type('number.integer').describe(
    'The maximum number of filter values inside an action set allowed.',
  ),
  signalEndpoints: type('number.integer').describe(
    'The maximum number of signal endpoints allowed.',
  ),
  signalTokensPerEndpoint: type('number.integer').describe(
    'The maximum number of signal tokens per endpoint allowed.',
  ),
  featureEnvironmentStrategies: type('number.integer').describe(
    'The maximum number of feature environment strategies allowed.',
  ),
  constraintValues: type('number.integer').describe(
    'The maximum number of values for a single constraint.',
  ),
  constraints: type('number.integer').describe(
    'The maximum number of constraints in a single strategy.',
  ),
  environments: type('number.integer >= 1').describe('The maximum number of environments allowed.'),
  apiTokens: type('number.integer >= 0').describe(
    'The maximum number of SDK and admin API tokens you can have at the same time. This limit applies only to backend and frontend SDK tokens and to admin tokens. Personal access tokens are not subject to this limit. The limit applies to the total number of tokens across all projects in your organization.',
  ),
  projects: type('number.integer >= 1').describe('The maximum number of projects allowed.'),
  segments: type('number.integer').describe('The maximum number of segments allowed.'),
  featureFlags: type('number.integer >= 1').describe(
    'The maximum number of feature flags you can have at the same time. Archived flags do not count towards this limit.',
  ),
  releaseTemplates: type('number.integer').describe(
    'The maximum number of release templates allowed.',
  ),
  'readOnlyUsers?': type('number.integer >= 0').describe(
    'The maximum number of read-only users allowed.',
  ),
  '+': 'reject',
}).describe('A map of resource names and their limits.')

export type ResourceLimitsSchema = typeof ResourceLimitsSchemaSchema.infer

export const RolesSchemaSchema = type({
  version: type('number.integer >= 1').describe('The version of the role schema used'),
  roles: type(RoleSchemaSchema).array().describe('A list of roles'),
  '+': 'reject',
}).describe('A list of roles')

export type RolesSchema = typeof RolesSchemaSchema.infer

export const SearchFeaturesSchemaSchema = type({
  features: type(FeatureSearchResponseSchemaSchema)
    .array()
    .describe('The full list of features in this project matching search and filter criteria.'),
  'total?': type('number').describe(
    'Total count of the features matching search and filter criteria',
  ),
  '+': 'reject',
}).describe('A list of features matching search and filter criteria.')

export type SearchFeaturesSchema = typeof SearchFeaturesSchemaSchema.infer

export const SegmentSchemaSchema = type({
  id: type('number').describe("The segment's id."),
  'name?': type('string').describe('The name of the segment.'),
  constraints: type(ConstraintSchemaSchema)
    .array()
    .describe('List of constraints that determine which users are part of the segment'),
  'description?': type('string | null').describe('The description of the segment.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time the segment was created as a RFC 3339-conformant timestamp.'),
  'createdBy?': type('string').describe('Which user created this segment'),
  'project?': type('string | null').describe('The project the segment relates to, if applicable.'),
  '+': 'reject',
}).describe('Represents a segment of users defined by a set of constraints.')

export type SegmentSchema = typeof SegmentSchemaSchema.infer

export const SegmentStrategiesSchemaSchema = type({
  strategies: type(
    type({
      id: type('string').describe('The ID of the strategy'),
      featureName: type('string').describe(
        'The name of the feature flag that this strategy belongs to.',
      ),
      projectId: type('string').describe('The ID of the project that the strategy belongs to.'),
      environment: type('string').describe(
        'The ID of the environment that the strategy belongs to.',
      ),
      strategyName: type('string').describe("The name of the strategy's type."),
    }),
  )
    .array()
    .describe('The list of strategies'),
  'changeRequestStrategies?': type(
    type({
      'id?': type('string').describe(
        "The ID of the strategy. Not present on new strategies that haven't been added to the feature flag yet.",
      ),
      featureName: type('string').describe(
        'The name of the feature flag that this strategy belongs to.',
      ),
      projectId: type('string').describe('The ID of the project that the strategy belongs to.'),
      environment: type('string').describe(
        'The ID of the environment that the strategy belongs to.',
      ),
      strategyName: type('string').describe("The name of the strategy's type."),
    }),
  )
    .array()
    .describe('A list of strategies that use this segment in active change requests.'),
  '+': 'reject',
}).describe('A collection of strategies belonging to a specified segment.')

export type SegmentStrategiesSchema = typeof SegmentStrategiesSchemaSchema.infer

export const SegmentsSchemaSchema = type({
  'segments?': type(AdminSegmentSchemaSchema).array().describe('A list of segments'),
}).describe('Data containing a list of [segments](https://docs.getunleash.io/concepts/segments)')

export type SegmentsSchema = typeof SegmentsSchemaSchema.infer

export const SessionKeepAliveSchemaSchema = type({
  'expiresInMs?': type('number.integer >= 0').describe(
    'Milliseconds until the session ends, whichever of the idle window and the maximum age runs out first. Reporting activity moves the idle one; nothing moves the maximum age, which is counted down whether or not an idle window is configured.',
  ),
  '+': 'reject',
}).describe(
  'What is left of the calling session, as a duration rather than a point in time, so that a wrong clock on the caller cannot matter.',
)

export type SessionKeepAliveSchema = typeof SessionKeepAliveSchemaSchema.infer

export const SetCorsSchemaSchema = type({
  'frontendApiOrigins?': type('string[]').describe(
    'The list of origins that the front-end API should accept requests from.',
  ),
  '+': 'reject',
}).describe('Unleash CORS configuration.')

export type SetCorsSchema = typeof SetCorsSchemaSchema.infer

export const SetStrategySortOrderSchemaSchema = type(
  type({
    id: type('string').describe('The ID of the strategy'),
    sortOrder: type('number').describe('The new sort order of the strategy'),
    '+': 'reject',
  }).describe('A strategy with its new sort order'),
)
  .array()
  .describe('An array of strategies with their new sort order')

export type SetStrategySortOrderSchema = typeof SetStrategySortOrderSchemaSchema.infer

export const SignupDataSchemaSchema = type({
  'shouldSetPassword?': type('boolean').describe(
    'Whether the user should set a password as part of the signup process.',
  ),
  'name?': type('string').describe("The user's name."),
  'companyRole?': type('string').describe('The role of the user within the company.'),
  'companyName?': type('string').describe('The name of the company.'),
  'companyIsNA?': type('boolean').describe('Whether the company is based in North America.'),
  'productUpdatesEmailConsent?': type('boolean').describe(
    'Whether the user has consented to receive product update emails.',
  ),
  '+': 'reject',
}).describe('An object describing the user and company signup data.')

export type SignupDataSchema = typeof SignupDataSchemaSchema.infer

export const SortOrderSchemaSchema = type({
  '[string]': type('number.integer').describe(
    'Sort order for the object whose ID is the key used for this property.',
  ),
}).describe('A map of object IDs and their corresponding sort orders.')

export type SortOrderSchema = typeof SortOrderSchemaSchema.infer

export const SplashRequestSchemaSchema = type({
  userId: type('number.integer').describe('The ID of the user that was shown the splash screen.'),
  splashId: type('string').describe('The ID of the splash screen that was shown.'),
}).describe('Data related to a user having seen a splash screen.')

export type SplashRequestSchema = typeof SplashRequestSchemaSchema.infer

export const SplashResponseSchemaSchema = type({
  userId: type('number.integer').describe('The ID of the user that was shown the splash screen.'),
  splashId: type('string').describe('The ID of the splash screen that was shown.'),
  seen: type('boolean').describe('Indicates whether the user has seen the splash screen or not.'),
  '+': 'reject',
}).describe('Data related to a user having seen a splash screen.')

export type SplashResponseSchema = typeof SplashResponseSchemaSchema.infer

export const StrategySchemaSchema = type({
  'title?': type('string | null').describe('An optional title for the strategy'),
  name: type('string').describe('The name (type) of the strategy'),
  displayName: type('string | null').describe('A human friendly name for the strategy'),
  description: type('string | null').describe('A short description of the strategy'),
  editable: type('boolean').describe(
    'Whether the strategy can be edited or not. Strategies bundled with Unleash cannot be edited.',
  ),
  deprecated: type('boolean').describe(''),
  parameters: type(
    type({
      'name?': 'string',
      'type?': 'string',
      'description?': 'string',
      'required?': 'boolean',
      '+': 'reject',
    }),
  )
    .array()
    .describe('A list of relevant parameters for each strategy'),
  '+': 'reject',
}).describe(
  'The [activation strategy](https://docs.getunleash.io/concepts/activation-strategies) schema',
)

export type StrategySchema = typeof StrategySchemaSchema.infer

export const StrategiesSchemaSchema = type({
  version: type('1').describe('Version of the strategies schema'),
  strategies: type(StrategySchemaSchema).array().describe('List of strategies'),
  '+': 'reject',
}).describe('List of strategies')

export type StrategiesSchema = typeof StrategiesSchemaSchema.infer

export const SubmitSignupDataSchemaSchema = type({
  'name?': type('string').describe("The user's name."),
  'companyRole?': type('string').describe('The role of the user within the company.'),
  'companyName?': type('string').describe('The name of the company.'),
  'companyIsNA?': type('boolean').describe('Whether the company is based in North America.'),
  'productUpdatesEmailConsent?': type('boolean').describe(
    'Whether the user has consented to receive product update emails.',
  ),
  'hearAboutUs?': type('string').describe('How the user heard about Unleash.'),
  'password?': type('string').describe("The user's new password."),
  '+': 'reject',
}).describe('An object describing the user and company signup data submission.')

export type SubmitSignupDataSchema = typeof SubmitSignupDataSchemaSchema.infer

export const TagTypeWithUsageSchemaSchema = type({
  name: type('string').describe('The name of the tag type.'),
  'description?': type('string').describe('The description of the tag type.'),
  'icon?': type('string | null').describe('The icon of the tag type.'),
  'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
    .or('null')
    .describe('The hexadecimal color code for the tag type.'),
  'valueCount?': type('number.integer >= 0').describe('The number of values of this tag type.'),
  'usedInProjects?': type('number.integer >= 0').describe(
    'The number of projects with at least one flag, active or archived, tagged with this tag type.',
  ),
  '+': 'reject',
}).describe('A tag type with how widely it is used.')

export type TagTypeWithUsageSchema = typeof TagTypeWithUsageSchemaSchema.infer

export const TagTypesSchemaSchema = type({
  version: type('number.integer').describe(
    'The version of the schema used to model the tag types.',
  ),
  tagTypes: type(TagTypeWithUsageSchemaSchema).array().describe('The list of tag types.'),
  '+': 'reject',
}).describe(
  'A list of tag types with a version number representing the schema used to model the tag types.',
)

export type TagTypesSchema = typeof TagTypesSchemaSchema.infer

export const TagValuesUsageSchemaSchema = type({
  limit: type('number.integer >= 1').describe('The maximum number of values in this page.'),
  offset: type('number.integer >= 0').describe('The number of values skipped before this page.'),
  total: type('number.integer >= 0').describe('The number of values of this tag type.'),
  tagValues: type(
    type({
      value: type('string').describe('The tag value.'),
      usedInActiveFeatures: type('number.integer >= 0').describe(
        'The number of active flags with this tag, in projects the user can access.',
      ),
      usedInArchivedFeatures: type('number.integer >= 0').describe(
        'The number of archived flags with this tag, in projects the user can access.',
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('The tag values in this page, sorted by value.'),
  '+': 'reject',
}).describe('A page of the values of a tag type, with how many flags use each value.')

export type TagValuesUsageSchema = typeof TagValuesUsageSchemaSchema.infer

export const TagWithVersionSchemaSchema = type({
  version: type('number.integer').describe('The version of the schema used to model the tag.'),
  tag: TagSchemaSchema,
  '+': 'reject',
}).describe('A tag with a version number representing the schema used to model the tag.')

export type TagWithVersionSchema = typeof TagWithVersionSchemaSchema.infer

export const UpdateTagsSchemaSchema = type({
  addedTags: type(TagSchemaSchema).array().describe('Tags to add to the feature.'),
  removedTags: type(TagSchemaSchema).array().describe('Tags to remove from the feature.'),
  '+': 'reject',
}).describe("Represents a set of changes to a feature's tags, such as adding or removing tags.")

export type UpdateTagsSchema = typeof UpdateTagsSchemaSchema.infer

export const TagsBulkAddSchemaSchema = type({
  features: type(
    type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
  )
    .array()
    .describe('The list of features that will be affected by the tag changes.'),
  tags: UpdateTagsSchemaSchema.describe('The tag changes to be applied to the features.'),
  '+': 'reject',
}).describe('Represents tag changes to be applied to a list of features.')

export type TagsBulkAddSchema = typeof TagsBulkAddSchemaSchema.infer

export const TagsSchemaSchema = type({
  version: type('number.integer').describe('The version of the schema used to model the tags.'),
  tags: type(TagSchemaSchema).array().describe('A list of tags.'),
  '+': 'reject',
}).describe('A list of tags with a version number')

export type TagsSchema = typeof TagsSchemaSchema.infer

export const TelemetrySettingsSchemaSchema = type({
  versionInfoCollectionEnabled: type('boolean').describe(
    'Whether collection of version info is enabled/active.',
  ),
  featureInfoCollectionEnabled: type('boolean').describe(
    'Whether collection of feature usage metrics is enabled/active.',
  ),
  '+': 'reject',
}).describe(
  'Contains information about which settings are configured for version info collection and feature usage collection.',
)

export type TelemetrySettingsSchema = typeof TelemetrySettingsSchemaSchema.infer

export const ToggleMaintenanceSchemaSchema = type({
  enabled: type('boolean').describe(
    '`true` if you want to activate maintenance mode, `false` if you want to deactivate it.',
  ),
}).describe('Data used when to activate or deactivate maintenance mode for Unleash.')

export type ToggleMaintenanceSchema = typeof ToggleMaintenanceSchemaSchema.infer

export const TokenStringListSchemaSchema = type({
  tokens: type('string[]').describe('Tokens that we want to get access information about'),
}).describe('A list of unleash tokens to validate against known tokens')

export type TokenStringListSchema = typeof TokenStringListSchemaSchema.infer

export const TokenUserSchemaSchema = type({
  id: type('number.integer').describe('The user id'),
  'name?': type('string').describe('The name of the user'),
  email: type('string').describe('The email of the user'),
  token: type('string').describe('A token uniquely identifying a user'),
  createdBy: type('string | null').describe(
    'A username or email identifying which user created this token',
  ),
  role: RoleSchemaSchema,
  '+': 'reject',
}).describe('A user identified by a token')

export type TokenUserSchema = typeof TokenUserSchemaSchema.infer

export const TransitionConditionSchemaSchema = type(
  type({
    'type?': type("'time'").describe(
      'Discriminator for time-based transitions. Omitting it means time-based.',
    ),
    intervalMinutes: type('number.integer >= 1').describe(
      'The interval in minutes before transitioning',
    ),
    '+': 'reject',
  }).describe('Transition after a fixed amount of time from milestone start'),
)
  .or(
    type({
      type: type("'exposure'").describe('Discriminator for exposure-based transitions'),
      minimumExposures: type('number.integer >= 1').describe(
        'The total number of enabled evaluations of the feature required before transitioning',
      ),
      '+': 'reject',
    }).describe(
      'Transition once the feature has been exposed (evaluated as enabled) enough times in total',
    ),
  )
  .describe('A transition condition for milestone progression')

export type TransitionConditionSchema = typeof TransitionConditionSchemaSchema.infer

export const VariantFlagSchemaSchema = type({
  'name?': type('string').describe(
    'The name of the variant. Will always be disabled if `enabled` is false.',
  ),
  'enabled?': type('boolean').describe('Whether the variant is enabled or not.'),
  'payload?': type({
    'type?': type("'string' | 'json' | 'csv' | 'number'").describe('The type of data contained.'),
    'value?': type('string').describe('The actual associated data'),
    '+': 'reject',
  }).describe('Additional data associated with this variant.'),
  'feature_enabled?': type('boolean').describe('Whether the feature is enabled or not.'),
  'featureEnabled?': type('boolean').describe('Use `feature_enabled` instead.'),
  '+': 'reject',
}).describe('A representation of an evaluated Unleash feature variant.')

export type VariantFlagSchema = typeof VariantFlagSchemaSchema.infer

export const VersionSchemaSchema = type({
  current: type({
    'oss?': type('string').describe(
      'The OSS version used when building this Unleash instance, represented as a git revision belonging to the [main Unleash git repo](https://github.com/Unleash/unleash/)',
    ),
    'enterprise?': type('string').describe(
      'The Enterpris version of Unleash used to build this instance, represented as a git revision belonging to the [Unleash Enterprise](https://github.com/ivarconr/unleash-enterprise) repository. Will be an empty string if no enterprise version was used,',
    ),
    '+': 'reject',
  }).describe('The current version of Unleash.'),
  latest: type({
    'oss?': type('string').describe('The latest available OSS version of Unleash'),
    'enterprise?': type('string').describe('The latest available Enterprise version of Unleash'),
    '+': 'reject',
  }).describe(
    'Information about the latest available Unleash releases. Will be an empty object if no data is available.',
  ),
  isLatest: type('boolean').describe(
    'Whether the Unleash server is running the latest release (`true`) or if there are updates available (`false`)',
  ),
  'instanceId?': type('string').describe('The instance identifier of the Unleash instance'),
  'buildDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time of when this Unleash instance version was built'),
  '+': 'reject',
}).describe('Detailed information about an Unleash version')

export type VersionSchema = typeof VersionSchemaSchema.infer

export const UiConfigSchemaSchema = type({
  'slogan?': type('string').describe('The slogan to display in the UI footer.'),
  'name?': type('string').describe(
    'The name of this Unleash instance. Used to build the text in the footer.',
  ),
  version: type('string').describe('The current version of Unleash'),
  'environment?': type('string').describe(
    'What kind of Unleash instance it is: Enterprise, Pro, or Open source',
  ),
  'billing?': type("'subscription' | 'pay-as-you-go'").describe(
    'The billing model in use for this Unleash instance.',
  ),
  'edgeUrl?': type('string').describe('The URL of the Unleash Edge instance.'),
  unleashUrl: type('string').describe('The URL of the Unleash instance.'),
  'logRocketAppId?': type('string').describe(
    'The LogRocket app ID used to initialize session replay in the admin UI. Only used when the `logRocketEnabled` flag is on.',
  ),
  'hubspotPortalId?': type('string').describe(
    'The HubSpot portal ID. Currently used to load the customer support chat widget when the `hubspotChatEnabled` flag is on and the instance is a PAYG trial; may be reused by future HubSpot integrations.',
  ),
  baseUriPath: type('string').describe(
    'The base URI path at which this Unleash instance is listening.',
  ),
  'feedbackUriPath?': type('string').describe(
    'The URI path at which the feedback endpoint is listening.',
  ),
  'sessionKeepAliveIntervalSeconds?': type('number.integer >= 0').describe(
    'How often the admin UI should report that the user is still active, in seconds. `0` means it should not: either the instance has no idle timeout or the feature is off.',
  ),
  'disablePasswordAuth?': type('boolean').describe(
    'Whether password authentication should be disabled or not.',
  ),
  'emailEnabled?': type('boolean').describe('Whether this instance can send out emails or not.'),
  'maintenanceMode?': type('boolean').describe(
    'Whether maintenance mode is currently active or not.',
  ),
  'resourceLimits?': ResourceLimitsSchemaSchema.describe(
    'A map of resource names and their limits.',
  ),
  'prometheusAPIAvailable?': type('boolean').describe('Whether a Prometheus API is available.'),
  'impactMetrics?': type("'disabled' | 'unconfigured' | 'external' | 'internal' | 'full'").describe(
    'Impact metrics availability for this instance. `disabled` when the killswitch is on; `unconfigured` when no source is set up yet; `internal`/`external`/`full` depending on which data sources are available.',
  ),
  'frontendApiOrigins?': type('string[]').describe(
    'The list of origins that the front-end API should accept requests from.',
  ),
  'flags?': type({ '[string]': type('boolean').or(VariantFlagSchemaSchema) }).describe(
    'Additional (largely experimental) features that are enabled in this Unleash instance.',
  ),
  'links?': type(type({})).array().describe('Relevant links to use in the UI.'),
  'authenticationType?': type(
    "'open-source' | 'demo' | 'enterprise' | 'hosted' | 'custom' | 'none'",
  ).describe('The type of authentication enabled for this Unleash instance'),
  versionInfo: VersionSchemaSchema,
  'oidcConfiguredThroughEnv?': type('boolean').describe(
    'Whether the OIDC configuration is set through environment variables or not.',
  ),
  'samlConfiguredThroughEnv?': type('boolean').describe(
    'Whether the SAML configuration is set through environment variables or not.',
  ),
  'maxSessionsCount?': type('number').describe('The maximum number of sessions that a user has.'),
  'unleashContext?': type({}).describe(
    'The context object used to configure the Unleash instance.',
  ),
  'storiesPageEnabled?': type('boolean').describe(
    'Whether the internal `/_stories` component gallery route is enabled. Controlled by the `ENABLE_STORIES_PAGE` environment variable.',
  ),
  '+': 'reject',
}).describe('A collection of properties used to configure the Unleash Admin UI.')

export type UiConfigSchema = typeof UiConfigSchemaSchema.infer

export const UnknownFlagSchemaSchema = type({
  name: type('string').describe('The name of the unknown flag.'),
  lastSeenAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the unknown flag was last reported.'),
  'lastEventAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time when the last event for the unknown flag name occurred, if any.'),
  'reports?': type(
    type({
      appName: type('string').describe(
        'The name of the application that reported the unknown flag.',
      ),
      environments: type(
        type({
          environment: type('string').describe(
            'The environment in which the unknown flag was reported.',
          ),
          seenAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date and time when the unknown flag was last seen in this environment.'),
          '+': 'reject',
        }),
      )
        .array()
        .describe('The list of environments where this application reported the unknown flag.'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('The list of reports for this unknown flag.'),
  '+': 'reject',
}).describe('An unknown flag report')

export type UnknownFlagSchema = typeof UnknownFlagSchemaSchema.infer

export const UnknownFlagsResponseSchemaSchema = type({
  unknownFlags: type(UnknownFlagSchemaSchema)
    .array()
    .describe('The list of recently reported unknown flags.'),
  '+': 'reject',
}).describe('A list of unknown flag reports')

export type UnknownFlagsResponseSchema = typeof UnknownFlagsResponseSchemaSchema.infer

export const UpdateApiTokenSchemaSchema = type({
  expiresAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The new time when this token should expire.'),
}).describe('An object with fields to updated for a given API token.')

export type UpdateApiTokenSchema = typeof UpdateApiTokenSchemaSchema.infer

export const UpdateContextFieldSchemaSchema = type({
  'description?': type('string').describe('A description of the context field'),
  'stickiness?': type('boolean').describe(
    '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
  ),
  'sortOrder?': type('number.integer').describe(
    'How this context field should be sorted if no other sort order is selected',
  ),
  'legalValues?': type(LegalValueSchemaSchema)
    .array()
    .describe('A list of allowed values for this context field'),
  'project?': type('string').describe(
    'The project this context field belongs to (if it is project-specific)',
  ),
}).describe('Data to update an existing context field configuration.')

export type UpdateContextFieldSchema = typeof UpdateContextFieldSchemaSchema.infer

export const UpdateFeatureSchemaSchema = type({
  'description?': type('string').describe('Detailed description of the feature'),
  'type?': type(
    "'experiment' | 'kill-switch' | 'release' | 'operational' | 'permission' | 'sunset'",
  ).describe(
    'Type of the flag e.g. experiment, kill-switch, release, operational, permission, sunset',
  ),
  'stale?': type('boolean').describe('`true` if the feature is archived'),
  'archived?': type('boolean').describe(
    'If `true` the feature flag will be moved to the [archive](https://docs.getunleash.io/concepts/feature-flags#archive-a-feature-flag) with a property `archivedAt` set to current time',
  ),
  'impressionData?': type('boolean').describe(
    '`true` if the impression data collection is enabled for the feature',
  ),
}).describe('Data used for updating a feature flag')

export type UpdateFeatureSchema = typeof UpdateFeatureSchemaSchema.infer

export const UpdateFeatureStrategySchemaSchema = type({
  'name?': type('string').describe(
    "The name of the strategy type. This property is deprecated and the ability to change a strategy's type will be removed in a future release.",
  ),
  'sortOrder?': type('number').describe(
    'The order of the strategy in the list in feature environment configuration',
  ),
  'constraints?': type(ConstraintSchemaSchema)
    .array()
    .describe(
      'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
    ),
  'title?': type('string | null').describe('A descriptive title for the strategy'),
  'disabled?': type('boolean | null').describe(
    'A toggle to disable the strategy. defaults to true. Disabled strategies are not evaluated or returned to the SDKs',
  ),
  'variants?': type(StrategyVariantSchemaSchema).array().describe('Strategy level variants'),
  'segments?': type('number[]').describe('A list of segment ids attached to the strategy'),
  'parameters?': ParametersSchemaSchema,
}).describe('Update a strategy configuration in a feature')

export type UpdateFeatureStrategySchema = typeof UpdateFeatureStrategySchemaSchema.infer

export const UpdateFeatureStrategySegmentsSchemaSchema = type({
  projectId: type('string').describe('The ID of the project that the strategy belongs to.'),
  strategyId: type('string').describe('The ID of the strategy to update segments for.'),
  environmentId: type('string').describe('The ID of the strategy environment.'),
  segmentIds: type('number.integer >= 0[]').describe(
    'The new list of segments (IDs) to use for this strategy. Any segments not in this list will be removed from the strategy.',
  ),
}).describe('Data required to update segments for a strategy.')

export type UpdateFeatureStrategySegmentsSchema =
  typeof UpdateFeatureStrategySegmentsSchemaSchema.infer

export const UpdateFeatureTypeLifetimeSchemaSchema = type({
  lifetimeDays: type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
    'The new lifetime (in days) that you want to assign to the feature flag type. If the value is `null` or `0`, then the feature flags of that type will never be marked as potentially stale. Otherwise, they will be considered potentially stale after the number of days indicated by this property.',
  ),
}).describe(
  'Data used when updating the lifetime of a [feature flag type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types).',
)

export type UpdateFeatureTypeLifetimeSchema = typeof UpdateFeatureTypeLifetimeSchemaSchema.infer

export const UpdateStrategySchemaSchema = type({
  'description?': type('string').describe('A description of the strategy type.'),
  parameters: type(
    type({
      name: type('string').describe('The name of the parameter'),
      type: type("'string' | 'percentage' | 'list' | 'number' | 'boolean'").describe(
        'The [type of the parameter](https://docs.getunleash.io/concepts/activation-strategies#parameters)',
      ),
      'description?': type('string').describe(
        'A description of this strategy parameter. Use this to indicate to the users what the parameter does.',
      ),
      'required?': type('boolean').describe(
        'Whether this parameter must be configured when using the strategy. Defaults to `false`',
      ),
    }),
  )
    .array()
    .describe(
      'The parameter list lets you pass arguments to your custom activation strategy. These will be made available to your custom strategy implementation.',
    ),
}).describe('The data required to update a strategy type.')

export type UpdateStrategySchema = typeof UpdateStrategySchemaSchema.infer

export const UpdateTagTypeSchemaSchema = type({
  'description?': type('string').describe('The description of the tag type.'),
  'icon?': type('string').describe('The icon of the tag type.'),
  'color?': type('string')
    .and(/^#[0-9A-Fa-f]{6}$/)
    .describe('The hexadecimal color code for the tag type.'),
}).describe('The request body for updating a tag type.')

export type UpdateTagTypeSchema = typeof UpdateTagTypeSchemaSchema.infer

export const UpdateUserSchemaSchema = type({
  'email?': type('string').describe(
    "The user's email address. Must be provided if username is not provided.",
  ),
  'name?': type('string').describe("The user's name (not the user's username)."),
  'rootRole?': type(
    "number.integer >= 0 | 'Admin' | 'Editor' | 'Viewer' | 'Owner' | 'Member' | 'Reader'",
  ).describe("The role to assign to the user. Can be either the role's ID or its unique name."),
}).describe('All fields that can be directly changed for the user')

export type UpdateUserSchema = typeof UpdateUserSchemaSchema.infer

export const UpsertSegmentSchemaSchema = type({
  name: type('string').describe('The name of the segment'),
  'description?': type('string | null').describe('A description of what the segment is for'),
  'project?': type('string | null').describe('The project the segment belongs to if any.'),
  constraints: type(ConstraintSchemaSchema)
    .array()
    .describe('The list of constraints that make up this segment'),
}).describe('Data used to create or update a segment')

export type UpsertSegmentSchema = typeof UpsertSegmentSchemaSchema.infer

export const UserAccessOverviewSchemaSchema = type({
  overview: type({
    root: type(
      type({
        id: type('number.integer').describe('The ID of the permission'),
        name: type('string').describe('The name of the permission'),
        displayName: type('string').describe('The display name of the permission'),
        type: type('string').describe('The type of the permission'),
        'environment?': type('string | null').describe(
          'The environment that the permission applies to',
        ),
        hasPermission: type('boolean').describe('Whether the user has this permission'),
        '+': 'reject',
      }),
    )
      .array()
      .describe('The list of root permissions'),
    groups: type(GroupItemSchemaSchema)
      .array()
      .describe('Experimental: The list of groups the user is in'),
    project: type(
      type({
        id: type('number.integer').describe('The ID of the permission'),
        name: type('string').describe('The name of the permission'),
        displayName: type('string').describe('The display name of the permission'),
        type: type('string').describe('The type of the permission'),
        'environment?': type('string | null').describe(
          'The environment that the permission applies to',
        ),
        hasPermission: type('boolean').describe('Whether the user has this permission'),
        '+': 'reject',
      }),
    )
      .array()
      .describe('The list of project permissions'),
    environment: type(
      type({
        id: type('number.integer').describe('The ID of the permission'),
        name: type('string').describe('The name of the permission'),
        displayName: type('string').describe('The display name of the permission'),
        type: type('string').describe('The type of the permission'),
        'environment?': type('string | null').describe(
          'The environment that the permission applies to',
        ),
        hasPermission: type('boolean').describe('Whether the user has this permission'),
        '+': 'reject',
      }),
    )
      .array()
      .describe('The list of environment permissions'),
    '+': 'reject',
  }).describe('The access overview (list of permissions) for the user'),
  user: UserSchemaSchema.describe('The user that this access overview is for'),
  rootRole: RoleSchemaSchema.describe('The name of the root role that this user has'),
  projectRoles: type(
    type({
      id: type('number.integer >= 0').describe('The role id'),
      type: type('string').describe(
        'A role can either be a global root role (applies to all projects) or a project role',
      ),
      name: type('string').describe('The name of the role'),
      'description?': type('string').describe(
        "A more detailed description of the role and what use it's intended for",
      ),
      'project?': type('string | null').describe('What project the role belongs to'),
      permissions: type(
        type({
          id: type('number.integer').describe('The ID of the permission'),
          name: type('string').describe('The name of the permission'),
          displayName: type('string').describe('The display name of the permission'),
          type: type('string').describe('The type of the permission'),
          'environment?': type('string | null').describe(
            'The environment that the permission applies to',
          ),
          '+': 'reject',
        }),
      )
        .array()
        .describe('The permissions that this role has'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('The list of project roles that this user has in the selected project'),
  '+': 'reject',
}).describe('Describes the access overview (list of permissions and metadata) for a user.')

export type UserAccessOverviewSchema = typeof UserAccessOverviewSchemaSchema.infer

export const UserRecentFlagSchemaSchema = type({
  name: type('string').describe('Unique feature name'),
  type: type('string').describe(
    'Type of the flag e.g. experiment, kill-switch, release, operational, permission',
  ),
  description: type('string | null').describe('Detailed description of the feature'),
  dependencyType: type("'parent' | 'child' | null").describe(
    "The type of dependency. 'parent' means that the feature is a parent feature, 'child' means that the feature is a child feature.",
  ),
  project: type('string').describe('Name of the project the feature belongs to'),
  stale: type('boolean').describe(
    '`true` if the feature is stale based on the age and feature type, otherwise `false`.',
  ),
  favorite: type('boolean').describe('`true` if the feature was favorited, otherwise `false`.'),
  impressionData: type('boolean').describe(
    '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
  ),
  createdAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date the feature was created'),
  archivedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date the feature was archived'),
  environments: type(FeatureSearchEnvironmentSchemaSchema)
    .array()
    .describe('The list of environments where the feature can be used'),
  segments: type('string[]').describe('The list of segments the feature is enabled for.'),
  'tags?': type(type(TagSchemaSchema).array()).or('null').describe('The list of feature tags'),
  'lifecycle?': type({
    stage: type("'initial' | 'pre-live' | 'live' | 'completed' | 'archived'").describe(
      'The name of the current lifecycle stage',
    ),
    'status?': type('string | null').describe(
      'The name of the detailed status of a given stage. E.g. completed stage can be kept or discarded.',
    ),
    enteredStageAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When the feature entered this stage'),
    '+': 'reject',
  }).describe('Current lifecycle stage of the feature'),
  createdBy: type({
    id: type('number.integer').describe('The user id'),
    name: type('string').describe('Name of the user'),
    imageUrl: type('string').describe('URL used for the user profile image'),
    '+': 'reject',
  }).describe('User who created the feature flag'),
  userLastUpdatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the current user created or last changed this flag.'),
  '+': 'reject',
}).describe('A flag the current user recently worked on.')

export type UserRecentFlagSchema = typeof UserRecentFlagSchemaSchema.infer

export const UserRecentFlagsSchemaSchema = type({
  flags: type(UserRecentFlagSchemaSchema)
    .array()
    .describe('The page of flags the current user most recently worked on.'),
  limit: type('number.integer >= 1').describe('The maximum number of flags returned in this page.'),
  offset: type('number.integer >= 0').describe('The number of flags skipped before this page.'),
  '+': 'reject',
}).describe('Flags the current user interacted with, most recent first.')

export type UserRecentFlagsSchema = typeof UserRecentFlagsSchemaSchema.infer

export const UserSettingSchemaSchema = type({
  value: type('unknown').describe('Any JSON value. `null` marks the setting as removed.'),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the setting expires. Left out when it never expires.'),
  '+': 'reject',
}).describe('One setting of the current user.')

export type UserSettingSchema = typeof UserSettingSchemaSchema.infer

export const UserSettingsSchemaSchema = type({
  settings: type({ '[string]': UserSettingSchemaSchema }).describe(
    'Settings by key. Keys are free-form and chosen by the client.',
  ),
  '+': 'reject',
}).describe('Settings of the current user, such as UI preferences.')

export type UserSettingsSchema = typeof UserSettingsSchemaSchema.infer

export const UsersGroupsBaseSchemaSchema = type({
  'groups?': type(GroupSchemaSchema)
    .array()
    .describe('A list of user groups and their configuration.'),
  'users?': type(UserSchemaSchema).array().describe('A list of users.'),
  '+': 'reject',
}).describe('An overview of user groups and users.')

export type UsersGroupsBaseSchema = typeof UsersGroupsBaseSchemaSchema.infer

export const UsersSchemaSchema = type({
  users: type(UserSchemaSchema).array().describe('A list of users in the Unleash instance.'),
  'rootRoles?': type(RoleSchemaSchema)
    .array()
    .describe(
      'A list of [root roles](https://docs.getunleash.io/concepts/rbac#predefined-roles) in the Unleash instance.',
    ),
  '+': 'reject',
}).describe('Users and root roles')

export type UsersSchema = typeof UsersSchemaSchema.infer

export const UsersSearchSchemaSchema = type(UserSchemaSchema).array().describe('A list of users')

export type UsersSearchSchema = typeof UsersSearchSchemaSchema.infer

export const ValidateArchiveFeaturesSchemaSchema = type({
  parentsWithChildFeatures: type('string[]').describe(
    'List of parent features that would orphan child features that are not part of the archive operation',
  ),
  hasDeletedDependencies: type('boolean').describe(
    'Whether any dependencies will be deleted as part of archive',
  ),
  '+': 'reject',
}).describe('Validation details for features archive operation')

export type ValidateArchiveFeaturesSchema = typeof ValidateArchiveFeaturesSchemaSchema.infer

export const ValidateFeatureSchemaSchema = type({
  name: type('string').describe('The feature name to validate.'),
  'projectId?': type('string | null').describe(
    'The id of the project that the feature flag will belong to. If the target project has a feature naming pattern defined, the name will be validated against that pattern.',
  ),
}).describe("Data used to validate a feature flag's name.")

export type ValidateFeatureSchema = typeof ValidateFeatureSchemaSchema.infer

export const ValidatePasswordSchemaSchema = type({
  password: type('string').describe('The password to validate'),
  '+': 'reject',
}).describe(
  'Used to validate passwords obeying [Unleash password guidelines](https://docs.getunleash.io/using-unleash/deploy/configuring-unleash#securing-unleash)',
)

export type ValidatePasswordSchema = typeof ValidatePasswordSchemaSchema.infer

export const ValidateTagTypeSchemaSchema = type({
  valid: type('boolean').describe('Whether or not the tag type is valid.'),
  tagType: TagTypeSchemaSchema,
}).describe('The result of validating a tag type.')

export type ValidateTagTypeSchema = typeof ValidateTagTypeSchemaSchema.infer

export const ValidatedEdgeTokensSchemaSchema = type({
  tokens: type(EdgeTokenSchemaSchema)
    .array()
    .describe(
      'The list of Unleash token objects. Each object contains the token itself and some additional metadata.',
    ),
  '+': 'reject',
}).describe('A object containing a list of valid Unleash tokens.')

export type ValidatedEdgeTokensSchema = typeof ValidatedEdgeTokensSchemaSchema.infer

export const VariantsSchemaSchema = type(VariantSchemaSchema).array().describe('A list of variants')

export type VariantsSchema = typeof VariantsSchemaSchema.infer

export const ActionableChangeRequestsSchemaSchema = type({
  total: type('number.integer >= 0').describe(
    'The number of actionable change requests in the project.',
  ),
}).describe('Data related to actionable change requests in a project.')

export type ActionableChangeRequestsSchema = typeof ActionableChangeRequestsSchemaSchema.infer

export const AdminPermissionSchemaSchema = type({
  id: type('number.integer').describe('The identifier for this permission'),
  name: type('string').describe('The name of this permission'),
  displayName: type('string').describe('The name to display in listings of permissions'),
  type: type('string').describe(
    'What level this permission applies to. Either root, project or the name of the environment it applies to',
  ),
  'environment?': type('string | null').describe('Which environment this permission applies to'),
  '+': 'reject',
}).describe('Describes a single permission')

export type AdminPermissionSchema = typeof AdminPermissionSchemaSchema.infer

export const AdminPermissionsSchemaSchema = type({
  permissions: type({
    'root?': type(AdminPermissionSchemaSchema)
      .array()
      .describe(
        'Permissions available at the root level, i.e. not connected to any specific project or environment',
      ),
    project: type(AdminPermissionSchemaSchema)
      .array()
      .describe('Permissions available at the project level'),
    environments: type(
      type({
        name: type('string').describe('The name of the environment'),
        permissions: type(AdminPermissionSchemaSchema)
          .array()
          .describe('Permissions available for this environment'),
        '+': 'reject',
      }),
    )
      .array()
      .describe('A list of environments with available permissions per environment'),
    '+': 'reject',
  }).describe('Returns permissions available at all three levels (root|project|environment)'),
  version: type('1 | 2').describe(
    'The api version of this response. A natural increasing number. Only increases if format changes',
  ),
  '+': 'reject',
}).describe('What kind of permissions are available')

export type AdminPermissionsSchema = typeof AdminPermissionsSchemaSchema.infer

export const ChangeProjectSchemaSchema = type({
  newProjectId: type('string').describe('The project to move the feature flag to.'),
}).describe('Data required to move a feature flag to a project.')

export type ChangeProjectSchema = typeof ChangeProjectSchemaSchema.infer

export const CloneEnvironmentSchemaSchema = type({
  name: type('string').describe(
    'The name of the new cloned environment, this cannot be changed later',
  ),
  type: type('string').describe(
    'Updates the type of environment (i.e. development or production).',
  ),
  'projects?': type('string[]').describe(
    'A list of projects that should be included in the cloned environment.',
  ),
  'clonePermissions?': type('boolean').describe(
    'Copies the RBAC permissions from the source environment if true. Defaults to true',
  ),
}).describe('Data used to clone an environment.')

export type CloneEnvironmentSchema = typeof CloneEnvironmentSchemaSchema.infer

export const CreateEnvironmentSchemaSchema = type({
  name: type('string')
    .and(/^[a-zA-Z0-9~_.-]+$/)
    .describe(
      'The name of the environment. Must be a URL-friendly string according to [RFC 3968, section 2.3](https://www.rfc-editor.org/rfc/rfc3986#section-2.3)',
    ),
  type: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe(
      'The [type of environment](https://docs.getunleash.io/concepts/environments#environment-types) you would like to create. Unleash officially recognizes the following values:\n- `development`\n- `test`\n- `preproduction`\n- `production`\n\nIf you pass a string that is not one of the recognized values, Unleash will accept it, but it will carry no special semantics.',
    ),
  'enabled?': type('boolean').describe(
    'Newly created environments are enabled by default. Set this property to `false` to create the environment in a disabled state.',
  ),
  'sortOrder?': type('number.integer').describe(
    'Defines where in the list of environments to place this environment. The list uses an ascending sort, so lower numbers are shown first. You can change this value later.',
  ),
  'requiredApprovals?': type('number.integer >= 1 | null').describe(
    'Experimental field. The number of approvals required before a change request can be applied in this environment.',
  ),
}).describe(
  'Data required to create a new [environment](https://docs.getunleash.io/concepts/environments)',
)

export type CreateEnvironmentSchema = typeof CreateEnvironmentSchemaSchema.infer

export const CreateProjectSchemaSchema = type({
  'id?': type('string')
    .and(/[A-Za-z0-9_~.-]*/)
    .describe(
      "The project's identifier. If this property is not present or is an empty string, Unleash will generate the project id automatically. This property is deprecated.",
    ),
  name: type('string')
    .and(/^(?!\s*$).+/)
    .describe("The project's name. The name must contain at least one non-whitespace character."),
  'description?': type('string | null').describe("The project's description."),
  'mode?': type("'open' | 'protected' | 'private'").describe(
    'A mode of the project affecting what actions are possible in this project',
  ),
  'defaultStickiness?': type('string').describe(
    'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
  ),
  'environments?': type('string[]').describe(
    'A list of environments that should be enabled for this project. If this property is missing, Unleash will default to enabling all non-deprecated environments for the project. An empty list will result in no environment enabled for the project.',
  ),
  'changeRequestEnvironments?': type(
    type({
      name: type('string').describe(
        'The name of the environment to configure change requests for.',
      ),
      'requiredApprovals?': type('number.integer').describe(
        'The number of approvals required for a change request to be fully approved and ready to applied in this environment. If no value is provided, it will be set to the default number, which is 1. Values will be clamped to between 1 and 10 inclusive.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of environments that should have change requests enabled. If the list includes environments not in the `environments` list, they will still have change requests enabled.',
    ),
}).describe('Data used to create a new [project](https://docs.getunleash.io/concepts/projects).')

export type CreateProjectSchema = typeof CreateProjectSchemaSchema.infer

export const CreateRoleWithPermissionsSchemaSchema = type(
  type({
    name: type('string').describe('The name of the custom role'),
    'description?': type('string').describe(
      "A more detailed description of the custom role and what use it's intended for",
    ),
    'type?': type("'root-custom' | 'custom'").describe(
      '[Custom root roles](https://docs.getunleash.io/concepts/rbac#custom-root-roles) (type=root-custom) are root roles with a custom set of permissions. [Custom project roles](https://docs.getunleash.io/concepts/rbac#custom-project-roles) (type=custom) contain a specific set of permissions for project resources.',
    ),
    'permissions?': type(
      type({
        name: type('string').describe('The name of the permission'),
        'environment?': type('string | null').describe(
          'The environments of the permission if the permission is environment specific',
        ),
      }),
    )
      .array()
      .describe('A list of permissions assigned to this role'),
  }),
)
  .or(
    type({
      name: type('string').describe('The name of the custom role'),
      'description?': type('string').describe(
        "A more detailed description of the custom role and what use it's intended for",
      ),
      'type?': type("'custom'").describe(
        '[Custom project roles](https://docs.getunleash.io/concepts/rbac#custom-project-roles) contain a specific set of permissions for project resources.',
      ),
      'permissions?': type(
        type({
          id: type('number').describe('The id of the permission'),
          'name?': type('string').describe('The name of the permission'),
          'environment?': type('string | null').describe(
            'The environments of the permission if the permission is environment specific',
          ),
        }),
      )
        .array()
        .describe('A list of permissions assigned to this role'),
    }),
  )
  .describe(
    'A write model for the custom role and permissions to allow Unleash to decide what actions a role holder is allowed to perform',
  )

export type CreateRoleWithPermissionsSchema = typeof CreateRoleWithPermissionsSchemaSchema.infer

export const InvoicesSchemaSchema = type(
  type({
    amountFormatted: type('string').describe('A formatted representation of the amount due.'),
    paid: type('boolean').describe('`true` if the invoice has been paid, `false` if it has not.'),
    status: type('string').describe('The current status of the invoice'),
    'dueDate?': type('string').describe('When the invoice is due'),
    invoiceURL: type('string.url').describe('A URL pointing to where the invoice can be found.'),
    invoicePDF: type('string.url').describe('A link to a PDF-version of the invoice.'),
    '+': 'reject',
  }).describe('Data describing an invoice'),
)
  .array()
  .describe('A list of invoices')

export type InvoicesSchema = typeof InvoicesSchemaSchema.infer

export const OidcSettingsSchemaSchema = type(
  type({
    enabled: type('true').describe('Whether to enable or disable OpenID Connect for this instance'),
    'discoverUrl?': type('string.url').describe(
      'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
    ),
    clientId: type('string').describe('The OIDC client ID of this application.'),
    secret: type('string').describe(
      'Shared secret from OpenID server. Used to authenticate login requests',
    ),
    'autoCreate?': type('boolean').describe(
      'Auto create users based on email addresses from login tokens',
    ),
    'enableSingleSignOut?': type('boolean').describe(
      'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
    ),
    'defaultRootRole?': type("'Viewer' | 'Editor' | 'Admin'").describe(
      '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
    ),
    'defaultRootRoleId?': type('number').describe(
      'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
    ),
    'emailDomains?': type('string').describe(
      'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
    ),
    'acrValues?': type('string').describe(
      'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
    ),
    'idTokenSigningAlgorithm?': type("'RS256' | 'RS384' | 'RS512'").describe(
      'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
    ),
    'enableGroupSyncing?': type('boolean').describe(
      'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
    ),
    'groupJsonPath?': type('string').describe(
      'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
    ),
    'addGroupsScope?': type('boolean').describe(
      "When enabled Unleash will also request the 'groups' scope as part of the login request.",
    ),
    'enablePkce?': type('boolean').describe(
      'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
    ),
    'extraScopes?': type('string').describe(
      'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
    ),
  }),
)
  .or(
    type({
      'enabled?': type('false').describe(
        'Whether to enable or disable OpenID Connect for this instance',
      ),
      'discoverUrl?': type('string.url').describe(
        'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
      ),
      'clientId?': type('string').describe('The OIDC client ID of this application.'),
      'secret?': type('string').describe(
        'Shared secret from OpenID server. Used to authenticate login requests',
      ),
      'autoCreate?': type('boolean').describe(
        'Auto create users based on email addresses from login tokens',
      ),
      'enableSingleSignOut?': type('boolean').describe(
        'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
      ),
      'defaultRootRole?': type("'Viewer' | 'Editor' | 'Admin'").describe(
        '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
      ),
      'defaultRootRoleId?': type('number').describe(
        'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
      ),
      'emailDomains?': type('string').describe(
        'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
      ),
      'acrValues?': type('string').describe(
        'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
      ),
      'idTokenSigningAlgorithm?': type("'RS256' | 'RS384' | 'RS512'").describe(
        'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
      ),
      'enableGroupSyncing?': type('boolean').describe(
        'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
      ),
      'groupJsonPath?': type('string').describe(
        'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
      ),
      'addGroupsScope?': type('boolean').describe(
        "When enabled Unleash will also request the 'groups' scope as part of the login request.",
      ),
      'enablePkce?': type('boolean').describe(
        'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
      ),
      'extraScopes?': type('string').describe(
        'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
      ),
    }),
  )
  .describe('Settings for configuring OpenID Connect as a login provider for Unleash')

export type OidcSettingsSchema = typeof OidcSettingsSchemaSchema.infer

export const PasswordAuthSchemaSchema = type({
  'disabled?': type('boolean').describe('Is username/password authentication disabled'),
}).describe('Does the server allow username/password authentication')

export type PasswordAuthSchema = typeof PasswordAuthSchemaSchema.infer

export const UserWithProjectRoleSchemaSchema = type({
  'isAPI?': type('boolean').describe(
    'Whether this user is authenticated through Unleash tokens or logged in with a session',
  ),
  'name?': type('string').describe('The name of the user'),
  'email?': type('string | null').describe("The user's email address"),
  id: type('number.integer >= 0').describe("The user's ID in the Unleash system"),
  'imageUrl?': type('string.url | null').describe("A URL pointing to the user's image."),
  'addedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this user was added to the project'),
  'roleId?': type('number.integer >= 0').describe(
    'The ID of the role this user has in the given project',
  ),
  'roles?': type('number.integer >= 0[]').describe(
    'A list of roles this user has in the given project',
  ),
}).describe('Data about a user including their project role')

export type UserWithProjectRoleSchema = typeof UserWithProjectRoleSchemaSchema.infer

export const ProjectUsersSchemaSchema = type({
  users: type(UserWithProjectRoleSchemaSchema)
    .array()
    .describe('A list of users with access to this project and their role within it.'),
  roles: type(RoleSchemaSchema)
    .array()
    .describe('A list of roles that are available for this project'),
  '+': 'reject',
}).describe('An overview of users and available roles within a project.')

export type ProjectUsersSchema = typeof ProjectUsersSchemaSchema.infer

export const ProjectAccessConfigurationSchemaSchema = type({
  roles: type(
    type({
      'id?': type('number.integer >= 1').describe('The id of the role.'),
      'groups?': type('number.integer[]').describe(
        'A list of group ids that will be assigned this role',
      ),
      'users?': type('number.integer[]').describe(
        'A list of user ids that will be assigned this role',
      ),
    }),
  )
    .array()
    .describe('A list of roles that are available within this project.'),
  '+': 'reject',
}).describe(
  'An object describing roles for a project and what users and groups are part of that role.',
)

export type ProjectAccessConfigurationSchema = typeof ProjectAccessConfigurationSchemaSchema.infer

export const GroupWithProjectRoleSchemaSchema = type({
  'name?': type('string').describe('The name of the group'),
  id: type('number.integer >= 0').describe("The group's ID in the Unleash system"),
  'addedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this group was added to the project'),
  'roleId?': type('number.integer >= 0').describe(
    'The ID of the role this group has in the given project',
  ),
  'roles?': type('number.integer >= 0[]').describe(
    'A list of roles this user has in the given project',
  ),
  'description?': type('string | null').describe('A custom description of the group'),
  'mappingsSSO?': type('string[]').describe(
    'A list of SSO groups that should map to this Unleash group',
  ),
  'rootRole?': type('number | null').describe(
    'A role id that is used as the root role for all users in this group. This can be either the id of the Viewer, Editor or Admin role.',
  ),
  'createdBy?': type('string | null').describe('A user who created this group'),
  'createdAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When was this group created'),
  'users?': type(GroupUserModelSchemaSchema)
    .array()
    .describe('A list of users belonging to this group'),
  'scimId?': type('string | null').describe(
    'The SCIM ID of the group, only present if managed by SCIM',
  ),
  '+': 'reject',
}).describe('Data about a group including their project role')

export type GroupWithProjectRoleSchema = typeof GroupWithProjectRoleSchemaSchema.infer

export const ProjectAccessSchemaSchema = type({
  groups: type(GroupWithProjectRoleSchemaSchema)
    .array()
    .describe('A list of groups that have access to this project'),
  users: type(UserWithProjectRoleSchemaSchema)
    .array()
    .describe('A list of users and their roles within this project'),
  roles: type(RoleSchemaSchema)
    .array()
    .describe('A list of roles that are available within this project.'),
  '+': 'reject',
}).describe('An object describing access permissions for a given project.')

export type ProjectAccessSchema = typeof ProjectAccessSchemaSchema.infer

export const ProjectAddAccessSchemaSchema = type({
  roles: type(type('number.integer >= 0').describe('A role ID'))
    .array()
    .describe('A list of role IDs'),
  groups: type(type('number.integer >= 0').describe('A group ID'))
    .array()
    .describe('A list of group IDs'),
  users: type(type('number.integer >= 0').describe('A user ID'))
    .array()
    .describe('A list of user IDs'),
}).describe(
  'An object containing a collection of roles, a collection of groups and a collection of users.',
)

export type ProjectAddAccessSchema = typeof ProjectAddAccessSchemaSchema.infer

export const ProjectCreatedSchemaSchema = type({
  id: type('string')
    .and(/[A-Za-z0-9_~.-]+/)
    .describe("The project's identifier."),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("The project's name."),
  'description?': type('string | null').describe("The project's description."),
  'featureLimit?': type('number.integer | null').describe(
    'A limit on the number of features allowed in the project. `null` if no limit.',
  ),
  'mode?': type("'open' | 'protected' | 'private'").describe(
    'A mode of the project affecting what actions are possible in this project',
  ),
  'defaultStickiness?': type('string').describe(
    'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
  ),
  'environments?': type('string[]').describe('The environments enabled for the project.'),
  'changeRequestEnvironments?': type(
    type({
      name: type('string').describe(
        'The name of the environment this change request configuration applies to.',
      ),
      requiredApprovals: type('number.integer >= 1').describe(
        'The number of approvals required for a change request to be fully approved and ready to applied in this environment. If no value is provided, it will be set to the default number, which is 1. The value must be greater than or equal to 1.',
      ),
    }),
  )
    .array()
    .describe('The list of environments that have change requests enabled.'),
  '+': 'reject',
}).describe('Details about the newly created project.')

export type ProjectCreatedSchema = typeof ProjectCreatedSchemaSchema.infer

export const ProjectRoleSchemaSchema = type({
  project: type('string').describe('The id of the project user and group count are counted for.'),
  'role?': type('number.integer').describe(
    'Id of the role the user and group count are counted for.',
  ),
  'userCount?': type('number.integer >= 0').describe('Number of users mapped to this project.'),
  'serviceAccountCount?': type('number.integer >= 0').describe(
    'Number of service accounts mapped to this project.',
  ),
  'groupCount?': type('number.integer >= 0').describe('Number of groups mapped to this project.'),
  '+': 'reject',
}).describe(
  'An overview of how many users and groups are mapped to the specified project with the specified role.',
)

export type ProjectRoleSchema = typeof ProjectRoleSchemaSchema.infer

export const ProjectRoleUsageSchemaSchema = type({
  'projects?': type(ProjectRoleSchemaSchema)
    .array()
    .describe(
      'A collection of projects with counts of users and groups mapped to them with specified roles.',
    ),
  '+': 'reject',
}).describe(
  'A collection of projects with counts of users and groups mapped to them with specified roles.',
)

export type ProjectRoleUsageSchema = typeof ProjectRoleUsageSchemaSchema.infer

export const RoleWithPermissionsSchemaSchema = type({
  id: type('number').describe('The role id'),
  type: type('string').describe(
    'A role can either be a global `root` role, or a `project` role or a `custom` project role or a custom global `root-custom` role',
  ),
  name: type('string').describe('The name of the role'),
  'description?': type('string').describe(
    "A more detailed description of the role and what use it's intended for",
  ),
  permissions: type(AdminPermissionSchemaSchema)
    .array()
    .describe('A list of permissions assigned to this role'),
  '+': 'reject',
}).describe(
  'A read model for the role and permissions to allow Unleash to decide what actions a role holder is allowed to perform',
)

export type RoleWithPermissionsSchema = typeof RoleWithPermissionsSchemaSchema.infer

export const RoleWithVersionSchemaSchema = type({
  version: type('number.integer >= 1').describe('The version of this schema'),
  roles: RoleSchemaSchema.describe('A single role'),
  '+': 'reject',
}).describe('A single user role received after creation or update of a role')

export type RoleWithVersionSchema = typeof RoleWithVersionSchemaSchema.infer

export const RolesWithVersionSchemaSchema = type({
  version: type('number.integer >= 1').describe('The version of this schema'),
  roles: type(RoleSchemaSchema).array().describe('A list of roles'),
  '+': 'reject',
}).describe('A collection of user roles')

export type RolesWithVersionSchema = typeof RolesWithVersionSchemaSchema.infer

export const SamlSettingsSchemaSchema = type(
  type({
    'enabled?': type('true').describe('Whether to enable or disable SAML 2.0 for this instance'),
    entityId: type('string').describe('The SAML 2.0 entity ID'),
    signOnUrl: type('string').describe('Which URL to use for Single Sign On'),
    certificate: type('string').describe('The X509 certificate used to validate requests'),
    'signOutUrl?': type('string').describe('Which URL to use for Single Sign Out'),
    'spCertificate?': type('string').describe('Signing certificate for sign out requests'),
    'autoCreate?': type('boolean').describe(
      'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
    ),
    'emailDomains?': type('string').describe(
      'A comma separated list of email domains that Unleash will auto create user accounts for.',
    ),
    'defaultRootRole?': type("'Viewer' | 'Editor' | 'Admin'").describe(
      'Assign this root role to auto created users',
    ),
    'defaultRootRoleId?': type('number').describe(
      'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
    ),
    'enableGroupSyncing?': type('boolean').describe(
      'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
    ),
    'groupJsonPath?': type('string').describe(
      'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
    ),
  }),
)
  .or(
    type({
      'enabled?': type('false').describe('Whether to enable or disable SAML 2.0 for this instance'),
      'entityId?': type('string').describe('The SAML 2.0 entity ID'),
      'signOnUrl?': type('string').describe('Which URL to use for Single Sign On'),
      'certificate?': type('string').describe('The X509 certificate used to validate requests'),
      'signOutUrl?': type('string').describe('Which URL to use for Single Sign Out'),
      'spCertificate?': type('string').describe('Signing certificate for sign out requests'),
      'autoCreate?': type('boolean').describe(
        'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
      ),
      'emailDomains?': type('string').describe(
        'A comma separated list of email domains that Unleash will auto create user accounts for.',
      ),
      'defaultRootRole?': type("'Viewer' | 'Editor' | 'Admin'").describe(
        'Assign this root role to auto created users',
      ),
      'defaultRootRoleId?': type('number').describe(
        'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
      ),
      'enableGroupSyncing?': type('boolean').describe(
        'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
      ),
      'groupJsonPath?': type('string').describe(
        'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
      ),
    }),
  )
  .describe('Settings used to authenticate via SAML')

export type SamlSettingsSchema = typeof SamlSettingsSchemaSchema.infer

export const UpdateMilestoneStrategySchemaSchema = type({
  'sortOrder?': type('number').describe(
    'The order of the strategy in the list in feature environment configuration',
  ),
  'constraints?': type(ConstraintSchemaSchema)
    .array()
    .describe(
      'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
    ),
  'title?': type('string | null').describe('A descriptive title for the strategy'),
  'disabled?': type('boolean | null').describe(
    'A toggle to disable the strategy. defaults to true. Disabled strategies are not evaluated or returned to the SDKs',
  ),
  'variants?': type(StrategyVariantSchemaSchema).array().describe('Strategy level variants'),
  'segments?': type('number[]').describe('A list of segment ids attached to the strategy'),
  'parameters?': ParametersSchemaSchema,
}).describe('Update a milestone strategy configuration for a feature flag')

export type UpdateMilestoneStrategySchema = typeof UpdateMilestoneStrategySchemaSchema.infer

export const CreateSafeguardSchemaSchema = type({
  impactMetric: type({
    metricName: type('string').describe(
      'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
    ),
    timeRange: type("'hour' | 'day' | 'week' | 'month'").describe(
      'The time range for the metric data.',
    ),
    aggregationMode: type("'rps' | 'count' | 'avg' | 'sum' | 'p95' | 'p99' | 'p50'").describe(
      'The aggregation mode for the metric data.',
    ),
    labelSelectors: type({ '[string]': 'string[]' }).describe(
      'The selected labels and their values for filtering the metric data.',
    ),
    'source?': type("'internal' | 'external'").describe(
      'The Prometheus data source for this metric. Internal is the Unleash-managed Prometheus, external is a customer-provided Prometheus instance. Defaults to internal if not specified.',
    ),
  }).describe('Metric configuration that should be evaluated for the safeguard.'),
  triggerCondition: SafeguardTriggerConditionSchemaSchema.describe(
    'The condition that triggers the safeguard.',
  ),
  '+': 'reject',
}).describe('Request body to create a safeguard with metric-based alert condition.')

export type CreateSafeguardSchema = typeof CreateSafeguardSchemaSchema.infer

export const ChangeRequestCreateSchemaSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type({
                                            action: type("'updateSegment'").describe(
                                              'The name of this action.',
                                            ),
                                            payload: UpsertSegmentSchemaSchema,
                                          }),
                                        ).or(
                                          type({
                                            action: type("'deleteSegment'").describe(
                                              'The name of this action.',
                                            ),
                                            payload: type({
                                              id: type('number.integer').describe(
                                                'The ID of the segment to delete.',
                                              ),
                                            }).describe('Required data to delete a segment.'),
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          feature: type('string').describe(
                                            'The name of the feature that this change applies to.',
                                          ),
                                          action: type("'updateEnabled'").describe(
                                            'The name of this action.',
                                          ),
                                          payload: type({
                                            enabled: type('boolean').describe(
                                              'The new state of the feature.',
                                            ),
                                            'shouldActivateDisabledStrategies?': type(
                                              'boolean',
                                            ).describe(
                                              'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
                                            ),
                                          }),
                                        }).describe('Update the enabled state for a feature.'),
                                      ),
                                    ).or(
                                      type({
                                        feature: type('string').describe(
                                          'The name of the feature that this change applies to.',
                                        ),
                                        action: type("'addStrategy'").describe(
                                          'The name of this action.',
                                        ),
                                        payload: CreateFeatureStrategySchemaSchema,
                                      }).describe('Add a strategy to the feature'),
                                    ),
                                  ).or(
                                    type({
                                      feature: type('string').describe(
                                        'The name of the feature that this change applies to.',
                                      ),
                                      action: type("'updateMilestoneStrategy'").describe(
                                        'The name of this action.',
                                      ),
                                      payload: UpdateMilestoneStrategySchemaSchema,
                                    }).describe(
                                      'Update a milestone strategy belonging to this feature.',
                                    ),
                                  ),
                                ).or(
                                  type({
                                    feature: type('string').describe(
                                      'The name of the feature that this change applies to.',
                                    ),
                                    action: type("'updateStrategy'").describe(
                                      'The name of this action.',
                                    ),
                                    payload: UpdateFeatureStrategySchemaSchema,
                                  }).describe('Update a strategy belonging to this feature.'),
                                ),
                              ).or(
                                type({
                                  feature: type('string').describe(
                                    'The name of the feature that this change applies to.',
                                  ),
                                  action: type("'deleteStrategy'").describe(
                                    'The name of this action.',
                                  ),
                                  payload: type({
                                    id: type('string').describe(
                                      'The ID of the strategy to update.',
                                    ),
                                  }),
                                }).describe('Delete a strategy from this feature.'),
                              ),
                            ).or(
                              type({
                                feature: type('string').describe(
                                  'The name of the feature that this change applies to.',
                                ),
                                action: type("'archiveFeature'").describe(
                                  'The name of this action.',
                                ),
                              }).describe('Archive a feature.'),
                            ),
                          ).or(
                            type({
                              feature: type('string').describe(
                                'The name of the feature that this change applies to.',
                              ),
                              action: type("'patchVariant'").describe('The name of this action.'),
                              payload: type({ variants: type(VariantSchemaSchema).array() }),
                            }).describe('Update variants for this feature.'),
                          ),
                        ).or(
                          type({
                            feature: type('string').describe(
                              'The name of the feature that this change applies to.',
                            ),
                            action: type("'reorderStrategy'").describe('The name of this action.'),
                            payload: SetStrategySortOrderSchemaSchema,
                          }).describe('Reorder strategies for this feature'),
                        ),
                      ).or(
                        type({
                          feature: type('string').describe(
                            'The name of the feature that this change applies to.',
                          ),
                          action: type("'addDependency'").describe('The name of this action.'),
                          payload: CreateDependentFeatureSchemaSchema,
                        }).describe('Add a parent feature dependency.'),
                      ),
                    ).or(
                      type({
                        feature: type('string').describe(
                          'The name of the feature that this change applies to.',
                        ),
                        action: type("'deleteDependency'").describe('The name of this action.'),
                      }).describe(
                        'Remove a parent feature dependency or all dependencies if no payload.',
                      ),
                    ),
                  ).or(
                    type({
                      feature: type('string').describe(
                        'The name of the feature that this change applies to.',
                      ),
                      action: type("'addReleasePlan'").describe('The name of this action.'),
                      payload: ReleasePlanTemplateIdSchemaSchema,
                    }).describe('Add a release plan to this feature environment.'),
                  ),
                ).or(
                  type({
                    feature: type('string').describe(
                      'The name of the feature that this change applies to.',
                    ),
                    action: type("'startMilestone'").describe('The name of this action.'),
                    payload: type({
                      milestoneId: type('string').describe(
                        'The ID of the milestone to start. This ID is an ulid',
                      ),
                      planId: type('string').describe(
                        'The ID of the release plan. This ID is an ulid',
                      ),
                    }).describe('The ID of the release plan and which of its milestones to start.'),
                  }).describe('Start milestone of feature environment release plan.'),
                ),
              ).or(
                type({
                  feature: type('string').describe(
                    'The name of the feature that this change applies to.',
                  ),
                  action: type("'deleteReleasePlan'").describe('The name of this action.'),
                  payload: type({
                    planId: type('string').describe(
                      'The Id of the release plan. This id is an ulid',
                    ),
                  }).describe('The Id of the release plan to remove.'),
                }).describe('Remove a release plan from feature environment.'),
              ),
            ).or(
              type({
                feature: type('string').describe(
                  'The name of the feature that this change applies to.',
                ),
                action: type("'changeMilestoneProgression'").describe('The name of this action.'),
                payload: type({
                  sourceMilestone: type('string').describe('The ID of the source milestone'),
                  targetMilestone: type('string').describe('The ID of the target milestone'),
                  transitionCondition: TransitionConditionSchemaSchema.describe(
                    'The condition configuration for the transition',
                  ),
                }),
              }).describe('Create or update milestone progression from one milestone to another.'),
            ),
          ).or(
            type({
              feature: type('string').describe(
                'The name of the feature that this change applies to.',
              ),
              action: type("'deleteMilestoneProgression'").describe('The name of this action.'),
              payload: type({
                sourceMilestone: type('string').describe(
                  'The ID of the source milestone with progression to delete.',
                ),
              }),
            }).describe('Delete milestone progression.'),
          ),
        ).or(
          type({
            feature: type('string').describe(
              'The name of the feature that this change applies to.',
            ),
            action: type("'resumeMilestoneProgression'").describe('The name of this action.'),
            payload: type({
              planId: type('string').describe("The release plan's unique identifier (ULID format)"),
            }),
          }).describe('Resume paused milestone progressions for a release plan.'),
        ),
      ).or(
        type({
          feature: type('string').describe('The name of the feature that this change applies to.'),
          action: type("'changeReleasePlanSafeguard'").describe('The name of this action.'),
          payload: type({
            planId: type('string').describe('The ID of the release plan. This ID is an ulid'),
            safeguard: CreateSafeguardSchemaSchema,
          }),
        }).describe('Create or update a safeguard for a release plan.'),
      ),
    ).or(
      type({
        feature: type('string').describe('The name of the feature that this change applies to.'),
        action: type("'deleteReleasePlanSafeguard'").describe('The name of this action.'),
        payload: type({
          planId: type('string').describe('The ID of the release plan. This ID is an ulid'),
          safeguardId: type('string').describe('The ID of the safeguard to delete.'),
        }),
      }).describe('Delete a safeguard from a release plan.'),
    ),
  ).or(
    type({
      feature: type('string').describe('The name of the feature that this change applies to.'),
      action: type("'changeFeatureEnvSafeguard'").describe('The name of this action.'),
      payload: type({ safeguard: CreateSafeguardSchemaSchema }),
    }).describe('Create or update a safeguard for a feature environment.'),
  ),
)
  .or(
    type({
      feature: type('string').describe('The name of the feature that this change applies to.'),
      action: type("'deleteFeatureEnvSafeguard'").describe('The name of this action.'),
      payload: type({ safeguardId: type('string').describe('The ID of the safeguard to delete.') }),
    }).describe('Delete a safeguard from a feature environment.'),
  )
  .describe(
    'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single feature or segment change.',
  )

export type ChangeRequestCreateSchema = typeof ChangeRequestCreateSchemaSchema.infer

export const ChangeRequestOneOrManyCreateSchemaSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type({
                                              action: type("'updateSegment'").describe(
                                                'The name of this action.',
                                              ),
                                              payload: UpsertSegmentSchemaSchema,
                                            }),
                                          ).or(
                                            type({
                                              action: type("'deleteSegment'").describe(
                                                'The name of this action.',
                                              ),
                                              payload: type({
                                                id: type('number.integer').describe(
                                                  'The ID of the segment to delete.',
                                                ),
                                              }).describe('Required data to delete a segment.'),
                                            }),
                                          ),
                                        ).or(
                                          type({
                                            feature: type('string').describe(
                                              'The name of the feature that this change applies to.',
                                            ),
                                            action: type("'updateEnabled'").describe(
                                              'The name of this action.',
                                            ),
                                            payload: type({
                                              enabled: type('boolean').describe(
                                                'The new state of the feature.',
                                              ),
                                              'shouldActivateDisabledStrategies?': type(
                                                'boolean',
                                              ).describe(
                                                'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
                                              ),
                                            }),
                                          }).describe('Update the enabled state for a feature.'),
                                        ),
                                      ).or(
                                        type({
                                          feature: type('string').describe(
                                            'The name of the feature that this change applies to.',
                                          ),
                                          action: type("'addStrategy'").describe(
                                            'The name of this action.',
                                          ),
                                          payload: CreateFeatureStrategySchemaSchema,
                                        }).describe('Add a strategy to the feature'),
                                      ),
                                    ).or(
                                      type({
                                        feature: type('string').describe(
                                          'The name of the feature that this change applies to.',
                                        ),
                                        action: type("'updateMilestoneStrategy'").describe(
                                          'The name of this action.',
                                        ),
                                        payload: UpdateMilestoneStrategySchemaSchema,
                                      }).describe(
                                        'Update a milestone strategy belonging to this feature.',
                                      ),
                                    ),
                                  ).or(
                                    type({
                                      feature: type('string').describe(
                                        'The name of the feature that this change applies to.',
                                      ),
                                      action: type("'updateStrategy'").describe(
                                        'The name of this action.',
                                      ),
                                      payload: UpdateFeatureStrategySchemaSchema,
                                    }).describe('Update a strategy belonging to this feature.'),
                                  ),
                                ).or(
                                  type({
                                    feature: type('string').describe(
                                      'The name of the feature that this change applies to.',
                                    ),
                                    action: type("'deleteStrategy'").describe(
                                      'The name of this action.',
                                    ),
                                    payload: type({
                                      id: type('string').describe(
                                        'The ID of the strategy to update.',
                                      ),
                                    }),
                                  }).describe('Delete a strategy from this feature.'),
                                ),
                              ).or(
                                type({
                                  feature: type('string').describe(
                                    'The name of the feature that this change applies to.',
                                  ),
                                  action: type("'archiveFeature'").describe(
                                    'The name of this action.',
                                  ),
                                }).describe('Archive a feature.'),
                              ),
                            ).or(
                              type({
                                feature: type('string').describe(
                                  'The name of the feature that this change applies to.',
                                ),
                                action: type("'patchVariant'").describe('The name of this action.'),
                                payload: type({ variants: type(VariantSchemaSchema).array() }),
                              }).describe('Update variants for this feature.'),
                            ),
                          ).or(
                            type({
                              feature: type('string').describe(
                                'The name of the feature that this change applies to.',
                              ),
                              action: type("'reorderStrategy'").describe(
                                'The name of this action.',
                              ),
                              payload: SetStrategySortOrderSchemaSchema,
                            }).describe('Reorder strategies for this feature'),
                          ),
                        ).or(
                          type({
                            feature: type('string').describe(
                              'The name of the feature that this change applies to.',
                            ),
                            action: type("'addDependency'").describe('The name of this action.'),
                            payload: CreateDependentFeatureSchemaSchema,
                          }).describe('Add a parent feature dependency.'),
                        ),
                      ).or(
                        type({
                          feature: type('string').describe(
                            'The name of the feature that this change applies to.',
                          ),
                          action: type("'deleteDependency'").describe('The name of this action.'),
                        }).describe(
                          'Remove a parent feature dependency or all dependencies if no payload.',
                        ),
                      ),
                    ).or(
                      type({
                        feature: type('string').describe(
                          'The name of the feature that this change applies to.',
                        ),
                        action: type("'addReleasePlan'").describe('The name of this action.'),
                        payload: ReleasePlanTemplateIdSchemaSchema,
                      }).describe('Add a release plan to this feature environment.'),
                    ),
                  ).or(
                    type({
                      feature: type('string').describe(
                        'The name of the feature that this change applies to.',
                      ),
                      action: type("'startMilestone'").describe('The name of this action.'),
                      payload: type({
                        milestoneId: type('string').describe(
                          'The ID of the milestone to start. This ID is an ulid',
                        ),
                        planId: type('string').describe(
                          'The ID of the release plan. This ID is an ulid',
                        ),
                      }).describe(
                        'The ID of the release plan and which of its milestones to start.',
                      ),
                    }).describe('Start milestone of feature environment release plan.'),
                  ),
                ).or(
                  type({
                    feature: type('string').describe(
                      'The name of the feature that this change applies to.',
                    ),
                    action: type("'deleteReleasePlan'").describe('The name of this action.'),
                    payload: type({
                      planId: type('string').describe(
                        'The Id of the release plan. This id is an ulid',
                      ),
                    }).describe('The Id of the release plan to remove.'),
                  }).describe('Remove a release plan from feature environment.'),
                ),
              ).or(
                type({
                  feature: type('string').describe(
                    'The name of the feature that this change applies to.',
                  ),
                  action: type("'changeMilestoneProgression'").describe('The name of this action.'),
                  payload: type({
                    sourceMilestone: type('string').describe('The ID of the source milestone'),
                    targetMilestone: type('string').describe('The ID of the target milestone'),
                    transitionCondition: TransitionConditionSchemaSchema.describe(
                      'The condition configuration for the transition',
                    ),
                  }),
                }).describe(
                  'Create or update milestone progression from one milestone to another.',
                ),
              ),
            ).or(
              type({
                feature: type('string').describe(
                  'The name of the feature that this change applies to.',
                ),
                action: type("'deleteMilestoneProgression'").describe('The name of this action.'),
                payload: type({
                  sourceMilestone: type('string').describe(
                    'The ID of the source milestone with progression to delete.',
                  ),
                }),
              }).describe('Delete milestone progression.'),
            ),
          ).or(
            type({
              feature: type('string').describe(
                'The name of the feature that this change applies to.',
              ),
              action: type("'resumeMilestoneProgression'").describe('The name of this action.'),
              payload: type({
                planId: type('string').describe(
                  "The release plan's unique identifier (ULID format)",
                ),
              }),
            }).describe('Resume paused milestone progressions for a release plan.'),
          ),
        ).or(
          type({
            feature: type('string').describe(
              'The name of the feature that this change applies to.',
            ),
            action: type("'changeReleasePlanSafeguard'").describe('The name of this action.'),
            payload: type({
              planId: type('string').describe('The ID of the release plan. This ID is an ulid'),
              safeguard: CreateSafeguardSchemaSchema,
            }),
          }).describe('Create or update a safeguard for a release plan.'),
        ),
      ).or(
        type({
          feature: type('string').describe('The name of the feature that this change applies to.'),
          action: type("'deleteReleasePlanSafeguard'").describe('The name of this action.'),
          payload: type({
            planId: type('string').describe('The ID of the release plan. This ID is an ulid'),
            safeguardId: type('string').describe('The ID of the safeguard to delete.'),
          }),
        }).describe('Delete a safeguard from a release plan.'),
      ),
    ).or(
      type({
        feature: type('string').describe('The name of the feature that this change applies to.'),
        action: type("'changeFeatureEnvSafeguard'").describe('The name of this action.'),
        payload: type({ safeguard: CreateSafeguardSchemaSchema }),
      }).describe('Create or update a safeguard for a feature environment.'),
    ),
  ).or(
    type({
      feature: type('string').describe('The name of the feature that this change applies to.'),
      action: type("'deleteFeatureEnvSafeguard'").describe('The name of this action.'),
      payload: type({ safeguardId: type('string').describe('The ID of the safeguard to delete.') }),
    }).describe('Delete a safeguard from a feature environment.'),
  ),
)
  .or(type(ChangeRequestCreateSchemaSchema).array())
  .describe('Either a single change or a list of changes to create a change request from.')

export type ChangeRequestOneOrManyCreateSchema =
  typeof ChangeRequestOneOrManyCreateSchemaSchema.infer

export const ChangeRequestChangeSchemaSchema = type({
  id: type('number').describe('The ID of this change.'),
  action: type('string').describe('The kind of action that the change contains information about.'),
  'conflict?': type('string').describe(
    'A description of the conflict caused by this change. Only present if there are any conflicts.',
  ),
  'payload?': type(type(type(type('string').or('boolean')).or(type({}))).or('number'))
    .or(SetStrategySortOrderSchemaSchema)
    .describe('The data required to perform this action.'),
  'createdBy?': type({
    'username?': type('string | null').describe("The user's username."),
    'imageUrl?': type('string.url | null').describe("The URL where the user's image can be found."),
  }).describe('The user who created this change.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this change was suggested'),
  'scheduleConflicts?': type({
    changeRequests: type(
      type({
        id: type('number').describe('The ID of the change request.'),
        'title?': type('string').describe(
          'The title of the change request, if any. Only present if there is a title.',
        ),
      }),
    )
      .array()
      .describe(
        'The list of scheduled change requests that would cause conflict with this change.',
      ),
  }).describe(
    'Information about scheduled change requests that would casue conflicts with this change if applied.',
  ),
  '+': 'reject',
}).describe(
  'A change request change, containing info about the type of change and the specific changes.',
)

export type ChangeRequestChangeSchema = typeof ChangeRequestChangeSchemaSchema.infer

export const ChangeRequestDefaultChangeSchemaSchema = type({
  action: type('string').describe('The kind of action this is.'),
  payload: type({}).describe('The necessary data to perform this change.'),
  '+': 'reject',
}).describe(
  'A description of a default change that will be applied with the change request to prevent invalid states.\n\nDefault changes are changes that are applied in addition to explicit user-specified changes when a change request is applied. Any default changes are applied in the background and are not a real part of the change request.',
)

export type ChangeRequestDefaultChangeSchema = typeof ChangeRequestDefaultChangeSchemaSchema.infer

export const ChangeRequestFeatureSchemaSchema = type({
  name: type('string').describe('The name of the feature'),
  'conflict?': type('string').describe(
    'A string describing the conflicts related to this change. Only present if there are any conflicts on the feature level.',
  ),
  changes: type(ChangeRequestChangeSchemaSchema)
    .array()
    .describe(
      'List of changes inside change request. This list may be empty when listing all change requests for a project.',
    ),
  'defaultChange?': ChangeRequestDefaultChangeSchemaSchema,
  '+': 'reject',
}).describe('A feature and all its suggested changes.')

export type ChangeRequestFeatureSchema = typeof ChangeRequestFeatureSchemaSchema.infer

export const ChangeRequestCreateFeatureSchemaSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type({
                                        feature: type('string').describe(
                                          'The name of the feature that this change applies to.',
                                        ),
                                        action: type("'updateEnabled'").describe(
                                          'The name of this action.',
                                        ),
                                        payload: type({
                                          enabled: type('boolean').describe(
                                            'The new state of the feature.',
                                          ),
                                          'shouldActivateDisabledStrategies?': type(
                                            'boolean',
                                          ).describe(
                                            'Only relevant when ALL the strategies are disabled. If `true`, all the disabled strategies will be enabled. If `false`, the default strategy will be added',
                                          ),
                                        }),
                                      }).describe('Update the enabled state for a feature.'),
                                    ).or(
                                      type({
                                        feature: type('string').describe(
                                          'The name of the feature that this change applies to.',
                                        ),
                                        action: type("'addStrategy'").describe(
                                          'The name of this action.',
                                        ),
                                        payload: CreateFeatureStrategySchemaSchema,
                                      }).describe('Add a strategy to the feature'),
                                    ),
                                  ).or(
                                    type({
                                      feature: type('string').describe(
                                        'The name of the feature that this change applies to.',
                                      ),
                                      action: type("'updateMilestoneStrategy'").describe(
                                        'The name of this action.',
                                      ),
                                      payload: UpdateMilestoneStrategySchemaSchema,
                                    }).describe(
                                      'Update a milestone strategy belonging to this feature.',
                                    ),
                                  ),
                                ).or(
                                  type({
                                    feature: type('string').describe(
                                      'The name of the feature that this change applies to.',
                                    ),
                                    action: type("'updateStrategy'").describe(
                                      'The name of this action.',
                                    ),
                                    payload: UpdateFeatureStrategySchemaSchema,
                                  }).describe('Update a strategy belonging to this feature.'),
                                ),
                              ).or(
                                type({
                                  feature: type('string').describe(
                                    'The name of the feature that this change applies to.',
                                  ),
                                  action: type("'deleteStrategy'").describe(
                                    'The name of this action.',
                                  ),
                                  payload: type({
                                    id: type('string').describe(
                                      'The ID of the strategy to update.',
                                    ),
                                  }),
                                }).describe('Delete a strategy from this feature.'),
                              ),
                            ).or(
                              type({
                                feature: type('string').describe(
                                  'The name of the feature that this change applies to.',
                                ),
                                action: type("'archiveFeature'").describe(
                                  'The name of this action.',
                                ),
                              }).describe('Archive a feature.'),
                            ),
                          ).or(
                            type({
                              feature: type('string').describe(
                                'The name of the feature that this change applies to.',
                              ),
                              action: type("'patchVariant'").describe('The name of this action.'),
                              payload: type({ variants: type(VariantSchemaSchema).array() }),
                            }).describe('Update variants for this feature.'),
                          ),
                        ).or(
                          type({
                            feature: type('string').describe(
                              'The name of the feature that this change applies to.',
                            ),
                            action: type("'reorderStrategy'").describe('The name of this action.'),
                            payload: SetStrategySortOrderSchemaSchema,
                          }).describe('Reorder strategies for this feature'),
                        ),
                      ).or(
                        type({
                          feature: type('string').describe(
                            'The name of the feature that this change applies to.',
                          ),
                          action: type("'addDependency'").describe('The name of this action.'),
                          payload: CreateDependentFeatureSchemaSchema,
                        }).describe('Add a parent feature dependency.'),
                      ),
                    ).or(
                      type({
                        feature: type('string').describe(
                          'The name of the feature that this change applies to.',
                        ),
                        action: type("'deleteDependency'").describe('The name of this action.'),
                      }).describe(
                        'Remove a parent feature dependency or all dependencies if no payload.',
                      ),
                    ),
                  ).or(
                    type({
                      feature: type('string').describe(
                        'The name of the feature that this change applies to.',
                      ),
                      action: type("'addReleasePlan'").describe('The name of this action.'),
                      payload: ReleasePlanTemplateIdSchemaSchema,
                    }).describe('Add a release plan to this feature environment.'),
                  ),
                ).or(
                  type({
                    feature: type('string').describe(
                      'The name of the feature that this change applies to.',
                    ),
                    action: type("'startMilestone'").describe('The name of this action.'),
                    payload: type({
                      milestoneId: type('string').describe(
                        'The ID of the milestone to start. This ID is an ulid',
                      ),
                      planId: type('string').describe(
                        'The ID of the release plan. This ID is an ulid',
                      ),
                    }).describe('The ID of the release plan and which of its milestones to start.'),
                  }).describe('Start milestone of feature environment release plan.'),
                ),
              ).or(
                type({
                  feature: type('string').describe(
                    'The name of the feature that this change applies to.',
                  ),
                  action: type("'deleteReleasePlan'").describe('The name of this action.'),
                  payload: type({
                    planId: type('string').describe(
                      'The Id of the release plan. This id is an ulid',
                    ),
                  }).describe('The Id of the release plan to remove.'),
                }).describe('Remove a release plan from feature environment.'),
              ),
            ).or(
              type({
                feature: type('string').describe(
                  'The name of the feature that this change applies to.',
                ),
                action: type("'changeMilestoneProgression'").describe('The name of this action.'),
                payload: type({
                  sourceMilestone: type('string').describe('The ID of the source milestone'),
                  targetMilestone: type('string').describe('The ID of the target milestone'),
                  transitionCondition: TransitionConditionSchemaSchema.describe(
                    'The condition configuration for the transition',
                  ),
                }),
              }).describe('Create or update milestone progression from one milestone to another.'),
            ),
          ).or(
            type({
              feature: type('string').describe(
                'The name of the feature that this change applies to.',
              ),
              action: type("'deleteMilestoneProgression'").describe('The name of this action.'),
              payload: type({
                sourceMilestone: type('string').describe(
                  'The ID of the source milestone with progression to delete.',
                ),
              }),
            }).describe('Delete milestone progression.'),
          ),
        ).or(
          type({
            feature: type('string').describe(
              'The name of the feature that this change applies to.',
            ),
            action: type("'resumeMilestoneProgression'").describe('The name of this action.'),
            payload: type({
              planId: type('string').describe("The release plan's unique identifier (ULID format)"),
            }),
          }).describe('Resume paused milestone progressions for a release plan.'),
        ),
      ).or(
        type({
          feature: type('string').describe('The name of the feature that this change applies to.'),
          action: type("'changeReleasePlanSafeguard'").describe('The name of this action.'),
          payload: type({
            planId: type('string').describe('The ID of the release plan. This ID is an ulid'),
            safeguard: CreateSafeguardSchemaSchema,
          }),
        }).describe('Create or update a safeguard for a release plan.'),
      ),
    ).or(
      type({
        feature: type('string').describe('The name of the feature that this change applies to.'),
        action: type("'deleteReleasePlanSafeguard'").describe('The name of this action.'),
        payload: type({
          planId: type('string').describe('The ID of the release plan. This ID is an ulid'),
          safeguardId: type('string').describe('The ID of the safeguard to delete.'),
        }),
      }).describe('Delete a safeguard from a release plan.'),
    ),
  ).or(
    type({
      feature: type('string').describe('The name of the feature that this change applies to.'),
      action: type("'changeFeatureEnvSafeguard'").describe('The name of this action.'),
      payload: type({ safeguard: CreateSafeguardSchemaSchema }),
    }).describe('Create or update a safeguard for a feature environment.'),
  ),
)
  .or(
    type({
      feature: type('string').describe('The name of the feature that this change applies to.'),
      action: type("'deleteFeatureEnvSafeguard'").describe('The name of this action.'),
      payload: type({ safeguardId: type('string').describe('The ID of the safeguard to delete.') }),
    }).describe('Delete a safeguard from a feature environment.'),
  )
  .describe(
    'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single feature change.',
  )

export type ChangeRequestCreateFeatureSchema = typeof ChangeRequestCreateFeatureSchemaSchema.infer

export const ChangeRequestCreateSegmentSchemaSchema = type(
  type({
    action: type("'updateSegment'").describe('The name of this action.'),
    payload: UpsertSegmentSchemaSchema,
  }),
)
  .or(
    type({
      action: type("'deleteSegment'").describe('The name of this action.'),
      payload: type({
        id: type('number.integer').describe('The ID of the segment to delete.'),
      }).describe('Required data to delete a segment.'),
    }),
  )
  .describe(
    'Data used to create a [change request](https://docs.getunleash.io/concepts/change-requests) for a single segment change.',
  )

export type ChangeRequestCreateSegmentSchema = typeof ChangeRequestCreateSegmentSchemaSchema.infer

export const ChangeRequestApprovalSchemaSchema = type({
  createdBy: type({
    'id?': type('number').describe('The ID of the user who gave this approval.'),
    'username?': type('string').describe("The approving user's username."),
    'imageUrl?': type('string.url').describe("The URL where the user's image can be found."),
  }).describe('Information about the user who gave this approval.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the approval was given.'),
  '+': 'reject',
}).describe(
  'Information about a [change request](https://docs.getunleash.io/concepts/change-requests) approval.',
)

export type ChangeRequestApprovalSchema = typeof ChangeRequestApprovalSchemaSchema.infer

export const ChangeRequestEnvironmentConfigSchemaSchema = type({
  environment: type('string').describe('The environment that this configuration applies to.'),
  type: type('string').describe(
    'The [type of the environment](https://docs.getunleash.io/concepts/environments#environment-types) listed in `environment`.',
  ),
  changeRequestEnabled: type('boolean').describe(
    '`true` if this environment has change requests enabled, otherwise `false`.',
  ),
  requiredApprovals: type('number | null').describe(
    'The number of approvals that are required for a change request to be fully approved and ready to be applied in this environment.',
  ),
  '+': 'reject',
}).describe(
  'The [change request](https://docs.getunleash.io/concepts/change-requests) configuration for a specific environment.',
)

export type ChangeRequestEnvironmentConfigSchema =
  typeof ChangeRequestEnvironmentConfigSchemaSchema.infer

export const ChangeRequestConfigSchemaSchema = type(ChangeRequestEnvironmentConfigSchemaSchema)
  .array()
  .describe(
    'A list of environment-specific [change request](https://docs.getunleash.io/concepts/change-requests) configurations.',
  )

export type ChangeRequestConfigSchema = typeof ChangeRequestConfigSchemaSchema.infer

export const ChangeRequestAddCommentSchemaSchema = type({
  text: type('string').describe('The content of the comment.'),
  '+': 'reject',
}).describe(
  'Data used to add a comment to a [change request](https://docs.getunleash.io/concepts/change-requests).',
)

export type ChangeRequestAddCommentSchema = typeof ChangeRequestAddCommentSchemaSchema.infer

export const ChangeRequestCommentSchemaSchema = type({
  'id?': type('number').describe("The comment's ID. Unique per change request."),
  text: type('string').describe('The content of the comment.'),
  createdBy: type({
    'username?': type('string | null').describe("The user's username."),
    'imageUrl?': type('string.url | null').describe("The URL where the user's image can be found."),
  }).describe('Information about the user who posted the comment'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the comment was made.'),
  '+': 'reject',
}).describe(
  'A comment belonging to a [change request](https://docs.getunleash.io/concepts/change-requests).',
)

export type ChangeRequestCommentSchema = typeof ChangeRequestCommentSchemaSchema.infer

export const UpdateChangeRequestEnvironmentConfigSchemaSchema = type({
  changeRequestsEnabled: type('boolean').describe(
    '`true` if change requests should be enabled, otherwise `false`.',
  ),
  'requiredApprovals?': type('number.integer >= 0').describe(
    'The number of approvals required before a change request can be applied in this environment.',
  ),
}).describe('Data used to update change request in an environment')

export type UpdateChangeRequestEnvironmentConfigSchema =
  typeof UpdateChangeRequestEnvironmentConfigSchemaSchema.infer

export const ChangeRequestSegmentChangeSchemaSchema = type({
  id: type('number').describe('The ID of this change.'),
  action: type('string').describe('The kind of action that the change contains information about.'),
  'conflict?': type('string').describe(
    'A description of the conflict caused by this change. Only present if there are any conflicts.',
  ),
  payload: type(type(type(type('string').or('boolean')).or(type({}))).or('number'))
    .or(SetStrategySortOrderSchemaSchema)
    .describe('The data required to perform this action.'),
  'createdBy?': type({
    'username?': type('string | null').describe("The user's username."),
    'imageUrl?': type('string.url | null').describe("The URL where the user's image can be found."),
  }).describe('The user who created this change.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this change was suggested'),
  'scheduleConflicts?': type({
    changeRequests: type(
      type({
        id: type('number').describe('The ID of the change request.'),
        'title?': type('string').describe(
          'The title of the change request, if any. Only present if there is a title.',
        ),
      }),
    )
      .array()
      .describe(
        'The list of scheduled change requests that would cause conflict with this change.',
      ),
  }).describe(
    'Information about scheduled change requests that would casue conflicts with this change if applied.',
  ),
  name: type('string').describe('The current name of the segment'),
  '+': 'reject',
}).describe(
  'A change request segment change, containing info about the type of segment change and the specific changes.',
)

export type ChangeRequestSegmentChangeSchema = typeof ChangeRequestSegmentChangeSchemaSchema.infer

export const ChangeRequestSetApproversSchemaSchema = type({
  reviewers: type(type('number').describe('The ids of users to request approval from.'))
    .array()
    .describe(
      'An array of user ids to request approval from. This will replace the current approvers.',
    ),
}).describe(
  "Data used to update a [change request](https://docs.getunleash.io/concepts/change-requests)'s requested approvers.",
)

export type ChangeRequestSetApproversSchema = typeof ChangeRequestSetApproversSchemaSchema.infer

export const ChangeRequestScheduleSchemaSchema = type(
  type(
    type({
      scheduledAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When this change request will be applied.'),
      status: type("'pending'").describe('The status of the schedule.'),
      '+': 'reject',
    }).describe('A pending schedule for a change request.'),
  ).or(
    type({
      scheduledAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When Unleash last attempted to apply this change request.'),
      status: type("'failed'").describe('The status of the schedule.'),
      reason: type('string').describe('The reason the scheduled failed to apply.'),
      'failureReason?': type('string | null').describe(
        'The reason the scheduled failed to apply. Deprecated in favor of the `reason` property.',
      ),
      '+': 'reject',
    }).describe('A failed schedule for a change request.'),
  ),
)
  .or(
    type({
      scheduledAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'When Unleash would have attempted to apply this change request if the schedule was not suspended.',
      ),
      status: type("'suspended'").describe('The status of the schedule.'),
      reason: type('string').describe('Why the schedule was suspended.'),
      '+': 'reject',
    }).describe('A suspended schedule for a change request.'),
  )
  .describe(
    "A schedule for a change request's application. The schedule can either be pending, failed, or suspended. The schedule will always contain the state of the schedule and the last scheduled time, but other data varies between the different states.",
  )

export type ChangeRequestScheduleSchema = typeof ChangeRequestScheduleSchemaSchema.infer

export const ChangeRequestSchemaSchema = type(
  type({
    id: type('number').describe("This change requests's ID."),
    'title?': type('string').describe("A title describing the change request's content."),
    environment: type('string').describe('The environment in which the changes should be applied.'),
    minApprovals: type('number').describe(
      'The minimum number of approvals required before this change request can be applied.',
    ),
    project: type('string').describe('The project this change request belongs to.'),
    features: type(ChangeRequestFeatureSchemaSchema)
      .array()
      .describe('The list of features and their changes that relate to this change request.'),
    segments: type(ChangeRequestSegmentChangeSchemaSchema)
      .array()
      .describe('The list of segments and their changes that relate to this change request.'),
    'approvals?': type(ChangeRequestApprovalSchemaSchema)
      .array()
      .describe('A list of approvals that this change request has received.'),
    'rejections?': type(ChangeRequestApprovalSchemaSchema)
      .array()
      .describe('A list of rejections that this change request has received. '),
    'comments?': type(ChangeRequestCommentSchemaSchema)
      .array()
      .describe('All comments that have been made on this change request.'),
    createdBy: type({
      'username?': 'string | null',
      'imageUrl?': type('string.url | null').describe("The URL of the user's profile image."),
    }).describe('The user who created this change request.'),
    createdAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When this change request was created.'),
    stateTimestamps: type({
      '[string]': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }).describe(
      'A mapping of each state this change request has entered to the most recent time when it entered that state. If a change request has entered the same state multiple times, only the most recent timestamp will be included.',
    ),
    state: type(
      "'Draft' | 'In review' | 'Approved' | 'Applied' | 'Cancelled' | 'Rejected'",
    ).describe('The current state of the change request.'),
    '+': 'reject',
  }),
)
  .or(
    type({
      id: type('number').describe("This change requests's ID."),
      'title?': type('string').describe("A title describing the change request's content."),
      environment: type('string').describe(
        'The environment in which the changes should be applied.',
      ),
      minApprovals: type('number').describe(
        'The minimum number of approvals required before this change request can be applied.',
      ),
      project: type('string').describe('The project this change request belongs to.'),
      features: type(ChangeRequestFeatureSchemaSchema)
        .array()
        .describe('The list of features and their changes that relate to this change request.'),
      segments: type(ChangeRequestSegmentChangeSchemaSchema)
        .array()
        .describe('The list of segments and their changes that relate to this change request.'),
      'approvals?': type(ChangeRequestApprovalSchemaSchema)
        .array()
        .describe('A list of approvals that this change request has received.'),
      'rejections?': type(ChangeRequestApprovalSchemaSchema)
        .array()
        .describe('A list of rejections that this change request has received. '),
      'comments?': type(ChangeRequestCommentSchemaSchema)
        .array()
        .describe('All comments that have been made on this change request.'),
      createdBy: type({
        'username?': 'string | null',
        'imageUrl?': type('string.url | null').describe("The URL of the user's profile image."),
      }).describe('The user who created this change request.'),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When this change request was created.'),
      stateTimestamps: type({
        '[string]': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }).describe(
        'A mapping of each state this change request has entered to the most recent time when it entered that state. If a change request has entered the same state multiple times, only the most recent timestamp will be included.',
      ),
      state: type("'Scheduled'").describe('The current state of the change request.'),
      schedule: ChangeRequestScheduleSchemaSchema,
      '+': 'reject',
    }),
  )
  .describe('A [change request](https://docs.getunleash.io/concepts/change-requests)')

export type ChangeRequestSchema = typeof ChangeRequestSchemaSchema.infer

export const ChangeRequestSearchItemSchemaSchema = type(
  type({
    id: type('number').describe('Unique identifier for the change request.'),
    'title?': type('string').describe(
      'Title of the change request. Only present if a custom title is set for this change request.',
    ),
    environment: type('string').describe('Environment where the change request applies.'),
    project: type('string').describe('Project ID where the change request belongs.'),
    createdBy: type({
      id: type('number').describe('Unique identifier of the user.'),
      'username?': type('string').describe('Username of the user.'),
      'imageUrl?': type('string.url').describe('Avatar image URL for the user.'),
      '+': 'reject',
    }).describe('User who created the change request.'),
    createdAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Date and time when the change request was created.'),
    features: type('string[]').describe('List of feature names affected by this change request.'),
    segments: type('string[]').describe('List of segment names affected by this change request.'),
    state: type(
      "'Draft' | 'Approved' | 'In review' | 'Applied' | 'Rejected' | 'Cancelled'",
    ).describe('The current state of the change request.'),
    '+': 'reject',
  }),
)
  .or(
    type({
      id: type('number').describe('Unique identifier for the change request.'),
      'title?': type('string').describe(
        'Title of the change request. Only present if a custom title is set for this change request.',
      ),
      environment: type('string').describe('Environment where the change request applies.'),
      project: type('string').describe('Project ID where the change request belongs.'),
      createdBy: type({
        id: type('number').describe('Unique identifier of the user.'),
        'username?': type('string').describe('Username of the user.'),
        'imageUrl?': type('string.url').describe('Avatar image URL for the user.'),
        '+': 'reject',
      }).describe('User who created the change request.'),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Date and time when the change request was created.'),
      features: type('string[]').describe('List of feature names affected by this change request.'),
      segments: type('string[]').describe('List of segment names affected by this change request.'),
      state: type("'Scheduled'").describe('The current state of the change request.'),
      schedule: ChangeRequestScheduleSchemaSchema,
      '+': 'reject',
    }),
  )
  .describe('A single change request item in search results.')

export type ChangeRequestSearchItemSchema = typeof ChangeRequestSearchItemSchemaSchema.infer

export const ChangeRequestSearchResponseSchemaSchema = type({
  changeRequests: type(ChangeRequestSearchItemSchemaSchema)
    .array()
    .describe('List of change requests matching the search criteria.'),
  total: type('number').describe('Total number of change requests matching the search criteria.'),
  '+': 'reject',
}).describe('Response containing a list of change requests and total count.')

export type ChangeRequestSearchResponseSchema = typeof ChangeRequestSearchResponseSchemaSchema.infer

export const ChangeRequestsCountSchemaSchema = type({
  total: type('number').describe('The number of total change requests in this project'),
  applied: type('number').describe('The number of applied change requests'),
  rejected: type('number').describe('The number of rejected change requests'),
  reviewRequired: type('number').describe('The number of change requests awaiting the review'),
  approved: type('number').describe('The number of approved change requests'),
  scheduled: type('number').describe('The number of scheduled change requests'),
  '+': 'reject',
}).describe(
  'Count of change requests in different stages of the [process](https://docs.getunleash.io/concepts/change-requests#change-request-flow).',
)

export type ChangeRequestsCountSchema = typeof ChangeRequestsCountSchemaSchema.infer

export const ChangeRequestsSchemaSchema = type(
  type(
    type({
      id: type('number').describe("This change requests's ID."),
      'title?': type('string').describe("A title describing the change request's content."),
      environment: type('string').describe(
        'The environment in which the changes should be applied.',
      ),
      'minApprovals?': type('number').describe(
        'The minimum number of approvals required before this change request can be applied.',
      ),
      project: type('string').describe('The project this change request belongs to.'),
      features: type(ChangeRequestFeatureSchemaSchema)
        .array()
        .describe('The list of features and their changes that relate to this change request.'),
      segments: type(ChangeRequestSegmentChangeSchemaSchema)
        .array()
        .describe('The list of segments and their changes that relate to this change request.'),
      'approvals?': type(ChangeRequestApprovalSchemaSchema)
        .array()
        .describe('A list of approvals that this change request has received.'),
      'rejections?': type(ChangeRequestApprovalSchemaSchema)
        .array()
        .describe('A list of rejections that this change request has received. '),
      'comments?': type(ChangeRequestCommentSchemaSchema)
        .array()
        .describe('All comments that have been made on this change request.'),
      createdBy: type({
        'username?': 'string | null',
        'imageUrl?': type('string.url | null').describe("The URL of the user's profile image."),
      }).describe('The user who created this change request.'),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When this change request was created.'),
      state: type(
        "'Draft' | 'In review' | 'Approved' | 'Applied' | 'Cancelled' | 'Rejected'",
      ).describe('The current state of the change request.'),
      '+': 'reject',
    }),
  )
    .or(
      type({
        id: type('number').describe("This change requests's ID."),
        'title?': type('string').describe("A title describing the change request's content."),
        environment: type('string').describe(
          'The environment in which the changes should be applied.',
        ),
        'minApprovals?': type('number').describe(
          'The minimum number of approvals required before this change request can be applied.',
        ),
        project: type('string').describe('The project this change request belongs to.'),
        features: type(ChangeRequestFeatureSchemaSchema)
          .array()
          .describe('The list of features and their changes that relate to this change request.'),
        segments: type(ChangeRequestSegmentChangeSchemaSchema)
          .array()
          .describe('The list of segments and their changes that relate to this change request.'),
        'approvals?': type(ChangeRequestApprovalSchemaSchema)
          .array()
          .describe('A list of approvals that this change request has received.'),
        'rejections?': type(ChangeRequestApprovalSchemaSchema)
          .array()
          .describe('A list of rejections that this change request has received. '),
        'comments?': type(ChangeRequestCommentSchemaSchema)
          .array()
          .describe('All comments that have been made on this change request.'),
        createdBy: type({
          'username?': 'string | null',
          'imageUrl?': type('string.url | null').describe("The URL of the user's profile image."),
        }).describe('The user who created this change request.'),
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When this change request was created.'),
        state: type("'Scheduled'").describe('The current state of the change request.'),
        schedule: ChangeRequestScheduleSchemaSchema,
        '+': 'reject',
      }),
    )
    .describe('A simplified change request overview'),
)
  .array()
  .describe('A list of change requests')

export type ChangeRequestsSchema = typeof ChangeRequestsSchemaSchema.infer

export const ChangeRequestUpdateTitleSchemaSchema = type({
  title: type('string').describe('The new title to use for this change request.'),
}).describe(
  "Data used to update a [change request](https://docs.getunleash.io/concepts/change-requests)'s title.",
)

export type ChangeRequestUpdateTitleSchema = typeof ChangeRequestUpdateTitleSchemaSchema.infer

export const ScheduledChangeRequestViewModelSchemaSchema = type({
  id: type('number').describe('The change request id'),
  environment: type('string').describe('The environment of the change request'),
  'title?': type('string').describe('The change request title'),
  '+': 'reject',
}).describe('A change request view model, used in the UI to identify change requests in conflict')

export type ScheduledChangeRequestViewModelSchema =
  typeof ScheduledChangeRequestViewModelSchemaSchema.infer

export const ChangeRequestScheduledQueryParamsSchemaSchema = type({
  'feature?': type('string[] | string').describe('The name of one or more feature flags.'),
  'strategyId?': type('string[] | string').describe('One or more strategy IDs.'),
  'variantForFlag?': type('string[] | string').describe(
    "One or more features whose variants have been changed in a scheduled change request. This applies to flag-level variants. For changes to strategy variants, use the `strategyId` query parameter with the relevant strategy's ID.",
  ),
}).describe(
  'Query parameters used to modify the list of scheduled change requests returned. For each parameter you add, the list will add any scheduled change requests matching that parameter.',
)

export type ChangeRequestScheduledQueryParamsSchema =
  typeof ChangeRequestScheduledQueryParamsSchemaSchema.infer

export const ChangeRequestScheduledResultSchemaSchema = type(
  ScheduledChangeRequestViewModelSchemaSchema,
)
  .array()
  .describe('A list of scheduled change request view models')

export type ChangeRequestScheduledResultSchema =
  typeof ChangeRequestScheduledResultSchemaSchema.infer

export const UpdateEnvironmentSchemaSchema = type({
  'type?': type('string').describe(
    'Updates the type of environment (i.e. development or production).',
  ),
  'sortOrder?': type('number.integer').describe('Changes the sort order of this environment.'),
  'requiredApprovals?': type('number.integer >= 1 | null').describe(
    'Experimental field. The number of approvals required before a change request can be applied in this environment.',
  ),
}).describe(
  'Data used to update an [environment](https://docs.getunleash.io/concepts/environments).',
)

export type UpdateEnvironmentSchema = typeof UpdateEnvironmentSchemaSchema.infer

export const UpdateProjectSchemaSchema = type({
  name: type('string')
    .and(/^(?!\s*$).+/)
    .describe(
      'The new name of the project. The name must contain at least one non-whitespace character.',
    ),
  'description?': type('string').describe('A new description for the project'),
  'mode?': type("'open' | 'protected' | 'private'").describe(
    'A mode of the project affecting what actions are possible in this project',
  ),
  'defaultStickiness?': type('string').describe(
    'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
  ),
}).describe('Data used to update a [project](https://docs.getunleash.io/concepts/projects)')

export type UpdateProjectSchema = typeof UpdateProjectSchemaSchema.infer

export const UpdateProjectEnterpriseSettingsSchemaSchema = type({
  'mode?': type("'open' | 'protected' | 'private'").describe(
    'A mode of the project affecting what actions are possible in this project',
  ),
  'featureNaming?': CreateFeatureNamingPatternSchemaSchema,
  'linkTemplates?': type(ProjectLinkTemplateSchemaSchema)
    .array()
    .describe('A list of link templates that can be automatically added to new feature flags.'),
}).describe(
  'Data used to update a [project](https://docs.getunleash.io/concepts/projects) settings',
)

export type UpdateProjectEnterpriseSettingsSchema =
  typeof UpdateProjectEnterpriseSettingsSchemaSchema.infer

export const ValidateProjectSchemaSchema = type({
  id: type('string').describe('The project ID to validate'),
}).describe('Data used to validate a project ID')

export type ValidateProjectSchema = typeof ValidateProjectSchemaSchema.infer

export const ProjectSettingsSchemaSchema = type({
  defaultStickiness: type("'default' | 'sessionId' | 'userId' | 'random' | null").describe(
    'The [default stickiness for this project](https://docs.getunleash.io/concepts/stickiness#project-default-stickiness)',
  ),
  mode: type("'open' | 'protected' | null").describe(
    "The project's [collaboration mode](https://docs.getunleash.io/concepts/project-collaboration-mode).",
  ),
  '+': 'reject',
}).describe('Project settings for a given project')

export type ProjectSettingsSchema = typeof ProjectSettingsSchemaSchema.infer

export const ChangeRequestStateSchemaSchema = type(
  type({
    state: type(
      "'Draft' | 'In review' | 'Approved' | 'Applied' | 'Cancelled' | 'Rejected'",
    ).describe('The new desired state for the change request'),
    'comment?': type('string').describe(
      'Any comments accompanying the state changed. Used when sending a draft to review.',
    ),
  }),
)
  .or(
    type({
      state: type("'Scheduled'").describe('The new desired state for the change request'),
      scheduledAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which the change request should be applied.'),
      'comment?': type('string').describe(
        'Any comments accompanying the state changed. Used when sending a draft to review.',
      ),
    }),
  )
  .describe(
    'Data used to update the state of a [change request](https://docs.getunleash.io/concepts/change-requests).',
  )

export type ChangeRequestStateSchema = typeof ChangeRequestStateSchemaSchema.infer

export const ServiceAccountSchemaSchema = type({
  id: type('number').describe('The service account id'),
  'isAPI?': type('boolean').describe(
    'Deprecated: for internal use only, should not be exposed through the API',
  ),
  'name?': type('string').describe('The name of the service account'),
  'email?': type('string').describe(
    "Deprecated: service accounts don't have emails associated with them",
  ),
  'username?': type('string').describe('The service account username'),
  'imageUrl?': type('string').describe('The service account image url'),
  'inviteLink?': type('string').describe(
    'Deprecated: service accounts cannot be invited via an invitation link',
  ),
  'loginAttempts?': type('number').describe(
    'Deprecated: service accounts cannot log in to Unleash',
  ),
  'emailSent?': type('boolean').describe('Deprecated: internal use only'),
  'rootRole?': type('number.integer').describe(
    'The root role id associated with the service account',
  ),
  'seenAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      "Deprecated. This property is always `null`. To find out when a service account was last seen, check its `tokens` list and refer to each token's `lastSeen` property instead.",
    ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The service account creation date'),
  'tokens?': type(PatSchemaSchema)
    .array()
    .describe('The list of tokens associated with the service account'),
  '+': 'reject',
}).describe(
  'Represents a [service account](https://docs.getunleash.io/concepts/service-accounts). Service accounts are used to let systems interact with the Unleash API.',
)

export type ServiceAccountSchema = typeof ServiceAccountSchemaSchema.infer

export const ServiceAccountsSchemaSchema = type({
  serviceAccounts: type(ServiceAccountSchemaSchema).array().describe('A list of service accounts'),
  'rootRoles?': type(RoleSchemaSchema)
    .array()
    .describe(
      'A list of root roles that are referenced from service account objects in the `serviceAccounts` list',
    ),
  '+': 'reject',
}).describe(
  'Represents a list of service accounts, and includes a list of root roles they reference',
)

export type ServiceAccountsSchema = typeof ServiceAccountsSchemaSchema.infer

export const CreateServiceAccountSchemaSchema = type({
  username: type('string').describe('The username of the service account'),
  name: type('string').describe('The name of the service account'),
  rootRole: type('number.integer').describe('The id of the root role for the service account'),
}).describe('Describes the properties required to create a new service account')

export type CreateServiceAccountSchema = typeof CreateServiceAccountSchemaSchema.infer

export const UpdateServiceAccountSchemaSchema = type({
  'name?': type('string').describe('The name of the service account'),
  'rootRole?': type('number.integer').describe('The id of the root role for the service account'),
  '+': 'delete',
}).describe('Describes the properties required to update a service account')

export type UpdateServiceAccountSchema = typeof UpdateServiceAccountSchemaSchema.infer

export const NotificationsSchemaSchema = type(
  type({
    id: type('number').describe('The id of this notification'),
    message: type('string').describe('The actual notification message'),
    link: type('string').describe(
      'The link to change request or feature flag the notification refers to',
    ),
    notificationType: type("'change-request' | 'toggle'").describe(
      'The type of the notification used e.g. for the graphical hints',
    ),
    createdBy: type({
      'username?': type('string | null').describe(
        'The name of the user who triggered the notification',
      ),
      'imageUrl?': type('string | null').describe(
        'The avatar url of the user who triggered the notification',
      ),
      '+': 'reject',
    }),
    createdAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time when the notification was created'),
    readAt: type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    )
      .or('null')
      .describe(
        'The date and time when the notification was read or marked as read, otherwise `null`',
      ),
    '+': 'reject',
  }),
)
  .array()
  .describe('A list of [notifications](https://docs.getunleash.io/api/get-notifications)')

export type NotificationsSchema = typeof NotificationsSchemaSchema.infer

export const MarkNotificationsAsReadSchemaSchema = type({
  notifications: type(type('number.integer >= 0').describe('A notification ID'))
    .array()
    .describe('A list of IDs belonging to the notifications you want to mark as read.'),
}).describe('Data used to mark notifications as being read')

export type MarkNotificationsAsReadSchema = typeof MarkNotificationsAsReadSchemaSchema.infer

export const LoginEventSchemaSchema = type({
  id: type('number.integer >= 1').describe(
    "The event's ID. Event IDs are incrementing integers. In other words, a more recent event will always have a higher ID than an older event.",
  ),
  'username?': type('string').describe(
    'The username of the user that attempted to log in. Will return "Incorrectly configured provider" when attempting to log in using a misconfigured provider.',
  ),
  'auth_type?': type('string').describe('The authentication type used to log in.'),
  'type?': type("'login' | 'logout'").describe(
    'The type of event. `login` for sign-in attempts and `logout` for sign-outs.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time of when the login was attempted.'),
  'successful?': type('boolean').describe('Whether the login was successful or not.'),
  'ip?': type('string | null').describe('The IP address of the client that attempted to log in.'),
  'user_agent?': type('string | null').describe(
    'The raw `User-Agent` header sent by the client, up to 512 chars. Opt-in; absent when not enabled or for clients that send no `User-Agent`.',
  ),
  'failure_reason?': type('string | null').describe(
    'The reason for the login failure. This property is only present if the login was unsuccessful.',
  ),
  '+': 'reject',
}).describe('A model representing a single login event.')

export type LoginEventSchema = typeof LoginEventSchemaSchema.infer

export const LoginHistorySchemaSchema = type({
  events: type(LoginEventSchemaSchema).array().describe('A list of login events'),
  '+': 'reject',
}).describe('A response model with a list of login events.')

export type LoginHistorySchema = typeof LoginHistorySchemaSchema.infer

export const UserSessionSchemaSchema = type({
  id: type('string').describe(
    'An opaque, non-reversible identifier for the session. Use this value to revoke the session; the underlying session id is never exposed.',
  ),
  'userId?': type('number.integer | null').describe('The id of the user the session belongs to.'),
  'username?': type('string | null').describe('The username or email of the user.'),
  'email?': type('string | null').describe('The email of the user, if known.'),
  'ip?': type('string | null').describe(
    'The IP address the session was first seen from. May be null for sessions created before IP capture was enabled.',
  ),
  'browser?': type('string | null').describe(
    'The browser the session was started from, derived from the User-Agent. May be null when unknown or not captured.',
  ),
  'deviceType?': type("'desktop' | 'mobile' | 'tablet' | null").describe(
    'The high-level device type the session was started from, derived from the User-Agent. May be null when unknown or not captured.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the session was created.'),
  'expiredAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the session expires, if known.'),
  'current?': type('boolean').describe(
    'Whether this is the session of the user making the request. Revoking it will log the caller out.',
  ),
  '+': 'reject',
}).describe('A model representing a single active user session.')

export type UserSessionSchema = typeof UserSessionSchemaSchema.infer

export const UserSessionsSchemaSchema = type({
  sessions: type(UserSessionSchemaSchema).array().describe('A list of active user sessions'),
  '+': 'reject',
}).describe('A response model with a list of active user sessions.')

export type UserSessionsSchema = typeof UserSessionsSchemaSchema.infer

export const UserAccessSchemaSchema = type({
  userId: type('number.integer').describe('The identifier for the user'),
  'createdAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the user was created'),
  'userName?': type('string | null').describe('The name of the user'),
  'lastSeen?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The last time the user logged in'),
  accessibleProjects: type('string[]').describe(
    'A list of project ids that this user has access to',
  ),
  groups: type('string[]').describe('A list of group names that this user is a member of'),
  rootRole: type('string').describe('The name of the root role that this user has'),
  userEmail: type('string').describe('The email address of the user'),
  '+': 'reject',
}).describe('Describes a single set of access for a user')

export type UserAccessSchema = typeof UserAccessSchemaSchema.infer

export const AccessOverviewSchemaSchema = type({
  'overview?': type(UserAccessSchemaSchema).array().describe('A list of user access details'),
}).describe('Data containing an overview of all the projects and groups users have access to')

export type AccessOverviewSchema = typeof AccessOverviewSchemaSchema.infer

export const CreateBannerSchemaSchema = type({
  message: type('string').describe('The message to display to all users. Supports markdown.'),
  'enabled?': type('boolean').describe(
    'Whether the banner should be displayed currently. If not specified, defaults to true.',
  ),
  'variant?': type('string').describe(
    'The variant of the banner. One of "info", "warning", "error", or "success". If not specified, defaults to "info".',
  ),
  'sticky?': type('boolean').describe(
    'Whether the banner should be sticky on the screen. If not specified, defaults to `false`.',
  ),
  'icon?': type('string | null').describe(
    'The icon to display on the banner. Can be one of https://fonts.google.com/icons. If not specified, this will be the default icon for the variant. If "none", no icon will be displayed.',
  ),
  'link?': type('string | null').describe(
    'The link to display on the banner. Can either be an absolute or a relative link (e.g. absolute: "https://example.com" or relative: "/admin/service-accounts"). If "dialog", will display a dialog when clicked. If not specified, no link will be displayed.',
  ),
  'linkText?': type('string | null').describe(
    'The text to display on the link. If not specified, will be displayed as "More info".',
  ),
  'dialogTitle?': type('string | null').describe(
    'The title to display on the dialog. If not specified, this will be the same as `linkText`.',
  ),
  'dialog?': type('string | null').describe(
    'The markdown to display on the dialog. If not specified, no dialog will be displayed.',
  ),
  '+': 'reject',
}).describe('Describes the properties required to create or update a banner.')

export type CreateBannerSchema = typeof CreateBannerSchemaSchema.infer

export const BannerSchemaSchema = type({
  id: type('number.integer >= 1').describe(
    "The banner's ID. Banner IDs are incrementing integers. In other words, a more recently created banner will always have a higher ID than an older one.",
  ),
  message: type('string').describe('The message to display to all users. Supports markdown.'),
  'enabled?': type('boolean').describe(
    'Whether the banner should be displayed currently. If not specified, defaults to true.',
  ),
  'variant?': type('string').describe(
    'The variant of the banner. One of "info", "warning", "error", or "success". If not specified, defaults to "info".',
  ),
  'sticky?': type('boolean').describe(
    'Whether the banner should be sticky on the screen. If not specified, defaults to `false`.',
  ),
  'icon?': type('string | null').describe(
    'The icon to display on the banner. Can be one of https://fonts.google.com/icons. If not specified, this will be the default icon for the variant. If "none", no icon will be displayed.',
  ),
  'link?': type('string | null').describe(
    'The link to display on the banner. Can either be an absolute or a relative link (e.g. absolute: "https://example.com" or relative: "/admin/service-accounts"). If "dialog", will display a dialog when clicked. If not specified, no link will be displayed.',
  ),
  'linkText?': type('string | null').describe(
    'The text to display on the link. If not specified, will be displayed as "More info".',
  ),
  'dialogTitle?': type('string | null').describe(
    'The title to display on the dialog. If not specified, this will be the same as `linkText`.',
  ),
  'dialog?': type('string | null').describe(
    'The markdown to display on the dialog. If not specified, no dialog will be displayed.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time of when the banner was created.'),
  '+': 'reject',
}).describe('An object describing a banner to be displayed to all users.')

export type BannerSchema = typeof BannerSchemaSchema.infer

export const BannersSchemaSchema = type({
  banners: type(BannerSchemaSchema).array().describe('A list of banners.'),
  '+': 'reject',
}).describe('A response model with a list of banners.')

export type BannersSchema = typeof BannersSchemaSchema.infer

export const CreateSignalEndpointSchemaSchema = type({
  'enabled?': type('boolean').describe(
    'Whether the signal endpoint is currently enabled. If not specified, defaults to true.',
  ),
  name: type('string').describe('The signal endpoint name. Must be URL-safe.'),
  'description?': type('string | null').describe(
    'A more detailed description of the signal endpoint and its intended use.',
  ),
}).describe('Describes the properties required to create or update a signal endpoint.')

export type CreateSignalEndpointSchema = typeof CreateSignalEndpointSchemaSchema.infer

export const SignalEndpointTokenSchemaSchema = type({
  id: type('number.integer >= 1').describe(
    "The signal endpoint token's ID. Signal endpoint token IDs are incrementing integers. In other words, a more recently created signal endpoint token will always have a higher ID than an older one.",
  ),
  'token?': type('string').describe(
    'The token used for authentication. It is automatically generated by Unleash when the token is created and that is the only time this property is returned.',
  ),
  name: type('string').describe('The signal endpoint token name.'),
  signalEndpointId: type('number.integer').describe(
    'The signal endpoint ID that this token belongs to.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time of when the signal endpoint token was created.'),
  createdByUserId: type('number.integer').describe(
    'The ID of the user that created this signal endpoint token.',
  ),
  '+': 'reject',
}).describe('An object describing a signal endpoint token.')

export type SignalEndpointTokenSchema = typeof SignalEndpointTokenSchemaSchema.infer

export const SignalEndpointSchemaSchema = type({
  id: type('number.integer >= 1').describe(
    "The signal endpoint's ID. Signal endpoint IDs are incrementing integers. In other words, a more recently created signal endpoint will always have a higher ID than an older one.",
  ),
  enabled: type('boolean').describe(
    'Whether the signal endpoint is currently enabled. If not specified, defaults to true.',
  ),
  name: type('string').describe('The signal endpoint name. Must be URL-safe.'),
  'description?': type('string | null').describe(
    'A more detailed description of the signal endpoint and its intended use.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time of when the signal endpoint was created.'),
  createdByUserId: type('number.integer').describe(
    'The ID of the user that created this signal endpoint.',
  ),
  'url?': type('string').describe(
    'The full URL that should be used to call the signal endpoint. This property is only returned for newly created or updated signal endpoints.',
  ),
  'tokens?': type(SignalEndpointTokenSchemaSchema)
    .array()
    .describe('The list of tokens associated with the signal endpoint.'),
  '+': 'reject',
}).describe('An object describing a signal endpoint.')

export type SignalEndpointSchema = typeof SignalEndpointSchemaSchema.infer

export const SignalEndpointsSchemaSchema = type({
  signalEndpoints: type(SignalEndpointSchemaSchema).array().describe('A list of signal endpoints.'),
  '+': 'reject',
}).describe('A response model with a list of signal endpoints.')

export type SignalEndpointsSchema = typeof SignalEndpointsSchemaSchema.infer

export const CreateSignalEndpointTokenSchemaSchema = type({
  name: type('string').describe('The signal endpoint token name.'),
}).describe('Describes the properties required to create or update a signal endpoint token.')

export type CreateSignalEndpointTokenSchema = typeof CreateSignalEndpointTokenSchemaSchema.infer

export const SignalEndpointTokensSchemaSchema = type({
  signalEndpointTokens: type(SignalEndpointTokenSchemaSchema)
    .array()
    .describe('A list of signal endpoint tokens.'),
  '+': 'reject',
}).describe('A response model with a list of signal endpoint tokens.')

export type SignalEndpointTokensSchema = typeof SignalEndpointTokensSchemaSchema.infer

export const FeedbackSchemaSchema = type({
  id: type('number').describe('The unique identifier of the feedback.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the feedback was provided.'),
  category: type('string').describe('The category of the feedback.'),
  userType: type('string | null').describe('The type of user providing the feedback.'),
  difficultyScore: type('number | null').describe(
    'A score indicating the difficulty experienced by the user.',
  ),
  positive: type('string | null').describe('This field is for users to mention what they liked.'),
  areasForImprovement: type('string | null').describe(
    'Details aspects of the service or product that could benefit from enhancements or modifications. Aids in pinpointing areas needing attention for improvement.',
  ),
  '+': 'reject',
}).describe('Schema representing feedback information.')

export type FeedbackSchema = typeof FeedbackSchemaSchema.infer

export const FeedbackListSchemaSchema = type(FeedbackSchemaSchema)
  .array()
  .describe('A list of feedback items.')

export type FeedbackListSchema = typeof FeedbackListSchemaSchema.infer

export const ProvideFeedbackSchemaSchema = type({
  category: type('string').describe('The category of the feedback.'),
  'userType?': type('string | null').describe('The type of user providing the feedback.'),
  'difficultyScore?': type('number | null').describe(
    'A score indicating the difficulty experienced by the user.',
  ),
  'positive?': type('string | null').describe(
    'This field is for users to mention what they liked.',
  ),
  'areasForImprovement?': type('string | null').describe(
    'Details aspects of the service or product that could benefit from enhancements or modifications. Aids in pinpointing areas needing attention for improvement.',
  ),
  '+': 'reject',
}).describe('Schema representing the creation of feedback information.')

export type ProvideFeedbackSchema = typeof ProvideFeedbackSchemaSchema.infer

export const LicenseUpdateSchemaSchema = type({
  token: type('string').describe('The actual license token.'),
  '+': 'reject',
}).describe('A model representing a set license token.')

export type LicenseUpdateSchema = typeof LicenseUpdateSchemaSchema.infer

export const LicenseReadSchemaSchema = type({
  'token?': type('string').describe('The actual license token.'),
  isValid: type('boolean').describe('Whether the license is valid or not.'),
  'customer?': type('string').describe(
    'Name of the customer that owns the license. This is the name of the company that purchased the license.',
  ),
  'type?': type('string').describe('Type of license.'),
  'instanceName?': type('string').describe(
    'Name of the Unleash instance where this license is valid.',
  ),
  'instanceId?': type('string').describe(
    'Identifier of the Unleash instance where this license is valid.',
  ),
  'plan?': type('string').describe('Name of plan that the license is for.'),
  'resources?': type({
    'seats?': type('number').describe('Number of seats in the license.'),
    'releaseTemplates?': type('number').describe('Number of release templates in the license.'),
    'edgeInstances?': type('number').describe('Number of Edge instances in the license.'),
    'readOnlyUsers?': type('number').describe('Number of read-only users in the license.'),
    '+': 'reject',
  }).describe('The resources available in the license.'),
  'expireAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date when the license expires.'),
  'issuedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date when the license was issued.'),
  '+': 'reject',
}).describe('A model representing a license response.')

export type LicenseReadSchema = typeof LicenseReadSchemaSchema.infer

export const LicenseCheckSchemaSchema = type({
  isValid: type('boolean').describe(
    'Whether or not the current Unleash license is considered valid',
  ),
  'message?': type('string').describe(
    'Message describing the current state of the Unleash license',
  ),
  'messageType?': type("'info' | 'warning' | 'error'").describe(
    'Type of messages, whether it is an informative or a warning',
  ),
  '+': 'reject',
}).describe('A model representing a license check response.')

export type LicenseCheckSchema = typeof LicenseCheckSchemaSchema.infer

export const EdgeLicenseStateSchemaSchema = type({
  edgeLicenseState: type("'Valid' | 'Invalid' | 'Expired'").describe(
    'State of the current Enterprise Edge license',
  ),
  '+': 'reject',
}).describe('A model representing the Edge license state response.')

export type EdgeLicenseStateSchema = typeof EdgeLicenseStateSchemaSchema.infer

export const GithubRepositoriesSchemaSchema = type({
  repositories: type('string[]').describe(
    'Names of the repositories the GitHub App installation can access.',
  ),
  '+': 'reject',
}).describe('The GitHub repositories the GitHub integration can access.')

export type GithubRepositoriesSchema = typeof GithubRepositoriesSchemaSchema.infer

export const LicensedUserSchemaSchema = type({
  date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date associated with the licensed users count.'),
  count: type('number.integer >= 0').describe('The count of licensed users on the given date.'),
  '+': 'reject',
}).describe('A schema representing a single licensed user data point.')

export type LicensedUserSchema = typeof LicensedUserSchemaSchema.infer

export const LicensedUsersSchemaSchema = type({
  seatCount: type('number.integer >= 0').describe(
    'The total number of licensed seats currently available for this Unleash instance.',
  ),
  licensedUsers: type({
    history: type(LicensedUserSchemaSchema)
      .array()
      .describe('A monthly history of licensed user counts.'),
    current: type('number.integer >= 0').describe('The current number of licenses in use.'),
  }).describe('An object containing historical and current licensed user data.'),
  '+': 'reject',
}).describe('A response model representing user license data.')

export type LicensedUsersSchema = typeof LicensedUsersSchemaSchema.infer

export const SignalSchemaSchema = type({
  id: type('number.integer >= 1').describe(
    "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
  ),
  'payload?': type({}).describe('The payload of the signal.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time of when the signal was created.'),
  source: type("'signal-endpoint'").describe(
    'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
  ),
  sourceId: type('number.integer').describe(
    'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
  ),
  'createdBySourceTokenId?': type('number.integer | null').describe(
    'The ID of the source token that created this signal. Only present if the signal was created by a signal endpoint.',
  ),
  '+': 'reject',
}).describe('An object describing a signal.')

export type SignalSchema = typeof SignalSchemaSchema.infer

export const SignalsSchemaSchema = type({
  signals: type(SignalSchemaSchema).array().describe('A list of signals.'),
  '+': 'reject',
}).describe('A response model with a list of signals.')

export type SignalsSchema = typeof SignalsSchemaSchema.infer

export const CreateActionSchemaSchema = type({
  action: type('string').describe('The name of the action to execute'),
  sortOrder: type('number.integer >= 1').describe(
    'The order in which the action should be executed',
  ),
  'executionParams?': type('unknown').describe('A map of parameters to pass to the action'),
  '+': 'reject',
}).describe('Represents a single action')

export type CreateActionSchema = typeof CreateActionSchemaSchema.infer

export const CreateActionsSchemaSchema = type({
  name: type('string').describe('The name of the action set'),
  'description?': type('string | null').describe('The description of the action set'),
  actorId: type('number.integer >= 1').describe(
    'The id of the service account that will execute the action',
  ),
  'enabled?': type('boolean').describe('Whether this action set is enabled or not'),
  actions: type(CreateActionSchemaSchema)
    .array()
    .describe(
      'The list of actions to execute in sequential order when the action set is triggered',
    ),
  match: type({
    source: type("'signal-endpoint'").describe('Match the source of the signal'),
    sourceId: type('number').describe('Match the source id of the signal'),
    payload: type('unknown').describe('Match the payload of the signal'),
    '+': 'reject',
  }).describe('Defines a matching rule for the signal that will trigger the action set'),
  '+': 'reject',
}).describe('An action set defines actions that Unleash performs when a signal is matched.')

export type CreateActionsSchema = typeof CreateActionsSchemaSchema.infer

export const ActionSchemaSchema = type({
  id: type('number.integer >= 1').describe('The id of the action set'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time of when the action was created.'),
  createdByUserId: type('number.integer').describe('The id of user that created this action set'),
  action: type('string').describe('The name of the action to execute'),
  sortOrder: type('number.integer >= 1').describe(
    'The order in which the action should be executed',
  ),
  'executionParams?': type('unknown').describe('A map of parameters to pass to the action'),
  '+': 'reject',
}).describe('Represents a single action response')

export type ActionSchema = typeof ActionSchemaSchema.infer

export const ActionsSchemaSchema = type({
  id: type('number.integer >= 1').describe('The ID of the action set.'),
  project: type('string').describe('The project that this action set belongs to.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time of when the action set was created.'),
  createdByUserId: type('number.integer').describe(
    'The ID of the user that created this action set.',
  ),
  name: type('string').describe('The name of the action set'),
  'description?': type('string | null').describe('The description of the action set'),
  actorId: type('number.integer >= 1').describe(
    'The id of the service account that will execute the action',
  ),
  'enabled?': type('boolean').describe('Whether this action set is enabled or not'),
  actions: type(ActionSchemaSchema)
    .array()
    .describe(
      'The list of actions to execute in sequential order when the action set is triggered.',
    ),
  match: type({
    source: type("'signal-endpoint'").describe('Match the source of the signal'),
    sourceId: type('number').describe('Match the source id of the signal'),
    payload: type('unknown').describe('Match the payload of the signal'),
    '+': 'reject',
  }).describe('Defines a matching rule for the signal that will trigger the action set'),
  '+': 'reject',
}).describe('A response model with an identifiable action set.')

export type ActionsSchema = typeof ActionsSchemaSchema.infer

export const ActionsListSchemaSchema = type({
  actions: type(ActionsSchemaSchema).array().describe('A list of action sets.'),
  '+': 'reject',
}).describe('A response model with a list of action sets.')

export type ActionsListSchema = typeof ActionsListSchemaSchema.infer

export const InstanceInsightsSchemaSchema = type({
  userTrends: type(
    type({
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('A UTC date when the stats were captured. Time is the very end of a given day.'),
      total: type('number').describe('The number of actual Unleash users on a particular day'),
      active: type('number').describe('The number of active Unleash users on a particular day'),
      inactive: type('number').describe('The number of inactive Unleash users on a particular day'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('How number of users changed over time'),
  flagTrends: type(
    type({
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('A UTC date when the stats were captured. Time is the very end of a given day.'),
      total: type('number').describe('The number of all flags on a particular day'),
      active: type('number').describe('The number of active flags on a particular day'),
      stale: type('number').describe('The number of user marked stale flags on a particular day'),
      potentiallyStale: type('number').describe(
        'The number of time calculated potentially stale flags on a particular day',
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('How number of flags changed over time'),
  projectFlagTrends: type(
    type({
      week: type('string').describe(
        'Year and week in a given year for which the stats were calculated',
      ),
      project: type('string').describe('Project id of the project the flag trends belong to'),
      health: type('number').describe('Use `technicalDebt` instead.'),
      'technicalDebt?': type('number >= 0 & number <= 100').describe(
        "An indicator of the [project's technical debt](https://docs.getunleash.io/concepts/technical-debt) on a scale from 0 to 100",
      ),
      'timeToProduction?': type('number').describe(
        'The average time from when a feature was created to when it was enabled in the "production" environment during the current window',
      ),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('A UTC date when the stats were captured. Time is the very end of a given day.'),
      total: type('number').describe('The number of all flags on a particular day'),
      active: type('number').describe('The number of active flags on a particular day'),
      stale: type('number').describe('The number of user marked stale flags on a particular day'),
      potentiallyStale: type('number').describe(
        'The number of time calculated potentially stale flags on a particular day',
      ),
      'users?': type('number').describe('The number of users who have access to the project'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('How number of flags per project changed over time'),
  metricsSummaryTrends: type(
    type({
      week: type('string').describe(
        'Year and week in a given year for which the metrics summary was calculated',
      ),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'A UTC date when metrics summary was captured. Time is the very end of a given day.',
      ),
      project: type('string').describe(
        'Project id of the project the impressions summary belong to',
      ),
      totalRequests: type('number').describe(
        'Total number of times all project flags were requested ',
      ),
      totalYes: type('number').describe(
        'Total number of times all project flags were exposed across all environments',
      ),
      totalNo: type('number').describe(
        'Total number of times all project flags were not exposed across all environments',
      ),
      totalApps: type('number').describe(
        'Total number of applications the impression data belong to',
      ),
      totalFlags: type('number').describe('Total number of flags the impression data belong to'),
      totalEnvironments: type('number').describe(
        'Total number of environments the impression data belong to',
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('How metrics data per project changed over time'),
  environmentTypeTrends: type(
    type({
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('A UTC date when the stats were captured. Time is the very end of a given day.'),
      week: type('string').describe(
        'Year and week in a given year for which the stats were calculated',
      ),
      environmentType: type('string').describe('Environment type the data belongs too'),
      totalUpdates: type('number').describe(
        'Total number of times configuration has been updated in the environment type ',
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('How updates per environment type changed over time'),
  lifecycleTrends: type(
    type({
      week: type('string').describe(
        'Year and week in a given year for which the stats were calculated',
      ),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('A UTC date when the stats were captured. Time is the very end of a given week.'),
      newProductionFlags: type('number').describe(
        'Number of flags that entered production during this week',
      ),
      project: type('string').describe('Project id that the flags belong to'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Weekly count of new flags entering production'),
  creationArchiveTrends: type(
    type({
      week: type('string').describe(
        'Year and week in a given year for which the stats were calculated',
      ),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('A UTC date when the stats were captured. Time is the very end of a given week.'),
      project: type('string').describe('Project id that the flags belong to'),
      createdFlags: type({ '[string]': 'number >= 0' }).describe(
        'Count of newly created flags by flag type',
      ),
      archivedFlags: type('number >= 0').describe('Total count of archived flags during this week'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Weekly count of created vs archived flags by project and flag type'),
  '+': 'reject',
}).describe(
  "A summary of this Unleash instance's usage statistics, including user and flag counts, and trends over time.",
)

export type InstanceInsightsSchema = typeof InstanceInsightsSchemaSchema.infer

export const LifecycleTrendsSchemaSchema = type({
  lifecycleTrends: type({
    develop: type({
      totalFlags: 'number',
      medianDaysInCurrentStage: 'number',
      medianDaysHistorically: 'number',
      categories: type({
        experimental: type({
          flagsOlderThanWeek: 'number',
          newFlagsThisWeek: 'number',
          '+': 'reject',
        }),
        release: type({ flagsOlderThanWeek: 'number', newFlagsThisWeek: 'number', '+': 'reject' }),
        permanent: type({
          flagsOlderThanWeek: 'number',
          newFlagsThisWeek: 'number',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
      '+': 'reject',
    }),
    production: type({
      totalFlags: 'number',
      medianDaysInCurrentStage: 'number',
      medianDaysHistorically: 'number',
      categories: type({
        experimental: type({
          flagsOlderThanWeek: 'number',
          newFlagsThisWeek: 'number',
          '+': 'reject',
        }),
        release: type({ flagsOlderThanWeek: 'number', newFlagsThisWeek: 'number', '+': 'reject' }),
        permanent: type({
          flagsOlderThanWeek: 'number',
          newFlagsThisWeek: 'number',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
      '+': 'reject',
    }),
    cleanup: type({
      totalFlags: 'number',
      medianDaysInCurrentStage: 'number',
      medianDaysHistorically: 'number',
      categories: type({
        experimental: type({
          flagsOlderThanWeek: 'number',
          newFlagsThisWeek: 'number',
          '+': 'reject',
        }),
        release: type({ flagsOlderThanWeek: 'number', newFlagsThisWeek: 'number', '+': 'reject' }),
        permanent: type({
          flagsOlderThanWeek: 'number',
          newFlagsThisWeek: 'number',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
      '+': 'reject',
    }),
    '+': 'reject',
  }).describe('Aggregated view of feature flag lifecycle across environments'),
  '+': 'reject',
}).describe('Aggregated view of feature flag lifecycle trends across environments')

export type LifecycleTrendsSchema = typeof LifecycleTrendsSchemaSchema.infer

export const SignalEndpointSignalSchemaSchema = type({
  'id?': type('number.integer >= 1').describe(
    "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
  ),
  'payload?': type({}).describe('The payload of the signal.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time of when the signal was created.'),
  source: type("'signal-endpoint'").describe(
    'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
  ),
  sourceId: type('number.integer').describe(
    'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
  ),
  'tokenName?': type('string | null').describe(
    'The name of the token used to register this signal.',
  ),
  '+': 'reject',
}).describe('An object describing a signal originated from a signal endpoint.')

export type SignalEndpointSignalSchema = typeof SignalEndpointSignalSchemaSchema.infer

export const SignalEndpointSignalsSchemaSchema = type({
  signalEndpointSignals: type(SignalEndpointSignalSchemaSchema)
    .array()
    .describe('A list of signals originated from a signals endpoint.'),
  '+': 'reject',
}).describe('A response model with a list of signals originated from a signals endpoint.')

export type SignalEndpointSignalsSchema = typeof SignalEndpointSignalsSchemaSchema.infer

export const ActionEventSchemaSchema = type({
  id: type('number.integer >= 1').describe('The id of the action set'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time of when the action was created.'),
  createdByUserId: type('number.integer').describe('The id of user that created this action set'),
  action: type('string').describe('The name of the action to execute'),
  sortOrder: type('number.integer >= 1').describe(
    'The order in which the action should be executed',
  ),
  'executionParams?': type('unknown').describe('A map of parameters to pass to the action'),
  state: type("'not started' | 'started' | 'success' | 'failed'").describe(
    'The state of the action. Can be one of `not started`, `started`, `success`, or `failed`.',
  ),
  'details?': type('string | null').describe('The details of the action event, if any.'),
  '+': 'reject',
}).describe('An object describing an action event.')

export type ActionEventSchema = typeof ActionEventSchemaSchema.infer

export const ActionSetEventSchemaSchema = type({
  id: type('number.integer >= 1').describe(
    "The action set event's ID. Action set event IDs are incrementing integers. In other words, a more recently created action set event will always have a higher ID than an older one.",
  ),
  actionSetId: type('number.integer').describe(
    'The ID of the action set that the action set event belongs to.',
  ),
  signalId: type('number.integer').describe(
    'The ID of the signal that triggered this action set event.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time of when the action set event was created. In other words, the date and time of when the action set started executing.',
  ),
  state: type("'started' | 'success' | 'failed'").describe(
    'The state of the action set event. Can be one of `started`, `success`, or `failed`.',
  ),
  signal: SignalSchemaSchema.describe('The signal that triggered this action set event.'),
  actionSet: type({
    id: type('number.integer >= 1').describe('The ID of the action set.'),
    project: type('string').describe('The project that this action set belongs to.'),
    createdAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time of when the action set was created.'),
    createdByUserId: type('number.integer').describe(
      'The ID of the user that created this action set.',
    ),
    name: type('string').describe('The name of the action set'),
    'description?': type('string | null').describe('The description of the action set'),
    actorId: type('number.integer >= 1').describe(
      'The id of the service account that will execute the action',
    ),
    'enabled?': type('boolean').describe('Whether this action set is enabled or not'),
    actions: type(ActionEventSchemaSchema)
      .array()
      .describe(
        'The list of actions executed in sequential order when the action set was triggered, decorated with the individual action states.',
      ),
    match: type({
      source: type("'signal-endpoint'").describe('Match the source of the signal'),
      sourceId: type('number').describe('Match the source id of the signal'),
      payload: type('unknown').describe('Match the payload of the signal'),
      '+': 'reject',
    }).describe('Defines a matching rule for the signal that will trigger the action set'),
    '+': 'reject',
  }).describe(
    'The action set this action set event belongs to, where the individual actions are decorated with the respective action states.',
  ),
  '+': 'reject',
}).describe('An object describing an action event.')

export type ActionSetEventSchema = typeof ActionSetEventSchemaSchema.infer

export const ActionSetEventsSchemaSchema = type({
  actionSetEvents: type(ActionSetEventSchemaSchema)
    .array()
    .describe('A list of action set events.'),
  '+': 'reject',
}).describe('A response model with a list of action set events.')

export type ActionSetEventsSchema = typeof ActionSetEventsSchemaSchema.infer

export const ActionDefinitionParameterSchemaSchema = type({
  name: type("'project' | 'environment' | 'featureName' | 'tag'").describe(
    'The name of the parameter.',
  ),
  label: type('string').describe('The label of the parameter.'),
  type: type("'select' | 'hidden'").describe('The parameter type.'),
  'optional?': type('boolean').describe('Whether the parameter is optional.'),
  'options?': type('string[]').describe('Lists of options to be used for the parameter.'),
  '+': 'reject',
}).describe('Defines a parameter for an action.')

export type ActionDefinitionParameterSchema = typeof ActionDefinitionParameterSchemaSchema.infer

export const ActionDefinitionSchemaSchema = type({
  label: type('string').describe('The label of the action.'),
  description: type('string').describe('A description for the action.'),
  category: type('string').describe('The category of the action.'),
  permissions: type('string[]').describe('The permissions required to perform the action.'),
  parameters: type(ActionDefinitionParameterSchemaSchema)
    .array()
    .describe('The parameters required to perform the action.'),
  '+': 'reject',
}).describe('Configuration of a single action and its parameters.')

export type ActionDefinitionSchema = typeof ActionDefinitionSchemaSchema.infer

export const ActionDefinitionsConfigSchemaSchema = type({
  'TOGGLE_FEATURE_ON?': ActionDefinitionSchemaSchema,
  'TOGGLE_FEATURE_OFF?': ActionDefinitionSchemaSchema,
  'TOGGLE_FEATURES_ON_BY_TAG?': ActionDefinitionSchemaSchema,
  'TOGGLE_FEATURES_OFF_BY_TAG?': ActionDefinitionSchemaSchema,
  '+': 'reject',
}).describe('Configuration of different actions and their parameters.')

export type ActionDefinitionsConfigSchema = typeof ActionDefinitionsConfigSchemaSchema.infer

export const ToggleFeatureActionSchemaSchema = type({
  project: type('string').describe('The project where the feature is located'),
  environment: type('string').describe('The environment we want to target'),
  featureName: type('string').describe('The name of the feature we want to target'),
}).describe('Input data required for the action')

export type ToggleFeatureActionSchema = typeof ToggleFeatureActionSchemaSchema.infer

export const ToggleFeaturesByTagActionSchemaSchema = type({
  project: type('string').describe('The project where the feature is located'),
  environment: type('string').describe('The environment we want to target'),
  tag: type('string').describe(
    'The tag we want to target, in the following format: `[TAG_TYPE]:[TAG_VALUE]`',
  ),
}).describe('Input data required for the action')

export type ToggleFeaturesByTagActionSchema = typeof ToggleFeaturesByTagActionSchemaSchema.infer

export const TrafficUsageApiDataSchemaSchema = type({
  days: type(
    type({
      day: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The day of the period for which the usage is recorded'),
      trafficTypes: type(
        type({
          group: type('string').describe('The traffic group'),
          count: type('number').describe('The number of requests'),
        }),
      )
        .array()
        .describe('Contains the recorded data usage for each type of traffic group'),
    }),
  )
    .array()
    .describe('An array containing each day in the selected period that has data usage recorded'),
  apiPath: type('string').describe('The path of the API that the recorded data usage is for'),
  '+': 'reject',
}).describe(
  'Contains the recorded data usage for each API path, segmented by day and type of traffic',
)

export type TrafficUsageApiDataSchema = typeof TrafficUsageApiDataSchemaSchema.infer

export const TrafficUsageApiMonthlyDataSchemaSchema = type({
  months: type(
    type({
      month: type('string')
        .and(/^[0-9]{4}-[0-9]{2}$/)
        .describe('The month this data usage is recorded for'),
      trafficTypes: type(
        type({
          group: type('string').describe('The traffic group'),
          count: type('number').describe('The number of requests'),
          '+': 'reject',
        }),
      )
        .array()
        .describe('Contains the recorded data usage for each type of traffic group'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('An array containing each month in the selected range that has data usage recorded'),
  apiPath: type('string').describe('The path of the API that the recorded data usage is for'),
  '+': 'reject',
}).describe(
  'Contains the recorded data usage for each API path, segmented by month and type of traffic',
)

export type TrafficUsageApiMonthlyDataSchema = typeof TrafficUsageApiMonthlyDataSchemaSchema.infer

export const TrafficUsageDataSegmentedCombinedSchemaSchema = type({
  grouping: type("'monthly' | 'daily'").describe(
    'Whether the data is aggregated by month or by day.',
  ),
  dateRange: type({
    from: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe('The start of the dateRange'),
    to: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe('The end of the dateRange'),
    '+': 'reject',
  }).describe(
    'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
  ),
  apiData: type(
    type({
      apiPath: type('string').describe('The API path'),
      dataPoints: type(
        type({
          period: type('string')
            .and(/^\d{4}-\d{2}(-\d{2})?$/)
            .describe(
              'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
            ),
          trafficTypes: type(
            type({
              group: type('string').describe('The type of traffic'),
              count: type('number.integer >= 0').describe('The number of requests'),
              '+': 'reject',
            }),
          )
            .array()
            .describe('The recorded traffic types for the data point'),
          '+': 'reject',
        }),
      )
        .array()
        .describe('The recorded data points for the API path'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Contains the recorded daily/monthly data usage for each API path'),
  '+': 'reject',
}).describe(
  'Contains the recorded data usage for each API path, segmented by day/month and type of traffic',
)

export type TrafficUsageDataSegmentedCombinedSchema =
  typeof TrafficUsageDataSegmentedCombinedSchemaSchema.infer

export const MeteredConnectionsSchemaSchema = type({
  grouping: type("'monthly' | 'daily'").describe(
    'Whether the data is aggregated by month or by day.',
  ),
  dateRange: type({
    from: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe('The start of the dateRange'),
    to: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe('The end of the dateRange'),
    '+': 'reject',
  }).describe(
    'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
  ),
  apiData: type(
    type({
      meteredGroup: type('string').describe(
        'The metered group representing charging unit in the organization using Unleash',
      ),
      dataPoints: type(
        type({
          period: type('string')
            .and(/^\d{4}-\d{2}(-\d{2})?$/)
            .describe(
              'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
            ),
          connections: type('number >= 0').describe(
            'Number of connections. 1 connection = 7200 backend SDK requests per day',
          ),
          '+': 'reject',
        }),
      )
        .array()
        .describe('The recorded data points for the metered group'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Contains the recorded daily/monthly connections for each metered group'),
  '+': 'reject',
}).describe('Contains the recorded metered groups connections segmented by day/month')

export type MeteredConnectionsSchema = typeof MeteredConnectionsSchemaSchema.infer

export const MeteredRequestsSchemaSchema = type({
  grouping: type("'monthly' | 'daily'").describe(
    'Whether the data is aggregated by month or by day.',
  ),
  dateRange: type({
    from: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe('The start of the dateRange'),
    to: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ).describe('The end of the dateRange'),
    '+': 'reject',
  }).describe(
    'The date range there is data for. The range is inclusive and goes from the start of the `from` date to the end of the `to` date',
  ),
  apiData: type(
    type({
      meteredGroup: type('string').describe(
        'The metered group representing charging unit in the organization using Unleash',
      ),
      dataPoints: type(
        type({
          period: type('string')
            .and(/^\d{4}-\d{2}(-\d{2})?$/)
            .describe(
              'The date of the data point. Formatted as a full date (e.g. 2023-04-01) if the data is aggregated by day or as a month (e.g. 2023-04) if the data is aggregated by month.',
            ),
          requests: type('number >= 0').describe('Number of requests'),
          '+': 'reject',
        }),
      )
        .array()
        .describe('The recorded data points for the metered group'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Contains the recorded daily/monthly requests for each metered group'),
  '+': 'reject',
}).describe('Contains the recorded metered groups requests segmented by day/month')

export type MeteredRequestsSchema = typeof MeteredRequestsSchemaSchema.infer

export const ScimSettingsSchemaSchema = type({
  enabled: type('boolean').describe('Whether SCIM provisioning is currently enabled.'),
  hasToken: type('boolean').describe('Whether a SCIM provisioning API token is currently set.'),
  '+': 'reject',
}).describe('An object describing settings for SCIM provisioning.')

export type ScimSettingsSchema = typeof ScimSettingsSchemaSchema.infer

export const SetScimSettingsSchemaSchema = type({
  enabled: type('boolean').describe('Whether SCIM provisioning is currently enabled.'),
}).describe('An object describing settings for SCIM provisioning.')

export type SetScimSettingsSchema = typeof SetScimSettingsSchemaSchema.infer

export const RemoteMcpSettingsSchemaSchema = type({
  enabled: type('boolean').describe('Whether the remote MCP server is currently enabled.'),
  'feedbackOptIn?': type('boolean').describe(
    'Experimental: Whether the instance has opted in to sharing remote MCP usage feedback with Unleash. If not set, it defaults to `true` (opted in).',
  ),
  '+': 'reject',
}).describe('An object describing the remote MCP server settings.')

export type RemoteMcpSettingsSchema = typeof RemoteMcpSettingsSchemaSchema.infer

export const UpsertPayloadSchemaSchemaSchema = type({
  schema: type({ '[string]': 'unknown' }).describe('A JSON Schema document, draft 2020-12.'),
}).describe('The schema that the variant payloads of a feature flag have to match.')

export type UpsertPayloadSchemaSchema = typeof UpsertPayloadSchemaSchemaSchema.infer

export const ValidateVariantPayloadsSchemaSchema = type({
  payloads: type(
    type(
      type({
        variantName: type('string').describe('The name of the variant the payload belongs to.'),
        value: type('string').describe('The json payload of the variant, as text.'),
        '+': 'reject',
      }),
    ).array(),
  )
    .and(type('unknown[] <= 100'))
    .describe('The json variant payloads to validate, at most 100 per request.'),
  '+': 'reject',
}).describe('The json variant payloads you are about to save to a feature flag.')

export type ValidateVariantPayloadsSchema = typeof ValidateVariantPayloadsSchemaSchema.infer

export const VariantPayloadsValidationSchemaSchema = type({
  nonMatchingPayloads: type(
    type({
      variantName: 'string',
      value: type('string').describe('The payload as it was sent.'),
      error: type('string').describe(
        'Why the payload is not accepted: it is not valid JSON, or it does not match the schema.',
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe(
      'Every payload that is not accepted, with the reason. Empty when all payloads are accepted.',
    ),
  '+': 'reject',
}).describe(
  'The result of validating json variant payloads you are about to save against the payload schema of a feature flag.',
)

export type VariantPayloadsValidationSchema = typeof VariantPayloadsValidationSchemaSchema.infer

export const PayloadSchemaValidationSchemaSchema = type({
  nonMatchingPayloads: type(
    type({
      source: type({
        kind: "'strategy' | 'changeRequest' | 'releasePlan'",
        id: type('string').describe(
          'The strategy id, the change request id, or the milestone strategy id, depending on the kind.',
        ),
        '+': 'reject',
      }).describe(
        'Where the payload is stored: a strategy of the flag, a pending change request, or a milestone strategy of a release plan on the flag.',
      ),
      variantName: 'string',
      value: type('string').describe('The stored json payload.'),
      error: type('string').describe('Why the payload does not match the schema.'),
      '+': 'reject',
    }),
  )
    .array()
    .describe(
      'Every stored json variant payload that does not match the schema, with the reason and where the payload is stored. Empty when the schema can be saved.',
    ),
  '+': 'reject',
}).describe(
  'The result of validating a payload schema you are about to set against the stored json variant payloads of a feature flag.',
)

export type PayloadSchemaValidationSchema = typeof PayloadSchemaValidationSchemaSchema.infer

export const InferredPayloadSchemaPropertySchemaSchema = scope({
  InferredPayloadSchemaPropertySchemaSchema: [
    {
      'type?': [
        [
          "'boolean' | 'integer' | 'number' | 'string' | 'object' | 'array'",
          '|',
          [
            ["'boolean' | 'integer' | 'number' | 'string' | 'object' | 'array' | 'null'", '[]'],
            '&',
            'unknown[] == 2',
          ],
        ],
        '@',
        'The JSON type of the value. A pair of a type and `null` when some payloads have `null` there.',
      ],
      'properties?': [
        { '[string]': 'InferredPayloadSchemaPropertySchemaSchema' },
        '@',
        'The schemas of the properties of an object value, by property name.',
      ],
      'required?': [
        'string[]',
        '@',
        'The properties of an object value that every stored payload has with a non-null value.',
      ],
      'items?': [
        'InferredPayloadSchemaPropertySchemaSchema',
        '@',
        'The schema of the items of an array value.',
      ],
      'format?': [
        "'date-time' | 'uuid' | 'email' | 'uri'",
        '@',
        'The format of a string value. Present when every stored string value there has it.',
      ],
      'enum?': [
        ['string | null', '[]'],
        '@',
        'The values a string value is limited to. Present when the stored payloads repeat a few short values there. Includes `null` when the value is nullable.',
      ],
      'default?': [
        'string | number | boolean',
        '@',
        'The value every stored payload has there. Present only on values the payload is required to have.',
      ],
      '+': 'reject',
    },
    '@',
    'A JSON Schema, draft 2020-12, inferred for one value in the json variant payloads stored for a feature flag. Empty when the stored payloads hold values of different types there, so any value matches.',
  ],
}).export().InferredPayloadSchemaPropertySchemaSchema

export type InferredPayloadSchemaPropertySchema =
  typeof InferredPayloadSchemaPropertySchemaSchema.infer

export const InferredPayloadSchemaSchemaSchema = type({
  schema: type({
    'type?': type("'object' | 'array'").describe(
      'The JSON type of the payloads. Absent when the flag has no stored json variant payloads, or some are objects and others are arrays, so any of them matches.',
    ),
    'properties?': type({ '[string]': InferredPayloadSchemaPropertySchemaSchema }).describe(
      'The schemas of the properties of object payloads, by property name. Absent when the flag has no stored json object payloads.',
    ),
    'required?': type('string[]').describe(
      'The properties that every stored object payload has with a non-null value. Absent when the flag has no stored json object payloads.',
    ),
    'items?': InferredPayloadSchemaPropertySchemaSchema.describe(
      'The schema of the items of array payloads. Absent when the stored items are of different types, or there are none, so any item matches.',
    ),
    examples: type('unknown | unknown[]')
      .array()
      .describe('Every distinct stored json variant payload.'),
    '+': 'reject',
  }).describe(
    'A JSON Schema document, draft 2020-12, that every stored json variant payload matches.',
  ),
  '+': 'reject',
}).describe('A payload schema inferred from the json variant payloads stored for a feature flag.')

export type InferredPayloadSchemaSchema = typeof InferredPayloadSchemaSchemaSchema.infer

export const ScimTokenSchemaSchema = type({
  token: type('string').describe(
    'The token used for SCIM API authentication. Can be revoked at a later stage by generating a new one.',
  ),
  '+': 'reject',
}).describe('An object describing a SCIM provisioning API token.')

export type ScimTokenSchema = typeof ScimTokenSchemaSchema.infer

export const ChangeRequestPlaygroundRequestSchemaSchema = type({
  context: SdkContextSchemaSchema,
}).describe(
  'Data for the playground API to evaluate flags with change request applied in preview mode',
)

export type ChangeRequestPlaygroundRequestSchema =
  typeof ChangeRequestPlaygroundRequestSchemaSchema.infer

export const SamlSettingsResponseSchemaSchema = type({
  'enabled?': type('true').describe('Whether to enable or disable SAML 2.0 for this instance'),
  'entityId?': type('string').describe('The SAML 2.0 entity ID'),
  'signOnUrl?': type('string').describe('Which URL to use for Single Sign On'),
  'certificate?': type('string').describe('The X509 certificate used to validate requests'),
  'signOutUrl?': type('string').describe('Which URL to use for Single Sign Out'),
  'spCertificate?': type('string').describe('Signing certificate for sign out requests'),
  'autoCreate?': type('boolean').describe(
    'Should Unleash create users based on the emails coming back in the authentication reply from the SAML server',
  ),
  'emailDomains?': type('string').describe(
    'A comma separated list of email domains that Unleash will auto create user accounts for.',
  ),
  'defaultRootRole?': type("'Viewer' | 'Editor' | 'Admin'").describe(
    'Assign this root role to auto created users',
  ),
  'defaultRootRoleId?': type('number').describe(
    'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
  ),
  'enableGroupSyncing?': type('boolean').describe(
    'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
  ),
  'groupJsonPath?': type('string').describe(
    'Specifies the path in the SAML token response from which to read the groups the user belongs to.',
  ),
}).describe('Response for SAML settings')

export type SamlSettingsResponseSchema = typeof SamlSettingsResponseSchemaSchema.infer

export const OidcSettingsResponseSchemaSchema = type({
  'enabled?': type('true').describe(
    'Whether to enable or disable OpenID Connect for this instance',
  ),
  'discoverUrl?': type('string.url').describe(
    'The [.well-known OpenID discover URL](https://swagger.io/docs/specification/authentication/openid-connect-discovery/)',
  ),
  'clientId?': type('string').describe('The OIDC client ID of this application.'),
  'secret?': type('string').describe(
    'Shared secret from OpenID server. Used to authenticate login requests',
  ),
  'autoCreate?': type('boolean').describe(
    'Auto create users based on email addresses from login tokens',
  ),
  'enableSingleSignOut?': type('boolean').describe(
    'Support Single sign out when user clicks logout in Unleash. If `true` user is signed out of all OpenID Connect sessions against the clientId they may have active',
  ),
  'defaultRootRole?': type("'Viewer' | 'Editor' | 'Admin'").describe(
    '[Default role](https://docs.getunleash.io/concepts/rbac#standard-roles) granted to users auto-created from email. Only relevant if autoCreate is `true`',
  ),
  'defaultRootRoleId?': type('number').describe(
    'Assign this root role to auto created users. Should be a role ID and takes precedence over `defaultRootRole`.',
  ),
  'emailDomains?': type('string').describe(
    'Comma separated list of email domains that are automatically approved for an account in the server. Only relevant if autoCreate is `true`',
  ),
  'acrValues?': type('string').describe(
    'Authentication Context Class Reference, used to request extra values in the acr claim returned from the server. If multiple values are required, they should be space separated. \n Consult [the OIDC reference](https://openid.net/specs/openid-connect-core-1_0.html#AuthorizationEndpoint) for more information \n',
  ),
  'idTokenSigningAlgorithm?': type("'RS256' | 'RS384' | 'RS512'").describe(
    'The signing algorithm used to sign our token. Refer to the [JWT signatures](https://jwt.io/introduction) documentation for more information.',
  ),
  'enableGroupSyncing?': type('boolean').describe(
    'Should we enable group syncing. Refer to the documentation [Group syncing](https://docs.getunleash.io/single-sign-on/how-to-set-up-group-sso-sync)',
  ),
  'groupJsonPath?': type('string').describe(
    'Specifies the path in the OIDC token response to read which groups the user belongs to from.',
  ),
  'addGroupsScope?': type('boolean').describe(
    "When enabled Unleash will also request the 'groups' scope as part of the login request.",
  ),
  'enablePkce?': type('boolean').describe(
    'Enable PKCE (Proof Key for Code Exchange) for enhanced security. Recommended for public clients and provides additional protection against authorization code interception attacks.',
  ),
  'extraScopes?': type('string').describe(
    'Space-separated list of additional scopes to request during login, beyond the default `openid email profile` and `groups` if group syncing is enabled.',
  ),
}).describe('Response for OpenID Connect settings')

export type OidcSettingsResponseSchema = typeof OidcSettingsResponseSchemaSchema.infer

export const SignalQuerySignalSchemaSchema = type({
  id: type('number.integer >= 1').describe(
    "The signal's ID. Signal IDs are incrementing integers. In other words, a more recently created signal will always have a higher ID than an older one.",
  ),
  'payload?': type({}).describe('The payload of the signal.'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time of when the signal was created.'),
  source: type("'signal-endpoint'").describe(
    'The signal source type. Should be used along with `sourceId` to uniquely identify the resource that created this signal.',
  ),
  sourceId: type('number.integer').describe(
    'The ID of the source that created this signal. Should be used along with `source` to uniquely identify the resource that created this signal.',
  ),
  'tokenName?': type('string | null').describe(
    'The name of the token used to register this signal.',
  ),
  'sourceName?': type('string | null').describe(
    'The name of the source that registered this signal.',
  ),
  'sourceDescription?': type('string | null').describe(
    'A more detailed description of the source that registered this signal.',
  ),
  '+': 'reject',
}).describe('An object describing a signal enriched with source data.')

export type SignalQuerySignalSchema = typeof SignalQuerySignalSchemaSchema.infer

export const SignalQueryResponseSchemaSchema = type({
  signals: type(SignalQuerySignalSchemaSchema).array().describe('The list of signals'),
  total: type('number.integer >= 0').describe('The total count of signals'),
  '+': 'reject',
}).describe('A list of signals that have been registered by the system')

export type SignalQueryResponseSchema = typeof SignalQueryResponseSchemaSchema.infer

export const CreateReleasePlanMilestoneStrategySchemaSchema = type({
  sortOrder: type('number').describe('The order of the strategy in the list'),
  'title?': type('string | null').describe('A descriptive title for the strategy'),
  'name?': type('string').describe('The name of the strategy type'),
  'strategyName?': type('string').describe('The name of the strategy type'),
  'parameters?': ParametersSchemaSchema.describe(
    'An object containing the parameters for the strategy',
  ),
  'constraints?': type(ConstraintSchemaSchema)
    .array()
    .describe(
      'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
    ),
  'variants?': type(CreateStrategyVariantSchemaSchema).array().describe('Strategy level variants'),
  'segments?': type('number[]').describe('Ids of segments to use for this strategy'),
  '+': 'delete',
}).describe('Schema representing the creation of a release plan milestone strategy.')

export type CreateReleasePlanMilestoneStrategySchema =
  typeof CreateReleasePlanMilestoneStrategySchemaSchema.infer

export const CreateReleasePlanMilestoneSchemaSchema = type({
  name: type('string').describe('The name of the milestone.'),
  sortOrder: type('number.integer').describe('The order of the milestone in the release plan.'),
  'strategies?': type(CreateReleasePlanMilestoneStrategySchemaSchema)
    .array()
    .describe('A list of strategies that are attached to this milestone.'),
  'transitionCondition?': type(
    type({
      'type?': type("'time'").describe(
        'Discriminator for time-based transitions. Omitting it means time-based.',
      ),
      intervalMinutes: type('number.integer >= 1').describe(
        'The interval in minutes before transitioning',
      ),
      '+': 'reject',
    }).describe('Transition after a fixed amount of time from milestone start'),
  )
    .or(
      type({
        type: type("'exposure'").describe('Discriminator for exposure-based transitions'),
        minimumExposures: type('number.integer >= 1').describe(
          'The total number of enabled evaluations of the feature required before transitioning',
        ),
        '+': 'reject',
      }).describe(
        'Transition once the feature has been exposed (evaluated as enabled) enough times in total',
      ),
    )
    .describe(
      'When set, release plans created from this template automatically progress from this milestone to the next one once the condition is met.',
    ),
  '+': 'delete',
}).describe('Schema representing the creation of a release plan milestone.')

export type CreateReleasePlanMilestoneSchema = typeof CreateReleasePlanMilestoneSchemaSchema.infer

export const CreateReleasePlanTemplateSchemaSchema = type({
  name: type('string').describe('The name of the release template.'),
  'description?': type('string | null').describe('A description of the release template.'),
  'milestones?': type(CreateReleasePlanMilestoneSchemaSchema)
    .array()
    .describe('A list of the milestones in this release template.'),
  '+': 'delete',
}).describe('Schema representing the creation of a release template.')

export type CreateReleasePlanTemplateSchema = typeof CreateReleasePlanTemplateSchemaSchema.infer

export const UpdateReleasePlanTemplateSchemaSchema = type({
  name: type('string').describe('The name of the release template.'),
  'description?': type('string | null').describe('A description of the release template.'),
  'milestones?': type(type(CreateReleasePlanMilestoneSchemaSchema).array())
    .or('null')
    .describe('A list of the milestones in this release template.'),
  '+': 'delete',
}).describe('Schema representing the update of a release template.')

export type UpdateReleasePlanTemplateSchema = typeof UpdateReleasePlanTemplateSchemaSchema.infer

export const ReplaceReleasePlanMilestoneStrategySchemaSchema = type({
  'name?': type('string').describe('The name of the strategy type'),
  'title?': type('string | null').describe('A descriptive title for the strategy'),
  sortOrder: type('number').describe('The order of the strategy in the list'),
  'constraints?': type(ConstraintSchemaSchema)
    .array()
    .describe(
      'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
    ),
  'variants?': type(CreateStrategyVariantSchemaSchema).array().describe('Strategy level variants'),
  'parameters?': ParametersSchemaSchema.describe(
    'An object containing the parameters for the strategy',
  ),
  'segments?': type('number[]').describe('Ids of segments to use for this strategy'),
  'strategyName?': type('string').describe('The name of the strategy type'),
  '+': 'delete',
}).describe(
  'A replacement strategy supplied when updating a milestone. The parent milestone supplies the milestoneId.',
)

export type ReplaceReleasePlanMilestoneStrategySchema =
  typeof ReplaceReleasePlanMilestoneStrategySchemaSchema.infer

export const UpdateReleasePlanMilestoneSchemaSchema = type({
  'name?': type('string').describe('The name of the milestone.'),
  'sortOrder?': type('number.integer').describe('The order of the milestone in the release plan.'),
  releasePlanDefinitionId: type('string').describe(
    'The ID of the release plan/template that this milestone belongs to.',
  ),
  'strategies?': type(ReplaceReleasePlanMilestoneStrategySchemaSchema)
    .array()
    .describe('A list of strategies that are attached to this milestone.'),
  '+': 'delete',
}).describe('Schema representing the update of a release plan milestone.')

export type UpdateReleasePlanMilestoneSchema = typeof UpdateReleasePlanMilestoneSchemaSchema.infer

export const UpdateReleasePlanMilestoneStrategySchemaSchema = type({
  'id?': type('string').describe("The milestone strategy's ID. Milestone strategy IDs are ulids."),
  milestoneId: type('string').describe('The ID of the milestone that this strategy belongs to.'),
  sortOrder: type('number').describe('The order of the strategy in the list'),
  'title?': type('string | null').describe('A descriptive title for the strategy'),
  'name?': type('string').describe('The name of the strategy type'),
  'strategyName?': type('string').describe('Deprecated alias for name. Use name instead.'),
  'parameters?': ParametersSchemaSchema.describe(
    'An object containing the parameters for the strategy',
  ),
  'constraints?': type(ConstraintSchemaSchema)
    .array()
    .describe(
      'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
    ),
  'variants?': type(CreateStrategyVariantSchemaSchema).array().describe('Strategy level variants'),
  'segments?': type('number[]').describe('Ids of segments to use for this strategy'),
  '+': 'delete',
}).describe('Schema representing the update of a release plan milestone.')

export type UpdateReleasePlanMilestoneStrategySchema =
  typeof UpdateReleasePlanMilestoneStrategySchemaSchema.infer

export const EdgeEndpointTrafficSchemaSchema = type({
  'requests200?': type('number >= 0').describe('Number of 20x requests'),
  'requests304?': type('number >= 0').describe('Number of 30x requests'),
  '+': 'reject',
}).describe('Represents traffic data for a single endpoint in Edge')

export type EdgeEndpointTrafficSchema = typeof EdgeEndpointTrafficSchemaSchema.infer

export const EdgeProcessMetricsSchemaSchema = type({
  cpuUsage: type('number >= 0').describe('CPU usage, in seconds, since start of process.'),
  memoryUsage: type('number >= 0').describe('Current process_resident_memory (in bytes) usage.'),
}).describe('Represents Edge instance resource usage data.')

export type EdgeProcessMetricsSchema = typeof EdgeProcessMetricsSchemaSchema.infer

export const EdgeLatencyMetricsSchemaSchema = type({
  avg: type('number >= 0').describe('Average time per request in milliseconds.'),
  count: type('number >= 0').describe('Total number of requests made.'),
  p99: type('number >= 0').describe('99% of requests finished within this amount of milliseconds.'),
  '+': 'reject',
}).describe('Representing latency for an Edge operation.')

export type EdgeLatencyMetricsSchema = typeof EdgeLatencyMetricsSchemaSchema.infer

export const EdgeInstanceTrafficSchemaSchema = type({
  get: type({ '[string]': type(EdgeLatencyMetricsSchemaSchema).or('null') }).describe(
    'A map containing GET requests.',
  ),
  post: type({ '[string]': type(EdgeLatencyMetricsSchemaSchema).or('null') }).describe(
    'A map containing POST requests.',
  ),
  accessDenied: type({ '[string]': type(EdgeLatencyMetricsSchemaSchema).or('null') }).describe(
    'A map containing requests that were denied.',
  ),
  cachedResponses: type({ '[string]': type(EdgeLatencyMetricsSchemaSchema).or('null') }).describe(
    'A map containing requests that had cached responses.',
  ),
  '+': 'reject',
}).describe('Represents requests to the Edge instance (/api/client/features, /api/frontend, etc.)')

export type EdgeInstanceTrafficSchema = typeof EdgeInstanceTrafficSchemaSchema.infer

export const EdgeUpstreamLatencySchemaSchema = type({
  features: EdgeLatencyMetricsSchemaSchema,
  metrics: EdgeLatencyMetricsSchemaSchema,
  edge: EdgeLatencyMetricsSchemaSchema,
  '+': 'reject',
}).describe(
  'Latencies for upstream actions from Edge (downloading/syncing new features, uploading metrics, uploading instance data)',
)

export type EdgeUpstreamLatencySchema = typeof EdgeUpstreamLatencySchemaSchema.infer

export const EdgeRequestStatsSchemaSchema = type({
  '/api/client/features?': EdgeEndpointTrafficSchemaSchema.describe(
    '20x and 30x requests to the client features endpoint',
  ),
  '/api/frontend?': EdgeEndpointTrafficSchemaSchema.describe('Traffic to the frontend endpoint'),
  '/api/proxy?': EdgeEndpointTrafficSchemaSchema.describe(
    'Traffic to the proxy endpoint (proxy endpoint is deprecated, use /api/frontend instead)',
  ),
  '/api/client/metrics?': EdgeEndpointTrafficSchemaSchema.describe(
    'Traffic to Edge Metrics (from SDKs)',
  ),
  '/api/client/metrics/bulk?': EdgeEndpointTrafficSchemaSchema.describe(
    'Traffic to Edge Metrics (from other Edge instances)',
  ),
  '/api/client/metrics/edge?': EdgeEndpointTrafficSchemaSchema.describe(
    'Traffic to Edge Metrics (from other Edge instances)',
  ),
}).describe('Represents Edge traffic data.')

export type EdgeRequestStatsSchema = typeof EdgeRequestStatsSchemaSchema.infer

export const ConsumptionDataPointSchemaSchema = type({
  interval: type('number.integer[]')
    .and(type('unknown[] == 2'))
    .describe('Time interval in milliseconds [start, end].'),
  requests: type('number').describe('Number of requests in this interval'),
})

export type ConsumptionDataPointSchema = typeof ConsumptionDataPointSchemaSchema.infer

export const MeteredGroupConsumptionSchemaSchema = type({
  meteredGroup: type('string').describe('Name of the metered group'),
  dataPoints: type(ConsumptionDataPointSchemaSchema)
    .array()
    .describe('Array of consumption data points'),
})

export type MeteredGroupConsumptionSchema = typeof MeteredGroupConsumptionSchemaSchema.infer

export const ConnectionConsumptionSchemaSchema = type({
  features: type(MeteredGroupConsumptionSchemaSchema)
    .array()
    .describe('Feature consumption data points'),
  metrics: type(MeteredGroupConsumptionSchemaSchema)
    .array()
    .describe('Metrics consumption data points'),
})

export type ConnectionConsumptionSchema = typeof ConnectionConsumptionSchemaSchema.infer

export const RequestConsumptionSchemaSchema = type(
  type({
    meteredGroup: type('string').describe('Name of the metered group'),
    requests: type('number').describe('Total number of requests for this metered group'),
  }),
).array()

export type RequestConsumptionSchema = typeof RequestConsumptionSchemaSchema.infer

export const EdgeApiKeyRevisionIdSchemaSchema = type({
  environment: type('string').describe('The Unleash Environment this apiKey is synced for'),
  projects: type('string[]').describe(
    'The list of projects this key is valid for or * if valid for all projects',
  ),
  revisionId: type('number >= 0').describe(
    "The revision id of Edge's last successful sync of this key",
  ),
  'lastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the last successful sync of this key'),
}).describe('Represents Edge sync state of api keys')

export type EdgeApiKeyRevisionIdSchema = typeof EdgeApiKeyRevisionIdSchemaSchema.infer

export const EdgeInstanceDataSchemaSchema = scope({
  EdgeProcessMetricsSchemaSchema: EdgeProcessMetricsSchemaSchema,
  EdgeInstanceTrafficSchemaSchema: EdgeInstanceTrafficSchemaSchema,
  EdgeUpstreamLatencySchemaSchema: EdgeUpstreamLatencySchemaSchema,
  EdgeLatencyMetricsSchemaSchema: EdgeLatencyMetricsSchemaSchema,
  EdgeRequestStatsSchemaSchema: EdgeRequestStatsSchemaSchema,
  ConnectionConsumptionSchemaSchema: ConnectionConsumptionSchemaSchema,
  RequestConsumptionSchemaSchema: RequestConsumptionSchemaSchema,
  EdgeApiKeyRevisionIdSchemaSchema: EdgeApiKeyRevisionIdSchemaSchema,
  EdgeInstanceDataSchemaSchema: [
    {
      identifier: [
        'string',
        '@',
        'The ID of the Edge process, typically a ULID. Newly generated for each restart of the instance.',
      ],
      appName: [
        'string',
        '@',
        'The name of the application, configured by the user, typically persistent across restarts of Edge.',
      ],
      'region?': [
        'string | null',
        '@',
        'Which region the Edge instance is running in. Set to AWS_REGION by default (if present).',
      ],
      edgeVersion: ['string', '@', 'Which version (semver) of Edge is the Edge instance running.'],
      'processMetrics?': 'EdgeProcessMetricsSchemaSchema | null',
      started: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('RFC3339 timestamp for when the Edge instance was started.'),
      traffic: 'EdgeInstanceTrafficSchemaSchema',
      latencyUpstream: 'EdgeUpstreamLatencySchemaSchema',
      'enricherMetrics?': [
        [
          {
            traffic: 'EdgeLatencyMetricsSchemaSchema',
            errors: 'number.integer >= 0',
            timeouts: 'number.integer >= 0',
            '+': 'reject',
          },
          '|',
          'null',
        ],
        '@',
        'Context enrichment request latency, errors, and timeouts.',
      ],
      connectedStreamingClients: [
        'number >= 0',
        '@',
        'How many streaming clients are connected to the Edge instance.',
      ],
      connectedEdges: [
        'EdgeInstanceDataSchemaSchema[]',
        '@',
        'A list of Edge instances connected to the Edge instance.',
      ],
      'requestsSinceLastReport?': [
        'EdgeRequestStatsSchemaSchema',
        '@',
        "Requests made to edge's endpoints since last report. Meant to be used for billing purposes.",
      ],
      'connectionConsumptionSinceLastReport?': [
        'ConnectionConsumptionSchemaSchema',
        '@',
        'Connection consumption data since last report, including features and metrics consumption. Used for long-lived backend SDKs with backend controlled number of instances.',
      ],
      'requestConsumptionSinceLastReport?': [
        'RequestConsumptionSchemaSchema',
        '@',
        'Request consumption data since last report, grouped by metered group. Used for frontend SDKs with unpredictable and potentially large number of user devices running those SDKs.',
      ],
      'hosting?': [
        "'hosted' | 'self-hosted' | 'enterprise-self-hosted'",
        '@',
        'A marker that tells Unleash whether this Edge instance is self-hosted, enterprise self-hosted, or hosted by Unleash.',
      ],
      'apiKeyRevisionIds?': [
        'EdgeApiKeyRevisionIdSchemaSchema[] | null',
        '@',
        'List of API keys (represented by their environment and projects) and revision ids to make it easier to track sync state of edge',
      ],
    },
    '@',
    'Represents Edge instance observability data.',
  ],
}).export().EdgeInstanceDataSchemaSchema

export type EdgeInstanceDataSchema = typeof EdgeInstanceDataSchemaSchema.infer

export const CdnApiTokenSchemaSchema = type({
  tokenName: type('string').describe('The name of the token.'),
  'project?': type('string').describe(
    'The project that the token should be valid for. Defaults to "*" meaning every project.',
  ),
  environment: type('string').describe('The environment that the token should be valid for.'),
  'expiresAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The time when this token should expire.'),
}).describe('The data required to create an CDN API token.')

export type CdnApiTokenSchema = typeof CdnApiTokenSchemaSchema.infer

export const CdnApiTokensSchemaSchema = type({
  'tokens?': type(CdnApiTokenSchemaSchema).array().describe('List of tokens for CDN'),
}).describe('List of CDN tokens.')

export type CdnApiTokensSchema = typeof CdnApiTokensSchemaSchema.infer

export const ChangeRequestReviewerSchemaSchema = type({
  id: type('number').describe('Id of the user available to review'),
  email: type('string').describe('The email of the approving user'),
  'username?': type('string | null').describe('The username of the approving user'),
  'name?': type('string | null').describe('The name of the approving user'),
  'imageUrl?': type('string.url | null').describe("The URL where the user's image can be found."),
  '+': 'reject',
}).describe('Information about a user available to review a change request')

export type ChangeRequestReviewerSchema = typeof ChangeRequestReviewerSchemaSchema.infer

export const ChangeRequestAvailableReviewersSchemaSchema = type({
  reviewers: type(ChangeRequestReviewerSchemaSchema).array().describe('a list of reviewers'),
  '+': 'reject',
}).describe('A list of users available to review a change request.')

export type ChangeRequestAvailableReviewersSchema =
  typeof ChangeRequestAvailableReviewersSchemaSchema.infer

export const AvailableImpactMetricsSchemaSchema = type({
  metrics: type(
    type({
      name: type('string').describe('The metric name.'),
      help: type('string').describe('The help text for the metric.'),
      displayName: type('string').describe('A human-readable display name.'),
      source: type("'internal' | 'external'").describe(
        'Whether this metric comes from an internal or external source.',
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('The list of available impact metrics.'),
  '+': 'reject',
}).describe('Response containing the available impact metrics and their metadata.')

export type AvailableImpactMetricsSchema = typeof AvailableImpactMetricsSchemaSchema.infer

export const ImpactMetricsDataSchemaSchema = type({
  start: type('string').describe(
    'The start of the queried time range as a Unix epoch timestamp in seconds.',
  ),
  end: type('string').describe(
    'The end of the queried time range as a Unix epoch timestamp in seconds.',
  ),
  step: type('string').describe('The step interval between data points.'),
  series: type(
    type({
      metric: type({ '[string]': 'string' }).describe(
        'Label key-value pairs identifying this series.',
      ),
      data: type(
        type(
          type(
            type(type('number').describe('Unix timestamp in seconds.')).or(
              type('string').describe('Metric value as a string.'),
            ),
          ).array(),
        )
          .and(type('unknown[] == 2'))
          .describe(
            'A [timestamp, value] tuple. The first element is a Unix timestamp (number), the second is the metric value (string).',
          ),
      )
        .array()
        .describe(
          'Array of [timestamp, value] data points. Timestamps are Unix epoch seconds; values are strings.',
        ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Array of time series results.'),
  labels: type({ '[string]': 'string[]' }).describe(
    'Available label values for the queried metric, keyed by label name.',
  ),
  'debug?': type({
    'query?': type('string').describe('The PromQL query that was executed.'),
    'metricType?': type('string').describe('The resolved metric type.'),
    'isTruncated?': type('boolean').describe(
      'Whether the series data was truncated due to limits.',
    ),
  }).describe(
    'Internal debug information. This field is not part of the public API and may be removed without notice.',
  ),
  '+': 'reject',
}).describe('Response containing time series data from a metrics source.')

export type ImpactMetricsDataSchema = typeof ImpactMetricsDataSchemaSchema.infer

export const ImpactMetricsConfigSchemaSchema = type({
  id: type('string').describe(
    'The unique ULID identifier for this impact metric configuration. Generated automatically if not provided.',
  ),
  metricName: type('string').describe(
    'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
  ),
  timeRange: type("'hour' | 'day' | 'week' | 'month'").describe(
    'The time range for the metric data.',
  ),
  aggregationMode: type("'rps' | 'count' | 'avg' | 'sum' | 'p95' | 'p99' | 'p50'").describe(
    'The aggregation mode for the metric data.',
  ),
  labelSelectors: type({ '[string]': 'string[]' }).describe(
    'The selected labels and their values for filtering the metric data.',
  ),
  'source?': type("'internal' | 'external'").describe(
    'The Prometheus data source for this metric. Defaults to internal.',
  ),
  displayName: type('string').describe('The human readable display name of the impact metric'),
  yAxisMin: type("'auto' | 'zero'").describe(
    'Whether the chart should begin at zero on the y-axis.',
  ),
  'step?': type("'1m' | '15m' | '3h' | '1d' | null").describe(
    'The step interval for querying metrics data. This is automatically calculated from the timeRange and stored when the metric is created or updated.',
  ),
  'title?': type('string').describe('Optional title for the impact metric chart.'),
  'mode?': type("'read' | 'write'").describe(
    'The access mode for this impact metric configuration: "read" when referenced by a safeguard, "write" otherwise.',
  ),
  '+': 'reject',
}).describe('Describes the configuration for a single impact metric chart.')

export type ImpactMetricsConfigSchema = typeof ImpactMetricsConfigSchemaSchema.infer

export const ImpactMetricsConfigListSchemaSchema = type({
  configs: type(ImpactMetricsConfigSchemaSchema)
    .array()
    .describe('The list of impact metrics configurations.'),
  '+': 'reject',
}).describe('A list of impact metrics configurations for a feature flag.')

export type ImpactMetricsConfigListSchema = typeof ImpactMetricsConfigListSchemaSchema.infer

export const CreateImpactMetricsConfigSchemaSchema = type({
  'id?': type('string').describe(
    'The unique ULID identifier for this impact metric configuration. Generated automatically if not provided.',
  ),
  metricName: type('string').describe(
    'The Prometheus metric series to query. It includes both unleash prefix and metric type and display name',
  ),
  timeRange: type("'hour' | 'day' | 'week' | 'month'").describe(
    'The time range for the metric data.',
  ),
  yAxisMin: type("'auto' | 'zero'").describe(
    'Whether the chart should begin at zero on the y-axis.',
  ),
  aggregationMode: type("'rps' | 'count' | 'avg' | 'sum' | 'p95' | 'p99' | 'p50'").describe(
    'The aggregation mode for the metric data.',
  ),
  labelSelectors: type({ '[string]': 'string[]' }).describe(
    'The selected labels and their values for filtering the metric data.',
  ),
  'title?': type('string').describe('Optional title for the impact metric chart.'),
  'source?': type("'internal' | 'external'").describe(
    'The Prometheus data source for this metric. Defaults to internal.',
  ),
  '+': 'delete',
}).describe('Describes the configuration for a single impact metric chart.')

export type CreateImpactMetricsConfigSchema = typeof CreateImpactMetricsConfigSchemaSchema.infer

export const RegisterImpactMetricSchemaSchema = type({
  name: type('string')
    .and(/^[a-zA-Z_:][a-zA-Z0-9_:]*$/)
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe(
      'The metric name. Must start with a letter or underscore and contain only alphanumerics, underscores or colons.',
    ),
  type: type("'counter' | 'gauge' | 'histogram'").describe('The type of metric to register.'),
  '+': 'reject',
}).describe('Describes a new impact metric to register with a zero initial value.')

export type RegisterImpactMetricSchema = typeof RegisterImpactMetricSchemaSchema.infer

export const ExternalImpactMetricsSourceSchemaSchema = type({
  enabled: type('boolean').describe(
    'Whether the external impact-metrics source is active. When `true`, `url` must be a valid non-empty URL.',
  ),
  'url?': type('string').describe(
    'Base URL of the external impact-metrics source. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests. Required (non-empty, valid URL) when `enabled` is true; an empty string is discarded when `enabled` is false.',
  ),
  '+': 'reject',
}).describe(
  'Configuration for connecting to an external impact-metrics source (any Prometheus-compatible endpoint). A valid URL must be supplied whenever `enabled` is true, including when re-enabling after a previous disable.',
)

export type ExternalImpactMetricsSourceSchema = typeof ExternalImpactMetricsSourceSchemaSchema.infer

export const SetExternalImpactMetricsSourceSchemaSchema = type({
  enabled: type('boolean').describe(
    'Whether the external impact-metrics source is active. When `true`, `url` must be a valid non-empty URL.',
  ),
  'url?': type('string').describe(
    'Base URL of the external impact-metrics source. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests. Required (non-empty, valid URL) when `enabled` is true; an empty string is discarded when `enabled` is false.',
  ),
  '+': 'reject',
}).describe(
  'Configuration for connecting to an external impact-metrics source (any Prometheus-compatible endpoint). A valid URL must be supplied whenever `enabled` is true, including when re-enabling after a previous disable.',
)

export type SetExternalImpactMetricsSourceSchema =
  typeof SetExternalImpactMetricsSourceSchemaSchema.infer

export const ValidateExternalImpactMetricsSourceSchemaSchema = type({
  url: type('string').describe(
    'Base URL of the external impact-metrics source to test. Basic-Auth credentials may be embedded in the URL (e.g. `https://user:pass@metrics.example.com`); they are extracted into an `Authorization` header on outbound requests.',
  ),
  '+': 'reject',
}).describe(
  'Request body for validating an external impact-metrics source URL. The URL is checked on the fly and is not persisted.',
)

export type ValidateExternalImpactMetricsSourceSchema =
  typeof ValidateExternalImpactMetricsSourceSchemaSchema.infer

export const ValidateExternalImpactMetricsSourceResultSchemaSchema = type({
  metrics: type('string[]').describe(
    'List of metric names discovered at the supplied URL. Empty when the URL could not be validated.',
  ),
  'error?': type('string').describe(
    'Human-readable explanation of why the URL could not be validated. Omitted on success.',
  ),
  '+': 'reject',
}).describe(
  'Result of validating an external impact-metrics source URL. The endpoint always returns 200; failures are reported in the `error` field while `metrics` is empty.',
)

export type ValidateExternalImpactMetricsSourceResultSchema =
  typeof ValidateExternalImpactMetricsSourceResultSchemaSchema.infer

export const DetailedInvoicesLineSchemaSchema = type({
  description: type('string').describe('Description of the line item'),
  quantity: type('number').describe('Quantity of the item'),
  'totalAmount?': type('number').describe(
    'Total amount for this line item in minor currency units',
  ),
  currency: type('string').describe('Currency code'),
  lookupKey: type('string').describe('Lookup key identifying the product/pricing'),
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Optional start date for the metered period'),
  'endDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Optional end date for the metered period'),
  'limit?': type('number').describe('Optional limit associated with the line item'),
  'consumption?': type('number').describe('Optional consumption associated with the line item'),
  'unitPrice?': type('number').describe('Unit price for the line item'),
  '+': 'reject',
})

export type DetailedInvoicesLineSchema = typeof DetailedInvoicesLineSchemaSchema.infer

export const DetailedInvoicesSchemaSchema = type({
  'planPrice?': type('number').describe('The plan price'),
  'planCurrency?': type('string').describe('The currency code for the plan price'),
  invoices: type(
    type({
      invoiceDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the invoice was created'),
      'dueDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the invoice is due'),
      'periodStart?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Start of the billing period the invoice covers'),
      'periodEnd?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('End of the billing period the invoice covers'),
      status: type('string').describe('The current status of the invoice'),
      totalAmount: type('number').describe('Total amount for the invoice'),
      subtotal: type('number').describe('Subtotal amount for the invoice'),
      currency: type('string').describe('The currency code for the invoice'),
      taxAmount: type('number').describe('Tax amount for the invoice'),
      taxPercentage: type('number').describe('Tax percentage for the invoice'),
      'invoiceURL?': type('string.url').describe(
        'A URL pointing to where the invoice can be found.',
      ),
      'invoicePDF?': type('string.url').describe('A link to a PDF-version of the invoice.'),
      monthText: type('string').describe('Human-readable month label for the invoice period'),
      mainLines: type(DetailedInvoicesLineSchemaSchema)
        .array()
        .describe('Primary line items (packages, seats, etc.)'),
      usageLines: type(DetailedInvoicesLineSchemaSchema)
        .array()
        .describe('Usage line items (traffic, consumption usage, overages)'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('List of invoices with their line items'),
  '+': 'reject',
}).describe('Detailed invoices response with nested line items')

export type DetailedInvoicesSchema = typeof DetailedInvoicesSchemaSchema.infer

export const MilestoneProgressionSchemaSchema = type({
  sourceMilestone: type('string').describe('The ID of the source milestone'),
  targetMilestone: type('string').describe('The ID of the target milestone'),
  transitionCondition: TransitionConditionSchemaSchema.describe(
    'The condition that triggers the transition',
  ),
  '+': 'reject',
}).describe('A milestone progression configuration')

export type MilestoneProgressionSchema = typeof MilestoneProgressionSchemaSchema.infer

export const ChangeMilestoneProgressionSchemaSchema = type({
  targetMilestone: type('string').describe('The ID of the target milestone'),
  transitionCondition: TransitionConditionSchemaSchema.describe(
    'The condition configuration for the transition',
  ),
  '+': 'delete',
}).describe('Request body to create or update a milestone progression')

export type ChangeMilestoneProgressionSchema = typeof ChangeMilestoneProgressionSchemaSchema.infer

export const ApproveUserAccessRequestSchemaSchema = type({
  rootRole: type('number.integer').describe('The ID of the root role to assign to the new user.'),
  '+': 'reject',
}).describe('The data required to approve a user access request.')

export type ApproveUserAccessRequestSchema = typeof ApproveUserAccessRequestSchemaSchema.infer

export const UserAccessRequestSchemaSchema = type({
  id: type('string').describe('The unique ULID identifier for this user access request.'),
  email: type('string').describe('The email address of the user requesting access.'),
  requestedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time of when the user access was requested.'),
  'imageUrl?': type('string').describe(
    'The URL of the user profile image generated based on the email address.',
  ),
  '+': 'reject',
}).describe('An object describing a user access request.')

export type UserAccessRequestSchema = typeof UserAccessRequestSchemaSchema.infer

export const UserAccessRequestsSchemaSchema = type({
  userAccessRequests: type(UserAccessRequestSchemaSchema)
    .array()
    .describe('A list of user access requests.'),
  '+': 'reject',
}).describe('A response model with a list of user access requests.')

export type UserAccessRequestsSchema = typeof UserAccessRequestsSchemaSchema.infer

export const UserAccessLogEntrySchemaSchema = type({
  user: type({
    id: type('number.integer').describe('The id of the user.'),
    'name?': type('string').describe('The name of the user.'),
    'username?': type('string').describe('The username of the user.'),
    'email?': type('string').describe('The email of the user.'),
    'imageUrl?': type('string').describe(
      'The URL of the user profile image, derived from their email (a Gravatar).',
    ),
    'rootRole?': type('number.integer').describe(
      'The id of the user root role — their current role for active users, or the role they held at removal for removed users. Resolve it against the `rootRoles` list on the response.',
    ),
    '+': 'reject',
  }).describe(
    'The user this entry describes. Mirrors the identity fields of an Unleash user so it can be rendered like any other user reference.',
  ),
  status: type("'added' | 'removed'").describe(
    'Whether the user is currently added to the instance, or has been removed.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the user was added to the instance.'),
  'removedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the user was removed from the instance. Omitted if the user is still active.'),
  'performedBy?': type({
    id: type('number.integer').describe('The id of the acting user.'),
    'name?': type('string').describe('The name of the acting user.'),
    'imageUrl?': type('string').describe('The profile image URL of the acting user.'),
    '+': 'reject',
  }).describe(
    'The user who performed the most recent action on this user (the removal if removed, otherwise the creation). Omitted when the actor is unknown.',
  ),
  '+': 'reject',
}).describe(
  'A single user access log entry: when a user was added to and/or removed from the Unleash instance, the role they held, and who performed the action.',
)

export type UserAccessLogEntrySchema = typeof UserAccessLogEntrySchemaSchema.infer

export const UserAccessLogSchemaSchema = type({
  items: type(UserAccessLogEntrySchemaSchema)
    .array()
    .describe('The list of user access log entries.'),
  total: type('number.integer >= 0').describe('The total number of user access log entries.'),
  '+': 'reject',
}).describe('A paginated list of user access log entries derived from the audit event stream.')

export type UserAccessLogSchema = typeof UserAccessLogSchemaSchema.infer

export const SurveyAnswersSchemaSchema = type({
  '[string]': type(
    type('number').or(
      type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        ).array(),
      ).and(type('unknown[] <= 20')),
    ),
  ).or(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
    ),
  ),
}).describe(
  'Answers keyed by question id of at most 255 characters. Free text is a string, a rating is a number and a multiple choice is a list of strings.',
)

export type SurveyAnswersSchema = typeof SurveyAnswersSchemaSchema.infer

export const CreateSurveyResponseSchemaSchema = type({
  surveyVersion: type('number.integer >= 1').describe(
    'The version of the survey the answers were given to, so responses stay comparable when questions change.',
  ),
  environmentId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The environment the survey was answered in.'),
  'respondentId?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Identifies the respondent across responses.'),
  answers: SurveyAnswersSchemaSchema,
  '+': 'reject',
}).describe('A response to a survey.')

export type CreateSurveyResponseSchema = typeof CreateSurveyResponseSchemaSchema.infer

export const SurveyQuestionSchemaSchema = type(
  type(
    type({
      id: type('string').describe('Identifies the question. Answers are keyed by it.'),
      prompt: type('string').describe('The question shown to the respondent.'),
      required: type('boolean').describe('Whether the respondent must answer the question.'),
      type: "'free-text'",
      '+': 'reject',
    }),
  ).or(
    type({
      id: type('string').describe('Identifies the question. Answers are keyed by it.'),
      prompt: type('string').describe('The question shown to the respondent.'),
      required: type('boolean').describe('Whether the respondent must answer the question.'),
      type: "'rating'",
      scale: type('number.integer >= 2 & number.integer <= 10').describe(
        'The highest rating a respondent can give.',
      ),
      '+': 'reject',
    }),
  ),
)
  .or(
    type({
      id: type('string').describe('Identifies the question. Answers are keyed by it.'),
      prompt: type('string').describe('The question shown to the respondent.'),
      required: type('boolean').describe('Whether the respondent must answer the question.'),
      type: "'multi-choice'",
      options: type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('The options a respondent can choose from.'),
      '+': 'reject',
    }),
  )
  .describe(
    'A question of a survey. Free text is answered with a string, a rating with a number from 1 to the scale and a multiple choice with a list of the options.',
  )

export type SurveyQuestionSchema = typeof SurveyQuestionSchemaSchema.infer

export const SurveyResponseSchemaSchema = type({
  id: type('string').describe('The id of the response.'),
  surveyVersion: type('number.integer >= 1').describe(
    'The version of the survey the answers were given to. Questions may have changed since.',
  ),
  respondentId: type('string | null').describe(
    'Identifies the respondent across responses. Null for anonymous responses.',
  ),
  answers: SurveyAnswersSchemaSchema,
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the response was submitted.'),
  '+': 'reject',
}).describe('A submitted response to a survey.')

export type SurveyResponseSchema = typeof SurveyResponseSchemaSchema.infer

export const SurveyResponsesPageSchemaSchema = type({
  total: type('number.integer >= 0').describe(
    'The number of responses matching the filters, across all pages.',
  ),
  offset: type('number.integer >= 0').describe('The applied number of matching responses skipped.'),
  limit: type('number.integer >= 1').describe('The applied maximum number of responses returned.'),
  responses: type(SurveyResponseSchemaSchema)
    .array()
    .describe('The responses in this page, newest first.'),
  '+': 'reject',
}).describe('The requested page of the responses matching the filters.')

export type SurveyResponsesPageSchema = typeof SurveyResponsesPageSchemaSchema.infer

export const SurveyResponsesSchemaSchema = type({
  surveyName: type('string').describe('The name of the flag that delivers the survey.'),
  project: type('string').describe('The project of the flag that delivers the survey.'),
  archived: type('boolean').describe('Whether the flag that delivers the survey is archived.'),
  survey: type(
    type({
      title: type('string | null').describe(
        'The title of the survey. Null when the survey definition does not set one.',
      ),
      description: type('string | null').describe(
        'The description of the survey. Null when the survey definition does not set one.',
      ),
      questions: type(SurveyQuestionSchemaSchema)
        .array()
        .describe('The current questions of the survey.'),
      '+': 'reject',
    }),
  )
    .or('null')
    .describe(
      'The current definition of the survey, read from the variant payload of the flag. Null when no strategy variant holds a valid survey definition.',
    ),
  page: SurveyResponsesPageSchemaSchema,
  '+': 'reject',
}).describe(
  'A survey with its current questions and its responses matching the filters, newest first.',
)

export type SurveyResponsesSchema = typeof SurveyResponsesSchemaSchema.infer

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
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'view?': "'core'",
    })['~standard'],
  },
  response: { '~standard': ProjectsSchemaSchema['~standard'] },
})

export const postApiAdminProjectsHandler = defineHandler({
  json: { '~standard': CreateProjectSchemaSchema['~standard'] },
  response: { '~standard': ProjectCreatedSchemaSchema['~standard'] },
})

export const postApiAdminProjectsValidateHandler = defineHandler({
  json: { '~standard': ValidateProjectSchemaSchema['~standard'] },
})

export const putApiAdminProjectsProjectIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  json: { '~standard': UpdateProjectSchemaSchema['~standard'] },
})

export const deleteApiAdminProjectsProjectIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
})

export const putApiAdminProjectsProjectIdSettingsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  json: { '~standard': UpdateProjectEnterpriseSettingsSchemaSchema['~standard'] },
})

export const postApiAdminProjectsArchiveProjectIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
})

export const postApiAdminProjectsReviveProjectIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
})

export const getApiAdminProjectsProjectIdAccessHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  response: { '~standard': ProjectAccessSchemaSchema['~standard'] },
})

export const putApiAdminProjectsProjectIdAccessHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  json: { '~standard': ProjectAccessConfigurationSchemaSchema['~standard'] },
})

export const postApiAdminProjectsProjectIdAccessHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  json: { '~standard': ProjectAddAccessSchemaSchema['~standard'] },
})

export const getApiAdminProjectsRolesRoleIdAccessHandler = defineHandler({
  param: { '~standard': type({ roleId: 'string' })['~standard'] },
  response: { '~standard': ProjectRoleUsageSchemaSchema['~standard'] },
})

export const putApiAdminProjectsProjectIdUsersUserIdRolesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', userId: 'string' })['~standard'] },
})

export const deleteApiAdminProjectsProjectIdUsersUserIdRolesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', userId: 'string' })['~standard'] },
})

export const putApiAdminProjectsProjectIdGroupsGroupIdRolesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', groupId: 'string' })['~standard'] },
})

export const deleteApiAdminProjectsProjectIdGroupsGroupIdRolesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', groupId: 'string' })['~standard'] },
})

export const postApiAdminProjectsProjectIdFeaturesFeatureNameChangeProjectHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', featureName: 'string' })['~standard'] },
  json: { '~standard': ChangeProjectSchemaSchema['~standard'] },
})

export const getApiAdminPermissionsHandler = defineHandler({
  response: { '~standard': AdminPermissionsSchemaSchema['~standard'] },
})

export const getApiAdminMetricsRpsHandler = defineHandler({
  response: { '~standard': RequestsPerSecondSegmentedSchemaSchema['~standard'] },
})

export const getApiAdminMetricsTrafficHandler = defineHandler({
  query: {
    '~standard': type({
      grouping: "'daily' | 'monthly'",
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': TrafficUsageDataSegmentedCombinedSchemaSchema['~standard'] },
})

export const getApiAdminMetricsConnectionHandler = defineHandler({
  query: {
    '~standard': type({
      grouping: "'daily' | 'monthly'",
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': MeteredConnectionsSchemaSchema['~standard'] },
})

export const getApiAdminMetricsRequestHandler = defineHandler({
  query: {
    '~standard': type({
      grouping: "'daily' | 'monthly'",
      from: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      to: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': MeteredRequestsSchemaSchema['~standard'] },
})

export const getApiAdminNotificationsHandler = defineHandler({
  response: { '~standard': NotificationsSchemaSchema['~standard'] },
})

export const postApiAdminNotificationsReadHandler = defineHandler({
  json: { '~standard': MarkNotificationsAsReadSchemaSchema['~standard'] },
})

export const getApiAdminInsightsLifecycleHandler = defineHandler({
  query: { '~standard': type({ 'projects?': 'string' })['~standard'] },
  response: { '~standard': LifecycleTrendsSchemaSchema['~standard'] },
})

export const getApiAdminInsightsHandler = defineHandler({
  query: { '~standard': type({ 'from?': 'string', 'to?': 'string' })['~standard'] },
  response: { '~standard': InstanceInsightsSchemaSchema['~standard'] },
})

export const putApiAdminEmailSubscriptionSubscriptionHandler = defineHandler({
  param: { '~standard': type({ subscription: 'string' })['~standard'] },
})

export const deleteApiAdminEmailSubscriptionSubscriptionHandler = defineHandler({
  param: { '~standard': type({ subscription: 'string' })['~standard'] },
})

export const getApiAdminLicensedUsersHandler = defineHandler({
  response: { '~standard': LicensedUsersSchemaSchema['~standard'] },
})

export const postApiClientMetricsEdgeHandler = defineHandler({
  json: { '~standard': EdgeInstanceDataSchemaSchema['~standard'] },
})

export const postApiClientEdgeLicensingHeartbeatHandler = defineHandler({
  response: { '~standard': EdgeLicenseStateSchemaSchema['~standard'] },
})

export const postApiAdminFeaturesValidateHandler = defineHandler({
  json: { '~standard': ValidateFeatureSchemaSchema['~standard'] },
})

export const getApiAdminFeaturesFeatureNameTagsHandler = defineHandler({
  param: { '~standard': type({ featureName: 'string' })['~standard'] },
  response: { '~standard': TagsSchemaSchema['~standard'] },
})

export const putApiAdminFeaturesFeatureNameTagsHandler = defineHandler({
  param: { '~standard': type({ featureName: 'string' })['~standard'] },
  json: { '~standard': UpdateTagsSchemaSchema['~standard'] },
  response: { '~standard': TagsSchemaSchema['~standard'] },
})

export const postApiAdminFeaturesFeatureNameTagsHandler = defineHandler({
  param: { '~standard': type({ featureName: 'string' })['~standard'] },
  json: { '~standard': TagSchemaSchema['~standard'] },
  response: { '~standard': TagSchemaSchema['~standard'] },
})

export const deleteApiAdminFeaturesFeatureNameTagsTypeValueHandler = defineHandler({
  param: {
    '~standard': type({ featureName: 'string', type: 'string', value: 'string' })['~standard'],
  },
})

export const getApiAdminFeatureTypesHandler = defineHandler({
  response: { '~standard': FeatureTypesSchemaSchema['~standard'] },
})

export const putApiAdminFeatureTypesIdLifetimeHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UpdateFeatureTypeLifetimeSchemaSchema['~standard'] },
  response: { '~standard': FeatureTypeSchemaSchema['~standard'] },
})

export const deleteApiAdminArchiveFeatureNameHandler = defineHandler({
  param: { '~standard': type({ featureName: 'string' })['~standard'] },
})

export const postApiAdminArchiveReviveFeatureNameHandler = defineHandler({
  param: { '~standard': type({ featureName: 'string' })['~standard'] },
})

export const getApiAdminStrategiesHandler = defineHandler({
  response: { '~standard': StrategiesSchemaSchema['~standard'] },
})

export const postApiAdminStrategiesHandler = defineHandler({
  json: { '~standard': CreateStrategySchemaSchema['~standard'] },
  response: { '~standard': StrategySchemaSchema['~standard'] },
})

export const getApiAdminStrategiesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': StrategySchemaSchema['~standard'] },
})

export const putApiAdminStrategiesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': UpdateStrategySchemaSchema['~standard'] },
})

export const deleteApiAdminStrategiesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
})

export const postApiAdminStrategiesStrategyNameDeprecateHandler = defineHandler({
  param: { '~standard': type({ strategyName: 'string' })['~standard'] },
})

export const postApiAdminStrategiesStrategyNameReactivateHandler = defineHandler({
  param: { '~standard': type({ strategyName: 'string' })['~standard'] },
})

export const getApiAdminEventsHandler = defineHandler({
  query: { '~standard': type({ 'project?': 'string' })['~standard'] },
  response: { '~standard': EventsSchemaSchema['~standard'] },
})

export const getApiAdminEventsFeatureNameHandler = defineHandler({
  param: { '~standard': type({ featureName: 'string' })['~standard'] },
  response: { '~standard': FeatureEventsSchemaSchema['~standard'] },
})

export const getApiAdminEventCreatorsHandler = defineHandler({
  response: { '~standard': EventCreatorsSchemaSchema['~standard'] },
})

export const postApiAdminPlaygroundHandler = defineHandler({
  json: { '~standard': PlaygroundRequestSchemaSchema['~standard'] },
  response: { '~standard': PlaygroundResponseSchemaSchema['~standard'] },
})

export const postApiAdminPlaygroundAdvancedHandler = defineHandler({
  json: { '~standard': AdvancedPlaygroundRequestSchemaSchema['~standard'] },
  response: { '~standard': AdvancedPlaygroundResponseSchemaSchema['~standard'] },
})

export const postApiAdminPlaygroundFeaturesFeatureNameHandler = defineHandler({
  param: { '~standard': type({ featureName: 'string' })['~standard'] },
  json: { '~standard': PlaygroundFeatureRequestSchemaSchema['~standard'] },
  response: { '~standard': PlaygroundFeatureResponseSchemaSchema['~standard'] },
})

export const getApiAdminMetricsUnknownFlagsHandler = defineHandler({
  response: { '~standard': UnknownFlagsResponseSchemaSchema['~standard'] },
})

export const getApiAdminMetricsApplicationsAppNameHandler = defineHandler({
  param: { '~standard': type({ appName: 'string' })['~standard'] },
  response: { '~standard': ApplicationSchemaSchema['~standard'] },
})

export const postApiAdminMetricsApplicationsAppNameHandler = defineHandler({
  param: { '~standard': type({ appName: 'string' })['~standard'] },
  json: { '~standard': CreateApplicationSchemaSchema['~standard'] },
})

export const deleteApiAdminMetricsApplicationsAppNameHandler = defineHandler({
  param: { '~standard': type({ appName: 'string' })['~standard'] },
})

export const getApiAdminMetricsApplicationsHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'offset?': 'string',
      'limit?': 'string',
      'sortBy?': 'string',
      'sortOrder?': 'string',
    })['~standard'],
  },
  response: { '~standard': ApplicationsSchemaSchema['~standard'] },
})

export const getApiAdminMetricsApplicationsAppNameOverviewHandler = defineHandler({
  param: { '~standard': type({ appName: 'string' })['~standard'] },
  response: { '~standard': ApplicationOverviewSchemaSchema['~standard'] },
})

export const getApiAdminMetricsInstancesAppNameEnvironmentEnvironmentHandler = defineHandler({
  param: { '~standard': type({ appName: 'string', environment: 'string' })['~standard'] },
  response: { '~standard': ApplicationEnvironmentInstancesSchemaSchema['~standard'] },
})

export const getApiAdminMetricsSdksOutdatedHandler = defineHandler({
  response: { '~standard': OutdatedSdksSchemaSchema['~standard'] },
})

export const getApiAdminClientMetricsFeaturesNameRawHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': FeatureMetricsSchemaSchema['~standard'] },
})

export const getApiAdminClientMetricsFeaturesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': FeatureUsageSchemaSchema['~standard'] },
})

export const getApiAdminUserHandler = defineHandler({
  response: { '~standard': MeSchemaSchema['~standard'] },
})

export const getApiAdminUserProfileHandler = defineHandler({
  response: { '~standard': ProfileSchemaSchema['~standard'] },
})

export const postApiAdminUserChangePasswordHandler = defineHandler({
  json: { '~standard': PasswordSchemaSchema['~standard'] },
})

export const getApiAdminUserRolesHandler = defineHandler({
  query: { '~standard': type({ 'projectId?': 'string' })['~standard'] },
  response: { '~standard': RolesSchemaSchema['~standard'] },
})

export const getApiAdminUserTokensHandler = defineHandler({
  response: { '~standard': PatsSchemaSchema['~standard'] },
})

export const postApiAdminUserTokensHandler = defineHandler({
  json: { '~standard': CreatePatSchemaSchema['~standard'] },
  response: { '~standard': PatSchemaSchema['~standard'] },
})

export const deleteApiAdminUserTokensIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getApiAdminUiConfigHandler = defineHandler({
  response: { '~standard': UiConfigSchemaSchema['~standard'] },
})

export const postApiAdminUiConfigCorsHandler = defineHandler({
  json: { '~standard': SetCorsSchemaSchema['~standard'] },
})

export const getApiAdminContextHandler = defineHandler({
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  response: { '~standard': ContextFieldsSchemaSchema['~standard'] },
})

export const postApiAdminContextHandler = defineHandler({
  json: { '~standard': CreateContextFieldSchemaSchema['~standard'] },
  response: { '~standard': ContextFieldSchemaSchema['~standard'] },
})

export const getApiAdminContextContextFieldHandler = defineHandler({
  param: { '~standard': type({ contextField: 'string' })['~standard'] },
  response: { '~standard': ContextFieldSchemaSchema['~standard'] },
})

export const putApiAdminContextContextFieldHandler = defineHandler({
  param: { '~standard': type({ contextField: 'string' })['~standard'] },
  json: { '~standard': UpdateContextFieldSchemaSchema['~standard'] },
})

export const deleteApiAdminContextContextFieldHandler = defineHandler({
  param: { '~standard': type({ contextField: 'string' })['~standard'] },
})

export const getApiAdminContextContextFieldStrategiesHandler = defineHandler({
  param: { '~standard': type({ contextField: 'string' })['~standard'] },
  response: { '~standard': ContextFieldStrategiesSchemaSchema['~standard'] },
})

export const postApiAdminContextContextFieldLegalValuesHandler = defineHandler({
  param: { '~standard': type({ contextField: 'string' })['~standard'] },
  json: { '~standard': LegalValueSchemaSchema['~standard'] },
})

export const deleteApiAdminContextContextFieldLegalValuesLegalValueHandler = defineHandler({
  param: { '~standard': type({ contextField: 'string', legalValue: 'string' })['~standard'] },
})

export const postApiAdminContextValidateHandler = defineHandler({
  json: { '~standard': NameSchemaSchema['~standard'] },
})

export const postApiAdminFeaturesBatchExportHandler = defineHandler({
  json: { '~standard': ExportQuerySchemaSchema['~standard'] },
  response: { '~standard': ExportResultSchemaSchema['~standard'] },
})

export const postApiAdminFeaturesBatchValidateHandler = defineHandler({
  json: { '~standard': ImportTogglesSchemaSchema['~standard'] },
  response: { '~standard': ImportTogglesValidateSchemaSchema['~standard'] },
})

export const postApiAdminFeaturesBatchImportHandler = defineHandler({
  json: { '~standard': ImportTogglesSchemaSchema['~standard'] },
})

export const getApiAdminTagsHandler = defineHandler({
  response: { '~standard': TagsSchemaSchema['~standard'] },
})

export const postApiAdminTagsHandler = defineHandler({
  json: { '~standard': CreateTagSchemaSchema['~standard'] },
  response: { '~standard': TagWithVersionSchemaSchema['~standard'] },
})

export const getApiAdminTagsTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
  response: { '~standard': TagsSchemaSchema['~standard'] },
})

export const getApiAdminTagsTypeValueHandler = defineHandler({
  param: { '~standard': type({ type: 'string', value: 'string' })['~standard'] },
  response: { '~standard': TagWithVersionSchemaSchema['~standard'] },
})

export const deleteApiAdminTagsTypeValueHandler = defineHandler({
  param: { '~standard': type({ type: 'string', value: 'string' })['~standard'] },
})

export const postApiAdminTagsTypeValueRenameHandler = defineHandler({
  param: { '~standard': type({ type: 'string', value: 'string' })['~standard'] },
  json: { '~standard': RenameTagSchemaSchema['~standard'] },
  response: { '~standard': TagWithVersionSchemaSchema['~standard'] },
})

export const getApiAdminTagTypesHandler = defineHandler({
  response: { '~standard': TagTypesSchemaSchema['~standard'] },
})

export const postApiAdminTagTypesHandler = defineHandler({
  json: { '~standard': TagTypeSchemaSchema['~standard'] },
  response: { '~standard': TagTypeSchemaSchema['~standard'] },
})

export const postApiAdminTagTypesValidateHandler = defineHandler({
  json: { '~standard': TagTypeSchemaSchema['~standard'] },
  response: { '~standard': ValidateTagTypeSchemaSchema['~standard'] },
})

export const getApiAdminTagTypesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': TagTypeSchemaSchema['~standard'] },
})

export const putApiAdminTagTypesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': UpdateTagTypeSchemaSchema['~standard'] },
})

export const deleteApiAdminTagTypesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
})

export const getApiAdminTagTypesNameValuesHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'limit?': 'string', 'offset?': 'string' })['~standard'] },
  response: { '~standard': TagValuesUsageSchemaSchema['~standard'] },
})

export const getApiAdminAddonsHandler = defineHandler({
  query: { '~standard': type({ 'project?': 'string' })['~standard'] },
  response: { '~standard': AddonsSchemaSchema['~standard'] },
})

export const postApiAdminAddonsHandler = defineHandler({
  json: { '~standard': AddonCreateUpdateSchemaSchema['~standard'] },
  response: { '~standard': AddonSchemaSchema['~standard'] },
})

export const getApiAdminAddonsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AddonSchemaSchema['~standard'] },
})

export const putApiAdminAddonsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AddonCreateUpdateSchemaSchema['~standard'] },
  response: { '~standard': AddonSchemaSchema['~standard'] },
})

export const deleteApiAdminAddonsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApiAdminAddonsIdEventsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'limit?': 'string', 'offset?': 'string' })['~standard'] },
  response: { '~standard': IntegrationEventsSchemaSchema['~standard'] },
})

export const getApiAdminApiTokensHandler = defineHandler({
  query: { '~standard': type({ 'appName?': type('string').and(/^IS:.+$/) })['~standard'] },
  response: { '~standard': ApiTokensSchemaSchema['~standard'] },
})

export const postApiAdminApiTokensHandler = defineHandler({
  json: { '~standard': CreateApiTokenSchemaSchema['~standard'] },
  response: { '~standard': ApiTokenSchemaSchema['~standard'] },
})

export const getApiAdminApiTokensNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': ApiTokensSchemaSchema['~standard'] },
})

export const putApiAdminApiTokensTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  json: { '~standard': UpdateApiTokenSchemaSchema['~standard'] },
})

export const deleteApiAdminApiTokensTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
})

export const getApiAdminUserAdminInactiveHandler = defineHandler({
  response: { '~standard': InactiveUsersSchemaSchema['~standard'] },
})

export const postApiAdminUserAdminInactiveDeleteHandler = defineHandler({
  json: { '~standard': IdsSchemaSchema['~standard'] },
})

export const deleteApiAdminUserAdminInactiveDeleteHandler = defineHandler({})

export const postApiAdminUserAdminValidatePasswordHandler = defineHandler({
  json: { '~standard': PasswordSchemaSchema['~standard'] },
})

export const postApiAdminUserAdminIdChangePasswordHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PasswordSchemaSchema['~standard'] },
})

export const postApiAdminUserAdminResetPasswordHandler = defineHandler({
  json: { '~standard': IdSchemaSchema['~standard'] },
  response: { '~standard': ResetPasswordSchemaSchema['~standard'] },
})

export const getApiAdminUserAdminHandler = defineHandler({
  response: { '~standard': UsersSchemaSchema['~standard'] },
})

export const postApiAdminUserAdminHandler = defineHandler({
  json: { '~standard': CreateUserSchemaSchema['~standard'] },
  response: { '~standard': CreateUserResponseSchemaSchema['~standard'] },
})

export const getApiAdminUserAdminSearchHandler = defineHandler({
  query: { '~standard': type({ 'q?': 'string' })['~standard'] },
  response: { '~standard': UsersSearchSchemaSchema['~standard'] },
})

export const getApiAdminUserAdminAccessHandler = defineHandler({
  response: { '~standard': UsersGroupsBaseSchemaSchema['~standard'] },
})

export const getApiAdminUserAdminAdminCountHandler = defineHandler({
  response: { '~standard': AdminCountSchemaSchema['~standard'] },
})

export const getApiAdminUserAdminIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': UserSchemaSchema['~standard'] },
})

export const putApiAdminUserAdminIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': UpdateUserSchemaSchema['~standard'] },
  response: { '~standard': CreateUserResponseSchemaSchema['~standard'] },
})

export const deleteApiAdminUserAdminIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const deleteApiAdminUserAdminScimUsersHandler = defineHandler({})

export const postApiAdminFeedbackHandler = defineHandler({
  json: { '~standard': FeedbackCreateSchemaSchema['~standard'] },
  response: { '~standard': FeedbackResponseSchemaSchema['~standard'] },
})

export const putApiAdminFeedbackIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': FeedbackUpdateSchemaSchema['~standard'] },
  response: { '~standard': FeedbackResponseSchemaSchema['~standard'] },
})

export const getApiAdminProjectsProjectIdOverviewHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  response: { '~standard': ProjectOverviewSchemaSchema['~standard'] },
})

export const getApiAdminProjectsProjectIdDoraHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  response: { '~standard': ProjectDoraMetricsSchemaSchema['~standard'] },
})

export const getApiAdminProjectsProjectIdApplicationsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'query?': 'string',
      'offset?': 'string',
      'limit?': 'string',
      'sortBy?': 'string',
      'sortOrder?': 'string',
    })['~standard'],
  },
  response: { '~standard': ProjectApplicationsSchemaSchema['~standard'] },
})

export const getApiAdminProjectsProjectIdFlagCreatorsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  response: { '~standard': ProjectFlagCreatorsSchemaSchema['~standard'] },
})

export const getApiAdminProjectsProjectIdSdksOutdatedHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  response: { '~standard': OutdatedSdksSchemaSchema['~standard'] },
})

export const getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', featureName: 'string', environment: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': FeatureEnvironmentSchemaSchema['~standard'] },
  })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOffHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', featureName: 'string', environment: 'string' })[
        '~standard'
      ],
    },
  })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOnHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', featureName: 'string', environment: 'string' })[
        '~standard'
      ],
    },
  })

export const postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOnHandler =
  defineHandler({
    param: { '~standard': type({ projectId: 'string', environment: 'string' })['~standard'] },
    json: { '~standard': BulkToggleFeaturesSchemaSchema['~standard'] },
  })

export const postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOffHandler =
  defineHandler({
    param: { '~standard': type({ projectId: 'string', environment: 'string' })['~standard'] },
    json: { '~standard': BulkToggleFeaturesSchemaSchema['~standard'] },
  })

export const getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', featureName: 'string', environment: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': FeatureStrategySchemaSchema['~standard'] },
  })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', featureName: 'string', environment: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': CreateFeatureStrategySchemaSchema['~standard'] },
    response: { '~standard': FeatureStrategySchemaSchema['~standard'] },
  })

export const getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        featureName: 'string',
        environment: 'string',
        strategyId: 'string',
      })['~standard'],
    },
    response: { '~standard': FeatureStrategySchemaSchema['~standard'] },
  })

export const putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        featureName: 'string',
        environment: 'string',
        strategyId: 'string',
      })['~standard'],
    },
    json: { '~standard': UpdateFeatureStrategySchemaSchema['~standard'] },
    response: { '~standard': FeatureStrategySchemaSchema['~standard'] },
  })

export const deleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        featureName: 'string',
        environment: 'string',
        strategyId: 'string',
      })['~standard'],
    },
  })

export const patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        projectId: 'string',
        featureName: 'string',
        environment: 'string',
        strategyId: 'string',
      })['~standard'],
    },
    json: { '~standard': PatchesSchemaSchema['~standard'] },
    response: { '~standard': FeatureStrategySchemaSchema['~standard'] },
  })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesSetSortOrderHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', featureName: 'string', environment: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': SetStrategySortOrderSchemaSchema['~standard'] },
  })

export const getApiAdminProjectsProjectIdFeaturesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  query: { '~standard': type({ 'view?': "'core'" })['~standard'] },
  response: { '~standard': ProjectFeaturesSchemaSchema['~standard'] },
})

export const postApiAdminProjectsProjectIdFeaturesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  json: { '~standard': CreateFeatureSchemaSchema['~standard'] },
  response: { '~standard': FeatureSchemaSchema['~standard'] },
})

export const postApiAdminProjectsProjectIdFeaturesFeatureNameCloneHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', featureName: 'string' })['~standard'] },
  json: { '~standard': CloneFeatureSchemaSchema['~standard'] },
  response: { '~standard': FeatureSchemaSchema['~standard'] },
})

export const getApiAdminProjectsProjectIdFeaturesFeatureNameHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', featureName: 'string' })['~standard'] },
  response: { '~standard': FeatureSchemaSchema['~standard'] },
})

export const putApiAdminProjectsProjectIdFeaturesFeatureNameHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', featureName: 'string' })['~standard'] },
  json: { '~standard': UpdateFeatureSchemaSchema['~standard'] },
  response: { '~standard': FeatureSchemaSchema['~standard'] },
})

export const deleteApiAdminProjectsProjectIdFeaturesFeatureNameHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', featureName: 'string' })['~standard'] },
})

export const patchApiAdminProjectsProjectIdFeaturesFeatureNameHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', featureName: 'string' })['~standard'] },
  json: { '~standard': PatchesSchemaSchema['~standard'] },
  response: { '~standard': FeatureSchemaSchema['~standard'] },
})

export const postApiAdminProjectsProjectIdStaleHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  json: { '~standard': BatchStaleSchemaSchema['~standard'] },
})

export const putApiAdminProjectsProjectIdTagsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  json: { '~standard': TagsBulkAddSchemaSchema['~standard'] },
})

export const postApiAdminProjectsProjectIdFeaturesChildDependenciesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', child: 'string' })['~standard'] },
  json: { '~standard': CreateDependentFeatureSchemaSchema['~standard'] },
})

export const deleteApiAdminProjectsProjectIdFeaturesChildDependenciesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', child: 'string' })['~standard'] },
})

export const deleteApiAdminProjectsProjectIdFeaturesChildDependenciesParentHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', child: 'string', parent: 'string' })['~standard'],
  },
})

export const getApiAdminProjectsProjectIdFeaturesChildParentsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', child: 'string' })['~standard'] },
  response: { '~standard': ParentFeatureOptionsSchemaSchema['~standard'] },
})

export const getApiAdminProjectsProjectIdFeaturesParentParentVariantsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', parent: 'string' })['~standard'] },
  response: { '~standard': ParentVariantOptionsSchemaSchema['~standard'] },
})

export const getApiAdminProjectsProjectIdDependenciesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  response: { '~standard': DependenciesExistSchemaSchema['~standard'] },
})

export const postApiAdminProjectsProjectIdEnvironmentsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  json: { '~standard': ProjectEnvironmentSchemaSchema['~standard'] },
})

export const deleteApiAdminProjectsProjectIdEnvironmentsEnvironmentHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', environment: 'string' })['~standard'] },
})

export const postApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategyHandler =
  defineHandler({
    param: { '~standard': type({ projectId: 'string', environment: 'string' })['~standard'] },
    json: { '~standard': CreateFeatureStrategySchemaSchema['~standard'] },
    response: { '~standard': CreateFeatureStrategySchemaSchema['~standard'] },
  })

export const getApiAdminProjectsProjectIdHealthReportHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  response: { '~standard': HealthReportSchemaSchema['~standard'] },
})

export const getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', featureName: 'string', environment: 'string' })[
        '~standard'
      ],
    },
    response: { '~standard': FeatureVariantsSchemaSchema['~standard'] },
  })

export const putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', featureName: 'string', environment: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': VariantsSchemaSchema['~standard'] },
    response: { '~standard': FeatureVariantsSchemaSchema['~standard'] },
  })

export const patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', featureName: 'string', environment: 'string' })[
        '~standard'
      ],
    },
    json: { '~standard': PatchesSchemaSchema['~standard'] },
    response: { '~standard': FeatureVariantsSchemaSchema['~standard'] },
  })

export const putApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatchHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', featureName: 'string' })['~standard'] },
  json: { '~standard': PushVariantsSchemaSchema['~standard'] },
  response: { '~standard': FeatureVariantsSchemaSchema['~standard'] },
})

export const getApiAdminProjectsProjectIdApiTokensHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  response: { '~standard': ApiTokensSchemaSchema['~standard'] },
})

export const postApiAdminProjectsProjectIdApiTokensHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  json: { '~standard': CreateProjectApiTokenSchemaSchema['~standard'] },
  response: { '~standard': ApiTokenSchemaSchema['~standard'] },
})

export const deleteApiAdminProjectsProjectIdApiTokensTokenHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', token: 'string' })['~standard'] },
})

export const postApiAdminProjectsProjectIdDeleteHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  json: { '~standard': BatchFeaturesSchemaSchema['~standard'] },
})

export const postApiAdminProjectsProjectIdReviveHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  json: { '~standard': BatchFeaturesSchemaSchema['~standard'] },
})

export const postApiAdminProjectsProjectIdArchiveValidateHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  json: { '~standard': BatchFeaturesSchemaSchema['~standard'] },
  response: { '~standard': ValidateArchiveFeaturesSchemaSchema['~standard'] },
})

export const postApiAdminProjectsProjectIdArchiveHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  json: { '~standard': BatchFeaturesSchemaSchema['~standard'] },
})

export const getApiAdminProjectsProjectIdInsightsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  response: { '~standard': ProjectInsightsSchemaSchema['~standard'] },
})

export const getApiAdminProjectsProjectIdStatusHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  response: { '~standard': ProjectStatusSchemaSchema['~standard'] },
})

export const getApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', featureName: 'string' })['~standard'] },
  response: { '~standard': FeatureLifecycleSchemaSchema['~standard'] },
})

export const postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleCompleteHandler =
  defineHandler({
    param: { '~standard': type({ projectId: 'string', featureName: 'string' })['~standard'] },
    json: { '~standard': FeatureLifecycleCompletedSchemaSchema['~standard'] },
  })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncompleteHandler =
  defineHandler({
    param: { '~standard': type({ projectId: 'string', featureName: 'string' })['~standard'] },
  })

export const postApiAdminProjectsProjectIdFeaturesFeatureNameLinkHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', featureName: 'string' })['~standard'] },
  json: { '~standard': LinkSchemaSchema['~standard'] },
})

export const putApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', featureName: 'string', linkId: 'string' })[
      '~standard'
    ],
  },
  json: { '~standard': LinkSchemaSchema['~standard'] },
})

export const deleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdHandler = defineHandler({
  param: {
    '~standard': type({ projectId: 'string', featureName: 'string', linkId: 'string' })[
      '~standard'
    ],
  },
})

export const getApiAdminProjectsProjectIdContextHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  query: { '~standard': type({ 'include?': 'string' })['~standard'] },
  response: { '~standard': ContextFieldsSchemaSchema['~standard'] },
})

export const postApiAdminProjectsProjectIdContextHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  json: { '~standard': CreateContextFieldSchemaSchema['~standard'] },
  response: { '~standard': ContextFieldSchemaSchema['~standard'] },
})

export const getApiAdminProjectsProjectIdContextContextFieldHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', contextField: 'string' })['~standard'] },
  response: { '~standard': ContextFieldSchemaSchema['~standard'] },
})

export const putApiAdminProjectsProjectIdContextContextFieldHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', contextField: 'string' })['~standard'] },
  json: { '~standard': UpdateContextFieldSchemaSchema['~standard'] },
})

export const deleteApiAdminProjectsProjectIdContextContextFieldHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', contextField: 'string' })['~standard'] },
})

export const getApiAdminProjectsProjectIdContextContextFieldStrategiesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', contextField: 'string' })['~standard'] },
  response: { '~standard': ContextFieldStrategiesSchemaSchema['~standard'] },
})

export const postApiAdminProjectsProjectIdContextContextFieldLegalValuesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', contextField: 'string' })['~standard'] },
  json: { '~standard': LegalValueSchemaSchema['~standard'] },
})

export const deleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValueHandler =
  defineHandler({
    param: {
      '~standard': type({ projectId: 'string', contextField: 'string', legalValue: 'string' })[
        '~standard'
      ],
    },
  })

export const postApiAdminProjectsProjectIdContextValidateHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  json: { '~standard': NameSchemaSchema['~standard'] },
})

export const getApiAdminProjectsProjectIdAddonsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  response: { '~standard': AddonsSchemaSchema['~standard'] },
})

export const postApiAdminProjectsProjectIdAddonsHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  json: { '~standard': AddonCreateUpdateSchemaSchema['~standard'] },
  response: { '~standard': AddonSchemaSchema['~standard'] },
})

export const putApiAdminProjectsProjectIdAddonsIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', id: 'string' })['~standard'] },
  json: { '~standard': AddonCreateUpdateSchemaSchema['~standard'] },
  response: { '~standard': AddonSchemaSchema['~standard'] },
})

export const getApiAdminLifecycleCountHandler = defineHandler({
  response: { '~standard': FeatureLifecycleCountSchemaSchema['~standard'] },
})

export const getApiAdminPersonalDashboardHandler = defineHandler({
  response: { '~standard': PersonalDashboardSchemaSchema['~standard'] },
})

export const getApiAdminPersonalDashboardProjectIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  response: { '~standard': PersonalDashboardProjectDetailsSchemaSchema['~standard'] },
})

export const getApiAdminEnvironmentsHandler = defineHandler({
  response: { '~standard': EnvironmentsSchemaSchema['~standard'] },
})

export const getApiAdminEnvironmentsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': EnvironmentSchemaSchema['~standard'] },
})

export const getApiAdminEnvironmentsProjectProjectIdHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
  response: { '~standard': EnvironmentsProjectSchemaSchema['~standard'] },
})

export const putApiAdminEnvironmentsSortOrderHandler = defineHandler({
  json: { '~standard': SortOrderSchemaSchema['~standard'] },
})

export const postApiAdminEnvironmentsNameOnHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
})

export const postApiAdminEnvironmentsNameOffHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
})

export const postApiAdminSplashIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SplashResponseSchemaSchema['~standard'] },
})

export const postApiAdminConstraintsValidateHandler = defineHandler({
  json: { '~standard': ConstraintSchemaSchema['~standard'] },
})

export const getApiAdminInviteLinkTokensHandler = defineHandler({
  response: { '~standard': PublicSignupTokensSchemaSchema['~standard'] },
})

export const postApiAdminInviteLinkTokensHandler = defineHandler({
  json: { '~standard': PublicSignupTokenCreateSchemaSchema['~standard'] },
  response: { '~standard': PublicSignupTokenSchemaSchema['~standard'] },
})

export const getApiAdminInviteLinkTokensTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  response: { '~standard': PublicSignupTokenSchemaSchema['~standard'] },
})

export const putApiAdminInviteLinkTokensTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  json: { '~standard': PublicSignupTokenUpdateSchemaSchema['~standard'] },
  response: { '~standard': PublicSignupTokenSchemaSchema['~standard'] },
})

export const getApiAdminInstanceAdminStatisticsCsvHandler = defineHandler({})

export const getApiAdminInstanceAdminStatisticsHandler = defineHandler({
  response: { '~standard': InstanceAdminStatsSchemaSchema['~standard'] },
})

export const postApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', featureName: 'string' })['~standard'] },
})

export const deleteApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string', featureName: 'string' })['~standard'] },
})

export const postApiAdminProjectsProjectIdFavoritesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
})

export const deleteApiAdminProjectsProjectIdFavoritesHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
})

export const postApiAdminSegmentsValidateHandler = defineHandler({
  json: { '~standard': NameSchemaSchema['~standard'] },
})

export const getApiAdminSegmentsStrategiesStrategyIdHandler = defineHandler({
  param: { '~standard': type({ strategyId: 'string' })['~standard'] },
  response: { '~standard': SegmentsSchemaSchema['~standard'] },
})

export const postApiAdminSegmentsStrategiesHandler = defineHandler({
  json: { '~standard': UpdateFeatureStrategySegmentsSchemaSchema['~standard'] },
  response: { '~standard': UpdateFeatureStrategySegmentsSchemaSchema['~standard'] },
})

export const getApiAdminSegmentsIdStrategiesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': SegmentStrategiesSchemaSchema['~standard'] },
})

export const getApiAdminSegmentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AdminSegmentSchemaSchema['~standard'] },
})

export const putApiAdminSegmentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': UpsertSegmentSchemaSchema['~standard'] },
})

export const deleteApiAdminSegmentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getApiAdminSegmentsHandler = defineHandler({
  response: { '~standard': SegmentsSchemaSchema['~standard'] },
})

export const postApiAdminSegmentsHandler = defineHandler({
  json: { '~standard': UpsertSegmentSchemaSchema['~standard'] },
  response: { '~standard': AdminSegmentSchemaSchema['~standard'] },
})

export const getApiAdminMaintenanceHandler = defineHandler({
  response: { '~standard': MaintenanceSchemaSchema['~standard'] },
})

export const postApiAdminMaintenanceHandler = defineHandler({
  json: { '~standard': ToggleMaintenanceSchemaSchema['~standard'] },
})

export const getApiAdminTelemetrySettingsHandler = defineHandler({
  response: { '~standard': TelemetrySettingsSchemaSchema['~standard'] },
})

export const getApiAdminSearchFeaturesHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'project?': type('string').and(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
      'state?': type('string').and(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
      'lifecycle?': type('string').and(
        /^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/,
      ),
      'type?': type('string').and(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
      'createdBy?': type('string').and(
        /^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/,
      ),
      'tag?': type('string').and(
        /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):([^:,]+:.+?)(,\s*[^:,]+:.+?)*$/,
      ),
      'segment?': type('string').and(
        /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):(.*?)(,([a-zA-Z0-9_]+))*$/,
      ),
      'status?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': 'string',
      'limit?': 'string',
      'sortBy?': 'string',
      'sortOrder?': "'asc' | 'desc'",
      'favoritesFirst?': 'string',
      'archived?': type('string').and(/^IS:(true|false)$/),
      'favorite?': type('string').and(/^(IS|IS_ANY_OF):(true|false)(,(true|false))*$/),
      'createdAt?': type('string').and(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/),
      'lastSeenAt?': type('string').and(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/),
    })['~standard'],
  },
  response: { '~standard': SearchFeaturesSchemaSchema['~standard'] },
})

export const getApiAdminSearchEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'id?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/),
      'groupId?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/),
      'feature?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
      'project?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
      'type?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
      'createdBy?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
      'from?': type('string').and(/^(IS):\d{4}-\d{2}-\d{2}$/),
      'to?': type('string').and(/^(IS):\d{4}-\d{2}-\d{2}$/),
      'offset?': 'string',
      'limit?': 'string',
      'environment?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
    })['~standard'],
  },
  response: { '~standard': EventSearchResponseSchemaSchema['~standard'] },
})

export const getApiAdminFlagCreatorsHandler = defineHandler({
  query: {
    '~standard': type({ 'q?': 'string', 'offset?': 'string', 'limit?': 'string' })['~standard'],
  },
  response: { '~standard': FlagCreatorsSchemaSchema['~standard'] },
})

export const postApiAdminRecordUiErrorHandler = defineHandler({
  json: { '~standard': RecordUiErrorSchemaSchema['~standard'] },
})

export const getApiClientFeaturesFeatureNameHandler = defineHandler({
  param: { '~standard': type({ featureName: 'string' })['~standard'] },
  response: { '~standard': ClientFeatureSchemaSchema['~standard'] },
})

export const getApiClientFeaturesHandler = defineHandler({
  response: { '~standard': ClientFeaturesSchemaSchema['~standard'] },
})

export const postApiClientMetricsHandler = defineHandler({
  json: { '~standard': ClientMetricsSchemaSchema['~standard'] },
})

export const postApiClientMetricsBulkHandler = defineHandler({
  json: { '~standard': BulkMetricsSchemaSchema['~standard'] },
})

export const postApiClientRegisterHandler = defineHandler({
  json: { '~standard': ClientApplicationSchemaSchema['~standard'] },
})

export const getApiFrontendHandler = defineHandler({
  response: { '~standard': FrontendApiFeaturesSchemaSchema['~standard'] },
})

export const postApiFrontendHandler = defineHandler({
  json: { '~standard': FrontendApiFeaturesPostSchemaSchema['~standard'] },
  response: { '~standard': FrontendApiFeaturesSchemaSchema['~standard'] },
})

export const postApiFrontendClientMetricsHandler = defineHandler({
  json: { '~standard': ClientMetricsSchemaSchema['~standard'] },
})

export const postApiFrontendClientRegisterHandler = defineHandler({
  json: { '~standard': FrontendApiClientSchemaSchema['~standard'] },
})

export const getReadyHandler = defineHandler({
  response: { '~standard': ReadyCheckSchemaSchema['~standard'] },
})

export const getHealthHandler = defineHandler({
  response: { '~standard': HealthCheckSchemaSchema['~standard'] },
})

export const getInviteTokenValidateHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
})

export const postInviteTokenSignupHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  json: { '~standard': CreateInvitedUserSchemaSchema['~standard'] },
  response: { '~standard': UserSchemaSchema['~standard'] },
})

export const postAuthSimpleLoginHandler = defineHandler({
  json: { '~standard': LoginSchemaSchema['~standard'] },
  response: { '~standard': UserSchemaSchema['~standard'] },
})

export const getAuthResetValidateHandler = defineHandler({
  response: { '~standard': TokenUserSchemaSchema['~standard'] },
})

export const postAuthResetPasswordHandler = defineHandler({
  json: { '~standard': ChangePasswordSchemaSchema['~standard'] },
})

export const postAuthResetValidatePasswordHandler = defineHandler({
  json: { '~standard': ValidatePasswordSchemaSchema['~standard'] },
})

export const postAuthResetPasswordEmailHandler = defineHandler({
  json: { '~standard': EmailSchemaSchema['~standard'] },
})

export const postEdgeValidateHandler = defineHandler({
  json: { '~standard': TokenStringListSchemaSchema['~standard'] },
  response: { '~standard': ValidatedEdgeTokensSchemaSchema['~standard'] },
})

export const postEdgeIssueTokenHandler = defineHandler({
  json: { '~standard': EdgeEnvironmentProjectsListSchemaSchema['~standard'] },
  response: { '~standard': ValidatedEdgeTokensSchemaSchema['~standard'] },
})
