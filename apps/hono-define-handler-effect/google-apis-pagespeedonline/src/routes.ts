import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AuditRefsSchema = Schema.Struct({
  acronym: Schema.optionalKey(
    Schema.String.annotate({ description: 'The conventional acronym for the audit/metric.' }),
  ),
  group: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The category group that the audit belongs to (optional).',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The audit ref id.' })),
  relevantAudits: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Any audit IDs closely relevant to this one.',
    }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The weight this audit's score has on the overall category score.",
    }),
  ),
}).annotate({
  description:
    'A light reference to an audit by id, used to group and weight audits in a given category.',
})

export type AuditRefs = Schema.Schema.Type<typeof AuditRefsSchema>

export const BucketSchema = Schema.Struct({
  max: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "Upper bound for a bucket's range.",
    }),
  ),
  min: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "Lower bound for a bucket's range.",
    }),
  ),
  proportion: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The proportion of data in this bucket.' }),
  ),
}).annotate({
  description:
    "A proportion of data in the total distribution, bucketed by a min/max percentage. Each bucket's range is bounded by min <= x < max, In millisecond.",
})

export type Bucket = Schema.Schema.Type<typeof BucketSchema>

export const LighthouseCategoryV5Schema = Schema.Struct({
  auditRefs: Schema.optionalKey(
    Schema.Array(AuditRefsSchema).annotate({
      description: 'An array of references to all the audit members of this category.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A more detailed description of the category and its importance.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The string identifier of the category.' }),
  ),
  manualDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description for the manual audits in the category.' }),
  ),
  score: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "The overall score of the category, the weighted average of all its audits. (The category's score, can be null.)",
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human-friendly name of the category.' }),
  ),
}).annotate({ description: 'A Lighthouse category.' })

export type LighthouseCategoryV5 = Schema.Schema.Type<typeof LighthouseCategoryV5Schema>

export const CategoriesSchema = Schema.Struct({
  accessibility: Schema.optionalKey(
    LighthouseCategoryV5Schema.annotate({
      description: 'The accessibility category, containing all accessibility related audits.',
    }),
  ),
  'best-practices': Schema.optionalKey(
    LighthouseCategoryV5Schema.annotate({
      description: 'The best practices category, containing all best practices related audits.',
    }),
  ),
  performance: Schema.optionalKey(
    LighthouseCategoryV5Schema.annotate({
      description: 'The performance category, containing all performance related audits.',
    }),
  ),
  pwa: Schema.optionalKey(
    LighthouseCategoryV5Schema.annotate({
      description: 'The Progressive-Web-App (PWA) category, containing all pwa related audits.',
    }),
  ),
  seo: Schema.optionalKey(
    LighthouseCategoryV5Schema.annotate({
      description:
        'The Search-Engine-Optimization (SEO) category, containing all seo related audits.',
    }),
  ),
}).annotate({ description: 'The categories in a Lighthouse run.' })

export type Categories = Schema.Schema.Type<typeof CategoriesSchema>

export const CategoryGroupV5Schema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of what the category is grouping' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human readable title of the group' }),
  ),
}).annotate({ description: 'Message containing a category' })

export type CategoryGroupV5 = Schema.Schema.Type<typeof CategoryGroupV5Schema>

export const ConfigSettingsSchema = Schema.Struct({
  channel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'How Lighthouse was run, e.g. from the Chrome extension or from the npm module.',
    }),
  ),
  emulatedFormFactor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The form factor the emulation should use. This field is deprecated, form_factor should be used instead.',
    }),
  ),
  formFactor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'How Lighthouse should interpret this run in regards to scoring performance metrics and skipping mobile-only tests in desktop.',
    }),
  ),
  locale: Schema.optionalKey(Schema.String.annotate({ description: 'The locale setting.' })),
  onlyCategories: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'List of categories of audits the run should conduct.',
    }),
  ),
}).annotate({
  description: 'Message containing the configuration settings for the Lighthouse run.',
})

export type ConfigSettings = Schema.Schema.Type<typeof ConfigSettingsSchema>

