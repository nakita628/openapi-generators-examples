import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AuditRefsSchema = z
  .object({
    acronym: z
      .string()
      .meta({ description: 'The conventional acronym for the audit/metric.' })
      .exactOptional(),
    group: z
      .string()
      .meta({ description: 'The category group that the audit belongs to (optional).' })
      .exactOptional(),
    id: z.string().meta({ description: 'The audit ref id.' }).exactOptional(),
    relevantAudits: z
      .array(z.string())
      .meta({ description: 'Any audit IDs closely relevant to this one.' })
      .exactOptional(),
    weight: z
      .number()
      .meta({ description: "The weight this audit's score has on the overall category score." })
      .exactOptional(),
  })
  .meta({
    description:
      'A light reference to an audit by id, used to group and weight audits in a given category.',
  })

export type AuditRefs = z.infer<typeof AuditRefsSchema>

export const BucketSchema = z
  .object({
    max: z.int32().meta({ description: "Upper bound for a bucket's range." }).exactOptional(),
    min: z.int32().meta({ description: "Lower bound for a bucket's range." }).exactOptional(),
    proportion: z
      .number()
      .meta({ description: 'The proportion of data in this bucket.' })
      .exactOptional(),
  })
  .meta({
    description:
      "A proportion of data in the total distribution, bucketed by a min/max percentage. Each bucket's range is bounded by min <= x < max, In millisecond.",
  })

export type Bucket = z.infer<typeof BucketSchema>

