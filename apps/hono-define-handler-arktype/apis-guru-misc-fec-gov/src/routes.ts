import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AuditCandidateSearchSchema = type({ 'id?': 'string', 'name?': 'string' })

export type AuditCandidateSearch = typeof AuditCandidateSearchSchema.infer

export const AuditCandidateSearchListSchema = type({
  'results?': type(AuditCandidateSearchSchema).array(),
})

export type AuditCandidateSearchList = typeof AuditCandidateSearchListSchema.infer

export const AuditCaseSubCategorySchema = type({
  'sub_category_id?': 'string',
  'sub_category_name?': 'string',
})

export type AuditCaseSubCategory = typeof AuditCaseSubCategorySchema.infer

export const AuditCaseCategoryRelationSchema = type({
  'primary_category_id?': 'string',
  'primary_category_name?': 'string',
  'sub_category_list?': type(AuditCaseSubCategorySchema).array(),
})

export type AuditCaseCategoryRelation = typeof AuditCaseCategoryRelationSchema.infer

export const AuditCaseSchema = type({
  'audit_case_id?': 'string',
  'audit_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'candidate_id?': 'string',
  'candidate_name?': 'string',
  'committee_description?': 'string',
  'committee_designation?': 'string',
  'committee_id?': 'string',
  'committee_name?': 'string',
  'committee_type?': 'string',
  'cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'far_release_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'link_to_report?': type('string | null').describe('\nURL for retrieving the PDF document\n'),
  'primary_category_list?': type(AuditCaseCategoryRelationSchema).array(),
})

export type AuditCase = typeof AuditCaseSchema.infer

export const OffsetInfoSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type OffsetInfo = typeof OffsetInfoSchema.infer

export const AuditCaseCategoryRelationPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(AuditCaseCategoryRelationSchema).array(),
})

export type AuditCaseCategoryRelationPage = typeof AuditCaseCategoryRelationPageSchema.infer

export const AuditCasePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(AuditCaseSchema).array(),
})

export type AuditCasePage = typeof AuditCasePageSchema.infer

export const AuditCaseSubCategoryPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(AuditCaseSubCategorySchema).array(),
})

export type AuditCaseSubCategoryPage = typeof AuditCaseSubCategoryPageSchema.infer

export const AuditCategoryRelationSchema = type({
  'sub_category_id?': 'string',
  'sub_category_name?': 'string',
})

export type AuditCategoryRelation = typeof AuditCategoryRelationSchema.infer

export const AuditCategorySchema = type({
  'primary_category_id?': 'string',
  'primary_category_name?': 'string',
  'sub_category_list?': type(AuditCategoryRelationSchema).array(),
})

export type AuditCategory = typeof AuditCategorySchema.infer

export const AuditCategoryPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(AuditCategorySchema).array(),
})

export type AuditCategoryPage = typeof AuditCategoryPageSchema.infer

export const AuditCategoryRelationPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(AuditCategoryRelationSchema).array(),
})

export type AuditCategoryRelationPage = typeof AuditCategoryRelationPageSchema.infer

export const AuditCommitteeSearchSchema = type({ 'id?': 'string', 'name?': 'string' })

export type AuditCommitteeSearch = typeof AuditCommitteeSearchSchema.infer

export const AuditCommitteeSearchListSchema = type({
  'results?': type(AuditCommitteeSearchSchema).array(),
})

export type AuditCommitteeSearchList = typeof AuditCommitteeSearchListSchema.infer

export const AuditPrimaryCategorySchema = type({
  'primary_category_id?': 'string',
  'primary_category_name?': 'string',
})

export type AuditPrimaryCategory = typeof AuditPrimaryCategorySchema.infer

export const AuditPrimaryCategoryPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(AuditPrimaryCategorySchema).array(),
})

export type AuditPrimaryCategoryPage = typeof AuditPrimaryCategoryPageSchema.infer

export const BaseF3FilingSchema = type({
  'amended_address?': 'string | null',
  'amended_by?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'amendment?': 'string | null',
  'amendment_chain?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'beginning_image_number?': 'string',
  'candidate_first_name?': 'string | null',
  'candidate_id?': 'string | null',
  'candidate_last_name?': 'string | null',
  'candidate_middle_name?': 'string | null',
  'candidate_name?': 'string',
  'candidate_prefix?': 'string | null',
  'candidate_suffix?': 'string | null',
  'cash_on_hand_beginning_period?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'city?': 'string | null',
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_name?': type('string | null').describe(
    'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
  ),
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'csv_url?': 'string',
  'district?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'document_description?': 'string',
  'election_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'election_state?': 'string | null',
  'f3z1?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'fec_file_id?': 'string',
  'fec_url?': 'string',
  'file_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'general_election?': 'string | null',
  'is_amended?': 'boolean',
  'most_recent?': 'boolean',
  'most_recent_filing?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pdf_url?': 'string',
  'prefix?': 'string | null',
  'primary_election?': 'string | null',
  'receipt_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'report?': 'string | null',
  'report_type?': 'string | null',
  'report_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rpt_pgi?': type('string | null').describe(
    'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
  ),
  'runoff_election?': 'string | null',
  'sign_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'special_election?': 'string | null',
  'state?': 'string | null',
  'street_1?': 'string | null',
  'street_2?': 'string | null',
  'suffix?': 'string | null',
  'summary_lines?': 'string',
  'treasurer_first_name?': 'string | null',
  'treasurer_last_name?': 'string | null',
  'treasurer_middle_name?': 'string | null',
  'treasurer_name?': 'string',
  'zip?': 'string | null',
})

export type BaseF3Filing = typeof BaseF3FilingSchema.infer

export const BaseF3FilingPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(BaseF3FilingSchema).array(),
})

export type BaseF3FilingPage = typeof BaseF3FilingPageSchema.infer

export const BaseF3PFilingSchema = type({
  'amended_by?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'amendment?': 'string | null',
  'amendment_chain?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'beginning_image_number?': 'string',
  'cash_on_hand_beginning_period?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'cash_on_hand_end_period?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'city?': 'string | null',
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_name?': type('string | null').describe(
    'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
  ),
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'csv_url?': 'string',
  'debts_owed_by_committee?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'debts_owed_to_committee?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'document_description?': 'string',
  'election_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'election_state?': 'string | null',
  'expenditure_subject_to_limits?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'fec_file_id?': 'string',
  'fec_url?': 'string',
  'file_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'general_election?': 'string | null',
  'is_amended?': 'boolean',
  'most_recent?': 'boolean',
  'most_recent_filing?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'net_contributions_cycle_to_date?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'net_operating_expenditures_cycle_to_date?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'pdf_url?': 'string',
  'prefix?': 'string | null',
  'primary_election?': 'string | null',
  'receipt_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'report?': 'string | null',
  'report_type?': 'string | null',
  'report_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rpt_pgi?': type('string | null').describe(
    'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
  ),
  'sign_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'state?': 'string | null',
  'street_1?': 'string | null',
  'street_2?': 'string | null',
  'subtotal_summary_period?': 'string | null',
  'suffix?': 'string | null',
  'summary_lines?': 'string',
  'treasurer_first_name?': 'string | null',
  'treasurer_last_name?': 'string | null',
  'treasurer_middle_name?': 'string | null',
  'treasurer_name?': 'string',
  'zip?': 'string | null',
})

export type BaseF3PFiling = typeof BaseF3PFilingSchema.infer

export const BaseF3PFilingPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(BaseF3PFilingSchema).array(),
})

export type BaseF3PFilingPage = typeof BaseF3PFilingPageSchema.infer

export const BaseF3XFilingSchema = type({
  'amend_address?': 'string | null',
  'amended_by?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'amendment?': 'string | null',
  'amendment_chain?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'beginning_image_number?': 'string',
  'city?': 'string | null',
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_name?': type('string | null').describe(
    'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
  ),
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'csv_url?': 'string',
  'document_description?': 'string',
  'election_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'election_state?': 'string | null',
  'fec_file_id?': 'string',
  'fec_url?': 'string',
  'file_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'is_amended?': 'boolean',
  'most_recent?': 'boolean',
  'most_recent_filing?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pdf_url?': 'string',
  'qualified_multicandidate_committee?': 'string | null',
  'receipt_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'report?': 'string | null',
  'report_type?': 'string | null',
  'report_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rpt_pgi?': type('string | null').describe(
    'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
  ),
  'sign_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'state?': 'string | null',
  'street_1?': 'string | null',
  'street_2?': 'string | null',
  'summary_lines?': 'string',
  'zip?': 'string | null',
})

export type BaseF3XFiling = typeof BaseF3XFilingSchema.infer

export const BaseF3XFilingPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(BaseF3XFilingSchema).array(),
})

export type BaseF3XFilingPage = typeof BaseF3XFilingPageSchema.infer

export const CCTotalsByCandidateSchema = type({
  'candidate_id?': 'string',
  'cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'support_oppose_indicator?': 'string',
  'total?': 'number',
})

export type CCTotalsByCandidate = typeof CCTotalsByCandidateSchema.infer

export const CCTotalsByCandidatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CCTotalsByCandidateSchema).array(),
})

export type CCTotalsByCandidatePage = typeof CCTotalsByCandidatePageSchema.infer

export const CalendarDateSchema = type({
  'all_day?': 'boolean | null',
  'calendar_category_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    '\nEach type of event has a calendar category with an integer id. Options are: Open Meetings: 32, Executive Sessions: 39, Public Hearings: 40,\nConferences: 33, Roundtables: 34, Election Dates: 36, Federal Holidays: 37, FEA Periods: 38, Commission Meetings: 20,\nReporting Deadlines: 21, Conferences and Outreach: 22, AOs and Rules: 23, Other: 24, Quarterly: 25, Monthly: 26,\nPre and Post-Elections: 27, EC Periods:28, and IE Periods: 29\n',
  ),
  'category?': type('string | null').describe(
    '\nEach type of event has a calendar category with an integer id. Options are: Open Meetings: 32, Executive Sessions: 39, Public Hearings: 40,\nConferences: 33, Roundtables: 34, Election Dates: 36, Federal Holidays: 37, FEA Periods: 38, Commission Meetings: 20,\nReporting Deadlines: 21, Conferences and Outreach: 22, AOs and Rules: 23, Other: 24, Quarterly: 25, Monthly: 26,\nPre and Post-Elections: 27, EC Periods:28, and IE Periods: 29\n',
  ),
  'description?': 'string',
  'end_date?': 'string',
  'event_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An unique ID for an event. Useful for downloading a single event to your calendar. This ID is not a permanent, persistent ID.',
  ),
  'location?': type('string | null').describe('\nCan be state address or room.\n'),
  'start_date?': 'string',
  'state?': type('string[] | null').describe(
    'The state field only applies to election dates and reporting deadlines, reporting periods and all other dates do not have the array of states to filter on',
  ),
  'summary?': 'string',
  'url?': type('string | null').describe('\nA url for that event\n'),
})

export type CalendarDate = typeof CalendarDateSchema.infer

export const CalendarDatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CalendarDateSchema).array(),
})

export type CalendarDatePage = typeof CalendarDatePageSchema.infer

export const CandidateSchema = type({
  'active_through?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
  ),
  'candidate_id?': type('string | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  'candidate_inactive?': type('boolean | null').describe(
    ' Candidates who are actively seeking office. If no value is specified, all candidates\nare returned. When True is specified, only active candidates are returned. When False is\nspecified, only inactive candidates are returned.\n',
  ),
  'candidate_status?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    ),
  'cycles?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .or('null')
    .describe(
      '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    ),
  'district?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe(
      'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    ),
  'district_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
  ),
  'election_districts?': type('string[] | null').describe(
    'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
  ),
  'election_years?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  )
    .or('null')
    .describe('Years in which a candidate ran for office.'),
  'federal_funds_flag?': 'boolean',
  'first_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
    ),
  'has_raised_funds?': 'boolean',
  'inactive_election_years?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  )
    .or('null')
    .describe('inactive years'),
  'incumbent_challenge?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
    ),
  'incumbent_challenge_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('Explains if the candidate is an incumbent, a challenger, or if the seat is open.'),
  'last_f2_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the candidate's most recent Form 2"),
  'last_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the candidate's most recent filing"),
  'load_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
    ),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('Name of candidate running for office'),
  'office?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe('Federal office candidate runs for: H, S or P'),
  'office_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
    ),
  )
    .or('null')
    .describe('Federal office candidate runs for: House, Senate or presidential'),
  'party?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
    ),
  )
    .or('null')
    .describe(
      'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    ),
  'party_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Party affiliated with a candidate or committee'),
  'principal_committees?': type(
    type({
      'affiliated_committee_name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      )
        .or('null')
        .describe('\nAffiliated committee or connected organization\n'),
      'candidate_ids?': type('string[] | null').describe(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      ),
      committee_id: type('string').describe(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
      'committee_type?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
        ),
      )
        .or('null')
        .describe(
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        ),
      'committee_type_full?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe(
          'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
        ),
      'cycles?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
        .or('null')
        .describe(
          '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
        ),
      'designation?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
        ),
      )
        .or('null')
        .describe(
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        ),
      'designation_full?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
        ),
      )
        .or('null')
        .describe(
          'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
        ),
      'filing_frequency?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
        ),
      )
        .or('null')
        .describe(
          'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
        ),
      'first_f1_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe("The day the FEC received the committee's first Form 1"),
      'first_file_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe(
          "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
        ),
      'last_f1_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe("The day the FEC received the committee's most recent Form 1"),
      'last_file_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe("The day the FEC received the committee's most recent filing"),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      )
        .or('null')
        .describe(
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        ),
      'organization_type?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
        ),
      )
        .or('null')
        .describe(
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        ),
      'organization_type_full?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      )
        .or('null')
        .describe(
          'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
        ),
      'party?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
        ),
      )
        .or('null')
        .describe(
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        ),
      'party_full?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe(
          'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
        ),
      'state?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
        ),
      )
        .or('null')
        .describe("\nState of the committee's address as filed on the Form 1\n"),
      'treasurer_name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      )
        .or('null')
        .describe(
          "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
        ),
    }),
  ).array(),
  'state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe('US state or territory where a candidate runs for office'),
})

export type Candidate = typeof CandidateSchema.infer

export const CandidateCommitteeTotalsHouseSenateSchema = type({
  'all_other_loans?': 'number | null',
  'candidate_contribution?': 'number | null',
  candidate_election_year: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  ),
  candidate_id: type('string').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  'contribution_refunds?': 'number | null',
  'contributions?': type('number | null').describe('Contribution'),
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  ),
  'disbursements?': type('number | null').describe('Disbursements'),
  election_full: 'boolean',
  'exempt_legal_accounting_disbursement?': 'number | null',
  'federal_funds?': 'number | null',
  'fundraising_disbursements?': 'number | null',
  'individual_contributions?': 'number | null',
  'individual_itemized_contributions?': type('number | null').describe(
    'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
  ),
  'individual_unitemized_contributions?': type('number | null').describe(
    'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
  ),
  'last_beginning_image_number?': 'string',
  'last_cash_on_hand_end_period?': 'number',
  'last_debts_owed_by_committee?': 'number | null',
  'last_debts_owed_to_committee?': 'number | null',
  'last_net_contributions?': 'number | null',
  'last_net_operating_expenditures?': 'number | null',
  'last_report_type_full?': 'string | null',
  'last_report_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'loan_repayments?': 'number | null',
  'loan_repayments_candidate_loans?': 'number | null',
  'loan_repayments_other_loans?': 'number | null',
  'loans?': 'number | null',
  'loans_made_by_candidate?': 'number | null',
  'net_contributions?': 'number | null',
  'net_operating_expenditures?': 'number | null',
  'offsets_to_fundraising_expenditures?': 'number | null',
  'offsets_to_legal_accounting?': 'number | null',
  'offsets_to_operating_expenditures?': 'number | null',
  'operating_expenditures?': 'number | null',
  'other_disbursements?': 'number | null',
  'other_political_committee_contributions?': 'number | null',
  'other_receipts?': 'number | null',
  'political_party_committee_contributions?': 'number | null',
  'receipts?': 'number | null',
  'refunded_individual_contributions?': 'number | null',
  'refunded_other_political_committee_contributions?': 'number | null',
  'refunded_political_party_committee_contributions?': 'number | null',
  'total_offsets_to_operating_expenditures?': 'number | null',
  'transaction_coverage_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'transfers_from_other_authorized_committee?': 'number | null',
  'transfers_to_other_authorized_committee?': 'number | null',
})

export type CandidateCommitteeTotalsHouseSenate =
  typeof CandidateCommitteeTotalsHouseSenateSchema.infer

export const CandidateCommitteeTotalsHouseSenatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CandidateCommitteeTotalsHouseSenateSchema).array(),
})

export type CandidateCommitteeTotalsHouseSenatePage =
  typeof CandidateCommitteeTotalsHouseSenatePageSchema.infer

export const CandidateCommitteeTotalsPresidentialSchema = type({
  'candidate_contribution?': 'number | null',
  candidate_election_year: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  ),
  candidate_id: type('string').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  'contribution_refunds?': 'number | null',
  'contributions?': type('number | null').describe('Contribution'),
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  ),
  'disbursements?': type('number | null').describe('Disbursements'),
  election_full: 'boolean',
  'exempt_legal_accounting_disbursement?': 'number | null',
  'federal_funds?': 'number | null',
  'fundraising_disbursements?': 'number | null',
  'individual_contributions?': 'number | null',
  'individual_itemized_contributions?': type('number | null').describe(
    'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
  ),
  'individual_unitemized_contributions?': type('number | null').describe(
    'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
  ),
  'last_beginning_image_number?': 'string',
  'last_cash_on_hand_end_period?': 'number',
  'last_debts_owed_by_committee?': 'number | null',
  'last_debts_owed_to_committee?': 'number | null',
  'last_report_type_full?': 'string | null',
  'last_report_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'loan_repayments_made?': 'number | null',
  'loans_received?': 'number | null',
  'loans_received_from_candidate?': 'number | null',
  'net_contributions?': 'number | null',
  'net_operating_expenditures?': 'number | null',
  'offsets_to_fundraising_expenditures?': 'number | null',
  'offsets_to_legal_accounting?': 'number | null',
  'offsets_to_operating_expenditures?': 'number | null',
  'operating_expenditures?': 'number | null',
  'other_disbursements?': 'number | null',
  'other_loans_received?': 'number | null',
  'other_political_committee_contributions?': 'number | null',
  'other_receipts?': 'number | null',
  'political_party_committee_contributions?': 'number | null',
  'receipts?': 'number | null',
  'refunded_individual_contributions?': 'number | null',
  'refunded_other_political_committee_contributions?': 'number | null',
  'refunded_political_party_committee_contributions?': 'number | null',
  'repayments_loans_made_by_candidate?': 'number | null',
  'repayments_other_loans?': 'number | null',
  'total_offsets_to_operating_expenditures?': 'number | null',
  'transaction_coverage_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'transfers_from_affiliated_committee?': 'number | null',
  'transfers_to_other_authorized_committee?': 'number | null',
})

export type CandidateCommitteeTotalsPresidential =
  typeof CandidateCommitteeTotalsPresidentialSchema.infer

export const CandidateCommitteeTotalsPresidentialPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CandidateCommitteeTotalsPresidentialSchema).array(),
})

export type CandidateCommitteeTotalsPresidentialPage =
  typeof CandidateCommitteeTotalsPresidentialPageSchema.infer

export const CandidateDetailSchema = type({
  'active_through?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
  ),
  'address_city?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe("City of candidate's address, as reported on their Form 2."),
  'address_state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe("State of candidate's address, as reported on their Form 2."),
  'address_street_1?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  )
    .or('null')
    .describe("Street of candidate's address, as reported on their Form 2."),
  'address_street_2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  )
    .or('null')
    .describe("Additional street information of candidate's address, as reported on their Form 2."),
  'address_zip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe("Zip code of candidate's address, as reported on their Form 2."),
  'candidate_id?': type('string | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  'candidate_inactive?': type('boolean | null').describe(
    'True indicates that a candidate is inactive.',
  ),
  'candidate_status?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    ),
  'cycles?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .or('null')
    .describe(
      '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    ),
  'district?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe(
      'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    ),
  'district_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
  ),
  'election_districts?': type('string[] | null').describe(
    'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
  ),
  'election_years?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  )
    .or('null')
    .describe('Years in which a candidate ran for office.'),
  'federal_funds_flag?': 'boolean',
  'first_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
    ),
  'flags?': 'string | null',
  'has_raised_funds?': 'boolean',
  'incumbent_challenge?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
    ),
  'incumbent_challenge_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('Explains if the candidate is an incumbent, a challenger, or if the seat is open.'),
  'last_f2_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the candidate's most recent Form 2"),
  'last_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the candidate's most recent filing"),
  'load_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
    ),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('Name of candidate running for office'),
  'office?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe('Federal office candidate runs for: H, S or P'),
  'office_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
    ),
  )
    .or('null')
    .describe('Federal office candidate runs for: House, Senate or presidential'),
  'party?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
    ),
  )
    .or('null')
    .describe(
      'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    ),
  'party_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Party affiliated with a candidate or committee'),
  'state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe('US state or territory where a candidate runs for office'),
})

export type CandidateDetail = typeof CandidateDetailSchema.infer

export const CandidateDetailPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CandidateDetailSchema).array(),
})

export type CandidateDetailPage = typeof CandidateDetailPageSchema.infer

export const CandidateFlagsSchema = type({
  candidate_id: type('string').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  'federal_funds_flag?': type('boolean | null').describe(
    'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
  ),
  'has_raised_funds?': type('boolean | null').describe(
    "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
  ),
})

export type CandidateFlags = typeof CandidateFlagsSchema.infer

export const CandidateFlagsPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CandidateFlagsSchema).array(),
})

export type CandidateFlagsPage = typeof CandidateFlagsPageSchema.infer

export const CandidateHistorySchema = type({
  'active_through?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
  ),
  'address_city?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe("City of candidate's address, as reported on their Form 2."),
  'address_state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe("State of candidate's address, as reported on their Form 2."),
  'address_street_1?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  )
    .or('null')
    .describe("Street of candidate's address, as reported on their Form 2."),
  'address_street_2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  )
    .or('null')
    .describe("Additional street information of candidate's address, as reported on their Form 2."),
  'address_zip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe("Zip code of candidate's address, as reported on their Form 2."),
  'candidate_election_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('The last year of the cycle for this election.'),
  candidate_id: type('string').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  'candidate_inactive?': type('boolean | null').describe(
    '\nTrue indicates that a candidate is inactive.\n',
  ),
  'candidate_status?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    ),
  'cycles?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .or('null')
    .describe(
      '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    ),
  'district?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe(
      'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    ),
  'district_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
  ),
  'election_districts?': type('string[] | null').describe(
    'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
  ),
  'election_years?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  )
    .or('null')
    .describe('Years in which a candidate ran for office.'),
  'fec_cycles_in_election?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  )
    .or('null')
    .describe('FEC cycles are included in candidate election years.'),
  'first_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
    ),
  'flags?': 'string | null',
  'incumbent_challenge?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
    ),
  'incumbent_challenge_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('Explains if the candidate is an incumbent, a challenger, or if the seat is open.'),
  'last_f2_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the candidate's most recent Form 2"),
  'last_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the candidate's most recent filing"),
  'load_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
    ),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('Name of candidate running for office'),
  'office?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe('Federal office candidate runs for: H, S or P'),
  'office_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
    ),
  )
    .or('null')
    .describe('Federal office candidate runs for: House, Senate or presidential'),
  'party?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
    ),
  )
    .or('null')
    .describe(
      'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    ),
  'party_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Party affiliated with a candidate or committee'),
  'rounded_election_years?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  )
    .or('null')
    .describe('Rounded election years in which a candidate ran for office'),
  'state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe('US state or territory where a candidate runs for office'),
  two_year_period: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
  ),
})

