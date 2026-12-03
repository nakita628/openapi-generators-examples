import { t } from 'elysia'

export const AuditRefsSchema = t.Object(
  {
    acronym: t.Optional(
      t.String({ description: 'The conventional acronym for the audit/metric.' }),
    ),
    group: t.Optional(
      t.String({ description: 'The category group that the audit belongs to (optional).' }),
    ),
    id: t.Optional(t.String({ description: 'The audit ref id.' })),
    relevantAudits: t.Optional(
      t.Array(t.String(), { description: 'Any audit IDs closely relevant to this one.' }),
    ),
    weight: t.Optional(
      t.Number({
        format: 'double',
        description: "The weight this audit's score has on the overall category score.",
      }),
    ),
  },
  {
    description:
      'A light reference to an audit by id, used to group and weight audits in a given category.',
  },
)

export const BucketSchema = t.Object(
  {
    max: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "Upper bound for a bucket's range.",
      }),
    ),
    min: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "Lower bound for a bucket's range.",
      }),
    ),
    proportion: t.Optional(
      t.Number({ format: 'double', description: 'The proportion of data in this bucket.' }),
    ),
  },
  {
    description:
      "A proportion of data in the total distribution, bucketed by a min/max percentage. Each bucket's range is bounded by min <= x < max, In millisecond.",
  },
)

export const LighthouseCategoryV5Schema = t.Object(
  {
    auditRefs: t.Optional(
      t.Array(AuditRefsSchema, {
        description: 'An array of references to all the audit members of this category.',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'A more detailed description of the category and its importance.' }),
    ),
    id: t.Optional(t.String({ description: 'The string identifier of the category.' })),
    manualDescription: t.Optional(
      t.String({ description: 'A description for the manual audits in the category.' }),
    ),
    score: t.Optional(t.Unknown()),
    title: t.Optional(t.String({ description: 'The human-friendly name of the category.' })),
  },
  { description: 'A Lighthouse category.' },
)

export const CategoriesSchema = t.Object(
  {
    accessibility: t.Optional(LighthouseCategoryV5Schema),
    'best-practices': t.Optional(LighthouseCategoryV5Schema),
    performance: t.Optional(LighthouseCategoryV5Schema),
    pwa: t.Optional(LighthouseCategoryV5Schema),
    seo: t.Optional(LighthouseCategoryV5Schema),
  },
  { description: 'The categories in a Lighthouse run.' },
)

export const CategoryGroupV5Schema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'The description of what the category is grouping' }),
    ),
    title: t.Optional(t.String({ description: 'The human readable title of the group' })),
  },
  { description: 'Message containing a category' },
)

export const ConfigSettingsSchema = t.Object(
  {
    channel: t.Optional(
      t.String({
        description:
          'How Lighthouse was run, e.g. from the Chrome extension or from the npm module.',
      }),
    ),
    emulatedFormFactor: t.Optional(
      t.String({
        description:
          'The form factor the emulation should use. This field is deprecated, form_factor should be used instead.',
      }),
    ),
    formFactor: t.Optional(
      t.String({
        description:
          'How Lighthouse should interpret this run in regards to scoring performance metrics and skipping mobile-only tests in desktop.',
      }),
    ),
    locale: t.Optional(t.String({ description: 'The locale setting.' })),
    onlyCategories: t.Optional(t.Unknown()),
  },
  { description: 'Message containing the configuration settings for the Lighthouse run.' },
)

export const EnvironmentSchema = t.Object(
  {
    benchmarkIndex: t.Optional(
      t.Number({
        format: 'double',
        description: 'The benchmark index number that indicates rough device class.',
      }),
    ),
    credits: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'The version of libraries with which these results were generated. Ex: axe-core.',
      }),
    ),
    hostUserAgent: t.Optional(
      t.String({ description: 'The user agent string of the version of Chrome used.' }),
    ),
    networkUserAgent: t.Optional(
      t.String({ description: 'The user agent string that was sent over the network.' }),
    ),
  },
  { description: 'Message containing environment configuration for a Lighthouse run.' },
)