export const LighthouseCategoryV5Schema = z
  .object({
    auditRefs: z
      .array(AuditRefsSchema)
      .meta({ description: 'An array of references to all the audit members of this category.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A more detailed description of the category and its importance.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The string identifier of the category.' }).exactOptional(),
    manualDescription: z
      .string()
      .meta({ description: 'A description for the manual audits in the category.' })
      .exactOptional(),
    score: z
      .any()
      .meta({
        description:
          "The overall score of the category, the weighted average of all its audits. (The category's score, can be null.)",
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The human-friendly name of the category.' })
      .exactOptional(),
  })
  .meta({ description: 'A Lighthouse category.' })

export type LighthouseCategoryV5 = z.infer<typeof LighthouseCategoryV5Schema>

export const CategoriesSchema = z
  .object({
    accessibility: LighthouseCategoryV5Schema.meta({
      description: 'The accessibility category, containing all accessibility related audits.',
    }).exactOptional(),
    'best-practices': LighthouseCategoryV5Schema.meta({
      description: 'The best practices category, containing all best practices related audits.',
    }).exactOptional(),
    performance: LighthouseCategoryV5Schema.meta({
      description: 'The performance category, containing all performance related audits.',
    }).exactOptional(),
    pwa: LighthouseCategoryV5Schema.meta({
      description: 'The Progressive-Web-App (PWA) category, containing all pwa related audits.',
    }).exactOptional(),
    seo: LighthouseCategoryV5Schema.meta({
      description:
        'The Search-Engine-Optimization (SEO) category, containing all seo related audits.',
    }).exactOptional(),
  })
  .meta({ description: 'The categories in a Lighthouse run.' })

export type Categories = z.infer<typeof CategoriesSchema>

export const CategoryGroupV5Schema = z
  .object({
    description: z
      .string()
      .meta({ description: 'The description of what the category is grouping' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The human readable title of the group' })
      .exactOptional(),
  })
  .meta({ description: 'Message containing a category' })

export type CategoryGroupV5 = z.infer<typeof CategoryGroupV5Schema>

export const ConfigSettingsSchema = z
  .object({
    channel: z
      .string()
      .meta({
        description:
          'How Lighthouse was run, e.g. from the Chrome extension or from the npm module.',
      })
      .exactOptional(),
    emulatedFormFactor: z
      .string()
      .meta({
        description:
          'The form factor the emulation should use. This field is deprecated, form_factor should be used instead.',
      })
      .exactOptional(),
    formFactor: z
      .string()
      .meta({
        description:
          'How Lighthouse should interpret this run in regards to scoring performance metrics and skipping mobile-only tests in desktop.',
      })
      .exactOptional(),
    locale: z.string().meta({ description: 'The locale setting.' }).exactOptional(),
    onlyCategories: z
      .any()
      .meta({ description: 'List of categories of audits the run should conduct.' })
      .exactOptional(),
  })
  .meta({ description: 'Message containing the configuration settings for the Lighthouse run.' })

export type ConfigSettings = z.infer<typeof ConfigSettingsSchema>

export const EnvironmentSchema = z
  .object({
    benchmarkIndex: z
      .number()
      .meta({ description: 'The benchmark index number that indicates rough device class.' })
      .exactOptional(),
    credits: z
      .record(z.string(), z.string())
      .meta({
        description:
          'The version of libraries with which these results were generated. Ex: axe-core.',
      })
      .exactOptional(),
    hostUserAgent: z
      .string()
      .meta({ description: 'The user agent string of the version of Chrome used.' })
      .exactOptional(),
    networkUserAgent: z
      .string()
      .meta({ description: 'The user agent string that was sent over the network.' })
      .exactOptional(),
  })
  .meta({ description: 'Message containing environment configuration for a Lighthouse run.' })

export type Environment = z.infer<typeof EnvironmentSchema>

export const RendererFormattedStringsSchema = z
  .object({
    auditGroupExpandTooltip: z
      .string()
      .meta({ description: 'The tooltip text on an expandable chevron icon.' })
      .exactOptional(),
    calculatorLink: z
      .string()
      .meta({
        description:
          'Text link pointing to the Lighthouse scoring calculator. This link immediately follows a sentence stating the performance score is calculated from the perf metrics.',
      })
      .exactOptional(),
    crcInitialNavigation: z
      .string()
      .meta({ description: 'The label for the initial request in a critical request chain.' })
      .exactOptional(),
    crcLongestDurationLabel: z
      .string()
      .meta({
        description: 'The label for values shown in the summary of critical request chains.',
      })
      .exactOptional(),
    dropdownCopyJSON: z
      .string()
      .meta({
        description:
          'Option in a dropdown menu that copies the Lighthouse JSON object to the system clipboard.',
      })
      .exactOptional(),
    dropdownDarkTheme: z
      .string()
      .meta({
        description:
          'Option in a dropdown menu that toggles the themeing of the report between Light(default) and Dark themes.',
      })
      .exactOptional(),
    dropdownPrintExpanded: z
      .string()
      .meta({
        description:
          'Option in a dropdown menu that opens a full Lighthouse report in a print dialog.',
      })
      .exactOptional(),
    dropdownPrintSummary: z
      .string()
      .meta({
        description:
          'Option in a dropdown menu that opens a small, summary report in a print dialog.',
      })
      .exactOptional(),
    dropdownSaveGist: z
      .string()
      .meta({
        description:
          'Option in a dropdown menu that saves the current report as a new GitHub Gist.',
      })
      .exactOptional(),
    dropdownSaveHTML: z
      .string()
      .meta({
        description:
          "Option in a dropdown menu that saves the Lighthouse report HTML locally to the system as a '.html' file.",
      })
      .exactOptional(),
    dropdownSaveJSON: z
      .string()
      .meta({
        description:
          "Option in a dropdown menu that saves the Lighthouse JSON object to the local system as a '.json' file.",
      })
      .exactOptional(),
    dropdownViewer: z
      .string()
      .meta({
        description:
          'Option in a dropdown menu that opens the current report in the Lighthouse Viewer Application.',
      })
      .exactOptional(),
    errorLabel: z
      .string()
      .meta({ description: 'The label shown next to an audit or metric that has had an error.' })
      .exactOptional(),
    errorMissingAuditInfo: z
      .string()
      .meta({ description: 'The error string shown next to an erroring audit.' })
      .exactOptional(),
    footerIssue: z
      .string()
      .meta({
        description: 'Label for button to create an issue against the Lighthouse GitHub project.',
      })
      .exactOptional(),
    labDataTitle: z
      .string()
      .meta({ description: 'The title of the lab data performance category.' })
      .exactOptional(),
    lsPerformanceCategoryDescription: z
      .string()
      .meta({
        description: 'The disclaimer shown under performance explaining that the network can vary.',
      })
      .exactOptional(),
    manualAuditsGroupTitle: z
      .string()
      .meta({
        description: 'The heading shown above a list of audits that were not computerd in the run.',
      })
      .exactOptional(),
    notApplicableAuditsGroupTitle: z
      .string()
      .meta({
        description: 'The heading shown above a list of audits that do not apply to a page.',
      })
      .exactOptional(),
    opportunityResourceColumnLabel: z
      .string()
      .meta({
        description: 'The heading for the estimated page load savings opportunity of an audit.',
      })
      .exactOptional(),
    opportunitySavingsColumnLabel: z
      .string()
      .meta({
        description: 'The heading for the estimated page load savings of opportunity audits.',
      })
      .exactOptional(),
    passedAuditsGroupTitle: z
      .string()
      .meta({ description: 'The heading that is shown above a list of audits that are passing.' })
      .exactOptional(),
    runtimeDesktopEmulation: z
      .string()
      .meta({
        description:
          'Descriptive explanation for emulation setting when emulating a generic desktop form factor, as opposed to a mobile-device like form factor.',
      })
      .exactOptional(),
    runtimeMobileEmulation: z
      .string()
      .meta({
        description:
          'Descriptive explanation for emulation setting when emulating a Nexus 5X mobile device.',
      })
      .exactOptional(),
    runtimeNoEmulation: z
      .string()
      .meta({
        description:
          'Descriptive explanation for emulation setting when no device emulation is set.',
      })
      .exactOptional(),
    runtimeSettingsAxeVersion: z
      .string()
      .meta({
        description: 'Label for a row in a table that shows the version of the Axe library used',
      })
      .exactOptional(),
    runtimeSettingsBenchmark: z
      .string()
      .meta({
        description:
          'Label for a row in a table that shows the estimated CPU power of the machine running Lighthouse. Example row values: 532, 1492, 783.',
      })
      .exactOptional(),
    runtimeSettingsCPUThrottling: z
      .string()
      .meta({
        description:
          'Label for a row in a table that describes the CPU throttling conditions that were used during a Lighthouse run, if any.',
      })
      .exactOptional(),
    runtimeSettingsChannel: z
      .string()
      .meta({
        description:
          'Label for a row in a table that shows in what tool Lighthouse is being run (e.g. The lighthouse CLI, Chrome DevTools, Lightrider, WebPageTest, etc).',
      })
      .exactOptional(),
    runtimeSettingsDevice: z
      .string()
      .meta({
        description:
          "Label for a row in a table that describes the kind of device that was emulated for the Lighthouse run. Example values for row elements: 'No Emulation', 'Emulated Desktop', etc.",
      })
      .exactOptional(),
    runtimeSettingsFetchTime: z
      .string()
      .meta({
        description:
          'Label for a row in a table that shows the time at which a Lighthouse run was conducted; formatted as a timestamp, e.g. Jan 1, 1970 12:00 AM UTC.',
      })
      .exactOptional(),
    runtimeSettingsNetworkThrottling: z
      .string()
      .meta({
        description:
          'Label for a row in a table that describes the network throttling conditions that were used during a Lighthouse run, if any.',
      })
      .exactOptional(),
    runtimeSettingsTitle: z
      .string()
      .meta({
        description:
          'Title of the Runtime settings table in a Lighthouse report. Runtime settings are the environment configurations that a specific report used at auditing time.',
      })
      .exactOptional(),
    runtimeSettingsUA: z
      .string()
      .meta({
        description:
          'Label for a row in a table that shows the User Agent that was detected on the Host machine that ran Lighthouse.',
      })
      .exactOptional(),
    runtimeSettingsUANetwork: z
      .string()
      .meta({
        description:
          'Label for a row in a table that shows the User Agent that was used to send out all network requests during the Lighthouse run.',
      })
      .exactOptional(),
    runtimeSettingsUrl: z
      .string()
      .meta({
        description:
          'Label for a row in a table that shows the URL that was audited during a Lighthouse run.',
      })
      .exactOptional(),
    runtimeUnknown: z
      .string()
      .meta({
        description:
          'Descriptive explanation for a runtime setting that is set to an unknown value.',
      })
      .exactOptional(),
    scorescaleLabel: z
      .string()
      .meta({
        description: 'The label that explains the score gauges scale (0-49, 50-89, 90-100).',
      })
      .exactOptional(),
    showRelevantAudits: z
      .string()
      .meta({
        description:
          'Label preceding a radio control for filtering the list of audits. The radio choices are various performance metrics (FCP, LCP, TBT), and if chosen, the audits in the report are hidden if they are not relevant to the selected metric.',
      })
      .exactOptional(),
    snippetCollapseButtonLabel: z
      .string()
      .meta({ description: 'The label for the button to show only a few lines of a snippet' })
      .exactOptional(),
    snippetExpandButtonLabel: z
      .string()
      .meta({ description: 'The label for the button to show all lines of a snippet' })
      .exactOptional(),
    thirdPartyResourcesLabel: z
      .string()
      .meta({ description: 'This label is for a filter checkbox above a table of items' })
      .exactOptional(),
    throttlingProvided: z
      .string()
      .meta({
        description:
          'Descriptive explanation for environment throttling that was provided by the runtime environment instead of provided by Lighthouse throttling.',
      })
      .exactOptional(),
    toplevelWarningsMessage: z
      .string()
      .meta({
        description:
          'The label shown preceding important warnings that may have invalidated an entire report.',
      })
      .exactOptional(),
    varianceDisclaimer: z
      .string()
      .meta({ description: 'The disclaimer shown below a performance metric value.' })
      .exactOptional(),
    viewTreemapLabel: z
      .string()
      .meta({ description: 'Label for a button that opens the Treemap App' })
      .exactOptional(),
    warningAuditsGroupTitle: z
      .string()
      .meta({ description: 'The heading that is shown above a list of audits that have warnings' })
      .exactOptional(),
    warningHeader: z
      .string()
      .meta({ description: 'The label shown above a bulleted list of warnings.' })
      .exactOptional(),
  })
  .meta({ description: 'Message holding the formatted strings used in the renderer.' })

export type RendererFormattedStrings = z.infer<typeof RendererFormattedStringsSchema>

export const I18nSchema = z
  .object({
    rendererFormattedStrings: RendererFormattedStringsSchema.meta({
      description: 'Internationalized strings that are formatted to the locale in configSettings.',
    }).exactOptional(),
  })
  .meta({ description: 'Message containing the i18n data for the LHR - Version 1.' })

export type I18n = z.infer<typeof I18nSchema>

export const LhrEntitySchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'Optional. An optional category name for the entity.' })
      .exactOptional(),
    homepage: z
      .string()
      .meta({ description: 'Optional. An optional homepage URL of the entity.' })
      .exactOptional(),
    isFirstParty: z
      .boolean()
      .meta({
        description: 'Optional. An optional flag indicating if the entity is the first party.',
      })
      .exactOptional(),
    isUnrecognized: z
      .boolean()
      .meta({
        description: 'Optional. An optional flag indicating if the entity is not recognized.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Required. Name of the entity.' }).exactOptional(),
    origins: z
      .array(z.string())
      .meta({ description: 'Required. A list of URL origin strings that belong to this entity.' })
      .exactOptional(),
  })
  .meta({ description: 'Message containing an Entity.' })