export type CandidateHistory = typeof CandidateHistorySchema.infer

export const CandidateHistoryPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CandidateHistorySchema).array(),
})

export type CandidateHistoryPage = typeof CandidateHistoryPageSchema.infer

export const CandidateHistoryTotalSchema = type({
  'active_through?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'Last year a candidate was active. This field is specific to the candidate_id so if the same person runs for another office, there may be a different record for them.',
  ),
  'address_city?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe("City of candidate's address, as reported on their Form 2."),
  'address_state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe("State of candidate's address, as reported on their Form 2."),
  'address_street_1?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  )
    .or('null')
    .describe("Street of candidate's address, as reported on their Form 2."),
  'address_street_2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  )
    .or('null')
    .describe("Additional street information of candidate's address, as reported on their Form 2."),
  'address_zip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe("Zip code of candidate's address, as reported on their Form 2."),
  'candidate_election_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('The last year of the cycle for this election.'),
  candidate_id: type('string').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  'candidate_inactive?': type('boolean | null').describe(
    '\nTrue indicates that a candidate is inactive.\n',
  ),
  'candidate_status?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
    ),
  'cash_on_hand_end_period?': type('number | null').describe(
    'Ending cash balance on the most recent filing',
  ),
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Ending date of the reporting period'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Beginning date of the reporting period'),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  ),
  'cycles?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .or('null')
    .describe(
      '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
    ),
  'debts_owed_by_committee?': type('number | null').describe('Debts owed by the committee'),
  'disbursements?': 'number | null',
  'district?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe(
      'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    ),
  'district_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'One-letter code explaining if the candidate is:\n        - C present candidate\n        - F future candidate\n        - N not yet a candidate\n        - P prior candidate\n',
  ),
  'election_districts?': type('string[] | null').describe(
    'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
  ),
  'election_year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of election',
  ),
  'election_years?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  )
    .or('null')
    .describe('Years in which a candidate ran for office.'),
  'fec_cycles_in_election?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  )
    .or('null')
    .describe('FEC cycles are included in candidate election years.'),
  'federal_funds_flag?': type('boolean | null').describe(
    'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
  ),
  'first_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      "The day the FEC received the candidate's first filing. This is a F2 candidate registration.",
    ),
  'flags?': 'string | null',
  'has_raised_funds?': type('boolean | null').describe(
    "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
  ),
  'incumbent_challenge?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      "One-letter code ('I', 'C', 'O') explaining if the candidate is an incumbent, a challenger, or if the seat is open.",
    ),
  'incumbent_challenge_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('Explains if the candidate is an incumbent, a challenger, or if the seat is open.'),
  'individual_itemized_contributions?': type('number | null').describe(
    'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
  ),
  is_election: 'boolean',
  'last_f2_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the candidate's most recent Form 2"),
  'last_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the candidate's most recent filing"),
  'load_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
    ),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('Name of candidate running for office'),
  'office?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe('Federal office candidate runs for: H, S or P'),
  'office_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
    ),
  )
    .or('null')
    .describe('Federal office candidate runs for: House, Senate or presidential'),
  'other_political_committee_contributions?': type('number | null').describe(
    'Other committees contributions',
  ),
  'party?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
    ),
  )
    .or('null')
    .describe(
      'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    ),
  'party_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Party affiliated with a candidate or committee'),
  'receipts?': 'number | null',
  'rounded_election_years?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  )
    .or('null')
    .describe('Rounded election years in which a candidate ran for office'),
  'state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe('US state or territory where a candidate runs for office'),
  'transfers_from_other_authorized_committee?': type('number | null').describe(
    'Transfers from authorized committees',
  ),
  two_year_period: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nTwo-year election cycle in which a candidate runs for office.\nCalculated from Form 2. The cycle begins with\nan odd year and is named for its ending, even year. This cycle follows\nthe traditional house election cycle and subdivides the presidential\nand Senate elections into comparable two-year blocks. To retrieve data for\nthe entire four years of a presidential term or six years of a senatorial term,\nyou will need the `election_full` flag.\n',
  ),
})

export type CandidateHistoryTotal = typeof CandidateHistoryTotalSchema.infer

export const CandidateHistoryTotalPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CandidateHistoryTotalSchema).array(),
})

export type CandidateHistoryTotalPage = typeof CandidateHistoryTotalPageSchema.infer

export const CandidatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CandidateSchema).array(),
})

export type CandidatePage = typeof CandidatePageSchema.infer

export const CandidateSearchSchema = type({
  'id?': 'string',
  'name?': 'string',
  'office_sought?': 'string',
})

export type CandidateSearch = typeof CandidateSearchSchema.infer

export const CandidateSearchListSchema = type({ 'results?': type(CandidateSearchSchema).array() })

export type CandidateSearchList = typeof CandidateSearchListSchema.infer

export const CandidateTotalSchema = type({
  candidate_id: type('string').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  'candidate_inactive?': type('boolean | null').describe(
    '\nTrue indicates that a candidate is inactive.\n',
  ),
  'cash_on_hand_end_period?': type('number | null').describe(
    'Ending cash balance on the most recent filing',
  ),
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Ending date of the reporting period'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Beginning date of the reporting period'),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  ),
  'debts_owed_by_committee?': type('number | null').describe('Debts owed by the committee'),
  'disbursements?': 'number | null',
  'district?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe(
      'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
    ),
  'district_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
  ),
  'election_year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of election',
  ),
  'federal_funds_flag?': type('boolean | null').describe(
    'A boolean the describes if a presidential candidate has accepted federal funds. The flag will be false for House and Senate candidates.',
  ),
  'has_raised_funds?': type('boolean | null').describe(
    "A boolean that describes if a candidate's committee has ever received any receipts for their campaign for this particular office. (Candidates have separate candidate IDs for each office.)",
  ),
  'individual_itemized_contributions?': type('number | null').describe(
    'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
  ),
  is_election: 'boolean',
  'office?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe('Federal office candidate runs for: H, S or P'),
  'other_political_committee_contributions?': type('number | null').describe(
    'Other committees contributions',
  ),
  'party?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
    ),
  )
    .or('null')
    .describe(
      'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    ),
  'receipts?': 'number | null',
  'state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe('US state or territory where a candidate runs for office'),
  'transfers_from_other_authorized_committee?': type('number | null').describe(
    'Transfers from authorized committees',
  ),
})

export type CandidateTotal = typeof CandidateTotalSchema.infer

export const CandidateTotalAggregateSchema = type({
  'district?': 'string',
  'district_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'election_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'office?': 'string',
  'party?': 'string',
  'state?': 'string',
  'total_cash_on_hand_end_period?': 'number',
  'total_debts_owed_by_committee?': 'number',
  'total_disbursements?': 'number',
  'total_individual_itemized_contributions?': 'number',
  'total_other_political_committee_contributions?': 'number',
  'total_receipts?': 'number',
  'total_transfers_from_other_authorized_committee?': 'number',
})

export type CandidateTotalAggregate = typeof CandidateTotalAggregateSchema.infer

export const CandidateTotalAggregatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CandidateTotalAggregateSchema).array(),
})

export type CandidateTotalAggregatePage = typeof CandidateTotalAggregatePageSchema.infer

export const CandidateTotalPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CandidateTotalSchema).array(),
})

export type CandidateTotalPage = typeof CandidateTotalPageSchema.infer

export const CommitteeSchema = type({
  'affiliated_committee_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('\nAffiliated committee or connected organization\n'),
  'candidate_ids?': type('string[] | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  committee_id: type('string').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    ),
  'committee_type_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    ),
  'cycles?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .or('null')
    .describe(
      '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    ),
  'designation?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    ),
  'designation_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    ),
  'filing_frequency?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    ),
  'first_f1_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's first Form 1"),
  'first_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    ),
  'last_f1_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's most recent Form 1"),
  'last_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's most recent filing"),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    ),
  'organization_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'organization_type_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'party?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
    ),
  )
    .or('null')
    .describe(
      'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    ),
  'party_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe(
      'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    ),
  'sponsor_candidate_ids?': type('string[] | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
  ),
  'sponsor_candidate_list?': type(
    type({
      'sponsor_candidate_id?': type('string | null').describe(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      ),
      'sponsor_candidate_name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      )
        .or('null')
        .describe('Name of candidate running for office'),
    }),
  ).array(),
  'state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe("\nState of the committee's address as filed on the Form 1\n"),
  'treasurer_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    ),
})

export type Committee = typeof CommitteeSchema.infer

export const CommitteeDetailSchema = type({
  'affiliated_committee_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('\nAffiliated committee or connected organization\n'),
  'candidate_ids?': type('string[] | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  'city?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nCity of committee as reported on the Form 1\n'),
  committee_id: type('string').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    ),
  'committee_type_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    ),
  'custodian_city?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nCity of committee custodian as reported on the Form 1\n'),
  'custodian_name_1?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nName 1 of committee custodian as reported on the Form 1\n'),
  'custodian_name_2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nName 2 of committee custodian as reported on the Form 1\n'),
  'custodian_name_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('\nFull name of committee custodian as reported on the Form 1\n'),
  'custodian_name_middle?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nMiddle name of committee custodian as reported on the Form 1\n'),
  'custodian_name_prefix?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nName prefix of committee custodian as reported on the Form 1\n'),
  'custodian_name_suffix?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nSuffix name of the committee custodian as reported on the Form 1\n'),
  'custodian_name_title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nName title of the committee custodian as reported on the Form 1\n'),
  'custodian_phone?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
    ),
  )
    .or('null')
    .describe('\nPhone number of committee custodian as reported on the Form 1\n'),
  'custodian_state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe('\nState of committee custodian as reported on the Form 1\n'),
  'custodian_street_1?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nStreet address of the committee custodian as reported on the Form 1\n'),
  'custodian_street_2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe(
      '\nSecond line of the street address of the committee custodian as reported on the Form 1\n',
    ),
  'custodian_zip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
    ),
  )
    .or('null')
    .describe('\nZip code of the committee custodian as reported on the Form 1\n'),
  'cycles?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .or('null')
    .describe(
      '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    ),
  'designation?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    ),
  'designation_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    ),
  'email?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nEmail as reported on the Form 1\n'),
  'fax?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('\nFax as reported on the Form 1\n'),
  'filing_frequency?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    ),
  'first_f1_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's first Form 1"),
  'first_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    ),
  'form_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
    ),
  )
    .or('null')
    .describe(
      'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
    ),
  'jfc_committee?': type(
    type({
      'joint_committee_id?': type('string | null').describe(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
      'joint_committee_name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      )
        .or('null')
        .describe(
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        ),
    }),
  ).array(),
  'last_f1_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's most recent Form 1"),
  'last_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's most recent filing"),
  'leadership_pac?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nIndicates if the committee is a leadership PAC\n'),
  'lobbyist_registrant_pac?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe('\nIndicates if the committee is a lobbyist registrant PAC\n'),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    ),
  'organization_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'organization_type_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'party?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
    ),
  )
    .or('null')
    .describe(
      'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    ),
  'party_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe(
      'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    ),
  'party_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
    ),
  )
    .or('null')
    .describe('\nCode for the type of party the committee is, only if applicable\n'),
  'party_type_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
    ),
  )
    .or('null')
    .describe('\nDescription of the type of party the committee is, only if applicable\n'),
  'sponsor_candidate_ids?': type('string[] | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
  ),
  'state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe("\nState of the committee's address as filed on the Form 1\n"),
  'state_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nState of committee as reported on the Form 1\n'),
  'street_1?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nStreet address of committee as reported on the Form 1\n'),
  'street_2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nSecond line of street address of committee as reported on the Form 1\n'),
  'treasurer_city?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nCity of committee treasurer as reported on the Form 1\n'),
  'treasurer_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    ),
  'treasurer_name_1?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nName 1 of committee treasurer as reported on the Form 1\n'),
  'treasurer_name_2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nName 2 of committee treasurer as reported on the Form 1\n'),
  'treasurer_name_middle?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nMiddle name of committee treasurer as reported on the Form 1\n'),
  'treasurer_name_prefix?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nName Prefix of committee treasurer as reported on the Form 1\n'),
  'treasurer_name_suffix?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nName suffix of committee treasurer as reported on the Form 1\n'),
  'treasurer_name_title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nName title of committee treasurer as reported on the Form 1\n'),
  'treasurer_phone?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
    ),
  )
    .or('null')
    .describe('\nPhone of committee treasurer as reported on the Form 1\n'),
  'treasurer_state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nState of committee treasurer as reported on the Form 1\n'),
  'treasurer_street_1?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nStreet of committee treasurer as reported on the Form 1\n'),
  'treasurer_street_2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nSecond line of the street of committee treasurer as reported on the Form 1\n'),
  'treasurer_zip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
    ),
  )
    .or('null')
    .describe('\nZip code of committee treasurer as reported on the Form 1\n'),
  'website?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nWebsite url as reported on the Form 1\n'),
  'zip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
    ),
  )
    .or('null')
    .describe('\nZip code of committee as reported on the Form 1\n'),
})

export type CommitteeDetail = typeof CommitteeDetailSchema.infer

export const CommitteeDetailPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CommitteeDetailSchema).array(),
})

export type CommitteeDetailPage = typeof CommitteeDetailPageSchema.infer

export const CommitteeHistorySchema = type({
  'affiliated_committee_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('\nAffiliated committee or connected organization\n'),
  'candidate_ids?': type('string[] | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  'city?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nCity of committee as reported on the Form 1\n'),
  committee_id: type('string').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    ),
  'committee_type_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    ),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
  ),
  'cycles?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .or('null')
    .describe(
      '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    ),
  'cycles_has_activity?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  )
    .or('null')
    .describe(
      '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
    ),
  'cycles_has_financial?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  )
    .or('null')
    .describe(
      "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
    ),
  'designation?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    ),
  'designation_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    ),
  'filing_frequency?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    ),
  'first_f1_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's first Form 1"),
  'first_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    ),
  'is_active?': type('boolean | null').describe('\nTrue indicates that a committee is active.\n'),
  'jfc_committee?': type(
    type({
      'joint_committee_id?': type('string | null').describe(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
      'joint_committee_name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      )
        .or('null')
        .describe(
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        ),
    }),
  ).array(),
  'last_cycle_has_activity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('\nThe latest two year election cycle that the committee has filings\n'),
  'last_cycle_has_financial?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
  ),
  'last_f1_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's most recent Form 1"),
  'last_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's most recent filing"),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    ),
  'organization_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'organization_type_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'party?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
    ),
  )
    .or('null')
    .describe(
      'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    ),
  'party_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe(
      'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    ),
  'state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe("\nState of the committee's address as filed on the Form 1\n"),
  'state_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nState of committee as reported on the Form 1\n'),
  'street_1?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nStreet address of committee as reported on the Form 1\n'),
  'street_2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nSecond line of street address of committee as reported on the Form 1\n'),
  'treasurer_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    ),
  'zip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
    ),
  )
    .or('null')
    .describe('\nZip code of committee as reported on the Form 1\n'),
})

export type CommitteeHistory = typeof CommitteeHistorySchema.infer

export const CommitteeHistoryPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CommitteeHistorySchema).array(),
})

export type CommitteeHistoryPage = typeof CommitteeHistoryPageSchema.infer

export const CommitteeHistoryProfileSchema = type({
  'affiliated_committee_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('\nAffiliated committee or connected organization\n'),
  'candidate_ids?': type('string[] | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  'city?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nCity of committee as reported on the Form 1\n'),
  committee_id: type('string').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_label?': type('string | null').describe(
    '\nDisplay the label of committee based on committee type, designation and organization type\n',
  ),
  'committee_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    ),
  'committee_type_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    ),
  'convert_to_pac_flag?': type('boolean | null').describe(
    'True indicates that a candidate committee had been converted to a PAC',
  ),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
  ),
  'cycles?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .or('null')
    .describe(
      '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    ),
  'cycles_has_activity?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  )
    .or('null')
    .describe(
      '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
    ),
  'cycles_has_financial?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  )
    .or('null')
    .describe(
      "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
    ),
  'designation?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    ),
  'designation_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    ),
  'filing_frequency?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    ),
  'first_f1_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's first Form 1"),
  'first_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    ),
  'former_candidate_election_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Year a candidate runs for federal office.'),
  'former_candidate_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
    ),
  )
    .or('null')
    .describe(
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
    ),
  'former_candidate_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 90 || ctx.mustBe('at most 90 characters'),
    ),
  )
    .or('null')
    .describe('Name of candidate running for office'),
  'former_committee_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  )
    .or('null')
    .describe(
      'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    ),
  'is_active?': type('boolean | null').describe('\nTrue indicates that a committee is active.\n'),
  'jfc_committee?': type(
    type({
      'joint_committee_id?': type('string | null').describe(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
      'joint_committee_name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      )
        .or('null')
        .describe(
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        ),
    }),
  ).array(),
  'last_cycle_has_activity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('\nThe latest two year election cycle that the committee has filings\n'),
  'last_cycle_has_financial?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
  ),
  'last_f1_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's most recent Form 1"),
  'last_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's most recent filing"),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    ),
  'organization_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'organization_type_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'party?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
    ),
  )
    .or('null')
    .describe(
      'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    ),
  'party_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe(
      'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    ),
  'sponsor_candidate_ids?': type('string[] | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
  ),
  'state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe("\nState of the committee's address as filed on the Form 1\n"),
  'state_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nState of committee as reported on the Form 1\n'),
  'street_1?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nStreet address of committee as reported on the Form 1\n'),
  'street_2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nSecond line of street address of committee as reported on the Form 1\n'),
  'treasurer_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    ),
  'zip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
    ),
  )
    .or('null')
    .describe('\nZip code of committee as reported on the Form 1\n'),
})

export type CommitteeHistoryProfile = typeof CommitteeHistoryProfileSchema.infer

export const CommitteeHistoryProfilePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CommitteeHistoryProfileSchema).array(),
})

export type CommitteeHistoryProfilePage = typeof CommitteeHistoryProfilePageSchema.infer

export const CommitteePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CommitteeSchema).array(),
})

export type CommitteePage = typeof CommitteePageSchema.infer