export const RendererFormattedStringsSchema = t.Object(
  {
    auditGroupExpandTooltip: t.Optional(
      t.String({ description: 'The tooltip text on an expandable chevron icon.' }),
    ),
    calculatorLink: t.Optional(
      t.String({
        description:
          'Text link pointing to the Lighthouse scoring calculator. This link immediately follows a sentence stating the performance score is calculated from the perf metrics.',
      }),
    ),
    crcInitialNavigation: t.Optional(
      t.String({ description: 'The label for the initial request in a critical request chain.' }),
    ),
    crcLongestDurationLabel: t.Optional(
      t.String({
        description: 'The label for values shown in the summary of critical request chains.',
      }),
    ),
    dropdownCopyJSON: t.Optional(
      t.String({
        description:
          'Option in a dropdown menu that copies the Lighthouse JSON object to the system clipboard.',
      }),
    ),
    dropdownDarkTheme: t.Optional(
      t.String({
        description:
          'Option in a dropdown menu that toggles the themeing of the report between Light(default) and Dark themes.',
      }),
    ),
    dropdownPrintExpanded: t.Optional(
      t.String({
        description:
          'Option in a dropdown menu that opens a full Lighthouse report in a print dialog.',
      }),
    ),
    dropdownPrintSummary: t.Optional(
      t.String({
        description:
          'Option in a dropdown menu that opens a small, summary report in a print dialog.',
      }),
    ),
    dropdownSaveGist: t.Optional(
      t.String({
        description:
          'Option in a dropdown menu that saves the current report as a new GitHub Gist.',
      }),
    ),
    dropdownSaveHTML: t.Optional(
      t.String({
        description:
          "Option in a dropdown menu that saves the Lighthouse report HTML locally to the system as a '.html' file.",
      }),
    ),
    dropdownSaveJSON: t.Optional(
      t.String({
        description:
          "Option in a dropdown menu that saves the Lighthouse JSON object to the local system as a '.json' file.",
      }),
    ),
    dropdownViewer: t.Optional(
      t.String({
        description:
          'Option in a dropdown menu that opens the current report in the Lighthouse Viewer Application.',
      }),
    ),
    errorLabel: t.Optional(
      t.String({
        description: 'The label shown next to an audit or metric that has had an error.',
      }),
    ),
    errorMissingAuditInfo: t.Optional(
      t.String({ description: 'The error string shown next to an erroring audit.' }),
    ),
    footerIssue: t.Optional(
      t.String({
        description: 'Label for button to create an issue against the Lighthouse GitHub project.',
      }),
    ),
    labDataTitle: t.Optional(
      t.String({ description: 'The title of the lab data performance category.' }),
    ),
    lsPerformanceCategoryDescription: t.Optional(
      t.String({
        description: 'The disclaimer shown under performance explaining that the network can vary.',
      }),
    ),
    manualAuditsGroupTitle: t.Optional(
      t.String({
        description: 'The heading shown above a list of audits that were not computerd in the run.',
      }),
    ),
    notApplicableAuditsGroupTitle: t.Optional(
      t.String({
        description: 'The heading shown above a list of audits that do not apply to a page.',
      }),
    ),
    opportunityResourceColumnLabel: t.Optional(
      t.String({
        description: 'The heading for the estimated page load savings opportunity of an audit.',
      }),
    ),
    opportunitySavingsColumnLabel: t.Optional(
      t.String({
        description: 'The heading for the estimated page load savings of opportunity audits.',
      }),
    ),
    passedAuditsGroupTitle: t.Optional(
      t.String({
        description: 'The heading that is shown above a list of audits that are passing.',
      }),
    ),
    runtimeDesktopEmulation: t.Optional(
      t.String({
        description:
          'Descriptive explanation for emulation setting when emulating a generic desktop form factor, as opposed to a mobile-device like form factor.',
      }),
    ),
    runtimeMobileEmulation: t.Optional(
      t.String({
        description:
          'Descriptive explanation for emulation setting when emulating a Nexus 5X mobile device.',
      }),
    ),
    runtimeNoEmulation: t.Optional(
      t.String({
        description:
          'Descriptive explanation for emulation setting when no device emulation is set.',
      }),
    ),
    runtimeSettingsAxeVersion: t.Optional(
      t.String({
        description: 'Label for a row in a table that shows the version of the Axe library used',
      }),
    ),
    runtimeSettingsBenchmark: t.Optional(
      t.String({
        description:
          'Label for a row in a table that shows the estimated CPU power of the machine running Lighthouse. Example row values: 532, 1492, 783.',
      }),
    ),
    runtimeSettingsCPUThrottling: t.Optional(
      t.String({
        description:
          'Label for a row in a table that describes the CPU throttling conditions that were used during a Lighthouse run, if any.',
      }),
    ),
    runtimeSettingsChannel: t.Optional(
      t.String({
        description:
          'Label for a row in a table that shows in what tool Lighthouse is being run (e.g. The lighthouse CLI, Chrome DevTools, Lightrider, WebPageTest, etc).',
      }),
    ),
    runtimeSettingsDevice: t.Optional(
      t.String({
        description:
          "Label for a row in a table that describes the kind of device that was emulated for the Lighthouse run. Example values for row elements: 'No Emulation', 'Emulated Desktop', etc.",
      }),
    ),
    runtimeSettingsFetchTime: t.Optional(
      t.String({
        description:
          'Label for a row in a table that shows the time at which a Lighthouse run was conducted; formatted as a timestamp, e.g. Jan 1, 1970 12:00 AM UTC.',
      }),
    ),
    runtimeSettingsNetworkThrottling: t.Optional(
      t.String({
        description:
          'Label for a row in a table that describes the network throttling conditions that were used during a Lighthouse run, if any.',
      }),
    ),
    runtimeSettingsTitle: t.Optional(
      t.String({
        description:
          'Title of the Runtime settings table in a Lighthouse report. Runtime settings are the environment configurations that a specific report used at auditing time.',
      }),
    ),
    runtimeSettingsUA: t.Optional(
      t.String({
        description:
          'Label for a row in a table that shows the User Agent that was detected on the Host machine that ran Lighthouse.',
      }),
    ),
    runtimeSettingsUANetwork: t.Optional(
      t.String({
        description:
          'Label for a row in a table that shows the User Agent that was used to send out all network requests during the Lighthouse run.',
      }),
    ),
    runtimeSettingsUrl: t.Optional(
      t.String({
        description:
          'Label for a row in a table that shows the URL that was audited during a Lighthouse run.',
      }),
    ),
    runtimeUnknown: t.Optional(
      t.String({
        description:
          'Descriptive explanation for a runtime setting that is set to an unknown value.',
      }),
    ),
    scorescaleLabel: t.Optional(
      t.String({
        description: 'The label that explains the score gauges scale (0-49, 50-89, 90-100).',
      }),
    ),
    showRelevantAudits: t.Optional(
      t.String({
        description:
          'Label preceding a radio control for filtering the list of audits. The radio choices are various performance metrics (FCP, LCP, TBT), and if chosen, the audits in the report are hidden if they are not relevant to the selected metric.',
      }),
    ),
    snippetCollapseButtonLabel: t.Optional(
      t.String({ description: 'The label for the button to show only a few lines of a snippet' }),
    ),
    snippetExpandButtonLabel: t.Optional(
      t.String({ description: 'The label for the button to show all lines of a snippet' }),
    ),
    thirdPartyResourcesLabel: t.Optional(
      t.String({ description: 'This label is for a filter checkbox above a table of items' }),
    ),
    throttlingProvided: t.Optional(
      t.String({
        description:
          'Descriptive explanation for environment throttling that was provided by the runtime environment instead of provided by Lighthouse throttling.',
      }),
    ),
    toplevelWarningsMessage: t.Optional(
      t.String({
        description:
          'The label shown preceding important warnings that may have invalidated an entire report.',
      }),
    ),
    varianceDisclaimer: t.Optional(
      t.String({ description: 'The disclaimer shown below a performance metric value.' }),
    ),
    viewTreemapLabel: t.Optional(
      t.String({ description: 'Label for a button that opens the Treemap App' }),
    ),
    warningAuditsGroupTitle: t.Optional(
      t.String({
        description: 'The heading that is shown above a list of audits that have warnings',
      }),
    ),
    warningHeader: t.Optional(
      t.String({ description: 'The label shown above a bulleted list of warnings.' }),
    ),
  },
  { description: 'Message holding the formatted strings used in the renderer.' },
)