export const EnvironmentSchema = Schema.Struct({
  benchmarkIndex: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The benchmark index number that indicates rough device class.',
    }),
  ),
  credits: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'The version of libraries with which these results were generated. Ex: axe-core.',
    }),
  ),
  hostUserAgent: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user agent string of the version of Chrome used.' }),
  ),
  networkUserAgent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user agent string that was sent over the network.',
    }),
  ),
}).annotate({ description: 'Message containing environment configuration for a Lighthouse run.' })

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const RendererFormattedStringsSchema = Schema.Struct({
  auditGroupExpandTooltip: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tooltip text on an expandable chevron icon.' }),
  ),
  calculatorLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text link pointing to the Lighthouse scoring calculator. This link immediately follows a sentence stating the performance score is calculated from the perf metrics.',
    }),
  ),
  crcInitialNavigation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label for the initial request in a critical request chain.',
    }),
  ),
  crcLongestDurationLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label for values shown in the summary of critical request chains.',
    }),
  ),
  dropdownCopyJSON: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Option in a dropdown menu that copies the Lighthouse JSON object to the system clipboard.',
    }),
  ),
  dropdownDarkTheme: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Option in a dropdown menu that toggles the themeing of the report between Light(default) and Dark themes.',
    }),
  ),
  dropdownPrintExpanded: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Option in a dropdown menu that opens a full Lighthouse report in a print dialog.',
    }),
  ),
  dropdownPrintSummary: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Option in a dropdown menu that opens a small, summary report in a print dialog.',
    }),
  ),
  dropdownSaveGist: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Option in a dropdown menu that saves the current report as a new GitHub Gist.',
    }),
  ),
  dropdownSaveHTML: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Option in a dropdown menu that saves the Lighthouse report HTML locally to the system as a '.html' file.",
    }),
  ),
  dropdownSaveJSON: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Option in a dropdown menu that saves the Lighthouse JSON object to the local system as a '.json' file.",
    }),
  ),
  dropdownViewer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Option in a dropdown menu that opens the current report in the Lighthouse Viewer Application.',
    }),
  ),
  errorLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label shown next to an audit or metric that has had an error.',
    }),
  ),
  errorMissingAuditInfo: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error string shown next to an erroring audit.' }),
  ),
  footerIssue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label for button to create an issue against the Lighthouse GitHub project.',
    }),
  ),
  labDataTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the lab data performance category.' }),
  ),
  lsPerformanceCategoryDescription: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The disclaimer shown under performance explaining that the network can vary.',
    }),
  ),
  manualAuditsGroupTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The heading shown above a list of audits that were not computerd in the run.',
    }),
  ),
  notApplicableAuditsGroupTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The heading shown above a list of audits that do not apply to a page.',
    }),
  ),
  opportunityResourceColumnLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The heading for the estimated page load savings opportunity of an audit.',
    }),
  ),
  opportunitySavingsColumnLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The heading for the estimated page load savings of opportunity audits.',
    }),
  ),
  passedAuditsGroupTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The heading that is shown above a list of audits that are passing.',
    }),
  ),
  runtimeDesktopEmulation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Descriptive explanation for emulation setting when emulating a generic desktop form factor, as opposed to a mobile-device like form factor.',
    }),
  ),
  runtimeMobileEmulation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Descriptive explanation for emulation setting when emulating a Nexus 5X mobile device.',
    }),
  ),
  runtimeNoEmulation: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Descriptive explanation for emulation setting when no device emulation is set.',
    }),
  ),
  runtimeSettingsAxeVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label for a row in a table that shows the version of the Axe library used',
    }),
  ),
  runtimeSettingsBenchmark: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Label for a row in a table that shows the estimated CPU power of the machine running Lighthouse. Example row values: 532, 1492, 783.',
    }),
  ),
  runtimeSettingsCPUThrottling: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Label for a row in a table that describes the CPU throttling conditions that were used during a Lighthouse run, if any.',
    }),
  ),
  runtimeSettingsChannel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Label for a row in a table that shows in what tool Lighthouse is being run (e.g. The lighthouse CLI, Chrome DevTools, Lightrider, WebPageTest, etc).',
    }),
  ),
  runtimeSettingsDevice: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Label for a row in a table that describes the kind of device that was emulated for the Lighthouse run. Example values for row elements: 'No Emulation', 'Emulated Desktop', etc.",
    }),
  ),
  runtimeSettingsFetchTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Label for a row in a table that shows the time at which a Lighthouse run was conducted; formatted as a timestamp, e.g. Jan 1, 1970 12:00 AM UTC.',
    }),
  ),
  runtimeSettingsNetworkThrottling: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Label for a row in a table that describes the network throttling conditions that were used during a Lighthouse run, if any.',
    }),
  ),
  runtimeSettingsTitle: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Title of the Runtime settings table in a Lighthouse report. Runtime settings are the environment configurations that a specific report used at auditing time.',
    }),
  ),
  runtimeSettingsUA: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Label for a row in a table that shows the User Agent that was detected on the Host machine that ran Lighthouse.',
    }),
  ),
  runtimeSettingsUANetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Label for a row in a table that shows the User Agent that was used to send out all network requests during the Lighthouse run.',
    }),
  ),
  runtimeSettingsUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Label for a row in a table that shows the URL that was audited during a Lighthouse run.',
    }),
  ),
  runtimeUnknown: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Descriptive explanation for a runtime setting that is set to an unknown value.',
    }),
  ),
  scorescaleLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label that explains the score gauges scale (0-49, 50-89, 90-100).',
    }),
  ),
  showRelevantAudits: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Label preceding a radio control for filtering the list of audits. The radio choices are various performance metrics (FCP, LCP, TBT), and if chosen, the audits in the report are hidden if they are not relevant to the selected metric.',
    }),
  ),
  snippetCollapseButtonLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label for the button to show only a few lines of a snippet',
    }),
  ),
  snippetExpandButtonLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The label for the button to show all lines of a snippet',
    }),
  ),
  thirdPartyResourcesLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'This label is for a filter checkbox above a table of items',
    }),
  ),
  throttlingProvided: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Descriptive explanation for environment throttling that was provided by the runtime environment instead of provided by Lighthouse throttling.',
    }),
  ),
  toplevelWarningsMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The label shown preceding important warnings that may have invalidated an entire report.',
    }),
  ),
  varianceDisclaimer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The disclaimer shown below a performance metric value.',
    }),
  ),
  viewTreemapLabel: Schema.optionalKey(
    Schema.String.annotate({ description: 'Label for a button that opens the Treemap App' }),
  ),
  warningAuditsGroupTitle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The heading that is shown above a list of audits that have warnings',
    }),
  ),
  warningHeader: Schema.optionalKey(
    Schema.String.annotate({ description: 'The label shown above a bulleted list of warnings.' }),
  ),
}).annotate({ description: 'Message holding the formatted strings used in the renderer.' })