export type LhrEntity = z.infer<typeof LhrEntitySchema>

export const LighthouseAuditResultV5Schema = z
  .object({
    description: z.string().meta({ description: 'The description of the audit.' }).exactOptional(),
    details: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({ description: 'Freeform details section of the audit.' })
      .exactOptional(),
    displayValue: z
      .string()
      .meta({ description: 'The value that should be displayed on the UI for this audit.' })
      .exactOptional(),
    errorMessage: z
      .string()
      .meta({ description: 'An error message from a thrown error inside the audit.' })
      .exactOptional(),
    explanation: z
      .string()
      .meta({ description: 'An explanation of the errors in the audit.' })
      .exactOptional(),
    id: z.string().meta({ description: "The audit's id." }).exactOptional(),
    numericUnit: z
      .string()
      .meta({
        description:
          'The unit of the numeric_value field. Used to format the numeric value for display.',
      })
      .exactOptional(),
    numericValue: z
      .number()
      .meta({
        description:
          'A numeric value that has a meaning specific to the audit, e.g. the number of nodes in the DOM or the timestamp of a specific load event. More information can be found in the audit details, if present.',
      })
      .exactOptional(),
    score: z.any().meta({ description: 'The score of the audit, can be null.' }).exactOptional(),
    scoreDisplayMode: z
      .string()
      .meta({ description: 'The enumerated score display mode.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The human readable title.' }).exactOptional(),
    warnings: z
      .any()
      .meta({ description: 'Possible warnings that occurred in the audit, can be null.' })
      .exactOptional(),
  })
  .meta({ description: "An audit's result object in a Lighthouse result." })

