import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AuditRefsSchema = type({
  'acronym?': type('string').describe('The conventional acronym for the audit/metric.'),
  'group?': type('string').describe('The category group that the audit belongs to (optional).'),
  'id?': type('string').describe('The audit ref id.'),
  'relevantAudits?': type('string[]').describe('Any audit IDs closely relevant to this one.'),
  'weight?': type('number').describe(
    "The weight this audit's score has on the overall category score.",
  ),
}).describe(
  'A light reference to an audit by id, used to group and weight audits in a given category.',
)

export type AuditRefs = typeof AuditRefsSchema.infer

export const BucketSchema = type({
  'max?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Upper bound for a bucket's range.",
  ),
  'min?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Lower bound for a bucket's range.",
  ),
  'proportion?': type('number').describe('The proportion of data in this bucket.'),
}).describe(
  "A proportion of data in the total distribution, bucketed by a min/max percentage. Each bucket's range is bounded by min <= x < max, In millisecond.",
)

export type Bucket = typeof BucketSchema.infer

export const LighthouseCategoryV5Schema = type({
  'auditRefs?': type(AuditRefsSchema)
    .array()
    .describe('An array of references to all the audit members of this category.'),
  'description?': type('string').describe(
    'A more detailed description of the category and its importance.',
  ),
  'id?': type('string').describe('The string identifier of the category.'),
  'manualDescription?': type('string').describe(
    'A description for the manual audits in the category.',
  ),
  'score?': type('unknown').describe(
    "The overall score of the category, the weighted average of all its audits. (The category's score, can be null.)",
  ),
  'title?': type('string').describe('The human-friendly name of the category.'),
}).describe('A Lighthouse category.')

export type LighthouseCategoryV5 = typeof LighthouseCategoryV5Schema.infer

export const CategoriesSchema = type({
  'accessibility?': LighthouseCategoryV5Schema.describe(
    'The accessibility category, containing all accessibility related audits.',
  ),
  'best-practices?': LighthouseCategoryV5Schema.describe(
    'The best practices category, containing all best practices related audits.',
  ),
  'performance?': LighthouseCategoryV5Schema.describe(
    'The performance category, containing all performance related audits.',
  ),
  'pwa?': LighthouseCategoryV5Schema.describe(
    'The Progressive-Web-App (PWA) category, containing all pwa related audits.',
  ),
  'seo?': LighthouseCategoryV5Schema.describe(
    'The Search-Engine-Optimization (SEO) category, containing all seo related audits.',
  ),
}).describe('The categories in a Lighthouse run.')

export type Categories = typeof CategoriesSchema.infer

export const CategoryGroupV5Schema = type({
  'description?': type('string').describe('The description of what the category is grouping'),
  'title?': type('string').describe('The human readable title of the group'),
}).describe('Message containing a category')

export type CategoryGroupV5 = typeof CategoryGroupV5Schema.infer

export const ConfigSettingsSchema = type({
  'channel?': type('string').describe(
    'How Lighthouse was run, e.g. from the Chrome extension or from the npm module.',
  ),
  'emulatedFormFactor?': type('string').describe(
    'The form factor the emulation should use. This field is deprecated, form_factor should be used instead.',
  ),
  'formFactor?': type('string').describe(
    'How Lighthouse should interpret this run in regards to scoring performance metrics and skipping mobile-only tests in desktop.',
  ),
  'locale?': type('string').describe('The locale setting.'),
  'onlyCategories?': type('unknown').describe(
    'List of categories of audits the run should conduct.',
  ),
}).describe('Message containing the configuration settings for the Lighthouse run.')

export type ConfigSettings = typeof ConfigSettingsSchema.infer

export const EnvironmentSchema = type({
  'benchmarkIndex?': type('number').describe(
    'The benchmark index number that indicates rough device class.',
  ),
  'credits?': type({ '[string]': 'string' }).describe(
    'The version of libraries with which these results were generated. Ex: axe-core.',
  ),
  'hostUserAgent?': type('string').describe('The user agent string of the version of Chrome used.'),
  'networkUserAgent?': type('string').describe(
    'The user agent string that was sent over the network.',
  ),
}).describe('Message containing environment configuration for a Lighthouse run.')

