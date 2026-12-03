import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AuditCandidateSearchSchema = v.partial(v.object({ id: v.string(), name: v.string() }))

export type AuditCandidateSearch = v.InferOutput<typeof AuditCandidateSearchSchema>

export const AuditCandidateSearchListSchema = v.partial(
  v.object({ results: v.array(AuditCandidateSearchSchema) }),
)

export type AuditCandidateSearchList = v.InferOutput<typeof AuditCandidateSearchListSchema>

export const AuditCaseSubCategorySchema = v.partial(
  v.object({ sub_category_id: v.string(), sub_category_name: v.string() }),
)

export type AuditCaseSubCategory = v.InferOutput<typeof AuditCaseSubCategorySchema>

export const AuditCaseCategoryRelationSchema = v.partial(
  v.object({
    primary_category_id: v.string(),
    primary_category_name: v.string(),
    sub_category_list: v.array(AuditCaseSubCategorySchema),
  }),
)

export type AuditCaseCategoryRelation = v.InferOutput<typeof AuditCaseCategoryRelationSchema>

export const AuditCaseSchema = v.partial(
  v.object({
    audit_case_id: v.string(),
    audit_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    candidate_id: v.string(),
    candidate_name: v.string(),
    committee_description: v.string(),
    committee_designation: v.string(),
    committee_id: v.string(),
    committee_name: v.string(),
    committee_type: v.string(),
    cycle: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    far_release_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    link_to_report: v.pipe(
      v.nullable(v.string()),
      v.description('\nURL for retrieving the PDF document\n'),
    ),
    primary_category_list: v.array(AuditCaseCategoryRelationSchema),
  }),
)

export type AuditCase = v.InferOutput<typeof AuditCaseSchema>

export const OffsetInfoSchema = v.partial(
  v.object({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    per_page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type OffsetInfo = v.InferOutput<typeof OffsetInfoSchema>

export const AuditCaseCategoryRelationPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(AuditCaseCategoryRelationSchema) }),
)

export type AuditCaseCategoryRelationPage = v.InferOutput<
  typeof AuditCaseCategoryRelationPageSchema
>

export const AuditCasePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(AuditCaseSchema) }),
)

export type AuditCasePage = v.InferOutput<typeof AuditCasePageSchema>

export const AuditCaseSubCategoryPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(AuditCaseSubCategorySchema) }),
)

export type AuditCaseSubCategoryPage = v.InferOutput<typeof AuditCaseSubCategoryPageSchema>

export const AuditCategoryRelationSchema = v.partial(
  v.object({ sub_category_id: v.string(), sub_category_name: v.string() }),
)

export type AuditCategoryRelation = v.InferOutput<typeof AuditCategoryRelationSchema>

export const AuditCategorySchema = v.partial(
  v.object({
    primary_category_id: v.string(),
    primary_category_name: v.string(),
    sub_category_list: v.array(AuditCategoryRelationSchema),
  }),
)

export type AuditCategory = v.InferOutput<typeof AuditCategorySchema>

export const AuditCategoryPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(AuditCategorySchema) }),
)

export type AuditCategoryPage = v.InferOutput<typeof AuditCategoryPageSchema>

export const AuditCategoryRelationPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(AuditCategoryRelationSchema) }),
)

export type AuditCategoryRelationPage = v.InferOutput<typeof AuditCategoryRelationPageSchema>

export const AuditCommitteeSearchSchema = v.partial(v.object({ id: v.string(), name: v.string() }))

export type AuditCommitteeSearch = v.InferOutput<typeof AuditCommitteeSearchSchema>

export const AuditCommitteeSearchListSchema = v.partial(
  v.object({ results: v.array(AuditCommitteeSearchSchema) }),
)

export type AuditCommitteeSearchList = v.InferOutput<typeof AuditCommitteeSearchListSchema>

export const AuditPrimaryCategorySchema = v.partial(
  v.object({ primary_category_id: v.string(), primary_category_name: v.string() }),
)

export type AuditPrimaryCategory = v.InferOutput<typeof AuditPrimaryCategorySchema>

export const AuditPrimaryCategoryPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(AuditPrimaryCategorySchema) }),
)

export type AuditPrimaryCategoryPage = v.InferOutput<typeof AuditPrimaryCategoryPageSchema>

export const BaseF3FilingSchema = v.partial(
  v.object({
    amended_address: v.nullable(v.string()),
    amended_by: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    amendment: v.nullable(v.string()),
    amendment_chain: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    beginning_image_number: v.string(),
    candidate_first_name: v.nullable(v.string()),
    candidate_id: v.nullable(v.string()),
    candidate_last_name: v.nullable(v.string()),
    candidate_middle_name: v.nullable(v.string()),
    candidate_name: v.string(),
    candidate_prefix: v.nullable(v.string()),
    candidate_suffix: v.nullable(v.string()),
    cash_on_hand_beginning_period: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    city: v.nullable(v.string()),
    committee_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
    committee_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
    coverage_end_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    coverage_start_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    csv_url: v.string(),
    district: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    document_description: v.string(),
    election_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    election_state: v.nullable(v.string()),
    f3z1: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    fec_file_id: v.string(),
    fec_url: v.string(),
    file_number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    general_election: v.nullable(v.string()),
    is_amended: v.boolean(),
    most_recent: v.boolean(),
    most_recent_filing: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    pdf_url: v.string(),
    prefix: v.nullable(v.string()),
    primary_election: v.nullable(v.string()),
    receipt_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    report: v.nullable(v.string()),
    report_type: v.nullable(v.string()),
    report_year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    rpt_pgi: v.pipe(
      v.nullable(v.string()),
      v.description('Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n'),
    ),
    runoff_election: v.nullable(v.string()),
    sign_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    special_election: v.nullable(v.string()),
    state: v.nullable(v.string()),
    street_1: v.nullable(v.string()),
    street_2: v.nullable(v.string()),
    suffix: v.nullable(v.string()),
    summary_lines: v.string(),
    treasurer_first_name: v.nullable(v.string()),
    treasurer_last_name: v.nullable(v.string()),
    treasurer_middle_name: v.nullable(v.string()),
    treasurer_name: v.string(),
    zip: v.nullable(v.string()),
  }),
)

export type BaseF3Filing = v.InferOutput<typeof BaseF3FilingSchema>

export const BaseF3FilingPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(BaseF3FilingSchema) }),
)

export type BaseF3FilingPage = v.InferOutput<typeof BaseF3FilingPageSchema>

export const BaseF3PFilingSchema = v.partial(
  v.object({
    amended_by: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    amendment: v.nullable(v.string()),
    amendment_chain: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    beginning_image_number: v.string(),
    cash_on_hand_beginning_period: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    cash_on_hand_end_period: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    city: v.nullable(v.string()),
    committee_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
    committee_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
    coverage_end_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    coverage_start_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    csv_url: v.string(),
    debts_owed_by_committee: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    debts_owed_to_committee: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    document_description: v.string(),
    election_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    election_state: v.nullable(v.string()),
    expenditure_subject_to_limits: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    fec_file_id: v.string(),
    fec_url: v.string(),
    file_number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    general_election: v.nullable(v.string()),
    is_amended: v.boolean(),
    most_recent: v.boolean(),
    most_recent_filing: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    net_contributions_cycle_to_date: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    net_operating_expenditures_cycle_to_date: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    pdf_url: v.string(),
    prefix: v.nullable(v.string()),
    primary_election: v.nullable(v.string()),
    receipt_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    report: v.nullable(v.string()),
    report_type: v.nullable(v.string()),
    report_year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    rpt_pgi: v.pipe(
      v.nullable(v.string()),
      v.description('Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n'),
    ),
    sign_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    state: v.nullable(v.string()),
    street_1: v.nullable(v.string()),
    street_2: v.nullable(v.string()),
    subtotal_summary_period: v.nullable(v.string()),
    suffix: v.nullable(v.string()),
    summary_lines: v.string(),
    treasurer_first_name: v.nullable(v.string()),
    treasurer_last_name: v.nullable(v.string()),
    treasurer_middle_name: v.nullable(v.string()),
    treasurer_name: v.string(),
    zip: v.nullable(v.string()),
  }),
)

export type BaseF3PFiling = v.InferOutput<typeof BaseF3PFilingSchema>

export const BaseF3PFilingPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(BaseF3PFilingSchema) }),
)

export type BaseF3PFilingPage = v.InferOutput<typeof BaseF3PFilingPageSchema>

export const BaseF3XFilingSchema = v.partial(
  v.object({
    amend_address: v.nullable(v.string()),
    amended_by: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    amendment: v.nullable(v.string()),
    amendment_chain: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    beginning_image_number: v.string(),
    city: v.nullable(v.string()),
    committee_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
    committee_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
    coverage_end_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    coverage_start_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    csv_url: v.string(),
    document_description: v.string(),
    election_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    election_state: v.nullable(v.string()),
    fec_file_id: v.string(),
    fec_url: v.string(),
    file_number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    is_amended: v.boolean(),
    most_recent: v.boolean(),
    most_recent_filing: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    pdf_url: v.string(),
    qualified_multicandidate_committee: v.nullable(v.string()),
    receipt_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    report: v.nullable(v.string()),
    report_type: v.nullable(v.string()),
    report_year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    rpt_pgi: v.pipe(
      v.nullable(v.string()),
      v.description('Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n'),
    ),
    sign_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    state: v.nullable(v.string()),
    street_1: v.nullable(v.string()),
    street_2: v.nullable(v.string()),
    summary_lines: v.string(),
    zip: v.nullable(v.string()),
  }),
)

export type BaseF3XFiling = v.InferOutput<typeof BaseF3XFilingSchema>

export const BaseF3XFilingPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(BaseF3XFilingSchema) }),
)

export type BaseF3XFilingPage = v.InferOutput<typeof BaseF3XFilingPageSchema>

export const CCTotalsByCandidateSchema = v.partial(
  v.object({
    candidate_id: v.string(),
    cycle: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    support_oppose_indicator: v.string(),
    total: v.number(),
  }),
)

export type CCTotalsByCandidate = v.InferOutput<typeof CCTotalsByCandidateSchema>

export const CCTotalsByCandidatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CCTotalsByCandidateSchema) }),
)

export type CCTotalsByCandidatePage = v.InferOutput<typeof CCTotalsByCandidatePageSchema>

export const CalendarDateSchema = v.partial(
  v.object({
    all_day: v.nullable(v.boolean()),
    calendar_category_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nEach type of event has a calendar category with an integer id. Options are: Open Meetings: 32, Executive Sessions: 39, Public Hearings: 40,\nConferences: 33, Roundtables: 34, Election Dates: 36, Federal Holidays: 37, FEA Periods: 38, Commission Meetings: 20,\nReporting Deadlines: 21, Conferences and Outreach: 22, AOs and Rules: 23, Other: 24, Quarterly: 25, Monthly: 26,\nPre and Post-Elections: 27, EC Periods:28, and IE Periods: 29\n',
      ),
    ),
    category: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nEach type of event has a calendar category with an integer id. Options are: Open Meetings: 32, Executive Sessions: 39, Public Hearings: 40,\nConferences: 33, Roundtables: 34, Election Dates: 36, Federal Holidays: 37, FEA Periods: 38, Commission Meetings: 20,\nReporting Deadlines: 21, Conferences and Outreach: 22, AOs and Rules: 23, Other: 24, Quarterly: 25, Monthly: 26,\nPre and Post-Elections: 27, EC Periods:28, and IE Periods: 29\n',
      ),
    ),
    description: v.string(),
    end_date: v.string(),
    event_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'An unique ID for an event. Useful for downloading a single event to your calendar. This ID is not a permanent, persistent ID.',
      ),
    ),
    location: v.pipe(v.nullable(v.string()), v.description('\nCan be state address or room.\n')),
    start_date: v.string(),
    state: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'The state field only applies to election dates and reporting deadlines, reporting periods and all other dates do not have the array of states to filter on',
      ),
    ),
    summary: v.string(),
    url: v.pipe(v.nullable(v.string()), v.description('\nA url for that event\n')),
  }),
)

export type CalendarDate = v.InferOutput<typeof CalendarDateSchema>

export const CalendarDatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CalendarDateSchema) }),
)

export type CalendarDatePage = v.InferOutput<typeof CalendarDatePageSchema>

export const CandidateSchema = v.partial(
  v.object({
    active_through: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
      ),
    ),
    candidate_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      ),
    ),
    candidate_inactive: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        ' Candidates who are actively seeking office. If no value is specified, all candidates\nare returned. When True is specified, only active candidates are returned. When False is\nspecified, only inactive candidates are returned.\n',
      ),
    ),
    candidate_status: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
      ),
    ),
    cycles: v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description(
        '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
      ),
    ),
    district: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description(
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      ),
    ),
    district_number: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
      ),
    ),
    election_districts: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      ),
    ),
    election_years: v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description('Years in which a candidate ran for office.'),
    ),
    federal_funds_flag: v.boolean(),
    first_file_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
      ),
    ),
    has_raised_funds: v.boolean(),
    inactive_election_years: v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description('inactive years'),
    ),
    incumbent_challenge: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
      ),
    ),
    incumbent_challenge_full: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
      v.description(
        'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
      ),
    ),
    last_f2_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the candidate's most recent Form 2"),
    ),
    last_file_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the candidate's most recent filing"),
    ),
    load_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
      ),
    ),
    name: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('Name of candidate running for office'),
    ),
    office: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description('Federal office candidate runs for: H, S or P'),
    ),
    office_full: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(9))),
      v.description('Federal office candidate runs for: House, Senate or presidential'),
    ),
    party: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(3))),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
    party_full: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Party affiliated with a candidate or committee'),
    ),
    principal_committees: v.array(
      v.object({
        affiliated_committee_name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.description('\nAffiliated committee or connected organization\n'),
          ),
        ),
        candidate_ids: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
            ),
          ),
        ),
        committee_id: v.pipe(
          v.string(),
          v.description(
            "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
          ),
        ),
        committee_type: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
            v.description(
              'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
            ),
          ),
        ),
        committee_type_full: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
            ),
          ),
        ),
        cycles: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
            v.description(
              '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
            ),
          ),
        ),
        designation: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
            v.description(
              'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
            ),
          ),
        ),
        designation_full: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(25))),
            v.description(
              'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
            ),
          ),
        ),
        filing_frequency: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
            v.description(
              'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
            ),
          ),
        ),
        first_f1_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description("The day the FEC received the committee's first Form 1"),
          ),
        ),
        first_file_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description(
              "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
            ),
          ),
        ),
        last_f1_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description("The day the FEC received the committee's most recent Form 1"),
          ),
        ),
        last_file_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description("The day the FEC received the committee's most recent filing"),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.description(
              'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
            ),
          ),
        ),
        organization_type: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
            v.description(
              'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
            ),
          ),
        ),
        organization_type_full: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.description(
              'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
            ),
          ),
        ),
        party: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(3))),
            v.description(
              'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
            ),
          ),
        ),
        party_full: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description(
              'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
            v.description("\nState of the committee's address as filed on the Form 1\n"),
          ),
        ),
        treasurer_name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.description(
              "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
            ),
          ),
        ),
      }),
    ),
    state: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description('US state or territory where a candidate runs for office'),
    ),
  }),
)

export type Candidate = v.InferOutput<typeof CandidateSchema>

export const CandidateCommitteeTotalsHouseSenateSchema = v.object({
  all_other_loans: v.optional(v.nullable(v.number())),
  candidate_contribution: v.optional(v.nullable(v.number())),
  candidate_election_year: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    ),
  ),
  candidate_id: v.pipe(
    v.string(),
    v.description(
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    ),
  ),
  contribution_refunds: v.optional(v.nullable(v.number())),
  contributions: v.optional(v.pipe(v.nullable(v.number()), v.description('Contribution'))),
  coverage_end_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  coverage_start_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    ),
  ),
  disbursements: v.optional(v.pipe(v.nullable(v.number()), v.description('Disbursements'))),
  election_full: v.boolean(),
  exempt_legal_accounting_disbursement: v.optional(v.nullable(v.number())),
  federal_funds: v.optional(v.nullable(v.number())),
  fundraising_disbursements: v.optional(v.nullable(v.number())),
  individual_contributions: v.optional(v.nullable(v.number())),
  individual_itemized_contributions: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
      ),
    ),
  ),
  individual_unitemized_contributions: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
      ),
    ),
  ),
  last_beginning_image_number: v.optional(v.string()),
  last_cash_on_hand_end_period: v.optional(v.number()),
  last_debts_owed_by_committee: v.optional(v.nullable(v.number())),
  last_debts_owed_to_committee: v.optional(v.nullable(v.number())),
  last_net_contributions: v.optional(v.nullable(v.number())),
  last_net_operating_expenditures: v.optional(v.nullable(v.number())),
  last_report_type_full: v.optional(v.nullable(v.string())),
  last_report_year: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  loan_repayments: v.optional(v.nullable(v.number())),
  loan_repayments_candidate_loans: v.optional(v.nullable(v.number())),
  loan_repayments_other_loans: v.optional(v.nullable(v.number())),
  loans: v.optional(v.nullable(v.number())),
  loans_made_by_candidate: v.optional(v.nullable(v.number())),
  net_contributions: v.optional(v.nullable(v.number())),
  net_operating_expenditures: v.optional(v.nullable(v.number())),
  offsets_to_fundraising_expenditures: v.optional(v.nullable(v.number())),
  offsets_to_legal_accounting: v.optional(v.nullable(v.number())),
  offsets_to_operating_expenditures: v.optional(v.nullable(v.number())),
  operating_expenditures: v.optional(v.nullable(v.number())),
  other_disbursements: v.optional(v.nullable(v.number())),
  other_political_committee_contributions: v.optional(v.nullable(v.number())),
  other_receipts: v.optional(v.nullable(v.number())),
  political_party_committee_contributions: v.optional(v.nullable(v.number())),
  receipts: v.optional(v.nullable(v.number())),
  refunded_individual_contributions: v.optional(v.nullable(v.number())),
  refunded_other_political_committee_contributions: v.optional(v.nullable(v.number())),
  refunded_political_party_committee_contributions: v.optional(v.nullable(v.number())),
  total_offsets_to_operating_expenditures: v.optional(v.nullable(v.number())),
  transaction_coverage_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  transfers_from_other_authorized_committee: v.optional(v.nullable(v.number())),
  transfers_to_other_authorized_committee: v.optional(v.nullable(v.number())),
})

export type CandidateCommitteeTotalsHouseSenate = v.InferOutput<
  typeof CandidateCommitteeTotalsHouseSenateSchema
>

export const CandidateCommitteeTotalsHouseSenatePageSchema = v.partial(
  v.object({
    pagination: OffsetInfoSchema,
    results: v.array(CandidateCommitteeTotalsHouseSenateSchema),
  }),
)

export type CandidateCommitteeTotalsHouseSenatePage = v.InferOutput<
  typeof CandidateCommitteeTotalsHouseSenatePageSchema
>

export const CandidateCommitteeTotalsPresidentialSchema = v.object({
  candidate_contribution: v.optional(v.nullable(v.number())),
  candidate_election_year: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    ),
  ),
  candidate_id: v.pipe(
    v.string(),
    v.description(
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    ),
  ),
  contribution_refunds: v.optional(v.nullable(v.number())),
  contributions: v.optional(v.pipe(v.nullable(v.number()), v.description('Contribution'))),
  coverage_end_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  coverage_start_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    ),
  ),
  disbursements: v.optional(v.pipe(v.nullable(v.number()), v.description('Disbursements'))),
  election_full: v.boolean(),
  exempt_legal_accounting_disbursement: v.optional(v.nullable(v.number())),
  federal_funds: v.optional(v.nullable(v.number())),
  fundraising_disbursements: v.optional(v.nullable(v.number())),
  individual_contributions: v.optional(v.nullable(v.number())),
  individual_itemized_contributions: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
      ),
    ),
  ),
  individual_unitemized_contributions: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
      ),
    ),
  ),
  last_beginning_image_number: v.optional(v.string()),
  last_cash_on_hand_end_period: v.optional(v.number()),
  last_debts_owed_by_committee: v.optional(v.nullable(v.number())),
  last_debts_owed_to_committee: v.optional(v.nullable(v.number())),
  last_report_type_full: v.optional(v.nullable(v.string())),
  last_report_year: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  loan_repayments_made: v.optional(v.nullable(v.number())),
  loans_received: v.optional(v.nullable(v.number())),
  loans_received_from_candidate: v.optional(v.nullable(v.number())),
  net_contributions: v.optional(v.nullable(v.number())),
  net_operating_expenditures: v.optional(v.nullable(v.number())),
  offsets_to_fundraising_expenditures: v.optional(v.nullable(v.number())),
  offsets_to_legal_accounting: v.optional(v.nullable(v.number())),
  offsets_to_operating_expenditures: v.optional(v.nullable(v.number())),
  operating_expenditures: v.optional(v.nullable(v.number())),
  other_disbursements: v.optional(v.nullable(v.number())),
  other_loans_received: v.optional(v.nullable(v.number())),
  other_political_committee_contributions: v.optional(v.nullable(v.number())),
  other_receipts: v.optional(v.nullable(v.number())),
  political_party_committee_contributions: v.optional(v.nullable(v.number())),
  receipts: v.optional(v.nullable(v.number())),
  refunded_individual_contributions: v.optional(v.nullable(v.number())),
  refunded_other_political_committee_contributions: v.optional(v.nullable(v.number())),
  refunded_political_party_committee_contributions: v.optional(v.nullable(v.number())),
  repayments_loans_made_by_candidate: v.optional(v.nullable(v.number())),
  repayments_other_loans: v.optional(v.nullable(v.number())),
  total_offsets_to_operating_expenditures: v.optional(v.nullable(v.number())),
  transaction_coverage_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  transfers_from_affiliated_committee: v.optional(v.nullable(v.number())),
  transfers_to_other_authorized_committee: v.optional(v.nullable(v.number())),
})

export type CandidateCommitteeTotalsPresidential = v.InferOutput<
  typeof CandidateCommitteeTotalsPresidentialSchema
>

export const CandidateCommitteeTotalsPresidentialPageSchema = v.partial(
  v.object({
    pagination: OffsetInfoSchema,
    results: v.array(CandidateCommitteeTotalsPresidentialSchema),
  }),
)

export type CandidateCommitteeTotalsPresidentialPage = v.InferOutput<
  typeof CandidateCommitteeTotalsPresidentialPageSchema
>

export const CandidateDetailSchema = v.partial(
  v.object({
    active_through: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
      ),
    ),
    address_city: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description("City of candidate's address, as reported on their Form 2."),
    ),
    address_state: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description("State of candidate's address, as reported on their Form 2."),
    ),
    address_street_1: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
      v.description("Street of candidate's address, as reported on their Form 2."),
    ),
    address_street_2: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
      v.description(
        "Additional street information of candidate's address, as reported on their Form 2.",
      ),
    ),
    address_zip: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
      v.description("Zip code of candidate's address, as reported on their Form 2."),
    ),
    candidate_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      ),
    ),
    candidate_inactive: v.pipe(
      v.nullable(v.boolean()),
      v.description('True indicates that a candidate is inactive.'),
    ),
    candidate_status: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
      ),
    ),
    cycles: v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description(
        '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
      ),
    ),
    district: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description(
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      ),
    ),
    district_number: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
      ),
    ),
    election_districts: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      ),
    ),
    election_years: v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description('Years in which a candidate ran for office.'),
    ),
    federal_funds_flag: v.boolean(),
    first_file_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
      ),
    ),
    flags: v.nullable(v.string()),
    has_raised_funds: v.boolean(),
    incumbent_challenge: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
      ),
    ),
    incumbent_challenge_full: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
      v.description(
        'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
      ),
    ),
    last_f2_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the candidate's most recent Form 2"),
    ),
    last_file_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the candidate's most recent filing"),
    ),
    load_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
      ),
    ),
    name: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('Name of candidate running for office'),
    ),
    office: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description('Federal office candidate runs for: H, S or P'),
    ),
    office_full: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(9))),
      v.description('Federal office candidate runs for: House, Senate or presidential'),
    ),
    party: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(3))),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
    party_full: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Party affiliated with a candidate or committee'),
    ),
    state: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description('US state or territory where a candidate runs for office'),
    ),
  }),
)

export type CandidateDetail = v.InferOutput<typeof CandidateDetailSchema>

export const CandidateDetailPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CandidateDetailSchema) }),
)

export type CandidateDetailPage = v.InferOutput<typeof CandidateDetailPageSchema>

export const CandidateFlagsSchema = v.object({
  candidate_id: v.pipe(
    v.string(),
    v.description(
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    ),
  ),
  federal_funds_flag: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
      ),
    ),
  ),
  has_raised_funds: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
      ),
    ),
  ),
})

export type CandidateFlags = v.InferOutput<typeof CandidateFlagsSchema>

export const CandidateFlagsPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CandidateFlagsSchema) }),
)

export type CandidateFlagsPage = v.InferOutput<typeof CandidateFlagsPageSchema>

export const CandidateHistorySchema = v.object({
  active_through: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
      ),
    ),
  ),
  address_city: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description("City of candidate's address, as reported on their Form 2."),
    ),
  ),
  address_state: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description("State of candidate's address, as reported on their Form 2."),
    ),
  ),
  address_street_1: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
      v.description("Street of candidate's address, as reported on their Form 2."),
    ),
  ),
  address_street_2: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
      v.description(
        "Additional street information of candidate's address, as reported on their Form 2.",
      ),
    ),
  ),
  address_zip: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
      v.description("Zip code of candidate's address, as reported on their Form 2."),
    ),
  ),
  candidate_election_year: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('The last year of the cycle for this election.'),
    ),
  ),
  candidate_id: v.pipe(
    v.string(),
    v.description(
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    ),
  ),
  candidate_inactive: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('\nTrue indicates that a candidate is inactive.\n'),
    ),
  ),
  candidate_status: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
      ),
    ),
  ),
  cycles: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description(
        '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
      ),
    ),
  ),
  district: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description(
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      ),
    ),
  ),
  district_number: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
      ),
    ),
  ),
  election_districts: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      ),
    ),
  ),
  election_years: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description('Years in which a candidate ran for office.'),
    ),
  ),
  fec_cycles_in_election: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description('FEC cycles are included in candidate election years.'),
    ),
  ),
  first_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
      ),
    ),
  ),
  flags: v.optional(v.nullable(v.string())),
  incumbent_challenge: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
      ),
    ),
  ),
  incumbent_challenge_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
      v.description(
        'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
      ),
    ),
  ),
  last_f2_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the candidate's most recent Form 2"),
    ),
  ),
  last_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the candidate's most recent filing"),
    ),
  ),
  load_date: v.optional(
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
        'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
      ),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('Name of candidate running for office'),
    ),
  ),
  office: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description('Federal office candidate runs for: H, S or P'),
    ),
  ),
  office_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(9))),
      v.description('Federal office candidate runs for: House, Senate or presidential'),
    ),
  ),
  party: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(3))),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
  ),
  party_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Party affiliated with a candidate or committee'),
    ),
  ),
  rounded_election_years: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description('Rounded election years in which a candidate ran for office'),
    ),
  ),
  state: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description('US state or territory where a candidate runs for office'),
    ),
  ),
  two_year_period: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    ),
  ),
})