export type LighthouseAuditResultV5 = z.infer<typeof LighthouseAuditResultV5Schema>

export const RuntimeErrorSchema = z
  .object({
    code: z.string().meta({ description: 'The enumerated Lighthouse Error code.' }).exactOptional(),
    message: z
      .string()
      .meta({ description: 'A human readable message explaining the error code.' })
      .exactOptional(),
  })
  .meta({ description: 'Message containing a runtime error config.' })

export type RuntimeError = z.infer<typeof RuntimeErrorSchema>

export const StackPackSchema = z
  .object({
    descriptions: z
      .record(z.string(), z.string())
      .meta({ description: 'The stack pack advice strings.' })
      .exactOptional(),
    iconDataURL: z.string().meta({ description: 'The stack pack icon data uri.' }).exactOptional(),
    id: z.string().meta({ description: 'The stack pack id.' }).exactOptional(),
    title: z.string().meta({ description: 'The stack pack title.' }).exactOptional(),
  })
  .meta({ description: 'Message containing Stack Pack information.' })

export type StackPack = z.infer<typeof StackPackSchema>

export const TimingSchema = z
  .object({
    total: z
      .number()
      .meta({ description: "The total duration of Lighthouse's run." })
      .exactOptional(),
  })
  .meta({ description: 'Message containing the performance timing data for the Lighthouse run.' })

