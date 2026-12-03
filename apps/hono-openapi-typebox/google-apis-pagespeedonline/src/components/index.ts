import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AuditRefsSchema = Type.Object(
  {
    acronym: Type.Optional(
      Type.String({ description: 'The conventional acronym for the audit/metric.' }),
    ),
    group: Type.Optional(
      Type.String({ description: 'The category group that the audit belongs to (optional).' }),
    ),
    id: Type.Optional(Type.String({ description: 'The audit ref id.' })),
    relevantAudits: Type.Optional(
      Type.Array(Type.String(), { description: 'Any audit IDs closely relevant to this one.' }),
    ),
    weight: Type.Optional(
      Type.Number({
        description: "The weight this audit's score has on the overall category score.",
      }),
    ),
  },
  {
    ref: 'AuditRefs',
    description:
      'A light reference to an audit by id, used to group and weight audits in a given category.',
  },
)

export type AuditRefs = Static<typeof AuditRefsSchema>

export const BucketSchema = Type.Object(
  {
    max: Type.Optional(Type.Integer({ description: "Upper bound for a bucket's range." })),
    min: Type.Optional(Type.Integer({ description: "Lower bound for a bucket's range." })),
    proportion: Type.Optional(
      Type.Number({ description: 'The proportion of data in this bucket.' }),
    ),
  },
  {
    ref: 'Bucket',
    description:
      "A proportion of data in the total distribution, bucketed by a min/max percentage. Each bucket's range is bounded by min <= x < max, In millisecond.",
  },
)

export type Bucket = Static<typeof BucketSchema>

export const LighthouseCategoryV5Schema = Type.Object(
  {
    auditRefs: Type.Optional(
      Type.Array(AuditRefsSchema, {
        description: 'An array of references to all the audit members of this category.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'A more detailed description of the category and its importance.',
      }),
    ),
    id: Type.Optional(Type.String({ description: 'The string identifier of the category.' })),
    manualDescription: Type.Optional(
      Type.String({ description: 'A description for the manual audits in the category.' }),
    ),
    score: Type.Optional(
      Type.Any({
        description:
          "The overall score of the category, the weighted average of all its audits. (The category's score, can be null.)",
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The human-friendly name of the category.' })),
  },
  { ref: 'LighthouseCategoryV5', description: 'A Lighthouse category.' },
)

export type LighthouseCategoryV5 = Static<typeof LighthouseCategoryV5Schema>

export const CategoriesSchema = Type.Object(
  {
    accessibility: Type.Optional(LighthouseCategoryV5Schema),
    'best-practices': Type.Optional(LighthouseCategoryV5Schema),
    performance: Type.Optional(LighthouseCategoryV5Schema),
    pwa: Type.Optional(LighthouseCategoryV5Schema),
    seo: Type.Optional(LighthouseCategoryV5Schema),
  },
  { ref: 'Categories', description: 'The categories in a Lighthouse run.' },
)

export type Categories = Static<typeof CategoriesSchema>

export const CategoryGroupV5Schema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'The description of what the category is grouping' }),
    ),
    title: Type.Optional(Type.String({ description: 'The human readable title of the group' })),
  },
  { ref: 'CategoryGroupV5', description: 'Message containing a category' },
)

export type CategoryGroupV5 = Static<typeof CategoryGroupV5Schema>

export const ConfigSettingsSchema = Type.Object(
  {
    channel: Type.Optional(
      Type.String({
        description:
          'How Lighthouse was run, e.g. from the Chrome extension or from the npm module.',
      }),
    ),
    emulatedFormFactor: Type.Optional(
      Type.String({
        description:
          'The form factor the emulation should use. This field is deprecated, form_factor should be used instead.',
      }),
    ),
    formFactor: Type.Optional(
      Type.String({
        description:
          'How Lighthouse should interpret this run in regards to scoring performance metrics and skipping mobile-only tests in desktop.',
      }),
    ),
    locale: Type.Optional(Type.String({ description: 'The locale setting.' })),
    onlyCategories: Type.Optional(
      Type.Any({ description: 'List of categories of audits the run should conduct.' }),
    ),
  },
  {
    ref: 'ConfigSettings',
    description: 'Message containing the configuration settings for the Lighthouse run.',
  },
)