export type CandidateHistory = v.InferOutput<typeof CandidateHistorySchema>

export const CandidateHistoryPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CandidateHistorySchema) }),
)

export type CandidateHistoryPage = v.InferOutput<typeof CandidateHistoryPageSchema>

export const CandidateHistoryTotalSchema = v.object({
  active_through: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
      ),
    ),
  ),
  address_city: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description("City of candidate's address, as reported on their Form 2."),
    ),
  ),
  address_state: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description("State of candidate's address, as reported on their Form 2."),
    ),
  ),
  address_street_1: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
      v.description("Street of candidate's address, as reported on their Form 2."),
    ),
  ),
  address_street_2: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
      v.description(
        "Additional street information of candidate's address, as reported on their Form 2.",
      ),
    ),
  ),
  address_zip: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
      v.description("Zip code of candidate's address, as reported on their Form 2."),
    ),
  ),
  candidate_election_year: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('The last year of the cycle for this election.'),
    ),
  ),
  candidate_id: v.pipe(
    v.string(),
    v.description(
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    ),
  ),
  candidate_inactive: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('\nTrue indicates that a candidate is inactive.\n'),
    ),
  ),
  candidate_status: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
      ),
    ),
  ),
  cash_on_hand_end_period: v.optional(
    v.pipe(v.nullable(v.number()), v.description('Ending cash balance on the most recent filing')),
  ),
  coverage_end_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Ending date of the reporting period'),
    ),
  ),
  coverage_start_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Beginning date of the reporting period'),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    ),
  ),
  cycles: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description(
        '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
      ),
    ),
  ),
  debts_owed_by_committee: v.optional(
    v.pipe(v.nullable(v.number()), v.description('Debts owed by the committee')),
  ),
  disbursements: v.optional(v.nullable(v.number())),
  district: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description(
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      ),
    ),
  ),
  district_number: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
      ),
    ),
  ),
  election_districts: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      ),
    ),
  ),
  election_year: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Year of election'),
    ),
  ),
  election_years: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description('Years in which a candidate ran for office.'),
    ),
  ),
  fec_cycles_in_election: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description('FEC cycles are included in candidate election years.'),
    ),
  ),
  federal_funds_flag: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
      ),
    ),
  ),
  first_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
      ),
    ),
  ),
  flags: v.optional(v.nullable(v.string())),
  has_raised_funds: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
      ),
    ),
  ),
  incumbent_challenge: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
      ),
    ),
  ),
  incumbent_challenge_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
      v.description(
        'Explains if the candidate is an incumbent, a challenger, or if the seat is open.',
      ),
    ),
  ),
  individual_itemized_contributions: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
      ),
    ),
  ),
  is_election: v.boolean(),
  last_f2_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the candidate's most recent Form 2"),
    ),
  ),
  last_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the candidate's most recent filing"),
    ),
  ),
  load_date: v.optional(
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
        'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
      ),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('Name of candidate running for office'),
    ),
  ),
  office: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description('Federal office candidate runs for: H, S or P'),
    ),
  ),
  office_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(9))),
      v.description('Federal office candidate runs for: House, Senate or presidential'),
    ),
  ),
  other_political_committee_contributions: v.optional(
    v.pipe(v.nullable(v.number()), v.description('Other committees contributions')),
  ),
  party: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(3))),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
  ),
  party_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Party affiliated with a candidate or committee'),
    ),
  ),
  receipts: v.optional(v.nullable(v.number())),
  rounded_election_years: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description('Rounded election years in which a candidate ran for office'),
    ),
  ),
  state: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description('US state or territory where a candidate runs for office'),
    ),
  ),
  transfers_from_other_authorized_committee: v.optional(
    v.pipe(v.nullable(v.number()), v.description('Transfers from authorized committees')),
  ),
  two_year_period: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    ),
  ),
})

export type CandidateHistoryTotal = v.InferOutput<typeof CandidateHistoryTotalSchema>

export const CandidateHistoryTotalPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CandidateHistoryTotalSchema) }),
)

export type CandidateHistoryTotalPage = v.InferOutput<typeof CandidateHistoryTotalPageSchema>

export const CandidatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CandidateSchema) }),
)

export type CandidatePage = v.InferOutput<typeof CandidatePageSchema>

export const CandidateSearchSchema = v.partial(
  v.object({ id: v.string(), name: v.string(), office_sought: v.string() }),
)

export type CandidateSearch = v.InferOutput<typeof CandidateSearchSchema>

export const CandidateSearchListSchema = v.partial(
  v.object({ results: v.array(CandidateSearchSchema) }),
)

export type CandidateSearchList = v.InferOutput<typeof CandidateSearchListSchema>

export const CandidateTotalSchema = v.object({
  candidate_id: v.pipe(
    v.string(),
    v.description(
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    ),
  ),
  candidate_inactive: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('\nTrue indicates that a candidate is inactive.\n'),
    ),
  ),
  cash_on_hand_end_period: v.optional(
    v.pipe(v.nullable(v.number()), v.description('Ending cash balance on the most recent filing')),
  ),
  coverage_end_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Ending date of the reporting period'),
    ),
  ),
  coverage_start_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Beginning date of the reporting period'),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    ),
  ),
  debts_owed_by_committee: v.optional(
    v.pipe(v.nullable(v.number()), v.description('Debts owed by the committee')),
  ),
  disbursements: v.optional(v.nullable(v.number())),
  district: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description(
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      ),
    ),
  ),
  district_number: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      ),
    ),
  ),
  election_year: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Year of election'),
    ),
  ),
  federal_funds_flag: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
      ),
    ),
  ),
  has_raised_funds: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description(
        "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
      ),
    ),
  ),
  individual_itemized_contributions: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
      ),
    ),
  ),
  is_election: v.boolean(),
  office: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description('Federal office candidate runs for: H, S or P'),
    ),
  ),
  other_political_committee_contributions: v.optional(
    v.pipe(v.nullable(v.number()), v.description('Other committees contributions')),
  ),
  party: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(3))),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
  ),
  receipts: v.optional(v.nullable(v.number())),
  state: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description('US state or territory where a candidate runs for office'),
    ),
  ),
  transfers_from_other_authorized_committee: v.optional(
    v.pipe(v.nullable(v.number()), v.description('Transfers from authorized committees')),
  ),
})

export type CandidateTotal = v.InferOutput<typeof CandidateTotalSchema>

export const CandidateTotalAggregateSchema = v.partial(
  v.object({
    district: v.string(),
    district_number: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    election_year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    office: v.string(),
    party: v.string(),
    state: v.string(),
    total_cash_on_hand_end_period: v.number(),
    total_debts_owed_by_committee: v.number(),
    total_disbursements: v.number(),
    total_individual_itemized_contributions: v.number(),
    total_other_political_committee_contributions: v.number(),
    total_receipts: v.number(),
    total_transfers_from_other_authorized_committee: v.number(),
  }),
)

export type CandidateTotalAggregate = v.InferOutput<typeof CandidateTotalAggregateSchema>

export const CandidateTotalAggregatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CandidateTotalAggregateSchema) }),
)

export type CandidateTotalAggregatePage = v.InferOutput<typeof CandidateTotalAggregatePageSchema>

export const CandidateTotalPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CandidateTotalSchema) }),
)

export type CandidateTotalPage = v.InferOutput<typeof CandidateTotalPageSchema>

export const CommitteeSchema = v.object({
  affiliated_committee_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('\nAffiliated committee or connected organization\n'),
    ),
  ),
  candidate_ids: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      ),
    ),
  ),
  committee_id: v.pipe(
    v.string(),
    v.description(
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    ),
  ),
  committee_type: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  committee_type_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  cycles: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description(
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
      ),
    ),
  ),
  designation: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  designation_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(25))),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  filing_frequency: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      ),
    ),
  ),
  first_f1_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's first Form 1"),
    ),
  ),
  first_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      ),
    ),
  ),
  last_f1_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's most recent Form 1"),
    ),
  ),
  last_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's most recent filing"),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
  ),
  organization_type: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  organization_type_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  party: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(3))),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
  ),
  party_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
  ),
  sponsor_candidate_ids: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
      ),
    ),
  ),
  sponsor_candidate_list: v.optional(
    v.array(
      v.partial(
        v.object({
          sponsor_candidate_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
            ),
          ),
          sponsor_candidate_name: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.description('Name of candidate running for office'),
          ),
        }),
      ),
    ),
  ),
  state: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description("\nState of the committee's address as filed on the Form 1\n"),
    ),
  ),
  treasurer_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      ),
    ),
  ),
})

export type Committee = v.InferOutput<typeof CommitteeSchema>

export const CommitteeDetailSchema = v.object({
  affiliated_committee_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('\nAffiliated committee or connected organization\n'),
    ),
  ),
  candidate_ids: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      ),
    ),
  ),
  city: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nCity of committee as reported on the Form 1\n'),
    ),
  ),
  committee_id: v.pipe(
    v.string(),
    v.description(
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    ),
  ),
  committee_type: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  committee_type_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  custodian_city: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nCity of committee custodian as reported on the Form 1\n'),
    ),
  ),
  custodian_name_1: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nName 1 of committee custodian as reported on the Form 1\n'),
    ),
  ),
  custodian_name_2: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nName 2 of committee custodian as reported on the Form 1\n'),
    ),
  ),
  custodian_name_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('\nFull name of committee custodian as reported on the Form 1\n'),
    ),
  ),
  custodian_name_middle: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nMiddle name of committee custodian as reported on the Form 1\n'),
    ),
  ),
  custodian_name_prefix: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nName prefix of committee custodian as reported on the Form 1\n'),
    ),
  ),
  custodian_name_suffix: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nSuffix name of the committee custodian as reported on the Form 1\n'),
    ),
  ),
  custodian_name_title: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nName title of the committee custodian as reported on the Form 1\n'),
    ),
  ),
  custodian_phone: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(15))),
      v.description('\nPhone number of committee custodian as reported on the Form 1\n'),
    ),
  ),
  custodian_state: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description('\nState of committee custodian as reported on the Form 1\n'),
    ),
  ),
  custodian_street_1: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nStreet address of the committee custodian as reported on the Form 1\n'),
    ),
  ),
  custodian_street_2: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description(
        '\nSecond line of the street address of the committee custodian as reported on the Form 1\n',
      ),
    ),
  ),
  custodian_zip: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(9))),
      v.description('\nZip code of the committee custodian as reported on the Form 1\n'),
    ),
  ),
  cycles: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description(
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
      ),
    ),
  ),
  designation: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  designation_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(25))),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  email: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nEmail as reported on the Form 1\n'),
    ),
  ),
  fax: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
      v.description('\nFax as reported on the Form 1\n'),
    ),
  ),
  filing_frequency: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      ),
    ),
  ),
  first_f1_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's first Form 1"),
    ),
  ),
  first_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      ),
    ),
  ),
  form_type: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(3))),
      v.description(
        'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
      ),
    ),
  ),
  jfc_committee: v.optional(
    v.array(
      v.partial(
        v.object({
          joint_committee_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
            ),
          ),
          joint_committee_name: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.description(
              'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
            ),
          ),
        }),
      ),
    ),
  ),
  last_f1_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's most recent Form 1"),
    ),
  ),
  last_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's most recent filing"),
    ),
  ),
  leadership_pac: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nIndicates if the committee is a leadership PAC\n'),
    ),
  ),
  lobbyist_registrant_pac: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description('\nIndicates if the committee is a lobbyist registrant PAC\n'),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
  ),
  organization_type: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  organization_type_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  party: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(3))),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
  ),
  party_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
  ),
  party_type: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(3))),
      v.description('\nCode for the type of party the committee is, only if applicable\n'),
    ),
  ),
  party_type_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(15))),
      v.description('\nDescription of the type of party the committee is, only if applicable\n'),
    ),
  ),
  sponsor_candidate_ids: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
      ),
    ),
  ),
  state: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description("\nState of the committee's address as filed on the Form 1\n"),
    ),
  ),
  state_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nState of committee as reported on the Form 1\n'),
    ),
  ),
  street_1: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nStreet address of committee as reported on the Form 1\n'),
    ),
  ),
  street_2: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nSecond line of street address of committee as reported on the Form 1\n'),
    ),
  ),
  treasurer_city: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nCity of committee treasurer as reported on the Form 1\n'),
    ),
  ),
  treasurer_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      ),
    ),
  ),
  treasurer_name_1: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nName 1 of committee treasurer as reported on the Form 1\n'),
    ),
  ),
  treasurer_name_2: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nName 2 of committee treasurer as reported on the Form 1\n'),
    ),
  ),
  treasurer_name_middle: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nMiddle name of committee treasurer as reported on the Form 1\n'),
    ),
  ),
  treasurer_name_prefix: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nName Prefix of committee treasurer as reported on the Form 1\n'),
    ),
  ),
  treasurer_name_suffix: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nName suffix of committee treasurer as reported on the Form 1\n'),
    ),
  ),
  treasurer_name_title: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nName title of committee treasurer as reported on the Form 1\n'),
    ),
  ),
  treasurer_phone: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(15))),
      v.description('\nPhone of committee treasurer as reported on the Form 1\n'),
    ),
  ),
  treasurer_state: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nState of committee treasurer as reported on the Form 1\n'),
    ),
  ),
  treasurer_street_1: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nStreet of committee treasurer as reported on the Form 1\n'),
    ),
  ),
  treasurer_street_2: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description(
        '\nSecond line of the street of committee treasurer as reported on the Form 1\n',
      ),
    ),
  ),
  treasurer_zip: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(9))),
      v.description('\nZip code of committee treasurer as reported on the Form 1\n'),
    ),
  ),
  website: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nWebsite url as reported on the Form 1\n'),
    ),
  ),
  zip: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(9))),
      v.description('\nZip code of committee as reported on the Form 1\n'),
    ),
  ),
})

export type CommitteeDetail = v.InferOutput<typeof CommitteeDetailSchema>

export const CommitteeDetailPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CommitteeDetailSchema) }),
)

export type CommitteeDetailPage = v.InferOutput<typeof CommitteeDetailPageSchema>

export const CommitteeHistorySchema = v.object({
  affiliated_committee_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('\nAffiliated committee or connected organization\n'),
    ),
  ),
  candidate_ids: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      ),
    ),
  ),
  city: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nCity of committee as reported on the Form 1\n'),
    ),
  ),
  committee_id: v.pipe(
    v.string(),
    v.description(
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    ),
  ),
  committee_type: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  committee_type_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    ),
  ),
  cycles: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description(
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
      ),
    ),
  ),
  cycles_has_activity: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description(
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
      ),
    ),
  ),
  cycles_has_financial: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description(
        "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
      ),
    ),
  ),
  designation: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  designation_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(25))),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  filing_frequency: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      ),
    ),
  ),
  first_f1_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's first Form 1"),
    ),
  ),
  first_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      ),
    ),
  ),
  is_active: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('\nTrue indicates that a committee is active.\n'),
    ),
  ),
  jfc_committee: v.optional(
    v.array(
      v.partial(
        v.object({
          joint_committee_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
            ),
          ),
          joint_committee_name: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.description(
              'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
            ),
          ),
        }),
      ),
    ),
  ),
  last_cycle_has_activity: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nThe latest two year election cycle that the committee has filings\n'),
    ),
  ),
  last_cycle_has_financial: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
      ),
    ),
  ),
  last_f1_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's most recent Form 1"),
    ),
  ),
  last_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's most recent filing"),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
  ),
  organization_type: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  organization_type_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  party: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(3))),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
  ),
  party_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
  ),
  state: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description("\nState of the committee's address as filed on the Form 1\n"),
    ),
  ),
  state_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nState of committee as reported on the Form 1\n'),
    ),
  ),
  street_1: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nStreet address of committee as reported on the Form 1\n'),
    ),
  ),
  street_2: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nSecond line of street address of committee as reported on the Form 1\n'),
    ),
  ),
  treasurer_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      ),
    ),
  ),
  zip: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(9))),
      v.description('\nZip code of committee as reported on the Form 1\n'),
    ),
  ),
})

export type CommitteeHistory = v.InferOutput<typeof CommitteeHistorySchema>

export const CommitteeHistoryPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CommitteeHistorySchema) }),
)

export type CommitteeHistoryPage = v.InferOutput<typeof CommitteeHistoryPageSchema>

export const CommitteeHistoryProfileSchema = v.object({
  affiliated_committee_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('\nAffiliated committee or connected organization\n'),
    ),
  ),
  candidate_ids: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      ),
    ),
  ),
  city: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nCity of committee as reported on the Form 1\n'),
    ),
  ),
  committee_id: v.pipe(
    v.string(),
    v.description(
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    ),
  ),
  committee_label: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nDisplay the label of committee based on committee type, designation and organization type\n',
      ),
    ),
  ),
  committee_type: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  committee_type_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  convert_to_pac_flag: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('True indicates that a candidate committee had been converted to a PAC'),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    ),
  ),
  cycles: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description(
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
      ),
    ),
  ),
  cycles_has_activity: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description(
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
      ),
    ),
  ),
  cycles_has_financial: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description(
        "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
      ),
    ),
  ),
  designation: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  designation_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(25))),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  filing_frequency: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      ),
    ),
  ),
  first_f1_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's first Form 1"),
    ),
  ),
  first_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      ),
    ),
  ),
  former_candidate_election_year: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Year a candidate runs for federal office.'),
    ),
  ),
  former_candidate_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(9))),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      ),
    ),
  ),
  former_candidate_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(90))),
      v.description('Name of candidate running for office'),
    ),
  ),
  former_committee_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
  ),
  is_active: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('\nTrue indicates that a committee is active.\n'),
    ),
  ),
  jfc_committee: v.optional(
    v.array(
      v.partial(
        v.object({
          joint_committee_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
            ),
          ),
          joint_committee_name: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.description(
              'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
            ),
          ),
        }),
      ),
    ),
  ),
  last_cycle_has_activity: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nThe latest two year election cycle that the committee has filings\n'),
    ),
  ),
  last_cycle_has_financial: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
      ),
    ),
  ),
  last_f1_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's most recent Form 1"),
    ),
  ),
  last_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's most recent filing"),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
  ),
  organization_type: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  organization_type_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  party: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(3))),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
  ),
  party_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
  ),
  sponsor_candidate_ids: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
      ),
    ),
  ),
  state: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description("\nState of the committee's address as filed on the Form 1\n"),
    ),
  ),
  state_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nState of committee as reported on the Form 1\n'),
    ),
  ),
  street_1: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nStreet address of committee as reported on the Form 1\n'),
    ),
  ),
  street_2: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nSecond line of street address of committee as reported on the Form 1\n'),
    ),
  ),
  treasurer_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      ),
    ),
  ),
  zip: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(9))),
      v.description('\nZip code of committee as reported on the Form 1\n'),
    ),
  ),
})

export type CommitteeHistoryProfile = v.InferOutput<typeof CommitteeHistoryProfileSchema>

export const CommitteeHistoryProfilePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CommitteeHistoryProfileSchema) }),
)

export type CommitteeHistoryProfilePage = v.InferOutput<typeof CommitteeHistoryProfilePageSchema>

export const CommitteePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CommitteeSchema) }),
)

export type CommitteePage = v.InferOutput<typeof CommitteePageSchema>

export const CommitteeReportsSchema = v.partial(
  v.object({
    aggregate_amount_personal_contributions_general: v.nullable(v.number()),
    aggregate_contributions_personal_funds_primary: v.nullable(v.number()),
    all_loans_received_period: v.nullable(v.number()),
    all_loans_received_ytd: v.nullable(v.number()),
    all_other_loans_period: v.nullable(v.number()),
    all_other_loans_ytd: v.nullable(v.number()),
    allocated_federal_election_levin_share_period: v.nullable(v.number()),
    amendment_chain: v.pipe(
      v.nullable(v.array(v.number())),
      v.description(
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
      ),
    ),
    amendment_indicator: v.nullable(v.string()),
    amendment_indicator_full: v.nullable(v.string()),
    beginning_image_number: v.string(),
    calendar_ytd: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    candidate_contribution_period: v.nullable(v.number()),
    candidate_contribution_ytd: v.nullable(v.number()),
    cash_on_hand_beginning_calendar_ytd: v.nullable(v.number()),
    cash_on_hand_beginning_period: v.pipe(
      v.nullable(v.number()),
      v.description('Balance for the committee at the start of the two-year period'),
    ),
    cash_on_hand_close_ytd: v.nullable(v.number()),
    cash_on_hand_end_period: v.pipe(
      v.nullable(v.number()),
      v.description('Ending cash balance on the most recent filing'),
    ),
    committee_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
    committee_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
    committee_type: v.string(),
    coordinated_expenditures_by_party_committee_period: v.nullable(v.number()),
    coordinated_expenditures_by_party_committee_ytd: v.nullable(v.number()),
    coverage_end_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Ending date of the reporting period'),
    ),
    coverage_start_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Beginning date of the reporting period'),
    ),
    csv_url: v.string(),
    cycle: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
      ),
    ),
    debts_owed_by_committee: v.pipe(
      v.nullable(v.number()),
      v.description('Debts owed by the committee'),
    ),
    debts_owed_to_committee: v.pipe(
      v.nullable(v.number()),
      v.description('Debts owed to the committee'),
    ),
    document_description: v.string(),
    end_image_number: v.string(),
    exempt_legal_accounting_disbursement_period: v.nullable(v.number()),
    exempt_legal_accounting_disbursement_ytd: v.nullable(v.number()),
    expenditure_subject_to_limits: v.nullable(v.number()),
    fec_file_id: v.string(),
    fec_url: v.string(),
    fed_candidate_committee_contribution_refunds_ytd: v.nullable(v.number()),
    fed_candidate_committee_contributions_period: v.nullable(v.number()),
    fed_candidate_committee_contributions_ytd: v.nullable(v.number()),
    fed_candidate_contribution_refunds_period: v.nullable(v.number()),
    federal_funds_period: v.nullable(v.number()),
    federal_funds_ytd: v.nullable(v.number()),
    file_number: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    fundraising_disbursements_period: v.nullable(v.number()),
    fundraising_disbursements_ytd: v.nullable(v.number()),
    gross_receipt_authorized_committee_general: v.nullable(v.number()),
    gross_receipt_authorized_committee_primary: v.nullable(v.number()),
    gross_receipt_minus_personal_contribution_general: v.nullable(v.number()),
    gross_receipt_minus_personal_contributions_primary: v.nullable(v.number()),
    html_url: v.pipe(v.nullable(v.string()), v.description('\nHTML link to the filing.\n')),
    independent_contributions_period: v.nullable(v.number()),
    independent_expenditures_period: v.nullable(v.number()),
    independent_expenditures_ytd: v.nullable(v.number()),
    individual_itemized_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
      ),
    ),
    individual_itemized_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
      ),
    ),
    individual_unitemized_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
      ),
    ),
    individual_unitemized_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
      ),
    ),
    is_amended: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
      ),
    ),
    items_on_hand_liquidated: v.nullable(v.number()),
    loan_repayments_candidate_loans_period: v.nullable(v.number()),
    loan_repayments_candidate_loans_ytd: v.nullable(v.number()),
    loan_repayments_made_period: v.nullable(v.number()),
    loan_repayments_made_ytd: v.nullable(v.number()),
    loan_repayments_other_loans_period: v.nullable(v.number()),
    loan_repayments_other_loans_ytd: v.nullable(v.number()),
    loan_repayments_received_period: v.nullable(v.number()),
    loan_repayments_received_ytd: v.nullable(v.number()),
    loans_made_by_candidate_period: v.nullable(v.number()),
    loans_made_by_candidate_ytd: v.nullable(v.number()),
    loans_made_period: v.nullable(v.number()),
    loans_made_ytd: v.nullable(v.number()),
    loans_received_from_candidate_period: v.nullable(v.number()),
    loans_received_from_candidate_ytd: v.nullable(v.number()),
    means_filed: v.pipe(
      v.nullable(v.string()),
      v.description('The method used to file with the FEC, either electronic or on paper.'),
    ),
    most_recent: v.pipe(
      v.nullable(v.boolean()),
      v.description('\nReport is either new or is the most-recently filed amendment\n'),
    ),
    most_recent_file_number: v.nullable(v.number()),
    net_contributions_cycle_to_date: v.nullable(v.number()),
    net_contributions_period: v.nullable(v.number()),
    net_contributions_ytd: v.nullable(v.number()),
    net_operating_expenditures_cycle_to_date: v.nullable(v.number()),
    net_operating_expenditures_period: v.nullable(v.number()),
    net_operating_expenditures_ytd: v.nullable(v.number()),
    non_allocated_fed_election_activity_period: v.nullable(v.number()),
    non_allocated_fed_election_activity_ytd: v.nullable(v.number()),
    nonfed_share_allocated_disbursements_period: v.nullable(v.number()),
    offsets_to_fundraising_expenditures_period: v.nullable(v.number()),
    offsets_to_fundraising_expenditures_ytd: v.nullable(v.number()),
    offsets_to_legal_accounting_period: v.nullable(v.number()),
    offsets_to_legal_accounting_ytd: v.nullable(v.number()),
    offsets_to_operating_expenditures_period: v.pipe(
      v.nullable(v.number()),
      v.description('Offsets to operating expenditures total for the reporting period'),
    ),
    offsets_to_operating_expenditures_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Offsets to operating expenditures total for the year to date'),
    ),
    operating_expenditures_period: v.nullable(v.number()),
    operating_expenditures_ytd: v.nullable(v.number()),
    other_disbursements_period: v.pipe(
      v.nullable(v.number()),
      v.description('Other disbursements total for the reporting period'),
    ),
    other_disbursements_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Other disbursements total for the year to date'),
    ),
    other_fed_operating_expenditures_period: v.nullable(v.number()),
    other_fed_operating_expenditures_ytd: v.nullable(v.number()),
    other_fed_receipts_period: v.nullable(v.number()),
    other_fed_receipts_ytd: v.nullable(v.number()),
    other_loans_received_period: v.nullable(v.number()),
    other_loans_received_ytd: v.nullable(v.number()),
    other_political_committee_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Other committees contributions total for the reporting period'),
    ),
    other_political_committee_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Other committees contributions total for the year to date'),
    ),
    other_receipts_period: v.nullable(v.number()),
    other_receipts_ytd: v.nullable(v.number()),
    pdf_url: v.string(),
    political_party_committee_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Party committees contributions total for the reporting period'),
    ),
    political_party_committee_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Party committees contributions total for the year to date'),
    ),
    previous_file_number: v.nullable(v.number()),
    receipt_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Date the FEC received the electronic or paper record'),
    ),
    refunded_individual_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Individual refunds total for the reporting period'),
    ),
    refunded_individual_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Individual refunds total for the year to date'),
    ),
    refunded_other_political_committee_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Other committee refunds total for the reporting period'),
    ),
    refunded_other_political_committee_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Other committee refunds total for the year to date'),
    ),
    refunded_political_party_committee_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Political party refunds total for the reporting period'),
    ),
    refunded_political_party_committee_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Political party refunds total for the year to date'),
    ),
    refunds_total_contributions_col_total_ytd: v.nullable(v.number()),
    repayments_loans_made_by_candidate_period: v.nullable(v.number()),
    repayments_loans_made_candidate_ytd: v.nullable(v.number()),
    repayments_other_loans_period: v.nullable(v.number()),
    repayments_other_loans_ytd: v.nullable(v.number()),
    report_form: v.string(),
    report_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      ),
    ),
    report_type_full: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      ),
    ),
    report_year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      ),
    ),
    shared_fed_activity_nonfed_ytd: v.nullable(v.number()),
    shared_fed_activity_period: v.nullable(v.number()),
    shared_fed_activity_ytd: v.nullable(v.number()),
    shared_fed_operating_expenditures_period: v.nullable(v.number()),
    shared_fed_operating_expenditures_ytd: v.nullable(v.number()),
    shared_nonfed_operating_expenditures_period: v.nullable(v.number()),
    shared_nonfed_operating_expenditures_ytd: v.nullable(v.number()),
    subtotal_period: v.nullable(v.number()),
    subtotal_summary_page_period: v.nullable(v.number()),
    subtotal_summary_period: v.nullable(v.number()),
    subtotal_summary_ytd: v.nullable(v.number()),
    total_contribution_refunds_col_total_period: v.nullable(v.number()),
    total_contribution_refunds_period: v.pipe(
      v.nullable(v.number()),
      v.description('Total contribution refunds total for the reporting period'),
    ),
    total_contribution_refunds_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Total contribution refunds total for the year to date'),
    ),
    total_contributions_column_total_period: v.nullable(v.number()),
    total_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Contribution total for the reporting period'),
    ),
    total_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Contribution total for the year to date'),
    ),
    total_disbursements_period: v.pipe(
      v.nullable(v.number()),
      v.description('Disbursements total for the reporting period'),
    ),
    total_disbursements_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Disbursements total for the year to date'),
    ),
    total_fed_disbursements_period: v.nullable(v.number()),
    total_fed_disbursements_ytd: v.nullable(v.number()),
    total_fed_election_activity_period: v.nullable(v.number()),
    total_fed_election_activity_ytd: v.nullable(v.number()),
    total_fed_operating_expenditures_period: v.nullable(v.number()),
    total_fed_operating_expenditures_ytd: v.nullable(v.number()),
    total_fed_receipts_period: v.nullable(v.number()),
    total_fed_receipts_ytd: v.nullable(v.number()),
    total_individual_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Individual contributions total for the reporting period'),
    ),
    total_individual_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Individual contributions total for the year to date'),
    ),
    total_loan_repayments_made_period: v.nullable(v.number()),
    total_loan_repayments_made_ytd: v.nullable(v.number()),
    total_loans_received_period: v.nullable(v.number()),
    total_loans_received_ytd: v.nullable(v.number()),
    total_nonfed_transfers_period: v.nullable(v.number()),
    total_nonfed_transfers_ytd: v.nullable(v.number()),
    total_offsets_to_operating_expenditures_period: v.nullable(v.number()),
    total_offsets_to_operating_expenditures_ytd: v.nullable(v.number()),
    total_operating_expenditures_period: v.nullable(v.number()),
    total_operating_expenditures_ytd: v.nullable(v.number()),
    total_period: v.nullable(v.number()),
    total_receipts_period: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
      ),
    ),
    total_receipts_ytd: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
      ),
    ),
    total_ytd: v.nullable(v.number()),
    transfers_from_affiliated_committee_period: v.nullable(v.number()),
    transfers_from_affiliated_committee_ytd: v.nullable(v.number()),
    transfers_from_affiliated_party_period: v.nullable(v.number()),
    transfers_from_affiliated_party_ytd: v.nullable(v.number()),
    transfers_from_nonfed_account_period: v.nullable(v.number()),
    transfers_from_nonfed_account_ytd: v.nullable(v.number()),
    transfers_from_nonfed_levin_period: v.nullable(v.number()),
    transfers_from_nonfed_levin_ytd: v.nullable(v.number()),
    transfers_from_other_authorized_committee_period: v.nullable(v.number()),
    transfers_from_other_authorized_committee_ytd: v.nullable(v.number()),
    transfers_to_affiliated_committee_period: v.nullable(v.number()),
    transfers_to_affilitated_committees_ytd: v.nullable(v.number()),
    transfers_to_other_authorized_committee_period: v.nullable(v.number()),
    transfers_to_other_authorized_committee_ytd: v.nullable(v.number()),
  }),
)

