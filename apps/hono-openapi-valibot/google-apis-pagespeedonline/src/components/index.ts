import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AuditRefsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        acronym: v.pipe(
          v.string(),
          v.description('The conventional acronym for the audit/metric.'),
        ),
        group: v.pipe(
          v.string(),
          v.description('The category group that the audit belongs to (optional).'),
        ),
        id: v.pipe(v.string(), v.description('The audit ref id.')),
        relevantAudits: v.pipe(
          v.array(v.string()),
          v.description('Any audit IDs closely relevant to this one.'),
        ),
        weight: v.pipe(
          v.number(),
          v.description("The weight this audit's score has on the overall category score."),
        ),
      }),
    ),
    v.description(
      'A light reference to an audit by id, used to group and weight audits in a given category.',
    ),
  ),
  v.metadata({ ref: 'AuditRefs' }),
)

export type AuditRefs = v.InferOutput<typeof AuditRefsSchema>

export const BucketSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        max: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description("Upper bound for a bucket's range."),
        ),
        min: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description("Lower bound for a bucket's range."),
        ),
        proportion: v.pipe(v.number(), v.description('The proportion of data in this bucket.')),
      }),
    ),
    v.description(
      "A proportion of data in the total distribution, bucketed by a min/max percentage. Each bucket's range is bounded by min <= x < max, In millisecond.",
    ),
  ),
  v.metadata({ ref: 'Bucket' }),
)

export type Bucket = v.InferOutput<typeof BucketSchema>

export const LighthouseCategoryV5Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        auditRefs: v.pipe(
          v.array(AuditRefsSchema),
          v.description('An array of references to all the audit members of this category.'),
        ),
        description: v.pipe(
          v.string(),
          v.description('A more detailed description of the category and its importance.'),
        ),
        id: v.pipe(v.string(), v.description('The string identifier of the category.')),
        manualDescription: v.pipe(
          v.string(),
          v.description('A description for the manual audits in the category.'),
        ),
        score: v.pipe(
          v.any(),
          v.description(
            "The overall score of the category, the weighted average of all its audits. (The category's score, can be null.)",
          ),
        ),
        title: v.pipe(v.string(), v.description('The human-friendly name of the category.')),
      }),
    ),
    v.description('A Lighthouse category.'),
  ),
  v.metadata({ ref: 'LighthouseCategoryV5' }),
)

export type LighthouseCategoryV5 = v.InferOutput<typeof LighthouseCategoryV5Schema>

export const CategoriesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessibility: v.pipe(
          LighthouseCategoryV5Schema,
          v.description('The accessibility category, containing all accessibility related audits.'),
        ),
        'best-practices': v.pipe(
          LighthouseCategoryV5Schema,
          v.description(
            'The best practices category, containing all best practices related audits.',
          ),
        ),
        performance: v.pipe(
          LighthouseCategoryV5Schema,
          v.description('The performance category, containing all performance related audits.'),
        ),
        pwa: v.pipe(
          LighthouseCategoryV5Schema,
          v.description(
            'The Progressive-Web-App (PWA) category, containing all pwa related audits.',
          ),
        ),
        seo: v.pipe(
          LighthouseCategoryV5Schema,
          v.description(
            'The Search-Engine-Optimization (SEO) category, containing all seo related audits.',
          ),
        ),
      }),
    ),
    v.description('The categories in a Lighthouse run.'),
  ),
  v.metadata({ ref: 'Categories' }),
)

export type Categories = v.InferOutput<typeof CategoriesSchema>

export const CategoryGroupV5Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('The description of what the category is grouping'),
        ),
        title: v.pipe(v.string(), v.description('The human readable title of the group')),
      }),
    ),
    v.description('Message containing a category'),
  ),
  v.metadata({ ref: 'CategoryGroupV5' }),
)

export type CategoryGroupV5 = v.InferOutput<typeof CategoryGroupV5Schema>