export type RendererFormattedStrings = Schema.Schema.Type<typeof RendererFormattedStringsSchema>

export const I18nSchema = Schema.Struct({
  rendererFormattedStrings: Schema.optionalKey(
    RendererFormattedStringsSchema.annotate({
      description: 'Internationalized strings that are formatted to the locale in configSettings.',
    }),
  ),
}).annotate({ description: 'Message containing the i18n data for the LHR - Version 1.' })

export type I18n = Schema.Schema.Type<typeof I18nSchema>

export const LhrEntitySchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. An optional category name for the entity.' }),
  ),
  homepage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional. An optional homepage URL of the entity.' }),
  ),
  isFirstParty: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. An optional flag indicating if the entity is the first party.',
    }),
  ),
  isUnrecognized: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. An optional flag indicating if the entity is not recognized.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Name of the entity.' }),
  ),
  origins: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. A list of URL origin strings that belong to this entity.',
    }),
  ),
}).annotate({ description: 'Message containing an Entity.' })

export type LhrEntity = Schema.Schema.Type<typeof LhrEntitySchema>

export const LighthouseAuditResultV5Schema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the audit.' }),
  ),
  details: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'Freeform details section of the audit.' }),
  ),
  displayValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The value that should be displayed on the UI for this audit.',
    }),
  ),
  errorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An error message from a thrown error inside the audit.',
    }),
  ),
  explanation: Schema.optionalKey(
    Schema.String.annotate({ description: 'An explanation of the errors in the audit.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: "The audit's id." })),
  numericUnit: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unit of the numeric_value field. Used to format the numeric value for display.',
    }),
  ),
  numericValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'A numeric value that has a meaning specific to the audit, e.g. the number of nodes in the DOM or the timestamp of a specific load event. More information can be found in the audit details, if present.',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'The score of the audit, can be null.' }),
  ),
  scoreDisplayMode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The enumerated score display mode.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The human readable title.' })),
  warnings: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Possible warnings that occurred in the audit, can be null.',
    }),
  ),
}).annotate({ description: "An audit's result object in a Lighthouse result." })