export const CommitteeReportsSchema = type({
  'aggregate_amount_personal_contributions_general?': 'number | null',
  'aggregate_contributions_personal_funds_primary?': 'number | null',
  'all_loans_received_period?': 'number | null',
  'all_loans_received_ytd?': 'number | null',
  'all_other_loans_period?': 'number | null',
  'all_other_loans_ytd?': 'number | null',
  'allocated_federal_election_levin_share_period?': 'number | null',
  'amendment_chain?': type('number[] | null').describe(
    '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
  ),
  'amendment_indicator?': 'string | null',
  'amendment_indicator_full?': 'string | null',
  'beginning_image_number?': 'string',
  'calendar_ytd?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'candidate_contribution_period?': 'number | null',
  'candidate_contribution_ytd?': 'number | null',
  'cash_on_hand_beginning_calendar_ytd?': 'number | null',
  'cash_on_hand_beginning_period?': type('number | null').describe(
    'Balance for the committee at the start of the two-year period',
  ),
  'cash_on_hand_close_ytd?': 'number | null',
  'cash_on_hand_end_period?': type('number | null').describe(
    'Ending cash balance on the most recent filing',
  ),
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_name?': type('string | null').describe(
    'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
  ),
  'committee_type?': 'string',
  'coordinated_expenditures_by_party_committee_period?': 'number | null',
  'coordinated_expenditures_by_party_committee_ytd?': 'number | null',
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Ending date of the reporting period'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Beginning date of the reporting period'),
  'csv_url?': 'string',
  'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  ),
  'debts_owed_by_committee?': type('number | null').describe('Debts owed by the committee'),
  'debts_owed_to_committee?': type('number | null').describe('Debts owed to the committee'),
  'document_description?': 'string',
  'end_image_number?': 'string',
  'exempt_legal_accounting_disbursement_period?': 'number | null',
  'exempt_legal_accounting_disbursement_ytd?': 'number | null',
  'expenditure_subject_to_limits?': 'number | null',
  'fec_file_id?': 'string',
  'fec_url?': 'string',
  'fed_candidate_committee_contribution_refunds_ytd?': 'number | null',
  'fed_candidate_committee_contributions_period?': 'number | null',
  'fed_candidate_committee_contributions_ytd?': 'number | null',
  'fed_candidate_contribution_refunds_period?': 'number | null',
  'federal_funds_period?': 'number | null',
  'federal_funds_ytd?': 'number | null',
  'file_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'fundraising_disbursements_period?': 'number | null',
  'fundraising_disbursements_ytd?': 'number | null',
  'gross_receipt_authorized_committee_general?': 'number | null',
  'gross_receipt_authorized_committee_primary?': 'number | null',
  'gross_receipt_minus_personal_contribution_general?': 'number | null',
  'gross_receipt_minus_personal_contributions_primary?': 'number | null',
  'html_url?': type('string | null').describe('\nHTML link to the filing.\n'),
  'independent_contributions_period?': 'number | null',
  'independent_expenditures_period?': 'number | null',
  'independent_expenditures_ytd?': 'number | null',
  'individual_itemized_contributions_period?': type('number | null').describe(
    'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
  ),
  'individual_itemized_contributions_ytd?': type('number | null').describe(
    'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
  ),
  'individual_unitemized_contributions_period?': type('number | null').describe(
    'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
  ),
  'individual_unitemized_contributions_ytd?': type('number | null').describe(
    'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
  ),
  'is_amended?': type('boolean | null').describe(
    '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
  ),
  'items_on_hand_liquidated?': 'number | null',
  'loan_repayments_candidate_loans_period?': 'number | null',
  'loan_repayments_candidate_loans_ytd?': 'number | null',
  'loan_repayments_made_period?': 'number | null',
  'loan_repayments_made_ytd?': 'number | null',
  'loan_repayments_other_loans_period?': 'number | null',
  'loan_repayments_other_loans_ytd?': 'number | null',
  'loan_repayments_received_period?': 'number | null',
  'loan_repayments_received_ytd?': 'number | null',
  'loans_made_by_candidate_period?': 'number | null',
  'loans_made_by_candidate_ytd?': 'number | null',
  'loans_made_period?': 'number | null',
  'loans_made_ytd?': 'number | null',
  'loans_received_from_candidate_period?': 'number | null',
  'loans_received_from_candidate_ytd?': 'number | null',
  'means_filed?': type('string | null').describe(
    'The method used to file with the FEC, either electronic or on paper.',
  ),
  'most_recent?': type('boolean | null').describe(
    '\nReport is either new or is the most-recently filed amendment\n',
  ),
  'most_recent_file_number?': 'number | null',
  'net_contributions_cycle_to_date?': 'number | null',
  'net_contributions_period?': 'number | null',
  'net_contributions_ytd?': 'number | null',
  'net_operating_expenditures_cycle_to_date?': 'number | null',
  'net_operating_expenditures_period?': 'number | null',
  'net_operating_expenditures_ytd?': 'number | null',
  'non_allocated_fed_election_activity_period?': 'number | null',
  'non_allocated_fed_election_activity_ytd?': 'number | null',
  'nonfed_share_allocated_disbursements_period?': 'number | null',
  'offsets_to_fundraising_expenditures_period?': 'number | null',
  'offsets_to_fundraising_expenditures_ytd?': 'number | null',
  'offsets_to_legal_accounting_period?': 'number | null',
  'offsets_to_legal_accounting_ytd?': 'number | null',
  'offsets_to_operating_expenditures_period?': type('number | null').describe(
    'Offsets to operating expenditures total for the reporting period',
  ),
  'offsets_to_operating_expenditures_ytd?': type('number | null').describe(
    'Offsets to operating expenditures total for the year to date',
  ),
  'operating_expenditures_period?': 'number | null',
  'operating_expenditures_ytd?': 'number | null',
  'other_disbursements_period?': type('number | null').describe(
    'Other disbursements total for the reporting period',
  ),
  'other_disbursements_ytd?': type('number | null').describe(
    'Other disbursements total for the year to date',
  ),
  'other_fed_operating_expenditures_period?': 'number | null',
  'other_fed_operating_expenditures_ytd?': 'number | null',
  'other_fed_receipts_period?': 'number | null',
  'other_fed_receipts_ytd?': 'number | null',
  'other_loans_received_period?': 'number | null',
  'other_loans_received_ytd?': 'number | null',
  'other_political_committee_contributions_period?': type('number | null').describe(
    'Other committees contributions total for the reporting period',
  ),
  'other_political_committee_contributions_ytd?': type('number | null').describe(
    'Other committees contributions total for the year to date',
  ),
  'other_receipts_period?': 'number | null',
  'other_receipts_ytd?': 'number | null',
  'pdf_url?': 'string',
  'political_party_committee_contributions_period?': type('number | null').describe(
    'Party committees contributions total for the reporting period',
  ),
  'political_party_committee_contributions_ytd?': type('number | null').describe(
    'Party committees contributions total for the year to date',
  ),
  'previous_file_number?': 'number | null',
  'receipt_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date the FEC received the electronic or paper record'),
  'refunded_individual_contributions_period?': type('number | null').describe(
    'Individual refunds total for the reporting period',
  ),
  'refunded_individual_contributions_ytd?': type('number | null').describe(
    'Individual refunds total for the year to date',
  ),
  'refunded_other_political_committee_contributions_period?': type('number | null').describe(
    'Other committee refunds total for the reporting period',
  ),
  'refunded_other_political_committee_contributions_ytd?': type('number | null').describe(
    'Other committee refunds total for the year to date',
  ),
  'refunded_political_party_committee_contributions_period?': type('number | null').describe(
    'Political party refunds total for the reporting period',
  ),
  'refunded_political_party_committee_contributions_ytd?': type('number | null').describe(
    'Political party refunds total for the year to date',
  ),
  'refunds_total_contributions_col_total_ytd?': 'number | null',
  'repayments_loans_made_by_candidate_period?': 'number | null',
  'repayments_loans_made_candidate_ytd?': 'number | null',
  'repayments_other_loans_period?': 'number | null',
  'repayments_other_loans_ytd?': 'number | null',
  'report_form?': 'string',
  'report_type?': type('string | null').describe(
    'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
  ),
  'report_type_full?': type('string | null').describe(
    'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
  ),
  'report_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
  ),
  'shared_fed_activity_nonfed_ytd?': 'number | null',
  'shared_fed_activity_period?': 'number | null',
  'shared_fed_activity_ytd?': 'number | null',
  'shared_fed_operating_expenditures_period?': 'number | null',
  'shared_fed_operating_expenditures_ytd?': 'number | null',
  'shared_nonfed_operating_expenditures_period?': 'number | null',
  'shared_nonfed_operating_expenditures_ytd?': 'number | null',
  'subtotal_period?': 'number | null',
  'subtotal_summary_page_period?': 'number | null',
  'subtotal_summary_period?': 'number | null',
  'subtotal_summary_ytd?': 'number | null',
  'total_contribution_refunds_col_total_period?': 'number | null',
  'total_contribution_refunds_period?': type('number | null').describe(
    'Total contribution refunds total for the reporting period',
  ),
  'total_contribution_refunds_ytd?': type('number | null').describe(
    'Total contribution refunds total for the year to date',
  ),
  'total_contributions_column_total_period?': 'number | null',
  'total_contributions_period?': type('number | null').describe(
    'Contribution total for the reporting period',
  ),
  'total_contributions_ytd?': type('number | null').describe(
    'Contribution total for the year to date',
  ),
  'total_disbursements_period?': type('number | null').describe(
    'Disbursements total for the reporting period',
  ),
  'total_disbursements_ytd?': type('number | null').describe(
    'Disbursements total for the year to date',
  ),
  'total_fed_disbursements_period?': 'number | null',
  'total_fed_disbursements_ytd?': 'number | null',
  'total_fed_election_activity_period?': 'number | null',
  'total_fed_election_activity_ytd?': 'number | null',
  'total_fed_operating_expenditures_period?': 'number | null',
  'total_fed_operating_expenditures_ytd?': 'number | null',
  'total_fed_receipts_period?': 'number | null',
  'total_fed_receipts_ytd?': 'number | null',
  'total_individual_contributions_period?': type('number | null').describe(
    'Individual contributions total for the reporting period',
  ),
  'total_individual_contributions_ytd?': type('number | null').describe(
    'Individual contributions total for the year to date',
  ),
  'total_loan_repayments_made_period?': 'number | null',
  'total_loan_repayments_made_ytd?': 'number | null',
  'total_loans_received_period?': 'number | null',
  'total_loans_received_ytd?': 'number | null',
  'total_nonfed_transfers_period?': 'number | null',
  'total_nonfed_transfers_ytd?': 'number | null',
  'total_offsets_to_operating_expenditures_period?': 'number | null',
  'total_offsets_to_operating_expenditures_ytd?': 'number | null',
  'total_operating_expenditures_period?': 'number | null',
  'total_operating_expenditures_ytd?': 'number | null',
  'total_period?': 'number | null',
  'total_receipts_period?': type('number | null').describe(
    'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
  ),
  'total_receipts_ytd?': type('number | null').describe(
    'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
  ),
  'total_ytd?': 'number | null',
  'transfers_from_affiliated_committee_period?': 'number | null',
  'transfers_from_affiliated_committee_ytd?': 'number | null',
  'transfers_from_affiliated_party_period?': 'number | null',
  'transfers_from_affiliated_party_ytd?': 'number | null',
  'transfers_from_nonfed_account_period?': 'number | null',
  'transfers_from_nonfed_account_ytd?': 'number | null',
  'transfers_from_nonfed_levin_period?': 'number | null',
  'transfers_from_nonfed_levin_ytd?': 'number | null',
  'transfers_from_other_authorized_committee_period?': 'number | null',
  'transfers_from_other_authorized_committee_ytd?': 'number | null',
  'transfers_to_affiliated_committee_period?': 'number | null',
  'transfers_to_affilitated_committees_ytd?': 'number | null',
  'transfers_to_other_authorized_committee_period?': 'number | null',
  'transfers_to_other_authorized_committee_ytd?': 'number | null',
})

export type CommitteeReports = typeof CommitteeReportsSchema.infer

export const CommitteeReportsHouseSenateSchema = type({
  'aggregate_amount_personal_contributions_general?': 'number | null',
  'aggregate_contributions_personal_funds_primary?': 'number | null',
  'all_other_loans_period?': 'number | null',
  'all_other_loans_ytd?': 'number | null',
  'amendment_chain?': type('number[] | null').describe(
    '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
  ),
  'amendment_indicator?': 'string | null',
  'amendment_indicator_full?': 'string | null',
  'beginning_image_number?': 'string',
  'candidate_contribution_period?': 'number | null',
  'candidate_contribution_ytd?': 'number | null',
  'cash_on_hand_beginning_period?': type('number | null').describe(
    'Balance for the committee at the start of the two-year period',
  ),
  'cash_on_hand_end_period?': type('number | null').describe(
    'Ending cash balance on the most recent filing',
  ),
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_name?': type('string | null').describe(
    'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
  ),
  'committee_type?': 'string',
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Ending date of the reporting period'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Beginning date of the reporting period'),
  'csv_url?': 'string',
  'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  ),
  'debts_owed_by_committee?': type('number | null').describe('Debts owed by the committee'),
  'debts_owed_to_committee?': type('number | null').describe('Debts owed to the committee'),
  'document_description?': 'string',
  'end_image_number?': 'string',
  'fec_file_id?': 'string',
  'fec_url?': 'string',
  'file_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'gross_receipt_authorized_committee_general?': 'number | null',
  'gross_receipt_authorized_committee_primary?': 'number | null',
  'gross_receipt_minus_personal_contribution_general?': 'number | null',
  'gross_receipt_minus_personal_contributions_primary?': 'number | null',
  'html_url?': type('string | null').describe('\nHTML link to the filing.\n'),
  'individual_itemized_contributions_period?': type('number | null').describe(
    'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
  ),
  'individual_itemized_contributions_ytd?': type('number | null').describe(
    'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
  ),
  'individual_unitemized_contributions_period?': type('number | null').describe(
    'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
  ),
  'individual_unitemized_contributions_ytd?': type('number | null').describe(
    'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
  ),
  'is_amended?': type('boolean | null').describe(
    '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
  ),
  'loan_repayments_candidate_loans_period?': 'number | null',
  'loan_repayments_candidate_loans_ytd?': 'number | null',
  'loan_repayments_other_loans_period?': 'number | null',
  'loan_repayments_other_loans_ytd?': 'number | null',
  'loans_made_by_candidate_period?': 'number | null',
  'loans_made_by_candidate_ytd?': 'number | null',
  'means_filed?': type('string | null').describe(
    'The method used to file with the FEC, either electronic or on paper.',
  ),
  'most_recent?': type('boolean | null').describe(
    '\nReport is either new or is the most-recently filed amendment\n',
  ),
  'most_recent_file_number?': 'number | null',
  'net_contributions_period?': 'number | null',
  'net_contributions_ytd?': 'number | null',
  'net_operating_expenditures_period?': 'number | null',
  'net_operating_expenditures_ytd?': 'number | null',
  'offsets_to_operating_expenditures_period?': type('number | null').describe(
    'Offsets to operating expenditures total for the reporting period',
  ),
  'offsets_to_operating_expenditures_ytd?': type('number | null').describe(
    'Offsets to operating expenditures total for the year to date',
  ),
  'operating_expenditures_period?': 'number | null',
  'operating_expenditures_ytd?': 'number | null',
  'other_disbursements_period?': type('number | null').describe(
    'Other disbursements total for the reporting period',
  ),
  'other_disbursements_ytd?': type('number | null').describe(
    'Other disbursements total for the year to date',
  ),
  'other_political_committee_contributions_period?': type('number | null').describe(
    'Other committees contributions total for the reporting period',
  ),
  'other_political_committee_contributions_ytd?': type('number | null').describe(
    'Other committees contributions total for the year to date',
  ),
  'other_receipts_period?': 'number | null',
  'other_receipts_ytd?': 'number | null',
  'pdf_url?': 'string',
  'political_party_committee_contributions_period?': type('number | null').describe(
    'Party committees contributions total for the reporting period',
  ),
  'political_party_committee_contributions_ytd?': type('number | null').describe(
    'Party committees contributions total for the year to date',
  ),
  'previous_file_number?': 'number | null',
  'receipt_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date the FEC received the electronic or paper record'),
  'refunded_individual_contributions_period?': type('number | null').describe(
    'Individual refunds total for the reporting period',
  ),
  'refunded_individual_contributions_ytd?': type('number | null').describe(
    'Individual refunds total for the year to date',
  ),
  'refunded_other_political_committee_contributions_period?': type('number | null').describe(
    'Other committee refunds total for the reporting period',
  ),
  'refunded_other_political_committee_contributions_ytd?': type('number | null').describe(
    'Other committee refunds total for the year to date',
  ),
  'refunded_political_party_committee_contributions_period?': type('number | null').describe(
    'Political party refunds total for the reporting period',
  ),
  'refunded_political_party_committee_contributions_ytd?': type('number | null').describe(
    'Political party refunds total for the year to date',
  ),
  'refunds_total_contributions_col_total_ytd?': 'number | null',
  'report_form?': 'string',
  'report_type?': type('string | null').describe(
    'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
  ),
  'report_type_full?': type('string | null').describe(
    'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
  ),
  'report_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
  ),
  'subtotal_period?': 'number | null',
  'total_contribution_refunds_col_total_period?': 'number | null',
  'total_contribution_refunds_period?': type('number | null').describe(
    'Total contribution refunds total for the reporting period',
  ),
  'total_contribution_refunds_ytd?': type('number | null').describe(
    'Total contribution refunds total for the year to date',
  ),
  'total_contributions_column_total_period?': 'number | null',
  'total_contributions_period?': type('number | null').describe(
    'Contribution total for the reporting period',
  ),
  'total_contributions_ytd?': type('number | null').describe(
    'Contribution total for the year to date',
  ),
  'total_disbursements_period?': type('number | null').describe(
    'Disbursements total for the reporting period',
  ),
  'total_disbursements_ytd?': type('number | null').describe(
    'Disbursements total for the year to date',
  ),
  'total_individual_contributions_period?': type('number | null').describe(
    'Individual contributions total for the reporting period',
  ),
  'total_individual_contributions_ytd?': type('number | null').describe(
    'Individual contributions total for the year to date',
  ),
  'total_loan_repayments_made_period?': 'number | null',
  'total_loan_repayments_made_ytd?': 'number | null',
  'total_loans_received_period?': 'number | null',
  'total_loans_received_ytd?': 'number | null',
  'total_offsets_to_operating_expenditures_period?': 'number | null',
  'total_offsets_to_operating_expenditures_ytd?': 'number | null',
  'total_operating_expenditures_period?': 'number | null',
  'total_operating_expenditures_ytd?': 'number | null',
  'total_receipts_period?': type('number | null').describe(
    'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
  ),
  'total_receipts_ytd?': type('number | null').describe(
    'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
  ),
  'transfers_from_other_authorized_committee_period?': 'number | null',
  'transfers_from_other_authorized_committee_ytd?': 'number | null',
  'transfers_to_other_authorized_committee_period?': 'number | null',
  'transfers_to_other_authorized_committee_ytd?': 'number | null',
})

export type CommitteeReportsHouseSenate = typeof CommitteeReportsHouseSenateSchema.infer

export const CommitteeReportsHouseSenatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CommitteeReportsHouseSenateSchema).array(),
})

export type CommitteeReportsHouseSenatePage = typeof CommitteeReportsHouseSenatePageSchema.infer

export const CommitteeReportsIEOnlySchema = type({
  'beginning_image_number?': 'string',
  'committee_id?': 'string | null',
  'committee_name?': 'string | null',
  'committee_type?': 'string',
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'csv_url?': 'string',
  'cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'document_description?': 'string',
  'end_image_number?': 'string',
  'fec_file_id?': 'string',
  'fec_url?': 'string',
  'independent_contributions_period?': 'number | null',
  'independent_expenditures_period?': 'number | null',
  'is_amended?': type('boolean | null').describe(
    '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
  ),
  'means_filed?': type('string | null').describe(
    'The method used to file with the FEC, either electronic or on paper.',
  ),
  'pdf_url?': 'string',
  'receipt_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date the FEC received the electronic or paper record'),
  'report_form?': 'string',
  'report_type?': 'string | null',
  'report_type_full?': 'string | null',
  'report_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
})

export type CommitteeReportsIEOnly = typeof CommitteeReportsIEOnlySchema.infer

export const CommitteeReportsIEOnlyPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CommitteeReportsIEOnlySchema).array(),
})

export type CommitteeReportsIEOnlyPage = typeof CommitteeReportsIEOnlyPageSchema.infer

export const CommitteeReportsPacPartySchema = type({
  'all_loans_received_period?': 'number | null',
  'all_loans_received_ytd?': 'number | null',
  'allocated_federal_election_levin_share_period?': 'number | null',
  'amendment_chain?': type('number[] | null').describe(
    '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
  ),
  'amendment_indicator?': 'string | null',
  'amendment_indicator_full?': 'string | null',
  'beginning_image_number?': 'string',
  'calendar_ytd?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'cash_on_hand_beginning_calendar_ytd?': 'number | null',
  'cash_on_hand_beginning_period?': type('number | null').describe(
    'Balance for the committee at the start of the two-year period',
  ),
  'cash_on_hand_close_ytd?': 'number | null',
  'cash_on_hand_end_period?': type('number | null').describe(
    'Ending cash balance on the most recent filing',
  ),
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_name?': type('string | null').describe(
    'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
  ),
  'committee_type?': 'string',
  'coordinated_expenditures_by_party_committee_period?': 'number | null',
  'coordinated_expenditures_by_party_committee_ytd?': 'number | null',
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Ending date of the reporting period'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Beginning date of the reporting period'),
  'csv_url?': 'string',
  'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  ),
  'debts_owed_by_committee?': type('number | null').describe('Debts owed by the committee'),
  'debts_owed_to_committee?': type('number | null').describe('Debts owed to the committee'),
  'document_description?': 'string',
  'end_image_number?': 'string',
  'fec_file_id?': 'string',
  'fec_url?': 'string',
  'fed_candidate_committee_contribution_refunds_ytd?': 'number | null',
  'fed_candidate_committee_contributions_period?': 'number | null',
  'fed_candidate_committee_contributions_ytd?': 'number | null',
  'fed_candidate_contribution_refunds_period?': 'number | null',
  'file_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'html_url?': type('string | null').describe('\nHTML link to the filing.\n'),
  'independent_expenditures_period?': 'number | null',
  'independent_expenditures_ytd?': 'number | null',
  'individual_itemized_contributions_period?': type('number | null').describe(
    'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
  ),
  'individual_itemized_contributions_ytd?': type('number | null').describe(
    'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
  ),
  'individual_unitemized_contributions_period?': type('number | null').describe(
    'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
  ),
  'individual_unitemized_contributions_ytd?': type('number | null').describe(
    'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
  ),
  'is_amended?': type('boolean | null').describe(
    '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
  ),
  'loan_repayments_made_period?': 'number | null',
  'loan_repayments_made_ytd?': 'number | null',
  'loan_repayments_received_period?': 'number | null',
  'loan_repayments_received_ytd?': 'number | null',
  'loans_made_period?': 'number | null',
  'loans_made_ytd?': 'number | null',
  'means_filed?': type('string | null').describe(
    'The method used to file with the FEC, either electronic or on paper.',
  ),
  'most_recent?': type('boolean | null').describe(
    '\nReport is either new or is the most-recently filed amendment\n',
  ),
  'most_recent_file_number?': 'number | null',
  'net_contributions_period?': 'number | null',
  'net_contributions_ytd?': 'number | null',
  'net_operating_expenditures_period?': 'number | null',
  'net_operating_expenditures_ytd?': 'number | null',
  'non_allocated_fed_election_activity_period?': 'number | null',
  'non_allocated_fed_election_activity_ytd?': 'number | null',
  'nonfed_share_allocated_disbursements_period?': 'number | null',
  'offsets_to_operating_expenditures_period?': type('number | null').describe(
    'Offsets to operating expenditures total for the reporting period',
  ),
  'offsets_to_operating_expenditures_ytd?': type('number | null').describe(
    'Offsets to operating expenditures total for the year to date',
  ),
  'other_disbursements_period?': type('number | null').describe(
    'Other disbursements total for the reporting period',
  ),
  'other_disbursements_ytd?': type('number | null').describe(
    'Other disbursements total for the year to date',
  ),
  'other_fed_operating_expenditures_period?': 'number | null',
  'other_fed_operating_expenditures_ytd?': 'number | null',
  'other_fed_receipts_period?': 'number | null',
  'other_fed_receipts_ytd?': 'number | null',
  'other_political_committee_contributions_period?': type('number | null').describe(
    'Other committees contributions total for the reporting period',
  ),
  'other_political_committee_contributions_ytd?': type('number | null').describe(
    'Other committees contributions total for the year to date',
  ),
  'pdf_url?': 'string',
  'political_party_committee_contributions_period?': type('number | null').describe(
    'Party committees contributions total for the reporting period',
  ),
  'political_party_committee_contributions_ytd?': type('number | null').describe(
    'Party committees contributions total for the year to date',
  ),
  'previous_file_number?': 'number | null',
  'receipt_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date the FEC received the electronic or paper record'),
  'refunded_individual_contributions_period?': type('number | null').describe(
    'Individual refunds total for the reporting period',
  ),
  'refunded_individual_contributions_ytd?': type('number | null').describe(
    'Individual refunds total for the year to date',
  ),
  'refunded_other_political_committee_contributions_period?': type('number | null').describe(
    'Other committee refunds total for the reporting period',
  ),
  'refunded_other_political_committee_contributions_ytd?': type('number | null').describe(
    'Other committee refunds total for the year to date',
  ),
  'refunded_political_party_committee_contributions_period?': type('number | null').describe(
    'Political party refunds total for the reporting period',
  ),
  'refunded_political_party_committee_contributions_ytd?': type('number | null').describe(
    'Political party refunds total for the year to date',
  ),
  'report_form?': 'string',
  'report_type?': type('string | null').describe(
    'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
  ),
  'report_type_full?': type('string | null').describe(
    'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
  ),
  'report_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
  ),
  'shared_fed_activity_nonfed_ytd?': 'number | null',
  'shared_fed_activity_period?': 'number | null',
  'shared_fed_activity_ytd?': 'number | null',
  'shared_fed_operating_expenditures_period?': 'number | null',
  'shared_fed_operating_expenditures_ytd?': 'number | null',
  'shared_nonfed_operating_expenditures_period?': 'number | null',
  'shared_nonfed_operating_expenditures_ytd?': 'number | null',
  'subtotal_summary_page_period?': 'number | null',
  'subtotal_summary_ytd?': 'number | null',
  'total_contribution_refunds_period?': type('number | null').describe(
    'Total contribution refunds total for the reporting period',
  ),
  'total_contribution_refunds_ytd?': type('number | null').describe(
    'Total contribution refunds total for the year to date',
  ),
  'total_contributions_period?': type('number | null').describe(
    'Contribution total for the reporting period',
  ),
  'total_contributions_ytd?': type('number | null').describe(
    'Contribution total for the year to date',
  ),
  'total_disbursements_period?': type('number | null').describe(
    'Disbursements total for the reporting period',
  ),
  'total_disbursements_ytd?': type('number | null').describe(
    'Disbursements total for the year to date',
  ),
  'total_fed_disbursements_period?': 'number | null',
  'total_fed_disbursements_ytd?': 'number | null',
  'total_fed_election_activity_period?': 'number | null',
  'total_fed_election_activity_ytd?': 'number | null',
  'total_fed_operating_expenditures_period?': 'number | null',
  'total_fed_operating_expenditures_ytd?': 'number | null',
  'total_fed_receipts_period?': 'number | null',
  'total_fed_receipts_ytd?': 'number | null',
  'total_individual_contributions_period?': type('number | null').describe(
    'Individual contributions total for the reporting period',
  ),
  'total_individual_contributions_ytd?': type('number | null').describe(
    'Individual contributions total for the year to date',
  ),
  'total_nonfed_transfers_period?': 'number | null',
  'total_nonfed_transfers_ytd?': 'number | null',
  'total_operating_expenditures_period?': 'number | null',
  'total_operating_expenditures_ytd?': 'number | null',
  'total_receipts_period?': type('number | null').describe(
    'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
  ),
  'total_receipts_ytd?': type('number | null').describe(
    'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
  ),
  'transfers_from_affiliated_party_period?': 'number | null',
  'transfers_from_affiliated_party_ytd?': 'number | null',
  'transfers_from_nonfed_account_period?': 'number | null',
  'transfers_from_nonfed_account_ytd?': 'number | null',
  'transfers_from_nonfed_levin_period?': 'number | null',
  'transfers_from_nonfed_levin_ytd?': 'number | null',
  'transfers_to_affiliated_committee_period?': 'number | null',
  'transfers_to_affilitated_committees_ytd?': 'number | null',
})