export const I18nSchema = t.Object(
  { rendererFormattedStrings: t.Optional(RendererFormattedStringsSchema) },
  { description: 'Message containing the i18n data for the LHR - Version 1.' },
)

export const LhrEntitySchema = t.Object(
  {
    category: t.Optional(
      t.String({ description: 'Optional. An optional category name for the entity.' }),
    ),
    homepage: t.Optional(
      t.String({ description: 'Optional. An optional homepage URL of the entity.' }),
    ),
    isFirstParty: t.Optional(
      t.Boolean({
        description: 'Optional. An optional flag indicating if the entity is the first party.',
      }),
    ),
    isUnrecognized: t.Optional(
      t.Boolean({
        description: 'Optional. An optional flag indicating if the entity is not recognized.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Required. Name of the entity.' })),
    origins: t.Optional(
      t.Array(t.String(), {
        description: 'Required. A list of URL origin strings that belong to this entity.',
      }),
    ),
  },
  { description: 'Message containing an Entity.' },
)

export const LighthouseAuditResultV5Schema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the audit.' })),
    details: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'Freeform details section of the audit.' }),
    ),
    displayValue: t.Optional(
      t.String({ description: 'The value that should be displayed on the UI for this audit.' }),
    ),
    errorMessage: t.Optional(
      t.String({ description: 'An error message from a thrown error inside the audit.' }),
    ),
    explanation: t.Optional(
      t.String({ description: 'An explanation of the errors in the audit.' }),
    ),
    id: t.Optional(t.String({ description: "The audit's id." })),
    numericUnit: t.Optional(
      t.String({
        description:
          'The unit of the numeric_value field. Used to format the numeric value for display.',
      }),
    ),
    numericValue: t.Optional(
      t.Number({
        format: 'double',
        description:
          'A numeric value that has a meaning specific to the audit, e.g. the number of nodes in the DOM or the timestamp of a specific load event. More information can be found in the audit details, if present.',
      }),
    ),
    score: t.Optional(t.Unknown()),
    scoreDisplayMode: t.Optional(t.String({ description: 'The enumerated score display mode.' })),
    title: t.Optional(t.String({ description: 'The human readable title.' })),
    warnings: t.Optional(t.Unknown()),
  },
  { description: "An audit's result object in a Lighthouse result." },
)