export type ConfigSettings = Static<typeof ConfigSettingsSchema>

export const EnvironmentSchema = Type.Object(
  {
    benchmarkIndex: Type.Optional(
      Type.Number({ description: 'The benchmark index number that indicates rough device class.' }),
    ),
    credits: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'The version of libraries with which these results were generated. Ex: axe-core.',
      }),
    ),
    hostUserAgent: Type.Optional(
      Type.String({ description: 'The user agent string of the version of Chrome used.' }),
    ),
    networkUserAgent: Type.Optional(
      Type.String({ description: 'The user agent string that was sent over the network.' }),
    ),
  },
  {
    ref: 'Environment',
    description: 'Message containing environment configuration for a Lighthouse run.',
  },
)

export type Environment = Static<typeof EnvironmentSchema>

export const RendererFormattedStringsSchema = Type.Object(
  {
    auditGroupExpandTooltip: Type.Optional(
      Type.String({ description: 'The tooltip text on an expandable chevron icon.' }),
    ),
    calculatorLink: Type.Optional(
      Type.String({
        description:
          'Text link pointing to the Lighthouse scoring calculator. This link immediately follows a sentence stating the performance score is calculated from the perf metrics.',
      }),
    ),
    crcInitialNavigation: Type.Optional(
      Type.String({
        description: 'The label for the initial request in a critical request chain.',
      }),
    ),
    crcLongestDurationLabel: Type.Optional(
      Type.String({
        description: 'The label for values shown in the summary of critical request chains.',
      }),
    ),
    dropdownCopyJSON: Type.Optional(
      Type.String({
        description:
          'Option in a dropdown menu that copies the Lighthouse JSON object to the system clipboard.',
      }),
    ),
    dropdownDarkTheme: Type.Optional(
      Type.String({
        description:
          'Option in a dropdown menu that toggles the themeing of the report between Light(default) and Dark themes.',
      }),
    ),
    dropdownPrintExpanded: Type.Optional(
      Type.String({
        description:
          'Option in a dropdown menu that opens a full Lighthouse report in a print dialog.',
      }),
    ),
    dropdownPrintSummary: Type.Optional(
      Type.String({
        description:
          'Option in a dropdown menu that opens a small, summary report in a print dialog.',
      }),
    ),
    dropdownSaveGist: Type.Optional(
      Type.String({
        description:
          'Option in a dropdown menu that saves the current report as a new GitHub Gist.',
      }),
    ),
    dropdownSaveHTML: Type.Optional(
      Type.String({
        description:
          "Option in a dropdown menu that saves the Lighthouse report HTML locally to the system as a '.html' file.",
      }),
    ),
    dropdownSaveJSON: Type.Optional(
      Type.String({
        description:
          "Option in a dropdown menu that saves the Lighthouse JSON object to the local system as a '.json' file.",
      }),
    ),
    dropdownViewer: Type.Optional(
      Type.String({
        description:
          'Option in a dropdown menu that opens the current report in the Lighthouse Viewer Application.',
      }),
    ),
    errorLabel: Type.Optional(
      Type.String({
        description: 'The label shown next to an audit or metric that has had an error.',
      }),
    ),
    errorMissingAuditInfo: Type.Optional(
      Type.String({ description: 'The error string shown next to an erroring audit.' }),
    ),
    footerIssue: Type.Optional(
      Type.String({
        description: 'Label for button to create an issue against the Lighthouse GitHub project.',
      }),
    ),
    labDataTitle: Type.Optional(
      Type.String({ description: 'The title of the lab data performance category.' }),
    ),
    lsPerformanceCategoryDescription: Type.Optional(
      Type.String({
        description: 'The disclaimer shown under performance explaining that the network can vary.',
      }),
    ),
    manualAuditsGroupTitle: Type.Optional(
      Type.String({
        description: 'The heading shown above a list of audits that were not computerd in the run.',
      }),
    ),
    notApplicableAuditsGroupTitle: Type.Optional(
      Type.String({
        description: 'The heading shown above a list of audits that do not apply to a page.',
      }),
    ),
    opportunityResourceColumnLabel: Type.Optional(
      Type.String({
        description: 'The heading for the estimated page load savings opportunity of an audit.',
      }),
    ),
    opportunitySavingsColumnLabel: Type.Optional(
      Type.String({
        description: 'The heading for the estimated page load savings of opportunity audits.',
      }),
    ),
    passedAuditsGroupTitle: Type.Optional(
      Type.String({
        description: 'The heading that is shown above a list of audits that are passing.',
      }),
    ),
    runtimeDesktopEmulation: Type.Optional(
      Type.String({
        description:
          'Descriptive explanation for emulation setting when emulating a generic desktop form factor, as opposed to a mobile-device like form factor.',
      }),
    ),
    runtimeMobileEmulation: Type.Optional(
      Type.String({
        description:
          'Descriptive explanation for emulation setting when emulating a Nexus 5X mobile device.',
      }),
    ),
    runtimeNoEmulation: Type.Optional(
      Type.String({
        description:
          'Descriptive explanation for emulation setting when no device emulation is set.',
      }),
    ),
    runtimeSettingsAxeVersion: Type.Optional(
      Type.String({
        description: 'Label for a row in a table that shows the version of the Axe library used',
      }),
    ),
    runtimeSettingsBenchmark: Type.Optional(
      Type.String({
        description:
          'Label for a row in a table that shows the estimated CPU power of the machine running Lighthouse. Example row values: 532, 1492, 783.',
      }),
    ),
    runtimeSettingsCPUThrottling: Type.Optional(
      Type.String({
        description:
          'Label for a row in a table that describes the CPU throttling conditions that were used during a Lighthouse run, if any.',
      }),
    ),
    runtimeSettingsChannel: Type.Optional(
      Type.String({
        description:
          'Label for a row in a table that shows in what tool Lighthouse is being run (e.g. The lighthouse CLI, Chrome DevTools, Lightrider, WebPageTest, etc).',
      }),
    ),
    runtimeSettingsDevice: Type.Optional(
      Type.String({
        description:
          "Label for a row in a table that describes the kind of device that was emulated for the Lighthouse run. Example values for row elements: 'No Emulation', 'Emulated Desktop', etc.",
      }),
    ),
    runtimeSettingsFetchTime: Type.Optional(
      Type.String({
        description:
          'Label for a row in a table that shows the time at which a Lighthouse run was conducted; formatted as a timestamp, e.g. Jan 1, 1970 12:00 AM UTC.',
      }),
    ),
    runtimeSettingsNetworkThrottling: Type.Optional(
      Type.String({
        description:
          'Label for a row in a table that describes the network throttling conditions that were used during a Lighthouse run, if any.',
      }),
    ),
    runtimeSettingsTitle: Type.Optional(
      Type.String({
        description:
          'Title of the Runtime settings table in a Lighthouse report. Runtime settings are the environment configurations that a specific report used at auditing time.',
      }),
    ),
    runtimeSettingsUA: Type.Optional(
      Type.String({
        description:
          'Label for a row in a table that shows the User Agent that was detected on the Host machine that ran Lighthouse.',
      }),
    ),
    runtimeSettingsUANetwork: Type.Optional(
      Type.String({
        description:
          'Label for a row in a table that shows the User Agent that was used to send out all network requests during the Lighthouse run.',
      }),
    ),
    runtimeSettingsUrl: Type.Optional(
      Type.String({
        description:
          'Label for a row in a table that shows the URL that was audited during a Lighthouse run.',
      }),
    ),
    runtimeUnknown: Type.Optional(
      Type.String({
        description:
          'Descriptive explanation for a runtime setting that is set to an unknown value.',
      }),
    ),
    scorescaleLabel: Type.Optional(
      Type.String({
        description: 'The label that explains the score gauges scale (0-49, 50-89, 90-100).',
      }),
    ),
    showRelevantAudits: Type.Optional(
      Type.String({
        description:
          'Label preceding a radio control for filtering the list of audits. The radio choices are various performance metrics (FCP, LCP, TBT), and if chosen, the audits in the report are hidden if they are not relevant to the selected metric.',
      }),
    ),
    snippetCollapseButtonLabel: Type.Optional(
      Type.String({
        description: 'The label for the button to show only a few lines of a snippet',
      }),
    ),
    snippetExpandButtonLabel: Type.Optional(
      Type.String({ description: 'The label for the button to show all lines of a snippet' }),
    ),
    thirdPartyResourcesLabel: Type.Optional(
      Type.String({ description: 'This label is for a filter checkbox above a table of items' }),
    ),
    throttlingProvided: Type.Optional(
      Type.String({
        description:
          'Descriptive explanation for environment throttling that was provided by the runtime environment instead of provided by Lighthouse throttling.',
      }),
    ),
    toplevelWarningsMessage: Type.Optional(
      Type.String({
        description:
          'The label shown preceding important warnings that may have invalidated an entire report.',
      }),
    ),
    varianceDisclaimer: Type.Optional(
      Type.String({ description: 'The disclaimer shown below a performance metric value.' }),
    ),
    viewTreemapLabel: Type.Optional(
      Type.String({ description: 'Label for a button that opens the Treemap App' }),
    ),
    warningAuditsGroupTitle: Type.Optional(
      Type.String({
        description: 'The heading that is shown above a list of audits that have warnings',
      }),
    ),
    warningHeader: Type.Optional(
      Type.String({ description: 'The label shown above a bulleted list of warnings.' }),
    ),
  },
  {
    ref: 'RendererFormattedStrings',
    description: 'Message holding the formatted strings used in the renderer.',
  },
)