export type CommitteeReportsPacParty = typeof CommitteeReportsPacPartySchema.infer

export const CommitteeReportsPacPartyPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CommitteeReportsPacPartySchema).array(),
})

export type CommitteeReportsPacPartyPage = typeof CommitteeReportsPacPartyPageSchema.infer

export const CommitteeReportsPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CommitteeReportsSchema).array(),
})

export type CommitteeReportsPage = typeof CommitteeReportsPageSchema.infer

export const CommitteeReportsPresidentialSchema = type({
  'amendment_chain?': type('number[] | null').describe(
    '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
  ),
  'amendment_indicator?': 'string | null',
  'amendment_indicator_full?': 'string | null',
  'beginning_image_number?': 'string',
  'candidate_contribution_period?': 'number | null',
  'candidate_contribution_ytd?': 'number | null',
  'cash_on_hand_beginning_period?': type('number | null').describe(
    'Balance for the committee at the start of the two-year period',
  ),
  'cash_on_hand_end_period?': type('number | null').describe(
    'Ending cash balance on the most recent filing',
  ),
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_name?': type('string | null').describe(
    'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
  ),
  'committee_type?': 'string',
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Ending date of the reporting period'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Beginning date of the reporting period'),
  'csv_url?': 'string',
  'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  ),
  'debts_owed_by_committee?': type('number | null').describe('Debts owed by the committee'),
  'debts_owed_to_committee?': type('number | null').describe('Debts owed to the committee'),
  'document_description?': 'string',
  'end_image_number?': 'string',
  'exempt_legal_accounting_disbursement_period?': 'number | null',
  'exempt_legal_accounting_disbursement_ytd?': 'number | null',
  'expenditure_subject_to_limits?': 'number | null',
  'fec_file_id?': 'string',
  'fec_url?': 'string',
  'federal_funds_period?': 'number | null',
  'federal_funds_ytd?': 'number | null',
  'file_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'fundraising_disbursements_period?': 'number | null',
  'fundraising_disbursements_ytd?': 'number | null',
  'html_url?': type('string | null').describe('\nHTML link to the filing.\n'),
  'individual_itemized_contributions_period?': type('number | null').describe(
    'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the reporting period',
  ),
  'individual_itemized_contributions_ytd?': type('number | null').describe(
    'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less. total for the year to date',
  ),
  'individual_unitemized_contributions_period?': type('number | null').describe(
    'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the reporting period',
  ),
  'individual_unitemized_contributions_ytd?': type('number | null').describe(
    'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total. total for the year to date',
  ),
  'is_amended?': type('boolean | null').describe(
    '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
  ),
  'items_on_hand_liquidated?': 'number | null',
  'loans_received_from_candidate_period?': 'number | null',
  'loans_received_from_candidate_ytd?': 'number | null',
  'means_filed?': type('string | null').describe(
    'The method used to file with the FEC, either electronic or on paper.',
  ),
  'most_recent?': type('boolean | null').describe(
    '\nReport is either new or is the most-recently filed amendment\n',
  ),
  'most_recent_file_number?': 'number | null',
  'net_contributions_cycle_to_date?': 'number | null',
  'net_operating_expenditures_cycle_to_date?': 'number | null',
  'offsets_to_fundraising_expenditures_period?': 'number | null',
  'offsets_to_fundraising_expenditures_ytd?': 'number | null',
  'offsets_to_legal_accounting_period?': 'number | null',
  'offsets_to_legal_accounting_ytd?': 'number | null',
  'offsets_to_operating_expenditures_period?': type('number | null').describe(
    'Offsets to operating expenditures total for the reporting period',
  ),
  'offsets_to_operating_expenditures_ytd?': type('number | null').describe(
    'Offsets to operating expenditures total for the year to date',
  ),
  'operating_expenditures_period?': 'number | null',
  'operating_expenditures_ytd?': 'number | null',
  'other_disbursements_period?': type('number | null').describe(
    'Other disbursements total for the reporting period',
  ),
  'other_disbursements_ytd?': type('number | null').describe(
    'Other disbursements total for the year to date',
  ),
  'other_loans_received_period?': 'number | null',
  'other_loans_received_ytd?': 'number | null',
  'other_political_committee_contributions_period?': type('number | null').describe(
    'Other committees contributions total for the reporting period',
  ),
  'other_political_committee_contributions_ytd?': type('number | null').describe(
    'Other committees contributions total for the year to date',
  ),
  'other_receipts_period?': 'number | null',
  'other_receipts_ytd?': 'number | null',
  'pdf_url?': 'string',
  'political_party_committee_contributions_period?': type('number | null').describe(
    'Party committees contributions total for the reporting period',
  ),
  'political_party_committee_contributions_ytd?': type('number | null').describe(
    'Party committees contributions total for the year to date',
  ),
  'previous_file_number?': 'number | null',
  'receipt_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date the FEC received the electronic or paper record'),
  'refunded_individual_contributions_period?': type('number | null').describe(
    'Individual refunds total for the reporting period',
  ),
  'refunded_individual_contributions_ytd?': type('number | null').describe(
    'Individual refunds total for the year to date',
  ),
  'refunded_other_political_committee_contributions_period?': type('number | null').describe(
    'Other committee refunds total for the reporting period',
  ),
  'refunded_other_political_committee_contributions_ytd?': type('number | null').describe(
    'Other committee refunds total for the year to date',
  ),
  'refunded_political_party_committee_contributions_period?': type('number | null').describe(
    'Political party refunds total for the reporting period',
  ),
  'refunded_political_party_committee_contributions_ytd?': type('number | null').describe(
    'Political party refunds total for the year to date',
  ),
  'repayments_loans_made_by_candidate_period?': 'number | null',
  'repayments_loans_made_candidate_ytd?': 'number | null',
  'repayments_other_loans_period?': 'number | null',
  'repayments_other_loans_ytd?': 'number | null',
  'report_form?': 'string',
  'report_type?': type('string | null').describe(
    'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
  ),
  'report_type_full?': type('string | null').describe(
    'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
  ),
  'report_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
  ),
  'subtotal_summary_period?': 'number | null',
  'total_contribution_refunds_period?': type('number | null').describe(
    'Total contribution refunds total for the reporting period',
  ),
  'total_contribution_refunds_ytd?': type('number | null').describe(
    'Total contribution refunds total for the year to date',
  ),
  'total_contributions_period?': type('number | null').describe(
    'Contribution total for the reporting period',
  ),
  'total_contributions_ytd?': type('number | null').describe(
    'Contribution total for the year to date',
  ),
  'total_disbursements_period?': type('number | null').describe(
    'Disbursements total for the reporting period',
  ),
  'total_disbursements_ytd?': type('number | null').describe(
    'Disbursements total for the year to date',
  ),
  'total_individual_contributions_period?': type('number | null').describe(
    'Individual contributions total for the reporting period',
  ),
  'total_individual_contributions_ytd?': type('number | null').describe(
    'Individual contributions total for the year to date',
  ),
  'total_loan_repayments_made_period?': 'number | null',
  'total_loan_repayments_made_ytd?': 'number | null',
  'total_loans_received_period?': 'number | null',
  'total_loans_received_ytd?': 'number | null',
  'total_offsets_to_operating_expenditures_period?': 'number | null',
  'total_offsets_to_operating_expenditures_ytd?': 'number | null',
  'total_period?': 'number | null',
  'total_receipts_period?': type('number | null').describe(
    'Anything of value (money, goods, services or property) received by a political committee total for the reporting period',
  ),
  'total_receipts_ytd?': type('number | null').describe(
    'Anything of value (money, goods, services or property) received by a political committee total for the year to date',
  ),
  'total_ytd?': 'number | null',
  'transfers_from_affiliated_committee_period?': 'number | null',
  'transfers_from_affiliated_committee_ytd?': 'number | null',
  'transfers_to_other_authorized_committee_period?': 'number | null',
  'transfers_to_other_authorized_committee_ytd?': 'number | null',
})

export type CommitteeReportsPresidential = typeof CommitteeReportsPresidentialSchema.infer

export const CommitteeReportsPresidentialPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CommitteeReportsPresidentialSchema).array(),
})

export type CommitteeReportsPresidentialPage = typeof CommitteeReportsPresidentialPageSchema.infer

export const CommitteeSearchSchema = type({
  'id?': 'string',
  'is_active?': 'boolean',
  'name?': 'string',
})

export type CommitteeSearch = typeof CommitteeSearchSchema.infer

export const CommitteeSearchListSchema = type({ 'results?': type(CommitteeSearchSchema).array() })

export type CommitteeSearchList = typeof CommitteeSearchListSchema.infer

export const CommitteeTotalsSchema = type({
  'all_loans_received?': 'number | null',
  'all_other_loans?': 'number | null',
  'allocated_federal_election_levin_share?': 'number | null',
  'candidate_contribution?': 'number | null',
  'cash_on_hand_beginning_period?': 'number | null',
  'committee_designation?': type('string | null').describe(
    'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
  ),
  'committee_designation_full?': type('string | null').describe(
    'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
  ),
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_name?': type('string | null').describe(
    'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
  ),
  'committee_state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe("\nState of the committee's address as filed on the Form 1\n"),
  'committee_type?': type('string | null').describe(
    'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
  ),
  'committee_type_full?': type('string | null').describe(
    'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
  ),
  'contribution_refunds?': 'number | null',
  'contributions?': type('number | null').describe('Contribution'),
  'contributions_ie_and_party_expenditures_made_percent?': 'number',
  'convention_exp?': 'number | null',
  'coordinated_expenditures_by_party_committee?': 'number | null',
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  ),
  'disbursements?': type('number | null').describe('Disbursements'),
  'exempt_legal_accounting_disbursement?': 'number | null',
  'exp_prior_years_subject_limits?': 'number | null',
  'exp_subject_limits?': 'number | null',
  'fed_candidate_committee_contributions?': 'number | null',
  'fed_candidate_contribution_refunds?': 'number | null',
  'fed_disbursements?': 'number | null',
  'fed_election_activity?': 'number | null',
  'fed_operating_expenditures?': 'number | null',
  'fed_receipts?': 'number | null',
  'federal_funds?': 'number | null',
  'filing_frequency?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    ),
  'filing_frequency_full?': type('string | null').describe(
    'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
  ),
  'first_f1_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's first Form 1"),
  'first_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    ),
  'fundraising_disbursements?': 'number | null',
  'independent_expenditures?': 'number | null',
  'individual_contributions?': 'number | null',
  'individual_contributions_percent?': 'number',
  'individual_itemized_contributions?': type('number | null').describe(
    'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
  ),
  'individual_unitemized_contributions?': type('number | null').describe(
    'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
  ),
  'itemized_convention_exp?': 'number | null',
  'itemized_other_disb?': 'number | null',
  'itemized_other_income?': 'number | null',
  'itemized_other_refunds?': 'number | null',
  'itemized_refunds_relating_convention_exp?': 'number | null',
  'last_beginning_image_number?': 'string',
  'last_cash_on_hand_end_period?': 'number',
  'last_debts_owed_by_committee?': 'number | null',
  'last_debts_owed_to_committee?': 'number | null',
  'last_report_type_full?': 'string | null',
  'last_report_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'loan_repayments?': 'number | null',
  'loan_repayments_candidate_loans?': 'number | null',
  'loan_repayments_made?': 'number | null',
  'loan_repayments_other_loans?': 'number | null',
  'loan_repayments_received?': 'number | null',
  'loans?': 'number | null',
  'loans_and_loan_repayments_made?': 'number | null',
  'loans_and_loan_repayments_received?': 'number | null',
  'loans_made?': 'number | null',
  'loans_made_by_candidate?': 'number | null',
  'loans_received?': 'number | null',
  'loans_received_from_candidate?': 'number | null',
  'net_contributions?': 'number | null',
  'net_operating_expenditures?': 'number | null',
  'non_allocated_fed_election_activity?': 'number | null',
  'offsets_to_fundraising_expenditures?': 'number | null',
  'offsets_to_legal_accounting?': 'number | null',
  'offsets_to_operating_expenditures?': 'number | null',
  'operating_expenditures?': 'number | null',
  'operating_expenditures_percent?': 'number',
  'organization_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'organization_type_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'other_disbursements?': 'number | null',
  'other_fed_operating_expenditures?': 'number | null',
  'other_fed_receipts?': 'number | null',
  'other_loans_received?': 'number | null',
  'other_political_committee_contributions?': 'number | null',
  'other_receipts?': 'number | null',
  'other_refunds?': 'number | null',
  'party_and_other_committee_contributions_percent?': 'number',
  'party_full?': type('string | null').describe('Party affiliated with a candidate or committee'),
  'pdf_url?': 'string',
  'political_party_committee_contributions?': 'number | null',
  'receipts?': 'number | null',
  'refunded_individual_contributions?': 'number | null',
  'refunded_other_political_committee_contributions?': 'number | null',
  'refunded_political_party_committee_contributions?': 'number | null',
  'refunds_relating_convention_exp?': 'number | null',
  'repayments_loans_made_by_candidate?': 'number | null',
  'repayments_other_loans?': 'number | null',
  'report_form?': 'string',
  'shared_fed_activity?': 'number | null',
  'shared_fed_activity_nonfed?': 'number | null',
  'shared_fed_operating_expenditures?': 'number | null',
  'shared_nonfed_operating_expenditures?': 'number | null',
  'total_exp_subject_limits?': 'number | null',
  'total_independent_contributions?': 'number | null',
  'total_independent_expenditures?': 'number | null',
  'total_offsets_to_operating_expenditures?': 'number | null',
  'total_transfers?': 'number | null',
  'transaction_coverage_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'transfers_from_affiliated_committee?': 'number | null',
  'transfers_from_affiliated_party?': 'number | null',
  'transfers_from_nonfed_account?': 'number | null',
  'transfers_from_nonfed_levin?': 'number | null',
  'transfers_from_other_authorized_committee?': 'number | null',
  'transfers_to_affiliated_committee?': 'number | null',
  'transfers_to_other_authorized_committee?': 'number | null',
  'treasurer_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    ),
  'unitemized_convention_exp?': 'number | null',
  'unitemized_other_disb?': 'number | null',
  'unitemized_other_income?': 'number | null',
  'unitemized_other_refunds?': 'number | null',
  'unitemized_refunds_relating_convention_exp?': 'number | null',
})

export type CommitteeTotals = typeof CommitteeTotalsSchema.infer

export const CommitteeTotalsHouseSenateSchema = type({
  'all_other_loans?': 'number | null',
  'candidate_contribution?': 'number | null',
  'cash_on_hand_beginning_period?': 'number | null',
  'committee_designation?': type('string | null').describe(
    'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
  ),
  'committee_designation_full?': type('string | null').describe(
    'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
  ),
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_name?': type('string | null').describe(
    'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
  ),
  'committee_state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe("\nState of the committee's address as filed on the Form 1\n"),
  'committee_type?': type('string | null').describe(
    'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
  ),
  'committee_type_full?': type('string | null').describe(
    'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
  ),
  'contribution_refunds?': 'number | null',
  'contributions?': type('number | null').describe('Contribution'),
  'contributions_ie_and_party_expenditures_made_percent?': 'number',
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  ),
  'disbursements?': type('number | null').describe('Disbursements'),
  'filing_frequency?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    ),
  'filing_frequency_full?': type('string | null').describe(
    'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
  ),
  'first_f1_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's first Form 1"),
  'first_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    ),
  'individual_contributions?': 'number | null',
  'individual_contributions_percent?': 'number',
  'individual_itemized_contributions?': type('number | null').describe(
    'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
  ),
  'individual_unitemized_contributions?': type('number | null').describe(
    'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
  ),
  'last_beginning_image_number?': 'string',
  'last_cash_on_hand_end_period?': 'number',
  'last_debts_owed_by_committee?': 'number | null',
  'last_debts_owed_to_committee?': 'number | null',
  'last_report_type_full?': 'string | null',
  'last_report_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'loan_repayments?': 'number | null',
  'loan_repayments_candidate_loans?': 'number | null',
  'loan_repayments_other_loans?': 'number | null',
  'loans?': 'number | null',
  'loans_made_by_candidate?': 'number | null',
  'net_contributions?': 'number | null',
  'net_operating_expenditures?': 'number | null',
  'offsets_to_operating_expenditures?': 'number | null',
  'operating_expenditures?': 'number | null',
  'operating_expenditures_percent?': 'number',
  'organization_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'organization_type_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'other_disbursements?': 'number | null',
  'other_political_committee_contributions?': 'number | null',
  'other_receipts?': 'number | null',
  'party_and_other_committee_contributions_percent?': 'number',
  'party_full?': type('string | null').describe('Party affiliated with a candidate or committee'),
  'pdf_url?': 'string',
  'political_party_committee_contributions?': 'number | null',
  'receipts?': 'number | null',
  'refunded_individual_contributions?': 'number | null',
  'refunded_other_political_committee_contributions?': 'number | null',
  'refunded_political_party_committee_contributions?': 'number | null',
  'report_form?': 'string',
  'transaction_coverage_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'transfers_from_other_authorized_committee?': 'number | null',
  'transfers_to_other_authorized_committee?': 'number | null',
  'treasurer_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    ),
})

export type CommitteeTotalsHouseSenate = typeof CommitteeTotalsHouseSenateSchema.infer

export const CommitteeTotalsHouseSenatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CommitteeTotalsHouseSenateSchema).array(),
})

export type CommitteeTotalsHouseSenatePage = typeof CommitteeTotalsHouseSenatePageSchema.infer

export const CommitteeTotalsIEOnlySchema = type({
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe("\nState of the committee's address as filed on the Form 1\n"),
  'contributions_ie_and_party_expenditures_made_percent?': 'number',
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Ending date of the reporting period'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Beginning date of the reporting period'),
  'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  ),
  'filing_frequency?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    ),
  'filing_frequency_full?': type('string | null').describe(
    'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
  ),
  'first_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    ),
  'individual_contributions_percent?': 'number',
  'last_beginning_image_number?': 'string',
  'last_cash_on_hand_end_period?': 'number',
  'operating_expenditures_percent?': 'number',
  'party_and_other_committee_contributions_percent?': 'number',
  'pdf_url?': 'string',
  'report_form?': 'string',
  'total_independent_contributions?': 'number | null',
  'total_independent_expenditures?': 'number | null',
  'transaction_coverage_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type CommitteeTotalsIEOnly = typeof CommitteeTotalsIEOnlySchema.infer

export const CommitteeTotalsIEOnlyPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CommitteeTotalsIEOnlySchema).array(),
})

export type CommitteeTotalsIEOnlyPage = typeof CommitteeTotalsIEOnlyPageSchema.infer

export const CommitteeTotalsPacPartySchema = type({
  'all_loans_received?': 'number | null',
  'allocated_federal_election_levin_share?': 'number | null',
  'cash_on_hand_beginning_period?': 'number | null',
  'committee_designation?': type('string | null').describe(
    'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
  ),
  'committee_designation_full?': type('string | null').describe(
    'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
  ),
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_name?': type('string | null').describe(
    'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
  ),
  'committee_state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe("\nState of the committee's address as filed on the Form 1\n"),
  'committee_type?': type('string | null').describe(
    'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
  ),
  'committee_type_full?': type('string | null').describe(
    'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
  ),
  'contribution_refunds?': 'number | null',
  'contributions?': type('number | null').describe('Contribution'),
  'contributions_ie_and_party_expenditures_made_percent?': 'number',
  'convention_exp?': 'number | null',
  'coordinated_expenditures_by_party_committee?': 'number | null',
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  ),
  'disbursements?': type('number | null').describe('Disbursements'),
  'exp_prior_years_subject_limits?': 'number | null',
  'exp_subject_limits?': 'number | null',
  'fed_candidate_committee_contributions?': 'number | null',
  'fed_candidate_contribution_refunds?': 'number | null',
  'fed_disbursements?': 'number | null',
  'fed_election_activity?': 'number | null',
  'fed_operating_expenditures?': 'number | null',
  'fed_receipts?': 'number | null',
  'federal_funds?': 'number | null',
  'filing_frequency?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    ),
  'filing_frequency_full?': type('string | null').describe(
    'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
  ),
  'first_f1_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's first Form 1"),
  'first_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    ),
  'independent_expenditures?': 'number | null',
  'individual_contributions?': 'number | null',
  'individual_contributions_percent?': 'number',
  'individual_itemized_contributions?': type('number | null').describe(
    'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
  ),
  'individual_unitemized_contributions?': type('number | null').describe(
    'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
  ),
  'itemized_convention_exp?': 'number | null',
  'itemized_other_disb?': 'number | null',
  'itemized_other_income?': 'number | null',
  'itemized_other_refunds?': 'number | null',
  'itemized_refunds_relating_convention_exp?': 'number | null',
  'last_beginning_image_number?': 'string',
  'last_cash_on_hand_end_period?': 'number',
  'last_debts_owed_by_committee?': 'number | null',
  'last_debts_owed_to_committee?': 'number | null',
  'last_report_type_full?': 'string | null',
  'last_report_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'loan_repayments_made?': 'number | null',
  'loan_repayments_received?': 'number | null',
  'loans_and_loan_repayments_made?': 'number | null',
  'loans_and_loan_repayments_received?': 'number | null',
  'loans_made?': 'number | null',
  'net_contributions?': 'number | null',
  'net_operating_expenditures?': 'number | null',
  'non_allocated_fed_election_activity?': 'number | null',
  'offsets_to_operating_expenditures?': 'number | null',
  'operating_expenditures?': 'number | null',
  'operating_expenditures_percent?': 'number',
  'organization_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'organization_type_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'other_disbursements?': 'number | null',
  'other_fed_operating_expenditures?': 'number | null',
  'other_fed_receipts?': 'number | null',
  'other_political_committee_contributions?': 'number | null',
  'other_refunds?': 'number | null',
  'party_and_other_committee_contributions_percent?': 'number',
  'party_full?': type('string | null').describe('Party affiliated with a candidate or committee'),
  'pdf_url?': 'string',
  'political_party_committee_contributions?': 'number | null',
  'receipts?': 'number | null',
  'refunded_individual_contributions?': 'number | null',
  'refunded_other_political_committee_contributions?': 'number | null',
  'refunded_political_party_committee_contributions?': 'number | null',
  'refunds_relating_convention_exp?': 'number | null',
  'report_form?': 'string',
  'shared_fed_activity?': 'number | null',
  'shared_fed_activity_nonfed?': 'number | null',
  'shared_fed_operating_expenditures?': 'number | null',
  'shared_nonfed_operating_expenditures?': 'number | null',
  'sponsor_candidate_ids?': type('string[] | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office. This is a filter for Leadership PAC sponsor.\n',
  ),
  'sponsor_candidate_list?': type(
    type({
      'sponsor_candidate_id?': type('string | null').describe(
        '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
      ),
      'sponsor_candidate_name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      )
        .or('null')
        .describe('Name of candidate running for office'),
    }),
  ).array(),
  'total_exp_subject_limits?': 'number | null',
  'total_transfers?': 'number | null',
  'transaction_coverage_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'transfers_from_affiliated_party?': 'number | null',
  'transfers_from_nonfed_account?': 'number | null',
  'transfers_from_nonfed_levin?': 'number | null',
  'transfers_to_affiliated_committee?': 'number | null',
  'treasurer_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    ),
  'unitemized_convention_exp?': 'number | null',
  'unitemized_other_disb?': 'number | null',
  'unitemized_other_income?': 'number | null',
  'unitemized_other_refunds?': 'number | null',
  'unitemized_refunds_relating_convention_exp?': 'number | null',
})