export const ConfigSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        channel: v.pipe(
          v.string(),
          v.description(
            'How Lighthouse was run, e.g. from the Chrome extension or from the npm module.',
          ),
        ),
        emulatedFormFactor: v.pipe(
          v.string(),
          v.description(
            'The form factor the emulation should use. This field is deprecated, form_factor should be used instead.',
          ),
        ),
        formFactor: v.pipe(
          v.string(),
          v.description(
            'How Lighthouse should interpret this run in regards to scoring performance metrics and skipping mobile-only tests in desktop.',
          ),
        ),
        locale: v.pipe(v.string(), v.description('The locale setting.')),
        onlyCategories: v.pipe(
          v.any(),
          v.description('List of categories of audits the run should conduct.'),
        ),
      }),
    ),
    v.description('Message containing the configuration settings for the Lighthouse run.'),
  ),
  v.metadata({ ref: 'ConfigSettings' }),
)

export type ConfigSettings = v.InferOutput<typeof ConfigSettingsSchema>

export const EnvironmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        benchmarkIndex: v.pipe(
          v.number(),
          v.description('The benchmark index number that indicates rough device class.'),
        ),
        credits: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'The version of libraries with which these results were generated. Ex: axe-core.',
          ),
        ),
        hostUserAgent: v.pipe(
          v.string(),
          v.description('The user agent string of the version of Chrome used.'),
        ),
        networkUserAgent: v.pipe(
          v.string(),
          v.description('The user agent string that was sent over the network.'),
        ),
      }),
    ),
    v.description('Message containing environment configuration for a Lighthouse run.'),
  ),
  v.metadata({ ref: 'Environment' }),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