export type RendererFormattedStrings = Static<typeof RendererFormattedStringsSchema>

export const I18nSchema = Type.Object(
  { rendererFormattedStrings: Type.Optional(RendererFormattedStringsSchema) },
  { ref: 'I18n', description: 'Message containing the i18n data for the LHR - Version 1.' },
)

export type I18n = Static<typeof I18nSchema>

export const LhrEntitySchema = Type.Object(
  {
    category: Type.Optional(
      Type.String({ description: 'Optional. An optional category name for the entity.' }),
    ),
    homepage: Type.Optional(
      Type.String({ description: 'Optional. An optional homepage URL of the entity.' }),
    ),
    isFirstParty: Type.Optional(
      Type.Boolean({
        description: 'Optional. An optional flag indicating if the entity is the first party.',
      }),
    ),
    isUnrecognized: Type.Optional(
      Type.Boolean({
        description: 'Optional. An optional flag indicating if the entity is not recognized.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Required. Name of the entity.' })),
    origins: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Required. A list of URL origin strings that belong to this entity.',
      }),
    ),
  },
  { ref: 'LhrEntity', description: 'Message containing an Entity.' },
)

export type LhrEntity = Static<typeof LhrEntitySchema>

export const LighthouseAuditResultV5Schema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the audit.' })),
    details: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description: 'Freeform details section of the audit.',
      }),
    ),
    displayValue: Type.Optional(
      Type.String({ description: 'The value that should be displayed on the UI for this audit.' }),
    ),
    errorMessage: Type.Optional(
      Type.String({ description: 'An error message from a thrown error inside the audit.' }),
    ),
    explanation: Type.Optional(
      Type.String({ description: 'An explanation of the errors in the audit.' }),
    ),
    id: Type.Optional(Type.String({ description: "The audit's id." })),
    numericUnit: Type.Optional(
      Type.String({
        description:
          'The unit of the numeric_value field. Used to format the numeric value for display.',
      }),
    ),
    numericValue: Type.Optional(
      Type.Number({
        description:
          'A numeric value that has a meaning specific to the audit, e.g. the number of nodes in the DOM or the timestamp of a specific load event. More information can be found in the audit details, if present.',
      }),
    ),
    score: Type.Optional(Type.Any({ description: 'The score of the audit, can be null.' })),
    scoreDisplayMode: Type.Optional(
      Type.String({ description: 'The enumerated score display mode.' }),
    ),
    title: Type.Optional(Type.String({ description: 'The human readable title.' })),
    warnings: Type.Optional(
      Type.Any({ description: 'Possible warnings that occurred in the audit, can be null.' }),
    ),
  },
  {
    ref: 'LighthouseAuditResultV5',
    description: "An audit's result object in a Lighthouse result.",
  },
)