export type CommitteeTotalsPacParty = typeof CommitteeTotalsPacPartySchema.infer

export const CommitteeTotalsPacPartyPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CommitteeTotalsPacPartySchema).array(),
})

export type CommitteeTotalsPacPartyPage = typeof CommitteeTotalsPacPartyPageSchema.infer

export const CommitteeTotalsPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CommitteeTotalsSchema).array(),
})

export type CommitteeTotalsPage = typeof CommitteeTotalsPageSchema.infer

export const CommitteeTotalsPerCycleSchema = type({
  'candidate_contribution?': 'number | null',
  'cash_on_hand_beginning_period?': 'number | null',
  'committee_designation?': type('string | null').describe(
    'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
  ),
  'committee_designation_full?': type('string | null').describe(
    'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
  ),
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_name?': type('string | null').describe(
    'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
  ),
  'committee_state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe("\nState of the committee's address as filed on the Form 1\n"),
  'committee_type?': type('string | null').describe(
    'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
  ),
  'committee_type_full?': type('string | null').describe(
    'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
  ),
  'contribution_refunds?': 'number | null',
  'contributions?': type('number | null').describe('Contribution'),
  'contributions_ie_and_party_expenditures_made_percent?': 'number',
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  ),
  'disbursements?': type('number | null').describe('Disbursements'),
  'exempt_legal_accounting_disbursement?': 'number | null',
  'federal_funds?': 'number | null',
  'filing_frequency?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    ),
  'filing_frequency_full?': type('string | null').describe(
    'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
  ),
  'first_f1_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's first Form 1"),
  'first_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    ),
  'fundraising_disbursements?': 'number | null',
  'individual_contributions?': 'number | null',
  'individual_contributions_percent?': 'number',
  'individual_itemized_contributions?': type('number | null').describe(
    'Individual itemized contributions are from individuals whose aggregate contributions total over $200 per individual per year. Be aware, some filers choose to itemize donations $200 or less.',
  ),
  'individual_unitemized_contributions?': type('number | null').describe(
    'Unitemized contributions are made individuals whose aggregate contributions total $200 or less per individual per year. Be aware, some filers choose to itemize donations $200 or less and in that case those donations will appear in the itemized total.',
  ),
  'last_beginning_image_number?': 'string',
  'last_cash_on_hand_end_period?': 'number',
  'last_debts_owed_by_committee?': 'number | null',
  'last_debts_owed_to_committee?': 'number | null',
  'last_report_type_full?': 'string | null',
  'last_report_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'loan_repayments_made?': 'number | null',
  'loans_received?': 'number | null',
  'loans_received_from_candidate?': 'number | null',
  'net_contributions?': 'number | null',
  'net_operating_expenditures?': 'number | null',
  'offsets_to_fundraising_expenditures?': 'number | null',
  'offsets_to_legal_accounting?': 'number | null',
  'offsets_to_operating_expenditures?': 'number | null',
  'operating_expenditures?': 'number | null',
  'operating_expenditures_percent?': 'number',
  'organization_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'organization_type_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'other_disbursements?': 'number | null',
  'other_loans_received?': 'number | null',
  'other_political_committee_contributions?': 'number | null',
  'other_receipts?': 'number | null',
  'party_and_other_committee_contributions_percent?': 'number',
  'party_full?': type('string | null').describe('Party affiliated with a candidate or committee'),
  'pdf_url?': 'string',
  'political_party_committee_contributions?': 'number | null',
  'receipts?': 'number | null',
  'refunded_individual_contributions?': 'number | null',
  'refunded_other_political_committee_contributions?': 'number | null',
  'refunded_political_party_committee_contributions?': 'number | null',
  'repayments_loans_made_by_candidate?': 'number | null',
  'repayments_other_loans?': 'number | null',
  'report_form?': 'string',
  'total_offsets_to_operating_expenditures?': 'number | null',
  'transaction_coverage_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'transfers_from_affiliated_committee?': 'number | null',
  'transfers_to_other_authorized_committee?': 'number | null',
  'treasurer_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    ),
})

export type CommitteeTotalsPerCycle = typeof CommitteeTotalsPerCycleSchema.infer

export const CommitteeTotalsPerCyclePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CommitteeTotalsPerCycleSchema).array(),
})

export type CommitteeTotalsPerCyclePage = typeof CommitteeTotalsPerCyclePageSchema.infer

export const CommunicationCostSchema = type({
  'action_code?': 'string | null',
  'action_code_full?': 'string | null',
  'candidate_first_name?': 'string | null',
  'candidate_id?': 'string | null',
  'candidate_last_name?': 'string | null',
  'candidate_middle_name?': 'string | null',
  'candidate_name?': 'string | null',
  'candidate_office?': 'string | null',
  'candidate_office_district?': 'string | null',
  'candidate_office_full?': 'string | null',
  'candidate_office_state?': 'string | null',
  'committee_id?': 'string | null',
  'committee_name?': 'string | null',
  'communication_class?': 'string | null',
  'communication_type?': 'string | null',
  'communication_type_full?': 'string | null',
  'cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'file_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'form_type_code?': 'string | null',
  'image_number?': 'string | null',
  'original_sub_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'pdf_url?': 'string | null',
  'primary_general_indicator?': 'string | null',
  'primary_general_indicator_description?': 'string | null',
  'purpose?': 'string | null',
  'report_type?': 'string | null',
  'report_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'schedule_type?': 'string | null',
  'schedule_type_full?': 'string | null',
  'state_full?': 'string | null',
  'sub_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'support_oppose_indicator?': 'string | null',
  'tran_id?': 'string | null',
  'transaction_amount?': 'number | null',
  'transaction_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'transaction_type?': 'string | null',
})

export type CommunicationCost = typeof CommunicationCostSchema.infer

export const CommunicationCostByCandidateSchema = type({
  'candidate?': 'string | null',
  'candidate_id?': 'string',
  'candidate_name?': 'string',
  'committee?': 'string | null',
  'committee_id?': 'string',
  'committee_name?': 'string',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  support_oppose_indicator: type('string').describe(
    'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
  ),
  'total?': 'number',
})

export type CommunicationCostByCandidate = typeof CommunicationCostByCandidateSchema.infer

export const CommunicationCostByCandidatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CommunicationCostByCandidateSchema).array(),
})

export type CommunicationCostByCandidatePage = typeof CommunicationCostByCandidatePageSchema.infer

export const CommunicationCostPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(CommunicationCostSchema).array(),
})

export type CommunicationCostPage = typeof CommunicationCostPageSchema.infer

export const ECTotalsByCandidateSchema = type({
  'candidate_id?': 'string',
  'cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': 'number',
})

export type ECTotalsByCandidate = typeof ECTotalsByCandidateSchema.infer

export const ECTotalsByCandidatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ECTotalsByCandidateSchema).array(),
})

export type ECTotalsByCandidatePage = typeof ECTotalsByCandidatePageSchema.infer

export const EFilingsSchema = type({
  'amended_by?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'amendment_chain?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  'amendment_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('\nNumber of times the report has been amended.\n'),
  'amends_file?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    '\nFor amendments, this file_number is the file_number of the previous report that is being amended. Refer to the amended_by for the most recent version of the report.\n',
  ),
  'beginning_image_number?': 'string',
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_name?': type('string | null').describe(
    'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
  ),
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Ending date of the reporting period'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Beginning date of the reporting period'),
  'csv_url?': 'string',
  'document_description?': 'string',
  'ending_image_number?': 'string',
  'fec_file_id?': 'string',
  'fec_url?': 'string',
  'file_number?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Filing ID number',
  ),
  'filed_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Timestamp of electronic or paper record that FEC received'),
  'form_type?': type('string | null').describe(
    'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
  ),
  'html_url?': 'string',
  'is_amended?': 'boolean',
  'load_timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'Date the information was loaded into the FEC systems. This can be affected by reseting systems and other factors, refer to receipt_date for the day that the FEC received the paper or electronic document. Keep in mind that paper filings take more time to process and there can be a lag between load_date and receipt_date. This field can be helpful to identify paper records that have been processed recently.',
    ),
  'most_recent?': 'boolean',
  'most_recent_filing?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pdf_url?': 'string',
  'receipt_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date the FEC received the electronic or paper record'),
})

export type EFilings = typeof EFilingsSchema.infer

export const EFilingsPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(EFilingsSchema).array(),
})

export type EFilingsPage = typeof EFilingsPageSchema.infer

export const EfilingsAmendmentsSchema = type({
  'amendment_chain?': type('number[] | null').describe(
    '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
  ),
  'depth?': 'number | null',
  'file_number?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Filing ID number',
  ),
  'last?': 'number | null',
  'longest_chain?': 'number[] | null',
  'most_recent_filing?': 'number | null',
  'previous_file_number?': type('number | null').describe('\nPrevious filing ID number\n'),
})

export type EfilingsAmendments = typeof EfilingsAmendmentsSchema.infer

export const EfilingsAmendmentsPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(EfilingsAmendmentsSchema).array(),
})

export type EfilingsAmendmentsPage = typeof EfilingsAmendmentsPageSchema.infer

export const ElectionSchema = type({
  'candidate_election_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'candidate_id?': 'string',
  'candidate_name?': 'string',
  'candidate_pcc_id?': 'string',
  'candidate_pcc_name?': 'string',
  'cash_on_hand_end_period?': 'number',
  'committee_ids?': 'string[]',
  'coverage_end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'incumbent_challenge_full?': 'string',
  'party_full?': 'string',
  'total_disbursements?': 'number',
  'total_receipts?': 'number',
})

export type Election = typeof ElectionSchema.infer

export const ElectionDateSchema = type({
  'active_election?': 'boolean',
  'create_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date the record was created'),
  'election_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date of election'),
  'election_district?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
  ),
  'election_notes?': 'string | null',
  'election_party?': type('string | null').describe(
    'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
  ),
  'election_state?': type('string | null').describe(
    'US state or territory where a candidate runs for office',
  ),
  'election_type_full?': 'string',
  'election_type_id?': type('string | null').describe(
    'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
  ),
  'election_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Year of election'),
  'office_sought?': type('string | null').describe('Federal office candidate runs for: H, S or P'),
  'primary_general_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'update_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date the record was updated'),
})

export type ElectionDate = typeof ElectionDateSchema.infer

export const ElectionDatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ElectionDateSchema).array(),
})

export type ElectionDatePage = typeof ElectionDatePageSchema.infer

export const ElectionPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ElectionSchema).array(),
})

export type ElectionPage = typeof ElectionPageSchema.infer

export const ElectionSearchSchema = type({
  'candidate_status?': 'string',
  'cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'district?': 'string',
  'incumbent_id?': 'string',
  'incumbent_name?': 'string',
  'office?': 'string',
  'state?': 'string',
})

export type ElectionSearch = typeof ElectionSearchSchema.infer

export const ElectionSearchPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ElectionSearchSchema).array(),
})

export type ElectionSearchPage = typeof ElectionSearchPageSchema.infer

export const ElectionSummarySchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'disbursements?': 'number',
  'independent_expenditures?': 'number',
  'receipts?': 'number',
})

export type ElectionSummary = typeof ElectionSummarySchema.infer

export const ElectioneeringSchema = type({
  'amendment_indicator?': 'string | null',
  'beginning_image_number?': 'string | null',
  'calculated_candidate_share?': type('number | null').describe(
    '\n"If an electioneering cost targets several candidates, the total cost is\ndivided by the number of candidates. If it only mentions one candidate\nthe full cost of the communication is listed."\n',
  ),
  'candidate_district?': 'string | null',
  'candidate_id?': 'string | null',
  'candidate_name?': 'string | null',
  'candidate_office?': 'string | null',
  'candidate_state?': 'string | null',
  'committee_id?': 'string | null',
  'committee_name?': 'string | null',
  'communication_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      '\nIt is the airing, broadcast, cablecast or other dissemination of the communication.\n',
    ),
  'disbursement_amount?': 'number | null',
  'disbursement_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      '\nDisbursement date includes actual disbursements and execution of contracts creating\nan obligation to make disbursements (SB date of disbursement).\n',
    ),
  'election_type?': 'string',
  'file_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'link_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'number_of_candidates?': 'number | null',
  'payee_name?': type('string | null').describe(
    '\nName of the entity that received the payment.\n',
  ),
  'payee_state?': 'string | null',
  'pdf_url?': 'string | null',
  'public_distribution_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      '\nThe pubic distribution date is the date that triggers disclosure of the\nelectioneering communication (date reported on page 1 of Form 9).\n',
    ),
  'purpose_description?': 'string | null',
  'receipt_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'report_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'sb_image_num?': 'string | null',
  'sb_link_id?': 'string | null',
  'sub_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nThe identifier for each electioneering record.\n',
  ),
})

export type Electioneering = typeof ElectioneeringSchema.infer

export const ElectioneeringByCandidateSchema = type({
  'candidate?': 'string | null',
  'candidate_id?': 'string',
  'candidate_name?': 'string',
  'committee?': 'string | null',
  'committee_id?': 'string',
  'committee_name?': 'string',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': 'number',
})

export type ElectioneeringByCandidate = typeof ElectioneeringByCandidateSchema.infer

export const ElectioneeringByCandidatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ElectioneeringByCandidateSchema).array(),
})

export type ElectioneeringByCandidatePage = typeof ElectioneeringByCandidatePageSchema.infer

export const SeekInfoSchema = type({
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'last_indexes?': 'string',
  'pages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type SeekInfo = typeof SeekInfoSchema.infer

export const ElectioneeringPageSchema = type({
  'pagination?': SeekInfoSchema,
  'results?': type(ElectioneeringSchema).array(),
})

export type ElectioneeringPage = typeof ElectioneeringPageSchema.infer

export const ElectionsListSchema = type({
  'cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'district?': type('string | null').describe(
    'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
  ),
  'office?': type('string | null').describe('Federal office candidate runs for: H, S or P'),
  'state?': type('string | null').describe('US state or territory'),
})

export type ElectionsList = typeof ElectionsListSchema.infer

export const ElectionsListPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ElectionsListSchema).array(),
})

export type ElectionsListPage = typeof ElectionsListPageSchema.infer

export const EntityReceiptDisbursementTotalsSchema = type({
  'cumulative_candidate_disbursements?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe(
      'Cumulative candidate disbursements in a two year period, adjusted to avoid double counting.',
    ),
  'cumulative_candidate_receipts?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe(
      'Cumulative candidate receipts in a two year period, adjusted to avoid double counting.',
    ),
  'cumulative_pac_disbursements?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe(
      'Cumulative PAC disbursements in a two year period, adjusted to avoid double counting.',
    ),
  'cumulative_pac_receipts?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe('Cumulative PAC recipts in a two year period, adjusted to avoid double counting.'),
  'cumulative_party_disbursements?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe(
      'Cumulative party disbursements in a two year period, adjusted to avoid double counting.',
    ),
  'cumulative_party_receipts?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .or('null')
    .describe('Cumulative party receipts in a two year period, adjusted to avoid double counting.'),
  'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  ),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type EntityReceiptDisbursementTotals = typeof EntityReceiptDisbursementTotalsSchema.infer

export const EntityReceiptDisbursementTotalsPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(EntityReceiptDisbursementTotalsSchema).array(),
})

export type EntityReceiptDisbursementTotalsPage =
  typeof EntityReceiptDisbursementTotalsPageSchema.infer

export const FilingsSchema = type({
  'additional_bank_names?': type('string[] | null').describe(
    '\nAdditional banks or depositories in which the committee deposits funds, holds accounts, rents safety deposit boxes or maintains funds.\n',
  ),
  'amendment_chain?': type('number[] | null').describe(
    '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
  ),
  'amendment_indicator?': type('string | null').describe(
    '\nThe first value in the chain is the original filing.  The ordering in the chain reflects the order the\namendments were filed up to the amendment being inspected.\n',
  ),
  'amendment_version?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('\nAmendment version\n'),
  'bank_depository_city?': type('string | null').describe(
    '\nCity of bank or depository as reported on the Form 1\n',
  ),
  'bank_depository_name?': type('string | null').describe(
    '\nPrimary bank or depository in which the committee deposits funds, holds accounts, rents safety deposit boxes or maintains funds.\n',
  ),
  'bank_depository_state?': type('string | null').describe(
    '\nState of bank or depository as reported on the Form 1\n',
  ),
  'bank_depository_street_1?': type('string | null').describe(
    '\nStreet of bank or depository as reported on their Form 1.\n',
  ),
  'bank_depository_street_2?': type('string | null').describe(
    '\nSecond line of the street of bank or depository as reported on the Form 1\n',
  ),
  'bank_depository_zip?': type('string | null').describe(
    '\nZip code of bank or depository as reported on the Form 1\n',
  ),
  'beginning_image_number?': 'string',
  'candidate_id?': type('string | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  'candidate_name?': type('string | null').describe('Name of candidate running for office'),
  'cash_on_hand_beginning_period?': type('number | null').describe(
    'Balance for the committee at the start of the two-year period',
  ),
  'cash_on_hand_end_period?': type('number | null').describe(
    'Ending cash balance on the most recent filing',
  ),
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_name?': type('string | null').describe(
    'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
  ),
  'committee_type?': type('string | null').describe(
    'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
  ),
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Ending date of the reporting period'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Beginning date of the reporting period'),
  'csv_url?': 'string',
  'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  ),
  'debts_owed_by_committee?': type('number | null').describe('Debts owed by the committee'),
  'debts_owed_to_committee?': type('number | null').describe('Debts owed to the committee'),
  'document_description?': 'string',
  'document_type?': type('string | null').describe(
    '\nThe type of document for documents other than reports:\n    - 2 24 Hour Contribution Notice\n    - 4 48 Hour Contribution Notice\n    - A Debt Settlement Statement\n    - B Acknowledgment of Receipt of Debt Settlement Statement\n    - C RFAI: Debt Settlement First Notice\n    - D Commission Debt Settlement Review\n    - E Commission Response TO Debt Settlement Request\n    - F Administrative Termination\n    - G Debt Settlement Plan Amendment\n    - H Disavowal Notice\n    - I Disavowal Response\n    - J Conduit Report\n    - K Termination Approval\n    - L Repeat Non-Filer Notice\n    - M Filing Frequency Change Notice\n    - N Paper Amendment to Electronic Report\n    - O Acknowledgment of Filing Frequency Change\n    - S RFAI: Debt Settlement Second\n    - T Miscellaneous Report TO FEC\n    - V Repeat Violation Notice (441A OR 441B)\n    - P Notice of Paper Filing\n    - R F3L Filing Frequency Change Notice\n    - Q Acknowledgment of F3L Filing Frequency Change\n    - U Unregistered Committee Notice\n',
  ),
  'document_type_full?': type('string | null').describe(
    '\nThe type of document for documents other than reports:\n    - 2 24 Hour Contribution Notice\n    - 4 48 Hour Contribution Notice\n    - A Debt Settlement Statement\n    - B Acknowledgment of Receipt of Debt Settlement Statement\n    - C RFAI: Debt Settlement First Notice\n    - D Commission Debt Settlement Review\n    - E Commission Response TO Debt Settlement Request\n    - F Administrative Termination\n    - G Debt Settlement Plan Amendment\n    - H Disavowal Notice\n    - I Disavowal Response\n    - J Conduit Report\n    - K Termination Approval\n    - L Repeat Non-Filer Notice\n    - M Filing Frequency Change Notice\n    - N Paper Amendment to Electronic Report\n    - O Acknowledgment of Filing Frequency Change\n    - S RFAI: Debt Settlement Second\n    - T Miscellaneous Report TO FEC\n    - V Repeat Violation Notice (441A OR 441B)\n    - P Notice of Paper Filing\n    - R F3L Filing Frequency Change Notice\n    - Q Acknowledgment of F3L Filing Frequency Change\n    - U Unregistered Committee Notice\n',
  ),
  'election_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Year of election'),
  'ending_image_number?': 'string',
  'fec_file_id?': 'string',
  'fec_url?': 'string',
  'file_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Filing ID number'),
  'form_category?': type('string | null').describe(
    '\nThe forms filed are categorized based on the nature of the filing:\n    - REPORT F3, F3X, F3P, F3L, F4, F5, F7, F13\n    - NOTICE F5, F24, F6, F9, F10, F11\n    - STATEMENT F1, F2\n    - OTHER F1M, F8, F99, F12, FRQ\n',
  ),
  'form_type?': type('string | null').describe(
    'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
  ),
  'house_personal_funds?': type('number | null').describe('House personal funds'),
  'html_url?': type('string | null').describe('\nHTML link to the filing.\n'),
  'is_amended?': type('boolean | null').describe(
    '\nFalse indicates that a report is the most recent. True indicates that the report has been superseded by an amendment.\n',
  ),
  'means_filed?': type('string | null').describe(
    'The method used to file with the FEC, either electronic or on paper.',
  ),
  'most_recent?': type('boolean | null').describe(
    '\nReport is either new or is the most-recently filed amendment\n',
  ),
  'most_recent_file_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'net_donations?': type('number | null').describe('Net donations'),
  'office?': type('string | null').describe('Federal office candidate runs for: H, S or P'),
  'opposition_personal_funds?': type('number | null').describe('Opposition personal funds'),
  'pages?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nNumber of pages in the document\n',
  ),
  'party?': type('string | null').describe(
    'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
  ),
  'pdf_url?': type('string | null').describe('\npdf link to the filing\n'),
  'previous_file_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('\nPrevious filing ID number\n'),
  'primary_general_indicator?': type('string | null').describe('\nPrimary general indicator\n'),
  'receipt_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date the FEC received the electronic or paper record'),
  'report_type?': type('string | null').describe(
    'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
  ),
  'report_type_full?': 'string',
  'report_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
  ),
  'request_type?': type('string | null').describe(
    'Requests for additional information (RFAIs) sent to filers. The request type is based on the type of document filed:\n    - 1 Statement of Organization\n    - 2 Report of Receipts and Expenditures (Form 3 and 3X)\n    - 3 Second Notice - Reports\n    - 4 Request for Additional Information\n    - 5 Informational - Reports\n    - 6 Second Notice - Statement of Organization\n    - 7 Failure to File\n    - 8 From Public Disclosure\n    - 9 From Multi Candidate Status\n',
  ),
  'senate_personal_funds?': type('number | null').describe('Senate personal funds'),
  'state?': type('string | null').describe(
    'US state or territory where a candidate runs for office',
  ),
  'sub_id?': 'string',
  'total_communication_cost?': type('number | null').describe('Total communications cost'),
  'total_disbursements?': type('number | null').describe('Total disbursements'),
  'total_independent_expenditures?': type('number | null').describe(
    'Total independent expenditures',
  ),
  'total_individual_contributions?': type('number | null').describe(
    'Total individual contributions',
  ),
  'total_receipts?': type('number | null').describe('Total receipts'),
  'treasurer_name?': type('string | null').describe(
    "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
  ),
  'update_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date the record was updated'),
})

export type Filings = typeof FilingsSchema.infer

export const FilingsPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(FilingsSchema).array(),
})

export type FilingsPage = typeof FilingsPageSchema.infer

export const IETotalsByCandidateSchema = type({
  'candidate_id?': 'string',
  'cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'support_oppose_indicator?': 'string',
  'total?': 'number',
})

export type IETotalsByCandidate = typeof IETotalsByCandidateSchema.infer

export const IETotalsByCandidatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(IETotalsByCandidateSchema).array(),
})

export type IETotalsByCandidatePage = typeof IETotalsByCandidatePageSchema.infer