export const RendererFormattedStringsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        auditGroupExpandTooltip: v.pipe(
          v.string(),
          v.description('The tooltip text on an expandable chevron icon.'),
        ),
        calculatorLink: v.pipe(
          v.string(),
          v.description(
            'Text link pointing to the Lighthouse scoring calculator. This link immediately follows a sentence stating the performance score is calculated from the perf metrics.',
          ),
        ),
        crcInitialNavigation: v.pipe(
          v.string(),
          v.description('The label for the initial request in a critical request chain.'),
        ),
        crcLongestDurationLabel: v.pipe(
          v.string(),
          v.description('The label for values shown in the summary of critical request chains.'),
        ),
        dropdownCopyJSON: v.pipe(
          v.string(),
          v.description(
            'Option in a dropdown menu that copies the Lighthouse JSON object to the system clipboard.',
          ),
        ),
        dropdownDarkTheme: v.pipe(
          v.string(),
          v.description(
            'Option in a dropdown menu that toggles the themeing of the report between Light(default) and Dark themes.',
          ),
        ),
        dropdownPrintExpanded: v.pipe(
          v.string(),
          v.description(
            'Option in a dropdown menu that opens a full Lighthouse report in a print dialog.',
          ),
        ),
        dropdownPrintSummary: v.pipe(
          v.string(),
          v.description(
            'Option in a dropdown menu that opens a small, summary report in a print dialog.',
          ),
        ),
        dropdownSaveGist: v.pipe(
          v.string(),
          v.description(
            'Option in a dropdown menu that saves the current report as a new GitHub Gist.',
          ),
        ),
        dropdownSaveHTML: v.pipe(
          v.string(),
          v.description(
            "Option in a dropdown menu that saves the Lighthouse report HTML locally to the system as a '.html' file.",
          ),
        ),
        dropdownSaveJSON: v.pipe(
          v.string(),
          v.description(
            "Option in a dropdown menu that saves the Lighthouse JSON object to the local system as a '.json' file.",
          ),
        ),
        dropdownViewer: v.pipe(
          v.string(),
          v.description(
            'Option in a dropdown menu that opens the current report in the Lighthouse Viewer Application.',
          ),
        ),
        errorLabel: v.pipe(
          v.string(),
          v.description('The label shown next to an audit or metric that has had an error.'),
        ),
        errorMissingAuditInfo: v.pipe(
          v.string(),
          v.description('The error string shown next to an erroring audit.'),
        ),
        footerIssue: v.pipe(
          v.string(),
          v.description(
            'Label for button to create an issue against the Lighthouse GitHub project.',
          ),
        ),
        labDataTitle: v.pipe(
          v.string(),
          v.description('The title of the lab data performance category.'),
        ),
        lsPerformanceCategoryDescription: v.pipe(
          v.string(),
          v.description(
            'The disclaimer shown under performance explaining that the network can vary.',
          ),
        ),
        manualAuditsGroupTitle: v.pipe(
          v.string(),
          v.description(
            'The heading shown above a list of audits that were not computerd in the run.',
          ),
        ),
        notApplicableAuditsGroupTitle: v.pipe(
          v.string(),
          v.description('The heading shown above a list of audits that do not apply to a page.'),
        ),
        opportunityResourceColumnLabel: v.pipe(
          v.string(),
          v.description('The heading for the estimated page load savings opportunity of an audit.'),
        ),
        opportunitySavingsColumnLabel: v.pipe(
          v.string(),
          v.description('The heading for the estimated page load savings of opportunity audits.'),
        ),
        passedAuditsGroupTitle: v.pipe(
          v.string(),
          v.description('The heading that is shown above a list of audits that are passing.'),
        ),
        runtimeDesktopEmulation: v.pipe(
          v.string(),
          v.description(
            'Descriptive explanation for emulation setting when emulating a generic desktop form factor, as opposed to a mobile-device like form factor.',
          ),
        ),
        runtimeMobileEmulation: v.pipe(
          v.string(),
          v.description(
            'Descriptive explanation for emulation setting when emulating a Nexus 5X mobile device.',
          ),
        ),
        runtimeNoEmulation: v.pipe(
          v.string(),
          v.description(
            'Descriptive explanation for emulation setting when no device emulation is set.',
          ),
        ),
        runtimeSettingsAxeVersion: v.pipe(
          v.string(),
          v.description(
            'Label for a row in a table that shows the version of the Axe library used',
          ),
        ),
        runtimeSettingsBenchmark: v.pipe(
          v.string(),
          v.description(
            'Label for a row in a table that shows the estimated CPU power of the machine running Lighthouse. Example row values: 532, 1492, 783.',
          ),
        ),
        runtimeSettingsCPUThrottling: v.pipe(
          v.string(),
          v.description(
            'Label for a row in a table that describes the CPU throttling conditions that were used during a Lighthouse run, if any.',
          ),
        ),
        runtimeSettingsChannel: v.pipe(
          v.string(),
          v.description(
            'Label for a row in a table that shows in what tool Lighthouse is being run (e.g. The lighthouse CLI, Chrome DevTools, Lightrider, WebPageTest, etc).',
          ),
        ),
        runtimeSettingsDevice: v.pipe(
          v.string(),
          v.description(
            "Label for a row in a table that describes the kind of device that was emulated for the Lighthouse run. Example values for row elements: 'No Emulation', 'Emulated Desktop', etc.",
          ),
        ),
        runtimeSettingsFetchTime: v.pipe(
          v.string(),
          v.description(
            'Label for a row in a table that shows the time at which a Lighthouse run was conducted; formatted as a timestamp, e.g. Jan 1, 1970 12:00 AM UTC.',
          ),
        ),
        runtimeSettingsNetworkThrottling: v.pipe(
          v.string(),
          v.description(
            'Label for a row in a table that describes the network throttling conditions that were used during a Lighthouse run, if any.',
          ),
        ),
        runtimeSettingsTitle: v.pipe(
          v.string(),
          v.description(
            'Title of the Runtime settings table in a Lighthouse report. Runtime settings are the environment configurations that a specific report used at auditing time.',
          ),
        ),
        runtimeSettingsUA: v.pipe(
          v.string(),
          v.description(
            'Label for a row in a table that shows the User Agent that was detected on the Host machine that ran Lighthouse.',
          ),
        ),
        runtimeSettingsUANetwork: v.pipe(
          v.string(),
          v.description(
            'Label for a row in a table that shows the User Agent that was used to send out all network requests during the Lighthouse run.',
          ),
        ),
        runtimeSettingsUrl: v.pipe(
          v.string(),
          v.description(
            'Label for a row in a table that shows the URL that was audited during a Lighthouse run.',
          ),
        ),
        runtimeUnknown: v.pipe(
          v.string(),
          v.description(
            'Descriptive explanation for a runtime setting that is set to an unknown value.',
          ),
        ),
        scorescaleLabel: v.pipe(
          v.string(),
          v.description('The label that explains the score gauges scale (0-49, 50-89, 90-100).'),
        ),
        showRelevantAudits: v.pipe(
          v.string(),
          v.description(
            'Label preceding a radio control for filtering the list of audits. The radio choices are various performance metrics (FCP, LCP, TBT), and if chosen, the audits in the report are hidden if they are not relevant to the selected metric.',
          ),
        ),
        snippetCollapseButtonLabel: v.pipe(
          v.string(),
          v.description('The label for the button to show only a few lines of a snippet'),
        ),
        snippetExpandButtonLabel: v.pipe(
          v.string(),
          v.description('The label for the button to show all lines of a snippet'),
        ),
        thirdPartyResourcesLabel: v.pipe(
          v.string(),
          v.description('This label is for a filter checkbox above a table of items'),
        ),
        throttlingProvided: v.pipe(
          v.string(),
          v.description(
            'Descriptive explanation for environment throttling that was provided by the runtime environment instead of provided by Lighthouse throttling.',
          ),
        ),
        toplevelWarningsMessage: v.pipe(
          v.string(),
          v.description(
            'The label shown preceding important warnings that may have invalidated an entire report.',
          ),
        ),
        varianceDisclaimer: v.pipe(
          v.string(),
          v.description('The disclaimer shown below a performance metric value.'),
        ),
        viewTreemapLabel: v.pipe(
          v.string(),
          v.description('Label for a button that opens the Treemap App'),
        ),
        warningAuditsGroupTitle: v.pipe(
          v.string(),
          v.description('The heading that is shown above a list of audits that have warnings'),
        ),
        warningHeader: v.pipe(
          v.string(),
          v.description('The label shown above a bulleted list of warnings.'),
        ),
      }),
    ),
    v.description('Message holding the formatted strings used in the renderer.'),
  ),
  v.metadata({ ref: 'RendererFormattedStrings' }),
)