export type Environment = typeof EnvironmentSchema.infer

export const RendererFormattedStringsSchema = type({
  'auditGroupExpandTooltip?': type('string').describe(
    'The tooltip text on an expandable chevron icon.',
  ),
  'calculatorLink?': type('string').describe(
    'Text link pointing to the Lighthouse scoring calculator. This link immediately follows a sentence stating the performance score is calculated from the perf metrics.',
  ),
  'crcInitialNavigation?': type('string').describe(
    'The label for the initial request in a critical request chain.',
  ),
  'crcLongestDurationLabel?': type('string').describe(
    'The label for values shown in the summary of critical request chains.',
  ),
  'dropdownCopyJSON?': type('string').describe(
    'Option in a dropdown menu that copies the Lighthouse JSON object to the system clipboard.',
  ),
  'dropdownDarkTheme?': type('string').describe(
    'Option in a dropdown menu that toggles the themeing of the report between Light(default) and Dark themes.',
  ),
  'dropdownPrintExpanded?': type('string').describe(
    'Option in a dropdown menu that opens a full Lighthouse report in a print dialog.',
  ),
  'dropdownPrintSummary?': type('string').describe(
    'Option in a dropdown menu that opens a small, summary report in a print dialog.',
  ),
  'dropdownSaveGist?': type('string').describe(
    'Option in a dropdown menu that saves the current report as a new GitHub Gist.',
  ),
  'dropdownSaveHTML?': type('string').describe(
    "Option in a dropdown menu that saves the Lighthouse report HTML locally to the system as a '.html' file.",
  ),
  'dropdownSaveJSON?': type('string').describe(
    "Option in a dropdown menu that saves the Lighthouse JSON object to the local system as a '.json' file.",
  ),
  'dropdownViewer?': type('string').describe(
    'Option in a dropdown menu that opens the current report in the Lighthouse Viewer Application.',
  ),
  'errorLabel?': type('string').describe(
    'The label shown next to an audit or metric that has had an error.',
  ),
  'errorMissingAuditInfo?': type('string').describe(
    'The error string shown next to an erroring audit.',
  ),
  'footerIssue?': type('string').describe(
    'Label for button to create an issue against the Lighthouse GitHub project.',
  ),
  'labDataTitle?': type('string').describe('The title of the lab data performance category.'),
  'lsPerformanceCategoryDescription?': type('string').describe(
    'The disclaimer shown under performance explaining that the network can vary.',
  ),
  'manualAuditsGroupTitle?': type('string').describe(
    'The heading shown above a list of audits that were not computerd in the run.',
  ),
  'notApplicableAuditsGroupTitle?': type('string').describe(
    'The heading shown above a list of audits that do not apply to a page.',
  ),
  'opportunityResourceColumnLabel?': type('string').describe(
    'The heading for the estimated page load savings opportunity of an audit.',
  ),
  'opportunitySavingsColumnLabel?': type('string').describe(
    'The heading for the estimated page load savings of opportunity audits.',
  ),
  'passedAuditsGroupTitle?': type('string').describe(
    'The heading that is shown above a list of audits that are passing.',
  ),
  'runtimeDesktopEmulation?': type('string').describe(
    'Descriptive explanation for emulation setting when emulating a generic desktop form factor, as opposed to a mobile-device like form factor.',
  ),
  'runtimeMobileEmulation?': type('string').describe(
    'Descriptive explanation for emulation setting when emulating a Nexus 5X mobile device.',
  ),
  'runtimeNoEmulation?': type('string').describe(
    'Descriptive explanation for emulation setting when no device emulation is set.',
  ),
  'runtimeSettingsAxeVersion?': type('string').describe(
    'Label for a row in a table that shows the version of the Axe library used',
  ),
  'runtimeSettingsBenchmark?': type('string').describe(
    'Label for a row in a table that shows the estimated CPU power of the machine running Lighthouse. Example row values: 532, 1492, 783.',
  ),
  'runtimeSettingsCPUThrottling?': type('string').describe(
    'Label for a row in a table that describes the CPU throttling conditions that were used during a Lighthouse run, if any.',
  ),
  'runtimeSettingsChannel?': type('string').describe(
    'Label for a row in a table that shows in what tool Lighthouse is being run (e.g. The lighthouse CLI, Chrome DevTools, Lightrider, WebPageTest, etc).',
  ),
  'runtimeSettingsDevice?': type('string').describe(
    "Label for a row in a table that describes the kind of device that was emulated for the Lighthouse run. Example values for row elements: 'No Emulation', 'Emulated Desktop', etc.",
  ),
  'runtimeSettingsFetchTime?': type('string').describe(
    'Label for a row in a table that shows the time at which a Lighthouse run was conducted; formatted as a timestamp, e.g. Jan 1, 1970 12:00 AM UTC.',
  ),
  'runtimeSettingsNetworkThrottling?': type('string').describe(
    'Label for a row in a table that describes the network throttling conditions that were used during a Lighthouse run, if any.',
  ),
  'runtimeSettingsTitle?': type('string').describe(
    'Title of the Runtime settings table in a Lighthouse report. Runtime settings are the environment configurations that a specific report used at auditing time.',
  ),
  'runtimeSettingsUA?': type('string').describe(
    'Label for a row in a table that shows the User Agent that was detected on the Host machine that ran Lighthouse.',
  ),
  'runtimeSettingsUANetwork?': type('string').describe(
    'Label for a row in a table that shows the User Agent that was used to send out all network requests during the Lighthouse run.',
  ),
  'runtimeSettingsUrl?': type('string').describe(
    'Label for a row in a table that shows the URL that was audited during a Lighthouse run.',
  ),
  'runtimeUnknown?': type('string').describe(
    'Descriptive explanation for a runtime setting that is set to an unknown value.',
  ),
  'scorescaleLabel?': type('string').describe(
    'The label that explains the score gauges scale (0-49, 50-89, 90-100).',
  ),
  'showRelevantAudits?': type('string').describe(
    'Label preceding a radio control for filtering the list of audits. The radio choices are various performance metrics (FCP, LCP, TBT), and if chosen, the audits in the report are hidden if they are not relevant to the selected metric.',
  ),
  'snippetCollapseButtonLabel?': type('string').describe(
    'The label for the button to show only a few lines of a snippet',
  ),
  'snippetExpandButtonLabel?': type('string').describe(
    'The label for the button to show all lines of a snippet',
  ),
  'thirdPartyResourcesLabel?': type('string').describe(
    'This label is for a filter checkbox above a table of items',
  ),
  'throttlingProvided?': type('string').describe(
    'Descriptive explanation for environment throttling that was provided by the runtime environment instead of provided by Lighthouse throttling.',
  ),
  'toplevelWarningsMessage?': type('string').describe(
    'The label shown preceding important warnings that may have invalidated an entire report.',
  ),
  'varianceDisclaimer?': type('string').describe(
    'The disclaimer shown below a performance metric value.',
  ),
  'viewTreemapLabel?': type('string').describe('Label for a button that opens the Treemap App'),
  'warningAuditsGroupTitle?': type('string').describe(
    'The heading that is shown above a list of audits that have warnings',
  ),
  'warningHeader?': type('string').describe('The label shown above a bulleted list of warnings.'),
}).describe('Message holding the formatted strings used in the renderer.')