export const OperationsLogSchema = type({
  'amendment_indicator?': type('string | null').describe(
    'Amendent types:\n    -N   new\n    -A   amendment\n    -T   terminated\n    -C   consolidated\n    -M   multi-candidate\n    -S   secondary\n\nNULL might be new or amendment. If amendment indicator is null and the filings is the first or first in a chain treat it as if it was a new. If it is not the first or first in a chain then treat the filing as an amendment.\n',
  ),
  'beginning_image_number?': type('string | null').describe(
    '\nUnique identifier for the electronic or paper report. This number is used to construct\nPDF URLs to the original document.\n',
  ),
  'candidate_committee_id?': type('string | null').describe(
    '\nA unique identifier of the registered filer.\n',
  ),
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Ending date of the reporting period'),
  'coverage_start_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Beginning date of the reporting period'),
  'ending_image_number?': type('string | null').describe(
    'Image number is an unique identifier for each page the electronic or paper report. The last image number corresponds to the image number for the last page of the document.',
  ),
  'form_type?': type('string | null').describe(
    'The form where the underlying data comes from, for example, Form 1 would appear as F1:\n    - F1   Statement of Organization\n    - F1M  Notification of Multicandidate Status\n    - F2   Statement of Candidacy\n    - F3   Report of Receipts and Disbursements for an Authorized Committee\n    - F3P  Report of Receipts and Disbursements by an Authorized Committee of a Candidate for     The Office of President or Vice President\n    - F3L  Report of Contributions Bundled by Lobbyists/Registrants and Lobbyist/Registrant PACs\n    - F3X  Report of Receipts and Disbursements for other than an Authorized Committee\n    - F4   Report of Receipts and Disbursements for a Committee or Organization Supporting a Nomination Convention\n    - F5   Report of Independent Expenditures Made and Contributions Received\n    - F6   48 Hour Notice of Contributions/Loans Received\n    - F7   Report of Communication Costs by Corporations and Membership Organizations\n    - F8   Debt Settlement Plan\n    - F9   24 Hour Notice of Disbursements for Electioneering Communications\n    - F13  Report of Donations Accepted for Inaugural Committee\n    - F99  Miscellaneous Text\n    - FRQ  Request for Additional Information\n',
  ),
  'receipt_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Date the FEC received the electronic or paper record'),
  'report_type?': type('string | null').describe(
    'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
  ),
  'report_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
  ),
  'status_num?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    '\nStatus of the transactional report.\n    -0- Transaction is entered \n          into the system.\n          But not verified.\n    -1- Transaction is verified.\n',
  ),
  'sub_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nA unique identifier of the transactional report.\n',
  ),
  'summary_data_complete_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('\nDate when the report is entered into the database\n'),
  'summary_data_verification_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('\nSame day or a day after the report is loaded in the database\n'),
  'transaction_data_complete_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('\nDate when the report is processed completely\n'),
})

export type OperationsLog = typeof OperationsLogSchema.infer

export const OperationsLogPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(OperationsLogSchema).array(),
})

export type OperationsLogPage = typeof OperationsLogPageSchema.infer

export const PresidentialByCandidateSchema = type({
  'candidate_id?': type('string | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
  ),
  'candidate_last_name?': type('string | null').describe('\nCandidate last name\n'),
  'candidate_party_affiliation?': type('string | null').describe(
    'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
  ),
  'contributor_state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe('State of contributor'),
  'election_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Year of election'),
  'net_receipts?': type('number | null').describe('Net contributions'),
  'rounded_net_receipts?': type('number | null').describe('\nNet receipts, in millions\n'),
})

export type PresidentialByCandidate = typeof PresidentialByCandidateSchema.infer

export const PresidentialByCandidatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(PresidentialByCandidateSchema).array(),
})

export type PresidentialByCandidatePage = typeof PresidentialByCandidatePageSchema.infer

export const PresidentialBySizeSchema = type({
  'candidate_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 0 || ctx.mustBe('at most 0 characters'),
    ),
  )
    .or('null')
    .describe(
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
    ),
  'contribution_receipt_amount?': type('number | null').describe('\nContributions received\n'),
  'election_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Year of election'),
  'size?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nThe total all contributions in the following ranges:\n```\n  -0    $200 and under\n  -200  $200.01 - $499.99\n  -500  $500 - $999.99\n  -1000 $1000 - $1999.99\n  -2000 $2000 +\n```\nUnitemized contributions are included in the `0` category.\n',
  ),
  'size_range_id?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('\nThe total all contributions range id.\n'),
})

export type PresidentialBySize = typeof PresidentialBySizeSchema.infer

export const PresidentialBySizePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(PresidentialBySizeSchema).array(),
})

export type PresidentialBySizePage = typeof PresidentialBySizePageSchema.infer

export const PresidentialByStateSchema = type({
  'candidate_id?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 0 || ctx.mustBe('at most 0 characters'),
    ),
  )
    .or('null')
    .describe(
      '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
    ),
  'contribution_receipt_amount?': type('number | null').describe('\nContributions received\n'),
  'contribution_state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe('State of contributor'),
  'election_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Year of election'),
})

export type PresidentialByState = typeof PresidentialByStateSchema.infer

export const PresidentialByStatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(PresidentialByStateSchema).array(),
})

export type PresidentialByStatePage = typeof PresidentialByStatePageSchema.infer

export const PresidentialCoverageSchema = type({
  'candidate_id?': type('string | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
  ),
  'coverage_end_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Ending date of the reporting period'),
  'election_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Year of election'),
})

export type PresidentialCoverage = typeof PresidentialCoverageSchema.infer

export const PresidentialCoveragePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(PresidentialCoverageSchema).array(),
})

export type PresidentialCoveragePage = typeof PresidentialCoveragePageSchema.infer

export const PresidentialSummarySchema = type({
  'candidate_contributions_less_repayments?': type('number | null').describe(
    '\ncandidate contributions less repayments\n',
  ),
  'candidate_id?': type('string | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n  -P00000001    All candidates\n  -P00000002    Democrasts\n  -P00000003    Republicans\n',
  ),
  'candidate_last_name?': type('string | null').describe('\nCandidate last name\n'),
  'candidate_name?': type('string | null').describe('Name of candidate running for office'),
  'candidate_party_affiliation?': type('string | null').describe(
    'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
  ),
  'cash_on_hand_end?': type('number | null').describe(
    'Ending cash balance on the most recent filing',
  ),
  'committee_designation?': type('string | null').describe(
    'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
  ),
  'committee_id?': type('string | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  'committee_name?': type('string | null').describe(
    'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
  ),
  'committee_type?': type('string | null').describe(
    'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
  ),
  'debts_owed_by_committee?': type('number | null').describe('Debts owed by the committee'),
  'disbursements_less_offsets?': type('number | null').describe('\ndisbursements less offsets\n'),
  'election_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('Year of election'),
  'exempt_legal_accounting_disbursement?': type('number | null').describe(
    '\nexempt legal accounting disbursement\n',
  ),
  'federal_funds?': type('number | null').describe(
    'Federal funds: Public funding of presidential elections means that qualified presidential candidates                 receive federal government funds to pay for the valid expenses of their political campaigns                 in both the primary and general elections.',
  ),
  'fundraising_disbursements?': type('number | null').describe('\nfundraising disbursements\n'),
  'individual_contributions_less_refunds?': type('number | null').describe(
    '\nindividual contributions less refunds\n',
  ),
  'net_receipts?': type('number | null').describe('\nContributions received\n'),
  'offsets_to_operating_expenditures?': type('number | null').describe(
    'Offsets to operating expenditures',
  ),
  'operating_expenditures?': type('number | null').describe('Total operating expenditures'),
  'other_disbursements?': type('number | null').describe('Other disbursements'),
  'pac_contributions_less_refunds?': type('number | null').describe(
    '\npac contributions less refunds\n',
  ),
  'party_contributions_less_refunds?': type('number | null').describe(
    '\nparty contributions less refunds\n',
  ),
  'repayments_loans_made_by_candidate?': type('number | null').describe(
    '\nrepayments loans made by candidate\n',
  ),
  'repayments_other_loans?': type('number | null').describe('\nrepayments other loans\n'),
  'rounded_net_receipts?': type('number | null').describe('\nNet receipts, in millions\n'),
  'total_contribution_refunds?': type('number | null').describe('\ntotal contribution refunds\n'),
  'total_loan_repayments_made?': type('number | null').describe('\ntotal loan repayments made\n'),
  'transfers_from_affiliated_committees?': type('number | null').describe(
    '\ntransfers from affiliated committees\n',
  ),
  'transfers_to_other_authorized_committees?': type('number | null').describe(
    '\ntransfers to other authorized committees\n',
  ),
})

export type PresidentialSummary = typeof PresidentialSummarySchema.infer

export const PresidentialSummaryPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(PresidentialSummarySchema).array(),
})

export type PresidentialSummaryPage = typeof PresidentialSummaryPageSchema.infer

export const RadAnalystSchema = type({
  'analyst_id?': type('number | null').describe('ID of RAD analyst.'),
  'analyst_short_id?': type('number | null').describe('Short ID of RAD analyst.'),
  'assignment_update_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date of most recent RAD analyst assignment change'),
  committee_id: type('string').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    ),
  'email?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('Email of RAD analyst'),
  'first_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Fist name of RAD analyst'),
  'last_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('Last name of RAD analyst'),
  'rad_branch?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('Branch of RAD analyst'),
  'telephone_ext?': type('number | null').describe('Telephone extension of RAD analyst'),
  'title?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('Title of RAD analyst'),
})

export type RadAnalyst = typeof RadAnalystSchema.infer

export const RadAnalystPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(RadAnalystSchema).array(),
})

export type RadAnalystPage = typeof RadAnalystPageSchema.infer

export const ReportDateSchema = type({
  'create_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date the record was created'),
  'due_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date the report is due'),
  'report_type?': 'string',
  'report_type_full?': 'string',
  'report_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
  ),
  'update_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('Date the record was updated'),
})

export type ReportDate = typeof ReportDateSchema.infer

export const ReportDatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ReportDateSchema).array(),
})

export type ReportDatePage = typeof ReportDatePageSchema.infer

export const ReportTypeSchema = type({
  report_type: type('string').describe(
    'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
  ),
  'report_type_full?': type('string | null').describe(
    'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
  ),
})

export type ReportType = typeof ReportTypeSchema.infer

export const ScheduleASchema = type({
  'amendment_indicator?': 'string | null',
  'amendment_indicator_desc?': 'string | null',
  'back_reference_schedule_name?': 'string | null',
  'back_reference_transaction_id?': 'string | null',
  'candidate_first_name?': 'string | null',
  'candidate_id?': type('string | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  'candidate_last_name?': 'string | null',
  'candidate_middle_name?': 'string | null',
  'candidate_name?': type('string | null').describe('Name of candidate running for office'),
  'candidate_office?': 'string | null',
  'candidate_office_district?': type('string | null').describe(
    'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
  ),
  'candidate_office_full?': 'string | null',
  'candidate_office_state?': 'string | null',
  'candidate_office_state_full?': 'string | null',
  'candidate_prefix?': 'string | null',
  'candidate_suffix?': 'string | null',
  'committee?': CommitteeHistorySchema,
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_name?': type('string | null').describe(
    'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
  ),
  'conduit_committee_city?': 'string | null',
  'conduit_committee_id?': 'string | null',
  'conduit_committee_name?': 'string | null',
  'conduit_committee_state?': 'string | null',
  'conduit_committee_street1?': 'string | null',
  'conduit_committee_street2?': 'string | null',
  'conduit_committee_zip?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'contribution_receipt_amount?': 'number',
  'contribution_receipt_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'contributor?': CommitteeHistorySchema,
  'contributor_aggregate_ytd?': 'number',
  'contributor_city?': type('string | null').describe('City of contributor'),
  'contributor_employer?': type('string | null').describe(
    'Employer of contributor, filers need to make an effort to gather this information',
  ),
  'contributor_first_name?': 'string | null',
  'contributor_id?': type('string | null').describe(
    'The FEC identifier should be represented here if the contributor is registered with the FEC.',
  ),
  'contributor_last_name?': 'string | null',
  'contributor_middle_name?': 'string | null',
  'contributor_name?': type('string | null').describe('Name of contributor'),
  'contributor_occupation?': type('string | null').describe(
    'Occupation of contributor, filers need to make an effort to gather this information',
  ),
  'contributor_prefix?': 'string | null',
  'contributor_state?': type('string | null').describe('State of contributor'),
  'contributor_street_1?': 'string | null',
  'contributor_street_2?': 'string | null',
  'contributor_suffix?': 'string | null',
  'contributor_zip?': type('string | null').describe('Zip code of contributor'),
  'donor_committee_name?': 'string | null',
  'election_type?': 'string | null',
  'election_type_full?': 'string | null',
  'entity_type?': 'string | null',
  'entity_type_desc?': 'string | null',
  'fec_election_type_desc?': 'string | null',
  'fec_election_year?': 'string | null',
  'file_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'filing_form?': 'string | null',
  'image_number?': 'string',
  'increased_limit?': 'string | null',
  'is_individual?': 'boolean | null',
  'line_number?': 'string | null',
  'line_number_label?': 'string | null',
  'link_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'load_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'memo_code?': 'string | null',
  'memo_code_full?': 'string | null',
  'memo_text?': 'string | null',
  'memoed_subtotal?': 'boolean',
  'national_committee_nonfederal_account?': 'string | null',
  'original_sub_id?': 'string',
  'pdf_url?': 'string | null',
  'receipt_type?': 'string | null',
  'receipt_type_desc?': 'string | null',
  'receipt_type_full?': 'string | null',
  'recipient_committee_designation?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  ).or('null'),
  'recipient_committee_org_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  ).or('null'),
  'recipient_committee_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  ).or('null'),
  'report_type?': type('string | null').describe(
    'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
  ),
  'report_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
  ),
  'schedule_type?': 'string | null',
  'schedule_type_full?': 'string | null',
  'sub_id?': 'string',
  'transaction_id?': 'string | null',
  'two_year_transaction_period?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    '\nThis is a two-year period that is derived from the year a transaction took place in the\nItemized Schedule A and Schedule B tables. In cases where we have the date of the transaction\n(contribution_receipt_date in schedules/schedule_a, disbursement_date in schedules/schedule_b)\nthe two_year_transaction_period is named after the ending, even-numbered year. If we do not\nhave the date  of the transaction, we fall back to using the report year (report_year in both\ntables) instead,  making the same cycle adjustment as necessary. If no transaction year is\nspecified, the results default to the most current cycle.\n',
  ),
  'unused_contbr_id?': 'string | null',
})

export type ScheduleA = typeof ScheduleASchema.infer

export const ScheduleAByEmployerSchema = type({
  committee_id: type('string').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nNumber of records making up the total.\n',
  ),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  ),
  employer: type('string').describe(
    "Employer of contributor as reported on the committee's filing",
  ),
  'total?': type('number | null').describe('Sum of transactions'),
})

export type ScheduleAByEmployer = typeof ScheduleAByEmployerSchema.infer

export const ScheduleAByEmployerPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ScheduleAByEmployerSchema).array(),
})

export type ScheduleAByEmployerPage = typeof ScheduleAByEmployerPageSchema.infer

export const ScheduleAByOccupationSchema = type({
  committee_id: type('string').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nNumber of records making up the total.\n',
  ),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  ),
  occupation: type('string').describe(
    "Occupation of contributor as reported on the committee's filing",
  ),
  'total?': type('number | null').describe('Sum of transactions'),
})

export type ScheduleAByOccupation = typeof ScheduleAByOccupationSchema.infer

export const ScheduleAByOccupationPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ScheduleAByOccupationSchema).array(),
})

export type ScheduleAByOccupationPage = typeof ScheduleAByOccupationPageSchema.infer

export const ScheduleABySizeSchema = type({
  committee_id: type('string').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nNumber of records making up the total.\n',
  ),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  ),
  size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': type('number | null').describe('Sum of transactions'),
})

export type ScheduleABySize = typeof ScheduleABySizeSchema.infer

export const ScheduleABySizeCandidateSchema = type({
  'candidate_id?': 'string',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'total?': 'number',
})

export type ScheduleABySizeCandidate = typeof ScheduleABySizeCandidateSchema.infer

export const ScheduleABySizeCandidatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ScheduleABySizeCandidateSchema).array(),
})

export type ScheduleABySizeCandidatePage = typeof ScheduleABySizeCandidatePageSchema.infer

export const ScheduleABySizePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ScheduleABySizeSchema).array(),
})

export type ScheduleABySizePage = typeof ScheduleABySizePageSchema.infer

export const ScheduleAByStateSchema = type({
  committee_id: type('string').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nNumber of records making up the total.\n',
  ),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  ),
  state: type('string').describe('US state or territory'),
  state_full: type('string').describe('US state or territory'),
  'total?': type('number | null').describe('Sum of transactions'),
})

export type ScheduleAByState = typeof ScheduleAByStateSchema.infer

export const ScheduleAByStateCandidateSchema = type({
  'candidate_id?': 'string',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'state?': 'string',
  'state_full?': 'string',
  'total?': 'number',
})

export type ScheduleAByStateCandidate = typeof ScheduleAByStateCandidateSchema.infer

export const ScheduleAByStateCandidatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ScheduleAByStateCandidateSchema).array(),
})

export type ScheduleAByStateCandidatePage = typeof ScheduleAByStateCandidatePageSchema.infer

export const ScheduleAByStatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ScheduleAByStateSchema).array(),
})

export type ScheduleAByStatePage = typeof ScheduleAByStatePageSchema.infer

export const ScheduleAByStateRecipientTotalsSchema = type({
  'committee_type?': type('string | null').describe(
    'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
  ),
  'committee_type_full?': type('string | null').describe(
    'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
  ),
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    'Number of records making up the total.',
  ),
  'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nFilter records to only those that are applicable to a given two-year\nperiod. This cycle follows the traditional House election cycle and\nsubdivides the presidential and Senate elections into comparable\ntwo-year blocks. The cycle begins with an odd year and is named for its\nending, even year.\n',
  ),
  'state?': type('string | null').describe('US state or territory'),
  'state_full?': type('string | null').describe('US state or territory'),
  'total?': type('number | null').describe('The calculated total.'),
})

export type ScheduleAByStateRecipientTotals = typeof ScheduleAByStateRecipientTotalsSchema.infer

export const ScheduleAByStateRecipientTotalsPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ScheduleAByStateRecipientTotalsSchema).array(),
})

export type ScheduleAByStateRecipientTotalsPage =
  typeof ScheduleAByStateRecipientTotalsPageSchema.infer

export const ScheduleAByZipSchema = type({
  committee_id: type('string').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nNumber of records making up the total.\n',
  ),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  ),
  'state?': type('string | null').describe('US state or territory'),
  'state_full?': type('string | null').describe('US state or territory'),
  'total?': type('number | null').describe('Sum of transactions'),
  zip: 'string',
})

export type ScheduleAByZip = typeof ScheduleAByZipSchema.infer

export const ScheduleAByZipPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ScheduleAByZipSchema).array(),
})

export type ScheduleAByZipPage = typeof ScheduleAByZipPageSchema.infer

export const ScheduleAEfileSchema = type({
  'amendment_indicator?': 'string | null',
  'back_reference_schedule_name?': 'string | null',
  'back_reference_transaction_id?': 'string | null',
  'beginning_image_number?': 'string',
  'committee?': CommitteeHistorySchema,
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'conduit_committee_city?': 'string | null',
  'conduit_committee_id?': 'string | null',
  'conduit_committee_name?': 'string | null',
  'conduit_committee_state?': 'string | null',
  'conduit_committee_street1?': 'string | null',
  'conduit_committee_street2?': 'string | null',
  'conduit_committee_zip?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'contribution_receipt_amount?': 'number | null',
  'contribution_receipt_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'contributor_aggregate_ytd?': 'number | null',
  'contributor_city?': type('string | null').describe('City of contributor'),
  'contributor_employer?': type('string | null').describe(
    'Employer of contributor, filers need to make an effort to gather this information',
  ),
  'contributor_first_name?': 'string | null',
  'contributor_last_name?': 'string | null',
  'contributor_middle_name?': 'string | null',
  'contributor_name?': 'string',
  'contributor_occupation?': type('string | null').describe(
    'Occupation of contributor, filers need to make an effort to gather this information',
  ),
  'contributor_prefix?': 'string | null',
  'contributor_state?': type('string | null').describe('State of contributor'),
  'contributor_suffix?': 'string | null',
  'contributor_zip?': type('string | null').describe('Zip code of contributor'),
  'csv_url?': 'string',
  'cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'entity_type?': 'string | null',
  'fec_election_type_desc?': 'string',
  'fec_url?': 'string',
  file_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filing?': EFilingsSchema,
  'image_number?': type('string | null').describe(
    '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
  ),
  'line_number?': 'string | null',
  'load_timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'memo_code?': 'string | null',
  'memo_text?': 'string | null',
  'pdf_url?': 'string',
  'pgo?': 'string | null',
  related_line_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'report_type?': 'string',
  'transaction_id?': 'string | null',
})

export type ScheduleAEfile = typeof ScheduleAEfileSchema.infer

export const ScheduleAEfilePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ScheduleAEfileSchema).array(),
})

export type ScheduleAEfilePage = typeof ScheduleAEfilePageSchema.infer

export const ScheduleAPageSchema = type({
  'pagination?': SeekInfoSchema,
  'results?': type(ScheduleASchema).array(),
})

export type ScheduleAPage = typeof ScheduleAPageSchema.infer

export const ScheduleBSchema = type({
  'amendment_indicator?': 'string | null',
  'amendment_indicator_desc?': 'string | null',
  'back_reference_schedule_id?': 'string | null',
  'back_reference_transaction_id?': 'string | null',
  'beneficiary_committee_name?': 'string | null',
  'candidate_first_name?': 'string | null',
  'candidate_id?': type('string | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  'candidate_last_name?': 'string | null',
  'candidate_middle_name?': 'string | null',
  'candidate_name?': type('string | null').describe('Name of candidate running for office'),
  'candidate_office?': 'string | null',
  'candidate_office_description?': 'string | null',
  'candidate_office_district?': 'string | null',
  'candidate_office_state?': 'string | null',
  'candidate_office_state_full?': 'string | null',
  'candidate_prefix?': 'string | null',
  'candidate_suffix?': 'string | null',
  'category_code?': 'string | null',
  'category_code_full?': 'string | null',
  'comm_dt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'committee?': CommitteeHistorySchema,
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'conduit_committee_city?': 'string | null',
  'conduit_committee_name?': 'string | null',
  'conduit_committee_state?': 'string | null',
  'conduit_committee_street1?': 'string | null',
  'conduit_committee_street2?': 'string | null',
  'conduit_committee_zip?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'disbursement_amount?': 'number | null',
  'disbursement_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'disbursement_description?': 'string | null',
  'disbursement_purpose_category?': 'string | null',
  'disbursement_type?': 'string | null',
  'disbursement_type_description?': 'string | null',
  'election_type?': 'string | null',
  'election_type_full?': 'string | null',
  'entity_type?': 'string | null',
  'entity_type_desc?': 'string | null',
  'fec_election_type_desc?': 'string | null',
  'fec_election_year?': 'string | null',
  'file_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'filing_form?': 'string | null',
  'image_number?': 'string',
  'line_number?': 'string | null',
  'line_number_label?': 'string | null',
  'link_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'load_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'memo_code?': 'string | null',
  'memo_code_full?': 'string | null',
  'memo_text?': 'string | null',
  'memoed_subtotal?': 'boolean',
  'national_committee_nonfederal_account?': 'string | null',
  'original_sub_id?': 'string',
  'payee_employer?': 'string | null',
  'payee_first_name?': 'string | null',
  'payee_last_name?': 'string | null',
  'payee_middle_name?': 'string | null',
  'payee_occupation?': 'string | null',
  'payee_prefix?': 'string | null',
  'payee_suffix?': 'string | null',
  'pdf_url?': 'string | null',
  'recipient_city?': 'string | null',
  'recipient_committee?': CommitteeHistorySchema,
  'recipient_committee_id?': 'string | null',
  'recipient_name?': 'string | null',
  'recipient_state?': 'string | null',
  'recipient_zip?': 'string | null',
  'ref_disp_excess_flg?': 'string | null',
  'report_type?': type('string | null').describe(
    'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
  ),
  'report_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
  ),
  'schedule_type?': 'string | null',
  'schedule_type_full?': 'string | null',
  'semi_annual_bundled_refund?': 'number | null',
  'spender_committee_designation?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  ).or('null'),
  'spender_committee_org_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  ).or('null'),
  'spender_committee_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  ).or('null'),
  'sub_id?': 'string',
  'transaction_id?': 'string | null',
  'two_year_transaction_period?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    '\nThis is a two-year period that is derived from the year a transaction took place in the\nItemized Schedule A and Schedule B tables. In cases where we have the date of the transaction\n(contribution_receipt_date in schedules/schedule_a, disbursement_date in schedules/schedule_b)\nthe two_year_transaction_period is named after the ending, even-numbered year. If we do not\nhave the date  of the transaction, we fall back to using the report year (report_year in both\ntables) instead,  making the same cycle adjustment as necessary. If no transaction year is\nspecified, the results default to the most current cycle.\n',
  ),
  'unused_recipient_committee_id?': 'string | null',
})