export type CommitteeReports = v.InferOutput<typeof CommitteeReportsSchema>

export const CommitteeReportsHouseSenateSchema = v.partial(
  v.object({
    aggregate_amount_personal_contributions_general: v.nullable(v.number()),
    aggregate_contributions_personal_funds_primary: v.nullable(v.number()),
    all_other_loans_period: v.nullable(v.number()),
    all_other_loans_ytd: v.nullable(v.number()),
    amendment_chain: v.pipe(
      v.nullable(v.array(v.number())),
      v.description(
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
      ),
    ),
    amendment_indicator: v.nullable(v.string()),
    amendment_indicator_full: v.nullable(v.string()),
    beginning_image_number: v.string(),
    candidate_contribution_period: v.nullable(v.number()),
    candidate_contribution_ytd: v.nullable(v.number()),
    cash_on_hand_beginning_period: v.pipe(
      v.nullable(v.number()),
      v.description('Balance for the committee at the start of the two-year period'),
    ),
    cash_on_hand_end_period: v.pipe(
      v.nullable(v.number()),
      v.description('Ending cash balance on the most recent filing'),
    ),
    committee_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
    committee_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
    committee_type: v.string(),
    coverage_end_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Ending date of the reporting period'),
    ),
    coverage_start_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Beginning date of the reporting period'),
    ),
    csv_url: v.string(),
    cycle: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
      ),
    ),
    debts_owed_by_committee: v.pipe(
      v.nullable(v.number()),
      v.description('Debts owed by the committee'),
    ),
    debts_owed_to_committee: v.pipe(
      v.nullable(v.number()),
      v.description('Debts owed to the committee'),
    ),
    document_description: v.string(),
    end_image_number: v.string(),
    fec_file_id: v.string(),
    fec_url: v.string(),
    file_number: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    gross_receipt_authorized_committee_general: v.nullable(v.number()),
    gross_receipt_authorized_committee_primary: v.nullable(v.number()),
    gross_receipt_minus_personal_contribution_general: v.nullable(v.number()),
    gross_receipt_minus_personal_contributions_primary: v.nullable(v.number()),
    html_url: v.pipe(v.nullable(v.string()), v.description('\nHTML link to the filing.\n')),
    individual_itemized_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
      ),
    ),
    individual_itemized_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
      ),
    ),
    individual_unitemized_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
      ),
    ),
    individual_unitemized_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
      ),
    ),
    is_amended: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
      ),
    ),
    loan_repayments_candidate_loans_period: v.nullable(v.number()),
    loan_repayments_candidate_loans_ytd: v.nullable(v.number()),
    loan_repayments_other_loans_period: v.nullable(v.number()),
    loan_repayments_other_loans_ytd: v.nullable(v.number()),
    loans_made_by_candidate_period: v.nullable(v.number()),
    loans_made_by_candidate_ytd: v.nullable(v.number()),
    means_filed: v.pipe(
      v.nullable(v.string()),
      v.description('The method used to file with the FEC, either electronic or on paper.'),
    ),
    most_recent: v.pipe(
      v.nullable(v.boolean()),
      v.description('\nReport is either new or is the most-recently filed amendment\n'),
    ),
    most_recent_file_number: v.nullable(v.number()),
    net_contributions_period: v.nullable(v.number()),
    net_contributions_ytd: v.nullable(v.number()),
    net_operating_expenditures_period: v.nullable(v.number()),
    net_operating_expenditures_ytd: v.nullable(v.number()),
    offsets_to_operating_expenditures_period: v.pipe(
      v.nullable(v.number()),
      v.description('Offsets to operating expenditures total for the reporting period'),
    ),
    offsets_to_operating_expenditures_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Offsets to operating expenditures total for the year to date'),
    ),
    operating_expenditures_period: v.nullable(v.number()),
    operating_expenditures_ytd: v.nullable(v.number()),
    other_disbursements_period: v.pipe(
      v.nullable(v.number()),
      v.description('Other disbursements total for the reporting period'),
    ),
    other_disbursements_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Other disbursements total for the year to date'),
    ),
    other_political_committee_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Other committees contributions total for the reporting period'),
    ),
    other_political_committee_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Other committees contributions total for the year to date'),
    ),
    other_receipts_period: v.nullable(v.number()),
    other_receipts_ytd: v.nullable(v.number()),
    pdf_url: v.string(),
    political_party_committee_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Party committees contributions total for the reporting period'),
    ),
    political_party_committee_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Party committees contributions total for the year to date'),
    ),
    previous_file_number: v.nullable(v.number()),
    receipt_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Date the FEC received the electronic or paper record'),
    ),
    refunded_individual_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Individual refunds total for the reporting period'),
    ),
    refunded_individual_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Individual refunds total for the year to date'),
    ),
    refunded_other_political_committee_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Other committee refunds total for the reporting period'),
    ),
    refunded_other_political_committee_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Other committee refunds total for the year to date'),
    ),
    refunded_political_party_committee_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Political party refunds total for the reporting period'),
    ),
    refunded_political_party_committee_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Political party refunds total for the year to date'),
    ),
    refunds_total_contributions_col_total_ytd: v.nullable(v.number()),
    report_form: v.string(),
    report_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      ),
    ),
    report_type_full: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      ),
    ),
    report_year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      ),
    ),
    subtotal_period: v.nullable(v.number()),
    total_contribution_refunds_col_total_period: v.nullable(v.number()),
    total_contribution_refunds_period: v.pipe(
      v.nullable(v.number()),
      v.description('Total contribution refunds total for the reporting period'),
    ),
    total_contribution_refunds_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Total contribution refunds total for the year to date'),
    ),
    total_contributions_column_total_period: v.nullable(v.number()),
    total_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Contribution total for the reporting period'),
    ),
    total_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Contribution total for the year to date'),
    ),
    total_disbursements_period: v.pipe(
      v.nullable(v.number()),
      v.description('Disbursements total for the reporting period'),
    ),
    total_disbursements_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Disbursements total for the year to date'),
    ),
    total_individual_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Individual contributions total for the reporting period'),
    ),
    total_individual_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Individual contributions total for the year to date'),
    ),
    total_loan_repayments_made_period: v.nullable(v.number()),
    total_loan_repayments_made_ytd: v.nullable(v.number()),
    total_loans_received_period: v.nullable(v.number()),
    total_loans_received_ytd: v.nullable(v.number()),
    total_offsets_to_operating_expenditures_period: v.nullable(v.number()),
    total_offsets_to_operating_expenditures_ytd: v.nullable(v.number()),
    total_operating_expenditures_period: v.nullable(v.number()),
    total_operating_expenditures_ytd: v.nullable(v.number()),
    total_receipts_period: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
      ),
    ),
    total_receipts_ytd: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
      ),
    ),
    transfers_from_other_authorized_committee_period: v.nullable(v.number()),
    transfers_from_other_authorized_committee_ytd: v.nullable(v.number()),
    transfers_to_other_authorized_committee_period: v.nullable(v.number()),
    transfers_to_other_authorized_committee_ytd: v.nullable(v.number()),
  }),
)

export type CommitteeReportsHouseSenate = v.InferOutput<typeof CommitteeReportsHouseSenateSchema>

export const CommitteeReportsHouseSenatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CommitteeReportsHouseSenateSchema) }),
)

export type CommitteeReportsHouseSenatePage = v.InferOutput<
  typeof CommitteeReportsHouseSenatePageSchema
>

export const CommitteeReportsIEOnlySchema = v.partial(
  v.object({
    beginning_image_number: v.string(),
    committee_id: v.nullable(v.string()),
    committee_name: v.nullable(v.string()),
    committee_type: v.string(),
    coverage_end_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    coverage_start_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    csv_url: v.string(),
    cycle: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    document_description: v.string(),
    end_image_number: v.string(),
    fec_file_id: v.string(),
    fec_url: v.string(),
    independent_contributions_period: v.nullable(v.number()),
    independent_expenditures_period: v.nullable(v.number()),
    is_amended: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
      ),
    ),
    means_filed: v.pipe(
      v.nullable(v.string()),
      v.description('The method used to file with the FEC, either electronic or on paper.'),
    ),
    pdf_url: v.string(),
    receipt_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Date the FEC received the electronic or paper record'),
    ),
    report_form: v.string(),
    report_type: v.nullable(v.string()),
    report_type_full: v.nullable(v.string()),
    report_year: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type CommitteeReportsIEOnly = v.InferOutput<typeof CommitteeReportsIEOnlySchema>

export const CommitteeReportsIEOnlyPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CommitteeReportsIEOnlySchema) }),
)

export type CommitteeReportsIEOnlyPage = v.InferOutput<typeof CommitteeReportsIEOnlyPageSchema>

export const CommitteeReportsPacPartySchema = v.partial(
  v.object({
    all_loans_received_period: v.nullable(v.number()),
    all_loans_received_ytd: v.nullable(v.number()),
    allocated_federal_election_levin_share_period: v.nullable(v.number()),
    amendment_chain: v.pipe(
      v.nullable(v.array(v.number())),
      v.description(
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
      ),
    ),
    amendment_indicator: v.nullable(v.string()),
    amendment_indicator_full: v.nullable(v.string()),
    beginning_image_number: v.string(),
    calendar_ytd: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    cash_on_hand_beginning_calendar_ytd: v.nullable(v.number()),
    cash_on_hand_beginning_period: v.pipe(
      v.nullable(v.number()),
      v.description('Balance for the committee at the start of the two-year period'),
    ),
    cash_on_hand_close_ytd: v.nullable(v.number()),
    cash_on_hand_end_period: v.pipe(
      v.nullable(v.number()),
      v.description('Ending cash balance on the most recent filing'),
    ),
    committee_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
    committee_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
    committee_type: v.string(),
    coordinated_expenditures_by_party_committee_period: v.nullable(v.number()),
    coordinated_expenditures_by_party_committee_ytd: v.nullable(v.number()),
    coverage_end_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Ending date of the reporting period'),
    ),
    coverage_start_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Beginning date of the reporting period'),
    ),
    csv_url: v.string(),
    cycle: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
      ),
    ),
    debts_owed_by_committee: v.pipe(
      v.nullable(v.number()),
      v.description('Debts owed by the committee'),
    ),
    debts_owed_to_committee: v.pipe(
      v.nullable(v.number()),
      v.description('Debts owed to the committee'),
    ),
    document_description: v.string(),
    end_image_number: v.string(),
    fec_file_id: v.string(),
    fec_url: v.string(),
    fed_candidate_committee_contribution_refunds_ytd: v.nullable(v.number()),
    fed_candidate_committee_contributions_period: v.nullable(v.number()),
    fed_candidate_committee_contributions_ytd: v.nullable(v.number()),
    fed_candidate_contribution_refunds_period: v.nullable(v.number()),
    file_number: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    html_url: v.pipe(v.nullable(v.string()), v.description('\nHTML link to the filing.\n')),
    independent_expenditures_period: v.nullable(v.number()),
    independent_expenditures_ytd: v.nullable(v.number()),
    individual_itemized_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
      ),
    ),
    individual_itemized_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
      ),
    ),
    individual_unitemized_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
      ),
    ),
    individual_unitemized_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
      ),
    ),
    is_amended: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
      ),
    ),
    loan_repayments_made_period: v.nullable(v.number()),
    loan_repayments_made_ytd: v.nullable(v.number()),
    loan_repayments_received_period: v.nullable(v.number()),
    loan_repayments_received_ytd: v.nullable(v.number()),
    loans_made_period: v.nullable(v.number()),
    loans_made_ytd: v.nullable(v.number()),
    means_filed: v.pipe(
      v.nullable(v.string()),
      v.description('The method used to file with the FEC, either electronic or on paper.'),
    ),
    most_recent: v.pipe(
      v.nullable(v.boolean()),
      v.description('\nReport is either new or is the most-recently filed amendment\n'),
    ),
    most_recent_file_number: v.nullable(v.number()),
    net_contributions_period: v.nullable(v.number()),
    net_contributions_ytd: v.nullable(v.number()),
    net_operating_expenditures_period: v.nullable(v.number()),
    net_operating_expenditures_ytd: v.nullable(v.number()),
    non_allocated_fed_election_activity_period: v.nullable(v.number()),
    non_allocated_fed_election_activity_ytd: v.nullable(v.number()),
    nonfed_share_allocated_disbursements_period: v.nullable(v.number()),
    offsets_to_operating_expenditures_period: v.pipe(
      v.nullable(v.number()),
      v.description('Offsets to operating expenditures total for the reporting period'),
    ),
    offsets_to_operating_expenditures_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Offsets to operating expenditures total for the year to date'),
    ),
    other_disbursements_period: v.pipe(
      v.nullable(v.number()),
      v.description('Other disbursements total for the reporting period'),
    ),
    other_disbursements_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Other disbursements total for the year to date'),
    ),
    other_fed_operating_expenditures_period: v.nullable(v.number()),
    other_fed_operating_expenditures_ytd: v.nullable(v.number()),
    other_fed_receipts_period: v.nullable(v.number()),
    other_fed_receipts_ytd: v.nullable(v.number()),
    other_political_committee_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Other committees contributions total for the reporting period'),
    ),
    other_political_committee_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Other committees contributions total for the year to date'),
    ),
    pdf_url: v.string(),
    political_party_committee_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Party committees contributions total for the reporting period'),
    ),
    political_party_committee_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Party committees contributions total for the year to date'),
    ),
    previous_file_number: v.nullable(v.number()),
    receipt_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Date the FEC received the electronic or paper record'),
    ),
    refunded_individual_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Individual refunds total for the reporting period'),
    ),
    refunded_individual_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Individual refunds total for the year to date'),
    ),
    refunded_other_political_committee_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Other committee refunds total for the reporting period'),
    ),
    refunded_other_political_committee_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Other committee refunds total for the year to date'),
    ),
    refunded_political_party_committee_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Political party refunds total for the reporting period'),
    ),
    refunded_political_party_committee_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Political party refunds total for the year to date'),
    ),
    report_form: v.string(),
    report_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      ),
    ),
    report_type_full: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      ),
    ),
    report_year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      ),
    ),
    shared_fed_activity_nonfed_ytd: v.nullable(v.number()),
    shared_fed_activity_period: v.nullable(v.number()),
    shared_fed_activity_ytd: v.nullable(v.number()),
    shared_fed_operating_expenditures_period: v.nullable(v.number()),
    shared_fed_operating_expenditures_ytd: v.nullable(v.number()),
    shared_nonfed_operating_expenditures_period: v.nullable(v.number()),
    shared_nonfed_operating_expenditures_ytd: v.nullable(v.number()),
    subtotal_summary_page_period: v.nullable(v.number()),
    subtotal_summary_ytd: v.nullable(v.number()),
    total_contribution_refunds_period: v.pipe(
      v.nullable(v.number()),
      v.description('Total contribution refunds total for the reporting period'),
    ),
    total_contribution_refunds_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Total contribution refunds total for the year to date'),
    ),
    total_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Contribution total for the reporting period'),
    ),
    total_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Contribution total for the year to date'),
    ),
    total_disbursements_period: v.pipe(
      v.nullable(v.number()),
      v.description('Disbursements total for the reporting period'),
    ),
    total_disbursements_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Disbursements total for the year to date'),
    ),
    total_fed_disbursements_period: v.nullable(v.number()),
    total_fed_disbursements_ytd: v.nullable(v.number()),
    total_fed_election_activity_period: v.nullable(v.number()),
    total_fed_election_activity_ytd: v.nullable(v.number()),
    total_fed_operating_expenditures_period: v.nullable(v.number()),
    total_fed_operating_expenditures_ytd: v.nullable(v.number()),
    total_fed_receipts_period: v.nullable(v.number()),
    total_fed_receipts_ytd: v.nullable(v.number()),
    total_individual_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Individual contributions total for the reporting period'),
    ),
    total_individual_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Individual contributions total for the year to date'),
    ),
    total_nonfed_transfers_period: v.nullable(v.number()),
    total_nonfed_transfers_ytd: v.nullable(v.number()),
    total_operating_expenditures_period: v.nullable(v.number()),
    total_operating_expenditures_ytd: v.nullable(v.number()),
    total_receipts_period: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
      ),
    ),
    total_receipts_ytd: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
      ),
    ),
    transfers_from_affiliated_party_period: v.nullable(v.number()),
    transfers_from_affiliated_party_ytd: v.nullable(v.number()),
    transfers_from_nonfed_account_period: v.nullable(v.number()),
    transfers_from_nonfed_account_ytd: v.nullable(v.number()),
    transfers_from_nonfed_levin_period: v.nullable(v.number()),
    transfers_from_nonfed_levin_ytd: v.nullable(v.number()),
    transfers_to_affiliated_committee_period: v.nullable(v.number()),
    transfers_to_affilitated_committees_ytd: v.nullable(v.number()),
  }),
)

export type CommitteeReportsPacParty = v.InferOutput<typeof CommitteeReportsPacPartySchema>

export const CommitteeReportsPacPartyPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CommitteeReportsPacPartySchema) }),
)

export type CommitteeReportsPacPartyPage = v.InferOutput<typeof CommitteeReportsPacPartyPageSchema>

export const CommitteeReportsPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CommitteeReportsSchema) }),
)

export type CommitteeReportsPage = v.InferOutput<typeof CommitteeReportsPageSchema>

export const CommitteeReportsPresidentialSchema = v.partial(
  v.object({
    amendment_chain: v.pipe(
      v.nullable(v.array(v.number())),
      v.description(
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
      ),
    ),
    amendment_indicator: v.nullable(v.string()),
    amendment_indicator_full: v.nullable(v.string()),
    beginning_image_number: v.string(),
    candidate_contribution_period: v.nullable(v.number()),
    candidate_contribution_ytd: v.nullable(v.number()),
    cash_on_hand_beginning_period: v.pipe(
      v.nullable(v.number()),
      v.description('Balance for the committee at the start of the two-year period'),
    ),
    cash_on_hand_end_period: v.pipe(
      v.nullable(v.number()),
      v.description('Ending cash balance on the most recent filing'),
    ),
    committee_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
    committee_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
    committee_type: v.string(),
    coverage_end_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Ending date of the reporting period'),
    ),
    coverage_start_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Beginning date of the reporting period'),
    ),
    csv_url: v.string(),
    cycle: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
      ),
    ),
    debts_owed_by_committee: v.pipe(
      v.nullable(v.number()),
      v.description('Debts owed by the committee'),
    ),
    debts_owed_to_committee: v.pipe(
      v.nullable(v.number()),
      v.description('Debts owed to the committee'),
    ),
    document_description: v.string(),
    end_image_number: v.string(),
    exempt_legal_accounting_disbursement_period: v.nullable(v.number()),
    exempt_legal_accounting_disbursement_ytd: v.nullable(v.number()),
    expenditure_subject_to_limits: v.nullable(v.number()),
    fec_file_id: v.string(),
    fec_url: v.string(),
    federal_funds_period: v.nullable(v.number()),
    federal_funds_ytd: v.nullable(v.number()),
    file_number: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    fundraising_disbursements_period: v.nullable(v.number()),
    fundraising_disbursements_ytd: v.nullable(v.number()),
    html_url: v.pipe(v.nullable(v.string()), v.description('\nHTML link to the filing.\n')),
    individual_itemized_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
      ),
    ),
    individual_itemized_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
      ),
    ),
    individual_unitemized_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
      ),
    ),
    individual_unitemized_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
      ),
    ),
    is_amended: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
      ),
    ),
    items_on_hand_liquidated: v.nullable(v.number()),
    loans_received_from_candidate_period: v.nullable(v.number()),
    loans_received_from_candidate_ytd: v.nullable(v.number()),
    means_filed: v.pipe(
      v.nullable(v.string()),
      v.description('The method used to file with the FEC, either electronic or on paper.'),
    ),
    most_recent: v.pipe(
      v.nullable(v.boolean()),
      v.description('\nReport is either new or is the most-recently filed amendment\n'),
    ),
    most_recent_file_number: v.nullable(v.number()),
    net_contributions_cycle_to_date: v.nullable(v.number()),
    net_operating_expenditures_cycle_to_date: v.nullable(v.number()),
    offsets_to_fundraising_expenditures_period: v.nullable(v.number()),
    offsets_to_fundraising_expenditures_ytd: v.nullable(v.number()),
    offsets_to_legal_accounting_period: v.nullable(v.number()),
    offsets_to_legal_accounting_ytd: v.nullable(v.number()),
    offsets_to_operating_expenditures_period: v.pipe(
      v.nullable(v.number()),
      v.description('Offsets to operating expenditures total for the reporting period'),
    ),
    offsets_to_operating_expenditures_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Offsets to operating expenditures total for the year to date'),
    ),
    operating_expenditures_period: v.nullable(v.number()),
    operating_expenditures_ytd: v.nullable(v.number()),
    other_disbursements_period: v.pipe(
      v.nullable(v.number()),
      v.description('Other disbursements total for the reporting period'),
    ),
    other_disbursements_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Other disbursements total for the year to date'),
    ),
    other_loans_received_period: v.nullable(v.number()),
    other_loans_received_ytd: v.nullable(v.number()),
    other_political_committee_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Other committees contributions total for the reporting period'),
    ),
    other_political_committee_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Other committees contributions total for the year to date'),
    ),
    other_receipts_period: v.nullable(v.number()),
    other_receipts_ytd: v.nullable(v.number()),
    pdf_url: v.string(),
    political_party_committee_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Party committees contributions total for the reporting period'),
    ),
    political_party_committee_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Party committees contributions total for the year to date'),
    ),
    previous_file_number: v.nullable(v.number()),
    receipt_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Date the FEC received the electronic or paper record'),
    ),
    refunded_individual_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Individual refunds total for the reporting period'),
    ),
    refunded_individual_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Individual refunds total for the year to date'),
    ),
    refunded_other_political_committee_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Other committee refunds total for the reporting period'),
    ),
    refunded_other_political_committee_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Other committee refunds total for the year to date'),
    ),
    refunded_political_party_committee_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Political party refunds total for the reporting period'),
    ),
    refunded_political_party_committee_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Political party refunds total for the year to date'),
    ),
    repayments_loans_made_by_candidate_period: v.nullable(v.number()),
    repayments_loans_made_candidate_ytd: v.nullable(v.number()),
    repayments_other_loans_period: v.nullable(v.number()),
    repayments_other_loans_ytd: v.nullable(v.number()),
    report_form: v.string(),
    report_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      ),
    ),
    report_type_full: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      ),
    ),
    report_year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      ),
    ),
    subtotal_summary_period: v.nullable(v.number()),
    total_contribution_refunds_period: v.pipe(
      v.nullable(v.number()),
      v.description('Total contribution refunds total for the reporting period'),
    ),
    total_contribution_refunds_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Total contribution refunds total for the year to date'),
    ),
    total_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Contribution total for the reporting period'),
    ),
    total_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Contribution total for the year to date'),
    ),
    total_disbursements_period: v.pipe(
      v.nullable(v.number()),
      v.description('Disbursements total for the reporting period'),
    ),
    total_disbursements_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Disbursements total for the year to date'),
    ),
    total_individual_contributions_period: v.pipe(
      v.nullable(v.number()),
      v.description('Individual contributions total for the reporting period'),
    ),
    total_individual_contributions_ytd: v.pipe(
      v.nullable(v.number()),
      v.description('Individual contributions total for the year to date'),
    ),
    total_loan_repayments_made_period: v.nullable(v.number()),
    total_loan_repayments_made_ytd: v.nullable(v.number()),
    total_loans_received_period: v.nullable(v.number()),
    total_loans_received_ytd: v.nullable(v.number()),
    total_offsets_to_operating_expenditures_period: v.nullable(v.number()),
    total_offsets_to_operating_expenditures_ytd: v.nullable(v.number()),
    total_period: v.nullable(v.number()),
    total_receipts_period: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
      ),
    ),
    total_receipts_ytd: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
      ),
    ),
    total_ytd: v.nullable(v.number()),
    transfers_from_affiliated_committee_period: v.nullable(v.number()),
    transfers_from_affiliated_committee_ytd: v.nullable(v.number()),
    transfers_to_other_authorized_committee_period: v.nullable(v.number()),
    transfers_to_other_authorized_committee_ytd: v.nullable(v.number()),
  }),
)