export type RendererFormattedStrings = typeof RendererFormattedStringsSchema.infer

export const I18nSchema = type({
  'rendererFormattedStrings?': RendererFormattedStringsSchema.describe(
    'Internationalized strings that are formatted to the locale in configSettings.',
  ),
}).describe('Message containing the i18n data for the LHR - Version 1.')

export type I18n = typeof I18nSchema.infer

export const LhrEntitySchema = type({
  'category?': type('string').describe('Optional. An optional category name for the entity.'),
  'homepage?': type('string').describe('Optional. An optional homepage URL of the entity.'),
  'isFirstParty?': type('boolean').describe(
    'Optional. An optional flag indicating if the entity is the first party.',
  ),
  'isUnrecognized?': type('boolean').describe(
    'Optional. An optional flag indicating if the entity is not recognized.',
  ),
  'name?': type('string').describe('Required. Name of the entity.'),
  'origins?': type('string[]').describe(
    'Required. A list of URL origin strings that belong to this entity.',
  ),
}).describe('Message containing an Entity.')

export type LhrEntity = typeof LhrEntitySchema.infer

export const LighthouseAuditResultV5Schema = type({
  'description?': type('string').describe('The description of the audit.'),
  'details?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Freeform details section of the audit.',
  ),
  'displayValue?': type('string').describe(
    'The value that should be displayed on the UI for this audit.',
  ),
  'errorMessage?': type('string').describe(
    'An error message from a thrown error inside the audit.',
  ),
  'explanation?': type('string').describe('An explanation of the errors in the audit.'),
  'id?': type('string').describe("The audit's id."),
  'numericUnit?': type('string').describe(
    'The unit of the numeric_value field. Used to format the numeric value for display.',
  ),
  'numericValue?': type('number').describe(
    'A numeric value that has a meaning specific to the audit, e.g. the number of nodes in the DOM or the timestamp of a specific load event. More information can be found in the audit details, if present.',
  ),
  'score?': type('unknown').describe('The score of the audit, can be null.'),
  'scoreDisplayMode?': type('string').describe('The enumerated score display mode.'),
  'title?': type('string').describe('The human readable title.'),
  'warnings?': type('unknown').describe(
    'Possible warnings that occurred in the audit, can be null.',
  ),
}).describe("An audit's result object in a Lighthouse result.")