export type ScheduleB = typeof ScheduleBSchema.infer

export const ScheduleBByPurposeSchema = type({
  committee_id: type('string').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nNumber of records making up the total.\n',
  ),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  ),
  'memo_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('\nNumber of records making up the total.\n'),
  'memo_total?': type('number | null').describe(
    '\nSchedule B disbursements aggregated by memoed items only\n',
  ),
  purpose: type('string').describe('Purpose of the expenditure'),
  'total?': type('number | null').describe(
    '\nSchedule B disbursements aggregated by non-memoed items only\n',
  ),
})

export type ScheduleBByPurpose = typeof ScheduleBByPurposeSchema.infer

export const ScheduleBByPurposePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ScheduleBByPurposeSchema).array(),
})

export type ScheduleBByPurposePage = typeof ScheduleBByPurposePageSchema.infer

export const ScheduleBByRecipientSchema = type({
  committee_id: type('string').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_total_disbursements?': type('number | null').describe('Disbursements'),
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nNumber of records making up the total.\n',
  ),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  ),
  'memo_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('\nNumber of records making up the total.\n'),
  'memo_total?': type('number | null').describe(
    '\nSchedule B disbursements aggregated by memoed items only\n',
  ),
  'recipient_disbursement_percent?': 'number',
  recipient_name: type('string').describe('Name of the entity receiving the disbursement'),
  'total?': type('number | null').describe(
    '\nSchedule B disbursements aggregated by non-memoed items only\n',
  ),
})

export type ScheduleBByRecipient = typeof ScheduleBByRecipientSchema.infer

export const ScheduleBByRecipientIDSchema = type({
  committee_id: type('string').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_name?': 'string',
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nNumber of records making up the total.\n',
  ),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  ),
  'memo_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('\nNumber of records making up the total.\n'),
  'memo_total?': type('number | null').describe(
    '\nSchedule B disbursements aggregated by memoed items only\n',
  ),
  recipient_id: type('string').describe(
    'The FEC identifier should be represented here if the entity receiving the disbursement is registered with the FEC.',
  ),
  'recipient_name?': 'string',
  'total?': type('number | null').describe(
    '\nSchedule B disbursements aggregated by non-memoed items only\n',
  ),
})

export type ScheduleBByRecipientID = typeof ScheduleBByRecipientIDSchema.infer

export const ScheduleBByRecipientIDPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ScheduleBByRecipientIDSchema).array(),
})

export type ScheduleBByRecipientIDPage = typeof ScheduleBByRecipientIDPageSchema.infer

export const ScheduleBByRecipientPageSchema = type({
  'pagination?': SeekInfoSchema,
  'results?': type(ScheduleBByRecipientSchema).array(),
})

export type ScheduleBByRecipientPage = typeof ScheduleBByRecipientPageSchema.infer

export const ScheduleBEfileSchema = type({
  'amendment_indicator?': 'string | null',
  'back_reference_schedule_name?': 'string | null',
  'back_reference_transaction_id?': 'string | null',
  'beginning_image_number?': 'string',
  'beneficiary_committee_name?': 'string | null',
  'candidate_office?': 'string | null',
  'candidate_office_district?': 'string | null',
  'committee?': CommitteeHistorySchema,
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'csv_url?': 'string',
  'disbursement_amount?': 'number | null',
  'disbursement_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'disbursement_description?': 'string | null',
  'disbursement_type?': 'string | null',
  'entity_type?': 'string | null',
  'fec_url?': 'string',
  file_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filing?': EFilingsSchema,
  'image_number?': type('string | null').describe(
    '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
  ),
  'is_notice?': 'boolean',
  'line_number?': 'string | null',
  'load_timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'memo_code?': 'string | null',
  'memo_text?': 'string | null',
  'payee_name?': 'string',
  'pdf_url?': 'string',
  'recipient_city?': 'string | null',
  'recipient_name?': 'string | null',
  'recipient_prefix?': 'string | null',
  'recipient_state?': 'string | null',
  'recipient_suffix?': 'string | null',
  'recipient_zip?': 'string | null',
  related_line_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'report_type?': 'string',
  'semi_annual_bundled_refund?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'transaction_id?': 'string | null',
})

export type ScheduleBEfile = typeof ScheduleBEfileSchema.infer

export const ScheduleBEfilePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ScheduleBEfileSchema).array(),
})

export type ScheduleBEfilePage = typeof ScheduleBEfilePageSchema.infer

export const ScheduleBPageSchema = type({
  'pagination?': SeekInfoSchema,
  'results?': type(ScheduleBSchema).array(),
})

export type ScheduleBPage = typeof ScheduleBPageSchema.infer

export const ScheduleESchema = type({
  'action_code?': 'string | null',
  'action_code_full?': 'string | null',
  'amendment_indicator?': type('string | null').describe(
    'Amendent types:\n    -N   new\n    -A   amendment\n    -T   terminated\n    -C   consolidated\n    -M   multi-candidate\n    -S   secondary\n\nNULL might be new or amendment. If amendment indicator is null and the filings is the first or first in a chain treat it as if it was a new. If it is not the first or first in a chain then treat the filing as an amendment.\n',
  ),
  'amendment_number?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('\nNumber of times the report has been amended.\n'),
  'back_reference_schedule_name?': 'string | null',
  'back_reference_transaction_id?': 'string | null',
  'candidate?': 'string | null',
  'candidate_first_name?': 'string | null',
  'candidate_id?': 'string | null',
  'candidate_last_name?': 'string | null',
  'candidate_middle_name?': 'string | null',
  'candidate_name?': type('string | null').describe('Name of candidate running for office'),
  'candidate_office?': type('string | null').describe(
    'Federal office candidate runs for: H, S or P',
  ),
  'candidate_office_district?': type('string | null').describe(
    'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
  ),
  'candidate_office_state?': type('string | null').describe('US state or territory'),
  'candidate_party?': type('string | null').describe(
    'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
  ),
  'candidate_prefix?': 'string | null',
  'candidate_suffix?': 'string | null',
  'category_code?': 'string | null',
  'category_code_full?': 'string | null',
  'committee?': CommitteeHistorySchema,
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'conduit_committee_city?': 'string | null',
  'conduit_committee_id?': 'string | null',
  'conduit_committee_name?': 'string | null',
  'conduit_committee_state?': 'string | null',
  'conduit_committee_street1?': 'string | null',
  'conduit_committee_street2?': 'string | null',
  'conduit_committee_zip?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'dissemination_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'election_type?': type('string | null').describe(
    'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
  ),
  'election_type_full?': type('string | null').describe(
    'Election type \nConvention, Primary,\nGeneral, Special,\nRunoff etc.\n',
  ),
  'expenditure_amount?': 'number',
  'expenditure_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'expenditure_description?': 'string | null',
  'file_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'filer_first_name?': 'string | null',
  'filer_last_name?': 'string | null',
  'filer_middle_name?': 'string | null',
  'filer_prefix?': 'string | null',
  'filer_suffix?': 'string | null',
  'filing_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'filing_form?': 'string | null',
  'image_number?': 'string',
  'independent_sign_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'independent_sign_name?': 'string | null',
  'is_notice?': 'boolean | null',
  'line_number?': 'string | null',
  'link_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'memo_code?': 'string | null',
  'memo_code_full?': 'string | null',
  'memo_text?': 'string | null',
  'memoed_subtotal?': 'boolean',
  'most_recent?': type('boolean | null').describe(
    '\nReport is either new or is the most-recently filed amendment\n',
  ),
  'notary_commission_expiration_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'notary_sign_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'notary_sign_name?': 'string | null',
  'office_total_ytd?': 'number',
  'original_sub_id?': 'string',
  'payee_city?': 'string | null',
  'payee_first_name?': 'string | null',
  'payee_last_name?': 'string | null',
  'payee_middle_name?': 'string | null',
  'payee_name?': 'string | null',
  'payee_prefix?': 'string | null',
  'payee_state?': 'string | null',
  'payee_street_1?': 'string | null',
  'payee_street_2?': 'string | null',
  'payee_suffix?': 'string | null',
  'payee_zip?': 'string | null',
  'pdf_url?': 'string | null',
  'previous_file_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'report_type?': type('string | null').describe(
    'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
  ),
  'report_year?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
  ),
  'schedule_type?': 'string | null',
  'schedule_type_full?': 'string | null',
  'sub_id?': 'string',
  'support_oppose_indicator?': 'string | null',
  'transaction_id?': 'string | null',
})

export type ScheduleE = typeof ScheduleESchema.infer

export const ScheduleEByCandidateSchema = type({
  'candidate_id?': 'string',
  'candidate_name?': 'string',
  'committee_id?': 'string',
  'committee_name?': 'string',
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
    '\nNumber of records making up the total.\n',
  ),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nFilter records to only those that were applicable to a given\ntwo-year period.The cycle begins with an odd year and is named\nfor its ending, even year.\n',
  ),
  support_oppose_indicator: type('string').describe(
    'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
  ),
  'total?': type('number | null').describe('Sum of transactions'),
})

export type ScheduleEByCandidate = typeof ScheduleEByCandidateSchema.infer

export const ScheduleEByCandidatePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ScheduleEByCandidateSchema).array(),
})

export type ScheduleEByCandidatePage = typeof ScheduleEByCandidatePageSchema.infer

export const ScheduleEEfileSchema = type({
  'amendment_indicator?': 'string | null',
  'back_reference_schedule_name?': 'string | null',
  'back_reference_transaction_id?': 'string | null',
  'beginning_image_number?': 'string',
  'candidate_first_name?': 'string | null',
  'candidate_id?': 'string | null',
  'candidate_middle_name?': 'string | null',
  'candidate_name?': type('string | null').describe('Name of candidate running for office'),
  'candidate_office?': type('string | null').describe(
    'Federal office candidate runs for: H, S or P',
  ),
  'candidate_office_district?': type('string | null').describe(
    'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
  ),
  'candidate_office_state?': type('string | null').describe('US state or territory'),
  'candidate_party?': type('string | null').describe(
    'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
  ),
  'candidate_prefix?': 'string | null',
  'candidate_suffix?': 'string | null',
  'category_code?': 'string | null',
  'committee?': CommitteeHistorySchema,
  'committee_id?': type('string | null').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'csv_url?': 'string',
  'dissemination_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      '\nDate when a PAC distrubutes or disseminates an independent expenditure\nand pays for it in the same reporting period\n',
    ),
  'entity_type?': 'string | null',
  'expenditure_amount?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'expenditure_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'expenditure_description?': 'string | null',
  'fec_url?': 'string',
  file_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filer_first_name?': 'string | null',
  'filer_last_name?': 'string | null',
  'filer_middle_name?': 'string | null',
  'filer_prefix?': 'string | null',
  'filer_suffix?': 'string | null',
  'filing?': EFilingsSchema,
  'filing_form?': 'string | null',
  'image_number?': type('string | null').describe(
    '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
  ),
  'is_notice?': 'boolean',
  'line_number?': 'string | null',
  'load_timestamp?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'memo_code?': 'string | null',
  'memo_text?': 'string | null',
  'most_recent?': type('boolean | null').describe(
    '\nReport is either new or is the most-recently filed amendment\n',
  ),
  'notary_sign_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'office_total_ytd?': type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  ).or('null'),
  'payee_city?': 'string | null',
  'payee_first_name?': 'string | null',
  'payee_last_name?': 'string | null',
  'payee_middle_name?': 'string | null',
  'payee_name?': 'string',
  'payee_prefix?': 'string | null',
  'payee_state?': 'string | null',
  'payee_street_1?': 'string | null',
  'payee_street_2?': 'string | null',
  'payee_suffix?': 'string | null',
  'payee_zip?': 'string | null',
  'pdf_url?': 'string',
  related_line_number: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'report_type?': 'string',
  'support_oppose_indicator?': type('string | null').describe(
    'Explains if the money was spent in order to support or oppose a candidate or candidates. (Coded S or O for support or oppose.) This indicator applies to independent expenditures and communication costs.',
  ),
  'transaction_id?': 'string | null',
})

export type ScheduleEEfile = typeof ScheduleEEfileSchema.infer

export const ScheduleEEfilePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(ScheduleEEfileSchema).array(),
})

export type ScheduleEEfilePage = typeof ScheduleEEfilePageSchema.infer

export const ScheduleEPageSchema = type({
  'pagination?': SeekInfoSchema,
  'results?': type(ScheduleESchema).array(),
})

export type ScheduleEPage = typeof ScheduleEPageSchema.infer

export const ScheduleH4Schema = type({
  'additional_description?': 'string | null',
  'administrative_activity_inidcator?': 'string | null',
  'administrative_voter_drive_activity_indicator?': 'string | null',
  'amendment_indicator?': 'string | null',
  'amendment_indicator_desc?': 'string | null',
  'back_reference_schedule_id?': 'string | null',
  'back_reference_transaction_id?': 'string | null',
  'candidate_first_name?': 'string | null',
  'candidate_id?': type('string | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  'candidate_last_name?': 'string | null',
  'candidate_name?': type('string | null').describe('Name of candidate running for office'),
  'candidate_office?': 'string | null',
  'candidate_office_description?': 'string | null',
  'candidate_office_district?': 'string | null',
  'candidate_office_state?': 'string | null',
  'candidate_office_state_full?': 'string | null',
  'category_code?': 'string | null',
  'category_code_full?': 'string | null',
  'committee?': CommitteeHistorySchema,
  'committee_id?': 'string | null',
  'conduit_committee_city?': 'string | null',
  'conduit_committee_id?': 'string | null',
  'conduit_committee_name?': 'string | null',
  'conduit_committee_state?': 'string | null',
  'conduit_committee_street1?': 'string | null',
  'conduit_committee_street2?': 'string | null',
  'conduit_committee_zip?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'cycle?': 'number | null',
  'direct_candidate_support_activity_indicator?': 'string | null',
  'disbursement_amount?': 'number | null',
  'disbursement_type?': 'string | null',
  'disbursement_type_full?': 'string | null',
  'entity_type?': 'string | null',
  'entity_type_desc?': 'string | null',
  'event_amount_year_to_date?': 'number | null',
  'event_purpose_category_type?': 'string | null',
  'event_purpose_category_type_full?': 'string | null',
  'event_purpose_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'event_purpose_description?': 'string | null',
  'event_purpose_name?': 'string | null',
  'exempt_activity_indicator?': 'string | null',
  'federal_share?': 'number | null',
  'file_number?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'filer_committee_name?': 'string | null',
  'filing_form?': 'string | null',
  'fundraising_activity_indicator?': 'string | null',
  'general_voter_drive_activity_indicator?': 'string | null',
  'image_number?': 'string',
  'line_number?': 'string | null',
  'link_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'load_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'memo_code?': 'string | null',
  'memo_code_description?': 'string | null',
  'memo_text?': 'string | null',
  'nonfederal_share?': 'number | null',
  'original_sub_id?': 'string',
  'payee_city?': 'string | null',
  'payee_first_name?': 'string | null',
  'payee_last_name?': 'string | null',
  'payee_middle_name?': 'string | null',
  'payee_name?': 'string | null',
  'payee_prefix?': 'string | null',
  'payee_state?': 'string | null',
  'payee_suffix?': 'string | null',
  'payee_zip?': 'string | null',
  'published_committee_reference_parity_check?': 'string | null',
  'report_type?': 'string | null',
  'report_year?': 'number | null',
  'schedule_type?': 'string | null',
  'schedule_type_full?': 'string | null',
  'sub_id?': 'string',
  'transaction_id?': 'string | null',
})

export type ScheduleH4 = typeof ScheduleH4Schema.infer

export const ScheduleH4PageSchema = type({
  'pagination?': SeekInfoSchema,
  'results?': type(ScheduleH4Schema).array(),
})

export type ScheduleH4Page = typeof ScheduleH4PageSchema.infer

export const StateElectionOfficeInfoSchema = type({
  'address_line1?': 'string | null',
  'address_line2?': 'string | null',
  'city?': 'string | null',
  'email?': 'string | null',
  'fax_number?': 'string | null',
  'mailing_address1?': 'string | null',
  'mailing_address2?': 'string | null',
  'mailing_city?': 'string | null',
  'mailing_state?': 'string | null',
  'mailing_zipcode?': 'string | null',
  'office_name?': 'string | null',
  office_type: 'string',
  'primary_phone_number?': 'string | null',
  'secondary_phone_number?': 'string | null',
  state: 'string',
  'state_full_name?': 'string | null',
  'website_url1?': 'string | null',
  'website_url2?': 'string | null',
  'zip_code?': 'string | null',
})

export type StateElectionOfficeInfo = typeof StateElectionOfficeInfoSchema.infer

export const StateElectionOfficeInfoPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(StateElectionOfficeInfoSchema).array(),
})

export type StateElectionOfficeInfoPage = typeof StateElectionOfficeInfoPageSchema.infer

export const TotalByOfficeSchema = type({
  'election_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'office?': 'string',
  'total_disbursements?': 'number',
  'total_individual_itemized_contributions?': 'number',
  'total_other_political_committee_contributions?': 'number',
  'total_receipts?': 'number',
  'total_transfers_from_other_authorized_committee?': 'number',
})

export type TotalByOffice = typeof TotalByOfficeSchema.infer

export const TotalByOfficeByPartySchema = type({
  'election_year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'office?': 'string',
  'party?': 'string',
  'total_disbursements?': 'number',
  'total_receipts?': 'number',
})

export type TotalByOfficeByParty = typeof TotalByOfficeByPartySchema.infer

export const TotalByOfficeByPartyPageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(TotalByOfficeByPartySchema).array(),
})

export type TotalByOfficeByPartyPage = typeof TotalByOfficeByPartyPageSchema.infer

export const TotalByOfficePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(TotalByOfficeSchema).array(),
})

export type TotalByOfficePage = typeof TotalByOfficePageSchema.infer

export const TotalsCommitteeSchema = type({
  'affiliated_committee_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('\nAffiliated committee or connected organization\n'),
  'candidate_ids?': type('string[] | null').describe(
    '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
  ),
  'cash_on_hand_end_period?': 'number',
  'city?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nCity of committee as reported on the Form 1\n'),
  committee_id: type('string').describe(
    "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
  ),
  'committee_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    ),
  'committee_type_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter type code of the organization:\n        - C communication cost\n        - D delegate\n        - E electioneering communication\n        - H House\n        - I independent expenditure filer (not a committee)\n        - N PAC - nonqualified\n        - O independent expenditure-only (super PACs)\n        - P presidential\n        - Q PAC - qualified\n        - S Senate\n        - U single candidate independent expenditure\n        - V PAC with non-contribution account, nonqualified\n        - W PAC with non-contribution account, qualified\n        - X party, nonqualified\n        - Y party, qualified\n        - Z national party non-federal account\n',
    ),
  cycle: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
  ),
  'cycles?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .or('null')
    .describe(
      '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s) The cycle begins with\nan odd year and is named for its ending, even year.\n',
    ),
  'cycles_has_activity?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  )
    .or('null')
    .describe(
      '\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1), and the committee has filling activity during the cycle\n',
    ),
  'cycles_has_financial?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  )
    .or('null')
    .describe(
      "\nA two year election cycle that the committee was active- (after original registration\ndate but before expiration date in Form 1s), and the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13') during this cycle.\n",
    ),
  'debts_owed_by_committee?': 'number',
  'designation?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    ),
  'designation_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter designation code of the organization:\n         - A authorized by a candidate\n         - J joint fundraising committee\n         - P principal campaign committee of a candidate\n         - U unauthorized\n         - B lobbyist/registrant PAC\n         - D leadership PAC\n',
    ),
  'disbursements?': 'number',
  'filing_frequency?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter \n    code of the filing frequency:\n         - A Administratively terminated\n         - D Debt\n         - M Monthly filer\n         - Q Quarterly filer\n         - T Terminated\n         - W Waived\n',
    ),
  'first_f1_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's first Form 1"),
  'first_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      "The day the FEC received the committee's first filing. This is usually a Form 1 committee registration.",
    ),
  'independent_expenditures?': 'number',
  'is_active?': type('boolean | null').describe('\nTrue indicates that a committee is active.\n'),
  'jfc_committee?': type(
    type({
      'joint_committee_id?': type('string | null').describe(
        "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
      ),
      'joint_committee_name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      )
        .or('null')
        .describe(
          'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
        ),
    }),
  ).array(),
  'last_cycle_has_activity?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe('\nThe latest two year election cycle that the committee has filings\n'),
  'last_cycle_has_financial?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    "\nThe latest two year election cycle that the committee files the financial reports\n('F3', 'F3X', 'F3P', 'F3L', 'F4', 'F5', 'F7', 'F13').\n",
  ),
  'last_f1_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's most recent Form 1"),
  'last_file_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe("The day the FEC received the committee's most recent filing"),
  'name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
    ),
  'organization_type?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1 || ctx.mustBe('at most 1 character'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'organization_type_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'The one-letter code for the kind for organization:\n        - C corporation\n        - L labor organization\n        - M membership organization\n        - T trade association\n        - V cooperative\n        - W corporation without capital stock\n',
    ),
  'party?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
    ),
  )
    .or('null')
    .describe(
      'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    ),
  'party_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe(
      'Three-letter code for the party affiliated with a candidate or committee. For example, DEM for Democratic Party and REP for Republican Party.',
    ),
  'receipts?': 'number',
  'state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe("\nState of the committee's address as filed on the Form 1\n"),
  'state_full?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nState of committee as reported on the Form 1\n'),
  'street_1?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nStreet address of committee as reported on the Form 1\n'),
  'street_2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('\nSecond line of street address of committee as reported on the Form 1\n'),
  'treasurer_name?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      "Name of the Committee's treasurer. If multiple treasurers for the committee, the most recent treasurer will be shown.",
    ),
  'zip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
    ),
  )
    .or('null')
    .describe('\nZip code of committee as reported on the Form 1\n'),
})

export type TotalsCommittee = typeof TotalsCommitteeSchema.infer

export const TotalsCommitteePageSchema = type({
  'pagination?': OffsetInfoSchema,
  'results?': type(TotalsCommitteeSchema).array(),
})