export type CommitteeReportsPresidential = v.InferOutput<typeof CommitteeReportsPresidentialSchema>

export const CommitteeReportsPresidentialPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CommitteeReportsPresidentialSchema) }),
)

export type CommitteeReportsPresidentialPage = v.InferOutput<
  typeof CommitteeReportsPresidentialPageSchema
>

export const CommitteeSearchSchema = v.partial(
  v.object({ id: v.string(), is_active: v.boolean(), name: v.string() }),
)

export type CommitteeSearch = v.InferOutput<typeof CommitteeSearchSchema>

export const CommitteeSearchListSchema = v.partial(
  v.object({ results: v.array(CommitteeSearchSchema) }),
)

export type CommitteeSearchList = v.InferOutput<typeof CommitteeSearchListSchema>

export const CommitteeTotalsSchema = v.object({
  all_loans_received: v.optional(v.nullable(v.number())),
  all_other_loans: v.optional(v.nullable(v.number())),
  allocated_federal_election_levin_share: v.optional(v.nullable(v.number())),
  candidate_contribution: v.optional(v.nullable(v.number())),
  cash_on_hand_beginning_period: v.optional(v.nullable(v.number())),
  committee_designation: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  committee_designation_full: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  committee_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
  ),
  committee_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
  ),
  committee_state: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description("\nState of the committee's address as filed on the Form 1\n"),
    ),
  ),
  committee_type: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  committee_type_full: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  contribution_refunds: v.optional(v.nullable(v.number())),
  contributions: v.optional(v.pipe(v.nullable(v.number()), v.description('Contribution'))),
  contributions_ie_and_party_expenditures_made_percent: v.optional(v.number()),
  convention_exp: v.optional(v.nullable(v.number())),
  coordinated_expenditures_by_party_committee: v.optional(v.nullable(v.number())),
  coverage_end_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  coverage_start_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    ),
  ),
  disbursements: v.optional(v.pipe(v.nullable(v.number()), v.description('Disbursements'))),
  exempt_legal_accounting_disbursement: v.optional(v.nullable(v.number())),
  exp_prior_years_subject_limits: v.optional(v.nullable(v.number())),
  exp_subject_limits: v.optional(v.nullable(v.number())),
  fed_candidate_committee_contributions: v.optional(v.nullable(v.number())),
  fed_candidate_contribution_refunds: v.optional(v.nullable(v.number())),
  fed_disbursements: v.optional(v.nullable(v.number())),
  fed_election_activity: v.optional(v.nullable(v.number())),
  fed_operating_expenditures: v.optional(v.nullable(v.number())),
  fed_receipts: v.optional(v.nullable(v.number())),
  federal_funds: v.optional(v.nullable(v.number())),
  filing_frequency: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      ),
    ),
  ),
  filing_frequency_full: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      ),
    ),
  ),
  first_f1_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's first Form 1"),
    ),
  ),
  first_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      ),
    ),
  ),
  fundraising_disbursements: v.optional(v.nullable(v.number())),
  independent_expenditures: v.optional(v.nullable(v.number())),
  individual_contributions: v.optional(v.nullable(v.number())),
  individual_contributions_percent: v.optional(v.number()),
  individual_itemized_contributions: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
      ),
    ),
  ),
  individual_unitemized_contributions: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
      ),
    ),
  ),
  itemized_convention_exp: v.optional(v.nullable(v.number())),
  itemized_other_disb: v.optional(v.nullable(v.number())),
  itemized_other_income: v.optional(v.nullable(v.number())),
  itemized_other_refunds: v.optional(v.nullable(v.number())),
  itemized_refunds_relating_convention_exp: v.optional(v.nullable(v.number())),
  last_beginning_image_number: v.optional(v.string()),
  last_cash_on_hand_end_period: v.optional(v.number()),
  last_debts_owed_by_committee: v.optional(v.nullable(v.number())),
  last_debts_owed_to_committee: v.optional(v.nullable(v.number())),
  last_report_type_full: v.optional(v.nullable(v.string())),
  last_report_year: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  loan_repayments: v.optional(v.nullable(v.number())),
  loan_repayments_candidate_loans: v.optional(v.nullable(v.number())),
  loan_repayments_made: v.optional(v.nullable(v.number())),
  loan_repayments_other_loans: v.optional(v.nullable(v.number())),
  loan_repayments_received: v.optional(v.nullable(v.number())),
  loans: v.optional(v.nullable(v.number())),
  loans_and_loan_repayments_made: v.optional(v.nullable(v.number())),
  loans_and_loan_repayments_received: v.optional(v.nullable(v.number())),
  loans_made: v.optional(v.nullable(v.number())),
  loans_made_by_candidate: v.optional(v.nullable(v.number())),
  loans_received: v.optional(v.nullable(v.number())),
  loans_received_from_candidate: v.optional(v.nullable(v.number())),
  net_contributions: v.optional(v.nullable(v.number())),
  net_operating_expenditures: v.optional(v.nullable(v.number())),
  non_allocated_fed_election_activity: v.optional(v.nullable(v.number())),
  offsets_to_fundraising_expenditures: v.optional(v.nullable(v.number())),
  offsets_to_legal_accounting: v.optional(v.nullable(v.number())),
  offsets_to_operating_expenditures: v.optional(v.nullable(v.number())),
  operating_expenditures: v.optional(v.nullable(v.number())),
  operating_expenditures_percent: v.optional(v.number()),
  organization_type: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  organization_type_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  other_disbursements: v.optional(v.nullable(v.number())),
  other_fed_operating_expenditures: v.optional(v.nullable(v.number())),
  other_fed_receipts: v.optional(v.nullable(v.number())),
  other_loans_received: v.optional(v.nullable(v.number())),
  other_political_committee_contributions: v.optional(v.nullable(v.number())),
  other_receipts: v.optional(v.nullable(v.number())),
  other_refunds: v.optional(v.nullable(v.number())),
  party_and_other_committee_contributions_percent: v.optional(v.number()),
  party_full: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Party affiliated with a candidate or committee')),
  ),
  pdf_url: v.optional(v.string()),
  political_party_committee_contributions: v.optional(v.nullable(v.number())),
  receipts: v.optional(v.nullable(v.number())),
  refunded_individual_contributions: v.optional(v.nullable(v.number())),
  refunded_other_political_committee_contributions: v.optional(v.nullable(v.number())),
  refunded_political_party_committee_contributions: v.optional(v.nullable(v.number())),
  refunds_relating_convention_exp: v.optional(v.nullable(v.number())),
  repayments_loans_made_by_candidate: v.optional(v.nullable(v.number())),
  repayments_other_loans: v.optional(v.nullable(v.number())),
  report_form: v.optional(v.string()),
  shared_fed_activity: v.optional(v.nullable(v.number())),
  shared_fed_activity_nonfed: v.optional(v.nullable(v.number())),
  shared_fed_operating_expenditures: v.optional(v.nullable(v.number())),
  shared_nonfed_operating_expenditures: v.optional(v.nullable(v.number())),
  total_exp_subject_limits: v.optional(v.nullable(v.number())),
  total_independent_contributions: v.optional(v.nullable(v.number())),
  total_independent_expenditures: v.optional(v.nullable(v.number())),
  total_offsets_to_operating_expenditures: v.optional(v.nullable(v.number())),
  total_transfers: v.optional(v.nullable(v.number())),
  transaction_coverage_date: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  transfers_from_affiliated_committee: v.optional(v.nullable(v.number())),
  transfers_from_affiliated_party: v.optional(v.nullable(v.number())),
  transfers_from_nonfed_account: v.optional(v.nullable(v.number())),
  transfers_from_nonfed_levin: v.optional(v.nullable(v.number())),
  transfers_from_other_authorized_committee: v.optional(v.nullable(v.number())),
  transfers_to_affiliated_committee: v.optional(v.nullable(v.number())),
  transfers_to_other_authorized_committee: v.optional(v.nullable(v.number())),
  treasurer_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      ),
    ),
  ),
  unitemized_convention_exp: v.optional(v.nullable(v.number())),
  unitemized_other_disb: v.optional(v.nullable(v.number())),
  unitemized_other_income: v.optional(v.nullable(v.number())),
  unitemized_other_refunds: v.optional(v.nullable(v.number())),
  unitemized_refunds_relating_convention_exp: v.optional(v.nullable(v.number())),
})

export type CommitteeTotals = v.InferOutput<typeof CommitteeTotalsSchema>

export const CommitteeTotalsHouseSenateSchema = v.object({
  all_other_loans: v.optional(v.nullable(v.number())),
  candidate_contribution: v.optional(v.nullable(v.number())),
  cash_on_hand_beginning_period: v.optional(v.nullable(v.number())),
  committee_designation: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  committee_designation_full: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  committee_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
  ),
  committee_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
  ),
  committee_state: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description("\nState of the committee's address as filed on the Form 1\n"),
    ),
  ),
  committee_type: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  committee_type_full: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  contribution_refunds: v.optional(v.nullable(v.number())),
  contributions: v.optional(v.pipe(v.nullable(v.number()), v.description('Contribution'))),
  contributions_ie_and_party_expenditures_made_percent: v.optional(v.number()),
  coverage_end_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  coverage_start_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    ),
  ),
  disbursements: v.optional(v.pipe(v.nullable(v.number()), v.description('Disbursements'))),
  filing_frequency: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      ),
    ),
  ),
  filing_frequency_full: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      ),
    ),
  ),
  first_f1_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's first Form 1"),
    ),
  ),
  first_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      ),
    ),
  ),
  individual_contributions: v.optional(v.nullable(v.number())),
  individual_contributions_percent: v.optional(v.number()),
  individual_itemized_contributions: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
      ),
    ),
  ),
  individual_unitemized_contributions: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
      ),
    ),
  ),
  last_beginning_image_number: v.optional(v.string()),
  last_cash_on_hand_end_period: v.optional(v.number()),
  last_debts_owed_by_committee: v.optional(v.nullable(v.number())),
  last_debts_owed_to_committee: v.optional(v.nullable(v.number())),
  last_report_type_full: v.optional(v.nullable(v.string())),
  last_report_year: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  loan_repayments: v.optional(v.nullable(v.number())),
  loan_repayments_candidate_loans: v.optional(v.nullable(v.number())),
  loan_repayments_other_loans: v.optional(v.nullable(v.number())),
  loans: v.optional(v.nullable(v.number())),
  loans_made_by_candidate: v.optional(v.nullable(v.number())),
  net_contributions: v.optional(v.nullable(v.number())),
  net_operating_expenditures: v.optional(v.nullable(v.number())),
  offsets_to_operating_expenditures: v.optional(v.nullable(v.number())),
  operating_expenditures: v.optional(v.nullable(v.number())),
  operating_expenditures_percent: v.optional(v.number()),
  organization_type: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  organization_type_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  other_disbursements: v.optional(v.nullable(v.number())),
  other_political_committee_contributions: v.optional(v.nullable(v.number())),
  other_receipts: v.optional(v.nullable(v.number())),
  party_and_other_committee_contributions_percent: v.optional(v.number()),
  party_full: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Party affiliated with a candidate or committee')),
  ),
  pdf_url: v.optional(v.string()),
  political_party_committee_contributions: v.optional(v.nullable(v.number())),
  receipts: v.optional(v.nullable(v.number())),
  refunded_individual_contributions: v.optional(v.nullable(v.number())),
  refunded_other_political_committee_contributions: v.optional(v.nullable(v.number())),
  refunded_political_party_committee_contributions: v.optional(v.nullable(v.number())),
  report_form: v.optional(v.string()),
  transaction_coverage_date: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  transfers_from_other_authorized_committee: v.optional(v.nullable(v.number())),
  transfers_to_other_authorized_committee: v.optional(v.nullable(v.number())),
  treasurer_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      ),
    ),
  ),
})

export type CommitteeTotalsHouseSenate = v.InferOutput<typeof CommitteeTotalsHouseSenateSchema>

export const CommitteeTotalsHouseSenatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CommitteeTotalsHouseSenateSchema) }),
)

export type CommitteeTotalsHouseSenatePage = v.InferOutput<
  typeof CommitteeTotalsHouseSenatePageSchema
>

export const CommitteeTotalsIEOnlySchema = v.partial(
  v.object({
    committee_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
    committee_state: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description("\nState of the committee's address as filed on the Form 1\n"),
    ),
    contributions_ie_and_party_expenditures_made_percent: v.number(),
    coverage_end_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Ending date of the reporting period'),
    ),
    coverage_start_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Beginning date of the reporting period'),
    ),
    cycle: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
      ),
    ),
    filing_frequency: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      ),
    ),
    filing_frequency_full: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      ),
    ),
    first_file_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      ),
    ),
    individual_contributions_percent: v.number(),
    last_beginning_image_number: v.string(),
    last_cash_on_hand_end_period: v.number(),
    operating_expenditures_percent: v.number(),
    party_and_other_committee_contributions_percent: v.number(),
    pdf_url: v.string(),
    report_form: v.string(),
    total_independent_contributions: v.nullable(v.number()),
    total_independent_expenditures: v.nullable(v.number()),
    transaction_coverage_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  }),
)

export type CommitteeTotalsIEOnly = v.InferOutput<typeof CommitteeTotalsIEOnlySchema>

export const CommitteeTotalsIEOnlyPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CommitteeTotalsIEOnlySchema) }),
)

export type CommitteeTotalsIEOnlyPage = v.InferOutput<typeof CommitteeTotalsIEOnlyPageSchema>

export const CommitteeTotalsPacPartySchema = v.object({
  all_loans_received: v.optional(v.nullable(v.number())),
  allocated_federal_election_levin_share: v.optional(v.nullable(v.number())),
  cash_on_hand_beginning_period: v.optional(v.nullable(v.number())),
  committee_designation: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  committee_designation_full: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  committee_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
  ),
  committee_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
  ),
  committee_state: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description("\nState of the committee's address as filed on the Form 1\n"),
    ),
  ),
  committee_type: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  committee_type_full: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  contribution_refunds: v.optional(v.nullable(v.number())),
  contributions: v.optional(v.pipe(v.nullable(v.number()), v.description('Contribution'))),
  contributions_ie_and_party_expenditures_made_percent: v.optional(v.number()),
  convention_exp: v.optional(v.nullable(v.number())),
  coordinated_expenditures_by_party_committee: v.optional(v.nullable(v.number())),
  coverage_end_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  coverage_start_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    ),
  ),
  disbursements: v.optional(v.pipe(v.nullable(v.number()), v.description('Disbursements'))),
  exp_prior_years_subject_limits: v.optional(v.nullable(v.number())),
  exp_subject_limits: v.optional(v.nullable(v.number())),
  fed_candidate_committee_contributions: v.optional(v.nullable(v.number())),
  fed_candidate_contribution_refunds: v.optional(v.nullable(v.number())),
  fed_disbursements: v.optional(v.nullable(v.number())),
  fed_election_activity: v.optional(v.nullable(v.number())),
  fed_operating_expenditures: v.optional(v.nullable(v.number())),
  fed_receipts: v.optional(v.nullable(v.number())),
  federal_funds: v.optional(v.nullable(v.number())),
  filing_frequency: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      ),
    ),
  ),
  filing_frequency_full: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      ),
    ),
  ),
  first_f1_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's first Form 1"),
    ),
  ),
  first_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      ),
    ),
  ),
  independent_expenditures: v.optional(v.nullable(v.number())),
  individual_contributions: v.optional(v.nullable(v.number())),
  individual_contributions_percent: v.optional(v.number()),
  individual_itemized_contributions: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
      ),
    ),
  ),
  individual_unitemized_contributions: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
      ),
    ),
  ),
  itemized_convention_exp: v.optional(v.nullable(v.number())),
  itemized_other_disb: v.optional(v.nullable(v.number())),
  itemized_other_income: v.optional(v.nullable(v.number())),
  itemized_other_refunds: v.optional(v.nullable(v.number())),
  itemized_refunds_relating_convention_exp: v.optional(v.nullable(v.number())),
  last_beginning_image_number: v.optional(v.string()),
  last_cash_on_hand_end_period: v.optional(v.number()),
  last_debts_owed_by_committee: v.optional(v.nullable(v.number())),
  last_debts_owed_to_committee: v.optional(v.nullable(v.number())),
  last_report_type_full: v.optional(v.nullable(v.string())),
  last_report_year: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  loan_repayments_made: v.optional(v.nullable(v.number())),
  loan_repayments_received: v.optional(v.nullable(v.number())),
  loans_and_loan_repayments_made: v.optional(v.nullable(v.number())),
  loans_and_loan_repayments_received: v.optional(v.nullable(v.number())),
  loans_made: v.optional(v.nullable(v.number())),
  net_contributions: v.optional(v.nullable(v.number())),
  net_operating_expenditures: v.optional(v.nullable(v.number())),
  non_allocated_fed_election_activity: v.optional(v.nullable(v.number())),
  offsets_to_operating_expenditures: v.optional(v.nullable(v.number())),
  operating_expenditures: v.optional(v.nullable(v.number())),
  operating_expenditures_percent: v.optional(v.number()),
  organization_type: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  organization_type_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  other_disbursements: v.optional(v.nullable(v.number())),
  other_fed_operating_expenditures: v.optional(v.nullable(v.number())),
  other_fed_receipts: v.optional(v.nullable(v.number())),
  other_political_committee_contributions: v.optional(v.nullable(v.number())),
  other_refunds: v.optional(v.nullable(v.number())),
  party_and_other_committee_contributions_percent: v.optional(v.number()),
  party_full: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Party affiliated with a candidate or committee')),
  ),
  pdf_url: v.optional(v.string()),
  political_party_committee_contributions: v.optional(v.nullable(v.number())),
  receipts: v.optional(v.nullable(v.number())),
  refunded_individual_contributions: v.optional(v.nullable(v.number())),
  refunded_other_political_committee_contributions: v.optional(v.nullable(v.number())),
  refunded_political_party_committee_contributions: v.optional(v.nullable(v.number())),
  refunds_relating_convention_exp: v.optional(v.nullable(v.number())),
  report_form: v.optional(v.string()),
  shared_fed_activity: v.optional(v.nullable(v.number())),
  shared_fed_activity_nonfed: v.optional(v.nullable(v.number())),
  shared_fed_operating_expenditures: v.optional(v.nullable(v.number())),
  shared_nonfed_operating_expenditures: v.optional(v.nullable(v.number())),
  sponsor_candidate_ids: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
      ),
    ),
  ),
  sponsor_candidate_list: v.optional(
    v.array(
      v.partial(
        v.object({
          sponsor_candidate_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
            ),
          ),
          sponsor_candidate_name: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.description('Name of candidate running for office'),
          ),
        }),
      ),
    ),
  ),
  total_exp_subject_limits: v.optional(v.nullable(v.number())),
  total_transfers: v.optional(v.nullable(v.number())),
  transaction_coverage_date: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  transfers_from_affiliated_party: v.optional(v.nullable(v.number())),
  transfers_from_nonfed_account: v.optional(v.nullable(v.number())),
  transfers_from_nonfed_levin: v.optional(v.nullable(v.number())),
  transfers_to_affiliated_committee: v.optional(v.nullable(v.number())),
  treasurer_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      ),
    ),
  ),
  unitemized_convention_exp: v.optional(v.nullable(v.number())),
  unitemized_other_disb: v.optional(v.nullable(v.number())),
  unitemized_other_income: v.optional(v.nullable(v.number())),
  unitemized_other_refunds: v.optional(v.nullable(v.number())),
  unitemized_refunds_relating_convention_exp: v.optional(v.nullable(v.number())),
})

export type CommitteeTotalsPacParty = v.InferOutput<typeof CommitteeTotalsPacPartySchema>

export const CommitteeTotalsPacPartyPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CommitteeTotalsPacPartySchema) }),
)

export type CommitteeTotalsPacPartyPage = v.InferOutput<typeof CommitteeTotalsPacPartyPageSchema>

export const CommitteeTotalsPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CommitteeTotalsSchema) }),
)

export type CommitteeTotalsPage = v.InferOutput<typeof CommitteeTotalsPageSchema>

export const CommitteeTotalsPerCycleSchema = v.object({
  candidate_contribution: v.optional(v.nullable(v.number())),
  cash_on_hand_beginning_period: v.optional(v.nullable(v.number())),
  committee_designation: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  committee_designation_full: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  committee_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
  ),
  committee_name: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
  ),
  committee_state: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description("\nState of the committee's address as filed on the Form 1\n"),
    ),
  ),
  committee_type: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  committee_type_full: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  contribution_refunds: v.optional(v.nullable(v.number())),
  contributions: v.optional(v.pipe(v.nullable(v.number()), v.description('Contribution'))),
  contributions_ie_and_party_expenditures_made_percent: v.optional(v.number()),
  coverage_end_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  coverage_start_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
    ),
  ),
  disbursements: v.optional(v.pipe(v.nullable(v.number()), v.description('Disbursements'))),
  exempt_legal_accounting_disbursement: v.optional(v.nullable(v.number())),
  federal_funds: v.optional(v.nullable(v.number())),
  filing_frequency: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      ),
    ),
  ),
  filing_frequency_full: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      ),
    ),
  ),
  first_f1_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's first Form 1"),
    ),
  ),
  first_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      ),
    ),
  ),
  fundraising_disbursements: v.optional(v.nullable(v.number())),
  individual_contributions: v.optional(v.nullable(v.number())),
  individual_contributions_percent: v.optional(v.number()),
  individual_itemized_contributions: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
      ),
    ),
  ),
  individual_unitemized_contributions: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description(
        'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
      ),
    ),
  ),
  last_beginning_image_number: v.optional(v.string()),
  last_cash_on_hand_end_period: v.optional(v.number()),
  last_debts_owed_by_committee: v.optional(v.nullable(v.number())),
  last_debts_owed_to_committee: v.optional(v.nullable(v.number())),
  last_report_type_full: v.optional(v.nullable(v.string())),
  last_report_year: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  loan_repayments_made: v.optional(v.nullable(v.number())),
  loans_received: v.optional(v.nullable(v.number())),
  loans_received_from_candidate: v.optional(v.nullable(v.number())),
  net_contributions: v.optional(v.nullable(v.number())),
  net_operating_expenditures: v.optional(v.nullable(v.number())),
  offsets_to_fundraising_expenditures: v.optional(v.nullable(v.number())),
  offsets_to_legal_accounting: v.optional(v.nullable(v.number())),
  offsets_to_operating_expenditures: v.optional(v.nullable(v.number())),
  operating_expenditures: v.optional(v.nullable(v.number())),
  operating_expenditures_percent: v.optional(v.number()),
  organization_type: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  organization_type_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  other_disbursements: v.optional(v.nullable(v.number())),
  other_loans_received: v.optional(v.nullable(v.number())),
  other_political_committee_contributions: v.optional(v.nullable(v.number())),
  other_receipts: v.optional(v.nullable(v.number())),
  party_and_other_committee_contributions_percent: v.optional(v.number()),
  party_full: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Party affiliated with a candidate or committee')),
  ),
  pdf_url: v.optional(v.string()),
  political_party_committee_contributions: v.optional(v.nullable(v.number())),
  receipts: v.optional(v.nullable(v.number())),
  refunded_individual_contributions: v.optional(v.nullable(v.number())),
  refunded_other_political_committee_contributions: v.optional(v.nullable(v.number())),
  refunded_political_party_committee_contributions: v.optional(v.nullable(v.number())),
  repayments_loans_made_by_candidate: v.optional(v.nullable(v.number())),
  repayments_other_loans: v.optional(v.nullable(v.number())),
  report_form: v.optional(v.string()),
  total_offsets_to_operating_expenditures: v.optional(v.nullable(v.number())),
  transaction_coverage_date: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  transfers_from_affiliated_committee: v.optional(v.nullable(v.number())),
  transfers_to_other_authorized_committee: v.optional(v.nullable(v.number())),
  treasurer_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      ),
    ),
  ),
})