export const RuntimeErrorSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'The enumerated Lighthouse Error code.' })),
    message: t.Optional(
      t.String({ description: 'A human readable message explaining the error code.' }),
    ),
  },
  { description: 'Message containing a runtime error config.' },
)

export const StackPackSchema = t.Object(
  {
    descriptions: t.Optional(
      t.Record(t.String(), t.String(), { description: 'The stack pack advice strings.' }),
    ),
    iconDataURL: t.Optional(t.String({ description: 'The stack pack icon data uri.' })),
    id: t.Optional(t.String({ description: 'The stack pack id.' })),
    title: t.Optional(t.String({ description: 'The stack pack title.' })),
  },
  { description: 'Message containing Stack Pack information.' },
)

export const TimingSchema = t.Object(
  {
    total: t.Optional(
      t.Number({ format: 'double', description: "The total duration of Lighthouse's run." }),
    ),
  },
  { description: 'Message containing the performance timing data for the Lighthouse run.' },
)

export const LighthouseResultV5Schema = t.Object(
  {
    audits: t.Optional(
      t.Record(t.String(), LighthouseAuditResultV5Schema, {
        description: 'Map of audits in the LHR.',
      }),
    ),
    categories: t.Optional(CategoriesSchema),
    categoryGroups: t.Optional(
      t.Record(t.String(), CategoryGroupV5Schema, {
        description: 'Map of category groups in the LHR.',
      }),
    ),
    configSettings: t.Optional(ConfigSettingsSchema),
    entities: t.Optional(t.Array(LhrEntitySchema, { description: 'Entity classification data.' })),
    environment: t.Optional(EnvironmentSchema),
    fetchTime: t.Optional(t.String({ description: 'The time that this run was fetched.' })),
    finalDisplayedUrl: t.Optional(
      t.String({ description: 'URL displayed on the page after Lighthouse finishes.' }),
    ),
    finalUrl: t.Optional(t.String({ description: 'The final resolved url that was audited.' })),
    fullPageScreenshot: t.Optional(t.Unknown()),
    i18n: t.Optional(I18nSchema),
    lighthouseVersion: t.Optional(
      t.String({ description: 'The lighthouse version that was used to generate this LHR.' }),
    ),
    mainDocumentUrl: t.Optional(
      t.String({ description: 'URL of the main document request of the final navigation.' }),
    ),
    requestedUrl: t.Optional(t.String({ description: 'The original requested url.' })),
    runWarnings: t.Optional(
      t.Array(t.Unknown(), {
        description: 'List of all run warnings in the LHR. Will always output to at least `[]`.',
      }),
    ),
    runtimeError: t.Optional(RuntimeErrorSchema),
    stackPacks: t.Optional(
      t.Array(StackPackSchema, { description: 'The Stack Pack advice strings.' }),
    ),
    timing: t.Optional(TimingSchema),
    userAgent: t.Optional(
      t.String({ description: 'The user agent that was used to run this LHR.' }),
    ),
  },
  { description: 'The Lighthouse result object.' },
)