export type RendererFormattedStrings = v.InferOutput<typeof RendererFormattedStringsSchema>

export const I18nSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rendererFormattedStrings: v.pipe(
          RendererFormattedStringsSchema,
          v.description(
            'Internationalized strings that are formatted to the locale in configSettings.',
          ),
        ),
      }),
    ),
    v.description('Message containing the i18n data for the LHR - Version 1.'),
  ),
  v.metadata({ ref: 'I18n' }),
)

export type I18n = v.InferOutput<typeof I18nSchema>

export const LhrEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(
          v.string(),
          v.description('Optional. An optional category name for the entity.'),
        ),
        homepage: v.pipe(
          v.string(),
          v.description('Optional. An optional homepage URL of the entity.'),
        ),
        isFirstParty: v.pipe(
          v.boolean(),
          v.description('Optional. An optional flag indicating if the entity is the first party.'),
        ),
        isUnrecognized: v.pipe(
          v.boolean(),
          v.description('Optional. An optional flag indicating if the entity is not recognized.'),
        ),
        name: v.pipe(v.string(), v.description('Required. Name of the entity.')),
        origins: v.pipe(
          v.array(v.string()),
          v.description('Required. A list of URL origin strings that belong to this entity.'),
        ),
      }),
    ),
    v.description('Message containing an Entity.'),
  ),
  v.metadata({ ref: 'LhrEntity' }),
)

export type LhrEntity = v.InferOutput<typeof LhrEntitySchema>

export const LighthouseAuditResultV5Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('The description of the audit.')),
        details: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description('Freeform details section of the audit.'),
        ),
        displayValue: v.pipe(
          v.string(),
          v.description('The value that should be displayed on the UI for this audit.'),
        ),
        errorMessage: v.pipe(
          v.string(),
          v.description('An error message from a thrown error inside the audit.'),
        ),
        explanation: v.pipe(
          v.string(),
          v.description('An explanation of the errors in the audit.'),
        ),
        id: v.pipe(v.string(), v.description("The audit's id.")),
        numericUnit: v.pipe(
          v.string(),
          v.description(
            'The unit of the numeric_value field. Used to format the numeric value for display.',
          ),
        ),
        numericValue: v.pipe(
          v.number(),
          v.description(
            'A numeric value that has a meaning specific to the audit, e.g. the number of nodes in the DOM or the timestamp of a specific load event. More information can be found in the audit details, if present.',
          ),
        ),
        score: v.pipe(v.any(), v.description('The score of the audit, can be null.')),
        scoreDisplayMode: v.pipe(v.string(), v.description('The enumerated score display mode.')),
        title: v.pipe(v.string(), v.description('The human readable title.')),
        warnings: v.pipe(
          v.any(),
          v.description('Possible warnings that occurred in the audit, can be null.'),
        ),
      }),
    ),
    v.description("An audit's result object in a Lighthouse result."),
  ),
  v.metadata({ ref: 'LighthouseAuditResultV5' }),
)