export type CommitteeTotalsPerCycle = v.InferOutput<typeof CommitteeTotalsPerCycleSchema>

export const CommitteeTotalsPerCyclePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CommitteeTotalsPerCycleSchema) }),
)

export type CommitteeTotalsPerCyclePage = v.InferOutput<typeof CommitteeTotalsPerCyclePageSchema>

export const CommunicationCostSchema = v.partial(
  v.object({
    action_code: v.nullable(v.string()),
    action_code_full: v.nullable(v.string()),
    candidate_first_name: v.nullable(v.string()),
    candidate_id: v.nullable(v.string()),
    candidate_last_name: v.nullable(v.string()),
    candidate_middle_name: v.nullable(v.string()),
    candidate_name: v.nullable(v.string()),
    candidate_office: v.nullable(v.string()),
    candidate_office_district: v.nullable(v.string()),
    candidate_office_full: v.nullable(v.string()),
    candidate_office_state: v.nullable(v.string()),
    committee_id: v.nullable(v.string()),
    committee_name: v.nullable(v.string()),
    communication_class: v.nullable(v.string()),
    communication_type: v.nullable(v.string()),
    communication_type_full: v.nullable(v.string()),
    cycle: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    file_number: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    form_type_code: v.nullable(v.string()),
    image_number: v.nullable(v.string()),
    original_sub_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    pdf_url: v.nullable(v.string()),
    primary_general_indicator: v.nullable(v.string()),
    primary_general_indicator_description: v.nullable(v.string()),
    purpose: v.nullable(v.string()),
    report_type: v.nullable(v.string()),
    report_year: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    schedule_type: v.nullable(v.string()),
    schedule_type_full: v.nullable(v.string()),
    state_full: v.nullable(v.string()),
    sub_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    support_oppose_indicator: v.nullable(v.string()),
    tran_id: v.nullable(v.string()),
    transaction_amount: v.nullable(v.number()),
    transaction_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    transaction_type: v.nullable(v.string()),
  }),
)

export type CommunicationCost = v.InferOutput<typeof CommunicationCostSchema>

export const CommunicationCostByCandidateSchema = v.object({
  candidate: v.optional(v.nullable(v.string())),
  candidate_id: v.optional(v.string()),
  candidate_name: v.optional(v.string()),
  committee: v.optional(v.nullable(v.string())),
  committee_id: v.optional(v.string()),
  committee_name: v.optional(v.string()),
  count: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  cycle: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  support_oppose_indicator: v.pipe(
    v.string(),
    v.description(
      'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
    ),
  ),
  total: v.optional(v.number()),
})

export type CommunicationCostByCandidate = v.InferOutput<typeof CommunicationCostByCandidateSchema>

export const CommunicationCostByCandidatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CommunicationCostByCandidateSchema) }),
)

export type CommunicationCostByCandidatePage = v.InferOutput<
  typeof CommunicationCostByCandidatePageSchema
>

export const CommunicationCostPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(CommunicationCostSchema) }),
)

export type CommunicationCostPage = v.InferOutput<typeof CommunicationCostPageSchema>

export const ECTotalsByCandidateSchema = v.partial(
  v.object({
    candidate_id: v.string(),
    cycle: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.number(),
  }),
)

export type ECTotalsByCandidate = v.InferOutput<typeof ECTotalsByCandidateSchema>

export const ECTotalsByCandidatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ECTotalsByCandidateSchema) }),
)

export type ECTotalsByCandidatePage = v.InferOutput<typeof ECTotalsByCandidatePageSchema>

export const EFilingsSchema = v.partial(
  v.object({
    amended_by: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    amendment_chain: v.array(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    amendment_number: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nNumber of times the report has been amended.\n'),
    ),
    amends_file: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nFor amendments, this file_number is the file_number of the previous report that is being amended. Refer to the amended_by for the most recent version of the report.\n',
      ),
    ),
    beginning_image_number: v.string(),
    committee_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
    committee_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
    coverage_end_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Ending date of the reporting period'),
    ),
    coverage_start_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Beginning date of the reporting period'),
    ),
    csv_url: v.string(),
    document_description: v.string(),
    ending_image_number: v.string(),
    fec_file_id: v.string(),
    fec_url: v.string(),
    file_number: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Filing ID number'),
    ),
    filed_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Timestamp of electronic or paper record that FEC received'),
    ),
    form_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
      ),
    ),
    html_url: v.string(),
    is_amended: v.boolean(),
    load_timestamp: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
      ),
    ),
    most_recent: v.boolean(),
    most_recent_filing: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    pdf_url: v.string(),
    receipt_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date the FEC received the electronic or paper record'),
    ),
  }),
)

export type EFilings = v.InferOutput<typeof EFilingsSchema>

export const EFilingsPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(EFilingsSchema) }),
)

export type EFilingsPage = v.InferOutput<typeof EFilingsPageSchema>

export const EfilingsAmendmentsSchema = v.partial(
  v.object({
    amendment_chain: v.pipe(
      v.nullable(v.array(v.number())),
      v.description(
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
      ),
    ),
    depth: v.nullable(v.number()),
    file_number: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Filing ID number'),
    ),
    last: v.nullable(v.number()),
    longest_chain: v.nullable(v.array(v.number())),
    most_recent_filing: v.nullable(v.number()),
    previous_file_number: v.pipe(
      v.nullable(v.number()),
      v.description('\nPrevious filing ID number\n'),
    ),
  }),
)

export type EfilingsAmendments = v.InferOutput<typeof EfilingsAmendmentsSchema>

export const EfilingsAmendmentsPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(EfilingsAmendmentsSchema) }),
)

export type EfilingsAmendmentsPage = v.InferOutput<typeof EfilingsAmendmentsPageSchema>

export const ElectionSchema = v.partial(
  v.object({
    candidate_election_year: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    candidate_id: v.string(),
    candidate_name: v.string(),
    candidate_pcc_id: v.string(),
    candidate_pcc_name: v.string(),
    cash_on_hand_end_period: v.number(),
    committee_ids: v.array(v.string()),
    coverage_end_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    incumbent_challenge_full: v.string(),
    party_full: v.string(),
    total_disbursements: v.number(),
    total_receipts: v.number(),
  }),
)

export type Election = v.InferOutput<typeof ElectionSchema>

export const ElectionDateSchema = v.partial(
  v.object({
    active_election: v.boolean(),
    create_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date the record was created'),
    ),
    election_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Date of election'),
    ),
    election_district: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      ),
    ),
    election_notes: v.nullable(v.string()),
    election_party: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
    election_state: v.pipe(
      v.nullable(v.string()),
      v.description('US state or territory where a candidate runs for office'),
    ),
    election_type_full: v.string(),
    election_type_id: v.pipe(
      v.nullable(v.string()),
      v.description('Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n'),
    ),
    election_year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Year of election'),
    ),
    office_sought: v.pipe(
      v.nullable(v.string()),
      v.description('Federal office candidate runs for: H, S or P'),
    ),
    primary_general_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    update_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date the record was updated'),
    ),
  }),
)

export type ElectionDate = v.InferOutput<typeof ElectionDateSchema>

export const ElectionDatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ElectionDateSchema) }),
)

export type ElectionDatePage = v.InferOutput<typeof ElectionDatePageSchema>

export const ElectionPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ElectionSchema) }),
)

export type ElectionPage = v.InferOutput<typeof ElectionPageSchema>

export const ElectionSearchSchema = v.partial(
  v.object({
    candidate_status: v.string(),
    cycle: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    district: v.string(),
    incumbent_id: v.string(),
    incumbent_name: v.string(),
    office: v.string(),
    state: v.string(),
  }),
)

export type ElectionSearch = v.InferOutput<typeof ElectionSearchSchema>

export const ElectionSearchPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ElectionSearchSchema) }),
)

export type ElectionSearchPage = v.InferOutput<typeof ElectionSearchPageSchema>

export const ElectionSummarySchema = v.partial(
  v.object({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    disbursements: v.number(),
    independent_expenditures: v.number(),
    receipts: v.number(),
  }),
)

export type ElectionSummary = v.InferOutput<typeof ElectionSummarySchema>

export const ElectioneeringSchema = v.partial(
  v.object({
    amendment_indicator: v.nullable(v.string()),
    beginning_image_number: v.nullable(v.string()),
    calculated_candidate_share: v.pipe(
      v.nullable(v.number()),
      v.description(
        '\n"If an electioneering cost targets several candidates, the total cost is\ndivided by the number of candidates. If it only mentions one candidate\nthe full cost of the communication is listed."\n',
      ),
    ),
    candidate_district: v.nullable(v.string()),
    candidate_id: v.nullable(v.string()),
    candidate_name: v.nullable(v.string()),
    candidate_office: v.nullable(v.string()),
    candidate_state: v.nullable(v.string()),
    committee_id: v.nullable(v.string()),
    committee_name: v.nullable(v.string()),
    communication_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        '\nIt is the airing, broadcast, cablecast or other dissemination of the communication.\n',
      ),
    ),
    disbursement_amount: v.nullable(v.number()),
    disbursement_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        '\nDisbursement date includes actual disbursements and execution of contracts creating\nan obligation to make disbursements (SB date of disbursement).\n',
      ),
    ),
    election_type: v.string(),
    file_number: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    link_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    number_of_candidates: v.nullable(v.number()),
    payee_name: v.pipe(
      v.nullable(v.string()),
      v.description('\nName of the entity that received the payment.\n'),
    ),
    payee_state: v.nullable(v.string()),
    pdf_url: v.nullable(v.string()),
    public_distribution_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        '\nThe pubic distribution date is the date that triggers disclosure of the\nelectioneering communication (date reported on page 1 of Form 9).\n',
      ),
    ),
    purpose_description: v.nullable(v.string()),
    receipt_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    report_year: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    sb_image_num: v.nullable(v.string()),
    sb_link_id: v.nullable(v.string()),
    sub_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nThe identifier for each electioneering record.\n'),
    ),
  }),
)

export type Electioneering = v.InferOutput<typeof ElectioneeringSchema>

export const ElectioneeringByCandidateSchema = v.partial(
  v.object({
    candidate: v.nullable(v.string()),
    candidate_id: v.string(),
    candidate_name: v.string(),
    committee: v.nullable(v.string()),
    committee_id: v.string(),
    committee_name: v.string(),
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cycle: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.number(),
  }),
)

export type ElectioneeringByCandidate = v.InferOutput<typeof ElectioneeringByCandidateSchema>

export const ElectioneeringByCandidatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ElectioneeringByCandidateSchema) }),
)

export type ElectioneeringByCandidatePage = v.InferOutput<
  typeof ElectioneeringByCandidatePageSchema
>

export const SeekInfoSchema = v.partial(
  v.object({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    last_indexes: v.string(),
    pages: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    per_page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type SeekInfo = v.InferOutput<typeof SeekInfoSchema>

export const ElectioneeringPageSchema = v.partial(
  v.object({ pagination: SeekInfoSchema, results: v.array(ElectioneeringSchema) }),
)

export type ElectioneeringPage = v.InferOutput<typeof ElectioneeringPageSchema>

export const ElectionsListSchema = v.partial(
  v.object({
    cycle: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    district: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      ),
    ),
    office: v.pipe(
      v.nullable(v.string()),
      v.description('Federal office candidate runs for: H, S or P'),
    ),
    state: v.pipe(v.nullable(v.string()), v.description('US state or territory')),
  }),
)

export type ElectionsList = v.InferOutput<typeof ElectionsListSchema>

export const ElectionsListPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ElectionsListSchema) }),
)

export type ElectionsListPage = v.InferOutput<typeof ElectionsListPageSchema>

export const EntityReceiptDisbursementTotalsSchema = v.partial(
  v.object({
    cumulative_candidate_disbursements: v.pipe(
      v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'Cumulative candidate disbursements in a two year period, adjusted to avoid double counting.',
      ),
    ),
    cumulative_candidate_receipts: v.pipe(
      v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'Cumulative candidate receipts in a two year period, adjusted to avoid double counting.',
      ),
    ),
    cumulative_pac_disbursements: v.pipe(
      v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'Cumulative PAC disbursements in a two year period, adjusted to avoid double counting.',
      ),
    ),
    cumulative_pac_receipts: v.pipe(
      v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'Cumulative PAC recipts in a two year period, adjusted to avoid double counting.',
      ),
    ),
    cumulative_party_disbursements: v.pipe(
      v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'Cumulative party disbursements in a two year period, adjusted to avoid double counting.',
      ),
    ),
    cumulative_party_receipts: v.pipe(
      v.nullable(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'Cumulative party receipts in a two year period, adjusted to avoid double counting.',
      ),
    ),
    cycle: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
      ),
    ),
    end_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  }),
)

export type EntityReceiptDisbursementTotals = v.InferOutput<
  typeof EntityReceiptDisbursementTotalsSchema
>

export const EntityReceiptDisbursementTotalsPageSchema = v.partial(
  v.object({
    pagination: OffsetInfoSchema,
    results: v.array(EntityReceiptDisbursementTotalsSchema),
  }),
)

export type EntityReceiptDisbursementTotalsPage = v.InferOutput<
  typeof EntityReceiptDisbursementTotalsPageSchema
>

export const FilingsSchema = v.partial(
  v.object({
    additional_bank_names: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        '\nAdditional banks or depositories in which the committee deposits funds, holds accounts, rents safety deposit boxes or maintains funds.\n',
      ),
    ),
    amendment_chain: v.pipe(
      v.nullable(v.array(v.number())),
      v.description(
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
      ),
    ),
    amendment_indicator: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
      ),
    ),
    amendment_version: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nAmendment version\n'),
    ),
    bank_depository_city: v.pipe(
      v.nullable(v.string()),
      v.description('\nCity of bank or depository as reported on the Form 1\n'),
    ),
    bank_depository_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nPrimary bank or depository in which the committee deposits funds, holds accounts, rents safety deposit boxes or maintains funds.\n',
      ),
    ),
    bank_depository_state: v.pipe(
      v.nullable(v.string()),
      v.description('\nState of bank or depository as reported on the Form 1\n'),
    ),
    bank_depository_street_1: v.pipe(
      v.nullable(v.string()),
      v.description('\nStreet of bank or depository as reported on their Form 1.\n'),
    ),
    bank_depository_street_2: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nSecond line of the street of bank or depository as reported on the Form 1\n',
      ),
    ),
    bank_depository_zip: v.pipe(
      v.nullable(v.string()),
      v.description('\nZip code of bank or depository as reported on the Form 1\n'),
    ),
    beginning_image_number: v.string(),
    candidate_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      ),
    ),
    candidate_name: v.pipe(
      v.nullable(v.string()),
      v.description('Name of candidate running for office'),
    ),
    cash_on_hand_beginning_period: v.pipe(
      v.nullable(v.number()),
      v.description('Balance for the committee at the start of the two-year period'),
    ),
    cash_on_hand_end_period: v.pipe(
      v.nullable(v.number()),
      v.description('Ending cash balance on the most recent filing'),
    ),
    committee_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
    committee_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
    committee_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
    coverage_end_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Ending date of the reporting period'),
    ),
    coverage_start_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Beginning date of the reporting period'),
    ),
    csv_url: v.string(),
    cycle: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
      ),
    ),
    debts_owed_by_committee: v.pipe(
      v.nullable(v.number()),
      v.description('Debts owed by the committee'),
    ),
    debts_owed_to_committee: v.pipe(
      v.nullable(v.number()),
      v.description('Debts owed to the committee'),
    ),
    document_description: v.string(),
    document_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nThe type of document for documents other than reports:\n    - 2 24 Hour Contribution Notice\n    - 4 48 Hour Contribution Notice\n    - A Debt Settlement Statement\n    - B Acknowledgment of Receipt of Debt Settlement Statement\n    - C RFAI: Debt Settlement First Notice\n    - D Commission Debt Settlement Review\n    - E Commission Response TO Debt Settlement Request\n    - F Administrative Termination\n    - G Debt Settlement Plan Amendment\n    - H Disavowal Notice\n    - I Disavowal Response\n    - J Conduit Report\n    - K Termination Approval\n    - L Repeat Non-Filer Notice\n    - M Filing Frequency Change Notice\n    - N Paper Amendment to Electronic Report\n    - O Acknowledgment of Filing Frequency Change\n    - S RFAI: Debt Settlement Second\n    - T Miscellaneous Report TO FEC\n    - V Repeat Violation Notice (441A OR 441B)\n    - P Notice of Paper Filing\n    - R F3L Filing Frequency Change Notice\n    - Q Acknowledgment of F3L Filing Frequency Change\n    - U Unregistered Committee Notice\n',
      ),
    ),
    document_type_full: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nThe type of document for documents other than reports:\n    - 2 24 Hour Contribution Notice\n    - 4 48 Hour Contribution Notice\n    - A Debt Settlement Statement\n    - B Acknowledgment of Receipt of Debt Settlement Statement\n    - C RFAI: Debt Settlement First Notice\n    - D Commission Debt Settlement Review\n    - E Commission Response TO Debt Settlement Request\n    - F Administrative Termination\n    - G Debt Settlement Plan Amendment\n    - H Disavowal Notice\n    - I Disavowal Response\n    - J Conduit Report\n    - K Termination Approval\n    - L Repeat Non-Filer Notice\n    - M Filing Frequency Change Notice\n    - N Paper Amendment to Electronic Report\n    - O Acknowledgment of Filing Frequency Change\n    - S RFAI: Debt Settlement Second\n    - T Miscellaneous Report TO FEC\n    - V Repeat Violation Notice (441A OR 441B)\n    - P Notice of Paper Filing\n    - R F3L Filing Frequency Change Notice\n    - Q Acknowledgment of F3L Filing Frequency Change\n    - U Unregistered Committee Notice\n',
      ),
    ),
    election_year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Year of election'),
    ),
    ending_image_number: v.string(),
    fec_file_id: v.string(),
    fec_url: v.string(),
    file_number: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Filing ID number'),
    ),
    form_category: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nThe forms filed are categorized based on the nature of the filing:\n    - REPORT F3, F3X, F3P, F3L, F4, F5, F7, F13\n    - NOTICE F5, F24, F6, F9, F10, F11\n    - STATEMENT F1, F2\n    - OTHER F1M, F8, F99, F12, FRQ\n',
      ),
    ),
    form_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
      ),
    ),
    house_personal_funds: v.pipe(v.nullable(v.number()), v.description('House personal funds')),
    html_url: v.pipe(v.nullable(v.string()), v.description('\nHTML link to the filing.\n')),
    is_amended: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
      ),
    ),
    means_filed: v.pipe(
      v.nullable(v.string()),
      v.description('The method used to file with the FEC, either electronic or on paper.'),
    ),
    most_recent: v.pipe(
      v.nullable(v.boolean()),
      v.description('\nReport is either new or is the most-recently filed amendment\n'),
    ),
    most_recent_file_number: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    net_donations: v.pipe(v.nullable(v.number()), v.description('Net donations')),
    office: v.pipe(
      v.nullable(v.string()),
      v.description('Federal office candidate runs for: H, S or P'),
    ),
    opposition_personal_funds: v.pipe(
      v.nullable(v.number()),
      v.description('Opposition personal funds'),
    ),
    pages: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nNumber of pages in the document\n'),
    ),
    party: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
    pdf_url: v.pipe(v.nullable(v.string()), v.description('\npdf link to the filing\n')),
    previous_file_number: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nPrevious filing ID number\n'),
    ),
    primary_general_indicator: v.pipe(
      v.nullable(v.string()),
      v.description('\nPrimary general indicator\n'),
    ),
    receipt_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Date the FEC received the electronic or paper record'),
    ),
    report_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      ),
    ),
    report_type_full: v.string(),
    report_year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      ),
    ),
    request_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Requests for additional information (RFAIs) sent to filers. The request type is based on the type of document filed:\n    - 1 Statement of Organization\n    - 2 Report of Receipts and Expenditures (Form 3 and 3X)\n    - 3 Second Notice - Reports\n    - 4 Request for Additional Information\n    - 5 Informational - Reports\n    - 6 Second Notice - Statement of Organization\n    - 7 Failure to File\n    - 8 From Public Disclosure\n    - 9 From Multi Candidate Status\n',
      ),
    ),
    senate_personal_funds: v.pipe(v.nullable(v.number()), v.description('Senate personal funds')),
    state: v.pipe(
      v.nullable(v.string()),
      v.description('US state or territory where a candidate runs for office'),
    ),
    sub_id: v.string(),
    total_communication_cost: v.pipe(
      v.nullable(v.number()),
      v.description('Total communications cost'),
    ),
    total_disbursements: v.pipe(v.nullable(v.number()), v.description('Total disbursements')),
    total_independent_expenditures: v.pipe(
      v.nullable(v.number()),
      v.description('Total independent expenditures'),
    ),
    total_individual_contributions: v.pipe(
      v.nullable(v.number()),
      v.description('Total individual contributions'),
    ),
    total_receipts: v.pipe(v.nullable(v.number()), v.description('Total receipts')),
    treasurer_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      ),
    ),
    update_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Date the record was updated'),
    ),
  }),
)

export type Filings = v.InferOutput<typeof FilingsSchema>

export const FilingsPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(FilingsSchema) }),
)

export type FilingsPage = v.InferOutput<typeof FilingsPageSchema>

export const IETotalsByCandidateSchema = v.partial(
  v.object({
    candidate_id: v.string(),
    cycle: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    support_oppose_indicator: v.string(),
    total: v.number(),
  }),
)

export type IETotalsByCandidate = v.InferOutput<typeof IETotalsByCandidateSchema>

export const IETotalsByCandidatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(IETotalsByCandidateSchema) }),
)

export type IETotalsByCandidatePage = v.InferOutput<typeof IETotalsByCandidatePageSchema>

export const OperationsLogSchema = v.partial(
  v.object({
    amendment_indicator: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Amendent types:\n    -N   new\n    -A   amendment\n    -T   terminated\n    -C   consolidated\n    -M   multi-candidate\n    -S   secondary\n\nNULL might be new or amendment. If amendment indicator is null and the filings is the first or first in a chain treat it as if it was a new. If it is not the first or first in a chain then treat the filing as an amendment.\n',
      ),
    ),
    beginning_image_number: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nUnique identifier for the electronic or paper report. This number is used to construct\nPDF URLs to the original document.\n',
      ),
    ),
    candidate_committee_id: v.pipe(
      v.nullable(v.string()),
      v.description('\nA unique identifier of the registered filer.\n'),
    ),
    coverage_end_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Ending date of the reporting period'),
    ),
    coverage_start_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Beginning date of the reporting period'),
    ),
    ending_image_number: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Image number is an unique identifier for each page the electronic or paper report. The last image number corresponds to the image number for the last page of the document.',
      ),
    ),
    form_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
      ),
    ),
    receipt_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Date the FEC received the electronic or paper record'),
    ),
    report_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      ),
    ),
    report_year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      ),
    ),
    status_num: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nStatus of the transactional report.\n    -0- Transaction is entered \n          into the system.\n          But not verified.\n    -1- Transaction is verified.\n',
      ),
    ),
    sub_id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('\nA unique identifier of the transactional report.\n'),
    ),
    summary_data_complete_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('\nDate when the report is entered into the database\n'),
    ),
    summary_data_verification_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('\nSame day or a day after the report is loaded in the database\n'),
    ),
    transaction_data_complete_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('\nDate when the report is processed completely\n'),
    ),
  }),
)

export type OperationsLog = v.InferOutput<typeof OperationsLogSchema>

export const OperationsLogPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(OperationsLogSchema) }),
)

export type OperationsLogPage = v.InferOutput<typeof OperationsLogPageSchema>

export const PresidentialByCandidateSchema = v.partial(
  v.object({
    candidate_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
      ),
    ),
    candidate_last_name: v.pipe(v.nullable(v.string()), v.description('\nCandidate last name\n')),
    candidate_party_affiliation: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
    contributor_state: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description('State of contributor'),
    ),
    election_year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Year of election'),
    ),
    net_receipts: v.pipe(v.nullable(v.number()), v.description('Net contributions')),
    rounded_net_receipts: v.pipe(
      v.nullable(v.number()),
      v.description('\nNet receipts, in millions\n'),
    ),
  }),
)

export type PresidentialByCandidate = v.InferOutput<typeof PresidentialByCandidateSchema>

export const PresidentialByCandidatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(PresidentialByCandidateSchema) }),
)

export type PresidentialByCandidatePage = v.InferOutput<typeof PresidentialByCandidatePageSchema>

export const PresidentialBySizeSchema = v.partial(
  v.object({
    candidate_id: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(0))),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
      ),
    ),
    contribution_receipt_amount: v.pipe(
      v.nullable(v.number()),
      v.description('\nContributions received\n'),
    ),
    election_year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Year of election'),
    ),
    size: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nThe total all contributions in the following ranges:\n```\n  -0    $200 and under\n  -200  $200.01 - $499.99\n  -500  $500 - $999.99\n  -1000 $1000 - $1999.99\n  -2000 $2000 +\n```\nUnitemized contributions are included in the `0` category.\n',
      ),
    ),
    size_range_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nThe total all contributions range id.\n'),
    ),
  }),
)

export type PresidentialBySize = v.InferOutput<typeof PresidentialBySizeSchema>

export const PresidentialBySizePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(PresidentialBySizeSchema) }),
)

export type PresidentialBySizePage = v.InferOutput<typeof PresidentialBySizePageSchema>

export const PresidentialByStateSchema = v.partial(
  v.object({
    candidate_id: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(0))),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
      ),
    ),
    contribution_receipt_amount: v.pipe(
      v.nullable(v.number()),
      v.description('\nContributions received\n'),
    ),
    contribution_state: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description('State of contributor'),
    ),
    election_year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Year of election'),
    ),
  }),
)

export type PresidentialByState = v.InferOutput<typeof PresidentialByStateSchema>

export const PresidentialByStatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(PresidentialByStateSchema) }),
)

export type PresidentialByStatePage = v.InferOutput<typeof PresidentialByStatePageSchema>

export const PresidentialCoverageSchema = v.partial(
  v.object({
    candidate_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
      ),
    ),
    coverage_end_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('Ending date of the reporting period'),
    ),
    election_year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Year of election'),
    ),
  }),
)

export type PresidentialCoverage = v.InferOutput<typeof PresidentialCoverageSchema>

export const PresidentialCoveragePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(PresidentialCoverageSchema) }),
)

export type PresidentialCoveragePage = v.InferOutput<typeof PresidentialCoveragePageSchema>