export type Timing = z.infer<typeof TimingSchema>

export const LighthouseResultV5Schema = z
  .object({
    audits: z
      .record(z.string(), LighthouseAuditResultV5Schema)
      .meta({ description: 'Map of audits in the LHR.' })
      .exactOptional(),
    categories: CategoriesSchema.meta({
      description: 'Map of categories in the LHR.',
    }).exactOptional(),
    categoryGroups: z
      .record(z.string(), CategoryGroupV5Schema)
      .meta({ description: 'Map of category groups in the LHR.' })
      .exactOptional(),
    configSettings: ConfigSettingsSchema.meta({
      description: 'The configuration settings for this LHR.',
    }).exactOptional(),
    entities: z
      .array(LhrEntitySchema)
      .meta({ description: 'Entity classification data.' })
      .exactOptional(),
    environment: EnvironmentSchema.meta({
      description: 'Environment settings that were used when making this LHR.',
    }).exactOptional(),
    fetchTime: z
      .string()
      .meta({ description: 'The time that this run was fetched.' })
      .exactOptional(),
    finalDisplayedUrl: z
      .string()
      .meta({ description: 'URL displayed on the page after Lighthouse finishes.' })
      .exactOptional(),
    finalUrl: z
      .string()
      .meta({ description: 'The final resolved url that was audited.' })
      .exactOptional(),
    fullPageScreenshot: z
      .any()
      .meta({
        description:
          'Screenshot data of the full page, along with node rects relevant to the audit results.',
      })
      .exactOptional(),
    i18n: I18nSchema.meta({
      description: 'The internationalization strings that are required to render the LHR.',
    }).exactOptional(),
    lighthouseVersion: z
      .string()
      .meta({ description: 'The lighthouse version that was used to generate this LHR.' })
      .exactOptional(),
    mainDocumentUrl: z
      .string()
      .meta({ description: 'URL of the main document request of the final navigation.' })
      .exactOptional(),
    requestedUrl: z.string().meta({ description: 'The original requested url.' }).exactOptional(),
    runWarnings: z
      .array(z.any())
      .meta({
        description: 'List of all run warnings in the LHR. Will always output to at least `[]`.',
      })
      .exactOptional(),
    runtimeError: RuntimeErrorSchema.meta({
      description:
        'A top-level error message that, if present, indicates a serious enough problem that this Lighthouse result may need to be discarded.',
    }).exactOptional(),
    stackPacks: z
      .array(StackPackSchema)
      .meta({ description: 'The Stack Pack advice strings.' })
      .exactOptional(),
    timing: TimingSchema.meta({ description: 'Timing information for this LHR.' }).exactOptional(),
    userAgent: z
      .string()
      .meta({ description: 'The user agent that was used to run this LHR.' })
      .exactOptional(),
  })
  .meta({ description: 'The Lighthouse result object.' })

export type LighthouseResultV5 = z.infer<typeof LighthouseResultV5Schema>