export type LighthouseAuditResultV5 = v.InferOutput<typeof LighthouseAuditResultV5Schema>

export const RuntimeErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(v.string(), v.description('The enumerated Lighthouse Error code.')),
        message: v.pipe(
          v.string(),
          v.description('A human readable message explaining the error code.'),
        ),
      }),
    ),
    v.description('Message containing a runtime error config.'),
  ),
  v.metadata({ ref: 'RuntimeError' }),
)

export type RuntimeError = v.InferOutput<typeof RuntimeErrorSchema>

export const StackPackSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        descriptions: v.pipe(
          v.record(v.string(), v.string()),
          v.description('The stack pack advice strings.'),
        ),
        iconDataURL: v.pipe(v.string(), v.description('The stack pack icon data uri.')),
        id: v.pipe(v.string(), v.description('The stack pack id.')),
        title: v.pipe(v.string(), v.description('The stack pack title.')),
      }),
    ),
    v.description('Message containing Stack Pack information.'),
  ),
  v.metadata({ ref: 'StackPack' }),
)

export type StackPack = v.InferOutput<typeof StackPackSchema>

export const TimingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total: v.pipe(v.number(), v.description("The total duration of Lighthouse's run.")),
      }),
    ),
    v.description('Message containing the performance timing data for the Lighthouse run.'),
  ),
  v.metadata({ ref: 'Timing' }),
)

export type Timing = v.InferOutput<typeof TimingSchema>

export const LighthouseResultV5Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        audits: v.pipe(
          v.record(v.string(), LighthouseAuditResultV5Schema),
          v.description('Map of audits in the LHR.'),
        ),
        categories: v.pipe(CategoriesSchema, v.description('Map of categories in the LHR.')),
        categoryGroups: v.pipe(
          v.record(v.string(), CategoryGroupV5Schema),
          v.description('Map of category groups in the LHR.'),
        ),
        configSettings: v.pipe(
          ConfigSettingsSchema,
          v.description('The configuration settings for this LHR.'),
        ),
        entities: v.pipe(v.array(LhrEntitySchema), v.description('Entity classification data.')),
        environment: v.pipe(
          EnvironmentSchema,
          v.description('Environment settings that were used when making this LHR.'),
        ),
        fetchTime: v.pipe(v.string(), v.description('The time that this run was fetched.')),
        finalDisplayedUrl: v.pipe(
          v.string(),
          v.description('URL displayed on the page after Lighthouse finishes.'),
        ),
        finalUrl: v.pipe(v.string(), v.description('The final resolved url that was audited.')),
        fullPageScreenshot: v.pipe(
          v.any(),
          v.description(
            'Screenshot data of the full page, along with node rects relevant to the audit results.',
          ),
        ),
        i18n: v.pipe(
          I18nSchema,
          v.description('The internationalization strings that are required to render the LHR.'),
        ),
        lighthouseVersion: v.pipe(
          v.string(),
          v.description('The lighthouse version that was used to generate this LHR.'),
        ),
        mainDocumentUrl: v.pipe(
          v.string(),
          v.description('URL of the main document request of the final navigation.'),
        ),
        requestedUrl: v.pipe(v.string(), v.description('The original requested url.')),
        runWarnings: v.pipe(
          v.array(v.any()),
          v.description(
            'List of all run warnings in the LHR. Will always output to at least `[]`.',
          ),
        ),
        runtimeError: v.pipe(
          RuntimeErrorSchema,
          v.description(
            'A top-level error message that, if present, indicates a serious enough problem that this Lighthouse result may need to be discarded.',
          ),
        ),
        stackPacks: v.pipe(
          v.array(StackPackSchema),
          v.description('The Stack Pack advice strings.'),
        ),
        timing: v.pipe(TimingSchema, v.description('Timing information for this LHR.')),
        userAgent: v.pipe(
          v.string(),
          v.description('The user agent that was used to run this LHR.'),
        ),
      }),
    ),
    v.description('The Lighthouse result object.'),
  ),
  v.metadata({ ref: 'LighthouseResultV5' }),
)