export type LighthouseAuditResultV5 = typeof LighthouseAuditResultV5Schema.infer

export const RuntimeErrorSchema = type({
  'code?': type('string').describe('The enumerated Lighthouse Error code.'),
  'message?': type('string').describe('A human readable message explaining the error code.'),
}).describe('Message containing a runtime error config.')

export type RuntimeError = typeof RuntimeErrorSchema.infer

export const StackPackSchema = type({
  'descriptions?': type({ '[string]': 'string' }).describe('The stack pack advice strings.'),
  'iconDataURL?': type('string').describe('The stack pack icon data uri.'),
  'id?': type('string').describe('The stack pack id.'),
  'title?': type('string').describe('The stack pack title.'),
}).describe('Message containing Stack Pack information.')

export type StackPack = typeof StackPackSchema.infer

export const TimingSchema = type({
  'total?': type('number').describe("The total duration of Lighthouse's run."),
}).describe('Message containing the performance timing data for the Lighthouse run.')

export type Timing = typeof TimingSchema.infer

export const LighthouseResultV5Schema = type({
  'audits?': type({ '[string]': LighthouseAuditResultV5Schema }).describe(
    'Map of audits in the LHR.',
  ),
  'categories?': CategoriesSchema.describe('Map of categories in the LHR.'),
  'categoryGroups?': type({ '[string]': CategoryGroupV5Schema }).describe(
    'Map of category groups in the LHR.',
  ),
  'configSettings?': ConfigSettingsSchema.describe('The configuration settings for this LHR.'),
  'entities?': type(LhrEntitySchema).array().describe('Entity classification data.'),
  'environment?': EnvironmentSchema.describe(
    'Environment settings that were used when making this LHR.',
  ),
  'fetchTime?': type('string').describe('The time that this run was fetched.'),
  'finalDisplayedUrl?': type('string').describe(
    'URL displayed on the page after Lighthouse finishes.',
  ),
  'finalUrl?': type('string').describe('The final resolved url that was audited.'),
  'fullPageScreenshot?': type('unknown').describe(
    'Screenshot data of the full page, along with node rects relevant to the audit results.',
  ),
  'i18n?': I18nSchema.describe(
    'The internationalization strings that are required to render the LHR.',
  ),
  'lighthouseVersion?': type('string').describe(
    'The lighthouse version that was used to generate this LHR.',
  ),
  'mainDocumentUrl?': type('string').describe(
    'URL of the main document request of the final navigation.',
  ),
  'requestedUrl?': type('string').describe('The original requested url.'),
  'runWarnings?': type('unknown[]').describe(
    'List of all run warnings in the LHR. Will always output to at least `[]`.',
  ),
  'runtimeError?': RuntimeErrorSchema.describe(
    'A top-level error message that, if present, indicates a serious enough problem that this Lighthouse result may need to be discarded.',
  ),
  'stackPacks?': type(StackPackSchema).array().describe('The Stack Pack advice strings.'),
  'timing?': TimingSchema.describe('Timing information for this LHR.'),
  'userAgent?': type('string').describe('The user agent that was used to run this LHR.'),
}).describe('The Lighthouse result object.')