export type LighthouseAuditResultV5 = Static<typeof LighthouseAuditResultV5Schema>

export const RuntimeErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'The enumerated Lighthouse Error code.' })),
    message: Type.Optional(
      Type.String({ description: 'A human readable message explaining the error code.' }),
    ),
  },
  { ref: 'RuntimeError', description: 'Message containing a runtime error config.' },
)

export type RuntimeError = Static<typeof RuntimeErrorSchema>

export const StackPackSchema = Type.Object(
  {
    descriptions: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'The stack pack advice strings.' }),
    ),
    iconDataURL: Type.Optional(Type.String({ description: 'The stack pack icon data uri.' })),
    id: Type.Optional(Type.String({ description: 'The stack pack id.' })),
    title: Type.Optional(Type.String({ description: 'The stack pack title.' })),
  },
  { ref: 'StackPack', description: 'Message containing Stack Pack information.' },
)

export type StackPack = Static<typeof StackPackSchema>

export const TimingSchema = Type.Object(
  { total: Type.Optional(Type.Number({ description: "The total duration of Lighthouse's run." })) },
  {
    ref: 'Timing',
    description: 'Message containing the performance timing data for the Lighthouse run.',
  },
)

export type Timing = Static<typeof TimingSchema>

export const LighthouseResultV5Schema = Type.Object(
  {
    audits: Type.Optional(
      Type.Record(Type.String(), LighthouseAuditResultV5Schema, {
        description: 'Map of audits in the LHR.',
      }),
    ),
    categories: Type.Optional(CategoriesSchema),
    categoryGroups: Type.Optional(
      Type.Record(Type.String(), CategoryGroupV5Schema, {
        description: 'Map of category groups in the LHR.',
      }),
    ),
    configSettings: Type.Optional(ConfigSettingsSchema),
    entities: Type.Optional(
      Type.Array(LhrEntitySchema, { description: 'Entity classification data.' }),
    ),
    environment: Type.Optional(EnvironmentSchema),
    fetchTime: Type.Optional(Type.String({ description: 'The time that this run was fetched.' })),
    finalDisplayedUrl: Type.Optional(
      Type.String({ description: 'URL displayed on the page after Lighthouse finishes.' }),
    ),
    finalUrl: Type.Optional(
      Type.String({ description: 'The final resolved url that was audited.' }),
    ),
    fullPageScreenshot: Type.Optional(
      Type.Any({
        description:
          'Screenshot data of the full page, along with node rects relevant to the audit results.',
      }),
    ),
    i18n: Type.Optional(I18nSchema),
    lighthouseVersion: Type.Optional(
      Type.String({ description: 'The lighthouse version that was used to generate this LHR.' }),
    ),
    mainDocumentUrl: Type.Optional(
      Type.String({ description: 'URL of the main document request of the final navigation.' }),
    ),
    requestedUrl: Type.Optional(Type.String({ description: 'The original requested url.' })),
    runWarnings: Type.Optional(
      Type.Array(Type.Any(), {
        description: 'List of all run warnings in the LHR. Will always output to at least `[]`.',
      }),
    ),
    runtimeError: Type.Optional(RuntimeErrorSchema),
    stackPacks: Type.Optional(
      Type.Array(StackPackSchema, { description: 'The Stack Pack advice strings.' }),
    ),
    timing: Type.Optional(TimingSchema),
    userAgent: Type.Optional(
      Type.String({ description: 'The user agent that was used to run this LHR.' }),
    ),
  },
  { ref: 'LighthouseResultV5', description: 'The Lighthouse result object.' },
)