export const PresidentialSummarySchema = v.partial(
  v.object({
    candidate_contributions_less_repayments: v.pipe(
      v.nullable(v.number()),
      v.description('\ncandidate contributions less repayments\n'),
    ),
    candidate_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
      ),
    ),
    candidate_last_name: v.pipe(v.nullable(v.string()), v.description('\nCandidate last name\n')),
    candidate_name: v.pipe(
      v.nullable(v.string()),
      v.description('Name of candidate running for office'),
    ),
    candidate_party_affiliation: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
    cash_on_hand_end: v.pipe(
      v.nullable(v.number()),
      v.description('Ending cash balance on the most recent filing'),
    ),
    committee_designation: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
    committee_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      ),
    ),
    committee_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
    committee_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
    debts_owed_by_committee: v.pipe(
      v.nullable(v.number()),
      v.description('Debts owed by the committee'),
    ),
    disbursements_less_offsets: v.pipe(
      v.nullable(v.number()),
      v.description('\ndisbursements less offsets\n'),
    ),
    election_year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Year of election'),
    ),
    exempt_legal_accounting_disbursement: v.pipe(
      v.nullable(v.number()),
      v.description('\nexempt legal accounting disbursement\n'),
    ),
    federal_funds: v.pipe(
      v.nullable(v.number()),
      v.description(
        'Federal funds: Public funding of presidential elections means that qualified presidential candidates                 receive federal government funds to pay for the valid expenses of their political campaigns                 in both the primary and general elections.',
      ),
    ),
    fundraising_disbursements: v.pipe(
      v.nullable(v.number()),
      v.description('\nfundraising disbursements\n'),
    ),
    individual_contributions_less_refunds: v.pipe(
      v.nullable(v.number()),
      v.description('\nindividual contributions less refunds\n'),
    ),
    net_receipts: v.pipe(v.nullable(v.number()), v.description('\nContributions received\n')),
    offsets_to_operating_expenditures: v.pipe(
      v.nullable(v.number()),
      v.description('Offsets to operating expenditures'),
    ),
    operating_expenditures: v.pipe(
      v.nullable(v.number()),
      v.description('Total operating expenditures'),
    ),
    other_disbursements: v.pipe(v.nullable(v.number()), v.description('Other disbursements')),
    pac_contributions_less_refunds: v.pipe(
      v.nullable(v.number()),
      v.description('\npac contributions less refunds\n'),
    ),
    party_contributions_less_refunds: v.pipe(
      v.nullable(v.number()),
      v.description('\nparty contributions less refunds\n'),
    ),
    repayments_loans_made_by_candidate: v.pipe(
      v.nullable(v.number()),
      v.description('\nrepayments loans made by candidate\n'),
    ),
    repayments_other_loans: v.pipe(
      v.nullable(v.number()),
      v.description('\nrepayments other loans\n'),
    ),
    rounded_net_receipts: v.pipe(
      v.nullable(v.number()),
      v.description('\nNet receipts, in millions\n'),
    ),
    total_contribution_refunds: v.pipe(
      v.nullable(v.number()),
      v.description('\ntotal contribution refunds\n'),
    ),
    total_loan_repayments_made: v.pipe(
      v.nullable(v.number()),
      v.description('\ntotal loan repayments made\n'),
    ),
    transfers_from_affiliated_committees: v.pipe(
      v.nullable(v.number()),
      v.description('\ntransfers from affiliated committees\n'),
    ),
    transfers_to_other_authorized_committees: v.pipe(
      v.nullable(v.number()),
      v.description('\ntransfers to other authorized committees\n'),
    ),
  }),
)

export type PresidentialSummary = v.InferOutput<typeof PresidentialSummarySchema>

export const PresidentialSummaryPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(PresidentialSummarySchema) }),
)

export type PresidentialSummaryPage = v.InferOutput<typeof PresidentialSummaryPageSchema>

export const RadAnalystSchema = v.object({
  analyst_id: v.optional(v.pipe(v.nullable(v.number()), v.description('ID of RAD analyst.'))),
  analyst_short_id: v.optional(
    v.pipe(v.nullable(v.number()), v.description('Short ID of RAD analyst.')),
  ),
  assignment_update_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Date of most recent RAD analyst assignment change'),
    ),
  ),
  committee_id: v.pipe(
    v.string(),
    v.description(
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    ),
  ),
  committee_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
  ),
  email: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('Email of RAD analyst'),
    ),
  ),
  first_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Fist name of RAD analyst'),
    ),
  ),
  last_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('Last name of RAD analyst'),
    ),
  ),
  rad_branch: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('Branch of RAD analyst'),
    ),
  ),
  telephone_ext: v.optional(
    v.pipe(v.nullable(v.number()), v.description('Telephone extension of RAD analyst')),
  ),
  title: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('Title of RAD analyst'),
    ),
  ),
})

export type RadAnalyst = v.InferOutput<typeof RadAnalystSchema>

export const RadAnalystPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(RadAnalystSchema) }),
)

export type RadAnalystPage = v.InferOutput<typeof RadAnalystPageSchema>

export const ReportDateSchema = v.partial(
  v.object({
    create_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Date the record was created'),
    ),
    due_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Date the report is due'),
    ),
    report_type: v.string(),
    report_type_full: v.string(),
    report_year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      ),
    ),
    update_date: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description('Date the record was updated'),
    ),
  }),
)

export type ReportDate = v.InferOutput<typeof ReportDateSchema>

export const ReportDatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ReportDateSchema) }),
)

export type ReportDatePage = v.InferOutput<typeof ReportDatePageSchema>

export const ReportTypeSchema = v.object({
  report_type: v.pipe(
    v.string(),
    v.description(
      'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
    ),
  ),
  report_type_full: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      ),
    ),
  ),
})

export type ReportType = v.InferOutput<typeof ReportTypeSchema>

export const ScheduleASchema = v.partial(
  v.object({
    amendment_indicator: v.nullable(v.string()),
    amendment_indicator_desc: v.nullable(v.string()),
    back_reference_schedule_name: v.nullable(v.string()),
    back_reference_transaction_id: v.nullable(v.string()),
    candidate_first_name: v.nullable(v.string()),
    candidate_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      ),
    ),
    candidate_last_name: v.nullable(v.string()),
    candidate_middle_name: v.nullable(v.string()),
    candidate_name: v.pipe(
      v.nullable(v.string()),
      v.description('Name of candidate running for office'),
    ),
    candidate_office: v.nullable(v.string()),
    candidate_office_district: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      ),
    ),
    candidate_office_full: v.nullable(v.string()),
    candidate_office_state: v.nullable(v.string()),
    candidate_office_state_full: v.nullable(v.string()),
    candidate_prefix: v.nullable(v.string()),
    candidate_suffix: v.nullable(v.string()),
    committee: CommitteeHistorySchema,
    committee_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
    committee_name: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
    conduit_committee_city: v.nullable(v.string()),
    conduit_committee_id: v.nullable(v.string()),
    conduit_committee_name: v.nullable(v.string()),
    conduit_committee_state: v.nullable(v.string()),
    conduit_committee_street1: v.nullable(v.string()),
    conduit_committee_street2: v.nullable(v.string()),
    conduit_committee_zip: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    contribution_receipt_amount: v.number(),
    contribution_receipt_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    contributor: CommitteeHistorySchema,
    contributor_aggregate_ytd: v.number(),
    contributor_city: v.pipe(v.nullable(v.string()), v.description('City of contributor')),
    contributor_employer: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Employer of contributor, filers need to make an effort to gather this information',
      ),
    ),
    contributor_first_name: v.nullable(v.string()),
    contributor_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The FEC identifier should be represented here if the contributor is registered with the FEC.',
      ),
    ),
    contributor_last_name: v.nullable(v.string()),
    contributor_middle_name: v.nullable(v.string()),
    contributor_name: v.pipe(v.nullable(v.string()), v.description('Name of contributor')),
    contributor_occupation: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Occupation of contributor, filers need to make an effort to gather this information',
      ),
    ),
    contributor_prefix: v.nullable(v.string()),
    contributor_state: v.pipe(v.nullable(v.string()), v.description('State of contributor')),
    contributor_street_1: v.nullable(v.string()),
    contributor_street_2: v.nullable(v.string()),
    contributor_suffix: v.nullable(v.string()),
    contributor_zip: v.pipe(v.nullable(v.string()), v.description('Zip code of contributor')),
    donor_committee_name: v.nullable(v.string()),
    election_type: v.nullable(v.string()),
    election_type_full: v.nullable(v.string()),
    entity_type: v.nullable(v.string()),
    entity_type_desc: v.nullable(v.string()),
    fec_election_type_desc: v.nullable(v.string()),
    fec_election_year: v.nullable(v.string()),
    file_number: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    filing_form: v.nullable(v.string()),
    image_number: v.string(),
    increased_limit: v.nullable(v.string()),
    is_individual: v.nullable(v.boolean()),
    line_number: v.nullable(v.string()),
    line_number_label: v.nullable(v.string()),
    link_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    load_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    memo_code: v.nullable(v.string()),
    memo_code_full: v.nullable(v.string()),
    memo_text: v.nullable(v.string()),
    memoed_subtotal: v.boolean(),
    national_committee_nonfederal_account: v.nullable(v.string()),
    original_sub_id: v.string(),
    pdf_url: v.nullable(v.string()),
    receipt_type: v.nullable(v.string()),
    receipt_type_desc: v.nullable(v.string()),
    receipt_type_full: v.nullable(v.string()),
    recipient_committee_designation: v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
    recipient_committee_org_type: v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
    recipient_committee_type: v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
    report_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      ),
    ),
    report_year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      ),
    ),
    schedule_type: v.nullable(v.string()),
    schedule_type_full: v.nullable(v.string()),
    sub_id: v.string(),
    transaction_id: v.nullable(v.string()),
    two_year_transaction_period: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nThis is a two-year period that is derived from the year a transaction took place in the\nItemized Schedule A and Schedule B tables. In cases where we have the date of the transaction\n(contribution_receipt_date in schedules/schedule_a, disbursement_date in schedules/schedule_b)\nthe two_year_transaction_period is named after the ending, even-numbered year. If we do not\nhave the date  of the transaction, we fall back to using the report year (report_year in both\ntables) instead,  making the same cycle adjustment as necessary. If no transaction year is\nspecified, the results default to the most current cycle.\n',
      ),
    ),
    unused_contbr_id: v.nullable(v.string()),
  }),
)

export type ScheduleA = v.InferOutput<typeof ScheduleASchema>

export const ScheduleAByEmployerSchema = v.object({
  committee_id: v.pipe(
    v.string(),
    v.description(
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    ),
  ),
  count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nNumber of records making up the total.\n'),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    ),
  ),
  employer: v.pipe(
    v.string(),
    v.description("Employer of contributor as reported on the committee's filing"),
  ),
  total: v.optional(v.pipe(v.nullable(v.number()), v.description('Sum of transactions'))),
})

export type ScheduleAByEmployer = v.InferOutput<typeof ScheduleAByEmployerSchema>

export const ScheduleAByEmployerPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ScheduleAByEmployerSchema) }),
)

export type ScheduleAByEmployerPage = v.InferOutput<typeof ScheduleAByEmployerPageSchema>

export const ScheduleAByOccupationSchema = v.object({
  committee_id: v.pipe(
    v.string(),
    v.description(
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    ),
  ),
  count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nNumber of records making up the total.\n'),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    ),
  ),
  occupation: v.pipe(
    v.string(),
    v.description("Occupation of contributor as reported on the committee's filing"),
  ),
  total: v.optional(v.pipe(v.nullable(v.number()), v.description('Sum of transactions'))),
})

export type ScheduleAByOccupation = v.InferOutput<typeof ScheduleAByOccupationSchema>

export const ScheduleAByOccupationPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ScheduleAByOccupationSchema) }),
)

export type ScheduleAByOccupationPage = v.InferOutput<typeof ScheduleAByOccupationPageSchema>

export const ScheduleABySizeSchema = v.object({
  committee_id: v.pipe(
    v.string(),
    v.description(
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    ),
  ),
  count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nNumber of records making up the total.\n'),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    ),
  ),
  size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  total: v.optional(v.pipe(v.nullable(v.number()), v.description('Sum of transactions'))),
})

export type ScheduleABySize = v.InferOutput<typeof ScheduleABySizeSchema>

export const ScheduleABySizeCandidateSchema = v.partial(
  v.object({
    candidate_id: v.string(),
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cycle: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    size: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    total: v.number(),
  }),
)

export type ScheduleABySizeCandidate = v.InferOutput<typeof ScheduleABySizeCandidateSchema>

export const ScheduleABySizeCandidatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ScheduleABySizeCandidateSchema) }),
)

export type ScheduleABySizeCandidatePage = v.InferOutput<typeof ScheduleABySizeCandidatePageSchema>

export const ScheduleABySizePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ScheduleABySizeSchema) }),
)

export type ScheduleABySizePage = v.InferOutput<typeof ScheduleABySizePageSchema>

export const ScheduleAByStateSchema = v.object({
  committee_id: v.pipe(
    v.string(),
    v.description(
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    ),
  ),
  count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nNumber of records making up the total.\n'),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    ),
  ),
  state: v.pipe(v.string(), v.description('US state or territory')),
  state_full: v.pipe(v.string(), v.description('US state or territory')),
  total: v.optional(v.pipe(v.nullable(v.number()), v.description('Sum of transactions'))),
})

export type ScheduleAByState = v.InferOutput<typeof ScheduleAByStateSchema>

export const ScheduleAByStateCandidateSchema = v.partial(
  v.object({
    candidate_id: v.string(),
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    cycle: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    state: v.string(),
    state_full: v.string(),
    total: v.number(),
  }),
)

export type ScheduleAByStateCandidate = v.InferOutput<typeof ScheduleAByStateCandidateSchema>

export const ScheduleAByStateCandidatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ScheduleAByStateCandidateSchema) }),
)

export type ScheduleAByStateCandidatePage = v.InferOutput<
  typeof ScheduleAByStateCandidatePageSchema
>

export const ScheduleAByStatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ScheduleAByStateSchema) }),
)

export type ScheduleAByStatePage = v.InferOutput<typeof ScheduleAByStatePageSchema>

export const ScheduleAByStateRecipientTotalsSchema = v.partial(
  v.object({
    committee_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
    committee_type_full: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
    count: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('Number of records making up the total.'),
    ),
    cycle: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
      ),
    ),
    state: v.pipe(v.nullable(v.string()), v.description('US state or territory')),
    state_full: v.pipe(v.nullable(v.string()), v.description('US state or territory')),
    total: v.pipe(v.nullable(v.number()), v.description('The calculated total.')),
  }),
)

export type ScheduleAByStateRecipientTotals = v.InferOutput<
  typeof ScheduleAByStateRecipientTotalsSchema
>

export const ScheduleAByStateRecipientTotalsPageSchema = v.partial(
  v.object({
    pagination: OffsetInfoSchema,
    results: v.array(ScheduleAByStateRecipientTotalsSchema),
  }),
)

export type ScheduleAByStateRecipientTotalsPage = v.InferOutput<
  typeof ScheduleAByStateRecipientTotalsPageSchema
>

export const ScheduleAByZipSchema = v.object({
  committee_id: v.pipe(
    v.string(),
    v.description(
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    ),
  ),
  count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nNumber of records making up the total.\n'),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    ),
  ),
  state: v.optional(v.pipe(v.nullable(v.string()), v.description('US state or territory'))),
  state_full: v.optional(v.pipe(v.nullable(v.string()), v.description('US state or territory'))),
  total: v.optional(v.pipe(v.nullable(v.number()), v.description('Sum of transactions'))),
  zip: v.string(),
})

export type ScheduleAByZip = v.InferOutput<typeof ScheduleAByZipSchema>

export const ScheduleAByZipPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ScheduleAByZipSchema) }),
)

export type ScheduleAByZipPage = v.InferOutput<typeof ScheduleAByZipPageSchema>

export const ScheduleAEfileSchema = v.object({
  amendment_indicator: v.optional(v.nullable(v.string())),
  back_reference_schedule_name: v.optional(v.nullable(v.string())),
  back_reference_transaction_id: v.optional(v.nullable(v.string())),
  beginning_image_number: v.optional(v.string()),
  committee: v.optional(CommitteeHistorySchema),
  committee_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
  ),
  conduit_committee_city: v.optional(v.nullable(v.string())),
  conduit_committee_id: v.optional(v.nullable(v.string())),
  conduit_committee_name: v.optional(v.nullable(v.string())),
  conduit_committee_state: v.optional(v.nullable(v.string())),
  conduit_committee_street1: v.optional(v.nullable(v.string())),
  conduit_committee_street2: v.optional(v.nullable(v.string())),
  conduit_committee_zip: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  contribution_receipt_amount: v.optional(v.nullable(v.number())),
  contribution_receipt_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  contributor_aggregate_ytd: v.optional(v.nullable(v.number())),
  contributor_city: v.optional(
    v.pipe(v.nullable(v.string()), v.description('City of contributor')),
  ),
  contributor_employer: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Employer of contributor, filers need to make an effort to gather this information',
      ),
    ),
  ),
  contributor_first_name: v.optional(v.nullable(v.string())),
  contributor_last_name: v.optional(v.nullable(v.string())),
  contributor_middle_name: v.optional(v.nullable(v.string())),
  contributor_name: v.optional(v.string()),
  contributor_occupation: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Occupation of contributor, filers need to make an effort to gather this information',
      ),
    ),
  ),
  contributor_prefix: v.optional(v.nullable(v.string())),
  contributor_state: v.optional(
    v.pipe(v.nullable(v.string()), v.description('State of contributor')),
  ),
  contributor_suffix: v.optional(v.nullable(v.string())),
  contributor_zip: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Zip code of contributor')),
  ),
  csv_url: v.optional(v.string()),
  cycle: v.optional(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  ),
  entity_type: v.optional(v.nullable(v.string())),
  fec_election_type_desc: v.optional(v.string()),
  fec_url: v.optional(v.string()),
  file_number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  filing: v.optional(EFilingsSchema),
  image_number: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
      ),
    ),
  ),
  line_number: v.optional(v.nullable(v.string())),
  load_timestamp: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  memo_code: v.optional(v.nullable(v.string())),
  memo_text: v.optional(v.nullable(v.string())),
  pdf_url: v.optional(v.string()),
  pgo: v.optional(v.nullable(v.string())),
  related_line_number: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  report_type: v.optional(v.string()),
  transaction_id: v.optional(v.nullable(v.string())),
})

export type ScheduleAEfile = v.InferOutput<typeof ScheduleAEfileSchema>

export const ScheduleAEfilePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ScheduleAEfileSchema) }),
)

export type ScheduleAEfilePage = v.InferOutput<typeof ScheduleAEfilePageSchema>

export const ScheduleAPageSchema = v.partial(
  v.object({ pagination: SeekInfoSchema, results: v.array(ScheduleASchema) }),
)

export type ScheduleAPage = v.InferOutput<typeof ScheduleAPageSchema>

export const ScheduleBSchema = v.partial(
  v.object({
    amendment_indicator: v.nullable(v.string()),
    amendment_indicator_desc: v.nullable(v.string()),
    back_reference_schedule_id: v.nullable(v.string()),
    back_reference_transaction_id: v.nullable(v.string()),
    beneficiary_committee_name: v.nullable(v.string()),
    candidate_first_name: v.nullable(v.string()),
    candidate_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      ),
    ),
    candidate_last_name: v.nullable(v.string()),
    candidate_middle_name: v.nullable(v.string()),
    candidate_name: v.pipe(
      v.nullable(v.string()),
      v.description('Name of candidate running for office'),
    ),
    candidate_office: v.nullable(v.string()),
    candidate_office_description: v.nullable(v.string()),
    candidate_office_district: v.nullable(v.string()),
    candidate_office_state: v.nullable(v.string()),
    candidate_office_state_full: v.nullable(v.string()),
    candidate_prefix: v.nullable(v.string()),
    candidate_suffix: v.nullable(v.string()),
    category_code: v.nullable(v.string()),
    category_code_full: v.nullable(v.string()),
    comm_dt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    committee: CommitteeHistorySchema,
    committee_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
    conduit_committee_city: v.nullable(v.string()),
    conduit_committee_name: v.nullable(v.string()),
    conduit_committee_state: v.nullable(v.string()),
    conduit_committee_street1: v.nullable(v.string()),
    conduit_committee_street2: v.nullable(v.string()),
    conduit_committee_zip: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    disbursement_amount: v.nullable(v.number()),
    disbursement_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    disbursement_description: v.nullable(v.string()),
    disbursement_purpose_category: v.nullable(v.string()),
    disbursement_type: v.nullable(v.string()),
    disbursement_type_description: v.nullable(v.string()),
    election_type: v.nullable(v.string()),
    election_type_full: v.nullable(v.string()),
    entity_type: v.nullable(v.string()),
    entity_type_desc: v.nullable(v.string()),
    fec_election_type_desc: v.nullable(v.string()),
    fec_election_year: v.nullable(v.string()),
    file_number: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    filing_form: v.nullable(v.string()),
    image_number: v.string(),
    line_number: v.nullable(v.string()),
    line_number_label: v.nullable(v.string()),
    link_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    load_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    memo_code: v.nullable(v.string()),
    memo_code_full: v.nullable(v.string()),
    memo_text: v.nullable(v.string()),
    memoed_subtotal: v.boolean(),
    national_committee_nonfederal_account: v.nullable(v.string()),
    original_sub_id: v.string(),
    payee_employer: v.nullable(v.string()),
    payee_first_name: v.nullable(v.string()),
    payee_last_name: v.nullable(v.string()),
    payee_middle_name: v.nullable(v.string()),
    payee_occupation: v.nullable(v.string()),
    payee_prefix: v.nullable(v.string()),
    payee_suffix: v.nullable(v.string()),
    pdf_url: v.nullable(v.string()),
    recipient_city: v.nullable(v.string()),
    recipient_committee: CommitteeHistorySchema,
    recipient_committee_id: v.nullable(v.string()),
    recipient_name: v.nullable(v.string()),
    recipient_state: v.nullable(v.string()),
    recipient_zip: v.nullable(v.string()),
    ref_disp_excess_flg: v.nullable(v.string()),
    report_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      ),
    ),
    report_year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      ),
    ),
    schedule_type: v.nullable(v.string()),
    schedule_type_full: v.nullable(v.string()),
    semi_annual_bundled_refund: v.nullable(v.number()),
    spender_committee_designation: v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
    spender_committee_org_type: v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
    spender_committee_type: v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
    sub_id: v.string(),
    transaction_id: v.nullable(v.string()),
    two_year_transaction_period: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nThis is a two-year period that is derived from the year a transaction took place in the\nItemized Schedule A and Schedule B tables. In cases where we have the date of the transaction\n(contribution_receipt_date in schedules/schedule_a, disbursement_date in schedules/schedule_b)\nthe two_year_transaction_period is named after the ending, even-numbered year. If we do not\nhave the date  of the transaction, we fall back to using the report year (report_year in both\ntables) instead,  making the same cycle adjustment as necessary. If no transaction year is\nspecified, the results default to the most current cycle.\n',
      ),
    ),
    unused_recipient_committee_id: v.nullable(v.string()),
  }),
)

export type ScheduleB = v.InferOutput<typeof ScheduleBSchema>

export const ScheduleBByPurposeSchema = v.object({
  committee_id: v.pipe(
    v.string(),
    v.description(
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    ),
  ),
  count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nNumber of records making up the total.\n'),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    ),
  ),
  memo_count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nNumber of records making up the total.\n'),
    ),
  ),
  memo_total: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description('\nSchedule B disbursements aggregated by memoed items only\n'),
    ),
  ),
  purpose: v.pipe(v.string(), v.description('Purpose of the expenditure')),
  total: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description('\nSchedule B disbursements aggregated by non-memoed items only\n'),
    ),
  ),
})

export type ScheduleBByPurpose = v.InferOutput<typeof ScheduleBByPurposeSchema>

export const ScheduleBByPurposePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ScheduleBByPurposeSchema) }),
)

export type ScheduleBByPurposePage = v.InferOutput<typeof ScheduleBByPurposePageSchema>

export const ScheduleBByRecipientSchema = v.object({
  committee_id: v.pipe(
    v.string(),
    v.description(
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    ),
  ),
  committee_total_disbursements: v.optional(
    v.pipe(v.nullable(v.number()), v.description('Disbursements')),
  ),
  count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nNumber of records making up the total.\n'),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    ),
  ),
  memo_count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nNumber of records making up the total.\n'),
    ),
  ),
  memo_total: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description('\nSchedule B disbursements aggregated by memoed items only\n'),
    ),
  ),
  recipient_disbursement_percent: v.optional(v.number()),
  recipient_name: v.pipe(
    v.string(),
    v.description('Name of the entity receiving the disbursement'),
  ),
  total: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description('\nSchedule B disbursements aggregated by non-memoed items only\n'),
    ),
  ),
})

export type ScheduleBByRecipient = v.InferOutput<typeof ScheduleBByRecipientSchema>

export const ScheduleBByRecipientIDSchema = v.object({
  committee_id: v.pipe(
    v.string(),
    v.description(
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    ),
  ),
  committee_name: v.optional(v.string()),
  count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nNumber of records making up the total.\n'),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    ),
  ),
  memo_count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nNumber of records making up the total.\n'),
    ),
  ),
  memo_total: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description('\nSchedule B disbursements aggregated by memoed items only\n'),
    ),
  ),
  recipient_id: v.pipe(
    v.string(),
    v.description(
      'The FEC identifier should be represented here if the entity receiving the disbursement is registered with the FEC.',
    ),
  ),
  recipient_name: v.optional(v.string()),
  total: v.optional(
    v.pipe(
      v.nullable(v.number()),
      v.description('\nSchedule B disbursements aggregated by non-memoed items only\n'),
    ),
  ),
})

export type ScheduleBByRecipientID = v.InferOutput<typeof ScheduleBByRecipientIDSchema>

export const ScheduleBByRecipientIDPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ScheduleBByRecipientIDSchema) }),
)

export type ScheduleBByRecipientIDPage = v.InferOutput<typeof ScheduleBByRecipientIDPageSchema>

export const ScheduleBByRecipientPageSchema = v.partial(
  v.object({ pagination: SeekInfoSchema, results: v.array(ScheduleBByRecipientSchema) }),
)

export type ScheduleBByRecipientPage = v.InferOutput<typeof ScheduleBByRecipientPageSchema>