export type TotalsCommitteePage = typeof TotalsCommitteePageSchema.infer

export const ApiKeyHeaderAuthSecurityScheme = { in: 'header', name: 'X-Api-Key', type: 'apiKey' }
export const ApiKeyQueryAuthSecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }
export const ApiKeySecurityScheme = { in: 'query', name: 'api_key', type: 'apiKey' }

export const getAuditCaseIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'audit_case_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sub_category_id?': 'string',
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'min_election_cycle?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'audit_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'q?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max_election_cycle?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'committee_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'qq?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'committee_designation?': 'string',
      'primary_category_id?': 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getAuditCategoryIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'primary_category_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'primary_category_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getAuditPrimaryCategoryIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'primary_category_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'primary_category_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getCalendarDatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'min_start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'calendar_category_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'min_end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'event_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'description?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': 'string',
      'max_end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'summary?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
})

export const getCalendarDatesExportIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'renderer?': "'ics' | 'csv'",
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'min_start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'calendar_category_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'min_end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'event_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'description?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': 'string',
      'max_end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'summary?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
})

export const getCandidateCandidateIdIndexHandler = defineHandler({
  param: { '~standard': type({ candidate_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'office?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'H' | 'S' | 'P'").array(),
      ),
      'candidate_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'C' | 'F' | 'N' | 'P'").array(),
      ),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'district?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'year?': 'string',
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'federal_funds_flag?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'has_raised_funds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'incumbent_challenge?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'I' | 'C' | 'O'").array(),
      ),
      'party?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getCandidateCandidateIdCommitteesIndexHandler = defineHandler({
  param: { '~standard': type({ candidate_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'designation?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
      ),
      'committee_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filing_frequency?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'A' | 'M' | 'N' | 'Q' | 'T' | 'W' | '-A' | '-T'").array(),
      ),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'organization_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'C' | 'L' | 'M' | 'T' | 'V' | 'W'").array(),
      ),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getCandidateCandidateIdCommitteesHistoryIndexHandler = defineHandler({
  param: { '~standard': type({ candidate_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'designation?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getCandidateCandidateIdCommitteesHistoryCycleIndexHandler = defineHandler({
  param: {
    '~standard': type({
      candidate_id: 'string',
      cycle: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'designation?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getCandidateCandidateIdFilingsIndexHandler = defineHandler({
  param: { '~standard': type({ candidate_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'office?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'H' | 'S' | 'P'").array(),
      ),
      'file_number?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'form_category?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'district?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'document_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'amendment_indicator?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'N' | 'A' | 'T' | 'C' | 'M' | 'S'").array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_amended?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filer_type?': "'e-file' | 'paper'",
      'max_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'primary_general_indicator?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'request_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'report_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'form_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'committee_type?': 'string',
      'beginning_image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'min_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'q_filer?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'report_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'party?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'most_recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getCandidateCandidateIdHistoryIndexHandler = defineHandler({
  param: { '~standard': type({ candidate_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      api_key: 'string',
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'string',
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getCandidateCandidateIdHistoryCycleIndexHandler = defineHandler({
  param: {
    '~standard': type({
      candidate_id: 'string',
      cycle: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      api_key: 'string',
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'string',
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getCandidateCandidateIdTotalsIndexHandler = defineHandler({
  param: { '~standard': type({ candidate_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getCandidatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'office?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'H' | 'S' | 'P'").array(),
      ),
      'candidate_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'C' | 'F' | 'N' | 'P'").array(),
      ),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'district?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'year?': 'string',
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'is_active_candidate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'q?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'federal_funds_flag?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_first_file_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'has_raised_funds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      api_key: 'string',
      'incumbent_challenge?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'I' | 'C' | 'O'").array(),
      ),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_first_file_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'party?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getCandidatesSearchIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'office?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'H' | 'S' | 'P'").array(),
      ),
      'candidate_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'C' | 'F' | 'N' | 'P'").array(),
      ),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'district?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'year?': 'string',
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'is_active_candidate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'q?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'federal_funds_flag?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_first_file_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'has_raised_funds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      api_key: 'string',
      'incumbent_challenge?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'I' | 'C' | 'O'").array(),
      ),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_first_file_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'party?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getCandidatesTotalsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'office?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'H' | 'S' | 'P'").array(),
      ),
      'min_receipts?': 'string',
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'district?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_receipts?': 'string',
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_debts_owed_by_committee?': 'string',
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'min_debts_owed_by_committee?': 'string',
      'is_active_candidate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'q?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'federal_funds_flag?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max_cash_on_hand_end_period?': 'string',
      'max_disbursements?': 'string',
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'has_raised_funds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'min_cash_on_hand_end_period?': 'string',
      'sort?': 'string',
      'party?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_disbursements?': 'string',
    })['~standard'],
  },
})

export const getCandidatesTotalsAggregatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'office?': "'' | 'H' | 'S' | 'P'",
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'district?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_election_cycle?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_active_candidate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max_election_cycle?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'aggregate_by?': "'office' | 'office-state' | 'office-state-district' | 'office-party'",
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'election_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'party?': "'' | 'DEM' | 'REP' | 'OTHER'",
    })['~standard'],
  },
})

export const getCandidatesTotalsByOfficeIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'office?': "'' | 'H' | 'S' | 'P'",
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'min_election_cycle?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'is_active_candidate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max_election_cycle?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getCandidatesTotalsByOfficeByPartyIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'office?': "'' | 'H' | 'S' | 'P'",
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'is_active_candidate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getCommitteeCommitteeIdIndexHandler = defineHandler({
  param: { '~standard': type({ committee_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'designation?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
      ),
      'committee_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filing_frequency?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'A' | 'M' | 'N' | 'Q' | 'T' | 'W' | '-A' | '-T'").array(),
      ),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'organization_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'C' | 'L' | 'M' | 'T' | 'V' | 'W'").array(),
      ),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getCommitteeCommitteeIdCandidatesIndexHandler = defineHandler({
  param: { '~standard': type({ committee_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'office?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'H' | 'S' | 'P'").array(),
      ),
      'candidate_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'C' | 'F' | 'N' | 'P'").array(),
      ),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'district?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'year?': 'string',
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'federal_funds_flag?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'has_raised_funds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'incumbent_challenge?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'I' | 'C' | 'O'").array(),
      ),
      'party?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getCommitteeCommitteeIdCandidatesHistoryIndexHandler = defineHandler({
  param: { '~standard': type({ committee_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      api_key: 'string',
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'string',
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getCommitteeCommitteeIdCandidatesHistoryCycleIndexHandler = defineHandler({
  param: {
    '~standard': type({
      committee_id: 'string',
      cycle: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      api_key: 'string',
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'string',
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getCommitteeCommitteeIdFilingsIndexHandler = defineHandler({
  param: { '~standard': type({ committee_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'office?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'H' | 'S' | 'P'").array(),
      ),
      'file_number?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'form_category?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'district?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'document_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'amendment_indicator?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'N' | 'A' | 'T' | 'C' | 'M' | 'S'").array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_amended?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filer_type?': "'e-file' | 'paper'",
      'max_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'primary_general_indicator?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'request_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'report_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'form_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'committee_type?': 'string',
      'beginning_image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'min_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'q_filer?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'report_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'party?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'most_recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getCommitteeCommitteeIdHistoryIndexHandler = defineHandler({
  param: { '~standard': type({ committee_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'designation?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getCommitteeCommitteeIdHistoryCycleIndexHandler = defineHandler({
  param: {
    '~standard': type({
      committee_id: 'string',
      cycle: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'designation?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getCommitteeCommitteeIdReportsIndexHandler = defineHandler({
  param: { '~standard': type({ committee_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'min_debts_owed_amount?': 'string',
      'max_disbursements_amount?': 'string',
      'max_total_contributions?': 'string',
      'max_debts_owed_expenditures?': 'string',
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'max_receipts_amount?': 'string',
      'max_cash_on_hand_end_period_amount?': 'string',
      'is_amended?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'min_disbursements_amount?': 'string',
      'max_party_coordinated_expenditures?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max_independent_expenditures?': 'string',
      'min_receipts_amount?': 'string',
      'min_party_coordinated_expenditures?': 'string',
      'candidate_id?': 'string',
      'beginning_image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_total_contributions?': 'string',
      api_key: 'string',
      'min_cash_on_hand_end_period_amount?': 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'min_independent_expenditures?': 'string',
      'report_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getCommitteeCommitteeIdTotalsIndexHandler = defineHandler({
  param: { '~standard': type({ committee_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'string',
      api_key: 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getCommitteesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'designation?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
      ),
      'max_first_f1_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'min_first_f1_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'filing_frequency?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'A' | 'M' | 'N' | 'Q' | 'T' | 'W' | '-A' | '-T'").array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sponsor_candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'q?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'min_last_f1_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'committee_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'min_first_file_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_last_f1_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'treasurer_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'organization_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'C' | 'L' | 'M' | 'T' | 'V' | 'W'").array(),
      ),
      'max_first_file_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'party?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getCommunicationCostsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'max_amount?': 'string',
      'max_image_number?': 'string',
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'support_oppose_indicator?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'S' | 'O'").array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'line_number?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'min_amount?': 'string',
      'min_image_number?': 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': 'string',
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
})

export const getCommunicationCostsAggregatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'support_oppose_indicator?': "'S' | 'O'",
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getCommunicationCostsByCandidateIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'office?': "'house' | 'senate' | 'president'",
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'district?': 'string',
      'state?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'support_oppose?': "'S' | 'O'",
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getCommunicationCostsTotalsByCandidateIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getEfileFilingsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'file_number?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'min_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'q_filer?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getEfileReportsHouseSenateIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'file_number?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'min_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'q_filer?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getEfileReportsPacPartyIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'file_number?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'min_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'q_filer?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getEfileReportsPresidentialIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'file_number?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'min_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'q_filer?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getElectionDatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'max_update_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_primary_general_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'min_update_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_create_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'min_election_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'election_party?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'election_type_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'min_create_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'min_primary_general_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'election_year?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'election_district?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'office_sought?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'H' | 'S' | 'P'").array(),
      ),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_election_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sort?': 'string',
      'election_state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getElectioneeringIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_amount?': 'string',
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      api_key: 'string',
      'min_amount?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'description?': 'string',
      'sort?': 'string',
      'report_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'last_index?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
})

export const getElectioneeringAggregatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getElectioneeringByCandidateIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'office?': "'house' | 'senate' | 'president'",
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'district?': 'string',
      'state?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getElectioneeringTotalsByCandidateIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getElectionsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      office: "'house' | 'senate' | 'president'",
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'district?': 'string',
      'state?': 'string',
      cycle: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getElectionsSearchIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'office?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'house' | 'senate' | 'president'").array(),
      ),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'district?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'zip?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getElectionsSummaryIndexHandler = defineHandler({
  query: {
    '~standard': type({
      office: "'house' | 'senate' | 'president'",
      cycle: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'district?': 'string',
      'state?': 'string',
      api_key: 'string',
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getFilingsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'office?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'H' | 'S' | 'P'").array(),
      ),
      'file_number?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'form_category?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'district?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'document_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'amendment_indicator?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'N' | 'A' | 'T' | 'C' | 'M' | 'S'").array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_amended?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filer_type?': "'e-file' | 'paper'",
      'max_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'primary_general_indicator?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'request_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'report_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'form_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'committee_type?': 'string',
      'beginning_image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'min_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'q_filer?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'report_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'party?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'most_recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getLegalSearchIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'hits_returned?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'af_report_year?': 'string',
      'case_max_open_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ao_max_issue_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'case_statutory_citation?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'case_respondents?': 'string',
      'q?': 'string',
      'ao_min_issue_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'af_max_fd_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'from_hit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'af_fd_fine_amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'type?': 'string',
      api_key: 'string',
      'af_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ao_requestor_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .pipe(type.enumerated(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16)),
        ).array(),
      ),
      'ao_statutory_citation?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ao_entity_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'mur_type?': 'string',
      'ao_regulatory_citation?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'af_committee_id?': 'string',
      'ao_requestor?': 'string',
      'case_citation_require_all?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'af_min_fd_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ao_is_pending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'af_rtb_fine_amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'case_election_cycles?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'ao_category?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'F' | 'V' | 'D' | 'R' | 'W' | 'C' | 'S'").array(),
      ),
      'ao_citation_require_all?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'case_dispositions?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'af_max_rtb_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'case_min_open_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'case_max_close_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ao_min_request_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ao_status?': 'string',
      'case_doc_category_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'1' | '2' | '3' | '4' | '5' | '6'").array(),
      ),
      'af_min_rtb_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ao_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'case_regulatory_citation?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'ao_no?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'case_min_close_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sort?': 'string',
      'ao_max_request_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'case_no?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getNamesAuditCandidatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      q: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getNamesAuditCommitteesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      q: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getNamesCandidatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      q: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getNamesCommitteesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      api_key: 'string',
      q: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getOperationsLogIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'max_coverage_end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'amendment_indicator?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'min_transaction_data_complete_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'form_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_transaction_data_complete_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'beginning_image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'min_coverage_end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'min_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'candidate_committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'report_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'report_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'status_num?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'0' | '1'").array(),
      ),
    })['~standard'],
  },
})

export const getPresidentialContributionsByCandidateIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'contributor_state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getPresidentialContributionsBySizeIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      api_key: 'string',
      'size?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 200 | 500 | 1000 | 2000'),
        ).array(),
      ),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getPresidentialContributionsByStateIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getPresidentialCoverageEndDateIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getPresidentialFinancialSummaryIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getRadAnalystIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'min_assignment_update_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_assignment_update_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'analyst_short_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'email?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'title?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'telephone_ext?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      api_key: 'string',
      'analyst_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getReportingDatesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'max_update_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max_due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'min_create_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'min_due_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'min_update_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_create_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'string',
      'report_year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'report_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
})

export const getReportsEntityTypeIndexHandler = defineHandler({
  param: {
    '~standard': type({ entity_type: "'presidential' | 'pac-party' | 'house-senate' | 'ie-only'" })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'min_debts_owed_amount?': 'string',
      'max_debts_owed_expenditures?': 'string',
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'year?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'max_cash_on_hand_end_period_amount?': 'string',
      'filer_type?': "'e-file' | 'paper'",
      'max_party_coordinated_expenditures?': 'string',
      'q_spender?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max_independent_expenditures?': 'string',
      'min_party_coordinated_expenditures?': 'string',
      'committee_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'min_total_contributions?': 'string',
      api_key: 'string',
      'min_cash_on_hand_end_period_amount?': 'string',
      'min_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'min_independent_expenditures?': 'string',
      'q_filer?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_disbursements_amount?': 'string',
      'max_total_contributions?': 'string',
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'amendment_indicator?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'N' | 'A' | 'T' | 'C' | 'M' | 'S'").array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_receipts_amount?': 'string',
      'is_amended?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'min_disbursements_amount?': 'string',
      'min_receipts_amount?': 'string',
      'candidate_id?': 'string',
      'beginning_image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'report_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'most_recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getSchedulesScheduleAIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'max_load_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_amount?': 'string',
      'max_image_number?': 'string',
      'contributor_occupation?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'recipient_committee_designation?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_individual?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'line_number?': 'string',
      'contributor_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'individual' | 'committee'").array(),
      ),
      'recipient_committee_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'contributor_zip?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'contributor_city?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'last_index?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'last_contribution_receipt_amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'contributor_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'recipient_committee_org_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'C' | 'L' | 'M' | 'T' | 'V' | 'W'").array(),
      ),
      'contributor_state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': 'string',
      'two_year_transaction_period?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'contributor_employer?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_load_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      api_key: 'string',
      'last_contribution_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'min_image_number?': 'string',
      'contributor_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_amount?': 'string',
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
})

export const getSchedulesScheduleAByEmployerIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'employer?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getSchedulesScheduleAByOccupationIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'occupation?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getSchedulesScheduleABySizeIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'size?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('0 | 200 | 500 | 1000 | 2000'),
        ).array(),
      ),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getSchedulesScheduleABySizeByCandidateIndexHandler = defineHandler({
  query: {
    '~standard': type({
      candidate_id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      cycle: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getSchedulesScheduleAByStateIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getSchedulesScheduleAByStateByCandidateIndexHandler = defineHandler({
  query: {
    '~standard': type({
      candidate_id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      cycle: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getSchedulesScheduleAByStateByCandidateTotalsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      candidate_id: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      cycle: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getSchedulesScheduleAByStateTotalsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'committee_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getSchedulesScheduleAByZipIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'zip?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getSchedulesScheduleAEfileIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'max_amount?': 'string',
      'contributor_occupation?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_image_number?': 'string',
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'line_number?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'contributor_city?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'contributor_state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'contributor_employer?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'contributor_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_image_number?': 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_amount?': 'string',
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
})

export const getSchedulesScheduleASubIdIndexHandler = defineHandler({
  param: { '~standard': type({ sub_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'max_load_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'max_amount?': 'string',
      'max_image_number?': 'string',
      'contributor_occupation?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'recipient_committee_designation?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_individual?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'line_number?': 'string',
      'contributor_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'individual' | 'committee'").array(),
      ),
      'recipient_committee_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'contributor_zip?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'contributor_city?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'last_index?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'last_contribution_receipt_amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'contributor_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'recipient_committee_org_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'C' | 'L' | 'M' | 'T' | 'V' | 'W'").array(),
      ),
      'contributor_state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': 'string',
      'two_year_transaction_period?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'contributor_employer?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_load_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      api_key: 'string',
      'last_contribution_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'min_image_number?': 'string',
      'contributor_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_amount?': 'string',
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
})

export const getSchedulesScheduleBIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'disbursement_description?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_amount?': 'string',
      'max_image_number?': 'string',
      'image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'last_disbursement_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'line_number?': 'string',
      'spender_committee_designation?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
      ),
      'last_disbursement_amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'last_index?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'spender_committee_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'sort?': 'string',
      'two_year_transaction_period?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'disbursement_purpose_category?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'recipient_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'recipient_state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'recipient_city?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_image_number?': 'string',
      'spender_committee_org_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'C' | 'L' | 'M' | 'T' | 'V' | 'W'").array(),
      ),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'recipient_committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_amount?': 'string',
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
})

export const getSchedulesScheduleBByPurposeIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'purpose?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getSchedulesScheduleBByRecipientIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'recipient_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getSchedulesScheduleBByRecipientIdIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'recipient_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getSchedulesScheduleBEfileIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'disbursement_description?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_amount?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'string',
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      api_key: 'string',
      'recipient_state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'recipient_city?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_amount?': 'string',
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
})

export const getSchedulesScheduleBSubIdIndexHandler = defineHandler({
  param: { '~standard': type({ sub_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'disbursement_description?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_amount?': 'string',
      'max_image_number?': 'string',
      'image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'last_disbursement_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'line_number?': 'string',
      'spender_committee_designation?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
      ),
      'last_disbursement_amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'last_index?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'spender_committee_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'sort?': 'string',
      'two_year_transaction_period?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'disbursement_purpose_category?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'recipient_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'recipient_state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'recipient_city?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_image_number?': 'string',
      'spender_committee_org_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'C' | 'L' | 'M' | 'T' | 'V' | 'W'").array(),
      ),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'recipient_committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_amount?': 'string',
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
})

export const getSchedulesScheduleCIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'min_incurred_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'candidate_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_amount?': 'string',
      'max_image_number?': 'string',
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'line_number?': 'string',
      'max_incurred_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'last_index?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'loan_source_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
      'max_payment_to_date?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'min_payment_to_date?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'min_image_number?': 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_amount?': 'string',
    })['~standard'],
  },
})

export const getSchedulesScheduleCSubIdIndexHandler = defineHandler({
  param: { '~standard': type({ sub_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'string',
      api_key: 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getSchedulesScheduleDIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'creditor_debtor_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_image_number?': 'string',
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_amount_outstanding_beginning?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'min_payment_period?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'max_amount_incurred?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'nature_of_debt?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max_amount_outstanding_close?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_amount_outstanding_close?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      api_key: 'string',
      'max_payment_period?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'min_image_number?': 'string',
      'min_amount_incurred?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': 'string',
      'min_amount_outstanding_beginning?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
})

export const getSchedulesScheduleDSubIdIndexHandler = defineHandler({
  param: { '~standard': type({ sub_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'string',
      api_key: 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getSchedulesScheduleEIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'max_dissemination_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'payee_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'q_spender?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'last_index?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'min_dissemination_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'candidate_office_state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'filing_form?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_amount?': 'string',
      'max_image_number?': 'string',
      'min_filing_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'support_oppose_indicator?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'S' | 'O'").array(),
      ),
      'candidate_office?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'H' | 'S' | 'P'").array(),
      ),
      'is_notice?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).array(),
      ),
      'line_number?': 'string',
      'last_expenditure_amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'last_expenditure_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'last_office_total_ytd?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'last_support_oppose_indicator?': 'string',
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'candidate_party?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_image_number?': 'string',
      'max_filing_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'candidate_office_district?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_amount?': 'string',
      'image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': 'string',
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'most_recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getSchedulesScheduleEByCandidateIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'office?': "'house' | 'senate' | 'president'",
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'district?': 'string',
      'state?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'support_oppose?': "'S' | 'O'",
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getSchedulesScheduleEEfileIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'spender_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'min_expenditure_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max_dissemination_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'support_oppose_indicator?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'S' | 'O'").array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'candidate_office?': "'' | 'H' | 'S' | 'P'",
      'is_notice?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'payee_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'candidate_search?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_expenditure_amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'min_dissemination_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'min_filed_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'candidate_office_state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'max_filed_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'min_expenditure_amount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'candidate_party?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'max_expenditure_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'filing_form?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'candidate_office_district?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': 'string',
      'most_recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getSchedulesScheduleETotalsByCandidateIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'election_full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      api_key: 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getSchedulesScheduleFIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'max_amount?': 'string',
      'max_image_number?': 'string',
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'line_number?': 'string',
      'payee_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'min_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'min_amount?': 'string',
      'min_image_number?': 'string',
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'image_number?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': 'string',
      'max_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
})

export const getSchedulesScheduleFSubIdIndexHandler = defineHandler({
  param: { '~standard': type({ sub_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      api_key: 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getStateElectionOfficeIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      state: 'string',
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'string',
      api_key: 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getTotalsByEntityIndexHandler = defineHandler({
  query: {
    '~standard': type({
      cycle: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': 'string',
      api_key: 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getTotalsEntityTypeIndexHandler = defineHandler({
  param: {
    '~standard': type({
      entity_type: "'presidential' | 'pac' | 'party' | 'pac-party' | 'house-senate' | 'ie-only'",
    })['~standard'],
  },
  query: {
    '~standard': type({
      'max_first_f1_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'min_receipts?': 'string',
      'cycle?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'filing_frequency?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'A' | 'M' | 'N' | 'Q' | 'T' | 'W' | '-A' | '-T'").array(),
      ),
      'max_receipts?': 'string',
      'sort_hide_null?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_nulls_last?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'min_last_debts_owed_by_committee?': 'string',
      'max_last_cash_on_hand_end_period?': 'string',
      'treasurer_name?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sponsor_candidate_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max_disbursements?': 'string',
      'committee_state?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'committee_type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'max_last_debts_owed_by_committee?': 'string',
      'committee_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      api_key: 'string',
      'committee_designation?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort_null_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'min_first_f1_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'organization_type?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'' | 'C' | 'L' | 'M' | 'T' | 'V' | 'W'").array(),
      ),
      'sort?': 'string',
      'min_disbursements?': 'string',
      'min_last_cash_on_hand_end_period?': 'string',
    })['~standard'],
  },
})