export type LighthouseResultV5 = Static<typeof LighthouseResultV5Schema>

export const UserPageLoadMetricV5Schema = Type.Object(
  {
    category: Type.Optional(
      Type.String({ description: 'The category of the specific time metric.' }),
    ),
    distributions: Type.Optional(
      Type.Array(BucketSchema, {
        description: 'Metric distributions. Proportions should sum up to 1.',
      }),
    ),
    formFactor: Type.Optional(
      Type.String({ description: 'Identifies the form factor of the metric being collected.' }),
    ),
    median: Type.Optional(
      Type.Integer({ description: 'The median number of the metric, in millisecond.' }),
    ),
    metricId: Type.Optional(Type.String({ description: 'Identifies the type of the metric.' })),
    percentile: Type.Optional(
      Type.Integer({
        description:
          'We use this field to store certain percentile value for this metric. For v4, this field contains pc50. For v5, this field contains pc90.',
      }),
    ),
  },
  {
    ref: 'UserPageLoadMetricV5',
    description: 'A CrUX metric object for a single metric and form factor.',
  },
)

export type UserPageLoadMetricV5 = Static<typeof UserPageLoadMetricV5Schema>

export const PagespeedApiLoadingExperienceV5Schema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The url, pattern or origin which the metrics are on.' }),
    ),
    initial_url: Type.Optional(
      Type.String({ description: 'The requested URL, which may differ from the resolved "id".' }),
    ),
    metrics: Type.Optional(
      Type.Record(Type.String(), UserPageLoadMetricV5Schema, { description: 'The map of .' }),
    ),
    origin_fallback: Type.Optional(
      Type.Boolean({
        description: 'True if the result is an origin fallback from a page, false otherwise.',
      }),
    ),
    overall_category: Type.Optional(
      Type.String({ description: 'The human readable speed "category" of the id.' }),
    ),
  },
  {
    ref: 'PagespeedApiLoadingExperienceV5',
    description: 'The CrUX loading experience object that contains CrUX data breakdowns.',
  },
)