export type LighthouseAuditResultV5 = Schema.Schema.Type<typeof LighthouseAuditResultV5Schema>

export const RuntimeErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The enumerated Lighthouse Error code.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'A human readable message explaining the error code.' }),
  ),
}).annotate({ description: 'Message containing a runtime error config.' })

export type RuntimeError = Schema.Schema.Type<typeof RuntimeErrorSchema>

export const StackPackSchema = Schema.Struct({
  descriptions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The stack pack advice strings.',
    }),
  ),
  iconDataURL: Schema.optionalKey(
    Schema.String.annotate({ description: 'The stack pack icon data uri.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The stack pack id.' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The stack pack title.' })),
}).annotate({ description: 'Message containing Stack Pack information.' })

export type StackPack = Schema.Schema.Type<typeof StackPackSchema>

export const TimingSchema = Schema.Struct({
  total: Schema.optionalKey(
    Schema.Number.annotate({ description: "The total duration of Lighthouse's run." }),
  ),
}).annotate({
  description: 'Message containing the performance timing data for the Lighthouse run.',
})

export type Timing = Schema.Schema.Type<typeof TimingSchema>

export const LighthouseResultV5Schema = Schema.Struct({
  audits: Schema.optionalKey(
    Schema.Record(Schema.String, LighthouseAuditResultV5Schema).annotate({
      description: 'Map of audits in the LHR.',
    }),
  ),
  categories: Schema.optionalKey(
    CategoriesSchema.annotate({ description: 'Map of categories in the LHR.' }),
  ),
  categoryGroups: Schema.optionalKey(
    Schema.Record(Schema.String, CategoryGroupV5Schema).annotate({
      description: 'Map of category groups in the LHR.',
    }),
  ),
  configSettings: Schema.optionalKey(
    ConfigSettingsSchema.annotate({ description: 'The configuration settings for this LHR.' }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(LhrEntitySchema).annotate({ description: 'Entity classification data.' }),
  ),
  environment: Schema.optionalKey(
    EnvironmentSchema.annotate({
      description: 'Environment settings that were used when making this LHR.',
    }),
  ),
  fetchTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time that this run was fetched.' }),
  ),
  finalDisplayedUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL displayed on the page after Lighthouse finishes.' }),
  ),
  finalUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The final resolved url that was audited.' }),
  ),
  fullPageScreenshot: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Screenshot data of the full page, along with node rects relevant to the audit results.',
    }),
  ),
  i18n: Schema.optionalKey(
    I18nSchema.annotate({
      description: 'The internationalization strings that are required to render the LHR.',
    }),
  ),
  lighthouseVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The lighthouse version that was used to generate this LHR.',
    }),
  ),
  mainDocumentUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of the main document request of the final navigation.',
    }),
  ),
  requestedUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The original requested url.' }),
  ),
  runWarnings: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: 'List of all run warnings in the LHR. Will always output to at least `[]`.',
    }),
  ),
  runtimeError: Schema.optionalKey(
    RuntimeErrorSchema.annotate({
      description:
        'A top-level error message that, if present, indicates a serious enough problem that this Lighthouse result may need to be discarded.',
    }),
  ),
  stackPacks: Schema.optionalKey(
    Schema.Array(StackPackSchema).annotate({ description: 'The Stack Pack advice strings.' }),
  ),
  timing: Schema.optionalKey(
    TimingSchema.annotate({ description: 'Timing information for this LHR.' }),
  ),
  userAgent: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user agent that was used to run this LHR.' }),
  ),
}).annotate({ description: 'The Lighthouse result object.' })