export type LighthouseResultV5 = typeof LighthouseResultV5Schema.infer

export const UserPageLoadMetricV5Schema = type({
  'category?': type('string').describe('The category of the specific time metric.'),
  'distributions?': type(BucketSchema)
    .array()
    .describe('Metric distributions. Proportions should sum up to 1.'),
  'formFactor?': type('string').describe(
    'Identifies the form factor of the metric being collected.',
  ),
  'median?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The median number of the metric, in millisecond.',
  ),
  'metricId?': type('string').describe('Identifies the type of the metric.'),
  'percentile?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'We use this field to store certain percentile value for this metric. For v4, this field contains pc50. For v5, this field contains pc90.',
  ),
}).describe('A CrUX metric object for a single metric and form factor.')

export type UserPageLoadMetricV5 = typeof UserPageLoadMetricV5Schema.infer

export const PagespeedApiLoadingExperienceV5Schema = type({
  'id?': type('string').describe('The url, pattern or origin which the metrics are on.'),
  'initial_url?': type('string').describe(
    'The requested URL, which may differ from the resolved "id".',
  ),
  'metrics?': type({ '[string]': UserPageLoadMetricV5Schema }).describe('The map of .'),
  'origin_fallback?': type('boolean').describe(
    'True if the result is an origin fallback from a page, false otherwise.',
  ),
  'overall_category?': type('string').describe('The human readable speed "category" of the id.'),
}).describe('The CrUX loading experience object that contains CrUX data breakdowns.')

export type PagespeedApiLoadingExperienceV5 = typeof PagespeedApiLoadingExperienceV5Schema.infer

export const PagespeedVersionSchema = type({
  'major?': type('string').describe(
    'The major version number of PageSpeed used to generate these results.',
  ),
  'minor?': type('string').describe(
    'The minor version number of PageSpeed used to generate these results.',
  ),
}).describe('The Pagespeed Version object.')

export type PagespeedVersion = typeof PagespeedVersionSchema.infer

export const PagespeedApiPagespeedResponseV5Schema = type({
  'analysisUTCTimestamp?': type('string').describe('The UTC timestamp of this analysis.'),
  'captchaResult?': type('string').describe('The captcha verify result'),
  'id?': type('string').describe(
    'Canonicalized and final URL for the document, after following page redirects (if any).',
  ),
  'kind?': type('string').describe('Kind of result.'),
  'lighthouseResult?': LighthouseResultV5Schema.describe(
    'Lighthouse response for the audit url as an object.',
  ),
  'loadingExperience?': PagespeedApiLoadingExperienceV5Schema.describe(
    "Metrics of end users' page loading experience.",
  ),
  'originLoadingExperience?': PagespeedApiLoadingExperienceV5Schema.describe(
    'Metrics of the aggregated page loading experience of the origin',
  ),
  'version?': PagespeedVersionSchema.describe(
    'The version of PageSpeed used to generate these results.',
  ),
}).describe('The Pagespeed API response object.')

export type PagespeedApiPagespeedResponseV5 = typeof PagespeedApiPagespeedResponseV5Schema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: { openid: 'Associate you with your personal info on Google' },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: { openid: 'Associate you with your personal info on Google' },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getPagespeedonlineV5RunPagespeedHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      url: 'string',
      'captchaToken?': 'string',
      'category?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'CATEGORY_UNSPECIFIED' | 'ACCESSIBILITY' | 'BEST_PRACTICES' | 'PERFORMANCE' | 'PWA' | 'SEO'",
        ).array(),
      ),
      'locale?': 'string',
      'strategy?': "'STRATEGY_UNSPECIFIED' | 'DESKTOP' | 'MOBILE'",
      'utm_campaign?': 'string',
      'utm_source?': 'string',
    })['~standard'],
  },
  response: { '~standard': PagespeedApiPagespeedResponseV5Schema['~standard'] },
})