export const UserPageLoadMetricV5Schema = z
  .object({
    category: z
      .string()
      .meta({ description: 'The category of the specific time metric.' })
      .exactOptional(),
    distributions: z
      .array(BucketSchema)
      .meta({ description: 'Metric distributions. Proportions should sum up to 1.' })
      .exactOptional(),
    formFactor: z
      .string()
      .meta({ description: 'Identifies the form factor of the metric being collected.' })
      .exactOptional(),
    median: z
      .int32()
      .meta({ description: 'The median number of the metric, in millisecond.' })
      .exactOptional(),
    metricId: z
      .string()
      .meta({ description: 'Identifies the type of the metric.' })
      .exactOptional(),
    percentile: z
      .int32()
      .meta({
        description:
          'We use this field to store certain percentile value for this metric. For v4, this field contains pc50. For v5, this field contains pc90.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A CrUX metric object for a single metric and form factor.' })

export type UserPageLoadMetricV5 = z.infer<typeof UserPageLoadMetricV5Schema>

export const PagespeedApiLoadingExperienceV5Schema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The url, pattern or origin which the metrics are on.' })
      .exactOptional(),
    initial_url: z
      .string()
      .meta({ description: 'The requested URL, which may differ from the resolved "id".' })
      .exactOptional(),
    metrics: z
      .record(z.string(), UserPageLoadMetricV5Schema)
      .meta({ description: 'The map of .' })
      .exactOptional(),
    origin_fallback: z
      .boolean()
      .meta({
        description: 'True if the result is an origin fallback from a page, false otherwise.',
      })
      .exactOptional(),
    overall_category: z
      .string()
      .meta({ description: 'The human readable speed "category" of the id.' })
      .exactOptional(),
  })
  .meta({ description: 'The CrUX loading experience object that contains CrUX data breakdowns.' })

export type PagespeedApiLoadingExperienceV5 = z.infer<typeof PagespeedApiLoadingExperienceV5Schema>

export const PagespeedVersionSchema = z
  .object({
    major: z
      .string()
      .meta({
        description: 'The major version number of PageSpeed used to generate these results.',
      })
      .exactOptional(),
    minor: z
      .string()
      .meta({
        description: 'The minor version number of PageSpeed used to generate these results.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Pagespeed Version object.' })

export type PagespeedVersion = z.infer<typeof PagespeedVersionSchema>

export const PagespeedApiPagespeedResponseV5Schema = z
  .object({
    analysisUTCTimestamp: z
      .string()
      .meta({ description: 'The UTC timestamp of this analysis.' })
      .exactOptional(),
    captchaResult: z.string().meta({ description: 'The captcha verify result' }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Canonicalized and final URL for the document, after following page redirects (if any).',
      })
      .exactOptional(),
    kind: z.string().meta({ description: 'Kind of result.' }).exactOptional(),
    lighthouseResult: LighthouseResultV5Schema.meta({
      description: 'Lighthouse response for the audit url as an object.',
    }).exactOptional(),
    loadingExperience: PagespeedApiLoadingExperienceV5Schema.meta({
      description: "Metrics of end users' page loading experience.",
    }).exactOptional(),
    originLoadingExperience: PagespeedApiLoadingExperienceV5Schema.meta({
      description: 'Metrics of the aggregated page loading experience of the origin',
    }).exactOptional(),
    version: PagespeedVersionSchema.meta({
      description: 'The version of PageSpeed used to generate these results.',
    }).exactOptional(),
  })
  .meta({ description: 'The Pagespeed API response object.' })

export type PagespeedApiPagespeedResponseV5 = z.infer<typeof PagespeedApiPagespeedResponseV5Schema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    url: z.string(),
    captchaToken: z.string().exactOptional(),
    category: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'CATEGORY_UNSPECIFIED',
            'ACCESSIBILITY',
            'BEST_PRACTICES',
            'PERFORMANCE',
            'PWA',
            'SEO',
          ]),
        ),
      )
      .exactOptional(),
    locale: z.string().exactOptional(),
    strategy: z.enum(['STRATEGY_UNSPECIFIED', 'DESKTOP', 'MOBILE']).exactOptional(),
    utm_campaign: z.string().exactOptional(),
    utm_source: z.string().exactOptional(),
  }),
  response: PagespeedApiPagespeedResponseV5Schema,
})