export type LighthouseResultV5 = v.InferOutput<typeof LighthouseResultV5Schema>

export const UserPageLoadMetricV5Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(v.string(), v.description('The category of the specific time metric.')),
        distributions: v.pipe(
          v.array(BucketSchema),
          v.description('Metric distributions. Proportions should sum up to 1.'),
        ),
        formFactor: v.pipe(
          v.string(),
          v.description('Identifies the form factor of the metric being collected.'),
        ),
        median: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The median number of the metric, in millisecond.'),
        ),
        metricId: v.pipe(v.string(), v.description('Identifies the type of the metric.')),
        percentile: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'We use this field to store certain percentile value for this metric. For v4, this field contains pc50. For v5, this field contains pc90.',
          ),
        ),
      }),
    ),
    v.description('A CrUX metric object for a single metric and form factor.'),
  ),
  v.metadata({ ref: 'UserPageLoadMetricV5' }),
)

export type UserPageLoadMetricV5 = v.InferOutput<typeof UserPageLoadMetricV5Schema>

export const PagespeedApiLoadingExperienceV5Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The url, pattern or origin which the metrics are on.'),
        ),
        initial_url: v.pipe(
          v.string(),
          v.description('The requested URL, which may differ from the resolved "id".'),
        ),
        metrics: v.pipe(
          v.record(v.string(), UserPageLoadMetricV5Schema),
          v.description('The map of .'),
        ),
        origin_fallback: v.pipe(
          v.boolean(),
          v.description('True if the result is an origin fallback from a page, false otherwise.'),
        ),
        overall_category: v.pipe(
          v.string(),
          v.description('The human readable speed "category" of the id.'),
        ),
      }),
    ),
    v.description('The CrUX loading experience object that contains CrUX data breakdowns.'),
  ),
  v.metadata({ ref: 'PagespeedApiLoadingExperienceV5' }),
)

export type PagespeedApiLoadingExperienceV5 = v.InferOutput<
  typeof PagespeedApiLoadingExperienceV5Schema
>

export const PagespeedVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        major: v.pipe(
          v.string(),
          v.description('The major version number of PageSpeed used to generate these results.'),
        ),
        minor: v.pipe(
          v.string(),
          v.description('The minor version number of PageSpeed used to generate these results.'),
        ),
      }),
    ),
    v.description('The Pagespeed Version object.'),
  ),
  v.metadata({ ref: 'PagespeedVersion' }),
)

export type PagespeedVersion = v.InferOutput<typeof PagespeedVersionSchema>

export const PagespeedApiPagespeedResponseV5Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        analysisUTCTimestamp: v.pipe(
          v.string(),
          v.description('The UTC timestamp of this analysis.'),
        ),
        captchaResult: v.pipe(v.string(), v.description('The captcha verify result')),
        id: v.pipe(
          v.string(),
          v.description(
            'Canonicalized and final URL for the document, after following page redirects (if any).',
          ),
        ),
        kind: v.pipe(v.string(), v.description('Kind of result.')),
        lighthouseResult: v.pipe(
          LighthouseResultV5Schema,
          v.description('Lighthouse response for the audit url as an object.'),
        ),
        loadingExperience: v.pipe(
          PagespeedApiLoadingExperienceV5Schema,
          v.description("Metrics of end users' page loading experience."),
        ),
        originLoadingExperience: v.pipe(
          PagespeedApiLoadingExperienceV5Schema,
          v.description('Metrics of the aggregated page loading experience of the origin'),
        ),
        version: v.pipe(
          PagespeedVersionSchema,
          v.description('The version of PageSpeed used to generate these results.'),
        ),
      }),
    ),
    v.description('The Pagespeed API response object.'),
  ),
  v.metadata({ ref: 'PagespeedApiPagespeedResponseV5' }),
)

export type PagespeedApiPagespeedResponseV5 = v.InferOutput<
  typeof PagespeedApiPagespeedResponseV5Schema
>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