export const ScheduleBEfileSchema = v.object({
  amendment_indicator: v.optional(v.nullable(v.string())),
  back_reference_schedule_name: v.optional(v.nullable(v.string())),
  back_reference_transaction_id: v.optional(v.nullable(v.string())),
  beginning_image_number: v.optional(v.string()),
  beneficiary_committee_name: v.optional(v.nullable(v.string())),
  candidate_office: v.optional(v.nullable(v.string())),
  candidate_office_district: v.optional(v.nullable(v.string())),
  committee: v.optional(CommitteeHistorySchema),
  committee_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
  ),
  csv_url: v.optional(v.string()),
  disbursement_amount: v.optional(v.nullable(v.number())),
  disbursement_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  disbursement_description: v.optional(v.nullable(v.string())),
  disbursement_type: v.optional(v.nullable(v.string())),
  entity_type: v.optional(v.nullable(v.string())),
  fec_url: v.optional(v.string()),
  file_number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  filing: v.optional(EFilingsSchema),
  image_number: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
      ),
    ),
  ),
  is_notice: v.optional(v.boolean()),
  line_number: v.optional(v.nullable(v.string())),
  load_timestamp: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  memo_code: v.optional(v.nullable(v.string())),
  memo_text: v.optional(v.nullable(v.string())),
  payee_name: v.optional(v.string()),
  pdf_url: v.optional(v.string()),
  recipient_city: v.optional(v.nullable(v.string())),
  recipient_name: v.optional(v.nullable(v.string())),
  recipient_prefix: v.optional(v.nullable(v.string())),
  recipient_state: v.optional(v.nullable(v.string())),
  recipient_suffix: v.optional(v.nullable(v.string())),
  recipient_zip: v.optional(v.nullable(v.string())),
  related_line_number: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  report_type: v.optional(v.string()),
  semi_annual_bundled_refund: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  transaction_id: v.optional(v.nullable(v.string())),
})

export type ScheduleBEfile = v.InferOutput<typeof ScheduleBEfileSchema>

export const ScheduleBEfilePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ScheduleBEfileSchema) }),
)

export type ScheduleBEfilePage = v.InferOutput<typeof ScheduleBEfilePageSchema>

export const ScheduleBPageSchema = v.partial(
  v.object({ pagination: SeekInfoSchema, results: v.array(ScheduleBSchema) }),
)

export type ScheduleBPage = v.InferOutput<typeof ScheduleBPageSchema>

export const ScheduleESchema = v.partial(
  v.object({
    action_code: v.nullable(v.string()),
    action_code_full: v.nullable(v.string()),
    amendment_indicator: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Amendent types:\n    -N   new\n    -A   amendment\n    -T   terminated\n    -C   consolidated\n    -M   multi-candidate\n    -S   secondary\n\nNULL might be new or amendment. If amendment indicator is null and the filings is the first or first in a chain treat it as if it was a new. If it is not the first or first in a chain then treat the filing as an amendment.\n',
      ),
    ),
    amendment_number: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nNumber of times the report has been amended.\n'),
    ),
    back_reference_schedule_name: v.nullable(v.string()),
    back_reference_transaction_id: v.nullable(v.string()),
    candidate: v.nullable(v.string()),
    candidate_first_name: v.nullable(v.string()),
    candidate_id: v.nullable(v.string()),
    candidate_last_name: v.nullable(v.string()),
    candidate_middle_name: v.nullable(v.string()),
    candidate_name: v.pipe(
      v.nullable(v.string()),
      v.description('Name of candidate running for office'),
    ),
    candidate_office: v.pipe(
      v.nullable(v.string()),
      v.description('Federal office candidate runs for: H, S or P'),
    ),
    candidate_office_district: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      ),
    ),
    candidate_office_state: v.pipe(v.nullable(v.string()), v.description('US state or territory')),
    candidate_party: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
    candidate_prefix: v.nullable(v.string()),
    candidate_suffix: v.nullable(v.string()),
    category_code: v.nullable(v.string()),
    category_code_full: v.nullable(v.string()),
    committee: CommitteeHistorySchema,
    committee_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
    conduit_committee_city: v.nullable(v.string()),
    conduit_committee_id: v.nullable(v.string()),
    conduit_committee_name: v.nullable(v.string()),
    conduit_committee_state: v.nullable(v.string()),
    conduit_committee_street1: v.nullable(v.string()),
    conduit_committee_street2: v.nullable(v.string()),
    conduit_committee_zip: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    dissemination_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    election_type: v.pipe(
      v.nullable(v.string()),
      v.description('Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n'),
    ),
    election_type_full: v.pipe(
      v.nullable(v.string()),
      v.description('Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n'),
    ),
    expenditure_amount: v.number(),
    expenditure_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    expenditure_description: v.nullable(v.string()),
    file_number: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    filer_first_name: v.nullable(v.string()),
    filer_last_name: v.nullable(v.string()),
    filer_middle_name: v.nullable(v.string()),
    filer_prefix: v.nullable(v.string()),
    filer_suffix: v.nullable(v.string()),
    filing_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    filing_form: v.nullable(v.string()),
    image_number: v.string(),
    independent_sign_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    independent_sign_name: v.nullable(v.string()),
    is_notice: v.nullable(v.boolean()),
    line_number: v.nullable(v.string()),
    link_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    memo_code: v.nullable(v.string()),
    memo_code_full: v.nullable(v.string()),
    memo_text: v.nullable(v.string()),
    memoed_subtotal: v.boolean(),
    most_recent: v.pipe(
      v.nullable(v.boolean()),
      v.description('\nReport is either new or is the most-recently filed amendment\n'),
    ),
    notary_commission_expiration_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    notary_sign_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    notary_sign_name: v.nullable(v.string()),
    office_total_ytd: v.number(),
    original_sub_id: v.string(),
    payee_city: v.nullable(v.string()),
    payee_first_name: v.nullable(v.string()),
    payee_last_name: v.nullable(v.string()),
    payee_middle_name: v.nullable(v.string()),
    payee_name: v.nullable(v.string()),
    payee_prefix: v.nullable(v.string()),
    payee_state: v.nullable(v.string()),
    payee_street_1: v.nullable(v.string()),
    payee_street_2: v.nullable(v.string()),
    payee_suffix: v.nullable(v.string()),
    payee_zip: v.nullable(v.string()),
    pdf_url: v.nullable(v.string()),
    previous_file_number: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    report_type: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
      ),
    ),
    report_year: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
      ),
    ),
    schedule_type: v.nullable(v.string()),
    schedule_type_full: v.nullable(v.string()),
    sub_id: v.string(),
    support_oppose_indicator: v.nullable(v.string()),
    transaction_id: v.nullable(v.string()),
  }),
)

export type ScheduleE = v.InferOutput<typeof ScheduleESchema>

export const ScheduleEByCandidateSchema = v.object({
  candidate_id: v.optional(v.string()),
  candidate_name: v.optional(v.string()),
  committee_id: v.optional(v.string()),
  committee_name: v.optional(v.string()),
  count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nNumber of records making up the total.\n'),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
    ),
  ),
  support_oppose_indicator: v.pipe(
    v.string(),
    v.description(
      'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
    ),
  ),
  total: v.optional(v.pipe(v.nullable(v.number()), v.description('Sum of transactions'))),
})

export type ScheduleEByCandidate = v.InferOutput<typeof ScheduleEByCandidateSchema>

export const ScheduleEByCandidatePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ScheduleEByCandidateSchema) }),
)

export type ScheduleEByCandidatePage = v.InferOutput<typeof ScheduleEByCandidatePageSchema>

export const ScheduleEEfileSchema = v.object({
  amendment_indicator: v.optional(v.nullable(v.string())),
  back_reference_schedule_name: v.optional(v.nullable(v.string())),
  back_reference_transaction_id: v.optional(v.nullable(v.string())),
  beginning_image_number: v.optional(v.string()),
  candidate_first_name: v.optional(v.nullable(v.string())),
  candidate_id: v.optional(v.nullable(v.string())),
  candidate_middle_name: v.optional(v.nullable(v.string())),
  candidate_name: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Name of candidate running for office')),
  ),
  candidate_office: v.optional(
    v.pipe(v.nullable(v.string()), v.description('Federal office candidate runs for: H, S or P')),
  ),
  candidate_office_district: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
      ),
    ),
  ),
  candidate_office_state: v.optional(
    v.pipe(v.nullable(v.string()), v.description('US state or territory')),
  ),
  candidate_party: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
  ),
  candidate_prefix: v.optional(v.nullable(v.string())),
  candidate_suffix: v.optional(v.nullable(v.string())),
  category_code: v.optional(v.nullable(v.string())),
  committee: v.optional(CommitteeHistorySchema),
  committee_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
    ),
  ),
  csv_url: v.optional(v.string()),
  dissemination_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        '\nDate when a PAC distrubutes or disseminates an independent expenditure\nand pays for it in the same reporting period\n',
      ),
    ),
  ),
  entity_type: v.optional(v.nullable(v.string())),
  expenditure_amount: v.optional(
    v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
  ),
  expenditure_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  expenditure_description: v.optional(v.nullable(v.string())),
  fec_url: v.optional(v.string()),
  file_number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  filer_first_name: v.optional(v.nullable(v.string())),
  filer_last_name: v.optional(v.nullable(v.string())),
  filer_middle_name: v.optional(v.nullable(v.string())),
  filer_prefix: v.optional(v.nullable(v.string())),
  filer_suffix: v.optional(v.nullable(v.string())),
  filing: v.optional(EFilingsSchema),
  filing_form: v.optional(v.nullable(v.string())),
  image_number: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
      ),
    ),
  ),
  is_notice: v.optional(v.boolean()),
  line_number: v.optional(v.nullable(v.string())),
  load_timestamp: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  memo_code: v.optional(v.nullable(v.string())),
  memo_text: v.optional(v.nullable(v.string())),
  most_recent: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('\nReport is either new or is the most-recently filed amendment\n'),
    ),
  ),
  notary_sign_date: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  office_total_ytd: v.optional(
    v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
  ),
  payee_city: v.optional(v.nullable(v.string())),
  payee_first_name: v.optional(v.nullable(v.string())),
  payee_last_name: v.optional(v.nullable(v.string())),
  payee_middle_name: v.optional(v.nullable(v.string())),
  payee_name: v.optional(v.string()),
  payee_prefix: v.optional(v.nullable(v.string())),
  payee_state: v.optional(v.nullable(v.string())),
  payee_street_1: v.optional(v.nullable(v.string())),
  payee_street_2: v.optional(v.nullable(v.string())),
  payee_suffix: v.optional(v.nullable(v.string())),
  payee_zip: v.optional(v.nullable(v.string())),
  pdf_url: v.optional(v.string()),
  related_line_number: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
  ),
  report_type: v.optional(v.string()),
  support_oppose_indicator: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
      ),
    ),
  ),
  transaction_id: v.optional(v.nullable(v.string())),
})

export type ScheduleEEfile = v.InferOutput<typeof ScheduleEEfileSchema>

export const ScheduleEEfilePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(ScheduleEEfileSchema) }),
)

export type ScheduleEEfilePage = v.InferOutput<typeof ScheduleEEfilePageSchema>

export const ScheduleEPageSchema = v.partial(
  v.object({ pagination: SeekInfoSchema, results: v.array(ScheduleESchema) }),
)

export type ScheduleEPage = v.InferOutput<typeof ScheduleEPageSchema>

export const ScheduleH4Schema = v.partial(
  v.object({
    additional_description: v.nullable(v.string()),
    administrative_activity_inidcator: v.nullable(v.string()),
    administrative_voter_drive_activity_indicator: v.nullable(v.string()),
    amendment_indicator: v.nullable(v.string()),
    amendment_indicator_desc: v.nullable(v.string()),
    back_reference_schedule_id: v.nullable(v.string()),
    back_reference_transaction_id: v.nullable(v.string()),
    candidate_first_name: v.nullable(v.string()),
    candidate_id: v.pipe(
      v.nullable(v.string()),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      ),
    ),
    candidate_last_name: v.nullable(v.string()),
    candidate_name: v.pipe(
      v.nullable(v.string()),
      v.description('Name of candidate running for office'),
    ),
    candidate_office: v.nullable(v.string()),
    candidate_office_description: v.nullable(v.string()),
    candidate_office_district: v.nullable(v.string()),
    candidate_office_state: v.nullable(v.string()),
    candidate_office_state_full: v.nullable(v.string()),
    category_code: v.nullable(v.string()),
    category_code_full: v.nullable(v.string()),
    committee: CommitteeHistorySchema,
    committee_id: v.nullable(v.string()),
    conduit_committee_city: v.nullable(v.string()),
    conduit_committee_id: v.nullable(v.string()),
    conduit_committee_name: v.nullable(v.string()),
    conduit_committee_state: v.nullable(v.string()),
    conduit_committee_street1: v.nullable(v.string()),
    conduit_committee_street2: v.nullable(v.string()),
    conduit_committee_zip: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    cycle: v.nullable(v.number()),
    direct_candidate_support_activity_indicator: v.nullable(v.string()),
    disbursement_amount: v.nullable(v.number()),
    disbursement_type: v.nullable(v.string()),
    disbursement_type_full: v.nullable(v.string()),
    entity_type: v.nullable(v.string()),
    entity_type_desc: v.nullable(v.string()),
    event_amount_year_to_date: v.nullable(v.number()),
    event_purpose_category_type: v.nullable(v.string()),
    event_purpose_category_type_full: v.nullable(v.string()),
    event_purpose_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    event_purpose_description: v.nullable(v.string()),
    event_purpose_name: v.nullable(v.string()),
    exempt_activity_indicator: v.nullable(v.string()),
    federal_share: v.nullable(v.number()),
    file_number: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    filer_committee_name: v.nullable(v.string()),
    filing_form: v.nullable(v.string()),
    fundraising_activity_indicator: v.nullable(v.string()),
    general_voter_drive_activity_indicator: v.nullable(v.string()),
    image_number: v.string(),
    line_number: v.nullable(v.string()),
    link_id: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    load_date: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    memo_code: v.nullable(v.string()),
    memo_code_description: v.nullable(v.string()),
    memo_text: v.nullable(v.string()),
    nonfederal_share: v.nullable(v.number()),
    original_sub_id: v.string(),
    payee_city: v.nullable(v.string()),
    payee_first_name: v.nullable(v.string()),
    payee_last_name: v.nullable(v.string()),
    payee_middle_name: v.nullable(v.string()),
    payee_name: v.nullable(v.string()),
    payee_prefix: v.nullable(v.string()),
    payee_state: v.nullable(v.string()),
    payee_suffix: v.nullable(v.string()),
    payee_zip: v.nullable(v.string()),
    published_committee_reference_parity_check: v.nullable(v.string()),
    report_type: v.nullable(v.string()),
    report_year: v.nullable(v.number()),
    schedule_type: v.nullable(v.string()),
    schedule_type_full: v.nullable(v.string()),
    sub_id: v.string(),
    transaction_id: v.nullable(v.string()),
  }),
)

export type ScheduleH4 = v.InferOutput<typeof ScheduleH4Schema>

export const ScheduleH4PageSchema = v.partial(
  v.object({ pagination: SeekInfoSchema, results: v.array(ScheduleH4Schema) }),
)

export type ScheduleH4Page = v.InferOutput<typeof ScheduleH4PageSchema>

export const StateElectionOfficeInfoSchema = v.object({
  address_line1: v.optional(v.nullable(v.string())),
  address_line2: v.optional(v.nullable(v.string())),
  city: v.optional(v.nullable(v.string())),
  email: v.optional(v.nullable(v.string())),
  fax_number: v.optional(v.nullable(v.string())),
  mailing_address1: v.optional(v.nullable(v.string())),
  mailing_address2: v.optional(v.nullable(v.string())),
  mailing_city: v.optional(v.nullable(v.string())),
  mailing_state: v.optional(v.nullable(v.string())),
  mailing_zipcode: v.optional(v.nullable(v.string())),
  office_name: v.optional(v.nullable(v.string())),
  office_type: v.string(),
  primary_phone_number: v.optional(v.nullable(v.string())),
  secondary_phone_number: v.optional(v.nullable(v.string())),
  state: v.string(),
  state_full_name: v.optional(v.nullable(v.string())),
  website_url1: v.optional(v.nullable(v.string())),
  website_url2: v.optional(v.nullable(v.string())),
  zip_code: v.optional(v.nullable(v.string())),
})

export type StateElectionOfficeInfo = v.InferOutput<typeof StateElectionOfficeInfoSchema>

export const StateElectionOfficeInfoPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(StateElectionOfficeInfoSchema) }),
)

export type StateElectionOfficeInfoPage = v.InferOutput<typeof StateElectionOfficeInfoPageSchema>

export const TotalByOfficeSchema = v.partial(
  v.object({
    election_year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    office: v.string(),
    total_disbursements: v.number(),
    total_individual_itemized_contributions: v.number(),
    total_other_political_committee_contributions: v.number(),
    total_receipts: v.number(),
    total_transfers_from_other_authorized_committee: v.number(),
  }),
)

export type TotalByOffice = v.InferOutput<typeof TotalByOfficeSchema>

export const TotalByOfficeByPartySchema = v.partial(
  v.object({
    election_year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    office: v.string(),
    party: v.string(),
    total_disbursements: v.number(),
    total_receipts: v.number(),
  }),
)

export type TotalByOfficeByParty = v.InferOutput<typeof TotalByOfficeByPartySchema>

export const TotalByOfficeByPartyPageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(TotalByOfficeByPartySchema) }),
)

export type TotalByOfficeByPartyPage = v.InferOutput<typeof TotalByOfficeByPartyPageSchema>

export const TotalByOfficePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(TotalByOfficeSchema) }),
)

export type TotalByOfficePage = v.InferOutput<typeof TotalByOfficePageSchema>

export const TotalsCommitteeSchema = v.object({
  affiliated_committee_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('\nAffiliated committee or connected organization\n'),
    ),
  ),
  candidate_ids: v.optional(
    v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      ),
    ),
  ),
  cash_on_hand_end_period: v.optional(v.number()),
  city: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nCity of committee as reported on the Form 1\n'),
    ),
  ),
  committee_id: v.pipe(
    v.string(),
    v.description(
      "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
    ),
  ),
  committee_type: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  committee_type_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description(
        'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
      ),
    ),
  ),
  cycle: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description(
      '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    ),
  ),
  cycles: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description(
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
      ),
    ),
  ),
  cycles_has_activity: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description(
        '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
      ),
    ),
  ),
  cycles_has_financial: v.optional(
    v.pipe(
      v.nullable(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      ),
      v.description(
        "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
      ),
    ),
  ),
  debts_owed_by_committee: v.optional(v.number()),
  designation: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  designation_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(25))),
      v.description(
        'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
      ),
    ),
  ),
  disbursements: v.optional(v.number()),
  filing_frequency: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
      ),
    ),
  ),
  first_f1_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's first Form 1"),
    ),
  ),
  first_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description(
        "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
      ),
    ),
  ),
  independent_expenditures: v.optional(v.number()),
  is_active: v.optional(
    v.pipe(
      v.nullable(v.boolean()),
      v.description('\nTrue indicates that a committee is active.\n'),
    ),
  ),
  jfc_committee: v.optional(
    v.array(
      v.partial(
        v.object({
          joint_committee_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
            ),
          ),
          joint_committee_name: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.description(
              'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
            ),
          ),
        }),
      ),
    ),
  ),
  last_cycle_has_activity: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description('\nThe latest two year election cycle that the committee has filings\n'),
    ),
  ),
  last_cycle_has_financial: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.description(
        "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
      ),
    ),
  ),
  last_f1_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's most recent Form 1"),
    ),
  ),
  last_file_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.description("The day the FEC received the committee's most recent filing"),
    ),
  ),
  name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
      ),
    ),
  ),
  organization_type: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  organization_type_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
      ),
    ),
  ),
  party: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(3))),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
  ),
  party_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description(
        'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
      ),
    ),
  ),
  receipts: v.optional(v.number()),
  state: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
      v.description("\nState of the committee's address as filed on the Form 1\n"),
    ),
  ),
  state_full: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nState of committee as reported on the Form 1\n'),
    ),
  ),
  street_1: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nStreet address of committee as reported on the Form 1\n'),
    ),
  ),
  street_2: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('\nSecond line of street address of committee as reported on the Form 1\n'),
    ),
  ),
  treasurer_name: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description(
        "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
      ),
    ),
  ),
  zip: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(9))),
      v.description('\nZip code of committee as reported on the Form 1\n'),
    ),
  ),
})

export type TotalsCommittee = v.InferOutput<typeof TotalsCommitteeSchema>

export const TotalsCommitteePageSchema = v.partial(
  v.object({ pagination: OffsetInfoSchema, results: v.array(TotalsCommitteeSchema) }),
)

export type TotalsCommitteePage = v.InferOutput<typeof TotalsCommitteePageSchema>

export const ApiKeyHeaderAuthSecurityScheme = { in: 'header', name: 'X-Api-Key', type: 'apiKey' }
export const ApiKeyQueryAuthSecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const getAuditCaseIndexHandler = defineHandler({
  query: v.object({
    audit_case_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sub_category_id: v.optional(v.string(), 'all'),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    min_election_cycle: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    audit_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    q: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    max_election_cycle: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    committee_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    qq: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    committee_designation: v.optional(v.string()),
    primary_category_id: v.optional(v.string(), 'all'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ['-cycle', 'committee_name'],
    ),
  }),
})

export const getAuditCategoryIndexHandler = defineHandler({
  query: v.object({
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    primary_category_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    primary_category_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string(), 'primary_category_name'),
  }),
})

export const getAuditPrimaryCategoryIndexHandler = defineHandler({
  query: v.object({
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    primary_category_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    primary_category_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string(), 'primary_category_name'),
  }),
})

export const getCalendarDatesIndexHandler = defineHandler({
  query: v.object({
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    min_start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    calendar_category_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    min_end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    event_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    description: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort: v.optional(v.string(), '-start_date'),
    max_end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    summary: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    max_start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
})

export const getCalendarDatesExportIndexHandler = defineHandler({
  query: v.object({
    renderer: v.optional(v.picklist(['ics', 'csv']), 'ics'),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    min_start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    calendar_category_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    min_end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    event_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    description: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort: v.optional(v.string(), '-start_date'),
    max_end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    summary: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    max_start_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
})

export const getCandidateCandidateIdIndexHandler = defineHandler({
  param: v.object({ candidate_id: v.string() }),
  query: v.object({
    office: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'H', 'S', 'P'])),
      ),
    ),
    candidate_status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'C', 'F', 'N', 'P'])),
      ),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    district: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    year: v.optional(v.string()),
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    federal_funds_flag: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort: v.optional(v.string(), 'name'),
    has_raised_funds: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    election_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    incumbent_challenge: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'I', 'C', 'O'])),
      ),
    ),
    party: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
})

export const getCandidateCandidateIdCommitteesIndexHandler = defineHandler({
  param: v.object({ candidate_id: v.string() }),
  query: v.object({
    designation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      ),
    ),
    committee_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            '',
            'C',
            'D',
            'E',
            'H',
            'I',
            'N',
            'O',
            'P',
            'Q',
            'S',
            'U',
            'V',
            'W',
            'X',
            'Y',
            'Z',
          ]),
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    filing_frequency: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T'])),
      ),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    organization_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
      ),
    ),
    sort: v.optional(v.string(), 'name'),
  }),
})

export const getCandidateCandidateIdCommitteesHistoryIndexHandler = defineHandler({
  param: v.object({ candidate_id: v.string() }),
  query: v.object({
    designation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string(), '-cycle'),
  }),
})

export const getCandidateCandidateIdCommitteesHistoryCycleIndexHandler = defineHandler({
  param: v.object({
    candidate_id: v.string(),
    cycle: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    designation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string(), '-cycle'),
  }),
})

export const getCandidateCandidateIdFilingsIndexHandler = defineHandler({
  param: v.object({ candidate_id: v.string() }),
  query: v.object({
    office: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'H', 'S', 'P'])),
      ),
    ),
    file_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    form_category: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    district: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    document_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    amendment_indicator: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'N', 'A', 'T', 'C', 'M', 'S'])),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    is_amended: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    filer_type: v.optional(v.picklist(['e-file', 'paper'])),
    max_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    primary_general_indicator: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    request_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    report_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    form_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    committee_type: v.optional(v.string()),
    beginning_image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ['-receipt_date'],
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    min_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    q_filer: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    report_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    party: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    most_recent: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getCandidateCandidateIdHistoryIndexHandler = defineHandler({
  param: v.object({ candidate_id: v.string() }),
  query: v.object({
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(v.string(), '-two_year_period'),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getCandidateCandidateIdHistoryCycleIndexHandler = defineHandler({
  param: v.object({
    candidate_id: v.string(),
    cycle: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(v.string(), '-two_year_period'),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getCandidateCandidateIdTotalsIndexHandler = defineHandler({
  param: v.object({ candidate_id: v.string() }),
  query: v.object({
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string(), '-cycle'),
  }),
})

export const getCandidatesIndexHandler = defineHandler({
  query: v.object({
    office: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'H', 'S', 'P'])),
      ),
    ),
    candidate_status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'C', 'F', 'N', 'P'])),
      ),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    district: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    year: v.optional(v.string()),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    is_active_candidate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    q: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    federal_funds_flag: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_first_file_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort: v.optional(v.string(), 'name'),
    has_raised_funds: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    election_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    incumbent_challenge: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'I', 'C', 'O'])),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    max_first_file_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    party: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
})

export const getCandidatesSearchIndexHandler = defineHandler({
  query: v.object({
    office: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'H', 'S', 'P'])),
      ),
    ),
    candidate_status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'C', 'F', 'N', 'P'])),
      ),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    district: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    year: v.optional(v.string()),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    is_active_candidate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    q: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    federal_funds_flag: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_first_file_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort: v.optional(v.string(), 'name'),
    has_raised_funds: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    election_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    incumbent_challenge: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'I', 'C', 'O'])),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    max_first_file_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    party: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
})

export const getCandidatesTotalsIndexHandler = defineHandler({
  query: v.object({
    office: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'H', 'S', 'P'])),
      ),
    ),
    min_receipts: v.optional(v.string()),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    district: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    max_receipts: v.optional(v.string()),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    max_debts_owed_by_committee: v.optional(v.string()),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    min_debts_owed_by_committee: v.optional(v.string()),
    is_active_candidate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    q: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    federal_funds_flag: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    max_cash_on_hand_end_period: v.optional(v.string()),
    max_disbursements: v.optional(v.string()),
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    has_raised_funds: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    election_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    min_cash_on_hand_end_period: v.optional(v.string()),
    sort: v.optional(v.string()),
    party: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_disbursements: v.optional(v.string()),
  }),
})