export type LighthouseResultV5 = Schema.Schema.Type<typeof LighthouseResultV5Schema>

export const UserPageLoadMetricV5Schema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({ description: 'The category of the specific time metric.' }),
  ),
  distributions: Schema.optionalKey(
    Schema.Array(BucketSchema).annotate({
      description: 'Metric distributions. Proportions should sum up to 1.',
    }),
  ),
  formFactor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifies the form factor of the metric being collected.',
    }),
  ),
  median: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The median number of the metric, in millisecond.',
    }),
  ),
  metricId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifies the type of the metric.' }),
  ),
  percentile: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'We use this field to store certain percentile value for this metric. For v4, this field contains pc50. For v5, this field contains pc90.',
    }),
  ),
}).annotate({ description: 'A CrUX metric object for a single metric and form factor.' })

export type UserPageLoadMetricV5 = Schema.Schema.Type<typeof UserPageLoadMetricV5Schema>

export const PagespeedApiLoadingExperienceV5Schema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The url, pattern or origin which the metrics are on.' }),
  ),
  initial_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The requested URL, which may differ from the resolved "id".',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Record(Schema.String, UserPageLoadMetricV5Schema).annotate({
      description: 'The map of .',
    }),
  ),
  origin_fallback: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the result is an origin fallback from a page, false otherwise.',
    }),
  ),
  overall_category: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human readable speed "category" of the id.' }),
  ),
}).annotate({
  description: 'The CrUX loading experience object that contains CrUX data breakdowns.',
})

export type PagespeedApiLoadingExperienceV5 = Schema.Schema.Type<
  typeof PagespeedApiLoadingExperienceV5Schema
>

export const PagespeedVersionSchema = Schema.Struct({
  major: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The major version number of PageSpeed used to generate these results.',
    }),
  ),
  minor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The minor version number of PageSpeed used to generate these results.',
    }),
  ),
}).annotate({ description: 'The Pagespeed Version object.' })

export type PagespeedVersion = Schema.Schema.Type<typeof PagespeedVersionSchema>

export const PagespeedApiPagespeedResponseV5Schema = Schema.Struct({
  analysisUTCTimestamp: Schema.optionalKey(
    Schema.String.annotate({ description: 'The UTC timestamp of this analysis.' }),
  ),
  captchaResult: Schema.optionalKey(
    Schema.String.annotate({ description: 'The captcha verify result' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Canonicalized and final URL for the document, after following page redirects (if any).',
    }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Kind of result.' })),
  lighthouseResult: Schema.optionalKey(
    LighthouseResultV5Schema.annotate({
      description: 'Lighthouse response for the audit url as an object.',
    }),
  ),
  loadingExperience: Schema.optionalKey(
    PagespeedApiLoadingExperienceV5Schema.annotate({
      description: "Metrics of end users' page loading experience.",
    }),
  ),
  originLoadingExperience: Schema.optionalKey(
    PagespeedApiLoadingExperienceV5Schema.annotate({
      description: 'Metrics of the aggregated page loading experience of the origin',
    }),
  ),
  version: Schema.optionalKey(
    PagespeedVersionSchema.annotate({
      description: 'The version of PageSpeed used to generate these results.',
    }),
  ),
}).annotate({ description: 'The Pagespeed API response object.' })

export type PagespeedApiPagespeedResponseV5 = Schema.Schema.Type<
  typeof PagespeedApiPagespeedResponseV5Schema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      url: Schema.String,
      captchaToken: Schema.optionalKey(Schema.String),
      category: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'CATEGORY_UNSPECIFIED',
                'ACCESSIBILITY',
                'BEST_PRACTICES',
                'PERFORMANCE',
                'PWA',
                'SEO',
              ]),
            ),
          ),
        ),
      ),
      locale: Schema.optionalKey(Schema.String),
      strategy: Schema.optionalKey(Schema.Literals(['STRATEGY_UNSPECIFIED', 'DESKTOP', 'MOBILE'])),
      utm_campaign: Schema.optionalKey(Schema.String),
      utm_source: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PagespeedApiPagespeedResponseV5Schema),
})