export const UserPageLoadMetricV5Schema = t.Object(
  {
    category: t.Optional(t.String({ description: 'The category of the specific time metric.' })),
    distributions: t.Optional(
      t.Array(BucketSchema, {
        description: 'Metric distributions. Proportions should sum up to 1.',
      }),
    ),
    formFactor: t.Optional(
      t.String({ description: 'Identifies the form factor of the metric being collected.' }),
    ),
    median: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The median number of the metric, in millisecond.',
      }),
    ),
    metricId: t.Optional(t.String({ description: 'Identifies the type of the metric.' })),
    percentile: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'We use this field to store certain percentile value for this metric. For v4, this field contains pc50. For v5, this field contains pc90.',
      }),
    ),
  },
  { description: 'A CrUX metric object for a single metric and form factor.' },
)

export const PagespeedApiLoadingExperienceV5Schema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'The url, pattern or origin which the metrics are on.' }),
    ),
    initial_url: t.Optional(
      t.String({ description: 'The requested URL, which may differ from the resolved "id".' }),
    ),
    metrics: t.Optional(
      t.Record(t.String(), UserPageLoadMetricV5Schema, { description: 'The map of .' }),
    ),
    origin_fallback: t.Optional(
      t.Boolean({
        description: 'True if the result is an origin fallback from a page, false otherwise.',
      }),
    ),
    overall_category: t.Optional(
      t.String({ description: 'The human readable speed "category" of the id.' }),
    ),
  },
  { description: 'The CrUX loading experience object that contains CrUX data breakdowns.' },
)

export const PagespeedVersionSchema = t.Object(
  {
    major: t.Optional(
      t.String({
        description: 'The major version number of PageSpeed used to generate these results.',
      }),
    ),
    minor: t.Optional(
      t.String({
        description: 'The minor version number of PageSpeed used to generate these results.',
      }),
    ),
  },
  { description: 'The Pagespeed Version object.' },
)

export const PagespeedApiPagespeedResponseV5Schema = t.Object(
  {
    analysisUTCTimestamp: t.Optional(
      t.String({ description: 'The UTC timestamp of this analysis.' }),
    ),
    captchaResult: t.Optional(t.String({ description: 'The captcha verify result' })),
    id: t.Optional(
      t.String({
        description:
          'Canonicalized and final URL for the document, after following page redirects (if any).',
      }),
    ),
    kind: t.Optional(t.String({ description: 'Kind of result.' })),
    lighthouseResult: t.Optional(LighthouseResultV5Schema),
    loadingExperience: t.Optional(PagespeedApiLoadingExperienceV5Schema),
    originLoadingExperience: t.Optional(PagespeedApiLoadingExperienceV5Schema),
    version: t.Optional(PagespeedVersionSchema),
  },
  { description: 'The Pagespeed API response object.' },
)