export const getCandidatesTotalsAggregatesIndexHandler = defineHandler({
  query: v.object({
    office: v.optional(v.picklist(['', 'H', 'S', 'P'])),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    district: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_election_cycle: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    is_active_candidate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    max_election_cycle: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    aggregate_by: v.optional(
      v.picklist(['office', 'office-state', 'office-state-district', 'office-party']),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    election_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ['-election_year'],
    ),
    party: v.optional(v.picklist(['', 'DEM', 'REP', 'OTHER'])),
  }),
})

export const getCandidatesTotalsByOfficeIndexHandler = defineHandler({
  query: v.object({
    office: v.optional(v.picklist(['', 'H', 'S', 'P'])),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    min_election_cycle: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    is_active_candidate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    max_election_cycle: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getCandidatesTotalsByOfficeByPartyIndexHandler = defineHandler({
  query: v.object({
    office: v.optional(v.picklist(['', 'H', 'S', 'P'])),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    is_active_candidate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getCommitteeCommitteeIdIndexHandler = defineHandler({
  param: v.object({ committee_id: v.string() }),
  query: v.object({
    designation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      ),
    ),
    committee_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            '',
            'C',
            'D',
            'E',
            'H',
            'I',
            'N',
            'O',
            'P',
            'Q',
            'S',
            'U',
            'V',
            'W',
            'X',
            'Y',
            'Z',
          ]),
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    filing_frequency: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T'])),
      ),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    organization_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
      ),
    ),
    sort: v.optional(v.string(), 'name'),
  }),
})

export const getCommitteeCommitteeIdCandidatesIndexHandler = defineHandler({
  param: v.object({ committee_id: v.string() }),
  query: v.object({
    office: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'H', 'S', 'P'])),
      ),
    ),
    candidate_status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'C', 'F', 'N', 'P'])),
      ),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    district: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    year: v.optional(v.string()),
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    federal_funds_flag: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort: v.optional(v.string(), 'name'),
    has_raised_funds: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    election_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    incumbent_challenge: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'I', 'C', 'O'])),
      ),
    ),
    party: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
})

export const getCommitteeCommitteeIdCandidatesHistoryIndexHandler = defineHandler({
  param: v.object({ committee_id: v.string() }),
  query: v.object({
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(v.string(), '-two_year_period'),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getCommitteeCommitteeIdCandidatesHistoryCycleIndexHandler = defineHandler({
  param: v.object({
    committee_id: v.string(),
    cycle: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(v.string(), '-two_year_period'),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getCommitteeCommitteeIdFilingsIndexHandler = defineHandler({
  param: v.object({ committee_id: v.string() }),
  query: v.object({
    office: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'H', 'S', 'P'])),
      ),
    ),
    file_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    form_category: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    district: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    document_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    amendment_indicator: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'N', 'A', 'T', 'C', 'M', 'S'])),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    is_amended: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    filer_type: v.optional(v.picklist(['e-file', 'paper'])),
    max_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    primary_general_indicator: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    request_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    report_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    form_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    committee_type: v.optional(v.string()),
    beginning_image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ['-receipt_date'],
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    min_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    q_filer: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    report_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    party: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    most_recent: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getCommitteeCommitteeIdHistoryIndexHandler = defineHandler({
  param: v.object({ committee_id: v.string() }),
  query: v.object({
    designation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string(), '-cycle'),
  }),
})

export const getCommitteeCommitteeIdHistoryCycleIndexHandler = defineHandler({
  param: v.object({
    committee_id: v.string(),
    cycle: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    designation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string(), '-cycle'),
  }),
})

export const getCommitteeCommitteeIdReportsIndexHandler = defineHandler({
  param: v.object({ committee_id: v.string() }),
  query: v.object({
    min_debts_owed_amount: v.optional(v.string()),
    max_disbursements_amount: v.optional(v.string()),
    max_total_contributions: v.optional(v.string()),
    max_debts_owed_expenditures: v.optional(v.string()),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    max_receipts_amount: v.optional(v.string()),
    max_cash_on_hand_end_period_amount: v.optional(v.string()),
    is_amended: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    min_disbursements_amount: v.optional(v.string()),
    max_party_coordinated_expenditures: v.optional(v.string()),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    max_independent_expenditures: v.optional(v.string()),
    min_receipts_amount: v.optional(v.string()),
    min_party_coordinated_expenditures: v.optional(v.string()),
    candidate_id: v.optional(v.string()),
    beginning_image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ['-coverage_end_date'],
    ),
    min_total_contributions: v.optional(v.string()),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    min_cash_on_hand_end_period_amount: v.optional(v.string()),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    min_independent_expenditures: v.optional(v.string()),
    report_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
})

export const getCommitteeCommitteeIdTotalsIndexHandler = defineHandler({
  param: v.object({ committee_id: v.string() }),
  query: v.object({
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(v.string(), '-cycle'),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getCommitteesIndexHandler = defineHandler({
  query: v.object({
    designation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      ),
    ),
    max_first_f1_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    min_first_f1_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    filing_frequency: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T'])),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sponsor_candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    q: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    min_last_f1_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    committee_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            '',
            'C',
            'D',
            'E',
            'H',
            'I',
            'N',
            'O',
            'P',
            'Q',
            'S',
            'U',
            'V',
            'W',
            'X',
            'Y',
            'Z',
          ]),
        ),
      ),
    ),
    min_first_file_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort: v.optional(v.string(), 'name'),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    max_last_f1_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    treasurer_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    organization_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
      ),
    ),
    max_first_file_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    party: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
})

export const getCommunicationCostsIndexHandler = defineHandler({
  query: v.object({
    max_amount: v.optional(v.string()),
    max_image_number: v.optional(v.string()),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    support_oppose_indicator: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['S', 'O'])),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    line_number: v.optional(v.string()),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    min_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    min_amount: v.optional(v.string()),
    min_image_number: v.optional(v.string()),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort: v.optional(v.string()),
    max_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
})

export const getCommunicationCostsAggregatesIndexHandler = defineHandler({
  query: v.object({
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    support_oppose_indicator: v.optional(v.picklist(['S', 'O'])),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getCommunicationCostsByCandidateIndexHandler = defineHandler({
  query: v.object({
    office: v.optional(v.picklist(['house', 'senate', 'president'])),
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    district: v.optional(v.string()),
    state: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    support_oppose: v.optional(v.picklist(['S', 'O'])),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getCommunicationCostsTotalsByCandidateIndexHandler = defineHandler({
  query: v.object({
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getEfileFilingsIndexHandler = defineHandler({
  query: v.object({
    file_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    min_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    max_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    q_filer: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(v.string(), '-receipt_date'),
  }),
})

export const getEfileReportsHouseSenateIndexHandler = defineHandler({
  query: v.object({
    file_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    min_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    max_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    q_filer: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(v.string(), '-receipt_date'),
  }),
})

export const getEfileReportsPacPartyIndexHandler = defineHandler({
  query: v.object({
    file_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    min_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    max_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    q_filer: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(v.string(), '-receipt_date'),
  }),
})

export const getEfileReportsPresidentialIndexHandler = defineHandler({
  query: v.object({
    file_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    min_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    max_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    q_filer: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(v.string(), '-receipt_date'),
  }),
})

export const getElectionDatesIndexHandler = defineHandler({
  query: v.object({
    max_update_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    max_primary_general_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    min_update_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    max_create_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    min_election_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    election_party: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    election_type_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    min_create_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    min_primary_general_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    election_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    election_district: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    office_sought: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['H', 'S', 'P'])),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    max_election_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    sort: v.optional(v.string(), '-election_date'),
    election_state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
})

export const getElectioneeringIndexHandler = defineHandler({
  query: v.object({
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    max_amount: v.optional(v.string()),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    min_amount: v.optional(v.string()),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    description: v.optional(v.string()),
    sort: v.optional(v.string()),
    report_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    last_index: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    max_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
})

export const getElectioneeringAggregatesIndexHandler = defineHandler({
  query: v.object({
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getElectioneeringByCandidateIndexHandler = defineHandler({
  query: v.object({
    office: v.optional(v.picklist(['house', 'senate', 'president'])),
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    district: v.optional(v.string()),
    state: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getElectioneeringTotalsByCandidateIndexHandler = defineHandler({
  query: v.object({
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getElectionsIndexHandler = defineHandler({
  query: v.object({
    office: v.picklist(['house', 'senate', 'president']),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    district: v.optional(v.string()),
    state: v.optional(v.string()),
    cycle: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string(), '-total_receipts'),
  }),
})

export const getElectionsSearchIndexHandler = defineHandler({
  query: v.object({
    office: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['house', 'senate', 'president'])),
      ),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    district: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    zip: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ['sort_order', 'district'],
    ),
  }),
})

export const getElectionsSummaryIndexHandler = defineHandler({
  query: v.object({
    office: v.picklist(['house', 'senate', 'president']),
    cycle: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    district: v.optional(v.string()),
    state: v.optional(v.string()),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const getFilingsIndexHandler = defineHandler({
  query: v.object({
    office: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'H', 'S', 'P'])),
      ),
    ),
    file_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    form_category: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    district: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    document_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    amendment_indicator: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'N', 'A', 'T', 'C', 'M', 'S'])),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    is_amended: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    filer_type: v.optional(v.picklist(['e-file', 'paper'])),
    max_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    primary_general_indicator: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    request_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    report_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    form_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    committee_type: v.optional(v.string()),
    beginning_image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ['-receipt_date'],
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    min_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    q_filer: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    report_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    party: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    most_recent: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getLegalSearchIndexHandler = defineHandler({
  query: v.object({
    hits_returned: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    af_report_year: v.optional(v.string()),
    case_max_open_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    ao_max_issue_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    case_statutory_citation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    case_respondents: v.optional(v.string()),
    q: v.optional(v.string()),
    ao_min_issue_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    af_max_fd_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    from_hit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    af_fd_fine_amount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    type: v.optional(v.string()),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    af_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ao_requestor_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              enum: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
            }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(1),
              v.literal(2),
              v.literal(3),
              v.literal(4),
              v.literal(5),
              v.literal(6),
              v.literal(7),
              v.literal(8),
              v.literal(9),
              v.literal(10),
              v.literal(11),
              v.literal(12),
              v.literal(13),
              v.literal(14),
              v.literal(15),
              v.literal(16),
            ]),
          ),
        ),
      ),
    ),
    ao_statutory_citation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ao_entity_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    mur_type: v.optional(v.string()),
    ao_regulatory_citation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    af_committee_id: v.optional(v.string()),
    ao_requestor: v.optional(v.string()),
    case_citation_require_all: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    af_min_fd_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    ao_is_pending: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    af_rtb_fine_amount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    case_election_cycles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    ao_category: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['F', 'V', 'D', 'R', 'W', 'C', 'S'])),
      ),
    ),
    ao_citation_require_all: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    case_dispositions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    af_max_rtb_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    case_min_open_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    case_max_close_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    ao_min_request_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    ao_status: v.optional(v.string()),
    case_doc_category_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['1', '2', '3', '4', '5', '6'])),
      ),
    ),
    af_min_rtb_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    ao_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    case_regulatory_citation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    ao_no: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    case_min_close_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    sort: v.optional(v.string()),
    ao_max_request_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    case_no: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
})

export const getNamesAuditCandidatesIndexHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    q: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
})

export const getNamesAuditCommitteesIndexHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    q: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
})

export const getNamesCandidatesIndexHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    q: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
})

export const getNamesCommitteesIndexHandler = defineHandler({
  query: v.object({
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    q: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
})

export const getOperationsLogIndexHandler = defineHandler({
  query: v.object({
    max_coverage_end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    amendment_indicator: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    max_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    min_transaction_data_complete_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    form_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    max_transaction_data_complete_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    beginning_image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    min_coverage_end_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    sort: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ['-report_year'],
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    min_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    candidate_committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    report_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    report_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    status_num: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['0', '1'])),
      ),
    ),
  }),
})

export const getPresidentialContributionsByCandidateIndexHandler = defineHandler({
  query: v.object({
    contributor_state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string(), '-net_receipts'),
  }),
})

export const getPresidentialContributionsBySizeIndexHandler = defineHandler({
  query: v.object({
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    size: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 200, 500, 1000, 2000] }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(200),
              v.literal(500),
              v.literal(1000),
              v.literal(2000),
            ]),
          ),
        ),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string(), 'size'),
  }),
})

export const getPresidentialContributionsByStateIndexHandler = defineHandler({
  query: v.object({
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string(), '-contribution_receipt_amount'),
  }),
})

export const getPresidentialCoverageEndDateIndexHandler = defineHandler({
  query: v.object({
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string(), 'candidate_id'),
  }),
})

export const getPresidentialFinancialSummaryIndexHandler = defineHandler({
  query: v.object({
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string(), '-net_receipts'),
  }),
})

export const getRadAnalystIndexHandler = defineHandler({
  query: v.object({
    min_assignment_update_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    max_assignment_update_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    analyst_short_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    title: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    telephone_ext: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    analyst_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getReportingDatesIndexHandler = defineHandler({
  query: v.object({
    max_update_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    max_due_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    min_create_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    min_due_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    min_update_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    max_create_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(v.string(), '-due_date'),
    report_year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    report_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
})

export const getReportsEntityTypeIndexHandler = defineHandler({
  param: v.object({
    entity_type: v.picklist(['presidential', 'pac-party', 'house-senate', 'ie-only']),
  }),
  query: v.object({
    min_debts_owed_amount: v.optional(v.string()),
    max_debts_owed_expenditures: v.optional(v.string()),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    year: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    max_cash_on_hand_end_period_amount: v.optional(v.string()),
    filer_type: v.optional(v.picklist(['e-file', 'paper'])),
    max_party_coordinated_expenditures: v.optional(v.string()),
    q_spender: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    max_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    max_independent_expenditures: v.optional(v.string()),
    min_party_coordinated_expenditures: v.optional(v.string()),
    committee_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    min_total_contributions: v.optional(v.string()),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    min_cash_on_hand_end_period_amount: v.optional(v.string()),
    min_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    min_independent_expenditures: v.optional(v.string()),
    q_filer: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    max_disbursements_amount: v.optional(v.string()),
    max_total_contributions: v.optional(v.string()),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    amendment_indicator: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'N', 'A', 'T', 'C', 'M', 'S'])),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    max_receipts_amount: v.optional(v.string()),
    is_amended: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    min_disbursements_amount: v.optional(v.string()),
    min_receipts_amount: v.optional(v.string()),
    candidate_id: v.optional(v.string()),
    beginning_image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      ['-coverage_end_date'],
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    report_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    most_recent: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getSchedulesScheduleAIndexHandler = defineHandler({
  query: v.object({
    max_load_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    max_amount: v.optional(v.string()),
    max_image_number: v.optional(v.string()),
    contributor_occupation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    recipient_committee_designation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    is_individual: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    line_number: v.optional(v.string()),
    contributor_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['individual', 'committee'])),
      ),
    ),
    recipient_committee_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            '',
            'C',
            'D',
            'E',
            'H',
            'I',
            'N',
            'O',
            'P',
            'Q',
            'S',
            'U',
            'V',
            'W',
            'X',
            'Y',
            'Z',
          ]),
        ),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    contributor_zip: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    contributor_city: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    last_index: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    last_contribution_receipt_amount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    contributor_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    recipient_committee_org_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
      ),
    ),
    contributor_state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort: v.optional(v.string(), '-contribution_receipt_date'),
    two_year_transaction_period: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    min_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    contributor_employer: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_load_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    last_contribution_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    min_image_number: v.optional(v.string()),
    contributor_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_amount: v.optional(v.string()),
    max_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
})

export const getSchedulesScheduleAByEmployerIndexHandler = defineHandler({
  query: v.object({
    employer: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getSchedulesScheduleAByOccupationIndexHandler = defineHandler({
  query: v.object({
    occupation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getSchedulesScheduleABySizeIndexHandler = defineHandler({
  query: v.object({
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    size: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 200, 500, 1000, 2000] }),
            v.transform((input) => Number(input)),
            v.union([
              v.literal(0),
              v.literal(200),
              v.literal(500),
              v.literal(1000),
              v.literal(2000),
            ]),
          ),
        ),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getSchedulesScheduleABySizeByCandidateIndexHandler = defineHandler({
  query: v.object({
    candidate_id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cycle: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getSchedulesScheduleAByStateIndexHandler = defineHandler({
  query: v.object({
    hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string(), '-total'),
  }),
})

export const getSchedulesScheduleAByStateByCandidateIndexHandler = defineHandler({
  query: v.object({
    candidate_id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cycle: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getSchedulesScheduleAByStateByCandidateTotalsIndexHandler = defineHandler({
  query: v.object({
    candidate_id: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cycle: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getSchedulesScheduleAByStateTotalsIndexHandler = defineHandler({
  query: v.object({
    committee_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string(), 'cycle'),
  }),
})

export const getSchedulesScheduleAByZipIndexHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    zip: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getSchedulesScheduleAEfileIndexHandler = defineHandler({
  query: v.object({
    max_amount: v.optional(v.string()),
    contributor_occupation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    max_image_number: v.optional(v.string()),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    line_number: v.optional(v.string()),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    contributor_city: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    contributor_state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort: v.optional(v.string(), '-contribution_receipt_date'),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    contributor_employer: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    contributor_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_image_number: v.optional(v.string()),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_amount: v.optional(v.string()),
    max_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
})

export const getSchedulesScheduleASubIdIndexHandler = defineHandler({
  param: v.object({ sub_id: v.string() }),
  query: v.object({
    max_load_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    max_amount: v.optional(v.string()),
    max_image_number: v.optional(v.string()),
    contributor_occupation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    recipient_committee_designation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    is_individual: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    line_number: v.optional(v.string()),
    contributor_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['individual', 'committee'])),
      ),
    ),
    recipient_committee_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            '',
            'C',
            'D',
            'E',
            'H',
            'I',
            'N',
            'O',
            'P',
            'Q',
            'S',
            'U',
            'V',
            'W',
            'X',
            'Y',
            'Z',
          ]),
        ),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    contributor_zip: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    contributor_city: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    last_index: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    last_contribution_receipt_amount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    contributor_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    recipient_committee_org_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
      ),
    ),
    contributor_state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort: v.optional(v.string(), '-contribution_receipt_date'),
    two_year_transaction_period: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    min_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    contributor_employer: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_load_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    last_contribution_receipt_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    min_image_number: v.optional(v.string()),
    contributor_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_amount: v.optional(v.string()),
    max_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
})

export const getSchedulesScheduleBIndexHandler = defineHandler({
  query: v.object({
    disbursement_description: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    max_amount: v.optional(v.string()),
    max_image_number: v.optional(v.string()),
    image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    last_disbursement_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    line_number: v.optional(v.string()),
    spender_committee_designation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      ),
    ),
    last_disbursement_amount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    last_index: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    spender_committee_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            '',
            'C',
            'D',
            'E',
            'H',
            'I',
            'N',
            'O',
            'P',
            'Q',
            'S',
            'U',
            'V',
            'W',
            'X',
            'Y',
            'Z',
          ]),
        ),
      ),
    ),
    sort: v.optional(v.string(), '-disbursement_date'),
    two_year_transaction_period: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    min_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    disbursement_purpose_category: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    recipient_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    recipient_state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    recipient_city: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_image_number: v.optional(v.string()),
    spender_committee_org_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    recipient_committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_amount: v.optional(v.string()),
    max_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
})

export const getSchedulesScheduleBByPurposeIndexHandler = defineHandler({
  query: v.object({
    purpose: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getSchedulesScheduleBByRecipientIndexHandler = defineHandler({
  query: v.object({
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    recipient_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getSchedulesScheduleBByRecipientIdIndexHandler = defineHandler({
  query: v.object({
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    recipient_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getSchedulesScheduleBEfileIndexHandler = defineHandler({
  query: v.object({
    disbursement_description: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    max_amount: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(v.string(), '-disbursement_date'),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    recipient_state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    recipient_city: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_amount: v.optional(v.string()),
    max_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
})

export const getSchedulesScheduleBSubIdIndexHandler = defineHandler({
  param: v.object({ sub_id: v.string() }),
  query: v.object({
    disbursement_description: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    max_amount: v.optional(v.string()),
    max_image_number: v.optional(v.string()),
    image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    last_disbursement_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    line_number: v.optional(v.string()),
    spender_committee_designation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'A', 'J', 'P', 'U', 'B', 'D'])),
      ),
    ),
    last_disbursement_amount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    last_index: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    spender_committee_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            '',
            'C',
            'D',
            'E',
            'H',
            'I',
            'N',
            'O',
            'P',
            'Q',
            'S',
            'U',
            'V',
            'W',
            'X',
            'Y',
            'Z',
          ]),
        ),
      ),
    ),
    sort: v.optional(v.string(), '-disbursement_date'),
    two_year_transaction_period: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    min_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    disbursement_purpose_category: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    recipient_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    recipient_state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    recipient_city: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_image_number: v.optional(v.string()),
    spender_committee_org_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    recipient_committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_amount: v.optional(v.string()),
    max_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
})

export const getSchedulesScheduleCIndexHandler = defineHandler({
  query: v.object({
    min_incurred_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    candidate_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    max_amount: v.optional(v.string()),
    max_image_number: v.optional(v.string()),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    line_number: v.optional(v.string()),
    max_incurred_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    last_index: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    loan_source_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    sort: v.optional(v.string(), '-incurred_date'),
    max_payment_to_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    min_payment_to_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    min_image_number: v.optional(v.string()),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_amount: v.optional(v.string()),
  }),
})

export const getSchedulesScheduleCSubIdIndexHandler = defineHandler({
  param: v.object({ sub_id: v.string() }),
  query: v.object({
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(v.string()),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getSchedulesScheduleDIndexHandler = defineHandler({
  query: v.object({
    creditor_debtor_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    max_image_number: v.optional(v.string()),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    max_amount_outstanding_beginning: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    min_payment_period: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    max_amount_incurred: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    nature_of_debt: v.optional(v.string()),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    max_amount_outstanding_close: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    min_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_amount_outstanding_close: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    max_payment_period: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    min_image_number: v.optional(v.string()),
    min_amount_incurred: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort: v.optional(v.string(), 'load_date'),
    min_amount_outstanding_beginning: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    max_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
})

export const getSchedulesScheduleDSubIdIndexHandler = defineHandler({
  param: v.object({ sub_id: v.string() }),
  query: v.object({
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(v.string(), 'load_date'),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getSchedulesScheduleEIndexHandler = defineHandler({
  query: v.object({
    max_dissemination_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    payee_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    q_spender: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    last_index: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    min_dissemination_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    candidate_office_state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    filing_form: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    max_amount: v.optional(v.string()),
    max_image_number: v.optional(v.string()),
    min_filing_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    support_oppose_indicator: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['S', 'O'])),
      ),
    ),
    candidate_office: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'H', 'S', 'P'])),
      ),
    ),
    is_notice: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
    ),
    line_number: v.optional(v.string()),
    last_expenditure_amount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    last_expenditure_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    last_office_total_ytd: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({
          type: 'number',
          minimum: -3.4028234663852886e38,
          maximum: 3.4028234663852886e38,
        }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
    ),
    last_support_oppose_indicator: v.optional(v.string()),
    min_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    candidate_party: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_image_number: v.optional(v.string()),
    max_filing_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    candidate_office_district: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_amount: v.optional(v.string()),
    image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort: v.optional(v.string(), '-expenditure_date'),
    max_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    most_recent: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getSchedulesScheduleEByCandidateIndexHandler = defineHandler({
  query: v.object({
    office: v.optional(v.picklist(['house', 'senate', 'president'])),
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    district: v.optional(v.string()),
    state: v.optional(v.string()),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    support_oppose: v.optional(v.picklist(['S', 'O'])),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getSchedulesScheduleEEfileIndexHandler = defineHandler({
  query: v.object({
    spender_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    min_expenditure_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    max_dissemination_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    support_oppose_indicator: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['S', 'O'])),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    candidate_office: v.optional(v.picklist(['', 'H', 'S', 'P'])),
    is_notice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    payee_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    candidate_search: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    max_expenditure_amount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    min_dissemination_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    min_filed_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    candidate_office_state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    max_filed_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    min_expenditure_amount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    candidate_party: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    max_expenditure_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    filing_form: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    candidate_office_district: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort: v.optional(v.string(), '-expenditure_date'),
    most_recent: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
})

export const getSchedulesScheduleETotalsByCandidateIndexHandler = defineHandler({
  query: v.object({
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    election_full: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort: v.optional(v.string()),
  }),
})

export const getSchedulesScheduleFIndexHandler = defineHandler({
  query: v.object({
    max_amount: v.optional(v.string()),
    max_image_number: v.optional(v.string()),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    line_number: v.optional(v.string()),
    payee_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    min_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    min_amount: v.optional(v.string()),
    min_image_number: v.optional(v.string()),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    image_number: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort: v.optional(v.string(), 'expenditure_date'),
    max_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
})

export const getSchedulesScheduleFSubIdIndexHandler = defineHandler({
  param: v.object({ sub_id: v.string() }),
  query: v.object({
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getStateElectionOfficeIndexHandler = defineHandler({
  query: v.object({
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    state: v.string(),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(v.string()),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getTotalsByEntityIndexHandler = defineHandler({
  query: v.object({
    cycle: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort: v.optional(v.string(), 'end_date'),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const getTotalsEntityTypeIndexHandler = defineHandler({
  param: v.object({
    entity_type: v.picklist([
      'presidential',
      'pac',
      'party',
      'pac-party',
      'house-senate',
      'ie-only',
    ]),
  }),
  query: v.object({
    max_first_f1_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    min_receipts: v.optional(v.string()),
    cycle: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    filing_frequency: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T'])),
      ),
    ),
    max_receipts: v.optional(v.string()),
    sort_hide_null: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_nulls_last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    min_last_debts_owed_by_committee: v.optional(v.string()),
    max_last_cash_on_hand_end_period: v.optional(v.string()),
    treasurer_name: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sponsor_candidate_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    per_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    max_disbursements: v.optional(v.string()),
    committee_state: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    committee_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    max_last_debts_owed_by_committee: v.optional(v.string()),
    committee_id: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    api_key: v.optional(v.string(), 'DEMO_KEY'),
    committee_designation: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort_null_only: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    min_first_f1_date: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    organization_type: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['', 'C', 'L', 'M', 'T', 'V', 'W'])),
      ),
    ),
    sort: v.optional(v.string(), '-cycle'),
    min_disbursements: v.optional(v.string()),
    min_last_cash_on_hand_end_period: v.optional(v.string()),
  }),
})