export type PagespeedApiLoadingExperienceV5 = Static<typeof PagespeedApiLoadingExperienceV5Schema>

export const PagespeedVersionSchema = Type.Object(
  {
    major: Type.Optional(
      Type.String({
        description: 'The major version number of PageSpeed used to generate these results.',
      }),
    ),
    minor: Type.Optional(
      Type.String({
        description: 'The minor version number of PageSpeed used to generate these results.',
      }),
    ),
  },
  { ref: 'PagespeedVersion', description: 'The Pagespeed Version object.' },
)

export type PagespeedVersion = Static<typeof PagespeedVersionSchema>

export const PagespeedApiPagespeedResponseV5Schema = Type.Object(
  {
    analysisUTCTimestamp: Type.Optional(
      Type.String({ description: 'The UTC timestamp of this analysis.' }),
    ),
    captchaResult: Type.Optional(Type.String({ description: 'The captcha verify result' })),
    id: Type.Optional(
      Type.String({
        description:
          'Canonicalized and final URL for the document, after following page redirects (if any).',
      }),
    ),
    kind: Type.Optional(Type.String({ description: 'Kind of result.' })),
    lighthouseResult: Type.Optional(LighthouseResultV5Schema),
    loadingExperience: Type.Optional(PagespeedApiLoadingExperienceV5Schema),
    originLoadingExperience: Type.Optional(PagespeedApiLoadingExperienceV5Schema),
    version: Type.Optional(PagespeedVersionSchema),
  },
  { ref: 'PagespeedApiPagespeedResponseV5', description: 'The Pagespeed API response object.' },
)

export type PagespeedApiPagespeedResponseV5 = Static<typeof PagespeedApiPagespeedResponseV5Schema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
